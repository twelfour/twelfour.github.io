/* 启路 · 新手上路陪伴平台 — 交互预览（纯前端演示，无真实交易） */
(function () {
  'use strict';

  /* ======================= helpers ======================= */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
  var round2 = function (n) { return Math.round(n * 100) / 100; };
  var fmt = function (n) { var v = round2(n); if (Number.isInteger(v)) return String(v); return String(v).replace(/0$/, ''); };
  var money = function (n) { return '¥' + fmt(n); };
  var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
  var WD = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  /* ======================= icons ======================= */
  var sv = function (p, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + p + '</svg>'; };
  var I = {
    home: sv('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>'),
    route: sv('<circle cx="6" cy="19" r="2.4"/><circle cx="18" cy="5" r="2.4"/><path d="M8.4 19H15a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8h6.6"/>'),
    order: sv('<rect x="5" y="4" width="14" height="17" rx="2.6"/><path d="M9 4.5V3h6v1.5"/><path d="M9 11h6M9 15h4"/>'),
    user: sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    shield: sv('<path d="M12 3 4.5 6v5.5c0 4.6 3.1 7.9 7.5 9.5 4.4-1.6 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2.2 2.2L15.2 10"/>'),
    check: sv('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 3 2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z"/></svg>',
    arrow: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    back: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
    clock: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'),
    pin: sv('<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
    phone: sv('<path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4z"/>'),
    share: sv('<circle cx="18" cy="5" r="2.4"/><circle cx="6" cy="12" r="2.4"/><circle cx="18" cy="19" r="2.4"/><path d="m8.1 10.9 7.8-4.5M8.1 13.1l7.8 4.5"/>'),
    sos: sv('<path d="M12 3 2.6 20h18.8z"/><path d="M12 9.5v5M12 17.4v.3"/>'),
    chev: sv('<path d="m9 5 7 7-7 7"/>'),
    car: sv('<path d="M5 12l1.8-5h10.4L19 12"/><rect x="3.5" y="12" width="17" height="5" rx="1.6"/><circle cx="7.5" cy="18" r="1.7"/><circle cx="16.5" cy="18" r="1.7"/>'),
    lock: sv('<rect x="5" y="11" width="14" height="9" rx="2.6"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    spark: sv('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.4 2.4M15.6 15.6 18 18M18 6l-2.4 2.4M8.4 15.6 6 18"/>'),
    close: sv('<path d="M6 6l12 12M18 6 6 18"/>'),
    users: sv('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5a3.5 3.5 0 0 1 0 6.8M18 14.5a6 6 0 0 1 3.5 5.5"/>'),
    doc: sv('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>'),
    heart: sv('<path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7.2 4.5 4.5 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>'),
    repeat: sv('<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>'),
    award: sv('<circle cx="12" cy="9" r="5.5"/><path d="m8.6 13.6-1.6 7 5-2.6 5 2.6-1.6-7"/>'),
    headset: sv('<path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="6" rx="2"/><rect x="17" y="13" width="4" height="6" rx="2"/><path d="M20 18a3 3 0 0 1-3 3h-3"/>'),
    flag: sv('<path d="M6 21V4M6 5h11l-2.5 4L17 13H6"/>'),
    eye: sv('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'),
    gift: sv('<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12"/><path d="M12 8C10.5 4.5 6 4.5 6.8 7.2 7.3 8.6 10 8 12 8zM12 8c1.5-3.5 6-3.5 5.2-.8C16.7 8.6 14 8 12 8z"/>'),
    info: sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.3"/>')
  };

  /* ======================= data ======================= */
  var TIERS = {
    basic: {
      id: 'basic', name: '基础档', en: 'FIRST DRIVE', tagline: '先把车开起来，把胆子找回来',
      price: 198, userFee: 19.9, peerFee: 19.9, perHour: 99, hours: 2,
      tc: '#1B8A70', tcBg: '#E1F2EC', flag: '新手首选',
      scene: '小区周边 · 停车场 · 车少路段 · 简单路口',
      goal: ['熟悉车辆与车感，找回方向盘后的从容', '敢起步、敢停车、敢掉头', '建立“先观察、再判断、后动作”的习惯'],
      require: '刚拿证，或长期没有开车',
      routes: ['小区周边循环路（约 3 km）', '地面停车场倒车入库', '车少次干道跟车与掉头'],
      tip: '不急着上大路，先把“车听我的话”这件事练扎实。',
      report: {
        score: 86, verdict: '基础打得稳，可以准备去大路了',
        scores: [['观察习惯', 84, '后视镜使用更主动'], ['起步与停车', 90, '坡道起步不溜车'], ['车感与方向', 87, '窄路会车不压线'], ['路口通行', 80, '左转待转区更从容'], ['紧张情绪', 88, '全程不抢操作']],
        highlights: ['上车前的绕车检查与座椅后视镜调整已成习惯', '停车场倒车入库一把进，方向回正及时', '遇到后车鸣笛没有慌，按自己的节奏完成动作'],
        improve: ['进入路口前 30 米就要开始观察，不要到停止线才找车道', '跟车距离偏近，市区至少留出 2 秒车距'],
        quote: '今天最难得的是你没有抢，也没有躲。车感已经回来了，下一次我们去主干道，把变道和看导航练顺。',
        next: 'advanced', nextNote: '建议下一步进入进阶档，在真实主干道与复杂路口练习变道、并线和独立通勤。'
      }
    },
    advanced: {
      id: 'advanced', name: '进阶档', en: 'CITY DRIVE', tagline: '会变道、会让行、会看导航，能自己通勤',
      price: 258, userFee: 29.9, peerFee: 29.9, perHour: 129, hours: 2,
      tc: '#E8701C', tcBg: '#FFEFE2', flag: '独立通勤',
      scene: '城市主干道 · 商圈 · 立交 · 复杂路口 · 变道并线',
      goal: ['会变道、会让行、会看导航', '能独立走通日常通勤路线', '从容应对商圈车流与立交分流'],
      require: '完成基础档，或通过路线评估',
      routes: ['观音桥商圈环线（主干道 + 拥堵跟车）', '跨江大桥—解放碑（桥面变道 + 复杂路口）', '南坪—鹅公岩立交（立交分流与并线）'],
      tip: '重庆的难不在快，而在坡道、立交和车流同时来；我们把节奏拆开练。',
      report: {
        score: 88, verdict: '已经能独立通勤，下一步去应对复杂路况',
        scores: [['观察习惯', 88, '提前预判前车与电动车'], ['变道并线', 82, '打灯—看镜—并线更顺'], ['立交与路口', 79, '分流点不再犹豫'], ['导航使用', 86, '提前 500 米选车道'], ['坡道与跟车', 90, '坡起不溜、跟车不贴']],
        highlights: ['商圈拥堵路段能稳住车速，不再被后车节奏带着走', '跨江大桥桥面变道一次完成，观察顺序正确', '全程自己看导航选车道，没有依赖陪驾员指路'],
        improve: ['立交分流口偶尔最后一刻才变道，需再提前 200 米决策', '雨天跟车距离还要再拉大半个车身'],
        quote: '你已经具备独立通勤的能力了。下一次我们把灯光、雨刮、隧道和快速路并线放在一起练，把“会开”变成“什么时候都敢开”。',
        next: 'high', nextNote: '建议挑战高阶档：夜间、雨天、隧道与城市快速路，完成后可应对绝大多数日常路况。'
      }
    },
    high: {
      id: 'high', name: '高阶档', en: 'ALL-WEATHER', tagline: '夜间、雨天、隧道、快速路，都能稳稳应对',
      price: 338, userFee: 39.9, peerFee: 39.9, perHour: 169, hours: 2,
      tc: '#4F63D2', tcBg: '#ECEEFB', flag: '需安全评估',
      scene: '夜间 · 雨天 · 隧道 · 城市快速路 · 高速',
      goal: ['应对夜间、雨天等低能见度路况', '掌握隧道进出与快速路并线节奏', '建立防御性驾驶与风险预判'],
      require: '完成进阶档，并通过安全评估',
      routes: ['真武山隧道—内环快速（隧道进出 + 快速路）', '机场路夜间往返（灯光使用与夜间跟车）', '礼嘉—中央公园（雨天驾驶 + 快速路并线）'],
      tip: '高阶不是开得更快，而是在更差的条件下，依然留足余地。',
      report: {
        score: 91, verdict: '三档路线全部完成，可以自信地独立上路',
        scores: [['夜间观察', 90, '灯光切换与眩光处理得当'], ['雨天驾驶', 88, '车距与车速同步下调'], ['隧道进出', 92, '明暗过渡不慌、不并线'], ['快速路并线', 89, '加速车道用完再并入'], ['风险预判', 93, '提前识别盲区与加塞']],
        highlights: ['隧道进出提前减速、摘墨镜、开近光灯，动作完整', '雨天主动把跟车距离拉到 3 秒以上，不跟大车', '夜间被远光灯照射时稳住方向、减速靠右，没有急打方向'],
        improve: ['快速路下匝道前可再提前一个出口开始向右并线', '长途驾驶每 2 小时主动休息的意识还要再强化'],
        quote: '三档路线你都走完了。记住今天的感觉：真正的安全感不是开得慢，而是你始终给自己留了余地。以后一个人上路，也要这样开。',
        next: null, nextNote: '三档路线已全部完成。建议保持每周一次独立驾驶，可关注 3 / 5 / 10 次套餐与会员优先派单。'
      }
    }
  };
  var TIER_ORDER = ['basic', 'advanced', 'high'];
  var COMPANIONS = {
    basic: {
      any: { name: '周知远', g: 'm', years: 9, orders: 412, rate: '99.4%', tags: ['起步停车', '车感建立', '紧张疏导'], quote: '先在小路把车感找回来，再去见大路口。' },
      f: { name: '苏晴', g: 'f', years: 7, orders: 286, rate: '99.1%', tags: ['起步停车', '小区窄路', '紧张疏导'], quote: '别怕慢，只要每一步都有观察，就是对的。' }
    },
    advanced: {
      any: { name: '陈屿', g: 'm', years: 8, orders: 326, rate: '99.2%', tags: ['坡道起步', '立交变道', '复杂路口'], quote: '立交不慌：提前 300 米看指示牌，我陪你走三遍。' },
      f: { name: '林岚', g: 'f', years: 11, orders: 508, rate: '99.6%', tags: ['立交变道', '复杂路口', '雨天驾驶'], quote: '并线前先看镜、再打灯、再动方向，顺序不能反。' }
    },
    high: {
      any: { name: '贺川', g: 'm', years: 12, orders: 445, rate: '99.5%', tags: ['隧道进出', '快速路并线', '夜间驾驶'], quote: '雨天不是开慢就行，跟车距离和视线要一起管。' },
      f: { name: '林岚', g: 'f', years: 11, orders: 508, rate: '99.6%', tags: ['隧道进出', '雨天驾驶', '夜间驾驶'], quote: '进隧道前摘墨镜、开车灯，出隧道别急着并线。' }
    }
  };
  var PICKUPS = [
    { name: '观音桥步行街', area: '江北区' }, { name: '沙坪坝三峡广场', area: '沙坪坝区' },
    { name: '大学城熙街', area: '高新区' }, { name: '南坪万达广场', area: '南岸区' },
    { name: '解放碑较场口', area: '渝中区' }, { name: '冉家坝龙湖源著', area: '渝北区' }
  ];
  var SLOTS = ['09:00', '10:30', '14:00', '15:30', '18:30', '20:00'];
  var STATUS = {
    matching: { label: '匹配中', cls: 'amber', step: 1 },
    matched: { label: '待出行', cls: 'green', step: 2 },
    service: { label: '行程中', cls: 'amber', step: 3 },
    report: { label: '待评价', cls: 'indigo', step: 4 },
    done: { label: '已完成', cls: 'gray', step: 5 }
  };
  var STEP_NAMES = ['预约下单', '平台匹配', '行前确认', '副驾陪伴', '行后复盘', '复购推荐'];
  var REVIEW_TAGS = ['讲解细致', '准时到达', '很有耐心', '路线实用', '缓解紧张', '复盘清晰'];

  function priceOf(tierId) {
    var t = TIERS[tierId];
    return { service: t.price, fee: t.userFee, total: round2(t.price + t.userFee), peerFee: t.peerFee, peerNet: round2(t.price - t.peerFee), platform: round2(t.userFee + t.peerFee) };
  }
  function dateOptions() {
    var arr = [], now = new Date();
    for (var i = 0; i < 7; i++) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      arr.push({
        iso: d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()),
        wd: i === 0 ? '今天' : (i === 1 ? '明天' : WD[d.getDay()]),
        md: pad(d.getMonth() + 1) + '/' + pad(d.getDate()),
        full: (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + WD[d.getDay()]
      });
    }
    return arr;
  }
  function dateByISO(iso) {
    var opts = dateOptions();
    for (var i = 0; i < opts.length; i++) if (opts[i].iso === iso) return opts[i];
    return opts[0];
  }

  /* ======================= state ======================= */
  var STORE_KEY = 'qilu_preview_v1';
  var state = { orders: [], me: { name: '易同学', since: '拿证 3 个月' } };
  try {
    var raw = localStorage.getItem(STORE_KEY);
    if (raw) { var saved = JSON.parse(raw); if (saved && Array.isArray(saved.orders)) { state.orders = saved.orders; if (saved.me) state.me = saved.me; } }
  } catch (e) { /* storage unavailable: run in memory */ }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify({ orders: state.orders, me: state.me })); } catch (e) {} }
  function orderById(id) { for (var i = 0; i < state.orders.length; i++) if (state.orders[i].id === id) return state.orders[i]; return null; }
  function activeCount() { return state.orders.filter(function (o) { return ['matching', 'matched', 'service'].indexOf(o.status) >= 0; }).length; }

  var draft = null;        // booking draft (in-memory)
  var reviewDraft = null;  // { orderId, rating, tags:[], text }
  var timers = [];         // timeouts/intervals to clear on re-render
  var ticker = null;
  function later(fn, ms) { var id = setTimeout(fn, ms); timers.push({ type: 't', id: id }); return id; }
  function clearTimers() { timers.forEach(function (t) { clearTimeout(t.id); clearInterval(t.id); }); timers = []; if (ticker) { clearInterval(ticker); ticker = null; } }
  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast'); if (!el) return;
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }
  /* ======================= shared chrome ======================= */
  var TABS = [['home', '首页', I.home], ['routes', '路线', I.route], ['orders', '订单', I.order], ['me', '我的', I.user]];
  function renderTabbar(active, show) {
    var el = $('#tabbar');
    if (!show) { el.style.display = 'none'; el.innerHTML = ''; return; }
    el.style.display = 'flex';
    var n = activeCount();
    el.innerHTML = TABS.map(function (t) {
      var on = t[0] === active ? ' on' : '';
      var badge = (t[0] === 'orders' && n) ? '<span class="tbadge">' + n + '</span>' : '';
      return '<button class="' + on + '" data-act="tab" data-to="' + t[0] + '" aria-label="' + t[1] + '">' + t[2] + badge + '<span>' + t[1] + '</span></button>';
    }).join('');
  }
  function subbar(title, fallback, sub) {
    return '<header class="appbar"><button class="iconbtn" data-act="back" data-fallback="' + (fallback || 'home') + '" aria-label="返回">' + I.back + '</button><div class="grow"><div class="ttl">' + title + '</div>' + (sub ? '<div class="sub">' + sub + '</div>' : '') + '</div><span class="iconbtn spacer"></span></header>';
  }
  function tabbarHead(inner) {
    return '<header class="appbar">' + inner + '</header>';
  }

  /* ======================= home ======================= */
  function homeHeroArt() {
    return '<svg class="hero-art" viewBox="0 0 390 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><radialGradient id="qSun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFC777" stop-opacity=".8"/><stop offset="1" stop-color="#FFC777" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="qRoad" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#22A283" stop-opacity=".1"/><stop offset=".6" stop-color="#FFB25B" stop-opacity=".7"/><stop offset="1" stop-color="#FFB25B" stop-opacity=".95"/></linearGradient></defs>' +
      '<circle cx="312" cy="54" r="96" fill="url(#qSun)"/><circle cx="312" cy="54" r="23" fill="#FFB25B" opacity=".92"/>' +
      '<path d="M420 320 C 352 288, 322 232, 352 178 S 330 104, 372 28" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="34" stroke-linecap="round"/>' +
      '<path d="M420 320 C 352 288, 322 232, 352 178 S 330 104, 372 28" fill="none" stroke="url(#qRoad)" stroke-width="2.6" stroke-dasharray="3 12" stroke-linecap="round"/>' +
      '<path d="M452 330 C 392 296, 366 244, 392 190 S 372 110, 412 40" fill="none" stroke="rgba(255,255,255,.035)" stroke-width="26" stroke-linecap="round"/>' +
      '<circle cx="352" cy="178" r="7" fill="#0F3D35" stroke="#FFB25B" stroke-width="3.5"/><circle cx="352" cy="178" r="15" fill="none" stroke="#FFB25B" stroke-opacity=".35" stroke-width="1.5"/>' +
      '</svg>';
  }
  function tierCardHome(id) {
    var t = TIERS[id], p = priceOf(id);
    return '<button class="tier-card" style="--tc:' + t.tc + ';--tc-bg:' + t.tcBg + '" data-act="nav" data-to="route/' + id + '" aria-label="' + t.name + ' ' + t.tagline + '">' +
      '<div class="tc-top"><span class="tc-tier">' + t.name + '</span><span class="tc-meta">' + I.clock + '2 小时</span><span class="tc-flag">' + t.flag + '</span></div>' +
      '<h4>' + t.tagline + '</h4>' +
      '<div class="tc-tags">' + t.scene.split(' · ').map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div>' +
      '<div class="tc-bottom"><div><div class="tc-price"><i>¥</i><b>' + fmt(p.total) + '</b><small>实付</small></div><div class="tc-sub">含 ¥' + fmt(p.service) + ' 服务费 + ¥' + fmt(p.fee) + ' 信息匹配费</div></div><span class="tc-go">' + I.arrow + '</span></div>' +
      '</button>';
  }
  function viewHome() {
    var steps = [
      ['预约下单', '选档位、时间与上车点，支付信息匹配费'], ['平台匹配', '匹配认证陪驾员，查看资质与评价'], ['行前确认', '核验证件、车辆与保险，设置紧急联系人'],
      ['副驾陪伴', '陪驾员只动口不动手，全程留痕'], ['行后复盘', '生成复盘报告与下一次练习建议'], ['复购推荐', '按进阶路径推荐下一档路线与套餐']
    ];
    var guards = [
      [I.shield, '资质核验', '实名认证、驾龄 5 年以上、无重大事故记录'], [I.lock, '担保支付', '服务费由持牌支付机构担保，服务完成后结算'],
      [I.heart, '意外险与责任险', '平台订单配置，承保范围以保单为准'], [I.sos, '一键求助', '行程分享、紧急联系人、客服值守'],
      [I.doc, '标准流程与复盘', '行前、行中、行后全流程可追溯'], [I.headset, '投诉与先行赔付', '24 小时内响应，平台先行介入处理']
    ];
    return tabbarHead(
      '<div class="brand"><span class="mark">启</span><div><div class="bn">启路</div><div class="bs">新手上路陪伴平台</div></div></div>' +
      '<span class="city-chip"><span class="dot"></span>重庆 · 主城都市区</span>'
    ) +
    '<div class="hero anim-rise">' + homeHeroArt() +
      '<div class="hero-top"><span class="kicker">新手驾驶陪跑</span><span class="badge">首站 · 重庆</span></div>' +
      '<div class="hero-body">' +
        '<h1>拿证之后，<br>有人陪你<em>开上路</em>。</h1>' +
        '<p class="lead"><b>你自己握方向盘</b>，认证陪驾员坐在副驾驶，只动口、不动手。三档真实路线，把“不敢开”练成“能独立开”。</p>' +
        '<div class="hero-cta"><button class="btn primary" data-act="nav" data-to="routes">选一条路线' + I.arrow + '</button><button class="btn btn-glass" data-act="scroll" data-to="#how">怎么陪</button></div>' +
        '<div class="hero-scene"><span>坡道起步</span><span>立交变道</span><span>隧道进出</span><span>雨天夜间</span></div>' +
      '</div>' +
    '</div>' +
    '<div class="trust anim-rise d1">' +
      '<div class="t">' + I.shield + '<span>认证陪驾员</span></div>' +
      '<div class="t">' + I.lock + '<span>担保支付</span></div>' +
      '<div class="t">' + I.heart + '<span>意外险+责任险</span></div>' +
      '<div class="t">' + I.sos + '<span>一键求助</span></div>' +
    '</div>' +
    '<section class="sec">' +
      '<div class="sec-head"><div><div class="kicker">ROUTES &amp; PRICING</div><h3>三档路线，按难度进阶</h3></div><button class="more" data-act="nav" data-to="routes">全部路线' + I.chev + '</button></div>' +
      TIER_ORDER.map(tierCardHome).join('') +
      '<p class="tiny muted" style="padding:2px 4px 0">每单 2 小时 · 服务费与信息匹配费分项列示 · 进阶 / 高阶需满足前置条件</p>' +
    '</section>' +
    '<section class="sec">' +
      '<div class="sec-head"><div><div class="kicker">WHY QILU</div><h3>不是代驾，也不是驾校</h3></div></div>' +
      '<div class="compare">' +
        '<div class="cmp"><span class="cmp-k">代驾</span><p class="cmp-t">代驾替你开。方便，但解决不了<b>“自己敢开”</b>。</p></div>' +
        '<div class="cmp"><span class="cmp-k">驾校</span><p class="cmp-t">驾校为考试而练。拿证之后，真实路况还得重新适应。</p></div>' +
        '<div class="cmp hl"><span class="cmp-k">启路</span><p class="cmp-t"><b>你自己握方向盘</b>，认证陪驾员坐副驾，只做语言讲解、路线引导、风险提醒与行后复盘。</p></div>' +
      '</div>' +
    '</section>' +
    '<section class="sec" id="how">' +
      '<div class="sec-head"><div><div class="kicker">HOW IT WORKS</div><h3>六步完成一次陪跑</h3></div></div>' +
      '<div class="steps-grid">' + steps.map(function (s, i) { return '<div class="stp"><div class="n">STEP 0' + (i + 1) + '</div><div class="t">' + s[0] + '</div><div class="d">' + s[1] + '</div></div>'; }).join('') + '</div>' +
    '</section>' +
    '<section class="sec">' +
      '<div class="sec-head"><div><div class="kicker">SAFETY FIRST</div><h3>每一单都带的六项保障</h3></div></div>' +
      '<div class="guard-grid">' + guards.map(function (g) { return '<div class="guard"><div class="gi">' + g[0] + '</div><b>' + g[1] + '</b><span>' + g[2] + '</span></div>'; }).join('') + '</div>' +
    '</section>' +
    '<div class="foot-note"><b>启路 · 拿证之后，有人陪你开上路</b>本页面为商业计划书配套交互预览，支付、匹配、陪驾员与报告均为演示数据，不构成服务承诺。</div>';
  }

  /* ======================= routes tab ======================= */
  function viewRoutes() {
    var path = TIER_ORDER.map(function (id) {
      var t = TIERS[id];
      return '<div class="rp-node" style="--tc:' + t.tc + ';--tc-bg:' + t.tcBg + '"><span class="rp-dot"></span><b>' + t.name + '</b><small>' + t.flag + '</small></div>';
    }).join('<span class="rp-line"></span>');
    return tabbarHead('<div class="grow"><div class="ttl">路线与定价</div><div class="sub">重庆主城 · 每单 2 小时 · 明码标价</div></div><span class="iconbtn spacer"></span>') +
    '<div class="pad" style="padding-top:6px"><div class="path-card"><div class="pc-k">进阶路径</div><div class="rp-row">' + path + '</div></div></div>' +
    '<div class="pad" style="margin-top:14px">' + TIER_ORDER.map(function (id, i) {
      var t = TIERS[id], p = priceOf(id);
      return '<div class="info-card anim-rise d' + (i + 1) + '" style="margin:0 0 12px;--tc:' + t.tc + ';--tc-bg:' + t.tcBg + ';border-top:4px solid ' + t.tc + '">' +
        '<div class="row" style="margin-bottom:10px"><span class="pill" style="background:' + t.tcBg + ';color:' + t.tc + '">' + t.name + ' · ' + t.en + '</span><span class="pill gray" style="margin-left:auto">' + t.flag + '</span></div>' +
        '<h4 style="font-size:18px;margin-bottom:4px;display:block">' + t.tagline + '</h4>' +
        '<p class="small muted" style="line-height:1.65">' + t.scene + '</p>' +
        '<div class="divider"></div>' +
        '<ul class="checklist">' + t.goal.map(function (g) { return '<li>' + I.check + '<span>' + g + '</span></li>'; }).join('') + '</ul>' +
        '<div class="row" style="margin-top:12px;padding:10px 12px;border-radius:12px;background:var(--paper);align-items:flex-start"><span style="color:var(--muted);margin-top:1px">' + I.info + '</span><span class="small" style="color:var(--ink2);line-height:1.6"><b>前置条件：</b>' + t.require + '</span></div>' +
        '<div class="row" style="margin-top:13px;align-items:flex-end"><div class="grow"><div class="tc-price"><i>¥</i><b style="font-size:24px;font-weight:800">' + fmt(p.total) + '</b><small style="font-size:11.5px;color:var(--muted);margin-left:4px">用户实付</small></div><div class="tiny muted" style="margin-top:4px">服务费 ¥' + fmt(p.service) + ' + 信息匹配费 ¥' + fmt(p.fee) + ' · 约 ¥' + t.perHour + '/时</div></div>' +
        '<button class="btn sm green" data-act="book" data-tier="' + id + '">立即预约</button></div>' +
        '<button class="more" style="margin-top:10px;font-size:12.5px;color:var(--muted);display:inline-flex;align-items:center;gap:3px;padding:2px 0" data-act="nav" data-to="route/' + id + '">查看路线详情与费用明细' + '<span style="display:inline-block;width:14px;height:14px">' + I.chev + '</span></button>' +
      '</div>';
    }).join('') + '</div>' +
    '<div class="foot-note"><b>价格口径</b>三档价格为首年基准情景，每单 2 小时；超时按对应档位小时费率补收，信息费按单收取。演示页面不产生真实交易。</div>';
  }

  /* ======================= route detail ======================= */
  function viewRoute(tierId) {
    var t = TIERS[tierId];
    if (!t) return viewRoutes();
    var p = priceOf(tierId);
    return subbar(t.name + ' · 路线详情', 'routes') +
    '<div class="rd-hero anim-rise" style="--tc:' + t.tc + '">' +
      '<span class="rd-tier">' + t.name + ' · ' + t.en + '</span>' +
      '<h2>' + t.tagline + '</h2>' +
      '<div class="rd-meta"><span>' + I.clock + '每单 2 小时</span><span>约 ¥' + t.perHour + ' / 小时</span><span>用户实付 ' + money(p.total) + '</span></div>' +
      '<div class="rd-scene">' + I.pin + '<span>典型场景：' + t.scene + '</span></div>' +
    '</div>' +
    '<div class="info-card" style="--tc:' + t.tc + ';--tc-bg:' + t.tcBg + '">' +
      '<h4><span class="hic">' + I.award + '</span>你会练到什么</h4>' +
      '<ul class="checklist">' + t.goal.map(function (g) { return '<li>' + I.check + '<span>' + g + '</span></li>'; }).join('') + '</ul>' +
      '<div class="divider"></div>' +
      '<div class="row" style="align-items:flex-start;gap:9px"><span class="ic sm muted" style="margin-top:2px">' + I.info + '</span><div class="small" style="color:var(--ink2);line-height:1.65"><b>前置条件：</b>' + t.require + (tierId === 'high' ? '。预览版可直接预约体验。' : '') + '</div></div>' +
      '<div class="co-quote" style="margin-top:12px"><b>陪驾员视角</b>' + t.tip + '</div>' +
    '</div>' +
    '<div class="info-card">' +
      '<h4><span class="hic" style="background:var(--paper);color:var(--green-700)">' + I.flag + '</span>路线示例 · 重庆主城</h4>' +
      '<ul class="route-list">' + t.routes.map(function (r, i) { return '<li><span class="rn">R' + (i + 1) + '</span><span class="grow">' + r + '</span></li>'; }).join('') + '</ul>' +
      '<p class="tiny muted" style="margin-top:10px;line-height:1.65">示例路线仅用于说明训练场景，实际路线以陪驾员行前评估与排班为准。</p>' +
    '</div>' +
    '<div class="info-card">' +
      '<h4><span class="hic" style="background:var(--amber-100);color:var(--amber-600)">' + I.doc + '</span>费用明细</h4>' +
      '<div class="receipt">' +
        '<div class="rline"><span>2 小时服务费</span><span>' + money(p.service) + '</span></div>' +
        '<div class="rline"><span>用户信息匹配费</span><span>' + money(p.fee) + '</span></div>' +
        '<div class="rtotal"><span>用户实付</span><b>' + money(p.total) + '</b></div>' +
        '<div class="rline sub" style="margin-top:8px"><span>陪驾员到手（服务费 − 成单信息费 ' + money(p.peerFee) + '）</span><span>' + money(p.peerNet) + '</span></div>' +
        '<div class="rline sub"><span>平台信息服务费收入（双向信息费）</span><span>' + money(p.platform) + '</span></div>' +
      '</div>' +
      '<div class="double-fee">' +
        '<div class="df you"><small>你付 · 信息匹配费</small><b>' + money(p.fee) + '</b></div>' +
        '<div class="df plat"><small>平台 · 信息服务费</small><b>' + money(p.platform) + '</b></div>' +
        '<div class="df peer"><small>陪驾员付 · 成单信息费</small><b>' + money(p.peerFee) + '</b></div>' +
      '</div>' +
      '<p class="tiny muted" style="margin-top:10px;line-height:1.7">平台不收课时差价，只收双向信息服务费：你为匹配与保障付费，陪驾员为成交付费。服务费由持牌支付机构担保，服务完成后结算。</p>' +
    '</div>' +
    '<div class="info-card">' +
      '<h4><span class="hic" style="background:var(--green-50);color:var(--green-600)">' + I.shield + '</span>服务保障</h4>' +
      '<ul class="safety-grid">' +
        '<li>' + I.check + '<span>担保支付：服务完成后结算，未匹配成功全额退还信息费</span></li>' +
        '<li>' + I.check + '<span>意外险与责任险：平台订单配置，承保范围以保险公司书面确认为准</span></li>' +
        '<li>' + I.check + '<span>行程分享、紧急联系人与一键求助，全程客服值守</span></li>' +
        '<li>' + I.check + '<span>投诉 24 小时内响应，先行赔付以保险条款和平台规则为限</span></li>' +
      '</ul>' +
    '</div>' +
    '<div class="acc"><button data-act="acc" aria-expanded="false"><span>改期与取消规则</span>' + I.chev + '</button><div class="acc-body">服务开始前 24 小时以上：可免费改期或取消，信息匹配费全额退还。<br>服务开始前 24 小时内取消：信息费不退，服务费全额退还。<br>因陪驾员原因取消：信息费全退，并补偿 20 元体验券。</div></div>' +
    '<div class="demo-ribbon">' + I.info + '演示页面 · 支付与匹配均为模拟，不会真实扣款</div>' +
    '<div class="sticky-bar"><div class="sb-price"><div class="sp1"><span>用户实付</span><b>' + money(p.total) + '</b></div><div class="sp2">2 小时 · 含信息匹配费 ' + money(p.fee) + '</div></div><button class="btn primary" data-act="book" data-tier="' + tierId + '">立即预约' + I.arrow + '</button></div>';
  }
  /* ======================= booking ======================= */
  function newDraft(tierId) {
    return { tier: tierId, dateISO: dateOptions()[0].iso, slot: '14:00', pickup: 0, vehicle: 'school', pref: 'any', note: '' };
  }
  function viewBooking(tierId) {
    var t = TIERS[tierId];
    if (!t) return viewRoutes();
    if (!draft || draft.tier !== tierId) draft = newDraft(tierId);
    var p = priceOf(tierId), opts = dateOptions(), ok = false;
    opts.forEach(function (o) { if (o.iso === draft.dateISO) ok = true; });
    if (!ok) draft.dateISO = opts[0].iso;
    var dates = opts.map(function (o) {
      return '<button class="date-chip' + (o.iso === draft.dateISO ? ' on' : '') + '" data-act="pick-date" data-v="' + o.iso + '"><small>' + o.wd + '</small><b>' + o.md + '</b></button>';
    }).join('');
    var slots = SLOTS.map(function (s) {
      return '<button class="slot' + (s === draft.slot ? ' on' : '') + '" data-act="pick-slot" data-v="' + s + '">' + s + '</button>';
    }).join('');
    var picks = PICKUPS.map(function (pk, i) {
      return '<button class="pick' + (i === draft.pickup ? ' on' : '') + '" data-act="pick-pickup" data-v="' + i + '">' + I.pin + '<span class="grow"><b>' + pk.name + '</b><small>' + pk.area + '</small></span></button>';
    }).join('');
    return subbar('预约 · ' + t.name, 'route/' + tierId, '第 1 步 / 共 2 步 · 选择时间与地点') +
    '<div class="bk-route anim-rise" style="--tc:' + t.tc + ';--tc-bg:' + t.tcBg + '">' +
      '<div class="bk-ic">' + I.route + '</div><div class="grow"><b>' + t.name + ' · 2 小时</b><span>' + t.scene + '</span></div>' +
      '<div class="bk-price"><b>' + money(p.total) + '</b><span>用户实付</span></div>' +
    '</div>' +
    (tierId === 'high' ? '<div class="sos-banner" style="background:var(--indigo-100);border-color:rgba(79,99,210,.16)"><div class="sbi" style="color:var(--indigo)">' + I.info + '</div><div class="grow"><b style="color:#2B3A8F">高阶档需完成进阶档或通过安全评估</b><small style="color:#5A68B8">预览版可直接预约体验，正式服务以行前评估为准。</small></div></div>' : '') +
    '<div class="bk-block anim-rise"><div class="bk-h"><b>出行日期</b><span>未来 7 天可约</span></div><div class="date-row">' + dates + '</div></div>' +
    '<div class="bk-block anim-rise"><div class="bk-h"><b>开始时间</b><span>每单 2 小时</span></div><div class="slot-grid">' + slots + '</div></div>' +
    '<div class="bk-block anim-rise"><div class="bk-h"><b>上车点</b><span>重庆主城 · 示例地点</span></div><div class="pick-grid">' + picks + '</div></div>' +
    '<div class="bk-block anim-rise"><div class="bk-h"><b>车辆安排</b><span>决定保险与发票主体</span></div>' +
      '<button class="opt' + (draft.vehicle === 'school' ? ' on' : '') + '" data-act="pick-vehicle" data-v="school"><span class="rad"></span><span class="grow"><b>合作驾校车辆</b><small>车辆、保险与发票由合作驾校提供，第一阶段优先</small></span><span class="opt-tag pill green">推荐</span></button>' +
      '<button class="opt dis" data-act="vehicle-locked" aria-disabled="true"><span class="rad"></span><span class="grow"><b>我的车（私家车）</b><small>需律师、主管部门、保险公司书面确认后开放</small></span><span class="opt-tag pill gray">待开放</span></button>' +
    '</div>' +
    '<div class="bk-block anim-rise"><div class="bk-h"><b>陪驾员偏好</b><span>同性别可选</span></div>' +
      '<div class="seg"><button class="' + (draft.pref === 'any' ? 'on' : '') + '" data-act="pick-pref" data-v="any">' + I.users + '不限</button><button class="' + (draft.pref === 'f' ? 'on' : '') + '" data-act="pick-pref" data-v="f">' + I.user + '女性陪驾员</button></div>' +
      '<p class="tiny muted" style="margin-top:9px;line-height:1.65">平台将根据路线档位、排班与你的偏好匹配认证陪驾员；预览版展示示例陪驾员。</p>' +
    '</div>' +
    '<div class="bk-block anim-rise"><div class="bk-h"><b>想重点练什么</b><span>选填 · 最多 80 字</span></div><textarea class="note-input" id="bk-note" maxlength="80" placeholder="例如：坡道起步没底、不敢在商圈变道，或者一被鸣笛就慌…">' + esc(draft.note) + '</textarea></div>' +
    '<div class="acc"><button data-act="acc" aria-expanded="false"><span>取消与改期规则</span>' + I.chev + '</button><div class="acc-body">服务开始前 24 小时以上：免费改期或取消，信息费全额退还。<br>服务开始前 24 小时内取消：信息费不退，服务费全额退还。<br>未匹配成功：信息费全额退还。</div></div>' +
    '<div class="demo-ribbon">' + I.info + '下一步为模拟支付，不会真实扣款</div>' +
    '<div class="sticky-bar"><div class="sb-price"><div class="sp1"><span>用户实付</span><b id="bk-total">' + money(p.total) + '</b></div><div class="sp2" id="bk-split">服务费 ' + money(p.service) + ' + 信息匹配费 ' + money(p.fee) + '</div></div><button class="btn primary" data-act="open-pay">确认预约' + I.arrow + '</button></div>';
  }

  var paying = false;
  function openPaySheet() {
    if (!draft) return;
    var t = TIERS[draft.tier], p = priceOf(draft.tier), d = dateByISO(draft.dateISO), pk = PICKUPS[draft.pickup];
    var html =
      '<div class="sheet-backdrop" data-act="sheet-close"></div>' +
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="确认预约并支付">' +
        '<div class="grip"></div>' +
        '<div class="sh-head"><div><div class="sh-kicker">担保支付 · 演示模式</div><h3>确认预约</h3></div><button class="sh-close" data-act="sheet-close" aria-label="关闭">' + I.close + '</button></div>' +
        '<div class="mini-sum"><div class="ms-ic">' + I.route + '</div><div class="grow"><b>' + t.name + ' · 2 小时陪跑</b><small>' + d.full + ' ' + draft.slot + ' · ' + pk.name + '</small></div></div>' +
        '<div class="receipt">' +
          '<div class="rline"><span>2 小时服务费（担保支付）</span><span>' + money(p.service) + '</span></div>' +
          '<div class="rline"><span>用户信息匹配费</span><span>' + money(p.fee) + '</span></div>' +
          '<p class="rnote" style="margin-top:4px">服务费由持牌支付机构担保，服务完成后结算给陪驾员；信息匹配费在服务开始前 24 小时以上取消可全额退。</p>' +
        '</div>' +
        '<div class="pay-total"><span>本次实付</span><b>' + money(p.total) + '</b></div>' +
        '<div class="sh-actions"><button class="btn primary block" id="pay-btn" data-act="pay-confirm">确认支付 ' + money(p.total) + ' <small>演示，不会真实扣款</small></button></div>' +
        '<div class="pay-safe">' + I.lock + '模拟支付环境 · 不收集任何支付信息</div>' +
      '</div>';
    openSheet(html);
  }
  function confirmPay() {
    if (paying || !draft) return;
    paying = true;
    var btn = $('#pay-btn');
    if (btn) { btn.setAttribute('disabled', 'disabled'); btn.innerHTML = '支付处理中…'; }
    later(function () {
      paying = false;
      var o = createOrder();
      closeSheet();
      draft = null;
      if (location.hash === '#/matching/' + o.id) render(); else location.hash = '#/matching/' + o.id;
    }, 1000);
  }
  function createOrder() {
    var d = draft, p = priceOf(d.tier);
    var comp = COMPANIONS[d.tier][d.pref === 'f' ? 'f' : 'any'];
    var o = {
      id: 'QL' + String(Date.now()).slice(-8) + pad(Math.floor(Math.random() * 90) + 10),
      tier: d.tier, dateISO: d.dateISO, dateFull: dateByISO(d.dateISO).full, slot: d.slot,
      pickup: { name: PICKUPS[d.pickup].name, area: PICKUPS[d.pickup].area },
      vehicle: 'school', pref: d.pref, note: (d.note || '').trim(), companion: comp, price: p,
      status: 'matching', createdAt: Date.now(), startedAt: 0, completedAt: 0,
      prep: [true, true, false, false], review: null
    };
    state.orders.unshift(o); save(); return o;
  }

  /* ======================= matching ======================= */
  function viewMatching(orderId) {
    var o = orderById(orderId);
    if (!o) return viewOrders();
    return '<header class="appbar"><span class="iconbtn spacer"></span><div class="ttl" style="text-align:center">正在匹配陪驾员</div><span class="iconbtn spacer"></span></header>' +
    '<div class="match-wrap">' +
      '<div class="radar pop"><span class="r-ring"></span><span class="r-ring"></span><span class="r-ring"></span><span class="r-sweep"></span><div class="r-core">' + I.route + '</div></div>' +
      '<h2>正在为你匹配陪驾员…</h2>' +
      '<p class="m-sub">' + TIERS[o.tier].name + ' · ' + o.dateFull + ' ' + o.slot + '<br>' + o.pickup.name + ' 上车</p>' +
      '<div class="match-steps">' +
        '<div class="mstep done" data-mstep="0"><span class="md">' + I.check + '</span>已核验路线与时间</div>' +
        '<div class="mstep" data-mstep="1"><span class="md">' + I.check + '</span>正在筛选认证陪驾员</div>' +
        '<div class="mstep" data-mstep="2"><span class="md">' + I.check + '</span>正在确认陪驾员排班</div>' +
      '</div>' +
      '<p class="tiny muted" style="margin-top:20px">演示匹配约需 3 秒，请稍候</p>' +
    '</div>';
  }
  function runMatching(orderId) {
    var o = orderById(orderId);
    if (!o) return;
    if (o.status !== 'matching') { location.replace('#/order/' + o.id); return; }
    var setStep = function (n) {
      $$('.mstep').forEach(function (el) {
        var i = parseInt(el.getAttribute('data-mstep'), 10);
        el.classList.toggle('done', i < n);
        el.classList.toggle('run', i === n);
      });
    };
    later(function () { setStep(1); }, 300);
    later(function () { setStep(2); }, 1000);
    later(function () { setStep(3); }, 1750);
    later(function () {
      var cur = orderById(orderId);
      if (cur && cur.status === 'matching') { cur.status = 'matched'; save(); }
      if (location.hash === '#/matching/' + orderId) location.replace('#/order/' + orderId);
    }, 2400);
  }

  /* ======================= order (matched) ======================= */
  function companionCard(co) {
    var isF = co.g === 'f';
    return '<div class="companion anim-rise d1">' +
      '<div class="co-head"><div class="avatar' + (isF ? ' f' : '') + '">' + co.name.charAt(0) + '</div>' +
        '<div class="grow"><div class="co-name"><b>' + co.name + '</b><span style="color:var(--green-600);display:inline-flex" title="已认证">' + I.shield + '</span><span class="pill green">认证陪驾员</span></div>' +
        '<div class="co-role">合作驾校认证 · 驾龄 ' + co.years + ' 年 · 无重大事故记录</div></div></div>' +
      '<div class="co-stats"><div><b>' + co.orders + '</b><small>累计服务（单）</small></div><div><b>' + co.rate + '</b><small>好评率</small></div><div><b>' + co.years + ' 年</b><small>驾龄</small></div></div>' +
      '<div class="co-tags">' + co.tags.map(function (x) { return '<span>擅长 · ' + x + '</span>'; }).join('') + '</div>' +
      '<div class="co-quote"><b>陪驾员寄语</b>“' + co.quote + '”</div>' +
    '</div>';
  }
  function stepper(nowIdx) {
    return '<div class="stepper">' + STEP_NAMES.map(function (n, i) {
      var cls = i < nowIdx ? 'done' : (i === nowIdx ? 'now' : '');
      var inner = i < nowIdx ? I.check : ('<span>' + (i + 1) + '</span>');
      return '<div class="step ' + cls + '"><span class="sd">' + inner + '</span><span class="sl">' + n + '</span></div>';
    }).join('') + '</div>';
  }
  function viewMatched(o) {
    var t = TIERS[o.tier], co = o.companion, prepN = o.prep.filter(Boolean).length;
    var prepItems = [
      ['驾驶证与身份已核验', '平台已核验你的驾驶证与实名信息', true],
      ['车辆与保险状态已确认', '合作驾校车辆 · 保险在有效期内', true],
      ['路线与接驳时间已确认', '点击确认：已了解本次路线与上车时间', false],
      ['紧急联系人已设置', '点击确认：已设置紧急联系人并开启行程分享', false]
    ];
    return subbar('订单详情', 'orders', '订单号 ' + o.id) +
    '<div class="status-hero anim-rise">' +
      '<div class="sh-row"><div class="sh-ic pop">' + I.check + '</div><div class="grow"><h2>预约成功，已匹配陪驾员</h2><div class="sh-sub">' + o.dateFull + ' ' + o.slot + ' · ' + o.pickup.name + ' 上车</div></div></div>' +
      '<div class="sh-id"><span>订单号 <b>' + o.id + '</b></span><span>演示订单 · 未真实扣款</span></div>' +
    '</div>' +
    stepper(2) +
    companionCard(co) +
    '<div class="info-card" style="margin-left:16px;margin-right:16px;box-shadow:none;margin-top:12px" data-card="prep">' +
      '<h4><span class="hic">' + I.doc + '</span>行前确认<span class="pill amber" id="prep-count" style="margin-left:auto;font-weight:700">' + prepN + ' / 4 已完成</span></h4>' +
      '<div class="prep">' + prepItems.map(function (it, i) {
        var done = it[2] ? true : !!o.prep[i];
        return '<button class="prep-item' + (done ? ' done' : '') + (it[2] ? ' fixed' : '') + '" data-act="prep" data-id="' + o.id + '" data-i="' + i + '" aria-pressed="' + done + '"><span class="pc">' + I.check + '</span><span class="grow"><b>' + it[0] + '</b><small>' + it[1] + '</small></span></button>';
      }).join('') + '</div>' +
    '</div>' +
    '<div class="info-card" style="margin-left:16px;margin-right:16px;box-shadow:none">' +
      '<h4><span class="hic" style="background:var(--paper);color:var(--green-700)">' + I.order + '</span>预约信息</h4>' +
      '<div class="kv">' +
        '<div class="kvr"><span>路线档位</span><b>' + t.name + ' · 2 小时</b></div>' +
        '<div class="kvr"><span>出行时间</span><b>' + o.dateFull + ' ' + o.slot + '</b></div>' +
        '<div class="kvr"><span>上车点</span><b>' + o.pickup.name + '（' + o.pickup.area + '）</b></div>' +
        '<div class="kvr"><span>车辆安排</span><b>合作驾校车辆（含保险）</b></div>' +
        '<div class="kvr"><span>陪驾员偏好</span><b>' + (o.pref === 'f' ? '女性陪驾员' : '不限') + '</b></div>' +
        (o.note ? '<div class="kvr"><span>重点想练</span><b>' + esc(o.note) + '</b></div>' : '') +
        '<div class="kvr"><span>费用</span><b>实付 ' + money(o.price.total) + '（服务费 ' + money(o.price.service) + ' + 信息费 ' + money(o.price.fee) + '）</b></div>' +
      '</div>' +
    '</div>' +
    '<div class="info-card" style="margin-left:16px;margin-right:16px;box-shadow:none">' +
      '<h4><span class="hic" style="background:var(--green-50);color:var(--green-600)">' + I.shield + '</span>安全与保障</h4>' +
      '<ul class="safety-grid">' +
        '<li>' + I.check + '<span><b>陪驾员只动口不动手</b>：不触碰方向盘与踏板，你始终是驾驶人</span></li>' +
        '<li>' + I.check + '<span>订单含意外险与责任险，承保范围以保单为准</span></li>' +
        '<li>' + I.check + '<span>服务费担保支付，服务完成后结算；行程全程留痕</span></li>' +
        '<li>' + I.check + '<span>站外私下交易不享受平台保险、担保与先行赔付</span></li>' +
      '</ul>' +
      '<div class="quick-row"><button class="quick-btn" data-act="contact">' + I.phone + '联系陪驾员</button><button class="quick-btn" data-act="share" data-id="' + o.id + '">' + I.share + '分享行程</button><button class="quick-btn sos" data-act="sos">' + I.sos + '一键求助</button></div>' +
    '</div>' +
    '<div class="acc"><button data-act="acc" aria-expanded="false"><span>改期与取消规则</span>' + I.chev + '</button><div class="acc-body">服务开始前 24 小时以上：可免费改期或取消，信息匹配费全额退还。<br>服务开始前 24 小时内取消：信息费不退，服务费全额退还。<br>因陪驾员原因取消：信息费全退，并补偿 20 元体验券。<br>客服 7×24 小时值守，投诉 24 小时内响应。</div></div>' +
    '<div class="demo-ribbon">' + I.info + '演示订单 · 点击下方按钮模拟“开始陪跑”</div>' +
    '<div class="sticky-bar"><button class="btn dark block" data-act="start-service" data-id="' + o.id + '">模拟开始陪跑服务' + I.arrow + '</button></div>';
  }

  /* ======================= service (live) ======================= */
  function fmtDur(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));
    return pad(Math.floor(s / 3600)) + ':' + pad(Math.floor((s % 3600) / 60)) + ':' + pad(s % 60);
  }
  function viewService(o) {
    var t = TIERS[o.tier], co = o.companion;
    var elapsed = fmtDur(Date.now() - (o.startedAt || Date.now()));
    return subbar('行程进行中', 'orders', '订单号 ' + o.id) +
    '<div class="live-hero anim-rise">' +
      '<div class="live-top"><span class="live-dot">副驾陪伴中</span><span class="pill" style="background:rgba(255,255,255,.12);color:#fff">' + t.name + ' · 2 小时</span></div>' +
      '<div class="lh-timer num" id="live-timer">' + elapsed + '</div>' +
      '<div class="lh-sub"><b>' + co.name + '</b> 坐在副驾驶，只动口不动手；你始终握着方向盘。</div>' +
      '<div class="route-track">' +
        '<div class="rt past">' + o.pickup.name + '<br>已出发</div>' +
        '<div class="rt run">路线陪跑中<br>' + t.scene.split(' · ').slice(0, 2).join(' · ') + '</div>' +
        '<div class="rt">返回上车点<br>行后复盘</div>' +
      '</div>' +
    '</div>' +
    '<div class="live-tiles anim-rise d1">' +
      '<div class="live-tile">' + I.shield + '<b>安全带已系好</b><small>行前核验通过</small></div>' +
      '<div class="live-tile">' + I.users + '<b>行程已分享</b><small>2 位紧急联系人</small></div>' +
      '<div class="live-tile">' + I.eye + '<b>全程留痕</b><small>路线与打卡记录中</small></div>' +
    '</div>' +
    '<div class="mini-co anim-rise d1"><div class="avatar' + (co.g === 'f' ? ' f' : '') + '">' + co.name.charAt(0) + '</div><div class="grow"><b>' + co.name + ' · 陪驾员</b><small>合作驾校认证 · 驾龄 ' + co.years + ' 年 · 正在副驾驶位</small></div><button class="btn xs ghost" data-act="contact">' + I.phone + '联系</button></div>' +
    '<div class="sos-banner anim-rise d2"><div class="sbi">' + I.sos + '</div><div class="grow"><b>遇到紧急情况？先确保安全</b><small>开双闪、安全靠边停车；一键求助将同步行程给紧急联系人与客服</small></div><button class="btn xs danger" data-act="sos" style="flex:0 0 auto">一键求助</button></div>' +
    '<div class="info-card" style="--tc:' + t.tc + ';--tc-bg:' + t.tcBg + '">' +
      '<h4><span class="hic">' + I.award + '</span>陪驾员会做什么</h4>' +
      '<ul class="checklist"><li>' + I.check + '<span>语言讲解与路线引导：提前告诉你下一个动作</span></li><li>' + I.check + '<span>风险提醒与即时反馈：盯车距、盲区与路口</span></li><li>' + I.check + '<span>行后复盘：24 小时内生成能力评估与练习建议</span></li></ul>' +
      '<div class="co-quote" style="background:var(--red-50);border-color:rgba(221,79,60,.14);color:#6B332B"><b style="color:var(--red)">不会做什么</b>不触碰方向盘，不踩油门和刹车，不代替你驾驶，也不作“包过”“包会”类承诺。</div>' +
    '</div>' +
    '<div class="demo-ribbon">' + I.info + '演示中 · 点击下方按钮可直接结束行程并查看复盘报告</div>' +
    '<div class="sticky-bar"><button class="btn dark block" data-act="end-service" data-id="' + o.id + '">结束本次陪跑（模拟）</button></div>';
  }
  /* ======================= report ======================= */
  var RATE_LABELS = ['', '很不满意', '不太满意', '一般', '满意', '非常满意'];
  function ensureReviewDraft(o) {
    if (!reviewDraft || reviewDraft.orderId !== o.id) reviewDraft = { orderId: o.id, rating: 0, tags: [], text: '' };
    return reviewDraft;
  }
  function ringHTML(score) {
    var c = 2 * Math.PI * 38;
    var off = c * (1 - score / 100);
    return '<div class="ring"><svg viewBox="0 0 92 92" aria-hidden="true"><circle class="ring-bg" cx="46" cy="46" r="38"/><circle class="ring-fg" cx="46" cy="46" r="38" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + c.toFixed(1) + '" data-off="' + off.toFixed(1) + '"/></svg><div class="ring-num"><b>' + score + '</b><small>综合表现</small></div></div>';
  }
  function viewReport(o) {
    var t = TIERS[o.tier], r = t.report, co = o.companion, isDone = o.status === 'done', rd = ensureReviewDraft(o), reviewBlock;
    if (o.review) {
      var rv = o.review;
      reviewBlock = '<div class="rated-stars">' + [1, 2, 3, 4, 5].map(function (i) { return '<span style="color:' + (i <= rv.rating ? '#FFB025' : '#E2DBCB') + ';display:inline-flex">' + I.star + '</span>'; }).join('') + '<span class="small" style="margin-left:8px;color:var(--amber-600);font-weight:700;align-self:center">' + RATE_LABELS[rv.rating] + '</span></div>' +
        (rv.tags.length ? '<div class="tag-picks" style="margin-bottom:10px">' + rv.tags.map(function (x) { return '<span class="pill green" style="height:26px">' + x + '</span>'; }).join('') + '</div>' : '') +
        (rv.text ? '<div class="review-text">' + esc(rv.text) + '</div>' : '') +
        '<div class="review-thanks" style="margin-top:12px"><div class="rt-ic">' + I.check + '</div><div class="grow"><b>感谢你的评价</b><small>评价已计入陪驾员信用档案，将影响优先派单（演示）。</small></div></div>';
    } else {
      reviewBlock = '<div class="review-stars" id="rate-stars">' + [1, 2, 3, 4, 5].map(function (i) { return '<button class="' + (rd.rating >= i ? 'on' : '') + '" data-act="rate-star" data-v="' + i + '" aria-label="' + i + ' 星">' + I.star + '</button>'; }).join('') + '<span class="rlabel" id="rate-label">' + (rd.rating ? RATE_LABELS[rd.rating] : '点亮星星打分') + '</span></div>' +
        '<div class="tag-picks">' + REVIEW_TAGS.map(function (x) { return '<button class="' + (rd.tags.indexOf(x) >= 0 ? 'on' : '') + '" data-act="rate-tag" data-v="' + x + '">' + x + '</button>'; }).join('') + '</div>' +
        '<textarea class="note-input" id="review-text" maxlength="120" placeholder="写几句本次陪跑的感受（选填）">' + esc(rd.text) + '</textarea>' +
        '<button class="btn primary block" style="margin-top:12px" data-act="submit-review">提交评价</button>' +
        '<p class="tiny muted" style="margin-top:9px;line-height:1.65">评价会计入陪驾员信用档案；如需投诉或申请先行赔付，请联系平台客服（演示）。</p>';
    }
    var next = r.next ? TIERS[r.next] : null;
    return subbar(isDone ? '复盘报告' : '行后复盘报告', 'orders', '订单号 ' + o.id) +
    '<div class="rp-hero anim-rise">' +
      '<div class="rp-top"><div class="grow"><div class="rp-kicker">POST-DRIVE REVIEW</div><h2>' + t.name + ' · 行后复盘</h2><div class="rp-meta">' + o.dateFull + ' ' + o.slot + ' · ' + o.pickup.name + '<br>陪驾员 ' + co.name + ' · 实驾 2 小时</div></div>' + ringHTML(r.score) + '</div>' +
      '<div class="rp-verdict">' + I.spark + r.verdict + '</div>' +
    '</div>' +
    '<div class="info-card">' +
      '<h4><span class="hic" style="background:var(--green-50);color:var(--green-600)">' + I.award + '</span>本次能力评估</h4>' +
      '<div class="bars">' + r.scores.map(function (s) {
        return '<div class="bar-row' + (s[1] < 82 ? ' low' : '') + '"><div class="br-top"><span>' + s[0] + '</span><b>' + s[1] + '<i>' + s[2] + '</i></b></div><div class="bar-track"><div class="bar-fill" data-w="' + s[1] + '"></div></div></div>';
      }).join('') + '</div>' +
    '</div>' +
    '<div class="info-card">' +
      '<h4><span class="hic" style="background:var(--green-50);color:var(--green-600)">' + I.check + '</span>本次亮点</h4>' +
      '<ul class="checklist">' + r.highlights.map(function (x) { return '<li>' + I.check + '<span>' + x + '</span></li>'; }).join('') + '</ul>' +
      '<div class="divider"></div>' +
      '<h4 style="margin-bottom:10px"><span class="hic" style="background:var(--amber-100);color:var(--amber-600)">' + I.flag + '</span>下次可以更好</h4>' +
      '<ul class="checklist amber">' + r.improve.map(function (x) { return '<li>' + I.arrow + '<span>' + x + '</span></li>'; }).join('') + '</ul>' +
    '</div>' +
    '<div class="quote-card"><span class="qc-mark">”</span><b>陪驾员寄语 · ' + co.name + '</b><p>“' + r.quote + '”</p><span class="qc-by">— 启路认证陪驾员 · 仅代表本次陪跑观察</span></div>' +
    '<div class="next-card">' +
      '<div class="nc-top">' + I.spark + '下一步练习建议</div>' +
      (next ? '<h4>下一站：' + next.name + ' · ' + next.flag + '</h4><p>' + r.nextNote + '</p><div class="nc-btns"><button class="btn primary" data-act="book" data-tier="' + next.id + '">预约下一档</button><button class="btn ghost" data-act="book" data-tier="' + o.tier + '">再练一次本档</button></div>'
            : '<h4>独立驾驶，继续保持</h4><p>' + r.nextNote + '</p><div class="nc-btns"><button class="btn primary" data-act="pkg">查看路线套餐</button><button class="btn ghost" data-act="book" data-tier="' + o.tier + '">再练一次本档</button></div>') +
    '</div>' +
    '<div class="info-card">' +
      '<h4><span class="hic" style="background:var(--amber-100);color:var(--amber-600)">' + I.star + '</span>' + (o.review ? '我的评价' : '评价本次陪跑') + '<span class="pill ' + (o.review ? 'green' : 'amber') + '" style="margin-left:auto">' + (o.review ? '已评价' : '待评价') + '</span></h4>' +
      reviewBlock +
    '</div>' +
    '<div class="acc"><button data-act="acc" aria-expanded="false"><span>对报告或服务有异议？</span>' + I.chev + '</button><div class="acc-body">投诉 24 小时内响应、48 小时内给出处理方案；涉及事故或人身安全，立即启动保险理赔与应急预案。客服热线：400-000-0000（演示号码）。</div></div>' +
    '<div class="demo-ribbon">' + I.info + '复盘报告为演示数据，由系统按所选路线模拟生成</div>' +
    (isDone ? '<div class="sticky-bar"><button class="btn ghost" style="flex:1" data-act="tab" data-to="home">返回首页</button><button class="btn primary" style="flex:1" data-act="book" data-tier="' + o.tier + '">再约一单</button></div>' : '');
  }
  function animateReport() {
    requestAnimationFrame(function () {
      var fg = $('.ring-fg'); if (fg) fg.style.strokeDashoffset = fg.getAttribute('data-off');
      $$('.bar-fill').forEach(function (el) { el.style.width = el.getAttribute('data-w') + '%'; });
    });
  }

  /* ======================= orders tab ======================= */
  function fmtTime(ts) {
    var d = new Date(ts);
    return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function emptyArt() {
    return '<svg class="em-art" viewBox="0 0 160 160" fill="none" aria-hidden="true">' +
      '<circle cx="80" cy="80" r="70" fill="#EFE9DC"/><circle cx="80" cy="80" r="54" fill="#F6F2E9"/>' +
      '<path d="M46 118 C 70 104, 62 84, 86 76 S 112 58, 112 40" stroke="#1B7A66" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10"/>' +
      '<circle cx="46" cy="118" r="7" fill="#0F3D35" stroke="#FFB25B" stroke-width="3"/><path d="M112 40V22" stroke="#0F3D35" stroke-width="3.5" stroke-linecap="round"/><path d="M112 23h20l-5 7 5 7h-20z" fill="#FF8A3D"/>' +
      '<circle cx="126" cy="112" r="5" fill="#FFB25B" opacity=".7"/><circle cx="34" cy="62" r="3.5" fill="#22A283" opacity=".55"/></svg>';
  }
  function orderCard(o) {
    var t = TIERS[o.tier], st = STATUS[o.status];
    var label = { matching: '查看匹配', matched: '查看订单', service: '进入行程', report: '查看复盘', done: '查看报告' }[o.status];
    var target = o.status === 'matching' ? 'matching/' + o.id : 'order/' + o.id;
    return '<button class="ord-card anim-rise" style="--tc:' + t.tc + ';--tc-bg:' + t.tcBg + '" data-act="nav" data-to="' + target + '">' +
      '<div class="oc-top"><span class="otier">' + t.name + ' · 2 小时</span><span class="pill ' + st.cls + '">' + st.label + '</span><span class="otime">' + fmtTime(o.createdAt) + '</span></div>' +
      '<h4>' + t.tagline + '</h4>' +
      '<div class="oc-lines"><div>' + I.clock + (o.dateFull + ' ' + o.slot) + '</div><div>' + I.pin + o.pickup.name + '（' + o.pickup.area + '）</div><div>' + I.user + '陪驾员 ' + o.companion.name + ' · 实付 ' + money(o.price.total) + '</div></div>' +
      '<div class="oc-foot"><span class="op">订单号 ' + o.id + '</span><span class="oa">' + label + I.chev + '</span></div>' +
    '</button>';
  }
  function viewOrders() {
    var list = state.orders;
    var head = tabbarHead('<div class="grow"><div class="ttl">我的订单</div><div class="sub">预约与复盘记录 · 仅保存在本机浏览器</div></div>' + (list.length ? '<span class="city-chip"><span class="dot"></span>' + list.length + ' 笔</span>' : '<span class="iconbtn spacer"></span>'));
    if (!list.length) {
      return head + '<div class="empty">' + emptyArt() + '<h4>还没有预约记录</h4><p>选一条适合你的路线，模拟一次从预约到复盘的完整陪跑体验。</p><button class="btn primary" data-act="tab" data-to="routes">去选一条路线' + I.arrow + '</button></div>';
    }
    return head + '<div class="pad" style="padding-top:6px">' + list.map(orderCard).join('') +
      '<div class="acc" style="margin:4px 0 0"><button data-act="acc" aria-expanded="false"><span>订单状态说明</span>' + I.chev + '</button><div class="acc-body">匹配中 → 待出行 → 行程中 → 待评价 → 已完成。<br>若中途退出，再次打开订单可继续当前进度；已开始的行程会重新计时。<br>演示订单仅保存在本机浏览器，清空数据后不可恢复。</div></div>' +
      '<p class="tiny muted" style="text-align:center;padding:18px 10px 0;line-height:1.7">所有订单均为演示数据，不产生真实扣款与服务关系</p></div>';
  }

  /* ======================= me tab ======================= */
  function viewMe() {
    var orders = state.orders;
    var doneN = orders.filter(function (o) { return o.status === 'done'; }).length;
    var pendingN = orders.filter(function (o) { return o.status === 'report'; }).length;
    var tiersDone = {};
    orders.forEach(function (o) { if (o.status === 'done' || o.status === 'report' || o.status === 'service') tiersDone[o.tier] = 1; });
    var unlocked = Object.keys(tiersDone).length;
    return tabbarHead('<div class="grow"><div class="ttl">我的</div><div class="sub">个人中心 · 演示用户</div></div><span class="iconbtn spacer"></span>') +
    '<div class="me-card anim-rise">' +
      '<span class="me-badge">预览用户</span>' +
      '<div class="me-row"><div class="avatar">' + state.me.name.charAt(0) + '</div><div class="grow"><h3>' + esc(state.me.name) + '</h3><p>' + esc(state.me.since) + ' · 重庆主城 · 想独立通勤</p></div></div>' +
      '<div class="me-nums"><div><b>' + doneN + '</b><small>完成陪跑（单）</small></div><div><b>' + unlocked + ' / 3</b><small>已体验路线</small></div><div><b>' + pendingN + '</b><small>待评价</small></div></div>' +
    '</div>' +
    '<div class="info-card" style="margin-left:16px;margin-right:16px">' +
      '<h4><span class="hic" style="background:var(--green-50);color:var(--green-600)">' + I.shield + '</span>身份与资质</h4>' +
      '<div class="cert-list">' +
        '<div class="cert"><span class="ci">' + I.user + '</span><div class="grow"><b>实名认证</b><small>演示用户 · 信息仅保存在本机</small></div><span class="pill green">已认证</span></div>' +
        '<div class="cert"><span class="ci">' + I.doc + '</span><div class="grow"><b>驾驶证核验</b><small>' + esc(state.me.since) + ' · C1 · 演示状态</small></div><span class="pill green">已核验</span></div>' +
        '<div class="cert"><span class="ci">' + I.car + '</span><div class="grow"><b>车辆与保险</b><small>合作驾校车辆 · 含意外险与责任险</small></div><span class="pill green">已确认</span></div>' +
      '</div>' +
    '</div>' +
    '<div class="info-card" style="margin-left:16px;margin-right:16px">' +
      '<h4><span class="hic" style="background:var(--amber-100);color:var(--amber-600)">' + I.gift + '</span>路线套餐<span class="pill amber" style="margin-left:auto">更划算</span></h4>' +
      '<p class="small muted" style="line-height:1.65">服务费享折扣，信息匹配费按单收取；套餐不削弱退款与投诉机制。</p>' +
      '<div class="pkg-grid">' +
        '<div class="pkg"><div class="pk-n">3 次套餐</div><b>9.5 折</b><small>适合先试试</small></div>' +
        '<div class="pkg hot"><span class="pk-flag">常见选择</span><div class="pk-n">5 次套餐</div><b>9 折</b><small>通勤练熟</small></div>' +
        '<div class="pkg"><div class="pk-n">10 次套餐</div><b>8.5 折</b><small>全场景进阶</small></div>' +
      '</div>' +
      '<button class="btn soft block" style="margin-top:13px;height:42px;border-radius:13px;font-size:13.5px" data-act="pkg">查看套餐详情</button>' +
    '</div>' +
    '<div class="about-card" style="padding-bottom:4px">' +
      '<b style="font-size:14px;margin-bottom:2px">保障与规则</b>' +
      '<button class="link-row" data-act="rule" data-v="fee"><span class="li">' + I.doc + '</span>收费与退款说明<span class="chev">' + I.chev + '</span></button>' +
      '<button class="link-row" data-act="rule" data-v="cancel"><span class="li">' + I.clock + '</span>取消与改期规则<span class="chev">' + I.chev + '</span></button>' +
      '<button class="link-row" data-act="rule" data-v="safety"><span class="li">' + I.shield + '</span>安全、保险与理赔<span class="chev">' + I.chev + '</span></button>' +
      '<button class="link-row" data-act="rule" data-v="privacy"><span class="li">' + I.lock + '</span>隐私与行程留痕<span class="chev">' + I.chev + '</span></button>' +
    '</div>' +
    '<div class="about-card">' +
      '<b>关于这个预览</b>' +
      '<p>本页面是《启路——新手上路陪伴平台商业计划书》的配套交互预览，演示用户端“选路线 → 预约 → 匹配 → 行前确认 → 副驾陪伴 → 行后复盘 → 评价”主流程。所有支付、匹配、陪驾员信息与复盘数据均为模拟，不构成服务承诺，也不收集真实个人信息。</p>' +
      '<button class="btn danger sm" style="margin-top:13px" data-act="clear-data">' + I.close + '清空演示数据</button>' +
    '</div>' +
    '<div class="foot-note"><b>启路 · 拿证之后，有人陪你开上路</b>首站重庆 · 主城都市区 · 交互预览 v1.0</div>';
  }
  /* ======================= sheets ======================= */
  function openSheet(html) { var ov = $('#overlay'); ov.innerHTML = html; ov.classList.add('open'); }
  function closeSheet() { var ov = $('#overlay'); if (!ov) return; ov.classList.remove('open'); ov.innerHTML = ''; }
  function sheetHead(kicker, title) {
    return '<div class="sh-head"><div><div class="sh-kicker">' + kicker + '</div><h3>' + title + '</h3></div><button class="sh-close" data-act="sheet-close" aria-label="关闭">' + I.close + '</button></div>';
  }
  function shareTextOf(o) {
    var t = TIERS[o.tier];
    return '【启路·演示行程】我预约了' + t.name + '陪跑：' + o.dateFull + ' ' + o.slot + '，' + o.pickup.name + '上车，陪驾员' + o.companion.name + '。你握方向盘，陪驾员只动口不动手。';
  }
  function openShareSheet(o) {
    if (!o) { toast('还没有可分享的行程'); return; }
    var t = TIERS[o.tier], co = o.companion;
    var stText = o.status === 'service' ? '行程进行中' : (o.status === 'matched' ? '待出行 · 已匹配陪驾员' : '已完成');
    openSheet(
      '<div class="sheet-backdrop" data-act="sheet-close"></div>' +
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="分享行程"><div class="grip"></div>' +
      sheetHead('行程分享 · 演示', '让关心你的人安心') +
      '<div class="share-card"><div class="sc-k">启路 · 行程分享</div><h4>' + t.name + ' · ' + o.dateFull + ' ' + o.slot + '</h4><p>上车点：' + o.pickup.name + '（' + o.pickup.area + '）<br>陪驾员：' + co.name + ' · ' + co.years + ' 年驾龄 · 已认证<br>行程状态：' + stText + '</p></div>' +
      '<div class="share-link">' + I.lock + '<span class="grow">qilu.example/trip/' + o.id + '<br>（演示链接，不可访问）</span></div>' +
      '<div class="sh-actions"><button class="btn primary block" data-act="copy-share" data-id="' + o.id + '">复制分享文案</button><button class="btn ghost block" data-act="sheet-close">关闭</button></div>' +
      '<p class="tiny muted" style="margin-top:11px;line-height:1.65">正式版中，紧急联系人可通过链接查看实时行程位置与状态；分享链接会随行程结束自动失效。</p></div>'
    );
  }
  function openSosSheet() {
    openSheet(
      '<div class="sheet-backdrop" data-act="sheet-close"></div>' +
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="紧急求助"><div class="grip"></div>' +
      sheetHead('紧急求助 · 演示', '先确保安全，再求助') +
      '<div class="sh-body">' +
        '<div class="sos-item"><span class="si">' + I.car + '</span><div class="grow"><b>第 1 步 · 安全靠边</b><small>开双闪，平稳减速靠边停车；车辆无法移动时，人员撤离到护栏外。</small></div></div>' +
        '<div class="sos-item"><span class="si">' + I.phone + '</span><div class="grow"><b>第 2 步 · 拨打紧急电话</b><small>有人受伤请拨打 120，交通事故报警 110 / 122。</small></div></div>' +
        '<div class="sos-item"><span class="si">' + I.headset + '</span><div class="grow"><b>第 3 步 · 联系平台客服</b><small>7×24 小时客服值守：400-000-0000（演示号码）。平台将同步行程，启动保险报案与应急预案。</small></div></div>' +
      '</div>' +
      '<div class="sh-actions"><button class="btn block" style="background:var(--red);color:#fff" data-act="call-demo">拨打 110（演示）</button><button class="btn ghost block" data-act="sheet-close">关闭</button></div>' +
      '<p class="tiny muted" style="margin-top:11px;line-height:1.65">演示环境不会真实拨号、定位或通知他人。</p></div>'
    );
  }
  function openPkgSheet() {
    var a = TIERS.advanced;
    var rows = [[3, 0.95], [5, 0.90], [10, 0.85]].map(function (x) {
      var total = round2(a.price * x[1] * x[0]), save = round2(a.price * x[0] - total);
      return '<div class="receipt" style="margin-bottom:9px"><div class="rtotal" style="margin:0;padding:0;border:0"><span>' + x[0] + ' 次套餐 · ' + (x[1] * 10) + ' 折</span><b style="font-size:19px">' + money(total) + '</b></div><div class="rline sub" style="padding-bottom:0"><span>以进阶档服务费 ¥' + a.price + ' / 次 测算，较单次省 ' + money(save) + '</span></div></div>';
    }).join('');
    openSheet(
      '<div class="sheet-backdrop" data-act="sheet-close"></div>' +
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="路线套餐"><div class="grip"></div>' +
      sheetHead('路线套餐 · 演示', '练得越多，单次越省') +
      '<div class="sh-body"><p style="margin-bottom:10px">套餐只折扣<b>服务费</b>，信息匹配费按单另收；未使用次数可按规则退款，不削弱退款与投诉机制。</p>' +
      rows +
      '<p class="tiny muted" style="line-height:1.7">以上为进阶档测算示例；基础档、高阶档按各自服务费同折扣计算。预览版仅作展示，暂不支持购买。</p></div>' +
      '<div class="sh-actions"><button class="btn soft block" data-act="sheet-close">知道了</button></div></div>'
    );
  }
  var RULES = {
    fee: { t: '收费与退款说明', b: '<p><b>服务费</b>按所选档位收取（基础 198 元 / 进阶 258 元 / 高阶 338 元，每单 2 小时），超时按对应档位小时费率补收；服务费由持牌支付机构担保，服务完成后结算给陪驾员。</p><p><b>信息匹配费</b>按单收取（19.9 / 29.9 / 39.9 元），不随超时重复收取。未匹配成功，或服务开始前 24 小时以上取消，信息匹配费全额退还。</p><p><b>陪驾员成单信息费</b>与用户信息费同额，服务完成并结算时由陪驾员支付；未成单不收费。</p><p><b>套餐</b>3 / 5 / 10 次服务费约 9.5 / 9 / 8.5 折，信息费按单收取，提供电子凭证与发票。</p>' },
    cancel: { t: '取消与改期规则', b: '<p><b>服务开始前 24 小时以上：</b>可免费改期或取消，信息匹配费全额退还。</p><p><b>服务开始前 24 小时内：</b>取消后信息匹配费不退，服务费全额退还。</p><p><b>因陪驾员原因取消：</b>用户信息费全退，并补偿 20 元体验券。</p><p><b>未匹配成功：</b>信息匹配费全额退还，不收取任何费用。</p>' },
    safety: { t: '安全、保险与理赔', b: '<p><b>准入：</b>陪驾员实名认证，驾龄 5 年以上，无重大交通事故、酒驾、危险驾驶记录；经背景核查、面试、岗前训练与考核后持证上岗。</p><p><b>行前：</b>核验用户驾驶证、车辆与保险状态，确认路线、时间与接驳地点，推送安全须知。</p><p><b>行中：</b>陪驾员不触碰方向盘和踏板，全程系安全带，只做语言提醒；行程分享、客服值守，遇紧急情况按应急预案处置。</p><p><b>行后：</b>24 小时内生成复盘报告，回访与评价，投诉 24 小时内响应。</p><p><b>保险：</b>平台订单配置意外险与责任险，承保范围以保险公司书面确认为准。</p>' },
    privacy: { t: '隐私与行程留痕', b: '<p>平台只收集服务必需的信息：实名与驾驶证核验、预约时间地点、行程与评价记录。</p><p>行程数据加密存储并做权限管理；录音录像须同车人同意；不向无关第三方提供个人信息。</p><p>本演示页面不向任何服务器上传数据，你填写的内容与演示订单仅保存在本机浏览器，可在“我的”中一键清空。</p>' }
  };
  function openRuleSheet(k) {
    var r = RULES[k]; if (!r) return;
    openSheet(
      '<div class="sheet-backdrop" data-act="sheet-close"></div>' +
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="' + r.t + '"><div class="grip"></div>' +
      sheetHead('规则说明 · 演示', r.t) +
      '<div class="sh-body">' + r.b + '</div>' +
      '<div class="sh-actions"><button class="btn ghost block" data-act="sheet-close">关闭</button></div></div>'
    );
  }
  function openEndSheet(o) {
    openSheet(
      '<div class="sheet-backdrop" data-act="sheet-close"></div>' +
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="结束本次陪跑"><div class="grip"></div>' +
      sheetHead('行程中 · 演示', '结束本次陪跑？') +
      '<div class="sh-body"><p>点击确认后，将模拟结束本次 2 小时陪跑，并立即生成<b>行后复盘报告</b>，你可以查看能力评估并完成评价。</p><p class="muted">真实服务中，行程结束由你与陪驾员共同确认。</p></div>' +
      '<div class="sh-actions"><button class="btn primary block" data-act="end-confirm" data-id="' + o.id + '">结束并查看复盘报告</button><button class="btn ghost block" data-act="sheet-close">继续陪跑</button></div></div>'
    );
  }
  function openClearSheet() {
    openSheet(
      '<div class="sheet-backdrop" data-act="sheet-close"></div>' +
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="清空演示数据"><div class="grip"></div>' +
      sheetHead('演示数据', '清空演示数据？') +
      '<div class="sh-body"><p>将删除本机浏览器中保存的演示订单、评价与进度，回到初始状态。此操作不可恢复。</p></div>' +
      '<div class="sh-actions"><button class="btn block" style="background:var(--red);color:#fff" data-act="clear-confirm">确认清空</button><button class="btn ghost block" data-act="sheet-close">取消</button></div></div>'
    );
  }
  function copyText(text) {
    var done = function () { toast('分享文案已复制（演示）'); };
    var fallback = function () {
      try {
        var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); done();
      } catch (err) { toast('当前环境不支持自动复制，请手动长按选择'); }
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, fallback); return; }
    } catch (e) { /* fall through */ }
    fallback();
  }

  /* ======================= router & render ======================= */
  var pendingScroll = null;
  function parseRoute() {
    var h = location.hash.replace(/^#\/?/, '');
    var parts = h.split('/').map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
    return { name: parts[0] || 'home', p1: parts[1] || '' };
  }
  function currentOrderId() { var r = parseRoute(); return r.name === 'order' ? r.p1 : ''; }
  function go(path) {
    var h = '#/' + path;
    if (location.hash === h) render(); else location.hash = h;
  }
  function startTicker(o) {
    var el = $('#live-timer'); if (!el) return;
    var tick = function () { el.textContent = fmtDur(Date.now() - (o.startedAt || Date.now())); };
    tick(); ticker = setInterval(tick, 1000);
  }
  function render() {
    clearTimers(); closeSheet(); paying = false;
    var r = parseRoute(), view = $('#view'), html = '', tab = 'home', showTab = false, after = null;
    if (r.name === 'route') { html = viewRoute(r.p1); tab = 'routes'; }
    else if (r.name === 'booking') { html = viewBooking(r.p1); tab = 'routes'; }
    else if (r.name === 'matching') { html = viewMatching(r.p1); tab = 'orders'; after = function () { runMatching(r.p1); }; }
    else if (r.name === 'order') {
      var o = orderById(r.p1); tab = 'orders';
      if (!o) { html = viewOrders(); showTab = true; }
      else if (o.status === 'matching') { location.replace('#/matching/' + o.id); return; }
      else if (o.status === 'service') { html = viewService(o); after = function () { startTicker(o); }; }
      else if (o.status === 'report' || o.status === 'done') { if (o.status === 'report') ensureReviewDraft(o); html = viewReport(o); after = animateReport; }
      else { html = viewMatched(o); }
    }
    else if (r.name === 'routes') { html = viewRoutes(); tab = 'routes'; showTab = true; }
    else if (r.name === 'orders') { html = viewOrders(); tab = 'orders'; showTab = true; }
    else if (r.name === 'me') { html = viewMe(); tab = 'me'; showTab = true; }
    else { html = viewHome(); tab = 'home'; showTab = true; }
    view.innerHTML = html;
    view.scrollTop = pendingScroll == null ? 0 : pendingScroll; pendingScroll = null;
    renderTabbar(tab, showTab);
    if (after) after();
  }

  /* ======================= booking selection patching ======================= */
  function patchBooking() {
    if (!draft) return;
    $$('.date-chip').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === draft.dateISO); });
    $$('.slot').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === draft.slot); });
    $$('.pick').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === '' + draft.pickup); });
    $$('.seg button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === draft.pref); });
  }

  /* ======================= events ======================= */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act');
    var o, id, i, rd, ta, tag;
    switch (act) {
      case 'nav': case 'tab': go(el.getAttribute('data-to')); break;
      case 'back': go(el.getAttribute('data-fallback') || 'home'); break;
      case 'scroll': {
        var target = $(el.getAttribute('data-to'));
        if (target && target.scrollIntoView) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        break;
      }
      case 'book': {
        var tier = el.getAttribute('data-tier');
        if (!TIERS[tier]) break;
        draft = newDraft(tier); reviewDraft = null; go('booking/' + tier); break;
      }
      case 'pick-date': if (draft) { draft.dateISO = el.getAttribute('data-v'); patchBooking(); } break;
      case 'pick-slot': if (draft) { draft.slot = el.getAttribute('data-v'); patchBooking(); } break;
      case 'pick-pickup': if (draft) { draft.pickup = parseInt(el.getAttribute('data-v'), 10) || 0; patchBooking(); } break;
      case 'pick-pref': if (draft) { draft.pref = el.getAttribute('data-v'); patchBooking(); } break;
      case 'pick-vehicle': if (draft) { draft.vehicle = 'school'; } break;
      case 'vehicle-locked': toast('私家车模式需经律师、主管部门、保险公司书面确认后开放'); break;
      case 'open-pay': {
        ta = $('#bk-note'); if (draft && ta) draft.note = ta.value;
        openPaySheet(); break;
      }
      case 'pay-confirm': confirmPay(); break;
      case 'sheet-close': if (!paying) closeSheet(); break;
      case 'prep': {
        id = el.getAttribute('data-id'); o = orderById(id); i = parseInt(el.getAttribute('data-i'), 10);
        if (!o || i < 2) break;
        o.prep[i] = !o.prep[i]; save();
        el.classList.toggle('done', !!o.prep[i]); el.setAttribute('aria-pressed', o.prep[i] ? 'true' : 'false');
        var pc = $('#prep-count'); if (pc) pc.textContent = o.prep.filter(Boolean).length + ' / 4 已完成';
        break;
      }
      case 'start-service': {
        id = el.getAttribute('data-id'); o = orderById(id); if (!o) break;
        o.status = 'service'; o.startedAt = Date.now(); o.prep[2] = true; o.prep[3] = true; save();
        go('order/' + o.id); break;
      }
      case 'end-service': {
        id = el.getAttribute('data-id'); o = orderById(id); if (!o) break;
        openEndSheet(o); break;
      }
      case 'end-confirm': {
        id = el.getAttribute('data-id'); o = orderById(id); if (!o) break;
        o.status = 'report'; o.completedAt = Date.now(); save(); reviewDraft = null; closeSheet(); pendingScroll = 0;
        go('order/' + o.id); break;
      }
      case 'share': {
        id = el.getAttribute('data-id');
        o = (id && orderById(id)) || state.orders.filter(function (x) { return x.status === 'service' || x.status === 'matched'; })[0];
        openShareSheet(o); break;
      }
      case 'copy-share': {
        id = el.getAttribute('data-id'); o = orderById(id); if (o) copyText(shareTextOf(o)); break;
      }
      case 'sos': openSosSheet(); break;
      case 'call-demo': toast('演示模式：不会真实拨号'); break;
      case 'contact': toast('演示模式：已发送联系请求，陪驾员将尽快回应（模拟）'); break;
      case 'acc': {
        var acc = el.closest('.acc'); if (!acc) break;
        var open = acc.classList.toggle('open'); el.setAttribute('aria-expanded', open ? 'true' : 'false'); break;
      }
      case 'rate-star': {
        o = orderById(currentOrderId()); if (!o || o.status === 'done') break;
        rd = ensureReviewDraft(o); ta = $('#review-text'); if (ta) rd.text = ta.value;
        rd.rating = parseInt(el.getAttribute('data-v'), 10) || 0;
        $$('#rate-stars [data-act="rate-star"]').forEach(function (b) { b.classList.toggle('on', parseInt(b.getAttribute('data-v'), 10) <= rd.rating); });
        var lb = $('#rate-label'); if (lb) lb.textContent = RATE_LABELS[rd.rating];
        break;
      }
      case 'rate-tag': {
        o = orderById(currentOrderId()); if (!o || o.status === 'done') break;
        rd = ensureReviewDraft(o); ta = $('#review-text'); if (ta) rd.text = ta.value;
        tag = el.getAttribute('data-v'); var idx = rd.tags.indexOf(tag);
        if (idx >= 0) rd.tags.splice(idx, 1); else rd.tags.push(tag);
        el.classList.toggle('on', idx < 0);
        break;
      }
      case 'submit-review': {
        o = orderById(currentOrderId()); if (!o || o.status === 'done') break;
        rd = ensureReviewDraft(o); ta = $('#review-text'); if (ta) rd.text = ta.value;
        if (rd.rating < 1) { toast('请先点亮星星，给本次陪跑打个分'); break; }
        o.review = { rating: rd.rating, tags: rd.tags.slice(), text: (rd.text || '').trim(), at: Date.now() };
        o.status = 'done'; save(); reviewDraft = null;
        pendingScroll = $('#view').scrollTop; render();
        toast('评价已提交，感谢你的反馈（演示）');
        break;
      }
      case 'pkg': openPkgSheet(); break;
      case 'rule': openRuleSheet(el.getAttribute('data-v')); break;
      case 'clear-data': openClearSheet(); break;
      case 'clear-confirm': {
        state.orders = []; reviewDraft = null; draft = null; save(); closeSheet();
        pendingScroll = 0;
        if (parseRoute().name === 'home' || parseRoute().name === 'me') render(); else go('home');
        toast('演示数据已清空');
        break;
      }
      default: break;
    }
  });
  document.addEventListener('input', function (e) {
    if (!e.target) return;
    if (e.target.id === 'bk-note' && draft) draft.note = e.target.value;
    if (e.target.id === 'review-text' && reviewDraft) reviewDraft.text = e.target.value;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !paying) closeSheet();
  });

  window.addEventListener('hashchange', render);
  render();
})();
