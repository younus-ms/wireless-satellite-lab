// المحطة 86: فقد المحطة الأرضية مع زاوية الارتفاع — مسافة أطول وهواء أكتر.
LAB.simple({
  num: 86, id: 'elevloss', category: 'gnss',
  title: { ar: 'زاوية الارتفاع: ليه المرور المنخفض أسوأ', en: 'Elevation: why a low pass is worse' },
  subtitle: { ar: 'المحطة الأرضية', en: 'Ground station' },
  card: { ar: 'من 90° لـ 5°: المسافة تزيد 6,000 كم وفقد إضافي 3 dB في GEO.', en: 'From 90° to 5°: 6,000 km more path and about 3 dB of extra loss at GEO.' },
  fact: {
    ar: 'كل ما القمر يقرب من الأفق، المسافة المائلة تزيد، والهواء في المسار يزيد، وزاوية الهوائي بتبقى أقل كفاءة. النتيجة فقد إضافي 2–4 dB في GEO و6–10 في LEO، ومعاه حساسية أعلى للعوائق والأمطار. عشان كده المحطات بتستخدم حد أدنى للارتفاع (5–10 درجات).',
    en: 'As a satellite nears the horizon the slant range grows, the air path lengthens and the antenna looks less efficient. The result is 2–4 dB of extra loss at GEO and 6–10 dB at LEO, with more sensitivity to obstruction and rain, so stations set a minimum elevation of 5–10°.'
  },
  tryThis: { ar: '<b>جرّب:</b> نزّل الزاوية لـ 5° وشوف الفقد الإضافي.', en: '<b>Try this:</b> drop to 5° and read the extra loss.' },
  model: { ar: 'فقد مسار حر + معامل هواء 1/sin(el)؛ بدون تضاريس أو عوائق.', en: 'Free-space loss plus a 1/sin(el) air factor, with no terrain or obstruction.' },
  source: { label: 'Elevation-dependent path loss and air mass', url: 'https://en.wikipedia.org/wiki/Satellite_ground_station' },
  ratio: 0.5,
  metrics: [
    { key: 'ex', label: { ar: 'فقد إضافي', en: 'Extra loss' }, unit: 'dB' },
    { key: 'd', label: { ar: 'المسافة', en: 'Slant range' }, unit: 'km' },
    { key: 'a', label: { ar: 'كتلة الهواء', en: 'Air mass' }, unit: '×' }
  ],
  controls: [
    { type: 'slider', key: 'el', label: { ar: 'زاوية الارتفاع', en: 'Elevation' }, min: 5, max: 90, step: 1, value: 90, format: function (x) { return x + '°'; } },
    { type: 'slider', key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, min: 550, max: 35786, step: 50, value: 35786, format: function (x) { return LAB.fmt(x) + ' km'; } }
  ],
  render: function (v, s, m, api) {
    var RE = 6371, r = RE + s.alt;
    function slant(el) { var e = el * Math.PI / 180; return Math.sqrt(r * r - Math.pow(RE * Math.cos(e), 2)) - RE * Math.sin(e); }
    var d = slant(s.el), d0 = s.alt;
    var ex = 20 * Math.log10(d / d0) + 0.035 * (1 / Math.sin(s.el * Math.PI / 180) - 1);
    var pts = [];
    for (var e = 5; e <= 90; e += 1) pts.push([e, 20 * Math.log10(slant(e) / d0) + 0.035 * (1 / Math.sin(e * Math.PI / 180) - 1)]);
    v.plot({
      x: { min: 0, max: 90, label: { ar: 'زاوية الارتفاع (درجة)', en: 'elevation (deg)' } },
      y: { min: 0, max: 8, label: { ar: 'فقد إضافي (dB)', en: 'extra loss (dB)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.el, y: ex, label: { ar: ex.toFixed(2) + ' dB', en: ex.toFixed(2) + ' dB' } }]
    });
    m.ex.set(ex.toFixed(2), 'dB');
    m.d.set(LAB.fmt(Math.round(d)), 'km');
    m.a.set((1 / Math.sin(s.el * Math.PI / 180)).toFixed(1), '×');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المرور المنخفض بيكلّف مسافة وهواءً وزاوية هوائي أسوأ. الحد الأدنى للارتفاع هو قرار جودة مش رفاهية.',
      '<b>Takeaway:</b> A low pass costs range, air and antenna efficiency. A minimum elevation is a quality decision, not a luxury.'));
  }
});
