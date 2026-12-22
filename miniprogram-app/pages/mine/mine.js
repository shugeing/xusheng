var data = require('../../utils/data.js')

Page({
  data: {
    nick: '',
    tab: 'given',
    items: []
  },
  onShow: function () {
    this.setData({ nick: data.getNick() }, this.refresh)
  },
  onNickInput: function (e) {
    var nick = (e.detail.value || '').trim() || '访客'
    data.setNick(nick)
    this.setData({ nick: nick }, this.refresh)
  },
  switchTab: function (e) {
    this.setData({ tab: e.currentTarget.dataset.tab }, this.refresh)
  },
  refresh: function () {
    var all = data.loadItems()
    var nick = this.data.nick
    var isGiven = this.data.tab === 'given'
    var list = []
    for (var i = 0; i < all.length; i++) {
      var it = all[i]
      if (isGiven ? (it.owner !== nick) : (it.applicant !== nick)) continue
      var stageText = it.status === 'handed'
        ? '已签收 · 交接完成'
        : (it.status === 'pending' ? (it.stage || '等待放手的人确认') : '等待有人接手')
      var trackingLabel = isGiven ? '寄往平台单号' : '平台寄出单号'
      var trackingNo = isGiven ? it.inboundTracking : it.outboundTracking
      var action = ''
      var actionLabel = ''
      if (isGiven && it.status === 'available' && it.shipping !== '仅面交' && !it.inboundTracking) {
        action = 'inbound'
        actionLabel = '模拟：已寄往平台'
      } else if (!isGiven && it.status === 'pending') {
        if (it.stage === '等待放手的人确认') {
          action = 'confirm'
          actionLabel = '模拟：放手的人确认'
        } else if (it.stage === '平台已寄出') {
          action = 'deliver'
          actionLabel = '模拟：已签收'
        }
      }
      list.push({
        id: it.id,
        name: it.name,
        status: it.status,
        statusText: data.STATUS_TEXT[it.status] || '可申请',
        stageText: stageText,
        owner: it.owner,
        applicant: it.applicant,
        trackingLabel: trackingLabel,
        trackingNo: trackingNo || '待寄出',
        applyWhy: it.applyWhy,
        feedbackPhoto: it.feedbackPhoto,
        image: it.image || '',
        artStyle: it.image ? '' : data.artStyle(it.type, it.id),
        glyph: data.artGlyph(it.type),
        action: action,
        actionLabel: actionLabel
      })
    }
    this.setData({ items: list })
  },
  simulate: function (e) {
    var it = data.findItem(e.currentTarget.dataset.id)
    var act = e.currentTarget.dataset.act
    if (!it) return
    if (act === 'inbound') {
      it.inboundTracking = data.tracking()
      wx.showToast({ title: '已记录寄往平台单号', icon: 'none' })
    } else if (act === 'confirm') {
      it.stage = '平台已寄出'
      if (!it.inboundTracking) it.inboundTracking = data.tracking()
      if (it.shipping !== '仅面交') it.outboundTracking = data.tracking()
      wx.showToast({ title: '放手的人已确认，平台已寄出', icon: 'none' })
    } else if (act === 'deliver') {
      it.status = 'handed'
      it.stage = '已签收'
      if (!it.outboundTracking) it.outboundTracking = data.tracking()
      wx.showToast({ title: '已签收，交接完成', icon: 'success' })
    }
    data.saveItem(it)
    this.refresh()
  },
  uploadPhoto: function (e) {
    var that = this
    var id = e.currentTarget.dataset.id
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      success: function (res) {
        var file = res.tempFiles && res.tempFiles[0]
        if (!file) return
        var it = data.findItem(id)
        if (!it) return
        it.feedbackPhoto = file.tempFilePath
        data.saveItem(it)
        that.refresh()
        wx.showToast({ title: '使用照片已回传', icon: 'success' })
      }
    })
  },
  openDetail: function (e) {
    wx.navigateTo({ url: '/pages/detail/detail?id=' + e.currentTarget.dataset.id })
  }
})
