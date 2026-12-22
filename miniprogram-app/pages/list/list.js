var data = require('../../utils/data.js')

Page({
  data: {
    typeOptions: ['全部类型'],
    cityOptions: ['全部城市'],
    statusOptions: ['全部状态', '可申请', '申请中', '已交接'],
    typeIndex: 0,
    cityIndex: 0,
    statusIndex: 0,
    items: []
  },
  onShow: function () {
    this.refresh()
  },
  refresh: function () {
    var all = data.loadItems()
    var typeMap = {}
    var cityMap = {}
    for (var i = 0; i < all.length; i++) {
      typeMap[all[i].type] = 1
      cityMap[all[i].city] = 1
    }
    this.setData({
      typeOptions: ['全部类型'].concat(Object.keys(typeMap)),
      cityOptions: ['全部城市'].concat(Object.keys(cityMap))
    })
    this.applyFilter()
  },
  applyFilter: function () {
    var all = data.loadItems()
    var ft = this.data.typeOptions[this.data.typeIndex]
    var fc = this.data.cityOptions[this.data.cityIndex]
    var fs = ['', 'available', 'pending', 'handed'][this.data.statusIndex]
    var list = []
    for (var i = 0; i < all.length; i++) {
      var it = all[i]
      if (ft !== '全部类型' && it.type !== ft) continue
      if (fc !== '全部城市' && it.city !== fc) continue
      if (fs && it.status !== fs) continue
      list.push({
        id: it.id,
        name: it.name,
        type: it.type,
        city: it.city,
        story: it.story,
        status: it.status,
        statusText: data.STATUS_TEXT[it.status] || '可申请',
        shipTag: it.status === 'handed' ? '已完成交接' : (it.shipping === '仅面交' ? '仅面交' : it.shipping + ' · 平台承担寄出运费'),
        artStyle: it.image ? '' : data.artStyle(it.type, it.id),
        image: it.image || '',
        glyph: data.artGlyph(it.type)
      })
    }
    this.setData({ items: list })
  },
  onTypeChange: function (e) {
    this.setData({ typeIndex: Number(e.detail.value) }, this.applyFilter)
  },
  onCityChange: function (e) {
    this.setData({ cityIndex: Number(e.detail.value) }, this.applyFilter)
  },
  onStatusChange: function (e) {
    this.setData({ statusIndex: Number(e.detail.value) }, this.applyFilter)
  },
  onReset: function () {
    this.setData({ typeIndex: 0, cityIndex: 0, statusIndex: 0 }, this.applyFilter)
  },
  openDetail: function (e) {
    wx.navigateTo({ url: '/pages/detail/detail?id=' + e.currentTarget.dataset.id })
  }
})
