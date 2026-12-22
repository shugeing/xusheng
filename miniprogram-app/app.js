var data = require('./utils/data.js')

App({
  globalData: {
    loginCode: '',
    nick: ''
  },
  onLaunch: function () {
    var that = this
    this.globalData.nick = data.getNick()
    // 第 6 节：小程序内 wx.login 静默登录，打开即完成、用户无感。
    // 原型阶段无后端，只保留 code；接入后端后用 code 调 auth.code2Session 换取 openid。
    wx.login({
      success: function (res) {
        if (res.code) that.globalData.loginCode = res.code
      },
      fail: function () {}
    })
  }
})
