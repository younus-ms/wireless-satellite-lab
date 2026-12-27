// ==========================================================================
// مختبر الإشارات اللاسلكية واتصالات الأقمار الصناعية — المحرّك الأساسي (core)
// مسؤول عن أربعة أشياء فقط:
//   1) تسجيل المحطات المئة (كل محطة ملف مستقل يسجّل نفسه عبر LAB.define أو LAB.simple).
//   2) اللغة: عربي/إنجليزي، والاختيار يُحفظ على الجهاز كاللغة الافتراضية.
//   3) التنقّل بين الصفحة الرئيسية والمحطات عبر الـ hash في العنوان (#/s12).
//   4) المكوّنات المشتركة: المنزلقات، بطاقات الأرقام، ولوحة الرسم canvas
//      مع ضبط دقة الشاشة (devicePixelRatio) وإعادة الرسم عند تغيير الحجم.
// ==========================================================================
(function () {
  'use strict';

  var LAB = (window.LAB = window.LAB || { stations: [] });
  // سجل المحطات: كل ملف محطة ينادي LAB.define({...}) وقت التحميل.
  // الترتيب على الشاشة يعتمد على s.num وليس على ترتيب التحميل.
  LAB.define = function (s) { LAB.stations.push(s); };

  var LS_LANG = 'wsl.lang';
  var DEFAULT_LANG = 'ar';
  // اللغة الحالية: تُقرأ من ?lang=ar|en في العنوان (مفيدة للعرض على بروجكتور)،
  // وإلا من localStorage، وإلا العربية. أي اختيار جديد يُحفظ كافتراضي على الجهاز.
  LAB.lang = (function () {
    try {
      var forced = new URLSearchParams(location.search).get('lang');
      if (forced === 'ar' || forced === 'en') return forced;
    } catch (e) {}
    try { return localStorage.getItem(LS_LANG) || DEFAULT_LANG; } catch (e) { return DEFAULT_LANG; }
  })();
  LAB.t = function (ar, en) { return LAB.lang === 'ar' ? ar : en; };
  // اختيار النص المناسب من كائن {ar, en}. كل نص في المحطات يُكتب بالشكل ده
  // حتى تبقى كل محطة ثنائية اللغة بدون تكرار منطق اللغة.
  LAB.pick = function (o) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    return o[LAB.lang] != null ? o[LAB.lang] : o.en;
  };
  // عزل اتجاه النص (bidi isolation): أي معادلة أو رقم لاتيني داخل جملة عربية
  // يُغلَّف بـ LRI/PDI حتى لا يقلب المتصفح ترتيب الكلمات حوله.
  LAB.fx = function (s) { return '\u2066' + s + '\u2069'; };
  // تنسيق الأرقام: فاصلة آلاف (1,234) وعدد منازل عشرية محدد.
  LAB.fmt = function (v, d) {
    if (v == null || isNaN(v)) return '—';
    var n = Number(v);
    var s = (d == null) ? String(Math.round(n)) : n.toFixed(d);
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };
  // تنسيق هندسي: 2.4e9 → «2.40 GHz». يُستخدم لكل تردد/مسافة/قدرة على الشاشة
  // حتى لا يقرأ الطالب أرقامًا بأس عشرية طويلة.
  var PREF = [[1e12, 'T'], [1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p']];
  LAB.si = function (v, unit, digits) {
    if (v == null || isNaN(v)) return '—';
    var a = Math.abs(v), p = PREF[PREF.length - 1];
    for (var i = 0; i < PREF.length; i++) { if (a >= PREF[i][0]) { p = PREF[i]; break; } }
    var n = v / p[0];
    var d = digits == null ? (Math.abs(n) >= 100 ? 0 : Math.abs(n) >= 10 ? 1 : 2) : digits;
    return n.toFixed(d) + ' ' + p[1] + (unit || '');
  };
  LAB.dB = function (x) { return 10 * Math.log10(x); };
  LAB.undB = function (d) { return Math.pow(10, d / 10); };

  // أيقونات SVG مضمّنة (بدون أي ملف خارجي)، تُستخدم في الترويسة والبطاقات.
  var ICON = {
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.1.9 1.8V17h5.2v-1.3c0-.7.3-1.3.9-1.8A6 6 0 0 0 12 3z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>',
    wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M2 12c2.5-6 4-6 6.5 0s4 6 6.5 0 4-6 6.5 0"/></svg>',
    sat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l6 6M8.5 9.5l6 6"/><path d="M13.5 3.5l7 7-3 3-7-7z"/><circle cx="4" cy="20" r="1.6"/></svg>'
  };
  LAB.ICON = ICON;

  // تصنيفات المحطات التسعة. كل محطة تعلن تصنيفها في تعريفها (category)،
  // والفهرس يستخدم هذه القائمة للفلترة والعرض.
  LAB.CATS = [
    { id: 'rf',        ar: 'أساسيات التردد والقدرة', en: 'Frequency & power',      color: '#37d6c2' },
    { id: 'mod',       ar: 'التضمين والإشارة',       en: 'Modulation & signals',   color: '#9a8cf8' },
    { id: 'antenna',   ar: 'الهوائيات والانتشار',    en: 'Antennas & propagation', color: '#f7b23f' },
    { id: 'capacity',  ar: 'السعة والضوضاء',         en: 'Capacity & noise',       color: '#5bd97a' },
    { id: 'cellular',  ar: 'الخلوي والواي فاي',      en: 'Cellular, Wi-Fi, PAN',   color: '#4aa8e0' },
    { id: 'radar',     ar: 'الرادار وSDR والطيف',    en: 'Radar, SDR, spectrum',   color: '#ef6472' },
    { id: 'orbit',     ar: 'المدارات والأقمار',      en: 'Orbits & satellites',    color: '#7bd1ff' },
    { id: 'satlink',   ar: 'وصلة القمر الصناعي',     en: 'Satellite links',        color: '#c9a227' },
    { id: 'gnss',      ar: 'الملاحة والمحطات الأرضية', en: 'GNSS & ground stations', color: '#b78cf8' }
  ];
  LAB.cat = function (id) {
    for (var i = 0; i < LAB.CATS.length; i++) if (LAB.CATS[i].id === id) return LAB.CATS[i];
    return { id: id || '', ar: '', en: '', color: '#93a6c0' };
  };

  var app = document.getElementById('app');
  var rafId = null;
  var cleanupFns = [];
  var stageRefs = [];

  // تنظيف كامل قبل الانتقال لمحطة أخرى: إيقاف حلقة الرسم (requestAnimationFrame)،
  // فصل ResizeObserver، وتنفيذ أي دالة تنظيف سجّلتها المحطة.
  function stopAll() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    stageRefs.forEach(function (fn) { try { fn(); } catch (e) {} });
    stageRefs = [];
    cleanupFns.forEach(function (fn) { try { fn(); } catch (e) {} });
    cleanupFns = [];
  }

  /* ---------------- controls ---------------- */
  function ctl(panel, label) {
    var d = document.createElement('div');
    d.className = 'ctl';
    d.innerHTML = '<div class="ctl-head"><span class="ctl-label">' + label + '</span><span class="ctl-val"></span></div>';
    panel.appendChild(d);
    return d;
  }

  var ui = {
    // منزلق (range input): عنوان + قيمة حالية + شريط سحب، وينادي o.oninput مع كل حركة.
    // اتجاه الشريط LTR دائمًا حتى لا ينقلب سلوك السحب في الواجهة العربية.
    slider: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var valEl = d.querySelector('.ctl-val');
      var inp = document.createElement('input');
      inp.type = 'range';
      inp.className = 'range';
      inp.min = o.min; inp.max = o.max; inp.step = o.step == null ? 1 : o.step;
      inp.value = o.value;
      d.appendChild(inp);
      var fmt = o.format || function (v) { return LAB.fmt(v, o.digits); };
      function show() { valEl.textContent = fmt(Number(inp.value)); }
      inp.addEventListener('input', function () { show(); if (o.oninput) o.oninput(Number(inp.value)); });
      show();
      return {
        input: inp,
        set: function (v) { inp.value = v; show(); },
        get value() { return Number(inp.value); }
      };
    },
    // أزرار اختيار (segmented): خيار واحد ظاهر كـ«مفعّل». تُستخدم للاختيار بين
    // نظامين أو أكثر (BPSK/QPSK، نطاق ترددي، نوع مدار).
    segmented: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var seg = document.createElement('div');
      seg.className = 'seg';
      var btns = o.options.map(function (op) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'seg-btn';
        b.textContent = LAB.pick(op.label);
        b.addEventListener('click', function () {
          btns.forEach(function (x) { x.classList.remove('on'); });
          b.classList.add('on');
          if (o.onchange) o.onchange(op.value);
        });
        seg.appendChild(b);
        return b;
      });
      d.appendChild(seg);
      if (o.value != null) {
        var i = o.options.map(function (x) { return x.value; }).indexOf(o.value);
        if (i >= 0) btns[i].classList.add('on');
      }
      return { select: function (v) { btns.forEach(function (x) { x.classList.remove('on'); }); var i = o.options.map(function (x) { return x.value; }).indexOf(v); if (i >= 0) btns[i].classList.add('on'); } };
    },
    // مفتاح تشغيل/إيقاف بسيط فوق نفس نمط الأزرار، مع نص مختلف لكل حالة.
    toggle: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var seg = document.createElement('div');
      seg.className = 'seg';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'seg-btn' + (o.value ? ' on' : '');
      var offLabel = LAB.pick(o.offLabel || { ar: 'متوقف', en: 'Off' });
      var onLabel = LAB.pick(o.onLabel || { ar: 'مفعّل', en: 'On' });
      var state = !!o.value;
      function paint() { b.textContent = state ? onLabel : offLabel; b.classList.toggle('on', state); }
      b.addEventListener('click', function () { state = !state; paint(); if (o.onchange) o.onchange(state); });
      seg.appendChild(b);
      d.appendChild(seg);
      paint();
      return { get value() { return state; }, set: function (v) { state = !!v; paint(); } };
    },
    // حقل نص قصير (بحث/إدخال).
    text: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'search';
      inp.style.width = '100%';
      inp.value = o.value || '';
      inp.maxLength = o.maxLength || 40;
      inp.addEventListener('input', function () { if (o.oninput) o.oninput(inp.value); });
      d.appendChild(inp);
      return { el: inp, get value() { return inp.value; }, set: function (v) { inp.value = v; } };
    },
    // زر تنفيذ فعل (إطلاق، خطوة، إعادة ضبط).
    button: function (panel, o) {
      var d = document.createElement('div');
      d.className = 'ctl';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.innerHTML = LAB.pick(o.label);
      b.addEventListener('click', function () { if (o.onclick) o.onclick(b); });
      d.appendChild(b);
      panel.appendChild(d);
      return { el: b, setLabel: function (html) { b.innerHTML = html; } };
    }
  };
  LAB.ui = ui;

  /* ---------------- stage ---------------- */
  // لوحة الرسم: تنشئ canvas داخل الحاوية، وتضبط أبعادها الفيزيائية على
  // devicePixelRatio حتى لا تبدو ضبابية على شاشات retina، وتراقب تغيّر العرض
  // بـ ResizeObserver ثم تنادي onDraw. الارتفاع محسوب من النسبة o.ratio.
  function makeStage(host, o) {
    o = o || {};
    var cv = document.createElement('canvas');
    cv.className = 'cv';
    host.appendChild(cv);
    var ctx = cv.getContext('2d');
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = 0, H = 0;
    var ratio = o.ratio || 0.58;
    var api = {
      ctx: ctx, canvas: cv,
      get w() { return W; }, get h() { return H; },
      fit: fit, redraw: fit
    };
    function fit() {
      var r = host.getBoundingClientRect();
      W = Math.max(300, Math.round(r.width));
      H = Math.max(170, Math.round(W * ratio));
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (o.onDraw) o.onDraw(ctx, W, H);
    }
    var ro = new ResizeObserver(function () { fit(); });
    ro.observe(host);
    stageRefs.push(function () { ro.disconnect(); });
    fit();
    return api;
  }

  // بطاقة رقم واحدة (metric): عنوان + قيمة + وحدة. تُعاد دالة set لتحديث القيمة.
  // القيمة تُغلَّف بمحرفَي LRI/PDI حتى تظهر الأرقام والوحدات بترتيب صحيح داخل RTL.
  function makeMetric(host, o) {
    var tile = document.createElement('div');
    tile.className = 'metric';
    tile.innerHTML = '<div class="m-val"><span class="m-num">—</span><span class="m-unit"></span></div><div class="m-lab"></div>';
    host.appendChild(tile);
    var numEl = tile.querySelector('.m-num');
    var unitEl = tile.querySelector('.m-unit');
    tile.querySelector('.m-lab').textContent = LAB.pick(o.label);
    if (o.unit) unitEl.textContent = LAB.pick(o.unit);
    return {
      el: tile,
      set: function (v, unit) { numEl.textContent = '\u2066' + v + '\u2069'; if (unit != null) unitEl.textContent = unit; },
      tone: function (color) { numEl.style.color = color || ''; }
    };
  }

  /* ---------------- chrome ---------------- */
  function headerHTML() {
    return '<header class="topbar"><div class="wrap topbar-in">' +
      '<a class="brand" href="#/" style="color:inherit"><span class="dot"></span>' +
      '<span><span class="bt">' + LAB.t('مختبر الإشارات اللاسلكية والأقمار الصناعية', 'Wireless Signals & Satellite Lab') + '</span>' +
      '<span class="bs">' + LAB.t('إشارات لاسلكية · أقمار صناعية · ١٠٠ محطة', 'WIRELESS · SATELLITE · 100 STATIONS') + '</span></span></a>' +
      '<span class="spacer"></span>' +
      '<div class="langswitch">' +
      '<button data-lang="ar" class="' + (LAB.lang === 'ar' ? 'on' : '') + '">عربي</button>' +
      '<button data-lang="en" class="' + (LAB.lang === 'en' ? 'on' : '') + '">EN</button>' +
      '</div></div></header>';
  }

  // حالة الفهرس: نص البحث + التصنيف المختار (فارغ = الكل). تُحفظ في الذاكرة فقط.
  var indexFilter = { q: '', cat: '' };

  function cardHTML(s) {
    var c = LAB.cat(s.category);
    return '<a class="fact-card" href="#/s' + s.num + '" data-cat="' + (s.category || '') + '">' +
      '<div class="fc-top"><span class="fc-num">' + (s.num < 10 ? '0' + s.num : s.num) + '</span>' +
      '<span class="fc-icon" style="color:' + c.color + ';background:' + c.color + '18;border-color:' + c.color + '38">' + (s.icon || ICON.wave) + '</span></div>' +
      '<h3>' + LAB.pick(s.title) + '</h3>' +
      '<p>' + LAB.pick(s.card) + '</p>' +
      '<span class="go"><span class="dot" style="background:' + c.color + '"></span>' + LAB.pick(c) + ' ' + ICON.next + '</span></a>';
  }

  // الفهرس: يُبنى مرة واحدة عند عرض الصفحة الرئيسية، والفلترة تتحكم في إظهار البطاقات
  // عبر سمة data-cat ونص البطاقة — بدون أي رسم أو تهيئة لمحطة غير مفتوحة.
  function applyFilter() {
    var q = (indexFilter.q || '').trim().toLowerCase();
    var cat = indexFilter.cat || '';
    var shown = 0;
    var cards = app.querySelectorAll('.fact-card');
    for (var i = 0; i < cards.length; i++) {
      var el = cards[i];
      var okCat = !cat || el.getAttribute('data-cat') === cat;
      var okQ = !q || el.getAttribute('data-search').indexOf(q) >= 0;
      var vis = okCat && okQ;
      el.style.display = vis ? '' : 'none';
      if (vis) shown++;
    }
    var counter = document.getElementById('idxCount');
    if (counter) counter.textContent = shown + ' / ' + LAB.stations.length;
    var empty = document.getElementById('idxEmpty');
    if (empty) empty.style.display = shown ? 'none' : '';
  }

  function homeHTML() {
    var list = LAB.stations.slice().sort(function (a, b) { return a.num - b.num; });
    var cards = list.map(function (s) {
      var html = cardHTML(s);
      var search = (LAB.pick(s.title) + ' ' + LAB.pick(s.card) + ' ' + (s.title.en || '') + ' ' + (s.card.en || '') + ' ' + (s.id || '')).toLowerCase();
      return html.replace('<a class="fact-card"', '<a data-search="' + search.replace(/"/g, '&quot;') + '" class="fact-card"');
    }).join('');

    var chips = '<button class="chip' + (indexFilter.cat ? '' : ' on') + '" data-cat="">' +
      LAB.t('الكل', 'All') + '</button>' +
      LAB.CATS.map(function (c) {
        return '<button class="chip' + (indexFilter.cat === c.id ? ' on' : '') + '" data-cat="' + c.id + '" style="--c:' + c.color + '">' +
          LAB.pick(c) + '</button>';
      }).join('');

    return '<main class="wrap">' +
      '<section class="hero">' +
      '<span class="kicker">' + LAB.t('١٠٠ محطة · محاكاة تفاعلية', '100 STATIONS · INTERACTIVE') + '</span>' +
      '<h1>' + LAB.t('من الموجة إلى القمر الصناعي… <em>بأرقام حقيقية</em>', 'From the wave to the satellite… <em>with real numbers</em>') + '</h1>' +
      '<p class="lead">' + LAB.t(
        'كل محطة بتحسب الرقم من معادلته الحقيقية بثوابته الفيزيائية وترسمه على الشاشة. حرّك التردد أو المسافة أو القدرة، وشوف الطول الموجي والفقد والتضمين والسعة ووضع القمر بيتغيّروا معاك.',
        'Each station computes its number from the real formula with its physical constants, then draws it. Move the frequency, the distance or the power, and watch wavelength, path loss, modulation, capacity and satellite geometry change with you.') + '</p>' +
      '<p class="note">' + LAB.t(
        'اللغة الافتراضية بتتحفظ على الجهاز: اضغط عربي أو EN فوق، والاختيار يفضل زي ما هو المرة الجاية. ولو عايز تفرض لغة في الرابط: أضف ?lang=ar أو ?lang=en.',
        'The default language is saved on this device: press AR or EN above and the choice stays next time. To force one in the link, add ?lang=ar or ?lang=en.') + '</p>' +
      '</section>' +
      '<section class="idxbar">' +
      '<input id="idxSearch" class="search" type="search" placeholder="' + LAB.t('ابحث في المحطات…', 'Search stations…') + '" value="' + (indexFilter.q || '').replace(/"/g, '&quot;') + '">' +
      '<div class="chips">' + chips + '</div>' +
      '<div class="idxcount" id="idxCount">' + LAB.stations.length + ' / ' + LAB.stations.length + '</div>' +
      '</section>' +
      '<section class="grid">' + cards + '</section>' +
      '<p class="idxempty" id="idxEmpty" style="display:none">' + LAB.t('مفيش محطة بالاسم ده. جرّب كلمة تانية.', 'No station matches that. Try another word.') + '</p>' +
      '<footer class="footer"><div class="cols"><span><b>' + LAB.t('مختبر الإشارات اللاسلكية واتصالات الأقمار الصناعية', 'Wireless Signals & Satellite Lab') + '</b> — ' +
      LAB.t('أداة تدريس، مش بديل عن الكتاب.', 'a teaching tool, not a textbook.') + '</span>' +
      '<span>' + LAB.t('الأرقام من المعادلات المنشورة · الرسومات توضيحية', 'numbers from published formulas · drawings are schematics') + '</span></div></footer>' +
      '</main>';
  }

  function bindIndex() {
    var input = document.getElementById('idxSearch');
    if (input) {
      input.addEventListener('input', function () { indexFilter.q = input.value; applyFilter(); });
      input.addEventListener('keydown', function (e) { if (e.key === 'Escape') { input.value = ''; indexFilter.q = ''; applyFilter(); } });
    }
    app.querySelectorAll('.chip').forEach(function (b) {
      b.addEventListener('click', function () {
        indexFilter.cat = b.getAttribute('data-cat');
        app.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        applyFilter();
      });
    });
    applyFilter();
  }

  function byNum(n) {
    for (var i = 0; i < LAB.stations.length; i++) if (LAB.stations[i].num === n) return LAB.stations[i];
    return null;
  }

  // قسم «شرح مبسط»: نص وصفي إضافي لكل محطة، مفتاحه رقم المحطة ويجي من
  // plain-notes.js. القسم مقفول افتراضيًا حتى تفضل لوحة الرسم هي مركز الشاشة،
  // وما بيغيّرش أي رقم أو رسم — نصوص فقط.
  function plainHTML(num) {
    var book = window.LAB.plain || {};
    var pl = book[num];
    if (!pl) return '';
    var ps = pl[LAB.lang] || pl.en || [];
    if (!ps.length) return '';
    var body = '';
    for (var i = 0; i < ps.length; i++) body += '<p>' + ps[i] + '</p>';
    return '<details class="plainbox"><summary><span class="pb-ic">' + ICON.spark + '</span>' +
      '<span class="pb-t">' + LAB.t('شرح مبسط', 'Plain explanation') + '</span>' +
      '<span class="pb-sub">' + LAB.t('لغير المتخصص: إيه ده، والتشبيه، ومنين جت الأرقام، وليه يهمك', 'For a non-specialist: what it is, the analogy, where the numbers come from, why it matters') + '</span>' +
      '<span class="pb-arrow">' + ICON.next + '</span></summary>' +
      '<div class="pb-body">' + body + '</div></details>';
  }

  // بناء صفحة المحطة: الترقيم، العنوان، الجملة العلمية، لوحة الرسم،
  // بطاقات الأرقام، لوحة التحكم، «الخلاصة»، سطر «إيه المبسّط»، سطر المصدر، وأزرار التنقل.
  function stationHTML(num) {
    var s = byNum(num);
    if (!s) return '';
    var total = LAB.stations.length;
    var rail = LAB.stations.slice().sort(function (a, b) { return a.num - b.num; }).map(function (x) {
      return '<a href="#/s' + x.num + '" class="' + (x.num === num ? 'on' : '') + '" title="' + LAB.pick(x.title) + '">' + x.num + '</a>';
    }).join('');

    return '<div class="wrap"><nav class="rail">' + rail + '</nav></div>' +
      '<main class="wrap station">' +
      '<div class="eyebrow"><span>' + LAB.t('المحطة', 'STATION') + ' ' + num + ' / ' + total + '</span>' +
      '<span class="pill" style="background:' + LAB.cat(s.category).color + '18;border-color:' + LAB.cat(s.category).color + '55;color:' + LAB.cat(s.category).color + '">' + LAB.pick(LAB.cat(s.category)) + '</span>' +
      (s.schematic ? '<span class="pill">' + LAB.t('رسم توضيحي', 'schematic') + '</span>' : '') +
      (s.subtitle && LAB.pick(s.subtitle) !== LAB.pick(LAB.cat(s.category)) ? '<span>' + LAB.pick(s.subtitle) + '</span>' : '') + '</div>' +
      '<h1>' + LAB.pick(s.title) + '</h1>' +
      '<p class="fact">' + LAB.pick(s.fact) + '</p>' +
      '<div class="station-grid">' +
      '<section class="card stage-card"><div class="stage"></div>' +
      '<div class="stage-note"><span>' + LAB.t('حرّك المتغيّر وشوف الشكل بيتغيّر', 'Move the control and watch the picture change') + '</span>' +
      '<span class="badge">' + LAB.t('أرقام محسوبة', 'computed numbers') + '</span></div>' +
      '<div class="metrics"></div></section>' +
      '<aside class="card controls"><h2>' + LAB.t('لوحة التحكم', 'CONTROLS') + '</h2><div class="panel"></div>' +
      '<div class="hint">' + LAB.pick(s.tryThis || { ar: '', en: '' }) + '</div></aside>' +
      '</div>' +
      '<div class="takeaway"><div class="tk">' + ICON.spark + '</div><div class="tx"></div></div>' +
      (s.model ? '<div class="modelnote"><b>' + LAB.t('إيه المبسّط هنا', 'What is simplified') + ':</b> ' + LAB.pick(s.model) + '</div>' : '') +
      plainHTML(num) +
      '<div class="station-foot">' +
      '<span>' + LAB.t('المصدر', 'Source') + ': <a href="' + s.source.url + '" target="_blank" rel="noopener">' + s.source.label + '</a></span>' +
      '<span>' + LAB.t('الرقم محسوب من المعادلة · الرسم توضيحي مبسّط', 'number computed from the formula · drawing is a simplified schematic') + '</span>' +
      '</div>' +
      '<div class="navrow">' +
      '<button class="navbtn" id="prevBtn"' + (num <= 1 ? ' disabled' : '') + '>' + ICON.back + LAB.t('المحطة السابقة', 'Previous') + '</button>' +
      '<button class="navbtn" id="allBtn">' + ICON.grid + LAB.t('كل المحطات', 'All stations') + '</button>' +
      '<button class="navbtn" id="nextBtn"' + (num >= total ? ' disabled' : '') + '>' + LAB.t('المحطة التالية', 'Next') + ICON.next + '</button>' +
      '</div></main>';
  }

  // تشغيل المحطة: تجهيز كائن api الذي تستخدمه المحطة للوصول إلى
  // لوحة الرسم والتحكم والبطاقات وحلقة الرسم، ثم نداء s.init(api).
  // أي خطأ داخل محطة لا يُسقط التطبيق كله، بل يظهر مكان اللوحة فقط.
  function initStation(num) {
    var s = byNum(num);
    var stageEl = app.querySelector('.stage');
    var panelEl = app.querySelector('.panel');
    var metricsEl = app.querySelector('.metrics');
    var takeEl = app.querySelector('.takeaway .tx');
    var api = {
      t: LAB.t, pick: LAB.pick, fmt: LAB.fmt, si: LAB.si, fx: LAB.fx, dB: LAB.dB, undB: LAB.undB,
      lang: LAB.lang, num: num, station: s, ui: ui,
      panel: panelEl,
      stage: function (o) { return makeStage(stageEl, o); },
      metric: function (o) { return makeMetric(metricsEl, o); },
      setTakeaway: function (html) { takeEl.innerHTML = html; },
      anim: function (fn) {
        if (rafId) cancelAnimationFrame(rafId);
        var last = 0;
        // حلقة الرسم: requestAnimationFrame مع فرق الزمن dt بالثواني
        // (محدود بـ 0.05 ثانية حتى لا تقفز الحركة بعد تجميد التبويب).
        function step(ts) {
          var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
          last = ts;
          try { fn(dt, ts / 1000); } catch (e) { console.error(e); cancelAnimationFrame(rafId); return; }
          rafId = requestAnimationFrame(step);
        }
        rafId = requestAnimationFrame(step);
      },
      onCleanup: function (fn) { cleanupFns.push(fn); }
    };
    try {
      s.init(api);
    } catch (err) {
      console.error('station init failed', err);
      stageEl.innerHTML = '<div style="padding:32px;color:#ef6472;font-size:14px">' +
        LAB.t('المحطة لم تُحمّل. افتح الـ console.', 'Station failed to load. Check the console.') + '</div>';
    }
  }

  // التوجيه: يقرأ العنوان (#/s3 مثلًا)، يعيد بناء الصفحة، يضبط اتجاه المستند
  // (rtl/ltr)، ويربط أزرار اللغة والتنقل. يُنادى عند كل تغيير في الـ hash.
  function render() {
    stopAll();
    var m = /^#\/s(\d+)$/.exec(location.hash || '');
    var num = m ? Number(m[1]) : 0;
    document.documentElement.lang = LAB.lang;
    document.documentElement.dir = LAB.lang === 'ar' ? 'rtl' : 'ltr';
    app.innerHTML = headerHTML() + (num ? stationHTML(num) : homeHTML());

    app.querySelectorAll('.langswitch button').forEach(function (b) {
      b.addEventListener('click', function () {
        var l = b.getAttribute('data-lang');
        if (l === LAB.lang) return;
        LAB.lang = l;
        try { localStorage.setItem(LS_LANG, l); } catch (e) {}
        render();
      });
    });

    if (num) {
      var s = byNum(num);
      document.title = (s ? LAB.pick(s.title) : '') + ' · ' + LAB.t('مختبر الإشارات اللاسلكية والأقمار الصناعية', 'Wireless & Satellite Lab');
      initStation(num);
      // توسيط شريط المحطات الأفقي على المحطة المفتوحة، عشان مع 100 محطة
      // المحطة الحالية تبان في النص مش بره الشاشة.
      var railEl = app.querySelector('.rail');
      var onEl = app.querySelector('.rail a.on');
      if (railEl && onEl) {
        try { onEl.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {}
      }
      var prev = document.getElementById('prevBtn');
      var next = document.getElementById('nextBtn');
      var all = document.getElementById('allBtn');
      if (prev) prev.addEventListener('click', function () { location.hash = '#/s' + (num - 1); });
      if (next) next.addEventListener('click', function () { location.hash = '#/s' + (num + 1); });
      if (all) all.addEventListener('click', function () { location.hash = '#/'; });
    } else {
      document.title = LAB.t('مختبر الإشارات اللاسلكية واتصالات الأقمار الصناعية', 'Wireless & Satellite Lab');
      bindIndex();
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);
  // اختصار لوحة المفاتيح: السهم يمين/شمال للتنقل بين المحطات،
  // مع تجاهل الاختصار أثناء الكتابة داخل حقل إدخال.
  window.addEventListener('keydown', function (e) {
    var m = /^#\/s(\d+)$/.exec(location.hash || '');
    if (!m) return;
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    var n = Number(m[1]);
    if (e.key === 'ArrowRight' && n < LAB.stations.length) location.hash = '#/s' + (n + 1);
    if (e.key === 'ArrowLeft' && n > 1) location.hash = '#/s' + (n - 1);
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
