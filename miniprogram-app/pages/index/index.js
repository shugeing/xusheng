var data = require('../../utils/data.js')

Page({
  data: {
    nick: '',
    stats: { hand: 0, owners: 0, photos: 0 },
    waiting: 0,
    forumCount: 0,
    forumPreview: []
  },
  onShow: function () {
    var items = data.loadItems()
    var owners = {}
    var hand = 0
    var photos = 0
    for (var i = 0; i < items.length; i++) {
      if (items[i].owner) owners[items[i].owner] = 1
      if (items[i].status === 'handed') hand++
      if (items[i].feedbackPhoto) photos++
    }
    var posts = data.loadPosts()
    var preview = posts.slice(0, 4).map(function (p) {
      return {
        id: p.id,
        board: p.board,
        nick: p.nick,
        title: p.title,
        replyCount: p.replies ? p.replies.length : 0
      }
    })
    this.setData({
      nick: data.getNick(),
      stats: { hand: hand, owners: Object.keys(owners).length, photos: photos },
      waiting: data.waitingCount(),
      forumCount: posts.length,
      forumPreview: preview
    })
  },
  goWishes: function () {
    wx.switchTab({ url: '/pages/list/list' })
  },
  goForum: function () {
    wx.switchTab({ url: '/pages/forum/forum' })
  },
  goPublish: function () {
    wx.switchTab({ url: '/pages/publish/publish' })
  },
  goMine: function () {
    wx.switchTab({ url: '/pages/mine/mine' })
  },
  openPost: function (e) {
    wx.navigateTo({ url: '/pages/post/post?id=' + e.currentTarget.dataset.id })
  }
})
