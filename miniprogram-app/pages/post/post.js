var data = require('../../utils/data.js')

Page({
  data: {
    post: null,
    reply: ''
  },
  onLoad: function (options) {
    this.loadPost(options.id)
  },
  onShow: function () {
    if (this.data.post) this.loadPost(this.data.post.id)
  },
  loadPost: function (id) {
    var p = data.findPost(id)
    if (!p) { this.setData({ post: null }); return }
    this.setData({
      post: {
        id: p.id,
        board: p.board,
        title: p.title,
        body: p.body,
        nick: p.nick,
        date: p.createdAt ? new Date(p.createdAt).toLocaleDateString() : '',
        replies: (p.replies || []).map(function (r) {
          return {
            id: r.id,
            nick: r.nick,
            body: r.body,
            date: r.createdAt ? new Date(r.createdAt).toLocaleDateString() : ''
          }
        })
      }
    })
  },
  onInput: function (e) {
    this.setData({ reply: e.detail.value })
  },
  submitReply: function () {
    var body = (this.data.reply || '').trim()
    if (!body || !this.data.post) return
    data.addReply(this.data.post.id, {
      id: 'rep_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
      nick: data.getNick(),
      body: body,
      createdAt: Date.now()
    })
    this.setData({ reply: '' })
    this.loadPost(this.data.post.id)
    wx.showToast({ title: '回复已发表', icon: 'success' })
  }
})
