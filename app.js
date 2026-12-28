/* 启路 · 交互预览 v2.0
 * 口径依据：《启路——新手上路陪伴平台商业计划书（最终版·含广告收入）》
 * 先测后练 · 分档计价 · 长短两案 · 每关 2 小时 · 八项能力卡 · 同路人论坛
 * 全部支付、匹配、陪练员、能力单与论坛内容均为演示数据。
 */
(function () {
  'use strict';

  /* ============ 一、常量与基础数据 ============ */
  var KEY = 'qilu_preview_v2';
  var WD = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  var LEVELS = {
    veteran:    { id: 'veteran',    name: '有一定经验', add: 0,  short: '能独立开简单道路，想补具体场景' },
    occasional: { id: 'occasional', name: '偶尔上路',   add: 10, short: '敢开但不熟，变道、路口容易紧张' },
    novice:     { id: 'novice',     name: '几乎未上路', add: 15, short: '拿证后很少动车，先找回车感和信心' }
  };
  var LEVEL_ORDER = ['veteran', 'occasional', 'novice'];

  var TIERS = {
    basic: {
      id: 'basic', name: '基础档', en: 'FIRST DRIVE', tagline: '先把车开起来', base: 90,
      img: 'img/tier-basic.jpg', credit: '图：重庆轨交18 / CC BY-SA 4.0',
      contents: '起步停车、观察判断、简单道路',
      fit: '拿证后几乎没怎么开过，想先找回车感和观察习惯的人。',
      focus: ['起步停车', '观察判断', '简单道路', '小区支路'],
      levels: [
        '上车准备与座椅、后视镜调整',
        '起步、靠边停车与低速控车',
        '小区与支路行驶，学会提前观察',
        '简单道路独立行驶与自我修正',
        '第一次独立开到最近的便利店或公司'
      ]
    },
    pro: {
      id: 'pro', name: '进阶档', en: 'DAILY COMMUTE', tagline: '把通勤路开顺', base: 120,
      img: 'img/tier-pro.jpg', credit: '图：重庆轨交18 / CC BY-SA 4.0',
      contents: '通勤路线、变道并线、路口、泊车',
      fit: '能开但不敢变道、不敢进市区，或者停车总停不进去的人。',
      focus: ['通勤路线', '变道并线', '路口让行', '泊车入库'],
      levels: [
        '把常走的通勤路拆成 2–3 段逐个熟悉',
        '看镜、打灯、并线的完整动作',
        '复杂路口让行、转弯与待转区判断',
        '倒车入库、侧方停车与地库出入',
        '按导航独立完成一次通勤'
      ]
    },
    high: {
      id: 'high', name: '高阶档', en: 'MOUNTAIN CITY', tagline: '把山城难路开稳', base: 150,
      img: 'img/tier-high.jpg', credit: '图：Yumeto / CC BY-SA 4.0',
      contents: '坡道弯道、匝道立交、夜雨应对',
      fit: '已完成进阶练习，或经陪练员实车安全评估后，想攻克山城复杂路况的人。',
      focus: ['坡道弯道', '匝道立交', '夜雨应对', '地库坡道'],
      levels: [
        '坡道起步、跟车与弯道控速',
        '匝道进出与立交桥方向预判',
        '夜间会车、灯光使用与雨天跟车距离',
        '地库陡坡排队与窄路会车',
        '在陪练员陪同下独立完成一条山城难路'
      ]
    }
  };
  var TIER_ORDER = ['basic', 'pro', 'high'];

  var ABILITIES = [
    { id: 'start',       name: '起步停车', hint: '上车准备、起步、靠边停车' },
    { id: 'observe',     name: '观察判断', hint: '后视镜、盲区与风险预判' },
    { id: 'lane',        name: '变道并线', hint: '打灯、看镜、找空档' },
    { id: 'intersection',name: '路口让行', hint: '转弯、待转区与礼让行人' },
    { id: 'slope',       name: '坡道控制', hint: '坡道起步、跟车与控速' },
    { id: 'parking',     name: '泊车入库', hint: '倒车入库、侧方与地库' },
    { id: 'ramp',        name: '匝道立交', hint: '进出匝道与立交方向预判' },
    { id: 'nightrain',   name: '夜雨应对', hint: '夜间灯光与雨天跟车' }
  ];
  var ABILITY_IDS = ABILITIES.map(function (a) { return a.id; });
  var LV = {
    none:   { label: '未记录', cls: 'none' },
    guide:  { label: '需指导', cls: 'guide' },
    remind: { label: '需提醒', cls: 'remind' },
    indep:  { label: '可独立', cls: 'indep' }
  };
  var LV_ORDER = ['guide', 'remind', 'indep'];

  var MENTORS = [
    { id: 'm1', name: '周知远', initial: '周', gender: '男', years: 12, orders: 326, rating: 4.9, tiers: ['basic', 'pro', 'high'], tags: ['基础 / 进阶', '耐心讲解', '不急不催'], bio: '重庆主城驾龄 12 年，擅长帮拿证后不敢动车的学员找回车感；只提示、不抢方向盘。' },
    { id: 'm2', name: '苏晴',   initial: '晴', gender: '女', years: 9,  orders: 281, rating: 4.9, tiers: ['basic', 'pro'],       tags: ['基础 / 进阶', '女陪练员', '温柔细致'], bio: '习惯先把动作拆小、讲清楚再练，适合容易紧张的新手；可优先匹配女陪练员。' },
    { id: 'm3', name: '陈屿',   initial: '屿', gender: '男', years: 8,  orders: 214, rating: 4.8, tiers: ['pro', 'high'],         tags: ['进阶 / 高阶', '坡道弯道', '地库泊车'], bio: '熟悉山城坡道、窄路与商圈地库，擅长把停车和坡道起步拆成可重复的步骤。' },
    { id: 'm4', name: '林岚',   initial: '岚', gender: '女', years: 11, orders: 352, rating: 4.9, tiers: ['pro', 'high'],         tags: ['进阶 / 高阶', '夜雨应对', '立交匝道'], bio: '夜间与雨天陪练经验丰富，会提前讲清匝道和立交的走法，再让你独立完成。' },
    { id: 'm5', name: '贺川',   initial: '川', gender: '男', years: 15, orders: 298, rating: 4.8, tiers: ['basic', 'pro'],         tags: ['基础', '起步停车', '观察判断'], bio: '带过很多“本本族”，说话慢、指令清楚，重点帮你养成看镜和预判的习惯。' }
  ];

  var PROMISES = [
    { t: '先测后选', d: '先看清经验等级与短板，再决定档位和方案。' },
    { t: '价格透明', d: '档位单价、附加费与方案规则在下单页逐项公示，款项经持牌支付机构分账。' },
    { t: '未练可退', d: '长期方案未使用的课时，按下单单价全额退还。' },
    { t: '过程可查', d: '身份核验、行程分享、一键求助、关后复盘一应俱全，投诉 24 小时内响应。' }
  ];

  var STEPS = [
    { n: '1', t: '测评', d: '约 3 分钟交通情景测试＋问卷，粗分三类经验等级；首课由陪练员实车复核。' },
    { n: '2', t: '点路', d: '标出起点、终点与常用时段，把“敢开的路”一关一关标出来。' },
    { n: '3', t: '定案', d: '确认档位与关卡，选择长期或短期方案，价格与规则逐项写清。' },
    { n: '4', t: '陪练', d: '陪练员坐副驾讲解，每关 2 小时；方向盘始终在你手里。' },
    { n: '5', t: '结业', d: '连续两次完成目标路线且无需关键提醒，出具能力单。' }
  ];

  /* ============ 二、图标与通用工具 ============ */
  var ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-6h5v6"/>',
    map: '<path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4Z"/><path d="M9 4v13M15 6.5v13"/>',
    forum: '<path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9.5h8M8 12.5h5"/>',
    order: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20c1.2-4 4-5.5 7.5-5.5s6.3 1.5 7.5 5.5"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
    check: '<path d="M4.5 12.5l5 5 10-11"/>',
    shield: '<path d="M12 3 5 6v5.5c0 4.5 3 7.7 7 9.5 4-1.8 7-5 7-9.5V6l-7-3Z"/><path d="M9 12l2.2 2.2L15.5 9.5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/>',
    comment: '<path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9.5h8M8 12.5h5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="m8.2 10.8 6.6-3.6M8.2 13.2l6.6 3.6"/>',
    phone: '<path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z"/>',
    sos: '<path d="M12 3 3 20h18L12 3Z"/><path d="M12 9.5v5M12 17.2v.3"/>',
    pin: '<path d="M12 21s6.5-5.3 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15.7 12 21 12 21Z"/><circle cx="12" cy="10" r="2.3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m18.5 16 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.3"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 14h2"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    gift: '<rect x="3" y="8" width="18" height="4"/><path d="M5 12v8h14v-8M12 8v12"/><path d="M12 8C9 8 7 6.8 7 5.2 7 3.6 9.5 3.2 12 8Zm0 0c3 0 5-1.2 5-2.8 0-1.6-2.5-2-5 2.8Z"/>',
    edit: '<path d="M4 20h4l11-11-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    car: '<path d="M4 16v-3l2-5h12l2 5v3"/><path d="M3 16h18v3h-2.5v-1.5h-13V19H3v-3Z"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5"/>'
  };

  function ic(name, cls) {
    return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function num(n) {
    n = Math.round(Number(n) * 100) / 100;
    return (Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : n.toFixed(1)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function yuan(n) { return '¥' + num(n); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function dateLabel(ts) {
    var d = new Date(ts);
    return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function levelOf(id) { return LEVELS[id] || LEVELS.veteran; }
  function tierOf(id) { return TIERS[id] || TIERS.basic; }
  function mentorOf(id) { for (var i = 0; i < MENTORS.length; i++) if (MENTORS[i].id === id) return MENTORS[i]; return MENTORS[0]; }

  /* ============ 三、状态与计费 ============ */
  function defaultState() {
    var ab = {};
    ABILITY_IDS.forEach(function (k) { ab[k] = 'none'; });
    var grad = {};
    TIER_ORDER.forEach(function (k) { grad[k] = false; });
    return {
      v: 2, assessment: null, orders: [], abilities: ab, graduated: grad,
      posts: clone(SEED_POSTS), tipTotal: 0, adClosed: false
    };
  }
  function loadState() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      var s = JSON.parse(raw);
      if (!s || s.v !== 2) return defaultState();
      var d = defaultState();
      s.abilities = Object.assign(d.abilities, s.abilities || {});
      s.graduated = Object.assign(d.graduated, s.graduated || {});
      s.orders = Array.isArray(s.orders) ? s.orders : [];
      s.posts = Array.isArray(s.posts) && s.posts.length ? s.posts : d.posts;
      s.tipTotal = Number(s.tipTotal) || 0;
      return s;
    } catch (e) { return defaultState(); }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 忽略无痕模式等写入失败 */ }
  }
  var S;

  function hourly(tierId, levelId) {
    return tierOf(tierId).base + levelOf(levelId).add;
  }
  function hasPriorLong() {
    return S.orders.some(function (o) { return o.plan === 'long' && o.status !== 'cancelled'; });
  }
  /* 计费口径：
   * 课费总额 = (档位时薪 + 经验附加费) × 小时数
   * 长期：一次性手续费 = 两小时课费 × 1.8 = 当前时薪 × 2 × 1.8（同一客户仅首单收取）
   *       平台所得 = min(课费总额, 手续费)，从课费中扣抵，不足部分不再追缴；其余归陪练员
   * 短期：平台所得 = 课费总额 × 10%，陪练员所得 = 90%
   */
  function calc(tierId, levelId, plan, hours, priorLong) {
    var rate = hourly(tierId, levelId);
    var total = Math.round(rate * hours * 100) / 100;
    var feeFull = Math.round(rate * 2 * 1.8 * 100) / 100;
    var fee = plan === 'long' ? (priorLong ? 0 : feeFull) : 0;
    var platform, mentor;
    if (plan === 'long') {
      platform = Math.min(total, fee);
      mentor = Math.round((total - platform) * 100) / 100;
    } else {
      platform = Math.round(total * 0.1 * 100) / 100;
      mentor = Math.round((total - platform) * 100) / 100;
    }
    return {
      base: tierOf(tierId).base, add: levelOf(levelId).add, rate: rate, hours: hours, total: total,
      feeFull: feeFull, fee: fee, waive: plan === 'long' && !!priorLong,
      shortfall: plan === 'long' ? Math.max(0, Math.round((fee - total) * 100) / 100) : 0,
      platform: platform, mentor: mentor
    };
  }
  function matchMentor(order) {
    var prefer = order.gender || '不限';
    var pool = MENTORS.filter(function (m) { return m.tiers.indexOf(order.tier) >= 0; });
    if (!pool.length) pool = MENTORS.slice();
    if (prefer === '女') {
      var f = pool.filter(function (m) { return m.gender === '女'; });
      if (f.length) pool = f;
    } else if (prefer === '男') {
      var m = pool.filter(function (x) { return x.gender === '男'; });
      if (m.length) pool = m;
    }
    var seed = 0;
    for (var i = 0; i < order.id.length; i++) seed = (seed * 31 + order.id.charCodeAt(i)) >>> 0;
    return pool[seed % pool.length];
  }

  /* ============ 四、论坛演示内容 ============ */
  var CATS = {
    diary:    { name: '通关日记', cls: 'diary' },
    qa:       { name: '路线问答', cls: 'qa' },
    tips:     { name: '经验分享', cls: 'tips' },
    official: { name: '官方公告', cls: 'official' }
  };
  var CAT_LIST = [['all', '全部'], ['diary', '通关日记'], ['qa', '路线问答'], ['tips', '经验分享'], ['official', '官方公告']];

  var SEED_POSTS = [
    {
      id: 'p1', cat: 'official', pinned: true, author: '启路小助手', initial: '启', role: '官方账号 · 演示',
      time: '3 天前', likes: 46, liked: false, mine: false,
      title: '欢迎来到同路人论坛｜发帖前请先看这三条',
      body: '这里是「启路」交互预览里的同路人论坛：可以记录一次通关、问一条不敢走的路，也可以分享一个小技巧。\n\n发帖前请留意：一、不发布真实姓名、手机号、车牌和住址等个人信息；二、不发布广告、推销或诱导私下交易的内容；三、尊重每一位还在慢慢变勇敢的新手，不嘲讽、不催促。\n\n本预览内所有帖子、点赞与评论均为虚构的演示内容，你发布的内容只保存在当前浏览器本机，不会上传到任何服务器。',
      comments: [
        { id: 'c1', author: '小满', initial: '满', tag: '', time: '2 天前', text: '收到，先测后选这一点真的很重要，我就是测完才知道自己该从基础档开始。' },
        { id: 'c2', author: '启路小助手', initial: '启', tag: '官方', time: '2 天前', text: '补充一句：论坛里的经验只作参考，具体练什么、怎么练，以陪练员课后复盘和你自己的感受为准。' }
      ]
    },
    {
      id: 'p2', cat: 'diary', pinned: false, author: '小满', initial: '满', role: '拿证 8 个月 · 进阶档',
      time: '5 小时前', likes: 128, liked: false, mine: false,
      title: '从不敢并线到独立开完 12 公里通勤路',
      body: '拿证 8 个月，我的车一直停在小区地库，最远只敢开到门口超市。第一次测评结果是「偶尔上路」，每小时加 10 元附加费，系统建议我从进阶档开始。\n\n我选了长期方案，先付了 6 小时。第一关就在每天上班的那条路上练，陪练员让我自己看镜、打灯、找空档，只在旁边提醒。手续费是从课费里扣抵的，我专门问清楚了：两小时课费乘 1.8，首单扣抵不足的部分不会追缴，后面再约也不再收。\n\n现在第三关结束，我已经能连续两次独立开完这条 12 公里的路。最开心的不是“会开了”，而是终于不用每天求人顺路带我了。',
      comments: [
        { id: 'c3', author: '阿哲', initial: '哲', tag: '', time: '4 小时前', text: '同进阶档！变道看镜那一步我练了两关才顺，你已经很棒了。' },
        { id: 'c4', author: '橙子', initial: '橙', tag: '', time: '3 小时前', text: '“不用每天求人顺路带我了”太真实了，祝一路顺利。' }
      ]
    },
    {
      id: 'p3', cat: 'qa', pinned: false, author: '阿哲', initial: '哲', role: '拿证 3 个月 · 基础档',
      time: '8 小时前', likes: 37, liked: false, mine: false,
      title: '新手第一次独自去商圈，地库入口该怎么选？',
      body: '周末第一次自己开车去观音桥附近的商场（演示路线），导航有两条进地库的路：一条要连续变两条道右转，另一条要绕一小圈但车少。我应该选哪条？地库坡道排队要注意什么？',
      comments: [
        { id: 'c5', author: '陈屿', initial: '屿', tag: '陪练员', time: '7 小时前', text: '建议选绕一小圈、车少的那条。新手先把“变道 + 找入口”拆开，压力会小很多；进地库前提前减速，坡道跟车留出距离，出库时注意坡顶视线盲区。' },
        { id: 'c6', author: '林间', initial: '林', tag: '', time: '6 小时前', text: '我的经验是先在导航里看清楚入口在左侧还是右侧，临近再变道就来不及了。' }
      ]
    },
    {
      id: 'p4', cat: 'tips', pinned: false, author: '林间', initial: '林', role: '拿证 1 年 · 高阶档',
      time: '1 天前', likes: 86, liked: false, mine: false,
      title: '夜雨开车，我记住的三个小动作',
      body: '拿到本一年，真正让我紧张的是下班后的夜雨。高阶档练了三次，陪练员没有讲大道理，只让我反复做三个动作。\n\n第一，出门前把灯光拨到正确位置，别只开示廓灯；第二，跟车距离比平时再拉远一点，看到前车尾灯就轻收油门；第三，变道前提早打灯、多看一次后视镜，不急着抢那一个空档。\n\n首年不开高速关卡，练的都是城市道路和匝道。慢一点没关系，稳比快重要。',
      comments: [
        { id: 'c7', author: '苏晴', initial: '晴', tag: '陪练员', time: '22 小时前', text: '总结得很清楚。夜雨里最怕的是“看不清还跟得近”，把距离拉开就多了一半余地。' }
      ]
    },
    {
      id: 'p5', cat: 'diary', pinned: false, author: '橙子', initial: '橙', role: '拿证 5 个月 · 进阶档',
      time: '2 天前', likes: 203, liked: false, mine: false,
      title: '第二次独立通关，我拿到结业能力单了',
      body: '第一次复盘时，八项能力卡里我还有三项是「需提醒」，说不失落是假的。陪练员说结业标准是连续两次完成目标路线且无需关键提醒，急不来。\n\n第二关我把路线拆成了三段：小区出口、主路并线、公司地库。每段都让我自己先做，做完再复盘。第二次通关时我一次关键提醒都没有用到，能力单上“变道并线”和“路口让行”也终于亮成了「可独立」。\n\n能力单不是驾照，也不是什么安全保证，但它把我这五个月的变化记下来了。',
      comments: [
        { id: 'c8', author: '小北', initial: '北', tag: '', time: '1 天前', text: '恭喜结业！连续两次独立完成，看起来简单，做起来真的需要沉住气。' }
      ]
    },
    {
      id: 'p6', cat: 'qa', pinned: false, author: '小北', initial: '北', role: '准备下单 · 尚未测评',
      time: '2 天前', likes: 54, liked: false, mine: false,
      title: '长期方案的手续费到底怎么算？会重复收吗？',
      body: '看价格页有点没算明白：长期方案同档同价，为什么分账表里长期只买 3 小时，平台所得是 270 元、陪练员是 0 元？如果我后面再买课时，还会再收手续费吗？',
      comments: [
        { id: 'c9', author: '启路小助手', initial: '启', tag: '官方', time: '2 天前', text: '以基础档、有一定经验为例：时薪 90 元，两小时课费 180 元，手续费是 180×1.8＝324 元。只买 3 小时时课费总额 270 元，平台先从课费中扣抵 270 元，余下 54 元不再追缴；同一客户后续课时不再收手续费，课费全部归陪练员。' },
        { id: 'c10', author: '小满', initial: '满', tag: '', time: '1 天前', text: '我下单前也问过这个，页面把“课费总额、扣抵、陪练员所得”都逐项写出来了，看完就比较安心。' }
      ]
    },
    {
      id: 'p7', cat: 'official', pinned: false, author: '启路小助手', initial: '启', role: '官方账号 · 演示',
      time: '4 天前', likes: 31, liked: false, mine: false,
      title: '关于广告：首年不接广告，第 2 年起才会出现',
      body: '启路首年专注把服务体验做好，不接广告。从第 2 年起，才会逐步开展与车企、4S 店、车内用品、车后服务和同城服务的合作。\n\n所有广告都会明确标注“广告”，开屏可一键关闭；陪练行车途中不推送，也不由陪练员口头推销；不向广告主提供用户个人信息；广告收入不影响陪练员派单与评价。\n\n你现在在预览里看到的“广告”框只是演示占位，目前没有任何签约合作，点击关闭也不会影响使用。',
      comments: []
    }
  ];

  /* ============ 五、界面基础设施：路由 / 弹层 / 提示 ============ */
  var view = document.getElementById('view');
  var tabbarEl = document.getElementById('tabbar');
  var overlayEl = document.getElementById('overlay');
  var toastEl = document.getElementById('toast');
  var timers = [], toastTimer = null;
  var rvDraft = null, bk = null, bkKey = '', assessDraft = null, forumFilter = 'all', activeOrderId = '';

  function clearTimers() {
    timers.forEach(function (id) { clearTimeout(id); });
    timers = [];
  }
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2300);
  }
  function openSheet(inner) {
    overlayEl.innerHTML = '<div class="sheet-mask" data-act="close-sheet"></div><div class="sheet" role="dialog" aria-modal="true">' + inner + '</div>';
  }
  function closeSheet() { overlayEl.innerHTML = ''; }
  function sheetHead(title, sub) {
    return '<div class="grip"></div><div class="sheet-h"><div><h3>' + title + '</h3>' + (sub ? '<div class="tiny muted" style="margin-top:2px">' + sub + '</div>' : '') + '</div><button class="iconbtn" style="margin-left:0" data-act="close-sheet" aria-label="关闭">' + ic('close') + '</button></div>';
  }
  function parseHash() {
    var raw = location.hash.replace(/^#\/?/, '');
    if (!raw) raw = 'home';
    var qi = raw.indexOf('?');
    var path = qi >= 0 ? raw.slice(0, qi) : raw;
    var qs = qi >= 0 ? raw.slice(qi + 1) : '';
    var parts = path.split('/').filter(Boolean).map(function (s) { try { return decodeURIComponent(s); } catch (e) { return s; } });
    var query = {};
    qs.split('&').forEach(function (kv) {
      if (!kv) return;
      var i = kv.indexOf('=');
      var k = i >= 0 ? kv.slice(0, i) : kv;
      var v = i >= 0 ? kv.slice(i + 1) : '';
      try { query[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) { /* ignore */ }
    });
    return { parts: parts, query: query, raw: raw };
  }
  function go(hash) {
    if (location.hash === hash) renderRoute();
    else location.hash = hash;
  }
  var TABS = [
    ['home', '首页', '#/home'],
    ['routes', '路线', '#/routes'],
    ['forum', '论坛', '#/forum'],
    ['orders', '订单', '#/orders'],
    ['me', '我的', '#/me']
  ];
  function renderTabs(active) {
    tabbarEl.innerHTML = TABS.map(function (t) {
      return '<button class="tab' + (t[0] === active ? ' on' : '') + '" data-act="go" data-arg="' + t[2] + '">' + ic(t[0]) + '<span>' + t[1] + '</span></button>';
    }).join('');
  }
  function appbar(title, sub, backHash) {
    return '<div class="appbar">' +
      (backHash ? '<button class="iconbtn" data-act="go" data-arg="' + esc(backHash) + '" aria-label="返回">' + ic('back') + '</button>' : '') +
      '<div class="grow"><div class="ttl">' + esc(title) + '</div>' + (sub ? '<div class="sub">' + esc(sub) + '</div>' : '') + '</div></div>';
  }
  function secHead(kicker, title, moreLabel, moreHash) {
    return '<div class="sec-head"><div><div class="kicker">' + esc(kicker) + '</div><h3>' + esc(title) + '</h3></div>' +
      (moreLabel ? '<button class="more" data-act="go" data-arg="' + esc(moreHash) + '">' + esc(moreLabel) + ic('right') + '</button>' : '') + '</div>';
  }
  function emptyState(iconName, title, text, btnLabel, hash) {
    return '<div class="sec"><div class="card center" style="padding:32px 18px">' +
      '<div style="width:56px;height:56px;border-radius:50%;background:var(--green-50);color:var(--green-700);display:grid;place-items:center;margin:0 auto 12px"><span style="width:26px;height:26px;display:block">' + ic(iconName) + '</span></div>' +
      '<b style="font-size:16px">' + esc(title) + '</b><p class="small muted" style="margin-top:6px;line-height:1.7">' + esc(text) + '</p>' +
      (btnLabel ? '<button class="btn primary mt16" data-act="go" data-arg="' + esc(hash) + '">' + esc(btnLabel) + '</button>' : '') +
      '</div></div>';
  }
  function creditTag(text) { return '<span class="credit">' + esc(text) + '</span>'; }

  function renderRoute() {
    clearTimers();
    closeSheet();
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    var r = parseHash();
    var page = r.parts[0] || 'home';
    var arg = r.parts[1] || '';
    var html = '', tab = '';
    if (page === 'home') { html = pageHome(); tab = 'home'; }
    else if (page === 'routes') { html = pageRoutes(); tab = 'routes'; }
    else if (page === 'route') { html = pageRoute(arg); tab = 'routes'; }
    else if (page === 'assess') { html = pageAssess(); tab = 'home'; }
    else if (page === 'booking') { html = pageBooking(arg, r.query, r.raw); tab = 'routes'; }
    else if (page === 'matching') { html = pageMatching(arg); tab = 'orders'; }
    else if (page === 'order') { html = pageOrder(arg); tab = 'orders'; }
    else if (page === 'orders') { html = pageOrders(); tab = 'orders'; }
    else if (page === 'forum') { html = pageForum(); tab = 'forum'; }
    else if (page === 'post') { html = pagePost(arg); tab = 'forum'; }
    else if (page === 'me') { html = pageMe(); tab = 'me'; }
    else {
      html = pageHome(); tab = 'home';
      if (location.hash && history.replaceState) { try { history.replaceState(null, '', '#/home'); } catch (e) {} }
    }
    view.innerHTML = html;
    renderTabs(tab);
    view.scrollTop = 0;
    afterRender(page, arg, r);
  }

  /* ============ 六、页面：首页 ============ */
  function pageHome() {
    var tierCards = TIER_ORDER.map(function (id) {
      var t = TIERS[id];
      return '<button class="tier" data-act="go" data-arg="#/route/' + id + '">' +
        '<div class="ph"><img src="' + t.img + '" alt="' + esc(t.name) + '场景实景示意（非服务现场照片）" loading="lazy">' +
        '<span class="tag">' + t.en + '</span>' + creditTag(t.credit) + '</div>' +
        '<div class="tb"><div class="grow"><h4>' + t.name + '<small>' + esc(t.tagline) + ' · ' + esc(t.contents) + '</small></h4></div>' +
        '<div class="price"><b>' + t.base + '</b><i>元/小时起</i><small>有一定经验价 · 每关 2 小时</small></div></div></button>';
    }).join('');

    var stepsHtml = STEPS.map(function (s) {
      return '<div class="step"><span class="n">' + s.n + '</span><div class="grow"><b>' + s.t + '</b><p>' + esc(s.d) + '</p></div></div>';
    }).join('');

    var promHtml = PROMISES.map(function (p, i) {
      return '<div class="prom"><b><span class="pn">' + (i + 1) + '</span>' + p.t + '</b><p>' + esc(p.d) + '</p></div>';
    }).join('');

    var abHtml = ABILITIES.map(function (a) { return '<span>' + a.name + '</span>'; }).join('');

    var adHtml = S.adClosed
      ? '<div class="note gray">广告位已关闭（演示）。首年不接广告；第 2 年起的广告位均可一键关闭，行车途中不推送。</div>'
      : '<div class="adbox"><span class="adtag">广告</span><div class="grow"><b>首页横幅 · 演示占位</b><span>首年不接广告，第 2 年起开放；当前尚无签约合作。一键关闭、不追踪、不影响派单与评价。</span></div><button class="link" data-act="close-ad">关闭</button></div>';

    return '<div class="page anim">' +
      '<div class="homebar"><div class="brand"><span class="mark">启</span><div><div class="bn">启路 <small>QILU</small></div><div class="bs">持证新手的「目的地通关」陪练平台</div></div></div>' +
      '<span class="city"><span class="dot"></span>重庆首发</span></div>' +

      '<section class="hero"><img src="img/hero.jpg" alt="重庆夜景与跨江大桥实景示意">' +
      '<div class="hero-in"><div class="hero-kicker">每一程新路，都有人陪你启程</div>' +
      '<h1>启一条新路，<br>敢<em>独自</em>出发。</h1>' +
      '<p class="lead">方向盘始终在你手里。先测评、点路、定案，由认证陪练员坐副驾讲解，一关一关陪你独立出发。</p>' +
      '<div class="hero-cta"><button class="btn accent" data-act="go" data-arg="#/assess">3 分钟先测评' + ic('right') + '</button><button class="btn glass" data-act="go" data-arg="#/routes">看价格</button></div>' +
      '<div class="credit">实景示意图 · 重庆 · 图：Prof.Chen Hualin / CC BY-SA 4.0</div></div></section>' +

      '<div class="facts">' +
      '<div class="fact"><b>90<i>元/时起</i></b><span>三档时薪</span></div>' +
      '<div class="fact"><b>3<i>分钟</i></b><span>入门测评</span></div>' +
      '<div class="fact"><b>2<i>小时/关</i></b><span>一关一关陪</span></div>' +
      '<div class="fact"><b>8<i>项能力卡</i></b><span>进步看得见</span></div></div>' +

      '<section class="sec">' + secHead('HOW IT WORKS', '服务五步', '看路线', '#/routes') +
      '<div class="steps">' + stepsHtml + '</div></section>' +

      '<section class="sec">' + secHead('PRICING', '按经验与难度，分档计价', '价格与分账', '#/routes') +
      '<p class="sec-lead">每小时计价。前两类经验每小时分别加收 15 元 / 10 元附加费，首课由陪练员实车复核等级。</p>' + tierCards + '</section>' +

      '<section class="sec">' + secHead('TWO PLANS', '长期 / 短期，同档同价', '看分账示例', '#/routes') +
      '<div class="duo">' +
      '<div class="plan-box"><h4><span class="pd"></span>长期方案</h4><ul><li>适合需要<b>持续陪练</b>的人</li><li><b>至少 3 小时</b>，先付款</li><li>一次性手续费 = 两小时课费 × 1.8，仅向陪练员收取</li><li>同一客户后续不再收取，课费全归陪练员</li></ul></div>' +
      '<div class="plan-box short"><h4><span class="pd"></span>短期方案</h4><ul><li>适合<b>临时、单项</b>需求</li><li><b>按次下单</b>，每次 2 小时起</li><li>每次课费抽成 10%</li><li>陪练员每次得 90%</li></ul></div></div>' +
      '<div class="note gray mt12"><div>两种方案同档同价，区别只是平台向陪练员收费的方式；经验附加费计入课费总额，一并参与分配。</div></div></section>' +

      '<section class="sec">' + secHead('OUR PROMISE', '四项承诺') + '<div class="prom-grid">' + promHtml + '</div></section>' +

      '<section class="sec">' +
      '<div class="scene"><img src="img/scene-parking.jpg" alt="地下车库泊车场景实景示意" loading="lazy">' + creditTag('图：Friedrich Haag / CC BY-SA 4.0') +
      '<div class="sc-in"><b>先测一测，再决定从哪一关开始</b><span>约 3 分钟交通情景测试＋问卷，粗分三类经验等级</span></div></div>' +
      '<button class="btn primary block mt12" data-act="go" data-arg="#/assess">' + ic('spark') + '开始 3 分钟测评</button>' +
      '<p class="tiny muted mt8">测评结果只用于推荐起点档位与每小时附加费；首课由陪练员实车复核，经确认后可调整后续课时的等级。</p></section>' +

      '<section class="sec">' + secHead('ABILITY CARD', '八项能力卡，如实记录') +
      '<div class="ability-chips">' + abHtml + '</div>' +
      '<div class="note gray mt12"><div>每项按「需指导 / 需提醒 / 可独立」三级记录。能力单只记录练习事实，<b>不是驾驶资格证明，也不构成安全担保</b>。</div></div></section>' +

      '<section class="sec">' + secHead('YOUR CO-PILOT', '陪练员准入与边界') +
      '<div class="card"><div class="klist">' +
      '<div class="kitem"><span class="kn">1</span><div><b>驾龄 5 年以上</b>，无重大责任事故、酒驾、危险驾驶记录。</div></div>' +
      '<div class="kitem"><span class="kn">2</span><div>通过<b>试讲、路考、应急考核</b>，方可进入演示匹配池。</div></div>' +
      '<div class="kitem"><span class="kn">3</span><div>行前核验<b>驾驶证、行驶证、交强险与商业险、车况</b>；首年使用用户本人车辆，陪练员按单合作。</div></div>' +
      '<div class="kitem"><span class="kn">4</span><div>行中分级选路，恶劣天气可改期，用户可<b>随时叫停</b>，同性别可选；行后复盘与双向评价。</div></div>' +
      '</div><div class="note mt12"><div>启路<b>不办驾考培训、不代驾，也不承诺“包会”</b>。陪练员只做提示与讲解，出现紧急危险时按应急预案处置。首年不开设高速关卡；实习期用户上高速，须由持相应或更高准驾车型驾驶证三年以上者陪同。</div></div></div></section>' +

      '<section class="sec">' + adHtml + '</section>' +

      '<div class="foot"><b>启路 · 交互预览（演示版）</b>支付、匹配、陪练员、能力单与论坛内容均为演示数据，不真实扣款、不构成服务承诺。<br>实景图片来自 Wikimedia Commons（CC BY-SA 4.0），已裁切压缩；仅作场景示意，非服务现场照片。</div>' +
      '</div>';
  }

  /* ============ 七、页面：路线与价格 ============ */
  function pageRoutes() {
    var al = S.assessment ? S.assessment.level : '';
    var cols = LEVEL_ORDER.map(function (lv) {
      var L = LEVELS[lv];
      return { id: lv, name: L.name, add: L.add };
    });
    var head = '<tr><th>档位</th>' + cols.map(function (c) {
      return '<th class="' + (al === c.id ? 'hl' : '') + '">' + c.name + '<small>' + (c.add ? '附加费 +' + c.add + ' 元/时' : '无附加费') + '</small></th>';
    }).join('') + '</tr>';
    var rows = TIER_ORDER.map(function (tid) {
      var t = TIERS[tid];
      return '<tr><th>' + t.name + '<small>' + esc(t.contents) + '</small></th>' + cols.map(function (c) {
        return '<td class="' + (al === c.id ? 'hl' : '') + '">' + (t.base + c.add) + '</td>';
      }).join('') + '</tr>';
    }).join('');

    var compact = TIER_ORDER.map(function (tid) {
      var t = TIERS[tid];
      return '<button class="tier-compact" data-act="go" data-arg="#/route/' + tid + '">' +
        '<img src="' + t.img + '" alt="' + esc(t.name) + '实景示意" loading="lazy">' +
        '<div class="tcn"><b>' + t.name + ' · ' + esc(t.tagline) + '</b><small>' + esc(t.contents) + '</small></div>' +
        '<div class="tcp"><b>' + t.base + ' 元/时起</b><small>每关 2 小时</small></div></button>';
    }).join('');

    var splitRows = [
      ['短期 2 小时', '180', '18', '162'],
      ['长期仅 3 小时', '270', '270', '0'],
      ['长期累计 10 小时', '900', '324', '576'],
      ['长期累计 40 小时', '3,600', '324', '3,276']
    ].map(function (r) {
      return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td><td class="hl">' + r[2] + '</td><td>' + r[3] + '</td></tr>';
    }).join('');

    return '<div class="page anim">' +
      appbar('路线与价格', '先测后选 · 分档计价 · 长短两案', '#/home') +
      '<section class="sec">' + secHead('HOURLY RATE', '三档时薪（元/小时）', S.assessment ? '重新测评' : '先测评', '#/assess') +
      '<p class="sec-lead">档位时薪 ＋ 经验附加费 ＝ 每小时单价。前两类经验每小时分别加收 15 元、10 元；每关 2 小时，首课由陪练员实车复核等级。</p>' +
      '<div class="card tbl-card"><table class="ptbl"><thead>' + head + '</thead><tbody>' + rows + '</tbody></table>' +
      '<div class="tbl-note">示例：基础档＋几乎未上路＝90＋15＝105 元/小时，一关 2 小时课费 210 元。表中为演示口径，实际以下单页逐项公示为准。</div></div></section>' +

      '<section class="sec">' + secHead('ROUTE TIERS', '选择你的起点档位') + compact + '</section>' +

      '<section class="sec">' + secHead('LONG VS SHORT', '长期方案 vs 短期方案') +
      '<div class="duo">' +
      '<div class="plan-box"><h4><span class="pd"></span>长期方案</h4><ul><li><b>适合</b>：需要持续陪练</li><li><b>购买</b>：至少 3 小时，先付款</li><li><b>平台收费</b>：一次性手续费＝两小时课费×1.8，仅向陪练员收取</li><li><b>后续</b>：同一客户不再收取，课费全部归陪练员</li><li><b>陪练员所得</b>：课费总额−手续费</li></ul></div>' +
      '<div class="plan-box short"><h4><span class="pd"></span>短期方案</h4><ul><li><b>适合</b>：临时、单项需求</li><li><b>购买</b>：按次下单，每关 2 小时</li><li><b>平台收费</b>：每次课费抽成 10%</li><li><b>后续</b>：每次照常抽成</li><li><b>陪练员所得</b>：课费总额的 90%</li></ul></div></div>' +
      '<div class="note gray mt12"><div>两种方案<b>同档同价</b>，区别只在于平台向陪练员收费的方式。经验附加费计入课费总额，一并参与分配。手续费从该客户的课费中依次扣抵，陪练员无须另行垫付；客户提前结束、扣抵不足的部分不再追缴。</div></div></section>' +

      '<section class="sec">' + secHead('REVENUE SPLIT', '分账示例') +
      '<div class="card tbl-card"><table class="ptbl split"><thead><tr><th>情形</th><th>用户支付</th><th>平台所得</th><th>陪练员所得</th></tr></thead><tbody>' + splitRows + '</tbody></table>' +
      '<div class="tbl-note">以<b>基础档、有一定经验、无附加费</b>为例，手续费＝90×2×1.8＝324 元。长期仅 3 小时时，平台从课费中扣抵 270 元，余下 54 元不再追缴；长期累计 40 小时后，平台仍只收 324 元。金额单位：元。</div></div></section>' +

      '<section class="sec">' + secHead('TIPS & REFUND', '打赏、退款与承诺') +
      '<div class="card"><div class="klist">' +
      '<div class="kitem"><span class="kn">' + ic('gift') + '</span><div><b>打赏随心</b>：课后可自愿打赏，全额归陪练员，支付通道费由平台承担；打赏与否不影响派单、评价和服务质量。</div></div>' +
      '<div class="kitem"><span class="kn">' + ic('shield') + '</span><div><b>未练可退</b>：长期方案未使用的课时，按下单单价全额退还。</div></div>' +
      '<div class="kitem"><span class="kn">' + ic('phone') + '</span><div><b>过程可查</b>：身份核验、行程分享、一键求助、关后复盘；投诉 24 小时内响应。</div></div>' +
      '</div></div></section>' +

      '<div class="pad mt16"><button class="btn accent block" data-act="go" data-arg="#/assess">' + ic('spark') + '先做 3 分钟测评，再选档位</button></div>' +
      '<div class="foot">价格与分账规则依据商业计划书最终版口径；本页金额与支付均为演示，不构成真实交易或服务承诺。</div>' +
      '</div>';
  }

  /* ============ 八、页面：档位详情 ============ */
  function pageRoute(tierId) {
    if (!TIERS[tierId]) {
      return '<div class="page anim">' + appbar('档位详情', '', '#/routes') + emptyState('map', '没有找到这个档位', '请回到路线页查看基础档、进阶档与高阶档。', '查看全部路线', '#/routes') + '</div>';
    }
    var t = TIERS[tierId];
    var ul = S.assessment ? S.assessment.level : '';
    var lvRows = LEVEL_ORDER.map(function (lid) {
      var L = LEVELS[lid], on = ul === lid, per = t.base + L.add;
      return '<div class="lv-row' + (on ? ' on' : '') + '"><div class="ln">' + L.name + (on ? ' · 你的测评结果' : '') +
        '<small>' + (L.add ? '含 ' + L.add + ' 元/小时附加费' : '无附加费') + ' · 每关 2 小时 ' + num(per * 2) + ' 元</small></div>' +
        '<div class="lp">' + per + ' 元/时</div></div>';
    }).join('');
    var levelsHtml = t.levels.map(function (x, i) {
      return '<div class="kitem"><span class="kn">' + (i + 1) + '</span><div>' + esc(x) + '</div></div>';
    }).join('');
    var userLv = ul || (S.assessment ? S.assessment.level : 'veteran');
    var scene = tierId === 'pro'
      ? '<section class="sec">' + secHead('REAL SCENE', '泊车与地库，单独练到稳') +
        '<div class="scene"><img src="img/scene-parking.jpg" alt="地下车库泊车场景实景示意" loading="lazy">' + creditTag('图：Friedrich Haag / CC BY-SA 4.0') +
        '<div class="sc-in"><b>倒车入库 · 侧方停车 · 地库出入</b><span>在常去的商圈地库，把最怕的那一步拆开练</span></div></div>' +
        '<p class="tiny muted mt8">实景示意图，非服务现场照片。</p></section>'
      : '';
    return '<div class="page anim">' +
      appbar(t.name + ' · ' + t.tagline, t.contents, '#/routes') +
      '<div class="tier-hero"><img src="' + t.img + '" alt="' + esc(t.name) + '场景实景示意">' + creditTag('实景示意 · ' + t.credit) +
      '<div class="th-in"><small>' + t.en + ' · 每关 2 小时</small><b>' + t.tagline + '</b></div></div>' +

      '<section class="sec"><div class="card about"><b>适合谁：</b>' + esc(t.fit) + '<br><b>主要内容：</b>' + esc(t.contents) + '。陪练员只做提示与讲解，方向盘始终在你手里。</div></section>' +

      '<section class="sec">' + secHead('WHAT YOU PRACTICE', '这一档练什么') +
      '<div class="card"><div class="klist">' + levelsHtml + '</div></div></section>' +

      '<section class="sec">' + secHead('YOUR PRICE', '按经验等级计价', '查看完整价格表', '#/routes') +
      '<div class="card">' + lvRows +
      '<div class="note gray mt12"><div>每关 2 小时；长期方案至少 3 小时先付款，短期方案按次下单。经验附加费计入课费总额，一并参与分账。</div></div></div>' +
      (S.assessment ? '' : '<div class="note mt12"><div>你还没有完成测评，当前默认按「有一定经验」展示。先花约 3 分钟测一测，结果会更贴合你的起点。</div></div>') +
      '</section>' + scene +

      (tierId === 'high' ? '<section class="sec"><div class="note"><div><b>高阶档提示：</b>建议先完成进阶练习，或在首课由陪练员实车安全评估后进入。首年不开设高速关卡；实习期用户上高速，须由持相应或更高准驾车型驾驶证三年以上者陪同。</div></div></section>' : '') +

      '<div class="cta-row pad" style="margin-top:16px"><button class="btn primary" data-act="go" data-arg="#/booking/' + tierId + '?level=' + userLv + '">去预约这一档' + ic('right') + '</button><button class="btn ghost" data-act="go" data-arg="#/assess">先做测评</button></div>' +
      '<div class="foot">页面价格与档位说明为演示口径（依据商业计划书最终版），不构成真实报价或服务承诺。</div>' +
      '</div>';
  }

  /* ============ 九、页面：3 分钟测评 ============ */
  var ASSESS_QS = [
    { part: '问卷', title: '你拿证多久了？', sub: '用于了解你与方向盘分开的时间。', opts: [
      { t: '刚拿证，还在实习期', score: 0 }, { t: '半年以内', score: 1 }, { t: '半年到 1 年', score: 2 }, { t: '1 年以上', score: 3 }
    ] },
    { part: '问卷', title: '拿证后，你累计开过多少公里？', sub: '按大致里程估算即可。', opts: [
      { t: '几乎为 0，只在小区挪过车', score: 0 }, { t: '不到 500 公里', score: 1 }, { t: '500–3000 公里', score: 2 }, { t: '3000 公里以上', score: 3 }
    ] },
    { part: '问卷', title: '现在你上路的频率是？', sub: '不包括坐别人的车。', opts: [
      { t: '几乎不上路', score: 0 }, { t: '每月几次', score: 1 }, { t: '每周 1–2 次', score: 2 }, { t: '每周多次', score: 3 }
    ] },
    { part: '情景测试', title: '小区门口窄路会车，对向有车并鸣笛', sub: '下面哪种做法最接近你？', opts: [
      { t: '提前减速靠边，观察后视镜，等对方通过', score: 3 }, { t: '继续往前挤，按喇叭提醒对方', score: 0 }, { t: '停在原地不动，等对方倒车', score: 1 }, { t: '让同行的人帮忙开过去', score: 0 }
    ] },
    { part: '情景测试', title: '需要并入主路，后方有车接近', sub: '下面哪种做法最接近你？', opts: [
      { t: '打灯、看后视镜，找到空档平稳并入', score: 3 }, { t: '打灯后马上并线，后车会让', score: 0 }, { t: '停在匝道口等完全没车', score: 1 }, { t: '说不清该看哪里，需要人提醒', score: 0 }
    ] },
    { part: '情景测试', title: '商圈地库倒车入库，旁边有车在等', sub: '下面哪种做法最接近你？', opts: [
      { t: '观察两侧后视镜，放慢速度分次修正', score: 3 }, { t: '一把方向快速倒进去', score: 0 }, { t: '放弃，换到远处空车位', score: 1 }, { t: '请同行人下车指挥，自己慢慢倒', score: 2 }
    ] },
    { part: '偏好', title: '现在最想先解决什么？', sub: '只用于推荐起点档位，不影响经验等级判定。', opts: [
      { t: '起步停车、观察判断，先敢开简单道路', tier: 'basic' }, { t: '通勤路线、变道并线、路口与泊车', tier: 'pro' }, { t: '坡道弯道、匝道立交、夜雨应对', tier: 'high' }
    ] }
  ];
  function finishAssess() {
    var a = assessDraft.answers.map(function (v) { return v == null ? 0 : v; });
    var profile = (a[0] + a[1] + a[2]) * 2;
    var scene = ASSESS_QS[3].opts[a[3]].score + ASSESS_QS[4].opts[a[4]].score + ASSESS_QS[5].opts[a[5]].score;
    var score = profile + scene;
    var level = score >= 21 ? 'veteran' : score >= 11 ? 'occasional' : 'novice';
    if (a[1] === 0 || (a[1] <= 1 && a[2] <= 1)) level = 'novice';
    var tier = ASSESS_QS[6].opts[a[6]].tier || 'basic';
    S.assessment = { level: level, score: score, tier: tier, date: Date.now() };
    save();
    assessDraft = null;
  }
  function pageAssess() {
    if (S.assessment && !assessDraft) {
      var L = LEVELS[S.assessment.level], t = TIERS[S.assessment.tier] || TIERS.basic;
      var per = t.base + L.add;
      return '<div class="page anim">' + appbar('测评结果', '演示结果 · 首课由陪练员实车复核', '#/home') +
        '<div class="sec" style="margin-top:2px"><div class="result"><div class="rk">YOUR STARTING POINT · 演示测评结果</div>' +
        '<div class="res-level">' + L.name + '<small>' + (L.add ? '+' + L.add + ' 元/小时' : '无附加费') + '</small></div>' +
        '<p>' + L.short + '。前两类经验每小时分别加收 15 元、10 元附加费；你的起点不是标签，首课还可以由陪练员实车复核后调整。</p>' +
        '<div class="res-grid">' +
        '<div><small>推荐起点</small><b>' + t.name + '<em>' + per + ' 元/时起</em></b></div>' +
        '<div><small>每关时长</small><b>2<em>小时 · 1 关</em></b></div>' +
        '<div><small>首关 2 小时参考</small><b>' + num(per * 2) + '<em>元</em></b></div>' +
        '<div><small>测评得分</small><b>' + S.assessment.score + '<em>/ 27</em></b></div></div>' +
        '<div class="res-note">首课由陪练员实车复核，经确认后可调整后续课时的等级。测评仅为交互演示，不构成驾驶能力鉴定或安全担保。</div></div>' +

        '<div class="mt16"><button class="btn primary block" data-act="go" data-arg="#/booking/' + t.id + '?level=' + L.id + '">按推荐起点去预约' + ic('right') + '</button></div>' +
        '<div class="cta-row"><button class="btn light" data-act="go" data-arg="#/route/' + t.id + '">先看档位详情</button><button class="btn ghost" data-act="assess-retake">重新测评</button></div>' +
        '<div class="note gray mt16"><div>想先比较三个档位？<button class="link" data-act="go" data-arg="#/routes">查看完整价格与分账表 ' + ic('right') + '</button></div></div></div>' +
        '<div class="foot">测评共 7 题，约 3 分钟；结果仅保存在本机，可随时在「我的」或本页重新测评。</div></div>';
    }
    if (!assessDraft) assessDraft = { step: 0, answers: [] };
    if (assessDraft.step >= ASSESS_QS.length) { finishAssess(); return pageAssess(); }
    var step = assessDraft.step, q = ASSESS_QS[step];
    var prog = ASSESS_QS.map(function (_, i) {
      return '<i class="' + (i < step ? 'done' : i === step ? 'cur' : '') + '"></i>';
    }).join('');
    var opts = q.opts.map(function (o, i) {
      return '<button class="opt" data-act="assess-pick" data-arg="' + i + '"><span class="od"></span><span class="grow">' + esc(o.t) + '</span></button>';
    }).join('');
    return '<div class="page anim">' + appbar('3 分钟测评', '先测后选 · 仅作分档参考', '#/home') +
      '<div class="qprog">' + prog + '</div>' +
      '<div class="sec" style="margin-top:12px"><div class="qmeta">第 ' + (step + 1) + ' / ' + ASSESS_QS.length + ' 题 · ' + q.part + '</div>' +
      '<div class="q-title">' + q.title + '</div><div class="q-sub">' + q.sub + '</div><div class="opts">' + opts + '</div>' +
      (step > 0 ? '<div class="mt16"><button class="btn ghost sm" data-act="assess-prev">' + ic('back') + '上一题</button></div>' : '') +
      '</div><div class="foot">测评结果只用于推荐起点档位与经验附加费；全部作答仅保存在你的浏览器本机。</div></div>';
  }

  /* ============ 十、页面：预约下单 ============ */
  var pendingPay = null;
  function bookingDates() {
    var arr = [], now = new Date();
    for (var i = 0; i < 5; i++) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      arr.push({
        key: (d.getMonth() + 1) + '/' + d.getDate() + ' ' + WD[d.getDay()],
        label: (d.getMonth() + 1) + '/' + d.getDate(),
        sub: i === 0 ? '今天' : i === 1 ? '明天' : WD[d.getDay()]
      });
    }
    return arr;
  }
  function initBooking(tierId, query, raw) {
    var level = query.level && LEVELS[query.level] ? query.level : (S.assessment ? S.assessment.level : 'veteran');
    var plan = query.plan === 'short' ? 'short' : 'long';
    var hours = plan === 'long' ? 3 : 2;
    if (query.hours) {
      var h = parseInt(query.hours, 10);
      if (!isNaN(h)) hours = plan === 'long' ? Math.max(3, Math.min(12, h)) : Math.max(2, Math.min(8, Math.round(h / 2) * 2));
    }
    var dates = bookingDates();
    bk = { tier: tierId, level: level, plan: plan, hours: hours, date: dates[0].key, period: '上午', place: '', focus: [], gender: '不限', dates: dates, key: raw };
  }
  function syncBookingInputs() {
    if (!bk) return;
    var p = document.getElementById('bk-place');
    if (p) bk.place = p.value;
  }
  function rerenderKeepScroll() {
    var y = view.scrollTop;
    renderRoute();
    view.scrollTop = y;
  }
  function pageBooking(tierId, query, raw) {
    if (!TIERS[tierId]) {
      return '<div class="page anim">' + appbar('预约', '', '#/routes') + emptyState('map', '没有找到这个档位', '请先选择基础档、进阶档或高阶档。', '查看全部路线', '#/routes') + '</div>';
    }
    if (!bk || bk.tier !== tierId || bk.key !== raw) initBooking(tierId, query, raw);
    var t = TIERS[tierId], L = LEVELS[bk.level];
    var prior = hasPriorLong();
    var c = calc(tierId, bk.level, bk.plan, bk.hours, prior);
    var isLong = bk.plan === 'long', minH = isLong ? 3 : 2, maxH = isLong ? 12 : 8, stepH = isLong ? 1 : 2;
    var quickHours = isLong ? [3, 4, 6, 8, 10] : [2, 4, 6];

    var lvChips = LEVEL_ORDER.map(function (id) {
      var l = LEVELS[id], on = bk.level === id, tag = S.assessment && S.assessment.level === id;
      return '<button class="chip' + (on ? ' on' : '') + '" data-act="bk-level" data-arg="' + id + '">' + l.name +
        '<small>' + (l.add ? '+' + l.add + ' 元/时' : '无附加费') + (tag ? ' · 测评' : '') + '</small></button>';
    }).join('');

    var hourChips = quickHours.map(function (h) {
      var on = bk.hours === h, dis = h < minH || h > maxH;
      return '<button class="chip' + (on ? ' on' : '') + '"' + (dis ? ' disabled' : '') + ' data-act="bk-hours" data-arg="' + h + '">' + h + ' 小时' + (h % 2 === 0 ? '' : ' · 首付') + '</button>';
    }).join('');

    var dateChips = bk.dates.map(function (d) {
      return '<button class="chip date-chip' + (bk.date === d.key ? ' on' : '') + '" data-act="bk-date" data-arg="' + esc(d.key) + '"><b>' + esc(d.label) + '</b><small>' + esc(d.sub) + '</small></button>';
    }).join('');

    var periodChips = ['上午', '下午', '晚上'].map(function (p) {
      return '<button class="chip' + (bk.period === p ? ' on' : '') + '" data-act="bk-period" data-arg="' + p + '">' + p + '</button>';
    }).join('');

    var focusChips = t.focus.map(function (f) {
      return '<button class="chip' + (bk.focus.indexOf(f) >= 0 ? ' on' : '') + '" data-act="bk-focus" data-arg="' + esc(f) + '">' + esc(f) + '</button>';
    }).join('');

    var genderChips = [['不限', '不限'], ['女', '女陪练员'], ['男', '男陪练员']].map(function (g) {
      return '<button class="chip' + (bk.gender === g[0] ? ' on' : '') + '" data-act="bk-gender-opt" data-arg="' + g[0] + '">' + g[1] + '</button>';
    }).join('');

    var planName = isLong ? '长期方案' : '短期方案';
    var splitRows = '';
    if (isLong) {
      splitRows += '<div class="sum-row"><span>一次性手续费（两小时课费 ' + c.rate + '×2×1.8）</span><b>' + (c.waive ? '¥0（老客户已免）' : yuan(c.feeFull)) + '</b></div>' +
        '<div class="sum-row"><span>平台所得（从课费中扣抵）</span><b>' + yuan(c.platform) + '</b></div>' +
        '<div class="sum-row"><span>陪练员所得</span><b>' + yuan(c.mentor) + '</b></div>';
    } else {
      splitRows += '<div class="sum-row"><span>平台抽成 10%</span><b>' + yuan(c.platform) + '</b></div>' +
        '<div class="sum-row"><span>陪练员所得 90%</span><b>' + yuan(c.mentor) + '</b></div>';
    }
    var splitNote = '';
    if (isLong && c.waive) splitNote = '<div class="note gray mt10"><div>你已有长期方案订单，同一客户后续不再收取手续费，本次课费全部归陪练员。</div></div>';
    else if (isLong && c.shortfall > 0) splitNote = '<div class="note gray mt10"><div>手续费从本次课费中依次扣抵，平台所得为 ' + yuan(c.platform) + '；扣抵不足的 ' + yuan(c.shortfall) + ' <b>不再追缴</b>，本次陪练员所得 ' + yuan(c.mentor) + '。后续课时不再收手续费。</div></div>';
    else if (isLong) splitNote = '<div class="note gray mt10"><div>手续费从本次课费中扣抵，扣抵后剩余课费全部归陪练员；同一客户后续课时不再收取手续费。</div></div>';
    else splitNote = '<div class="note gray mt10"><div>短期方案每次照常抽成 10%，附加费计入课费总额一并参与分配。</div></div>';

    return '<div class="page anim">' + appbar(t.name + ' · 预约', '演示下单 · 不会真实扣款', '#/route/' + t.id) +
      '<div class="bk-tier"><img src="' + t.img + '" alt="' + esc(t.name) + '实景示意"><div class="grow"><b>' + t.name + ' · ' + t.tagline + '</b><small>' + esc(t.contents) + ' · 每关 2 小时</small></div><button class="link" data-act="go" data-arg="#/routes">换档位</button></div>' +

      '<section class="sec" style="margin-top:18px">' +
      (S.assessment
        ? '<div class="note green"><div>已带入你的测评结果：<b>' + LEVELS[S.assessment.level].name + '</b>（' + (LEVELS[S.assessment.level].add ? '+' + LEVELS[S.assessment.level].add + ' 元/小时' : '无附加费') + '）。首课由陪练员实车复核，经确认后可调整后续课时的等级。</div></div>'
        : '<div class="note"><div>你还没有完成测评，当前默认按「有一定经验」展示；可先测评，也可以直接改选经验等级。<button class="link" data-act="go" data-arg="#/assess">去测评 ' + ic('right') + '</button></div></div>') +
      (tierId === 'high' ? '<div class="note gray mt10"><div>高阶档建议先完成进阶练习，或在首课由陪练员实车安全评估后进入；首年不开设高速关卡。</div></div>' : '') +

      '<div class="field"><div class="lb">经验等级<small>影响每小时附加费 · 首课实车复核</small></div><div class="chips">' + lvChips + '</div></div>' +

      '<div class="field"><div class="lb">选择方案<small>同档同价，区别是向陪练员收费的方式</small></div><div class="seg">' +
      '<button class="' + (isLong ? 'on' : '') + '" data-act="bk-plan" data-arg="long"><b><span class="pd"></span>长期方案</b><small>至少 3 小时先付款 · 首单手续费从课费扣抵</small></button>' +
      '<button class="' + (!isLong ? 'on' : '') + '" data-act="bk-plan" data-arg="short"><b><span class="pd"></span>短期方案</b><small>按次下单 · 每次课费抽成 10%</small></button></div></div>' +

      '<div class="field"><div class="lb">预约时长<small>' + (isLong ? '最少 ' + minH + ' 小时，最多 ' + maxH + ' 小时' : '按次下单，每关 2 小时') + '</small></div>' +
      '<div class="sumcard" style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px"><button class="btn light sm" data-act="bk-step" data-arg="-' + stepH + '"' + (bk.hours <= minH ? ' disabled' : '') + ' aria-label="减少时长">−</button><div class="center"><b style="font-size:22px;font-weight:800;letter-spacing:-.3px">' + bk.hours + ' <span style="font-size:12px;font-weight:500;color:var(--muted)">小时</span></b><div class="tiny muted">' + (isLong ? '首付' : '本次') + ' ' + bk.hours + ' 小时 · 约 ' + (bk.hours / 2).toFixed(1).replace(/\.0$/, '') + ' 关</div></div><button class="btn light sm" data-act="bk-step" data-arg="+' + stepH + '"' + (bk.hours >= maxH ? ' disabled' : '') + ' aria-label="增加时长">+</button></div>' +
      '<div class="chips mt10">' + hourChips + '</div></div>' +

      '<div class="field"><div class="lb">上车日期<small>演示日期，可改</small></div><div class="chips">' + dateChips + '</div></div>' +
      '<div class="field"><div class="lb">时段<small>每关 2 小时</small></div><div class="chips">' + periodChips + '</div></div>' +
      '<div class="field"><div class="lb">上车地点<small>重庆主城（演示）</small></div><input class="inp" id="bk-place" value="' + esc(bk.place) + '" placeholder="例如：渝北区××小区南门（可留空）" autocomplete="off"></div>' +
      '<div class="field"><div class="lb">重点练习<small>可多选，也可不选</small></div><div class="chips">' + focusChips + '</div></div>' +
      '<div class="field"><div class="lb">陪练员偏好<small>同性别可选</small></div><div class="chips">' + genderChips + '</div><p class="tiny muted mt8">演示按偏好匹配；实际服务中用户可随时叫停，恶劣天气可改期。</p></div>' +

      '<div class="field"><div class="lb">费用与分账明细<small>下单前逐项公示</small></div>' +
      '<div class="sumcard">' +
      '<div class="sum-row"><span>档位时薪 · ' + t.name + '</span><b>' + c.base + ' 元/小时</b></div>' +
      '<div class="sum-row"><span>经验附加费 · ' + L.name + '</span><b>' + (c.add ? '+' + c.add + ' 元/小时' : '无附加费') + '</b></div>' +
      '<div class="sum-row"><span>方案</span><b>' + planName + (isLong ? (c.waive ? ' · 已免手续费' : ' · 首单手续费') : ' · 每次抽成 10%') + '</b></div>' +
      '<div class="sum-row"><span>课费总额（' + c.rate + ' × ' + c.hours + ' 小时）</span><b>' + yuan(c.total) + '</b></div>' +
      splitRows + splitNote +
      '<div class="sum-row total"><span>用户支付</span><b>' + yuan(c.total) + '<small>演示金额</small></b></div></div>' +
      '<p class="tiny muted mt8">金额为演示计算，支付、分账与保险（单关 2 小时 10 元、运营客服每关 8 元、支付手续费 0.6%）均为计划书口径展示，不发生真实扣款。</p></div>' +

      '</section>' +

      '<div class="paybar"><div class="paybar-in"><div class="pb"><small>合计 · 演示金额</small><b>' + yuan(c.total) + '</b></div><button class="btn primary" data-act="bk-pay">演示支付并匹配</button></div>' +
      '<div class="tiny muted center" style="margin-top:7px">演示流程，不会调起支付、不会真实扣款</div></div>' +
      '</div>';
  }

  /* ============ 十一、支付演示与匹配 ============ */
  var STATUS = {
    matching:  ['匹配中', 'amber'],
    confirmed: ['待出行', 'blue'],
    ongoing:   ['陪练中', 'green'],
    review:    ['待复盘', 'amber'],
    done:      ['已完成', 'gray']
  };
  function findOrder(id) {
    for (var i = 0; i < S.orders.length; i++) if (S.orders[i].id === id) return S.orders[i];
    return null;
  }
  function statusPill(o) {
    if (o.status === 'done' && o.graduated) return '<span class="pill green">已结业</span>';
    var s = STATUS[o.status] || ['演示', 'gray'];
    return '<span class="pill ' + s[1] + '">' + s[0] + '</span>';
  }
  function newOrderId() {
    var d = new Date();
    return 'QL' + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' + Math.floor(100 + Math.random() * 900);
  }
  function confirmOrder(order) {
    if (!order || order.status !== 'matching') return;
    order.status = 'confirmed';
    order.mentorId = matchMentor(order).id;
    order.matchedAt = Date.now();
    save();
  }

  function openPaySheet() {
    if (!bk) return;
    syncBookingInputs();
    var tierId = bk.tier, t = TIERS[tierId], L = LEVELS[bk.level];
    var prior = hasPriorLong();
    var c = calc(tierId, bk.level, bk.plan, bk.hours, prior);
    var isLong = bk.plan === 'long';
    pendingPay = clone(bk);
    pendingPay.calc = c;
    var note1 = isLong
      ? (c.waive ? '你已有长期方案订单，本次不再收取手续费，课费全部归陪练员。' : '一次性手续费从本次课费中扣抵，扣抵不足部分不再追缴。')
      : '短期方案每次按课费 10% 抽成，陪练员得 90%。';
    openSheet(sheetHead('演示支付', '订单确认 · 不会真实扣款') +
      '<div class="center" style="padding:2px 0 4px"><div class="tiny muted">用户支付（演示）</div>' +
      '<div style="font-size:34px;font-weight:800;letter-spacing:-1px;line-height:1.25">' + yuan(c.total) + '</div>' +
      '<div class="tiny muted" style="margin-top:3px">' + t.name + ' · ' + L.name + ' · ' + (isLong ? '长期' : '短期') + ' ' + c.hours + ' 小时 · ' + esc(pendingPay.date) + ' ' + esc(pendingPay.period) + '</div></div>' +
      '<div class="split-mini"><div class="u"><small>用户支付</small><b>' + yuan(c.total) + '</b></div><div class="p"><small>平台所得</small><b>' + yuan(c.platform) + '</b></div><div class="c"><small>陪练员所得</small><b>' + yuan(c.mentor) + '</b></div></div>' +
      '<div class="sheet-list">' +
      '<div class="sheet-li"><span class="sn">1</span><div><b>不扣款：</b>本面板只是交互演示，不会调起微信 / 支付宝，也不会产生真实订单。</div></div>' +
      '<div class="sheet-li"><span class="sn">2</span><div><b>分账为演示口径：</b>' + note1 + '</div></div>' +
      '<div class="sheet-li"><span class="sn">' + ic('wallet') + '</span><div>支付方式：<b>微信支付（演示）</b>；不收集任何支付信息。</div></div></div>' +
      '<button class="btn primary block" data-act="pay-confirm">确认支付 ' + yuan(c.total) + '（演示）</button>' +
      '<button class="btn ghost block" data-act="close-sheet">再想想</button>');
  }

  /* ============ 十二、页面：匹配陪练员 ============ */
  function pageMatching(id) {
    var o = findOrder(id);
    if (!o) {
      return '<div class="page anim">' + appbar('匹配陪练员', '', '#/orders') + emptyState('order', '没有找到这笔演示订单', '订单可能已被清空，去路线页重新选一档试试。', '去选路线', '#/routes') + '</div>';
    }
    if (o.status !== 'matching') return '<div class="page anim"><div class="pad center" style="padding-top:48px"><p class="small muted">正在打开订单…</p></div></div>';
    var t = tierOf(o.tier), L = levelOf(o.level);
    var pref = o.gender === '女' ? '女陪练员优先' : o.gender === '男' ? '男陪练员优先' : '同性别可选';
    return '<div class="page anim match">' +
      '<div class="radar"><span></span><span></span><span></span><div class="car">' + ic('car') + '</div></div>' +
      '<h2>正在为你匹配同路线陪练员</h2>' +
      '<p>正在核对「' + t.name + ' · ' + L.name + ' · ' + (o.plan === 'long' ? '长期' : '短期') + ' ' + o.hours + ' 小时」与上车区域，优先匹配熟悉该路线的演示陪练员。</p>' +
      '<div class="match-chips"><span>重庆主城（演示）</span><span>用户本人车辆</span><span>' + pref + '</span><span>首年不开高速</span></div>' +
      '<div class="match-steps">' +
      '<div class="mstep" id="ms0"><span class="md">' + ic('check') + '</span>核对测评与订单信息</div>' +
      '<div class="mstep" id="ms1"><span class="md">' + ic('check') + '</span>匹配同路线认证陪练员</div>' +
      '<div class="mstep" id="ms2"><span class="md">' + ic('check') + '</span>生成行前确认清单</div></div>' +
      '<p class="tiny">演示匹配：约 3 秒后自动完成，不会真实派单。<br>订单号 ' + esc(o.id) + '</p>' +
      '</div>';
  }
  function startMatching(o) {
    var ms0 = document.getElementById('ms0');
    if (ms0) ms0.classList.add('run');
    function done(i) {
      var el = document.getElementById('ms' + i);
      if (!el) return;
      el.classList.remove('run');
      el.classList.add('done');
    }
    later(function () { done(0); var e = document.getElementById('ms1'); if (e) e.classList.add('run'); }, 700);
    later(function () { done(1); var e = document.getElementById('ms2'); if (e) e.classList.add('run'); }, 1500);
    later(function () {
      done(2);
      confirmOrder(o);
      showToast('已匹配演示陪练员');
      if (location.hash.indexOf('#/matching/' + o.id) === 0) go('#/order/' + o.id);
    }, 2700);
  }

  /* ============ 十三、订单详情辅助块 ============ */
  function stepsHtml(o) {
    var s = ['done', 'done', '', '', ''];
    if (o.status === 'matching') s[2] = 'cur';
    else if (o.status === 'confirmed' || o.status === 'ongoing') { s[2] = 'done'; s[3] = 'cur'; }
    else if (o.status === 'review') { s[2] = 'done'; s[3] = 'done'; s[4] = 'cur'; }
    else if (o.status === 'done') { s[2] = 'done'; s[3] = 'done'; s[4] = o.graduated ? 'done' : 'cur'; }
    return '<div class="steps-bar">' + STEPS.map(function (st, i) {
      return '<div class="sb ' + s[i] + '"><span class="d">' + (s[i] === 'done' ? ic('check') : (i + 1)) + '</span>' + st.t + '</div>';
    }).join('') + '</div>';
  }
  function statusCard(o) {
    var t = tierOf(o.tier), L = levelOf(o.level), st, h2, p;
    if (o.status === 'matching') {
      st = '匹配中 · 演示'; h2 = '正在为你匹配同路线陪练员…';
      p = '正在核对你的档位、经验等级与上车区域，约 1 秒后自动完成（演示），不会真实派单。';
    } else if (o.status === 'confirmed') {
      st = '已匹配 · 待出行'; h2 = '陪练员已就位，出发前再确认一遍';
      p = o.date + ' ' + o.period + ' · ' + o.hours + ' 小时 · ' + o.place;
    } else if (o.status === 'ongoing') {
      st = '陪练进行中 · 演示'; h2 = '方向盘在你手里，陪练员在副驾';
      p = '陪练员只做提示与讲解。任何时候都可以叫停，恶劣天气可以改期。';
    } else if (o.status === 'review') {
      st = '陪练已结束 · 待复盘'; h2 = '先别急着评价，看看这一关练到了什么';
      p = '如实记录八项能力卡并保存，系统会生成这一关的能力单。';
    } else {
      var grad = !!o.graduated;
      st = grad ? '已结业 · 连续两次独立通关' : '已完成本关 · 待继续通关';
      h2 = grad ? '恭喜结业，敢独自出发了' : '这一关完成了，继续点亮下一项';
      p = grad ? '连续两次完成目标路线且无需关键提醒，已出具结业能力单。' : (o.independent ? '本次无需关键提醒，已计入连续独立通关。再完成一次，就可以结业。' : '本次有部分关键提醒，不计入连续独立通关；调整状态后再练一关。');
    }
    return '<div class="status-card"><div class="st">' + ic('spark') + ' ' + st + '</div><h2>' + h2 + '</h2><p>' + esc(p) + '</p>' +
      '<div class="sid">订单号 ' + esc(o.id) + ' · ' + t.name + ' · ' + L.name + ' · ' + (o.plan === 'long' ? '长期方案' : '短期方案') + '</div></div>';
  }
  function infoCard(o) {
    var t = tierOf(o.tier), L = levelOf(o.level);
    var focus = (o.focus && o.focus.length) ? o.focus.join('、') : '由首课实车复核后一起确定';
    var planLabel = o.plan === 'long' ? (o.waive ? '长期 · 后续免手续费' : '长期 · 首单手续费') : '短期 · 每次抽成 10%';
    return '<div class="ocard"><div class="oc-top"><span class="pill green">' + t.name + '</span><span class="pill gray">' + planLabel + '</span>' + statusPill(o) + '</div>' +
      '<div class="row"><img class="order-thumb" src="' + t.img + '" alt="' + esc(t.name) + '实景示意" loading="lazy">' +
      '<div class="grow"><b style="font-size:15.5px;font-weight:750">' + esc(t.tagline) + '</b>' +
      '<div class="small muted" style="margin-top:2px">' + L.name + (L.add ? '（+' + L.add + ' 元/时）' : '（无附加费）') + ' · ' + o.hours + ' 小时</div>' +
      '<div class="tiny muted" style="margin-top:2px"><span class="ic-inline">' + ic('pin') + '</span>' + esc(o.place) + '</div></div></div>' +
      '<div class="divider"></div>' +
      '<div class="sum-row"><span>课费总额（' + o.rate + ' 元/时 × ' + o.hours + ' 小时）</span><b>' + yuan(o.total) + '</b></div>' +
      '<div class="sum-row"><span>平台所得 · ' + (o.plan === 'long' ? (o.waive ? '后续免手续费' : '手续费从课费扣抵') : '短期抽成 10%') + '</span><b>' + yuan(o.platform) + '</b></div>' +
      '<div class="sum-row"><span>陪练员所得' + (o.tip ? '（不含打赏）' : '') + '</span><b>' + yuan(o.mentor) + '</b></div>' +
      (o.tip ? '<div class="sum-row"><span>已打赏（演示，全额归陪练员）</span><b>' + yuan(o.tip) + '</b></div>' : '') +
      '<div class="sum-row"><span>重点练习</span><b>' + esc(focus) + '</b></div>' +
      '<div class="sum-row"><span>陪练员偏好</span><b>' + (o.gender === '女' ? '女陪练员' : o.gender === '男' ? '男陪练员' : '不限（同性别可选）') + '</b></div>' +
      (o.plan === 'long' && o.shortfall > 0 ? '<div class="note gray mt10"><div>本次手续费从课费中扣抵 ' + yuan(o.platform) + '，扣抵不足的 ' + yuan(o.shortfall) + ' 不再追缴；平台后续不再向该客户收取手续费。</div></div>' : '') +
      (!o.assessed ? '<div class="note mt10"><div>本单未做测评，已按所选经验等级计算；建议先完成约 3 分钟测评，结果会更贴合你的起点。</div></div>' : '') +
      '</div>';
  }
  function mentorCard(o) {
    var m = o.mentorId ? mentorOf(o.mentorId) : matchMentor(o);
    var tags = m.tags.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
    return '<div class="ocard"><div class="card-title">你的陪练员 <span class="pill green">演示资料</span></div>' +
      '<div class="comp"><div class="avatar">' + m.initial + '</div><div class="grow"><b>' + m.name + ' <span class="pill gray" style="height:20px">' + m.gender + ' · 驾龄 ' + m.years + ' 年</span></b>' +
      '<div class="cs">演示接单 ' + m.orders + ' 关 · 演示评分 ' + m.rating.toFixed(1) + ' · 按单合作</div><div class="tags">' + tags + '</div></div></div>' +
      '<p class="small muted" style="margin-top:10px;line-height:1.7">' + esc(m.bio) + '</p>' +
      '<div class="note gray mt12"><div>陪练员只做提示与讲解，不替代你操作；出现紧急危险时按应急预案处置。首年使用你本人车辆，行前核验驾驶证、行驶证、交强险与商业险、车况。</div></div></div>';
  }
  function toolsRow(o) {
    return '<div class="toolrow">' +
      '<button class="tool" data-act="share-open" data-arg="' + o.id + '">' + ic('share') + '分享行程</button>' +
      '<button class="tool sos" data-act="sos-open" data-arg="' + o.id + '">' + ic('sos') + '一键求助</button>' +
      '<button class="tool" data-act="contact-open" data-arg="' + o.id + '">' + ic('phone') + '联系陪练员</button></div>';
  }

  /* ============ 十四、复盘、能力单与订单详情页 ============ */
  function ensureReviewDraft(o) {
    if (rvDraft && rvDraft.orderId === o.id) return;
    var focus = (TIERS[o.tier] ? TIERS[o.tier].focus : []).concat(o.focus || []);
    var levels = {};
    ABILITIES.forEach(function (a) {
      var cur = S.abilities[a.id];
      if (cur && cur !== 'none') levels[a.id] = cur;
      else levels[a.id] = focus.indexOf(a.name) >= 0 ? 'remind' : 'guide';
    });
    rvDraft = { orderId: o.id, levels: levels, independent: true };
  }
  function abilityRows(levels) {
    return ABILITIES.map(function (a) {
      var lv = LV[levels && levels[a.id]] || LV.none;
      return '<div class="ab"><div class="an">' + a.name + '<small>' + a.hint + '</small></div><span class="lv ' + lv.cls + '">' + lv.label + '</span></div>';
    }).join('');
  }
  function reviewCard(o) {
    ensureReviewDraft(o);
    var rows = ABILITIES.map(function (a) {
      var cur = rvDraft.levels[a.id];
      var opts = LV_ORDER.map(function (k) {
        return '<button class="chip sm' + (cur === k ? ' on' : '') + '" data-act="rv-set" data-arg="' + a.id + ':' + k + '">' + LV[k].label + '</button>';
      }).join('');
      return '<div class="abe"><div class="abe-h"><b>' + a.name + '</b><small>' + a.hint + '</small></div><div class="abe-opts">' + opts + '</div></div>';
    }).join('');
    return '<div class="ocard"><div class="card-title">关后复盘 · 八项能力卡 <span class="pill amber">待保存</span></div>' +
      '<p class="small muted">和陪练员一起复盘，按本次实际表现如实记录（演示可直接点选）。只记录练习事实，不是驾驶资格证明，也不构成安全担保。</p>' +
      '<div class="ab-edit mt12">' + rows + '</div>' +
      '<button class="chk mt10' + (rvDraft.independent ? ' on' : '') + '" data-act="rv-indep"><span class="box">' + ic('check') + '</span><span>本次连续完成目标路线，且无需关键提醒（计入结业次数）</span></button>' +
      '<button class="btn primary block mt14" data-act="save-review">保存复盘 · 生成能力单</button>' +
      '<p class="tiny muted center" style="margin-top:7px">结业标准：连续两次完成目标路线且无需关键提醒。</p></div>';
  }
  function checklistCard(o) {
    var chk = o.checks || [false, false, false, false];
    var all = chk.length === 4 && chk.every(Boolean);
    var items = [
      '驾驶证、行驶证在有效期内',
      '交强险与商业险已核验（演示）',
      '车况、油量/电量与轮胎正常（演示）',
      '已确认上车地点、时间与陪练员偏好'
    ];
    return '<div class="ocard"><div class="card-title">行前确认 <button class="link" data-act="check-all" data-arg="' + o.id + '" style="margin-left:auto">一键全部确认（演示）</button></div>' +
      items.map(function (x, i) {
        return '<button class="chk' + (chk[i] ? ' on' : '') + '" data-act="toggle-check" data-arg="' + i + '"><span class="box">' + ic('check') + '</span><span>' + x + '</span></button>';
      }).join('') +
      '<button class="btn primary block mt14" data-act="start-session" data-arg="' + o.id + '"' + (all ? '' : ' disabled') + '>开始陪练（演示）</button>' +
      '<p class="tiny muted center" style="margin-top:7px">' + (all ? '行前确认已完成，点击进入演示陪练状态' : '请先逐项确认；行前由陪练员核验证件、保险与车况') + '</p></div>';
  }
  function ongoingCard(o) {
    var t = tierOf(o.tier);
    var focus = (o.focus && o.focus.length) ? o.focus.join('、') : (t.focus || []).join('、');
    return '<div class="ocard"><div class="card-title">本节陪练 · 2 小时一关 <span class="pill green">进行中</span></div>' +
      '<div class="klist">' +
      '<div class="kitem"><span class="kn">' + ic('clock') + '</span><div><b>现在在练：</b>' + esc(focus) + '（演示）</div></div>' +
      '<div class="kitem"><span class="kn">' + ic('shield') + '</span><div><b>安全边界：</b>陪练员只提示与讲解，不抢方向盘；可随时叫停；首年不开高速关卡。</div></div>' +
      '<div class="kitem"><span class="kn">' + ic('info') + '</span><div><b>遇到危险：</b>按应急预案处置，紧急情况优先拨打 110 / 120。</div></div></div>' +
      '<button class="btn primary block mt14" data-act="end-session" data-arg="' + o.id + '">结束陪练，进入复盘</button>' +
      '<p class="tiny muted center" style="margin-top:7px">演示按钮：点击后直接进入关后复盘与能力卡记录。</p></div>';
  }
  function doneCard(o) {
    var t = tierOf(o.tier), levels = o.abilities || {};
    var indepCount = ABILITY_IDS.filter(function (k) { return levels[k] === 'indep'; }).length;
    var gradHtml = '';
    if (o.graduated) {
      gradHtml = '<div class="ocard" style="border-color:#CFE5DA;background:#F6FBF8">' +
        '<div class="card-title">结业纪念 <span class="pill green">已结业</span></div>' +
        '<p class="small" style="line-height:1.75">连续两次完成「' + t.name + '」目标路线，且无需关键提醒，已出具结业能力单。</p>' +
        '<div class="ability-chips mt10"><span>已可独立 ' + indepCount + ' / 8 项</span><span>档位：' + t.name + '</span><span>每关 2 小时</span></div>' +
        '<div class="note gray mt12"><div>能力单只记录练习事实，<b>不是驾驶资格证明，也不构成安全担保</b>。</div></div></div>';
    }
    var nextBtn = o.graduated
      ? '<button class="btn primary" data-act="go" data-arg="#/routes">再选一条新路线</button>'
      : '<button class="btn primary" data-act="go" data-arg="#/booking/' + o.tier + '?level=' + o.level + '&plan=' + o.plan + '">再约一关</button>';
    return '<div class="ocard"><div class="card-title">本关能力单 <span class="pill ' + (o.graduated ? 'green' : 'gray') + '">' + (o.graduated ? '结业能力单' : '练习记录') + '</span></div>' +
      '<div class="ability">' + abilityRows(levels) + '</div>' +
      '<div class="note gray mt12"><div>本次' + (o.independent ? '无需关键提醒，已计入连续独立通关。' : '使用了关键提醒，未计入连续独立通关。') +
      (o.graduated ? '' : ' 结业标准：连续两次完成目标路线且无需关键提醒。') + '</div></div></div>' + gradHtml +
      '<div class="mt14"><button class="btn accent block" data-act="tip-open" data-arg="' + o.id + '">' + ic('gift') + (o.tip ? '已打赏 ' + yuan(o.tip) + ' · 再打赏（演示）' : '打赏陪练员（演示）') + '</button>' +
      '<div class="cta-row">' + nextBtn + '<button class="btn ghost" data-act="go" data-arg="#/orders">返回订单列表</button></div></div>';
  }
  function pageOrder(id) {
    var o = findOrder(id);
    if (!o) {
      return '<div class="page anim">' + appbar('订单详情', '', '#/orders') + emptyState('order', '没有找到这笔演示订单', '订单可能已被清空，去路线页重新选一档试试。', '去选路线', '#/routes') + '</div>';
    }
    var html = appbar('订单详情', o.id, '#/orders') +
      '<div class="sec" style="margin-top:0;padding-top:0">' + statusCard(o) + stepsHtml(o) + infoCard(o) + '</div>';
    if (o.status === 'matching') {
      html += '<div class="foot">演示匹配中，约 1 秒后自动完成…</div>';
    } else if (o.status === 'confirmed') {
      html += '<div class="sec" style="margin-top:6px">' + mentorCard(o) + toolsRow(o) + checklistCard(o) + '</div>';
    } else if (o.status === 'ongoing') {
      html += '<div class="sec" style="margin-top:6px">' + mentorCard(o) + toolsRow(o) + ongoingCard(o) + '</div>';
    } else if (o.status === 'review') {
      html += '<div class="sec" style="margin-top:6px">' + reviewCard(o) + mentorCard(o) + '</div>';
    } else {
      html += '<div class="sec" style="margin-top:6px">' + doneCard(o) + mentorCard(o) + toolsRow(o) + '</div>';
    }
    html += '<div class="foot">本页订单、陪练员、支付、复盘与能力单均为演示数据，不真实扣款、不构成服务承诺。</div>';
    return '<div class="page anim">' + html + '</div>';
  }

  /* ============ 十五、订单工具弹层 ============ */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { showToast('已复制演示链接'); }, function () { showToast('演示链接：' + text); });
    } else {
      showToast('演示链接：' + text);
    }
  }
  function openTipSheet(o) {
    var m = o.mentorId ? mentorOf(o.mentorId) : matchMentor(o);
    var opts = [6, 10, 20, 50].map(function (a) {
      return '<button class="chip" data-act="tip-pay" data-arg="' + o.id + ':' + a + '">' + yuan(a) + '</button>';
    }).join('');
    openSheet(sheetHead('打赏陪练员（演示）', '完全自愿 · 不影响派单与评价') +
      '<div class="center" style="padding:2px 0 10px"><div class="avatar" style="margin:0 auto 8px;width:52px;height:52px;font-size:20px">' + m.initial + '</div>' +
      '<b style="font-size:16px">' + m.name + '</b><div class="tiny muted">订单 ' + esc(o.id) + ' · 演示陪练员</div></div>' +
      '<div class="chips" style="justify-content:center">' + opts + '</div>' +
      '<div class="sheet-list"><div class="sheet-li"><span class="sn">' + ic('gift') + '</span><div><b>全额归陪练员：</b>打赏金额全额归陪练员，支付通道费由平台承担。</div></div>' +
      '<div class="sheet-li"><span class="sn">' + ic('shield') + '</span><div><b>完全自愿：</b>打赏与否不影响派单、评价和服务质量；本演示不会真实扣款。</div></div></div>' +
      '<button class="btn ghost block" data-act="close-sheet">暂不打赏</button>');
  }
  function openShareSheet(o) {
    var link = 'https://qilu.example/trip/' + o.id;
    openSheet(sheetHead('分享行程', '演示占位链接 · 不可访问') +
      '<div class="sheet-li" style="margin:4px 0 12px"><span class="sn">' + ic('share') + '</span><div style="word-break:break-all"><b>' + link + '</b><br>行程时间：' + esc(o.date) + ' ' + esc(o.period) + ' · ' + o.hours + ' 小时</div></div>' +
      '<div class="note gray"><div>真实产品中，行程分享只包含时间与路线，不包含个人信息；此处为演示占位链接，无法打开。</div></div>' +
      '<button class="btn primary block mt14" data-act="copy-link" data-arg="' + link + '">复制演示链接</button>' +
      '<button class="btn ghost block" data-act="close-sheet">关闭</button>');
  }
  function openSosSheet(o) {
    openSheet(sheetHead('一键求助（演示）', '紧急情况请优先拨打 110 / 120') +
      '<div class="big-phone">400-000-0000</div><div class="tiny muted center" style="margin-bottom:12px">演示占位客服电话 · 并非真实热线</div>' +
      '<div class="sheet-list">' +
      '<div class="sheet-li"><span class="sn">1</span><div>保持冷静，开启双闪，尽可能把车停到安全位置。</div></div>' +
      '<div class="sheet-li"><span class="sn">2</span><div>演示已模拟接通运营客服，并同步 demo 行程与位置给紧急联系人。</div></div>' +
      '<div class="sheet-li"><span class="sn">3</span><div>如有人受伤或危险，请优先拨打 <b>110 / 120</b>。</div></div></div>' +
      '<button class="btn primary block" data-act="fake-call">模拟拨打客服（演示）</button>' +
      '<button class="btn ghost block" data-act="close-sheet">关闭</button>');
  }
  function openContactSheet(o) {
    var m = o.mentorId ? mentorOf(o.mentorId) : matchMentor(o);
    openSheet(sheetHead('联系陪练员（演示）', '交易前双方使用虚拟号码') +
      '<div class="center" style="padding:4px 0 8px"><div class="avatar" style="margin:0 auto 8px;width:52px;height:52px;font-size:20px">' + m.initial + '</div><b style="font-size:16px">' + m.name + ' · 演示陪练员</b></div>' +
      '<div class="big-phone">400-000-0000 转 0</div><div class="tiny muted center" style="margin-bottom:12px">演示占位虚拟号码 · 不会真实接通</div>' +
      '<div class="note gray"><div>真实产品中，双方通过虚拟号码联系，不暴露个人手机号；陪练员只做提示与讲解，不代驾、不抢方向盘。</div></div>' +
      '<button class="btn primary block mt14" data-act="fake-call">模拟拨号（演示）</button>' +
      '<button class="btn ghost block" data-act="close-sheet">关闭</button>');
  }

  /* ============ 十六、页面：我的订单 ============ */
  function pageOrders() {
    var head = appbar('我的订单', '演示订单 · 仅保存在本机');
    if (!S.orders.length) {
      return '<div class="page anim">' + head + emptyState('order', '还没有演示订单', '先做 3 分钟测评，或直接去路线页选一档；下单、支付与匹配全程演示，不会真实扣款。', '去选路线', '#/routes') + '<div class="foot">订单、支付、匹配与陪练员均为演示数据。</div></div>';
    }
    var list = S.orders.map(function (o) {
      var t = tierOf(o.tier), L = levelOf(o.level), m = o.mentorId ? mentorOf(o.mentorId) : null;
      return '<button class="ocard btn-card" data-act="go" data-arg="#/order/' + o.id + '">' +
        '<div class="oc-top"><span class="pill green">' + t.name + '</span><span class="pill gray">' + (o.plan === 'long' ? '长期方案' : '短期方案') + '</span>' + statusPill(o) + '</div>' +
        '<div class="row"><img class="order-thumb" src="' + t.img + '" alt="' + esc(t.name) + '实景示意" loading="lazy"><div class="grow">' +
        '<b style="font-size:15px;font-weight:750;display:block">' + L.name + ' · ' + o.hours + ' 小时 · ' + t.tagline + '</b>' +
        '<div class="small muted" style="margin-top:2px">' + esc(o.date) + ' ' + esc(o.period) + ' · ' + esc(o.place) + '</div>' +
        (m ? '<div class="tiny muted" style="margin-top:2px">陪练员：' + m.name + '（演示）</div>' : '') + '</div></div>' +
        '<div class="divider"></div>' +
        '<div class="sum-row"><span>用户支付（演示金额）</span><b>' + yuan(o.total) + '</b></div>' +
        '<div class="sum-row"><span>平台 ' + yuan(o.platform) + ' · 陪练员 ' + yuan(o.mentor) + (o.tip ? ' · 已打赏 ' + yuan(o.tip) : '') + '</span><b style="color:var(--green-700)">查看详情 →</b></div>' +
        '</button>';
    }).join('');
    return '<div class="page anim">' + head + '<div class="sec" style="margin-top:8px">' + list + '</div>' +
      '<div class="foot">订单按时间倒序排列；全部为演示数据，不真实扣款。</div></div>';
  }

  /* ============ 十七、页面：同路人论坛 ============ */
  function postItem(p) {
    var cat = CATS[p.cat] || CATS.diary;
    var excerpt = p.body.replace(/\n+/g, ' ');
    if (excerpt.length > 76) excerpt = excerpt.slice(0, 76) + '…';
    return '<article class="post" data-act="go" data-arg="#/post/' + encodeURIComponent(p.id) + '" role="button" tabindex="0">' +
      '<div class="pc-top"><span class="cat ' + cat.cls + '">' + cat.name + '</span>' + (p.pinned ? '<span class="pin">置顶</span>' : '') + (p.mine ? '<span class="mine-tag">我的发帖</span>' : '') + '<span class="pt">' + esc(p.time) + '</span></div>' +
      '<h4>' + esc(p.title) + '</h4><p>' + esc(excerpt) + '</p>' +
      '<div class="meta"><span class="who"><span class="mini">' + esc(p.initial || p.author.slice(0, 1)) + '</span>' + esc(p.author) + ' · ' + esc(p.role) + '</span>' +
      '<span class="r"><button class="like' + (p.liked ? ' on' : '') + '" data-act="like" data-arg="' + esc(p.id) + '" aria-label="点赞">' + ic('heart') + '<span>' + p.likes + '</span></button>' +
      '<span class="like">' + ic('comment') + '<span>' + (p.comments ? p.comments.length : 0) + '</span></span></span></div></article>';
  }
  function pageForum() {
    var posts = S.posts.filter(function (p) { return forumFilter === 'all' || p.cat === forumFilter; });
    posts = posts.map(function (p, i) { return { p: p, i: i }; }).sort(function (a, b) {
      return ((b.p.pinned ? 1 : 0) - (a.p.pinned ? 1 : 0)) || (a.i - b.i);
    }).map(function (x) { return x.p; });
    var chips = CAT_LIST.map(function (c) {
      return '<button class="chip' + (forumFilter === c[0] ? ' on' : '') + '" data-act="forum-filter" data-arg="' + c[0] + '">' + c[1] + '</button>';
    }).join('');
    var list = posts.length ? posts.map(postItem).join('') : '<div class="card center" style="padding:26px 16px"><b style="font-size:15px">这个分类还没有帖子</b><p class="small muted" style="margin-top:5px">来做第一个发帖的人吧（演示内容仅保存在本机）。</p></div>';
    return '<div class="page anim">' +
      '<div class="forum-cover"><img src="img/forum-cover.jpg" alt="重庆街景实景示意"><span class="credit">图：メイド理世 / CC BY-SA 4.0</span>' +
      '<div class="fc-in"><small>QILU COMMUNITY · 演示社区</small><h2>同路人论坛</h2><p>通关日记 · 路线问答 · 经验分享 —— 内容为虚构演示</p></div></div>' +
      '<div class="hscroll">' + chips + '</div>' +
      '<div class="pad" style="padding-top:10px;display:flex;gap:9px;align-items:center"><button class="btn primary sm" data-act="post-open">' + ic('plus') + '发帖（演示）</button><span class="tiny muted grow">仅保存在本机 · 不会公开</span></div>' +
      '<div class="sec" style="margin-top:12px">' + list + '</div>' +
      '<div class="foot">同路人论坛为交互预览中的演示社区，帖子、点赞与评论均为虚构示例或本机演示数据；实景配图来自 Wikimedia Commons（CC BY-SA 4.0），非服务现场照片。</div></div>';
  }
  function pagePost(id) {
    var p = null;
    for (var i = 0; i < S.posts.length; i++) if (S.posts[i].id === id) { p = S.posts[i]; break; }
    if (!p) {
      return '<div class="page anim">' + appbar('帖子详情', '', '#/forum') + emptyState('forum', '没有找到这篇帖子', '它可能已被清空，或来自其他演示数据。', '返回论坛', '#/forum') + '</div>';
    }
    var cat = CATS[p.cat] || CATS.diary;
    var paras = p.body.split(/\n+/).filter(Boolean).map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('');
    var cmts = p.comments || [];
    var cmtHtml = cmts.length ? cmts.map(function (c) {
      return '<div class="cmt"><span class="mini">' + esc(c.initial || c.author.slice(0, 1)) + '</span><div class="cmt-b"><div class="ch"><b>' + esc(c.author) + '</b>' +
        (c.tag ? '<span class="tag">' + esc(c.tag) + '</span>' : '') + '<small>' + esc(c.time) + '</small></div><p>' + esc(c.text) + '</p></div></div>';
    }).join('') : '<p class="small muted" style="padding:12px 0 4px">还没有评论，来说两句吧（演示评论仅保存在本机）。</p>';
    return '<div class="page anim">' + appbar('帖子详情', cat.name + ' · 演示内容', '#/forum') +
      '<div class="sec" style="margin-top:2px"><div class="article">' +
      '<div class="pc-top"><span class="cat ' + cat.cls + '">' + cat.name + '</span>' + (p.pinned ? '<span class="pin">置顶</span>' : '') + (p.mine ? '<span class="mine-tag">我的发帖</span>' : '') + '<span class="pt">' + esc(p.time) + '</span></div>' +
      '<h2>' + esc(p.title) + '</h2>' +
      '<div class="art-who"><span class="avatar" style="width:36px;height:36px;font-size:14px">' + esc(p.initial || p.author.slice(0, 1)) + '</span><div><b>' + esc(p.author) + '</b><small>' + esc(p.role) + '</small></div></div>' +
      '<div class="art-body">' + paras + '</div>' +
      '<div class="art-foot"><button class="like' + (p.liked ? ' on' : '') + '" data-act="like" data-arg="' + esc(p.id) + '">' + ic('heart') + '<span>' + p.likes + ' 人觉得有用</span></button><span>' + cmts.length + ' 条评论</span></div></div>' +
      '<div class="card mt12" style="padding:2px 15px 12px"><div class="card-title" style="margin:12px 0 2px">评论 <span class="pill gray">演示</span></div><div class="cmt-list">' + cmtHtml + '</div>' +
      '<div class="cmt-form"><textarea id="cmt-text" placeholder="说点什么…（仅保存在本机）" maxlength="300"></textarea><button class="btn primary sm" data-act="cmt-send" data-arg="' + esc(p.id) + '">发送</button></div></div>' +
      '<div class="note gray mt12"><div>论坛为演示社区：帖子、点赞与评论均为虚构或本机数据，不代表真实服务评价或承诺。</div></div></div>' +
      '<div class="foot">内容仅作交互预览，不构成任何服务承诺；请勿在演示中填写真实个人信息。</div></div>';
  }
  function openComposer() {
    openSheet(sheetHead('发布帖子（演示）', '仅保存在本机，不会公开') +
      '<div class="field" style="margin-top:2px"><div class="lb">分类</div><select class="inp" id="cp-cat"><option value="diary">通关日记</option><option value="qa">路线问答</option><option value="tips">经验分享</option></select></div>' +
      '<div class="field"><div class="lb">标题<small>4–40 字</small></div><input class="inp" id="cp-title" maxlength="40" placeholder="例如：第一次独立开完通勤路" autocomplete="off"></div>' +
      '<div class="field"><div class="lb">正文<small>10–500 字</small></div><textarea class="inp" id="cp-body" maxlength="500" placeholder="记录一次通关、问一条不敢走的路，或分享一个小技巧…"></textarea></div>' +
      '<div class="field"><div class="lb">昵称<small>展示用，可不填</small></div><input class="inp" id="cp-name" maxlength="12" placeholder="演示用户" autocomplete="off"></div>' +
      '<div class="note gray"><div>请勿填写真实姓名、手机号、车牌等个人信息；演示发帖不会上传到服务器。</div></div>' +
      '<button class="btn primary block mt14" data-act="post-publish">发布到演示论坛</button>' +
      '<button class="btn ghost block" data-act="close-sheet">取消</button>');
  }

  /* ============ 十八、页面：我的 ============ */
  function pageMe() {
    var a = S.assessment, L = a ? LEVELS[a.level] : null, rt = a ? (TIERS[a.tier] || TIERS.basic) : null;
    var indepCount = ABILITY_IDS.filter(function (k) { return S.abilities[k] === 'indep'; }).length;
    var doneCount = S.orders.filter(function (o) { return o.status === 'done'; }).length;
    var gradCount = TIER_ORDER.filter(function (k) { return S.graduated[k]; }).length;

    var assessHtml = a
      ? '<div class="row"><div class="grow"><b style="font-size:18px;font-weight:800">' + L.name + '</b><div class="small muted" style="margin-top:2px">推荐起点：' + rt.name + ' · ' + (L.add ? '每小时 +' + L.add + ' 元附加费' : '无附加费') + '</div><div class="tiny muted" style="margin-top:2px">测评于 ' + dateLabel(a.date) + ' · 演示结果</div></div><button class="btn light sm" data-act="go" data-arg="#/assess">查看结果</button></div>'
      : '<p class="small muted" style="line-height:1.7">还没有测评。约 3 分钟、7 道题，粗分三类经验等级；前两类经验每小时分别加收 15 元、10 元附加费。</p><button class="btn primary block mt12" data-act="go" data-arg="#/assess">开始 3 分钟测评</button>';

    var lvHtml = ABILITIES.map(function (ab) {
      var lv = LV[S.abilities[ab.id]] || LV.none;
      return '<div class="ab"><div class="an">' + ab.name + '<small>' + ab.hint + '</small></div><span class="lv ' + lv.cls + '">' + lv.label + '</span></div>';
    }).join('');

    var folds =
      '<details class="fold"><summary><span class="fi"></span>四项承诺</summary><div class="fold-b">' +
      '<p><b>先测后选：</b>先看清经验等级与短板，再决定档位和方案。</p>' +
      '<p><b>价格透明：</b>档位单价、附加费与方案规则在下单页逐项公示，款项经持牌支付机构分账（演示）。</p>' +
      '<p><b>未练可退：</b>长期方案未使用的课时，按下单单价全额退还。</p>' +
      '<p><b>过程可查：</b>身份核验、行程分享、一键求助、关后复盘一应俱全，投诉 24 小时内响应。</p></div></details>' +

      '<details class="fold"><summary><span class="fi"></span>收费与分账说明</summary><div class="fold-b">' +
      '<p><b>计价：</b>档位时薪＋经验附加费（几乎未上路 +15 元/时、偶尔上路 +10 元/时、有一定经验 无附加费），每关 2 小时。</p>' +
      '<p><b>长期方案：</b>至少 3 小时先付款；一次性手续费＝两小时课费×1.8，仅向陪练员收取；从该客户课费中依次扣抵，扣抵不足部分不再追缴；同一客户后续不再收取，课费全归陪练员。</p>' +
      '<p><b>短期方案：</b>按次下单，每次课费抽成 10%，陪练员得 90%。两种方案同档同价，附加费计入课费总额一并参与分配。</p>' +
      '<p><b>打赏：</b>完全自愿，全额归陪练员，支付通道费由平台承担；打赏与否不影响派单、评价和服务质量。</p>' +
      '<p><b>计划书成本口径：</b>单关（2 小时）保险 10 元（平台成本，待保司报价）、运营客服每关 8 元、支付手续费 0.6%。</p></div></details>' +

      '<details class="fold"><summary><span class="fi"></span>退款、改期与投诉</summary><div class="fold-b">' +
      '<p><b>未练可退：</b>长期方案未使用的课时，按下单单价全额退还；本预览不涉及真实支付与退款。</p>' +
      '<p><b>改期与叫停：</b>恶劣天气可改期，用户可随时叫停；行前由陪练员核验驾驶证、行驶证、交强险与商业险、车况。</p>' +
      '<p><b>投诉响应：</b>24 小时内响应。演示客服电话 400-000-0000 仅为占位，不是真实热线。</p></div></details>' +

      '<details class="fold"><summary><span class="fi"></span>广告说明</summary><div class="fold-b">' +
      '<p><b>首年不接广告</b>，第 2 年起才逐步开展：APP 开屏与首页横幅、结业页与能力单推荐位、同城服务专区、随车礼包赞助。</p>' +
      '<p><b>广告守则：</b>一律标明“广告”，开屏可一键关闭；陪练行车途中不推送、不由陪练员口头推销；不向广告主提供用户个人信息；广告收入不影响陪练员派单与评价。</p>' +
      '<p>当前预览中的广告位均为演示占位，<b>尚无任何签约合作</b>。</p></div></details>' +

      '<details class="fold"><summary><span class="fi"></span>安全边界与合规</summary><div class="fold-b">' +
      '<p>启路<b>不办驾考培训、不代驾，也不承诺“包会”</b>。陪练员只做提示与讲解，出现紧急危险时按应急预案处置。</p>' +
      '<p>首年使用用户本人车辆，陪练员按单合作；陪练员须驾龄 5 年以上，无重大责任事故、酒驾、危险驾驶记录，并通过试讲、路考、应急考核。</p>' +
      '<p><b>首年不开高速关卡</b>；实习期用户上高速，须由持相应或更高准驾车型驾驶证三年以上者陪同。能力单只记录练习事实，不是驾驶资格证明，也不构成安全担保。</p></div></details>' +

      '<details class="fold"><summary><span class="fi"></span>关于启路 · 投资者视角（演示数据）</summary><div class="fold-b">' +
      '<div class="crd"><div><b>单位经济（每名付费用户）</b>消费额 777.6 元（人均 6.4 小时 × 121.5 元）；平台收入 204.1 元；贡献毛利 141.9 元（毛利率 69%）。</div></div>' +
      '<div class="crd"><div><b>三年测算</b>首年 1,500 名付费用户 / 收入 30.6 万元 / 净利 −37.7 万元；第 2 年 7,000 人 / 157.9 万元 / −21.3 万元（含广告 5 万、企业服务 10 万）；第 3 年 1.8 万人 / 427.4 万元 / 净利 24.9 万元（含广告 20 万、企业服务 40 万）；第 30 个月前后单月盈利。</div></div>' +
      '<div class="crd"><div><b>融资计划</b>融资 80 万元，出让 15% 股权；团队自筹 20 万元。首年目标成交额 116.6 万元。</div></div>' +
      '<p class="tiny muted">以上为商业计划书最终版测算口径，仅作预览展示，不构成投资建议或业绩承诺。</p></div></details>' +

      '<details class="fold"><summary><span class="fi"></span>图片来源与许可（CC BY-SA 4.0）</summary><div class="fold-b">' +
      '<div class="crd"><div><b>首页 · 重庆夜景跨江大桥</b>作者 Prof.Chen Hualin · Wikimedia Commons（File:The First Chongqing Yangtze River Bridge.jpg）</div></div>' +
      '<div class="crd"><div><b>基础档 · 社区道路</b>作者 重庆轨交18 · Wikimedia Commons（File:港悦大道.jpg）</div></div>' +
      '<div class="crd"><div><b>进阶档 · 滨江道路</b>作者 重庆轨交18 · Wikimedia Commons（File:悦来滨江路.jpg）</div></div>' +
      '<div class="crd"><div><b>高阶档 · 层叠立交</b>作者 Yumeto · Wikimedia Commons（File:20250521 Jinrong Qiao.jpg）</div></div>' +
      '<div class="crd"><div><b>泊车场景 · 地下车库</b>作者 Friedrich Haag · Wikimedia Commons（File:Parkplatz 001 2009 01 04.jpg）</div></div>' +
      '<div class="crd"><div><b>论坛封面 · 重庆街景</b>作者 メイド理世 · Wikimedia Commons（File:Chongqing, January 22, 2024 (7).jpg）</div></div>' +
      '<p class="tiny muted">以上均为实景示意图，非服务现场照片；已做裁切、压缩。许可：CC BY-SA 4.0（creativecommons.org/licenses/by-sa/4.0/）。</p></div></details>';

    return '<div class="page anim">' +
      appbar('我的', '演示账号 · 数据仅保存在本机') +
      '<div class="profile"><div class="pav">启</div><div><b>演示用户</b><small>重庆 · 拿证新手 · 演示账号</small></div><span class="pill green">演示版</span></div>' +

      '<section class="sec" style="margin-top:16px"><div class="ocard" style="margin-top:0"><div class="card-title">我的测评 <span class="pill ' + (a ? 'green' : 'gray') + '">' + (a ? '已完成' : '未测评') + '</span></div>' + assessHtml + '</div>' +
      '<div class="ocard"><div class="card-title">能力档案 <span class="pill gray">可独立 ' + indepCount + ' / 8 项</span></div><div class="ability">' + lvHtml + '</div>' +
      '<div class="note gray mt12"><div>完成一关后由关后复盘记录；当前为演示档案。能力单只记录练习事实，不是驾驶资格证明，也不构成安全担保。</div></div></div>' +

      '<div class="ocard"><div class="card-title">演示订单 <span class="pill gray">' + S.orders.length + ' 笔</span></div>' +
      '<div class="sum-row"><span>已完成关卡</span><b>' + doneCount + ' 关</b></div>' +
      '<div class="sum-row"><span>已结业档位</span><b>' + (gradCount ? gradCount + ' 个' : '尚未结业') + '</b></div>' +
      '<div class="sum-row"><span>累计演示打赏（全额归陪练员）</span><b>' + yuan(S.tipTotal) + '</b></div>' +
      '<button class="btn light block mt12" data-act="go" data-arg="#/orders">查看我的订单</button></div></section>' +

      '<section class="sec">' + secHead('RULES & INFO', '规则与说明') + folds + '</section>' +

      '<section class="sec"><div class="ocard" style="border-color:#F3D5CF"><div class="card-title">演示数据 <span class="pill red">仅本机</span></div>' +
      '<p class="small muted" style="line-height:1.7">测评结果、演示订单、能力档案、论坛发帖/点赞/评论均保存在当前浏览器本地，不会上传服务器。清空后将恢复初始演示内容。</p>' +
      '<button class="btn danger block mt12" data-act="reset-open">' + ic('trash') + '清空演示数据</button></div></section>' +

      '<div class="foot"><b>启路 · 交互预览 v2（演示版）</b>所有支付、匹配、陪练员、能力单、商业数据与论坛内容均为演示，不真实扣款、不构成服务承诺。<br>固定链接与二维码仅用于展示交互预览；实景图片来自 Wikimedia Commons，CC BY-SA 4.0。</div>' +
      '</div>';
  }

  /* ============ 十九、路由后处理与交互动作 ============ */
  function afterRender(page, arg, r) {
    if (page === 'matching') {
      var mo = findOrder(arg);
      if (mo && mo.status === 'matching') startMatching(mo);
      else if (mo) later(function () { if (location.hash.indexOf('#/matching/') === 0) go('#/order/' + mo.id); }, 10);
    } else if (page === 'order') {
      var oo = findOrder(arg);
      if (oo && oo.status === 'matching') {
        later(function () {
          confirmOrder(oo);
          showToast('已匹配演示陪练员');
          if (location.hash === '#/order/' + oo.id) renderRoute();
        }, 1000);
      }
    }
  }
  function currentOrder() {
    var r = parseHash();
    return r.parts[0] === 'order' ? findOrder(r.parts[1]) : null;
  }
  function createOrderFromPending(p) {
    var id = newOrderId();
    var o = {
      id: id, tier: p.tier, level: p.level, plan: p.plan, hours: p.hours,
      rate: p.calc.rate, total: p.calc.total, feeFull: p.calc.feeFull, fee: p.calc.fee,
      waive: p.calc.waive, shortfall: p.calc.shortfall, platform: p.calc.platform, mentor: p.calc.mentor,
      date: p.date, period: p.period, place: (p.place || '').trim() || '待与陪练员确认（演示）',
      focus: (p.focus || []).slice(), gender: p.gender, status: 'matching', createdAt: Date.now(),
      mentorId: null, tip: 0, abilities: null, independent: false, graduated: false, streak: 0,
      checks: [false, false, false, false], assessed: !!S.assessment
    };
    S.orders.unshift(o);
    save();
    bk = null;
    showToast('演示支付成功，正在匹配陪练员');
    go('#/matching/' + id);
  }
  function findPost(id) {
    for (var i = 0; i < S.posts.length; i++) if (S.posts[i].id === id) return S.posts[i];
    return null;
  }

  var ACTIONS = {
    'go': function (el, v) { go(v); },
    'close-sheet': function () { closeSheet(); },
    'close-ad': function () { S.adClosed = true; save(); rerenderKeepScroll(); showToast('已关闭广告位（演示）'); },

    /* 测评 */
    'assess-pick': function (el, v) {
      if (!assessDraft) assessDraft = { step: 0, answers: [] };
      assessDraft.answers[assessDraft.step] = parseInt(v, 10) || 0;
      assessDraft.step++;
      if (assessDraft.step >= ASSESS_QS.length) finishAssess();
      renderRoute();
    },
    'assess-prev': function () {
      if (assessDraft && assessDraft.step > 0) {
        assessDraft.step--;
        assessDraft.answers = assessDraft.answers.slice(0, assessDraft.step);
        renderRoute();
      }
    },
    'assess-retake': function () {
      S.assessment = null; save();
      assessDraft = { step: 0, answers: [] };
      renderRoute();
    },

    /* 预约 */
    'bk-level': function (el, v) { syncBookingInputs(); if (LEVELS[v]) bk.level = v; rerenderKeepScroll(); },
    'bk-plan': function (el, v) {
      syncBookingInputs();
      if (v === 'long') { bk.plan = 'long'; bk.hours = Math.max(3, Math.min(12, bk.hours)); }
      else { bk.plan = 'short'; bk.hours = Math.max(2, Math.min(8, Math.round(bk.hours / 2) * 2)); }
      rerenderKeepScroll();
    },
    'bk-step': function (el, v) {
      syncBookingInputs();
      var d = parseInt(v, 10) || 0, isLong = bk.plan === 'long';
      var min = isLong ? 3 : 2, max = isLong ? 12 : 8;
      bk.hours = Math.max(min, Math.min(max, bk.hours + d));
      rerenderKeepScroll();
    },
    'bk-hours': function (el, v) {
      syncBookingInputs();
      var h = parseInt(v, 10); if (h) bk.hours = h;
      rerenderKeepScroll();
    },
    'bk-date': function (el, v) { syncBookingInputs(); bk.date = v; rerenderKeepScroll(); },
    'bk-period': function (el, v) { syncBookingInputs(); bk.period = v; rerenderKeepScroll(); },
    'bk-focus': function (el, v) {
      syncBookingInputs();
      var i = bk.focus.indexOf(v);
      if (i >= 0) bk.focus.splice(i, 1); else bk.focus.push(v);
      rerenderKeepScroll();
    },
    'bk-gender-opt': function (el, v) { syncBookingInputs(); bk.gender = v; rerenderKeepScroll(); },
    'bk-pay': function () { openPaySheet(); },
    'pay-confirm': function () {
      if (!pendingPay) return;
      var p = pendingPay; pendingPay = null; closeSheet();
      createOrderFromPending(p);
    },

    /* 订单流程 */
    'toggle-check': function (el, v) {
      var o = currentOrder(); if (!o) return;
      o.checks = o.checks || [false, false, false, false];
      var i = parseInt(v, 10) || 0;
      o.checks[i] = !o.checks[i];
      save(); rerenderKeepScroll();
    },
    'check-all': function () {
      var o = currentOrder(); if (!o) return;
      o.checks = [true, true, true, true]; save(); rerenderKeepScroll(); showToast('已完成行前确认（演示）');
    },
    'start-session': function (el, v) {
      var o = findOrder(v); if (!o) return;
      o.status = 'ongoing'; save(); renderRoute(); view.scrollTop = 0; showToast('已开始演示陪练');
    },
    'end-session': function (el, v) {
      var o = findOrder(v); if (!o) return;
      o.status = 'review'; rvDraft = null; save(); renderRoute(); view.scrollTop = 0; showToast('已结束演示陪练，请完成关后复盘');
    },
    'rv-set': function (el, v) {
      var o = currentOrder(); if (!o) return;
      ensureReviewDraft(o);
      var a = v.split(':');
      if (LV[a[1]]) rvDraft.levels[a[0]] = a[1];
      rerenderKeepScroll();
    },
    'rv-indep': function () {
      var o = currentOrder(); if (!o) return;
      ensureReviewDraft(o); rvDraft.independent = !rvDraft.independent;
      rerenderKeepScroll();
    },
    'save-review': function () {
      var o = currentOrder(); if (!o) return;
      ensureReviewDraft(o);
      var levels = clone(rvDraft.levels);
      o.abilities = levels;
      o.independent = !!rvDraft.independent;
      o.status = 'done';
      o.finishedAt = Date.now();
      ABILITY_IDS.forEach(function (k) { if (levels[k] && levels[k] !== 'none') S.abilities[k] = levels[k]; });
      var prev = S.orders.filter(function (x) { return x !== o && x.tier === o.tier && x.status === 'done' && x.finishedAt; })
        .sort(function (a, b) { return (b.finishedAt || 0) - (a.finishedAt || 0); });
      if (o.independent && ((prev.length && prev[0].independent) || S.graduated[o.tier])) {
        o.graduated = true; S.graduated[o.tier] = true; o.streak = 2;
      } else {
        o.graduated = false; o.streak = o.independent ? 1 : 0;
      }
      rvDraft = null; save(); renderRoute(); view.scrollTop = 0;
      showToast(o.graduated ? '复盘已保存，恭喜结业！' : '复盘已保存，能力卡已更新');
    },

    /* 订单工具 */
    'tip-open': function (el, v) { var o = findOrder(v); if (o) openTipSheet(o); },
    'tip-pay': function (el, v) {
      var a = v.split(':'), o = findOrder(a[0]), amt = Number(a[1]) || 0;
      if (!o || !amt) return;
      o.tip = (o.tip || 0) + amt; S.tipTotal = (S.tipTotal || 0) + amt;
      save(); closeSheet(); rerenderKeepScroll();
      showToast('已演示打赏 ' + yuan(amt) + '，全额归陪练员');
    },
    'share-open': function (el, v) { var o = findOrder(v); if (o) openShareSheet(o); },
    'sos-open': function (el, v) { var o = findOrder(v); if (o) openSosSheet(o); },
    'contact-open': function (el, v) { var o = findOrder(v); if (o) openContactSheet(o); },
    'copy-link': function (el, v) { copyText(v); },
    'fake-call': function () { showToast('演示：已模拟接通，不会真实呼叫'); },

    /* 论坛 */
    'forum-filter': function (el, v) { forumFilter = v; rerenderKeepScroll(); },
    'post-open': function () { openComposer(); },
    'post-publish': function () {
      var title = (($('#cp-title') || {}).value || '').trim();
      var body = (($('#cp-body') || {}).value || '').trim();
      var name = (($('#cp-name') || {}).value || '').trim() || '演示用户';
      var cat = ($('#cp-cat') || {}).value || 'diary';
      if (title.length < 4) { showToast('标题至少写 4 个字'); return; }
      if (body.length < 10) { showToast('正文至少写 10 个字'); return; }
      if (!CATS[cat] || cat === 'official') cat = 'diary';
      S.posts.unshift({
        id: 'u' + Date.now(), cat: cat, title: title, body: body, author: name, initial: name.slice(0, 1),
        role: '演示用户 · 本机发帖', time: '刚刚', likes: 0, liked: false, mine: true, pinned: false, comments: []
      });
      save(); closeSheet(); forumFilter = 'all';
      if (parseHash().parts[0] === 'forum') renderRoute(); else go('#/forum');
      view.scrollTop = 0;
      showToast('已发布到演示论坛（仅保存在本机）');
    },
    'like': function (el, v) {
      var p = findPost(v); if (!p) return;
      p.liked = !p.liked;
      p.likes = Math.max(0, (p.likes || 0) + (p.liked ? 1 : -1));
      save(); rerenderKeepScroll();
    },
    'cmt-send': function (el, v) {
      var p = findPost(v); if (!p) return;
      var ta = document.getElementById('cmt-text');
      var txt = ta ? ta.value.trim() : '';
      if (txt.length < 2) { showToast('评论至少写 2 个字'); return; }
      p.comments = p.comments || [];
      p.comments.push({ id: 'c' + Date.now(), author: '演示用户', initial: '演', tag: '', time: '刚刚', text: txt });
      save(); rerenderKeepScroll(); showToast('评论已发布（演示，仅保存在本机）');
    },

    /* 我的 */
    'reset-open': function () {
      openSheet(sheetHead('清空演示数据', '只影响当前浏览器本机') +
        '<div class="sheet-list"><div class="sheet-li"><span class="sn">1</span><div>将清除测评结果、演示订单、能力档案、累计打赏 <b>' + yuan(S.tipTotal) + '</b>。</div></div>' +
        '<div class="sheet-li"><span class="sn">2</span><div>论坛的发帖、点赞与评论也会清除，并恢复初始演示帖子。</div></div>' +
        '<div class="sheet-li"><span class="sn">3</span><div>不会影响任何真实账号或支付信息（本预览本来也没有）。</div></div></div>' +
        '<button class="btn danger block" data-act="reset-confirm">' + ic('trash') + '确认清空演示数据</button>' +
        '<button class="btn ghost block" data-act="close-sheet">取消</button>');
    },
    'reset-confirm': function () {
      S = defaultState(); save();
      rvDraft = null; bk = null; bkKey = ''; assessDraft = null; pendingPay = null; forumFilter = 'all';
      closeSheet(); go('#/home');
      showToast('演示数据已清空，已恢复初始状态');
    }
  };

  /* ============ 二十、事件委托与启动 ============ */
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (!ACTIONS[act] || el.disabled) return;
    e.preventDefault();
    ACTIONS[act](el, el.getAttribute('data-arg') || '', e);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeSheet(); return; }
    var t = e.target;
    if ((e.key === 'Enter' || e.key === ' ') && t && t.classList && t.classList.contains('post')) {
      e.preventDefault();
      go(t.getAttribute('data-arg'));
    }
  });

  S = loadState();
  if (!location.hash) {
    try { history.replaceState(null, '', '#/home'); } catch (e) { location.hash = '#/home'; }
  }
  window.addEventListener('hashchange', renderRoute);
  renderRoute();

})();
