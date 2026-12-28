var data = require('../../utils/data.js')

Page({
  data: {
    boards: data.BOARDS,
    boardIndex: 0,
    nick: '',
    title: '',
    body: ''
  },
  onLoad: function () {
    this.setData({ nick: data.getNick() })
  },
  onBoardChange: function (e) {
    this.setData({ boardIndex: Number(e.detail.value) })
  },
  onInput: function (e) {
    var patch = {}
    patch[e.currentTarget.dataset.field] = e.detail.value
    this.setData(patch)
  },
  submit: function () {
    var title = (this.data.title || '').trim()
    var body = (this.data.body || '').trim()
    if (!title || !body) {
      wx.showToast({ title: '请填写标题与正文', icon: 'none' })
      return
    }
    var posts = data.loadPosts()
    posts.push({
      id: 'post_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
      nick: this.data.nick,
      board: this.data.boards[this.data.boardIndex],
      title: title,
      body: body,
      createdAt: Date.now(),
      replies: []
    })
    data.savePosts(posts)
    wx.showToast({ title: '话题已发布', icon: 'success' })
    wx.navigateBack()
  }
})
