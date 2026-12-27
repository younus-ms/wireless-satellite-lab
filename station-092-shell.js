// المحطة 92: هندسة الأسطول — عدد المستويات والأقمار في كل مستوى والتباعد.
LAB.simple({
  num: 92, id: 'shell', category: 'orbit',
  title: { ar: 'هندسة الأسطول: مستويات وميل وتباعد', en: 'Constellation geometry: planes, inclination, spacing' },
  subtitle: { ar: 'الأسطول', en: 'Constellation' },
  card: { ar: '24 مستوى × 22 قمرًا = 528 قمرًا على 550 كم، بتباعد 4° في المستوى.', en: 'Twenty-four planes of 22 satellites give 528 at 550 km, spaced 4° apart.' },
  fact: {
    ar: 'الأسطول بيتوصف بعدد المستويات المدارية، وعدد الأقمار في كل مستوى، والميل. التباعد بين المستويات بيحدد التغطية في خطوط العرض، والتباعد داخل المستوى بيحدد إعادة الزيارة. القيود هندسية (تغطية) وتشغيلية (تصادم ومناطق إطلاق) — وأي زيادة في العدد بتزيد التعقيد.',
    en: 'A constellation is described by its number of orbital planes, satellites per plane and inclination. Plane spacing sets latitude coverage and in-plane spacing sets revisit. The constraints are geometric for coverage and operational for collisions and launch windows, and every added satellite adds complexity.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد المستويات وشوف التباعد بينها بيقل.', en: '<b>Try this:</b> add planes and watch their spacing shrink.' },
  model: { ar: 'هندسة مثالية بتباعد منتظم؛ بدون اعتبار للتصادم أو الطلب الإقليمي.', en: 'Ideal uniform geometry with no collision or regional demand considerations.' },
  source: { label: 'Walker constellation geometry', url: 'https://en.wikipedia.org/wiki/Satellite_constellation' },
  ratio: 0.5,
  metrics: [
    { key: 'n', label: { ar: 'إجمالي الأقمار', en: 'Total satellites' } },
    { key: 'sp', label: { ar: 'تباعد داخل المستوى', en: 'In-plane spacing' }, unit: '°' },
    { key: 'pp', label: { ar: 'تباعد المستويات', en: 'Plane spacing' }, unit: '°' }
  ],
  controls: [
    { type: 'slider', key: 'planes', label: { ar: 'عدد المستويات', en: 'Planes' }, min: 4, max: 40, step: 1, value: 24, format: function (x) { return String(x); } },
    { type: 'slider', key: 'per', label: { ar: 'أقمار في المستوى', en: 'Per plane' }, min: 4, max: 40, step: 1, value: 22, format: function (x) { return String(x); } }
  ],
  render: function (v, s, m, api) {
    var total = s.planes * s.per;
    var inPlane = 360 / s.per, planeSp = 180 / s.planes;
    v.bars({
      labels: [{ ar: 'أقمار', en: 'satellites' }, { ar: 'مستويات', en: 'planes' }],
      values: [total, s.planes], max: 1200,
      colors: ['#37d6c2', '#f7b23f'],
      valueFmt: function (val) { return LAB.fmt(val); }
    });
    v.text(api.t('تباعد داخل المستوى ', 'in-plane spacing ') + inPlane.toFixed(1) + '° · ' + api.t('بين المستويات ', 'between planes ') + planeSp.toFixed(1) + '°', v.W / 2, v.H - 8, { align: 'center', size: 10.5 });
    m.n.set(LAB.fmt(total), '');
    m.sp.set(inPlane.toFixed(1), '°');
    m.pp.set(planeSp.toFixed(1), '°');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('N = planes × per plane') + '. العدد بيحدد التغطية والتكلفة معًا، والتباعد داخل المستوى هو اللي بيحدد إعادة الزيارة.',
      '<b>Takeaway:</b> ' + LAB.fx('N = planes × per plane') + '. The count sets both coverage and cost, and in-plane spacing sets revisit.'));
  }
});
