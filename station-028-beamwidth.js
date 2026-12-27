// المحطة 28: عرض الحزمة ومساحة التغطية — θ₃ ≈ 70λ/D درجة،
// وقطر البقعة على مسافة r = θ(rad)·r.
LAB.simple({
  num: 28, id: 'beamwidth', category: 'antenna',
  title: { ar: 'عرض الحزمة: الطبق بيشاور على قد إيه؟', en: 'Beamwidth: how narrow is the dish pointing?' },
  subtitle: { ar: 'الهوائيات', en: 'Antennas' },
  card: { ar: 'طبق 3 متر على 12 جيجاهرتز: حزمة 0.58°، وبقعة 360 كيلومتر على المدار الثابت.', en: 'A 3 m dish at 12 GHz: a 0.58° beam, a 360 km spot at geostationary range.' },
  fact: {
    ar: 'الحزمة الضيقة نتيجة مباشرة للمكتسب العالي: كل ما الطبق أكبر بالنسبة للطول الموجي، الحزمة أضيق والطاقة أركّز. عرض الحزمة عند 3 dB تقريبًا 70λ/D بالدرجات. على مسافة 36 ألف كيلومتر، حزمة 0.6° بتغطي بقعة قطرها 360 كم — وده أساس الأنظمة التي بتعيد استخدام نفس التردد في بقع متجاورة.',
    en: 'A narrow beam follows directly from high gain: the larger the dish relative to the wavelength, the narrower the beam and the more concentrated the power. The 3 dB beamwidth is about 70λ/D degrees. At 36,000 km a 0.6° beam covers a 360 km spot, which is how systems reuse the same frequencies across adjacent spots.'
  },
  tryThis: { ar: '<b>جرّب:</b> صغّر الطبق لـ 0.6 متر: الحزمة بتتسع 5 مرات والبقعة بتكبر لنفس النسبة.', en: '<b>Try this:</b> shrink the dish to 0.6 m: the beam widens five times and the spot grows with it.' },
  model: { ar: 'صيغة تقريبية للحزمة (70λ/D) صالحة للهوائيات المكافئة الكبيرة؛ الرسم بيوضّح الهندسة وليس مخطط إشعاع كامل.', en: 'The 70λ/D approximation holds for large aperture antennas; the drawing shows the geometry, not a full radiation pattern.' },
  source: { label: 'Parabolic antenna — 3 dB beamwidth ≈ 70λ/D', url: 'https://en.wikipedia.org/wiki/Parabolic_antenna' },
  ratio: 0.54,
  metrics: [
    { key: 'bw', label: { ar: 'عرض الحزمة', en: 'Beamwidth' }, unit: '°' },
    { key: 'spot', label: { ar: 'قطر البقعة عند GEO', en: 'Spot at GEO' }, unit: 'km' },
    { key: 'g', label: { ar: 'المكتسب', en: 'Gain' }, unit: 'dBi' }
  ],
  controls: [
    { type: 'slider', key: 'd', label: { ar: 'قطر الطبق', en: 'Dish diameter' }, min: 0.3, max: 6, step: 0.1, value: 3, format: function (x) { return x.toFixed(1) + ' m'; } },
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 1, max: 30, step: 0.5, value: 12, format: function (x) { return x.toFixed(1) + ' GHz'; } }
  ],
  render: function (v, s, m, api) {
    var lam = 299792458 / (s.f * 1e9);
    var bw = 70 * lam / s.d;                 // درجات
    var g = 10 * Math.log10(0.6 * Math.pow(Math.PI * s.d / lam, 2));
    var spot = bw * Math.PI / 180 * 35786;   // كم
    var series = [4, 12, 30].map(function (f, i) {
      var l = 299792458 / (f * 1e9), pts = [];
      for (var d = 0.3; d <= 6; d += 0.05) pts.push([d, 70 * l / d]);
      return { pts: pts, color: ['#37d6c2', '#f7b23f', '#9a8cf8'][i], width: Math.abs(f - s.f) < 0.6 ? 2.8 : 1.4, label: { ar: f + ' GHz', en: f + ' GHz' } };
    });
    v.plot({
      x: { min: 0, max: 6, label: { ar: 'قطر الطبق (متر)', en: 'dish diameter (m)' } },
      y: { min: 0.1, max: 20, log: true, label: { ar: 'عرض الحزمة (درجة)', en: 'beamwidth (degrees)' } },
      series: series,
      markers: [{ x: s.d, y: bw, label: { ar: bw.toFixed(2) + '°', en: bw.toFixed(2) + '°' } }]
    });
    v.text(api.t('بقعة', 'spot') + ' ' + LAB.fmt(Math.round(spot)) + ' km ' + api.t('على 35,786 كم', 'at 35,786 km'), 16, 14, { size: 11, color: '#f7b23f' });
    m.bw.set(bw.toFixed(2), '°');
    m.spot.set(LAB.fmt(Math.round(spot)), 'km');
    m.g.set(g.toFixed(1), 'dBi');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('θ ≈ 70λ/D') + '. الحزمة الضيقة = مكتسب عالي وتغطية أصغر: نفس الطبق اللي بيوصل لمسافة أبعد بيغطي مساحة أقل، وده قرار تصميم مش مكسب مجاني.',
      '<b>Takeaway:</b> ' + LAB.fx('θ ≈ 70λ/D') + '. Narrow beam means high gain and a smaller footprint: the same dish that reaches further covers less ground, a design trade, not a free win.'));
  }
});
