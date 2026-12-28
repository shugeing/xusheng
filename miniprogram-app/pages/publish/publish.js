var data = require('../../utils/data.js')

Page({
  data: {
    name: '',
    types: ['请选择类型'].concat(data.TYPES),
    typeIndex: 0,
    city: '',
    story: '',
    flaws: '',
    shippings: data.SHIPPING_OPTIONS,
    shipping: '包邮到平台',
    image: ''
  },
  onInput: function (e) {
    var patch = {}
    patch[e.currentTarget.dataset.field] = e.detail.value
    this.setData(patch)
  },
  onTypeChange: function (e) {
    this.setData({ typeIndex: Number(e.detail.value) })
  },
  onShippingChange: function (e) {
    this.setData({ shipping: e.detail.value })
  },
  chooseImage: function () {
    var that = this
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      success: function (res) {
        var file = res.tempFiles && res.tempFiles[0]
        if (file) that.setData({ image: file.tempFilePath })
      }
    })
  },
  submit: function () {
    var name = (this.data.name || '').trim()
    var type = this.data.types[this.data.typeIndex]
    var city = (this.data.city || '').trim()
    var story = (this.data.story || '').trim()
    var flaws = (this.data.flaws || '').trim()
    if (!name || !type || type === '请选择类型' || !city || !story || !flaws) {
      wx.showToast({ title: '请填写完整信息', icon: 'none' })
      return
    }
    var items = data.loadItems()
    items.unshift({
      id: data.uid(),
      name: name,
      type: type,
      city: city,
      story: story,
      fullStory: story,
      flaws: flaws,
      inspection: '待平台检验；当前仅承诺清洁、换弦、调音，完成后会附检验结论。',
      shipping: this.data.shipping,
      image: this.data.image,
      status: 'available',
      owner: data.getNick(),
      applicant: '',
      applyWhy: '',
      applyMusic: '',
      contact: '',
      inboundTracking: '',
      outboundTracking: '',
      feedbackPhoto: '',
      createdAt: Date.now()
    })
    data.saveItems(items)
    this.setData({ name: '', typeIndex: 0, city: '', story: '', flaws: '', image: '', shipping: '包邮到平台' })
    wx.showToast({ title: '已交给平台，明细不公开', icon: 'success' })
    wx.switchTab({ url: '/pages/mine/mine' })
  }
})
