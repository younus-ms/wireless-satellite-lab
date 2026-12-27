// المحطة 42: التسليم بين الخلايا (handover) — محاكاة حقيقية لمسار متحرك:
// إشارة كل موقع بفقد مسار + تلاشي مترابط، وقرار التسليم بحد تفاضلي وزمن.
LAB.simple({
  num: 42, id: 'handover', category: 'cellular',
  title: { ar: 'التسليم: إمتى تسيب الخلية وتنتقل؟', en: 'Handover: when to leave a cell' },
  subtitle: { ar: 'الخلوي', en: 'Cellular' },
  card: { ar: 'حد تفاضلي 2 dB وزمن 160 مللي ثانية بيقللوا التسليمات الكاذبة من غير ما يقطعوا المكالمة.', en: 'A 2 dB hysteresis and a 160 ms timer cut false handovers without dropping the call.' },
  fact: {
    ar: 'المحمول بيراقب إشارة الخلية الحالية والجيران، وبيقرر الانتقال لما جار يبقى أفضل بفارق معين (hysteresis) لمدة معينة (time-to-trigger). الحد التفاضلي بيمنع الاهتزاز بين خليتين لما الإشارتين قريبين، والزمن بيمنع القرارات المتسرعة. لكن الزمن الطويل بيعني تسليم متأخر وانقطاع، والقصير بيعني تسليمات كاذبة وتحميل على الشبكة. القيم في LTE: 1–3 dB و40–640 مللي ثانية.',
    en: 'The phone watches the serving cell and its neighbours and moves when a neighbour is better by a margin (hysteresis) for a set time (time-to-trigger). The margin stops ping-ponging when two cells are nearly equal, and the timer stops hasty decisions. A long timer means late handovers and drops, a short one means false handovers and network load. LTE uses 1–3 dB and 40–640 ms.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي الحد صفر والزمن صفر: هتشوف تسليمات كاذبة كتير.', en: '<b>Try this:</b> set margin and timer to zero and watch the false handovers pile up.' },
  model: { ar: 'مسار خطي بسرعة ثابتة، أربعة مواقع، فقد مسار أس 3، وتلاشي لوغاريتمي طبيعي σ=6 dB مترابط على 20 متر؛ النتائج حتمية لنفس الإعدادات.', en: 'A straight-line trajectory at constant speed, four sites, exponent 3 path loss and log-normal shadowing with σ = 6 dB correlated over 20 m; results are deterministic for the same settings.' },
  source: { label: 'LTE handover — A3 event, hysteresis and time-to-trigger', url: 'https://en.wikipedia.org/wiki/Handover' },
  ratio: 0.54,
  metrics: [
    { key: 'ho', label: { ar: 'عدد التسليمات', en: 'Handovers' } },
    { key: 'pp', label: { ar: 'تسليمات كاذبة', en: 'Ping-pongs' } },
    { key: 'gap', label: { ar: 'المسافة بينها', en: 'Spacing' }, unit: 'm' }
  ],
  controls: [
    { type: 'slider', key: 'v', label: { ar: 'السرعة', en: 'Speed' }, min: 5, max: 120, step: 1, value: 50, format: function (x) { return x + ' km/h'; } },
    { type: 'slider', key: 'h', label: { ar: 'الحد التفاضلي', en: 'Hysteresis' }, min: 0, max: 8, step: 0.5, value: 2, format: function (x) { return x.toFixed(1) + ' dB'; } },
    { type: 'slider', key: 'ttt', label: { ar: 'زمن التأكيد TTT', en: 'Time-to-trigger' }, min: 0, max: 640, step: 40, value: 160, format: function (x) { return x + ' ms'; } }
  ],
  render: function (v, s, m, api) {
    var seed = 987654321;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    var sites = [0, 800, 1600, 2400];
    var vms = s.v / 3.6, dt = 0.05, step = vms * dt;
    var PL0 = 20 * Math.log10(4 * Math.PI / (299792458 / 2e9));
    var sh = sites.map(function () { return 0; });
    var corr = Math.exp(-step / 20);
    var noise = Math.sqrt(1 - corr * corr) * 6;
    var x = 0, t = 0, serving = 0, hos = [], prev = -1, lastHo = -1e9, cand = null, candT = 0;
    var traces = sites.map(function () { return []; });
    while (x <= 2400) {
      var sigs = sites.map(function (sc, i) {
        var d = Math.max(Math.abs(x - sc), 1);
        sh[i] = corr * sh[i] + noise * (rnd() * 2 - 1);
        return -PL0 - 30 * Math.log10(d) + sh[i];
      });
      sites.forEach(function (_, i) { traces[i].push([x, sigs[i]]); });
      var best = 0;
      for (var i = 1; i < sites.length; i++) if (sigs[i] > sigs[best]) best = i;
      if (best !== serving && sigs[best] > sigs[serving] + s.h) {
        if (cand === best) candT += dt; else { cand = best; candT = 0; }
        if (candT >= s.ttt / 1000) {
          if (t - lastHo > 3 && prev === best) hos.push({ x: x, ping: true });
          else hos.push({ x: x, ping: false });
          prev = serving; serving = best; lastHo = t; cand = null; candT = 0;
        }
      } else { cand = null; candT = 0; }
      x += step; t += dt;
    }
    v.plot({
      x: { min: 0, max: 2400, label: { ar: 'المسافة (متر)', en: 'distance (m)' } },
      y: { min: -110, max: -55, label: { ar: 'قوة الإشارة (dBm)', en: 'signal (dBm)' } },
      series: sites.map(function (_, i) {
        return { pts: traces[i], color: ['#37d6c2', '#5bd97a', '#f7b23f', '#9a8cf8'][i], width: 1.3, label: { ar: 'موقع ' + i, en: 'site ' + i } };
      }),
      vlines: hos.map(function (h) { return { x: h.x, color: h.ping ? 'rgba(239,100,114,.8)' : 'rgba(255,255,255,.35)', dash: [2, 4] }; }),
      legend: true
    });
    var pings = hos.filter(function (h) { return h.ping; }).length;
    m.ho.set(String(hos.length), '');
    m.pp.set(String(pings), '');
    m.gap.set(hos.length ? Math.round(2400 / Math.max(hos.length, 1)) : '—', 'm');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الحد التفاضلي بيمنع الاهتزاز والزمن بيمنع التسرع، والاتنين بياكلوا من زمن الاستجابة. القيم الكبيرة = تسليم متأخر، والقيم الصغيرة = تسليمات كاذبة.',
      '<b>Takeaway:</b> Hysteresis prevents oscillation and the timer prevents haste, and both cost response time. Large values mean late handovers, small values mean false ones.'));
  }
});
