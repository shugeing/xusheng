var data = require('../../utils/data.js')

Page({
  data: {
    wantOptions: ['不限，交给放手的人判断'].concat(data.TYPES),
    wantIndex: 0,
    nick: '',
    music: '',
    why: '',
    care: '',
    contact: ''
  },
  onLoad: function () {
    this.setData({ nick: data.getNick() })
  },
  onWantChange: function (e) {
    this.setData({ wantIndex: Number(e.detail.value) })
  },
  onInput: function (e) {
    var patch = {}
    patch[e.currentTarget.dataset.field] = e.detail.value
    this.setData(patch)
  },
  submit: function () {
    var music = (this.data.music || '').trim()
    var why = (this.data.why || '').trim()
    var contact = (this.data.contact || '').trim()
    if (!music || !why || !contact) {
      wx.showToast({ title: '请填写音乐、理由与联系方式', icon: 'none' })
      return
    }
    var wish = {
      id: 'wish_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
      nick: this.data.nick,
      wantType: this.data.wantOptions[this.data.wantIndex],
      music: music,
      why: why,
      care: (this.data.care || '').trim(),
      contact: contact,
      status: 'open',
      chosenFor: '',
      createdAt: Date.now()
    }
    var wishes = data.loadWishes()
    wishes.push(wish)
    data.saveWishes(wishes)
    wx.showToast({ title: '心愿已留在墙上', icon: 'success' })
    wx.navigateBack()
  }
})
