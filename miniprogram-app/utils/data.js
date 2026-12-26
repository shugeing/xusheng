var KEY_ITEMS = 'xusheng_instruments_v1'
var KEY_NICK = 'xusheng_nickname_v1'

var TYPES = ['吉他', '尤克里里', '小提琴', '长笛', '口琴', '键盘']
var SHIPPING_OPTIONS = ['包邮到平台', '到付', '仅面交']
var SHIPPING_DESC = {
  '包邮到平台': '放手的人包邮寄到平台；平台承担寄给你的运费',
  '到付': '寄到平台运费到付；平台承担寄给你的运费',
  '仅面交': '仅支持与放手的人当面交接，不走快递'
}
var STATUS_TEXT = { available: '可申请', pending: '申请中', handed: '已交接' }
var PALETTES = [
  ['#E5EDF3', '#C9D8E3'],
  ['#E6EEF7', '#B8CDE4'],
  ['#EDF1F5', '#C5D6E6'],
  ['#E3EBF2', '#C2D3E2'],
  ['#E8EFF5', '#C8D9E8'],
  ['#E5EDF3', '#BFD2E3']
]
var GLYPHS = { '吉他': '吉', '尤克里里': '尤', '小提琴': '琴', '长笛': '笛', '口琴': '口', '键盘': '键' }

function uid () {
  return 'it_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7)
}

function tracking () {
  var prefixes = ['SF', 'YT', 'JD', 'ZT']
  var p = prefixes[Math.floor(Math.random() * prefixes.length)]
  return p + String(Date.now()).slice(-8) + String(Math.floor(1000 + Math.random() * 9000))
}

function artStyle (type, id) {
  var i = TYPES.indexOf(type)
  if (i < 0) i = (id || '').length % PALETTES.length
  var pal = PALETTES[i % PALETTES.length]
  return 'background:linear-gradient(135deg,' + pal[0] + ',' + pal[1] + ');'
}

function artGlyph (type) {
  return GLYPHS[type] || '琴'
}

function seed () {
  var now = Date.now()
  return [
    {
      id: 'seed_1', name: '雅马哈 F310 民谣吉他', type: '吉他', city: '杭州',
      story: '大学时在天台弹了三年，后来换了琴，它一直在墙角安静待着。',
      fullStory: '大二那年用第一份家教工资把它背回宿舍。后来天台、操场、毕业晚会，它都在。工作之后搬了四次家，琴盒上还留着搬家的胶带印。现在我有了一把更顺手的琴，不想让它继续在柜子里沉默。',
      flaws: '琴身侧面有一道浅划痕，面板右下角有一点磕碰；品丝略有磨损，不影响按弦。原弦已旧，平台会换一套新弦。',
      inspection: '已清洁、换弦、调音，可正常演奏。',
      shipping: '包邮到平台', image: '', status: 'available',
      owner: '许临', applicant: '', applyWhy: '', applyMusic: '', contact: '',
      inboundTracking: '', outboundTracking: '', feedbackPhoto: '', createdAt: now - 900000
    },
    {
      id: 'seed_2', name: '红棉 21 寸尤克里里', type: '尤克里里', city: '成都',
      story: '陪我写过十几首小调，声音轻，适合清晨。',
      fullStory: '最开始只是想学个容易上手的东西，结果它成了我写歌的起点。清晨泡一杯茶，四根弦随便拨一拨，很多旋律就是这么来的。后来开始弹吉他，它就被搁在书架边了。希望下一个把它抱起来的人，也愿意随便拨一拨。',
      flaws: '琴头有一处很小的掉漆，弦钮转动稍紧，调音后能稳定保持。',
      inspection: '已清洁、换弦、调音，可正常演奏。',
      shipping: '到付', image: '', status: 'available',
      owner: '阿枝', applicant: '', applyWhy: '', applyMusic: '', contact: '',
      inboundTracking: '', outboundTracking: '', feedbackPhoto: '', createdAt: now - 800000
    },
    {
      id: 'seed_3', name: '手工练习小提琴 4/4', type: '小提琴', city: '南京',
      story: '从第一次拉空弦到考完业余十级，都是它。',
      fullStory: '父亲在旧货市场挑的，琴码有点歪，弓毛也换过两次。练琴那些年被邻居敲过墙，也被夸过几次。现在手指更习惯了另一把琴，希望这把还能继续被认真拉响，而不是只当摆设。',
      flaws: '腮托边缘磨损较明显，琴身有正常使用痕迹；弓毛需要定期松香，已做基础清洁。',
      inspection: '已清洁、调音，可正常演奏；未做琴码与音柱深度调整。',
      shipping: '包邮到平台', image: '', status: 'available',
      owner: '周砚', applicant: '', applyWhy: '', applyMusic: '', contact: '',
      inboundTracking: '', outboundTracking: '', feedbackPhoto: '', createdAt: now - 700000
    },
    {
      id: 'seed_4', name: 'C 调六孔长笛', type: '长笛', city: '上海',
      story: '在社区乐团坐了四年第二声部，合奏时最安静也最要紧的位置。',
      fullStory: '它不算贵，但很稳。每周三晚上的排练，我从包里把它取出来，擦干净再装好，成了一种习惯。乐团散了以后，我暂时没有再吹的机会，希望它去到一个还会每周打开琴盒的人手里。',
      flaws: '管身有细微指纹氧化痕迹，按键垫状态尚可，低音区个别键需稍用力按实。',
      inspection: '已清洁、调试，可正常演奏；未更换按键垫。',
      shipping: '仅面交', image: '', status: 'available',
      owner: '沈知白', applicant: '', applyWhy: '', applyMusic: '', contact: '',
      inboundTracking: '', outboundTracking: '', feedbackPhoto: '', createdAt: now - 600000
    },
    {
      id: 'seed_5', name: '布鲁斯十孔口琴 C 调', type: '口琴', city: '广州',
      story: '通勤地铁上练压音，被邻座笑过，也被搭过话。',
      fullStory: '很小一件，塞在口袋里跟了我两年。下班路上吹一段，累的时候会松一点。后来开始学萨克斯，口琴就留在抽屉里了。想交给一个愿意随身带着它的人。',
      flaws: '盖板有轻微氧化，吹孔边缘正常；已做清洁，无堵塞。',
      inspection: '已清洁、调试，可正常演奏。',
      shipping: '包邮到平台', image: '', status: 'available',
      owner: '林可', applicant: '', applyWhy: '', applyMusic: '', contact: '',
      inboundTracking: '', outboundTracking: '', feedbackPhoto: '', createdAt: now - 500000
    },
    {
      id: 'seed_6', name: '61 键电子键盘', type: '键盘', city: '北京',
      story: '租来的小房间里，它占了一整面墙，也撑住了那些晚上。',
      fullStory: '刚到北京那年买的，一个人住，晚上戴耳机练和弦与编曲。它陪我熬过很长一段不太确定的日子。现在搬家带不走，也不想随手处理掉，希望有谁把它接过去，继续在夜里亮着。',
      flaws: '机身右上角有一处磕痕，一个白键回弹略慢；电源与踏板齐全，具体状态已在说明里写清。',
      inspection: '已清洁、调试，可正常演奏；未做电路检修与零件更换。',
      shipping: '仅面交', image: '', status: 'available',
      owner: '陈末', applicant: '', applyWhy: '', applyMusic: '', contact: '',
      inboundTracking: '', outboundTracking: '', feedbackPhoto: '', createdAt: now - 400000
    },
    {
      id: 'seed_7', name: '古典吉他 · 云杉面板', type: '吉他', city: '苏州',
      story: '练《爱的罗曼史》练了整整一个夏天，指腹磨出过茧。',
      fullStory: '它比我更耐心。考完级之后我转向了电吉他，它一直被好好放在琴盒里。写这张卡片的时候又打开琴盒闻了一下木头味，还是决定让它继续走。',
      flaws: '琴颈背面有轻微摩擦痕，面板无裂纹；已换新弦。',
      inspection: '已清洁、换弦、调音，可正常演奏。',
      shipping: '包邮到平台', image: '', status: 'pending', stage: '等待放手的人确认',
      owner: '温叙', applicant: '阿青',
      applyWhy: '我一直在练古典指法，手里这把琴弦距偏高，很想认真接住一把适合练基础练习曲的琴，也会好好保养它。',
      applyMusic: '目前跟老师学古典吉他，每天练一小时卡尔卡西，周末和两位朋友做小型室内合奏。',
      contact: 'qing@example.com',
      inboundTracking: '', outboundTracking: '', feedbackPhoto: '', createdAt: now - 300000
    },
    {
      id: 'seed_8', name: '旅行者 mini 吉他 36 寸', type: '吉他', city: '厦门',
      story: '带它去过三座城市，最后一次是在海边的小旅馆里弹到天黑。',
      fullStory: '买它是为了出行方便，结果最快的那两年反而没怎么带出门。后来一次海边短住，把它放在窗边弹了整个傍晚。现在琴换大了，它该去下一段路上。',
      flaws: '背侧板有一处小磕碰，不影响音色与演奏。',
      inspection: '已清洁、换弦、调音，可正常演奏。',
      shipping: '包邮到平台', image: '', status: 'handed', stage: '已签收',
      owner: '江屿', applicant: '阿青',
      applyWhy: '经常出差，想要一把能随身带的小琴，在酒店房间里安静练一会儿。',
      applyMusic: '写民谣，也在做几首和朋友的合唱编曲，需要一把随时能拿起来的琴。',
      contact: 'qing@example.com',
      inboundTracking: 'YT88264109', outboundTracking: 'SF77420918',
      feedbackPhoto: '', createdAt: now - 200000
    }
  ]
}

function loadItems () {
  try {
    var raw = wx.getStorageSync(KEY_ITEMS)
    if (raw && raw.length) return raw
  } catch (e) {}
  var s = seed()
  saveItems(s)
  return s
}

function saveItems (items) {
  try {
    wx.setStorageSync(KEY_ITEMS, items)
  } catch (e) {
    wx.showToast({ title: '本机存储空间不足', icon: 'none' })
  }
}

function getNick () {
  try {
    return wx.getStorageSync(KEY_NICK) || '阿青'
  } catch (e) {
    return '阿青'
  }
}

function setNick (v) {
  try { wx.setStorageSync(KEY_NICK, v) } catch (e) {}
}

function findItem (id) {
  var items = loadItems()
  for (var i = 0; i < items.length; i++) {
    if (items[i].id === id) return items[i]
  }
  return null
}

function saveItem (item) {
  var items = loadItems()
  for (var i = 0; i < items.length; i++) {
    if (items[i].id === item.id) {
      items[i] = item
      break
    }
  }
  saveItems(items)
  return items
}

module.exports = {
  TYPES: TYPES,
  SHIPPING_OPTIONS: SHIPPING_OPTIONS,
  SHIPPING_DESC: SHIPPING_DESC,
  STATUS_TEXT: STATUS_TEXT,
  uid: uid,
  tracking: tracking,
  artStyle: artStyle,
  artGlyph: artGlyph,
  seed: seed,
  loadItems: loadItems,
  saveItems: saveItems,
  saveItem: saveItem,
  findItem: findItem,
  getNick: getNick,
  setNick: setNick
}
