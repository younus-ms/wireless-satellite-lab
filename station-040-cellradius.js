// المحطة 40: نصف قطر الخلية من ميزانية الوصلة — MAPL ثم المسافة من نموذج
// فقد المسار: d = 10^((MAPL − PL₀)/(10n)).
LAB.simple({
  num: 40, id: 'cellradius', category: 'cellular',
  title: { ar: 'نصف قطر الخلية: المسافة اللي الميزانية تسمح بيها', en: 'Cell radius: how far the budget reaches' },
  subtitle: { ar: 'الخلوي', en: 'Cellular' },
  card: { ar: 'ميزانية 168 dB على 1.8 جيجاهرتز بأس 3.5 = خلية 5.3 كم؛ نفس الميزانية في مدينة كثيفة أقل من كيلومتر.', en: 'A 168 dB budget at 1.8 GHz with exponent 3.5 gives a 5.3 km cell; the same budget in a dense city gives under a kilometre.' },
  fact: {
    ar: 'أول حاجة بتتحسب هي أقصى فقد مسموح (MAPL) = قدرة الإرسال + المكتسبات − الحساسية − الهوامش. بعدها بنحوّل الفقد ده لمسافة بنموذج فقد المسار: d = 10^((MAPL − PL₀)/(10n)). النتيجة هي نصف قطر الخلية، ومنها عدد المواقع المطلوبة لتغطية مساحة. كل 6 dB في الميزانية بتضاعف نصف القطر في الفضاء الحر، وأقل من كده في المدينة.',
    en: 'First compute the maximum allowed path loss: transmit power plus gains minus sensitivity minus margins. Then convert that loss into distance with the path-loss model, d = 10^((MAPL − PL₀)/(10n)). The result is the cell radius and from it the number of sites needed for an area. Every 6 dB of budget doubles the radius in free space, less than that in a city.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد مكتسب الهوائي 6 dB وشوف نصف القطر بيتضاعف تقريبًا.', en: '<b>Try this:</b> add 6 dB of antenna gain and watch the radius roughly double.' },
  model: { ar: 'نموذج فقد مسار لوغاريتمي منتظم بدون تلاشي أو تضاريس؛ الهوامش (تلاشي وتغلغل مباني) مخصومة كقيمة ثابتة.', en: 'A smooth log-distance model with no fading or terrain; fade and building-penetration margins are subtracted as fixed values.' },
  source: { label: 'Maximum allowable path loss and cell radius', url: 'https://en.wikipedia.org/wiki/Link_budget' },
  ratio: 0.52,
  metrics: [
    { key: 'mapl', label: { ar: 'أقصى فقد مسموح', en: 'MAPL' }, unit: 'dB' },
    { key: 'r', label: { ar: 'نصف القطر', en: 'Radius' }, unit: 'm' },
    { key: 'area', label: { ar: 'مساحة الخلية', en: 'Cell area' }, unit: 'km²' }
  ],
  controls: [
    { type: 'slider', key: 'pt', label: { ar: 'قدرة الإرسال', en: 'Transmit power' }, min: 20, max: 60, step: 1, value: 46, format: function (x) { return x + ' dBm'; } },
    { type: 'slider', key: 'g', label: { ar: 'مكتسب الهوائي', en: 'Antenna gain' }, min: 0, max: 25, step: 1, value: 15, format: function (x) { return x + ' dBi'; } },
    { type: 'slider', key: 's', label: { ar: 'حساسية المستقبل', en: 'Receiver sensitivity' }, min: -120, max: -85, step: 1, value: -104, format: function (x) { return x + ' dBm'; } },
    { type: 'slider', key: 'n', label: { ar: 'أس الفقد n', en: 'Exponent n' }, min: 2, max: 4.5, step: 0.1, value: 3.5, format: function (x) { return x.toFixed(1); } }
  ],
  render: function (v, s, m, api) {
    var LAM = 299792458 / 1.8e9;
    var PL0 = 20 * Math.log10(4 * Math.PI / LAM);
    var mapl = s.pt + 2 * s.g - s.s - 12;    // 12 dB هوامش تلاشي وتغلغل
    var r = Math.pow(10, (mapl - PL0) / (10 * s.n));
    var pts = [];
    for (var nn = 2; nn <= 4.5; nn += 0.05) pts.push([nn, Math.pow(10, (mapl - PL0) / (10 * nn))]);
    v.plot({
      x: { min: 2, max: 4.5, label: { ar: 'أس الفقد n', en: 'path-loss exponent n' } },
      y: { min: 50, max: 20000, log: true, label: { ar: 'نصف قطر الخلية (متر)', en: 'cell radius (m)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.4 }],
      markers: [{ x: s.n, y: r, label: { ar: LAB.si(r, 'm', 2), en: LAB.si(r, 'm', 2) } }],
      hlines: [{ y: 1000, color: 'rgba(247,178,63,.55)', label: { ar: '1 كم', en: '1 km' } }]
    });
    v.text(api.t('MAPL', 'MAPL') + ' = ' + mapl.toFixed(1) + ' dB  ·  ' + api.t('عند 1.8 جيجاهرتز', 'at 1.8 GHz'), 16, 14, { size: 11, color: '#f7b23f' });
    m.mapl.set(mapl.toFixed(1), 'dB');
    m.r.set(LAB.si(r, 'm', 2), '');
    m.area.set((3 * Math.sqrt(3) / 2 * Math.pow(r / 1000, 2)).toFixed(2), 'km²');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('d = 10^((MAPL − PL₀)/(10n))') + '. نصف القطر بيتحدد بالميزانية والبيئة معًا: نفس القدرة بتدي خلية أكبر في الريف وأصغر بكتير في المدينة.',
      '<b>Takeaway:</b> ' + LAB.fx('d = 10^((MAPL − PL₀)/(10n))') + '. Radius is set by budget and environment together: the same power gives a large rural cell and a much smaller urban one.'));
  }
});
