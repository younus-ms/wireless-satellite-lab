// المحطة 98: تداخل الملاحة على الاتصالات — إشارات GPS الضعيفة جدًا.
LAB.simple({
  num: 98, id: 'rnss', category: 'gnss',
  title: { ar: 'إشارة GPS ضعيفة جدًا', en: 'GPS signals are extremely weak' },
  subtitle: { ar: 'الملاحة', en: 'Navigation' },
  card: { ar: 'إشارة GPS عند السطح حوالي −130 dBm — أضعف من ضوضاء المستقبل.', en: 'A GPS signal at the ground is about −130 dBm, below the receiver noise floor.' },
  fact: {
    ar: 'الأقمار بتبعت بقدرة صغيرة (عشرات الواط) من 20 ألف كم، فالإشارة عند الأرض −130 dBm تقريبًا، أي تحت أرضية الضوضاء. المستقبل بيكسبها بكسب المعالجة (كود التضمين) — ولهذا أي مشوّش صغير قريب من الأرض بيقدر يشوّش الملاحة، ولهذا كمان النطاقات المجاورة محمية تنظيميًا.',
    en: 'Satellites transmit tens of watts from 20,000 km, so the signal at the ground is about −130 dBm, below the noise floor. The receiver digs it out with processing gain from the spreading code, which is why a small local jammer can deny navigation and why the neighbouring bands are protected by regulation.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد قدرة المشوّش وشوف الهامش بيختفي.', en: '<b>Try this:</b> raise the jammer power and watch the margin vanish.' },
  model: { ar: 'C/N0 نموذجي 45 dBHz وكسب معالجة 43 dB؛ بدون تأثير المبنى.', en: 'A typical C/N0 of 45 dBHz with 43 dB of processing gain, with no building attenuation.' },
  source: { label: 'GNSS signal levels and interference', url: 'https://en.wikipedia.org/wiki/GNSS_augmentation' },
  ratio: 0.5,
  metrics: [
    { key: 'm', label: { ar: 'الهامش', en: 'Margin' }, unit: 'dB' },
    { key: 'j', label: { ar: 'قدرة المشوّش', en: 'Jammer power' }, unit: 'dBm' }
  ],
  controls: [
    { type: 'slider', key: 'p', label: { ar: 'قدرة المشوّش', en: 'Jammer power' }, min: -140, max: -60, step: 1, value: -110, format: function (x) { return x + ' dBm'; } }
  ],
  render: function (v, s, m, api) {
    var margin = 45 - (s.p + 130) - 25;
    var pts = [];
    for (var p = -140; p <= -60; p += 1) pts.push([p, 45 - (p + 130) - 25]);
    v.plot({
      x: { min: -140, max: -60, label: { ar: 'قدرة المشوّش (dBm)', en: 'jammer power (dBm)' } },
      y: { min: -40, max: 40, label: { ar: 'الهامش (dB)', en: 'margin (dB)' } },
      series: [{ pts: pts, color: '#ef6472', width: 2.6 }],
      markers: [{ x: s.p, y: margin, label: { ar: margin.toFixed(0) + ' dB', en: margin.toFixed(0) + ' dB' } }],
      hlines: [{ y: 0, color: 'rgba(247,178,63,.8)', label: { ar: 'حد العمل', en: 'working limit' } }]
    });
    m.m.set(margin.toFixed(0), 'dB');
    m.j.set(String(s.p), 'dBm');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الملاحة بتعتمد على كسب معالجة كبير لإشارة ضعيفة جدًا، وأي تشويش قريب بيقفلها — وده سبب حماية النطاقات وتقنيات مقاومة التشويش.',
      '<b>Takeaway:</b> Navigation relies on large processing gain for a very weak signal, so local jamming closes it, which is why the bands are protected and anti-jam techniques exist.'));
  }
});
