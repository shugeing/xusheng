var data = require('../../utils/data.js')

Page({
  data: { item: null },
  onLoad: function (options) {
    var it = data.findItem(options.id)
    if (!it) {
      this.setData({ item: null })
      return
    }
    this.setData({
      item: {
        id: it.id,
        name: it.name,
        type: it.type,
        city: it.city,
        owner: it.owner,
        status: it.status,
        statusText: data.STATUS_TEXT[it.status] || '可申请',
        fullStory: it.fullStory || it.story,
        inspection: it.inspection || '已清洁、调音，可正常演奏。',
        flaws: it.flaws || '无明显瑕疵。',
        shippingDesc: data.SHIPPING_DESC[it.shipping] || '由放手的人寄到平台；平台承担寄给你的运费',
        image: it.image || '',
        artStyle: it.image ? '' : data.artStyle(it.type, it.id),
        glyph: data.artGlyph(it.type)
      }
    })
  },
  goApply: function () {
    wx.navigateTo({ url: '/pages/apply/apply?id=' + this.data.item.id })
  }
})
