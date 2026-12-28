var data = require('../../utils/data.js')

Page({
  data: {
    boards: ['全部'].concat(data.BOARDS),
    board: '全部',
    posts: []
  },
  onShow: function () {
    this.refresh()
  },
  refresh: function () {
    var all = data.loadPosts()
    var list = []
    for (var i = all.length - 1; i >= 0; i--) {
      var p = all[i]
      if (this.data.board !== '全部' && p.board !== this.data.board) continue
      list.push({
        id: p.id,
        board: p.board,
        title: p.title,
        body: p.body,
        nick: p.nick,
        date: p.createdAt ? new Date(p.createdAt).toLocaleDateString() : '',
        replyCount: p.replies ? p.replies.length : 0
      })
    }
    this.setData({ posts: list })
  },
  switchBoard: function (e) {
    this.setData({ board: e.currentTarget.dataset.board }, this.refresh)
  },
  openNew: function () {
    wx.navigateTo({ url: '/pages/post-new/post-new' })
  },
  openPost: function (e) {
    wx.navigateTo({ url: '/pages/post/post?id=' + e.currentTarget.dataset.id })
  }
})
