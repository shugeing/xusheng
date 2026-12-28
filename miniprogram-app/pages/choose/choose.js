var data = require('../../utils/data.js')

Page({
  data: {
    itemId: '',
    itemName: '',
    wishes: []
  },
  onLoad: function (options) {
    var it = data.findItem(options.itemId)
    var all = data.loadWishes()
    var wishes = []
    for (var i = all.length - 1; i >= 0; i--) {
      if (all[i].status === 'open') wishes.push(all[i])
    }
    this.setData({
      itemId: (it && it.id) || '',
      itemName: it ? it.name : '',
      wishes: wishes
    })
  },
  give: function (e) {
    var it = data.findItem(this.data.itemId)
    var w = data.findWish(e.currentTarget.dataset.id)
    if (!it || it.status !== 'available' || !w || w.status !== 'open') return
    it.status = 'pending'
    it.stage = '已选定心愿 · 待平台寄出'
    it.applicant = w.nick
    it.applyWhy = w.why
    it.applyMusic = w.music
    it.contact = w.contact
    data.saveItem(it)
    w.status = 'chosen'
    w.chosenFor = it.id
    data.saveWish(w)
    wx.showToast({ title: '已选定赠予 ' + w.nick, icon: 'success' })
    wx.navigateBack()
  }
})
