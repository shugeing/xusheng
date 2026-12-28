var KEY_ITEMS = 'xusheng_instruments_v1'
var KEY_WISHES = 'xusheng_wishes_v1'
var KEY_POSTS = 'xusheng_posts_v1'
var KEY_NICK = 'xusheng_nickname_v1'

var TYPES = ['吉他', '尤克里里', '小提琴', '长笛', '口琴', '键盘']
var SHIPPING_OPTIONS = ['包邮到平台', '到付', '仅面交']
var SHIPPING_DESC = {
  '包邮到平台': '放手的人包邮寄到平台；平台承担寄给你的运费',
  '到付': '寄到平台运费到付；平台承担寄给你的运费',
  '仅面交': '仅支持与放手的人当面交接，不走快递'
}
var STATUS_TEXT = { available: '等待赠予', pending: '已选定', handed: '已交接' }
var WISH_STATUS_TEXT = { open: '等待被选中', chosen: '已被选中' }
var BOARDS = ['音乐日常', '保养与维修', '交接故事', '理念与建议']
var PALETTES = [
  ['#EDF2FD', '#DBE5FA'],
  ['#F2F2F2', '#E6E6E6'],
  ['#EDF2FD', '#D5E1F8'],
  ['#F5F7FB', '#E3E9F4'],
  ['#EDF2FD', '#DDE7FA'],
  ['#F2F2F2', '#E9E9E9']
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
      owner: '树歌', applicant: '', applyWhy: '', applyMusic: '', contact: '',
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
      shipping: '包邮到平台', image: '', status: 'pending', stage: '已选定心愿 · 待平台寄出',
      owner: '温叙', applicant: '树歌',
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
      owner: '江屿', applicant: '树歌',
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
    return wx.getStorageSync(KEY_NICK) || '树歌'
  } catch (e) {
    return '树歌'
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

function seedWishes () {
  var now = Date.now()
  return [
    {
      id: 'wish_1', nick: '树歌', wantType: '吉他',
      music: '目前跟老师学古典吉他，每天练一小时卡尔卡西，周末和两位朋友做小型室内合奏。',
      why: '一直在练古典指法，手里这把琴弦距偏高，很想认真接住一把适合练基础练习曲的琴，也会好好保养它。',
      care: '放在干燥的琴盒里，每月换弦并检查湿度，不会让它长期闲置。',
      contact: 'qing@example.com', status: 'chosen', chosenFor: 'seed_7', createdAt: now - 300000
    },
    {
      id: 'wish_2', nick: '沈舟', wantType: '不限，交给放手的人判断',
      music: '在社区合唱团弹伴奏，也在给两首原创民谣编和声，缺一件能随身带的小乐器。',
      why: '搬了三次家，以前那件琴在搬家时弄坏了。现在住处小，想有一件能陪我写歌、也能带去排练的乐器。',
      care: '每周至少弹两次，用完擦干净装好，定期换弦或调试。',
      contact: 'shenzhou@example.com', status: 'open', chosenFor: '', createdAt: now - 240000
    },
    {
      id: 'wish_3', nick: '小满', wantType: '尤克里里',
      music: '下班后自己弹唱，最近在学几首轻快的曲子，周末带去朋友的露天小聚。',
      why: '一直想从零开始学一件容易上手的小乐器，不需要多贵，只要它状态好、能稳定发声就够了。',
      care: '会买琴包和加湿袋，认真学基础指法，不让它落灰。',
      contact: 'xiaoman@example.com', status: 'open', chosenFor: '', createdAt: now - 180000
    },
    {
      id: 'wish_4', nick: '程野', wantType: '口琴',
      music: '写民谣，也喜欢在长途火车上吹点简单的布鲁斯段落。',
      why: '通勤路上想有一件真正能随身带着练的东西，口袋里放得住，停下来就能吹一会儿。',
      care: '用完擦干吹孔，单独收纳，不会和钥匙硬币混放。',
      contact: 'chengye@example.com', status: 'open', chosenFor: '', createdAt: now - 120000
    }
  ]
}

function loadWishes () {
  try {
    var raw = wx.getStorageSync(KEY_WISHES)
    if (raw && raw.length) return raw
  } catch (e) {}
  var s = seedWishes()
  saveWishes(s)
  return s
}

function saveWishes (wishes) {
  try { wx.setStorageSync(KEY_WISHES, wishes) } catch (e) {}
}

function saveWish (wish) {
  var wishes = loadWishes()
  for (var i = 0; i < wishes.length; i++) {
    if (wishes[i].id === wish.id) { wishes[i] = wish; break }
  }
  saveWishes(wishes)
  return wishes
}

function findWish (id) {
  var wishes = loadWishes()
  for (var i = 0; i < wishes.length; i++) {
    if (wishes[i].id === id) return wishes[i]
  }
  return null
}

function deleteWish (id) {
  var wishes = loadWishes().filter(function (w) { return w.id !== id })
  saveWishes(wishes)
  return wishes
}

function waitingCount () {
  return loadItems().filter(function (i) { return i.status === 'available' }).length
}

function openWishCount () {
  return loadWishes().filter(function (w) { return w.status === 'open' }).length
}

function seedPosts () {
  var now = Date.now()
  return [
    {
      id: 'post_1', nick: '许临', board: '交接故事',
      title: '那把琴在柜子里安静了三年，今天终于又有人弹它了',
      body: '签收照片发来的时候，我看了很久。不是因为它变新了，而是它终于又出现在某个人的房间里。放手不是结束，是换一个人继续写下去。',
      createdAt: now - 900000,
      replies: [
        { id: 'rep_1', nick: '林可', body: '读到这里很打动我。我也有一件闲置很久的，正在认真写它的来历。', createdAt: now - 800000 }
      ]
    },
    {
      id: 'post_2', nick: '沈知白', board: '保养与维修',
      title: '木头乐器过冬：加湿与存放的几个小习惯',
      body: '北方暖气房湿度常常掉到 30% 以下，琴盒里放一块加湿海绵、别贴着暖气片、每周开盒检查一次面板与琴颈，比事后补救省力得多。',
      createdAt: now - 700000,
      replies: [
        { id: 'rep_2', nick: '周砚', body: '补充一条：长时间不弹也记得把弦松半音，别一下子全松掉。', createdAt: now - 600000 }
      ]
    },
    {
      id: 'post_3', nick: '小满', board: '音乐日常',
      title: '下班后半小时，是我一天里最安静的时候',
      body: '不用练得多快，四根弦随便拨一拨，把白天的噪声慢慢放下来。很庆幸现在有了一件能陪我做完这件事的乐器。',
      createdAt: now - 500000,
      replies: []
    },
    {
      id: 'post_4', nick: '程野', board: '理念与建议',
      title: '为什么「不标价、不排名」让人松了一口气',
      body: '不再比较谁的东西更贵、谁的条件更好，剩下的就只有：你为什么想认真做音乐，以及我愿不愿意把它交给你。这样的交接轻很多。',
      createdAt: now - 400000,
      replies: []
    }
  ]
}

function loadPosts () {
  try {
    var raw = wx.getStorageSync(KEY_POSTS)
    if (raw && raw.length) return raw
  } catch (e) {}
  var s = seedPosts()
  savePosts(s)
  return s
}

function savePosts (posts) {
  try { wx.setStorageSync(KEY_POSTS, posts) } catch (e) {}
}

function findPost (id) {
  var posts = loadPosts()
  for (var i = 0; i < posts.length; i++) {
    if (posts[i].id === id) return posts[i]
  }
  return null
}

function addReply (id, reply) {
  var posts = loadPosts()
  for (var i = 0; i < posts.length; i++) {
    if (posts[i].id === id) {
      posts[i].replies = posts[i].replies || []
      posts[i].replies.push(reply)
      break
    }
  }
  savePosts(posts)
  return posts
}

module.exports = {
  TYPES: TYPES,
  BOARDS: BOARDS,
  SHIPPING_OPTIONS: SHIPPING_OPTIONS,
  SHIPPING_DESC: SHIPPING_DESC,
  STATUS_TEXT: STATUS_TEXT,
  WISH_STATUS_TEXT: WISH_STATUS_TEXT,
  uid: uid,
  tracking: tracking,
  artStyle: artStyle,
  artGlyph: artGlyph,
  seed: seed,
  loadItems: loadItems,
  saveItems: saveItems,
  saveItem: saveItem,
  findItem: findItem,
  seedWishes: seedWishes,
  loadWishes: loadWishes,
  saveWishes: saveWishes,
  saveWish: saveWish,
  findWish: findWish,
  deleteWish: deleteWish,
  waitingCount: waitingCount,
  openWishCount: openWishCount,
  loadPosts: loadPosts,
  savePosts: savePosts,
  findPost: findPost,
  addReply: addReply,
  getNick: getNick,
  setNick: setNick
}
