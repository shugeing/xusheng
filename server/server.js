// 续声纪 Play On · 网页与小程序关联的最小后端（文档 6.3 节：小程序码扫码登录跳板）
// 零第三方依赖，Node.js 18+ 即可运行：
//   WX_APPID=... WX_SECRET=... PORT=8787 node server/server.js
// 前置条件：小程序已通过微信认证（个人主体 30 元/次，否则生成小程序码报 85412），
// 且 pages/login/login 已发布；后端需 HTTPS 并加入小程序后台 request 合法域名。
'use strict'

const http = require('http')
const crypto = require('crypto')

const APPID = process.env.WX_APPID || ''
const SECRET = process.env.WX_SECRET || ''
const PORT = Number(process.env.PORT || 8787)
const ALLOW_ORIGIN = process.env.WEB_ORIGIN || 'https://shugeing.github.io'
const TICKET_TTL = 5 * 60 * 1000 // 5 分钟

const tickets = new Map()
let tokenCache = { token: '', expireAt: 0 }

function json (res, status, obj, origin) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': origin || ALLOW_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store'
  }
  res.writeHead(status, headers)
  res.end(JSON.stringify(obj))
}

function readBody (req) {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on('data', chunk => {
      body += chunk
      if (body.length > 64 * 1024) reject(new Error('body too large'))
    })
    req.on('end', () => {
      try { resolve(body ? JSON.parse(body) : {}) } catch (e) { reject(new Error('invalid json')) }
    })
    req.on('error', reject)
  })
}

function cleanTickets () {
  const now = Date.now()
  for (const [key, val] of tickets) {
    if (now - val.createdAt > TICKET_TTL) tickets.delete(key)
  }
}

async function getAccessToken () {
  if (tokenCache.token && Date.now() < tokenCache.expireAt) return tokenCache.token
  const url = 'https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=' +
    encodeURIComponent(APPID) + '&secret=' + encodeURIComponent(SECRET)
  const r = await fetch(url)
  const d = await r.json()
  if (!d.access_token) throw new Error('access_token 获取失败：' + (d.errmsg || d.errcode))
  tokenCache = { token: d.access_token, expireAt: Date.now() + 7000 * 1000 } // 缓存约 2 小时
  return tokenCache.token
}

async function createMiniProgramCode (ticket) {
  const accessToken = await getAccessToken()
  const url = 'https://api.weixin.qq.com/wxa/getwxacodeunlimit?access_token=' + encodeURIComponent(accessToken)
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      scene: ticket,
      page: 'pages/login/login',
      check_path: false,
      width: 280
    })
  })
  const buf = Buffer.from(await r.arrayBuffer())
  const ct = r.headers.get('content-type') || ''
  if (ct.startsWith('image/')) return 'data:image/png;base64,' + buf.toString('base64')
  const err = JSON.parse(buf.toString('utf8'))
  throw new Error('小程序码生成失败：' + (err.errmsg || err.errcode))
}

async function code2Session (code) {
  const url = 'https://api.weixin.qq.com/sns/jscode2session?appid=' + encodeURIComponent(APPID) +
    '&secret=' + encodeURIComponent(SECRET) + '&js_code=' + encodeURIComponent(code) +
    '&grant_type=authorization_code'
  const r = await fetch(url)
  return r.json()
}

const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://localhost')
  const origin = req.headers.origin
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': origin || ALLOW_ORIGIN,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    })
    return res.end()
  }
  cleanTickets()

  try {
    if (req.method === 'GET' && u.pathname === '/api/health') {
      return json(res, 200, { ok: true, appidConfigured: !!(APPID && SECRET) }, origin)
    }

    // 网页：打开登录弹窗 → 生成 ticket 与小程序码
    if (req.method === 'POST' && u.pathname === '/api/auth/qr/create') {
      if (!APPID || !SECRET) return json(res, 503, { ok: false, error: '未配置 WX_APPID / WX_SECRET' }, origin)
      const ticket = crypto.randomBytes(16).toString('hex') // 32 位 hex，正好是 scene 上限
      tickets.set(ticket, { status: 'pending', createdAt: Date.now() })
      const qrcode = await createMiniProgramCode(ticket)
      return json(res, 200, { ok: true, ticket, qrcode, expiresIn: 300 }, origin)
    }

    // 小程序：扫码进入后携带 ticket + wx.login 的 code 确认身份
    if (req.method === 'POST' && u.pathname === '/api/auth/mini-login') {
      const body = await readBody(req)
      const ticket = tickets.get(body.ticket)
      if (!ticket || Date.now() - ticket.createdAt > TICKET_TTL) {
        return json(res, 400, { ok: false, error: 'ticket 无效或已过期' }, origin)
      }
      if (!body.code) return json(res, 400, { ok: false, error: '缺少 code' }, origin)
      const session = await code2Session(body.code)
      if (!session.openid) {
        return json(res, 400, { ok: false, error: session.errmsg || 'code2Session 失败' }, origin)
      }
      ticket.openid = session.openid // 仅作为「是否同一人」的唯一标识，不构成实名
      ticket.status = 'confirmed'
      ticket.token = crypto.randomBytes(24).toString('hex')
      return json(res, 200, { ok: true }, origin)
    }

    // 网页：每 1~2 秒轮询 ticket 状态，成功后拿到登录态
    if (req.method === 'GET' && u.pathname === '/api/auth/qr/status') {
      const ticket = tickets.get(u.searchParams.get('ticket') || '')
      if (!ticket || Date.now() - ticket.createdAt > TICKET_TTL) {
        return json(res, 200, { status: 'expired' }, origin)
      }
      return json(res, 200, {
        status: ticket.status,
        token: ticket.status === 'confirmed' ? ticket.token : undefined
      }, origin)
    }

    if (req.method === 'GET' && u.pathname === '/api/auth/session') {
      const token = u.searchParams.get('token') || ''
      let found = null
      for (const val of tickets.values()) if (val.token === token) found = val
      return json(res, 200, found ? { ok: true, openid: found.openid } : { ok: false }, origin)
    }

    return json(res, 404, { ok: false, error: 'not found' }, origin)
  } catch (e) {
    return json(res, 502, { ok: false, error: e.message }, origin)
  }
})

server.listen(PORT, () => console.log('xusheng auth server listening on ' + PORT))
