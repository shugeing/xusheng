var data = require('../../utils/data.js')

Page({
  data: {
    id: '',
    item: null,
    nick: '',
    why: '',
    music: '',
    contact: ''
  },
  onLoad: function (options) {
    this.setData({
      id: options.id || '',
      item: data.findItem(options.id),
      nick: data.getNick()
    })
  },
  onInput: function (e) {
    var patch = {}
    patch[e.currentTarget.dataset.field] = e.detail.value
    this.setData(patch)
  },
  submit: function () {
    var why = (this.data.why || '').trim()
    var music = (this.data.music || '').trim()
    var contact = (this.data.contact || '').trim()
    if (!why || !music || !contact) {
      wx.showToast({ title: '请填写完整三项内容', icon: 'none' })
      return
    }
    var it = data.findItem(this.data.id)
    if (!it || it.status !== 'available') {
      wx.showToast({ title: '这件乐器已不可申请', icon: 'none' })
      return
    }
    it.status = 'pending'
    it.stage = '等待放手的人确认'
    it.applicant = this.data.nick
    it.applyWhy = why
    it.applyMusic = music
    it.contact = contact
    data.saveItem(it)
    wx.showToast({ title: '申请已寄出', icon: 'success' })
    wx.switchTab({ url: '/pages/mine/mine' })
  }
})
