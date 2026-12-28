var data = require('../../utils/data.js')

Page({
  data: {
    nick: '',
    stats: { hand: 0, owners: 0, photos: 0 },
    waiting: 0,
    openWishes: 0,
    wishPreview: []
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
    var wishes = data.loadWishes().slice(0, 4).map(function (w) {
      return {
        id: w.id,
        nick: w.nick,
        wantType: w.wantType || '不限',
        music: w.music,
        status: w.status,
        statusText: data.WISH_STATUS_TEXT[w.status] || '等待被选中'
      }
    })
    this.setData({
      nick: data.getNick(),
      stats: { hand: hand, owners: Object.keys(owners).length, photos: photos },
      waiting: data.waitingCount(),
      openWishes: data.openWishCount(),
      wishPreview: wishes
    })
  },
  goWishes: function () {
    wx.switchTab({ url: '/pages/list/list' })
  },
  goPublish: function () {
    wx.switchTab({ url: '/pages/publish/publish' })
  },
  goMine: function () {
    wx.switchTab({ url: '/pages/mine/mine' })
  }
})
