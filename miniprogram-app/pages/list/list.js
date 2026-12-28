var data = require('../../utils/data.js')

Page({
  data: {
    nick: '',
    waiting: 0,
    myCount: 0,
    wishes: []
  },
  onShow: function () {
    this.refresh()
  },
  refresh: function () {
    var nick = data.getNick()
    var all = data.loadWishes()
    var wishes = []
    for (var i = all.length - 1; i >= 0; i--) {
      var w = all[i]
      if (w.nick !== nick) continue
      wishes.push({
        id: w.id,
        wantType: w.wantType || '不限',
        music: w.music,
        why: w.why,
        care: w.care || '',
        status: w.status,
        statusText: data.WISH_STATUS_TEXT[w.status] || '等待被选中',
        date: w.createdAt ? new Date(w.createdAt).toLocaleDateString() : ''
      })
    }
    this.setData({
      nick: nick,
      waiting: data.waitingCount(),
      myCount: wishes.length,
      wishes: wishes
    })
  },
  openWish: function () {
    wx.navigateTo({ url: '/pages/apply/apply' })
  },
  withdraw: function (e) {
    var id = e.currentTarget.dataset.id
    var w = data.findWish(id)
    if (!w || w.nick !== data.getNick() || w.status !== 'open') return
    var that = this
    wx.showModal({
      title: '撤回心愿',
      content: '撤回后这条心愿会从心愿单移除。',
      success: function (res) {
        if (res.confirm) {
          data.deleteWish(id)
          wx.showToast({ title: '心愿已撤回', icon: 'none' })
          that.refresh()
        }
      }
    })
  }
})
