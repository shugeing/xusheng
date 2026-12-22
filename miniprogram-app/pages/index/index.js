var data = require('../../utils/data.js')

Page({
  data: {
    nick: '',
    stats: { hand: 0, owners: 0, photos: 0 }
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
    this.setData({
      nick: data.getNick(),
      stats: { hand: hand, owners: Object.keys(owners).length, photos: photos }
    })
  },
  goList: function () {
    wx.switchTab({ url: '/pages/list/list' })
  },
  goPublish: function () {
    wx.switchTab({ url: '/pages/publish/publish' })
  }
})
