// المحطة 95: الحطام المداري — عدد الأجسام وكثافة الاصطدام في LEO.
LAB.simple({
  num: 95, id: 'debris', category: 'orbit',
  title: { ar: 'الحطام المداري: كثافة متزايدة', en: 'Orbital debris: a thickening shell' },
  subtitle: { ar: 'تشغيل القمر', en: 'Operations' },
  card: { ar: 'أكثر من 36 ألف جسم متتبَّع وأكثر من مليون أكبر من 1 سم في LEO.', en: 'Over 36,000 tracked objects and more than a million above 1 cm in LEO.' },
  fact: {
    ar: 'كل اصطدام بيولّد شظايا، وكل شظية بتزيد احتمال الاصطدام التالي — وده تأثير كيسلر. في LEO السرعات النسبية 10–15 كم/ث، فحبة 1 سم بتحمل طاقة رصاصة. إدارة الحطام بقت جزء من تصميم أي أسطول: ارتفاع إخراج من المدار، ومناورات تجنّب، وتتبّع.',
    en: 'Every collision makes fragments and every fragment raises the chance of the next, the Kessler effect. Relative speeds in LEO are 10–15 km/s, so a 1 cm object carries the energy of a bullet. Debris management is now part of constellation design: disposal orbits, avoidance manoeuvres and tracking.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد عدد الأجسام وشوف كثافة الاصطدام بتزيد خطيًا.', en: '<b>Try this:</b> raise the object count and watch collision density rise linearly.' },
  model: { ar: 'نموذج كثافة مبسّط: احتمال = كثافة الأجسام × المساحة المكافئة × الزمن.', en: 'A simplified density model: probability equals object density times cross-section times time.' },
  source: { label: 'ESA Space Environment Report — debris population', url: 'https://en.wikipedia.org/wiki/Space_debris' },
  ratio: 0.5,
  metrics: [
    { key: 'p', label: { ar: 'احتمال اصطدام سنوي', en: 'Yearly hit chance' }, unit: '%' },
    { key: 'n', label: { ar: 'الأجسام', en: 'Objects' } }
  ],
  controls: [
    { type: 'slider', key: 'n', label: { ar: 'عدد الأجسام (ألف)', en: 'Objects (thousands)' }, min: 1, max: 100, step: 1, value: 36, format: function (x) { return LAB.fmt(x * 1000); } }
  ],
  render: function (v, s, m, api) {
    var area = 10;   // متر مربع مساحة مكافئة
    var p = s.n * 1000 * 1e-10 * area * 100;
    var pts = [];
    for (var n = 1; n <= 100; n += 1) pts.push([n, n * 1000 * 1e-10 * area * 100]);
    v.plot({
      x: { min: 0, max: 100, label: { ar: 'عدد الأجسام (ألف)', en: 'objects (thousands)' } },
      y: { min: 0, max: 0.1, label: { ar: 'احتمال سنوي (%)', en: 'yearly chance (%)' } },
      series: [{ pts: pts, color: '#ef6472', width: 2.6 }],
      markers: [{ x: s.n, y: p, label: { ar: (p < 0.01 ? p.toExponential(1) : p.toFixed(2)) + '%', en: (p < 0.01 ? p.toExponential(1) : p.toFixed(2)) + '%' } }]
    });
    m.p.set(p < 0.01 ? p.toExponential(1) : p.toFixed(2), '%');
    m.n.set(LAB.fmt(s.n * 1000), '');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الاحتمال بيتناسب مع كثافة الحطام والزمن. تقليل الحطام مش بيئة فقط: هو شرط لاستمرار أي أسطول.',
      '<b>Takeaway:</b> Probability scales with debris density and time. Reducing debris is not only environmental: it is a condition for any constellation to keep operating.'));
  }
});
