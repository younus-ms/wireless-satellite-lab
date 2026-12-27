// المحطة 62: مدة المرور — الزمن اللي القمر بيفضل فيه فوق الأفق أو فوق 10°،
// من هندسة الدائرة والزاوية المركزية.
LAB.simple({
  num: 62, id: 'pass', category: 'gnss',
  title: { ar: 'مدة المرور: دقائق معدودة لكل فرصة', en: 'Pass duration: a few minutes per chance' },
  subtitle: { ar: 'المحطة الأرضية', en: 'Ground station' },
  card: { ar: 'LEO على 550 كم: مرور واحد فوق 10° بيدوم 6 دقائق تقريبًا.', en: 'LEO at 550 km: one pass above 10° lasts about six minutes.' },
  fact: {
    ar: 'القمر المنخفض بيعدي بسرعة، والمحطة الأرضية عندها دقائق بس للاتصال. المدة بتتحسب من الزاوية المركزية اللي القمر بيقطعها وأنت شايفه فوق حد الارتفاع الأدنى: كل ما الارتفاع الأدنى أعلى، المدة تقل. عشان كده أنظمة LEO بتحتاج محطات كتير أو روابط بين الأقمار، بينما GEO بيدي اتصال مستمر بطبق ثابت.',
    en: 'A low satellite crosses fast and the ground station gets only minutes to talk. Duration follows the central angle the satellite sweeps while above the minimum elevation: a higher minimum means a shorter window. That is why LEO systems need many ground stations or inter-satellite links, while GEO gives continuous contact from a fixed dish.'
  },
  tryThis: { ar: '<b>جرّب:</b> اطلع لـ 1500 كم وشوف المدة بتزيد، وبعدين ارفع الحد الأدنى لـ 30°.', en: '<b>Try this:</b> climb to 1500 km to lengthen the pass, then raise the minimum elevation to 30°.' },
  model: { ar: 'مدار دائري ومرور في السمت (أعلى ارتفاع 90°)؛ المرورات الجانبية أقصر. الأرض كروية بدون انكسار.', en: 'A circular orbit passing through the zenith (90° maximum); off-zenith passes are shorter. A spherical Earth with no refraction.' },
  source: { label: 'Satellite pass geometry — central angle and contact time', url: 'https://en.wikipedia.org/wiki/Satellite_pass' },
  ratio: 0.54,
  metrics: [
    { key: 'dur', label: { ar: 'مدة المرور', en: 'Pass duration' }, unit: 'min' },
    { key: 'psi', label: { ar: 'الزاوية المركزية', en: 'Central angle' }, unit: '°' },
    { key: 'max', label: { ar: 'أقصى مدة ممكنة', en: 'Max possible' }, unit: 'min' }
  ],
  controls: [
    { type: 'slider', key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, min: 300, max: 2000, step: 10, value: 550, format: function (x) { return LAB.fmt(x) + ' km'; } },
    { type: 'slider', key: 'el', label: { ar: 'أقل ارتفاع مقبول', en: 'Minimum elevation' }, min: 0, max: 60, step: 1, value: 10, format: function (x) { return x + '°'; } }
  ],
  render: function (v, s, m, api) {
    var MU = 398600.4418, RE = 6371, r = RE + s.alt;
    var T = 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / MU);
    function psiFor(elDeg) {
      var e = elDeg * Math.PI / 180;
      return Math.acos(RE / r * Math.cos(e)) - e;
    }
    var psi = psiFor(s.el), dur = T * psi / Math.PI;
    var pts = [];
    for (var e = 0; e <= 60; e += 0.5) pts.push([e, T * psiFor(e) / Math.PI / 60]);
    v.plot({
      x: { min: 0, max: 60, label: { ar: 'أقل ارتفاع (درجة)', en: 'minimum elevation (deg)' } },
      y: { min: 0, max: 14, label: { ar: 'مدة المرور (دقيقة)', en: 'pass duration (min)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.el, y: dur / 60, label: { ar: (dur / 60).toFixed(1) + ' min', en: (dur / 60).toFixed(1) + ' min' } }]
    });
    m.dur.set((dur / 60).toFixed(1), 'min');
    m.psi.set((psi * 180 / Math.PI).toFixed(1), '°');
    m.max.set((T * psiFor(0) / Math.PI / 60).toFixed(1), 'min');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المدة = الدورة × الزاوية المركزية ÷ 180°. LEO بيدي دقائق، فالتغطية المستمرة محتاجة أسطول أقمار أو محطات كتير — وده الفرق الاقتصادي بين LEO وGEO.',
      '<b>Takeaway:</b> Duration = period × central angle ÷ 180°. LEO gives minutes, so continuous coverage needs a constellation or many ground stations: the economic difference between LEO and GEO.'));
  }
});
