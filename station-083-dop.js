// المحطة 83: تخفيف الدقة DOP — هندسة الأقمار بتضخّم خطأ المسافة لخطأ موقع.
LAB.simple({
  num: 83, id: 'dop', category: 'gnss',
  title: { ar: 'DOP: الهندسة بتضخّم الخطأ', en: 'DOP: geometry amplifies error' },
  subtitle: { ar: 'الملاحة', en: 'Navigation' },
  card: { ar: 'HDOP 1.2 مع توزيع جيد، وHDOP 5 لو الأقمار متجمعة في ناحية.', en: 'HDOP 1.2 with good spread, HDOP 5 when the satellites cluster.' },
  fact: {
    ar: 'خطأ الموقع = خطأ المسافة × DOP. الأقمار الموزعة في السماء بتدي تقاطعًا حادًا وخطأً صغيرًا، والمتجمعة في ناحية بتدي تقاطعًا بزاوية صغيرة وخطأً مضاعفًا. عشان كده الأفق المسدود في المدن بيضر الدقة حتى لو الإشارة موجودة.',
    en: 'Position error is range error times DOP. Satellites spread across the sky give a sharp intersection and small error; clustered ones give a shallow angle and amplified error. That is why urban canyons hurt accuracy even with a usable signal.'
  },
  tryThis: { ar: '<b>جرّب:</b> اجمع الأقمار في 30° وشوف HDOP بيقفز.', en: '<b>Try this:</b> squeeze the satellites into 30° and watch HDOP jump.' },
  model: { ar: 'DOP تقريبي من مساحة توزيع الاتجاهات؛ الرقم إرشادي وليس مصفوفة DOP كاملة.', en: 'An approximate DOP from the spread of directions; indicative rather than a full DOP matrix.' },
  source: { label: 'Dilution of precision', url: 'https://en.wikipedia.org/wiki/Dilution_of_precision_(navigation)' },
  ratio: 0.5,
  metrics: [
    { key: 'hd', label: { ar: 'HDOP', en: 'HDOP' } },
    { key: 'e', label: { ar: 'خطأ متوقع', en: 'Expected error' }, unit: 'm' },
    { key: 'sp', label: { ar: 'التوزيع', en: 'Spread' }, unit: '°' }
  ],
  controls: [
    { type: 'slider', key: 'spread', label: { ar: 'توزيع الأقمار', en: 'Satellite spread' }, min: 10, max: 180, step: 1, value: 140, format: function (x) { return x + '°'; } },
    { type: 'slider', key: 'sig', label: { ar: 'خطأ المسافة', en: 'Range error' }, min: 1, max: 20, step: 0.5, value: 5, format: function (x) { return x.toFixed(1) + ' m'; } }
  ],
  render: function (v, s, m, api) {
    var hd = 2 / Math.sin(s.spread * Math.PI / 180 / 2) + 0.5;
    var pts = [];
    for (var a = 10; a <= 180; a += 1) pts.push([a, 2 / Math.sin(a * Math.PI / 180 / 2) + 0.5]);
    v.plot({
      x: { min: 0, max: 180, label: { ar: 'توزيع الأقمار (درجة)', en: 'satellite spread (deg)' } },
      y: { min: 0, max: 25, label: { ar: 'HDOP', en: 'HDOP' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.spread, y: hd, label: { ar: hd.toFixed(2), en: hd.toFixed(2) } }],
      hlines: [{ y: 2, color: 'rgba(91,217,122,.7)', label: { ar: 'دقة جيدة', en: 'good' } }]
    });
    m.hd.set(hd.toFixed(2), '');
    m.e.set((hd * s.sig).toFixed(1), 'm');
    m.sp.set(String(s.spread), '°');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('خطأ الموقع = خطأ المسافة × DOP') + '. الهندسة جزء من الدقة بنفس قدر جودة الإشارة.',
      '<b>Takeaway:</b> ' + LAB.fx('position error = range error × DOP') + '. Geometry matters as much as signal quality.'));
  }
});
