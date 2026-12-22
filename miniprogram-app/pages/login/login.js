var config = require('../../utils/config.js')

Page({
  data: {
    ticket: '',
    title: '正在确认…',
    desc: '请稍候，无需任何操作。',
    showNote: true,
    canRetry: false
  },
  onLoad: function (options) {
    // 小程序码 scene 只放 32 位 ticket；普通扫码进入时 options.scene 由微信解码后传入
    var ticket = decodeURIComponent(options.scene || options.ticket || '')
    this.setData({ ticket: ticket })
    if (!ticket) {
      this.setData({
        title: '请从网页扫码进入',
        desc: '这一页用于确认网页登录，请回到网页点击「扫码确认同一人」。',
        showNote: false,
        canRetry: false
      })
      return
    }
    this.confirm()
  },
  confirm: function () {
    var that = this
    if (!config.API_BASE) {
      this.setData({
        title: '尚未配置后端',
        desc: '请先在 utils/config.js 填入后端地址，并接入 code2Session 换取 openid。',
        showNote: false,
        canRetry: false
      })
      return
    }
    this.setData({ title: '正在确认…', desc: '请稍候，无需任何操作。', canRetry: false })
    wx.login({
      success: function (res) {
        if (!res.code) {
          that.fail('没能取得登录凭证，请重试。')
          return
        }
        wx.request({
          url: config.API_BASE + '/api/auth/mini-login',
          method: 'POST',
          data: { ticket: that.data.ticket, code: res.code },
          success: function (r) {
            if (r.statusCode === 200 && r.data && r.data.ok) {
              that.setData({
                title: '已确认，可以回到网页',
                desc: '网页会在几秒内自动完成登录。',
                showNote: true,
                canRetry: false
              })
            } else {
              that.fail('确认失败，可能已过期，请回到网页重新扫码。')
            }
          },
          fail: function () {
            that.fail('无法连接服务，请检查网络或后端域名配置。')
          }
        })
      },
      fail: function () {
        that.fail('没能取得登录凭证，请重试。')
      }
    })
  },
  fail: function (msg) {
    this.setData({ title: '暂时没能确认', desc: msg, showNote: false, canRetry: true })
  }
})
