// المحطة 89: تثبيت الموقع — Δv سنوي لإبقاء القمر في صندوقه المداري.
LAB.simple({
  num: 89, id: 'stationkeeping', category: 'orbit',
  title: { ar: 'تثبيت الموقع: وقود كل سنة', en: 'Station keeping: fuel every year' },
  subtitle: { ar: 'تشغيل القمر', en: 'Operations' },
  card: { ar: 'قمر GEO بيحتاج 45–50 متر/ثانية سنويًا لتثبيت الشرق-غرب والشمال-جنوب.', en: 'A GEO satellite needs 45–50 m/s a year to hold its east-west and north-south box.' },
  fact: {
    ar: 'اضطرابات الشمس والقمر والأرض بتزيح القمر من موقعه، والقمر لازم يصحح باستمرار. تصحيح الشمال-جنوب أغلى من الشرق-غرب (لأنه بيغيّر ميل المدار). بدون وقود كافي، القمر بيخرج من الخدمة رغم إن أجهزته شغالة — وعشان كده عمر القمر التشغيلي = كمية الوقود.',
    en: 'Sun, Moon and Earth perturbations drift a satellite off station and it must correct continuously. North-south corrections cost more than east-west because they change inclination. Without enough propellant a satellite retires while its electronics still work, so its service life is its fuel.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد العمر المطلوب وشوف الوقود المطلوب بيزيد خطيًا.', en: '<b>Try this:</b> raise the required life and watch propellant grow linearly.' },
  model: { ar: 'تقدير Δv سنوي 50 م/ث مع دفع نوعي 300 ثانية؛ بدون مناورة إخراج من المدار.', en: 'An estimate of 50 m/s per year at 300 s specific impulse, excluding the end-of-life disposal burn.' },
  source: { label: 'Geostationary station keeping — annual delta-v', url: 'https://en.wikipedia.org/wiki/Orbital_station-keeping' },
  ratio: 0.5,
  metrics: [
    { key: 'dv', label: { ar: 'Δv كلي', en: 'Total Δv' }, unit: 'm/s' },
    { key: 'm', label: { ar: 'الوقود', en: 'Propellant' }, unit: '%' }
  ],
  controls: [
    { type: 'slider', key: 'y', label: { ar: 'العمر التشغيلي', en: 'Service life' }, min: 5, max: 20, step: 1, value: 15, format: function (x) { return x + ' سنة'; } }
  ],
  render: function (v, s, m, api) {
    var dv = 50 * s.y, ve = 300 * 9.80665;
    var mf = 1 - Math.exp(-dv / ve);
    var pts = [];
    for (var y = 5; y <= 20; y += 1) pts.push([y, 50 * y]);
    v.plot({
      x: { min: 0, max: 20, label: { ar: 'العمر (سنة)', en: 'life (years)' } },
      y: { min: 0, max: 1100, label: { ar: 'Δv (م/ث)', en: 'Δv (m/s)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.y, y: dv, label: { ar: Math.round(dv) + ' m/s', en: Math.round(dv) + ' m/s' } }]
    });
    m.dv.set(Math.round(dv), 'm/s');
    m.m.set((mf * 100).toFixed(1), '%');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('Δv = 50 × سنوات') + '. الوقود هو عمر القمر؛ كل سنة إضافية بتدفع كتلة إضافية عند الإطلاق.',
      '<b>Takeaway:</b> ' + LAB.fx('Δv = 50 × years') + '. Propellant is the satellite’s life: every extra year costs launch mass.'));
  }
});
