var data = require('../../utils/data.js')

Page({
  data: {
    nick: '',
    stats: { hand: 0, owners: 0, photos: 0 },
    preview: []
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
    var preview = items.slice(0, 6).map(function (it) {
      return {
        id: it.id,
        type: it.type,
        name: it.name,
        city: it.city,
        statusText: data.STATUS_TEXT[it.status] || '可申请',
        statusClass: it.status === 'pending' ? 'pending' : (it.status === 'handed' ? 'handed' : 'available')
      }
    })
    this.setData({
      nick: data.getNick(),
      stats: { hand: hand, owners: Object.keys(owners).length, photos: photos },
      preview: preview
    })
  },
  goList: function () {
    wx.switchTab({ url: '/pages/list/list' })
  },
  goPublish: function () {
    wx.switchTab({ url: '/pages/publish/publish' })
  },
  goMine: function () {
    wx.switchTab({ url: '/pages/mine/mine' })
  },
  openDetail: function (e) {
    wx.navigateTo({ url: '/pages/detail/detail?id=' + e.currentTarget.dataset.id })
  }
})
