// المحطة 73: تشغيل المكبّر في القمر — الرجوع عن التشبع (back-off) بيقلل
// التداخل البيني لكن بيقلل القدرة والكفاءة.
LAB.simple({
  num: 73, id: 'backoff', category: 'satlink',
  title: { ar: 'التشبع والرجوع: قدرة مقابل تداخل', en: 'Saturation and back-off: power against intermodulation' },
  subtitle: { ar: 'الحمولة', en: 'Payload' },
  card: { ar: 'رجوع 6 dB: خسارة 6 dB قدرة بس، مقابل تحسّن 12 dB في التداخل البيني.', en: 'A 6 dB back-off costs 6 dB of power but improves intermodulation by 12 dB.' },
  fact: {
    ar: 'مكبّر القمر عنده حد تشبع، وفوقه بيولّد تداخلًا بينيًا (intermodulation) بيقع على القنوات المجاورة. الحل إننا نشغّله تحت التشبع بمقدار «رجوع» (back-off). الرجوع بيقلل القدرة الخارجة (سعة أقل) لكن بيحسّن نسبة الإشارة للتداخل البيني — والمقايضة دي هي قرار التصميم الأساسي في أي حمولة متعددة الحوامل. أنظمة كثيرة بتستخدم رجوع 3–6 dB.',
    en: 'A satellite amplifier has a saturation limit, and beyond it intermodulation products fall into neighbouring channels. The fix is to run below saturation by a back-off. Back-off reduces output power, and therefore capacity, but improves the signal-to-intermodulation ratio: the central design trade in any multi-carrier payload. Most systems run 3–6 dB of back-off.'
  },
  tryThis: { ar: '<b>جرّب:</b> نزّل الرجوع لـ 1 dB: القدرة تزيد لكن التداخل بيقرب من الإشارة.', en: '<b>Try this:</b> cut back-off to 1 dB: power rises but intermodulation closes in on the signal.' },
  model: { ar: 'نموذج تشبع بسيط (u/(1+u)) وتقدير تجريبي للتداخل البيني = −(2×OBO+10) dBc؛ الأرقام إرشادية.', en: 'A simple saturation model, u/(1+u), with an empirical intermodulation estimate of −(2×OBO+10) dBc; figures are indicative.' },
  source: { label: 'TWTA back-off and intermodulation in satellite transponders', url: 'https://en.wikipedia.org/wiki/Traveling-wave_tube' },
  ratio: 0.54,
  metrics: [
    { key: 'obo', label: { ar: 'الرجوع الخارح', en: 'Output back-off' }, unit: 'dB' },
    { key: 'imd', label: { ar: 'التداخل البيني', en: 'Intermodulation' }, unit: 'dBc' },
    { key: 'eff', label: { ar: 'كفاءة القدرة', en: 'Power efficiency' }, unit: '%' }
  ],
  controls: [
    { type: 'slider', key: 'ibo', label: { ar: 'الرجوع عند الدخل', en: 'Input back-off' }, min: 0, max: 12, step: 0.5, value: 6, format: function (x) { return x.toFixed(1) + ' dB'; } }
  ],
  render: function (v, s, m, api) {
    var u = Math.pow(10, -s.ibo / 10);
    var obo = -10 * Math.log10(u / (1 + u));
    var imd = -(2 * obo + 10);
    var pts = [], pts2 = [];
    for (var ibo = 0; ibo <= 14; ibo += 0.2) {
      var uu = Math.pow(10, -ibo / 10);
      pts.push([ibo, -10 * Math.log10(uu / (1 + uu))]);
      pts2.push([ibo, -(2 * (-10 * Math.log10(uu / (1 + uu))) + 10)]);
    }
    v.plot({
      x: { min: 0, max: 14, label: { ar: 'الرجوع عند الدخل (dB)', en: 'input back-off (dB)' } },
      y: { min: -40, max: 14, label: { ar: 'dB', en: 'dB' } },
      series: [
        { pts: pts, color: '#37d6c2', width: 2.2, label: { ar: 'الرجوع الخارج', en: 'output back-off' } },
        { pts: pts2, color: '#ef6472', width: 2.2, label: { ar: 'التداخل البيني', en: 'intermodulation' } }
      ],
      markers: [{ x: s.ibo, y: obo, label: { ar: obo.toFixed(1) + ' dB', en: obo.toFixed(1) + ' dB' } }]
    });
    m.obo.set(obo.toFixed(1), 'dB');
    m.imd.set(imd.toFixed(1), 'dBc');
    m.eff.set((100 * Math.pow(10, -obo / 10)).toFixed(0), '%');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> كل ديسيبل رجوع بياخد ديسيبل قدرة وبيدّي 2 dB تحسّن في التداخل البيني. الاختيار بين السعة وجودة الإشارة، ومفيش اختيار مجاني.',
      '<b>Takeaway:</b> Each decibel of back-off costs a decibel of power and buys 2 dB of intermodulation improvement: a straight trade between capacity and signal quality.'));
  }
});
