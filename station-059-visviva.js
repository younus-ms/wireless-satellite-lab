// المحطة 59: معادلة الطاقة (vis-viva) — v = √(μ(2/r − 1/a)). السرعة في أي نقطة
// من المدار البيضاوي، وأقصاها في الحضيض.
LAB.simple({
  num: 59, id: 'visviva', category: 'orbit',
  title: { ar: 'vis-viva: السرعة في أي نقطة من المدار', en: 'Vis-viva: speed anywhere on the orbit' },
  subtitle: { ar: 'المدارات', en: 'Orbits' },
  card: { ar: 'في مدار مولنيا: 10.0 كم/ث في الحضيض و1.5 كم/ث في الأوج — فرق 6.7 مرة.', en: 'On a Molniya orbit: 10.0 km/s at perigee and 1.5 km/s at apogee, a 6.7-fold difference.' },
  fact: {
    ar: 'الطاقة الميكانيكية في المدار ثابتة: نصف مربع السرعة ناقص الجهد = ثابت. من ده بنطلع معادلة vis-viva: v² = μ(2/r − 1/a). النتيجة إن السرعة بتتغيّر على طول المدار البيضاوي: أقصاها في الحضيض وأدناها في الأوج، والمساحة المقطوعة في الزمن ثابتة (كبلر الثاني). وده مش تفصيلة نظرية: هو اللي بيحدد نوافذ الإطلاق ومناورات تغيير المدار.',
    en: 'Mechanical energy on an orbit is constant: half the speed squared minus the potential is fixed. That gives the vis-viva equation, v² = μ(2/r − 1/a). Speed therefore varies along an ellipse, highest at perigee and lowest at apogee, while the area swept per unit time stays constant (Kepler’s second law). This is not academic: it sets launch windows and orbit-change manoeuvres.'
  },
  tryThis: { ar: '<b>جرّب:</b> حرّك الموضع من الحضيض للأوج وشوف السرعة بتنزل للنص تقريبًا.', en: '<b>Try this:</b> move from perigee to apogee and watch the speed fall to about half.' },
  model: { ar: 'مدار كبلري ثنائي الجسم بدون اضطرابات؛ الأرض نقطية والكتلة مهملة للقمر.', en: 'A two-body Keplerian orbit with no perturbations; the Earth is a point mass and the satellite mass is negligible.' },
  source: { label: 'Vis-viva equation — v² = μ(2/r − 1/a)', url: 'https://en.wikipedia.org/wiki/Vis-viva_equation' },
  ratio: 0.54,
  metrics: [
    { key: 'v', label: { ar: 'السرعة عند الموضع', en: 'Speed at position' }, unit: 'km/s' },
    { key: 'vp', label: { ar: 'سرعة الحضيض', en: 'Perigee speed' }, unit: 'km/s' },
    { key: 'va', label: { ar: 'سرعة الأوج', en: 'Apogee speed' }, unit: 'km/s' }
  ],
  controls: [
    { type: 'slider', key: 'a', label: { ar: 'نصف المحور الكبير', en: 'Semi-major axis' }, min: 8000, max: 45000, step: 100, value: 26554, format: function (x) { return LAB.fmt(x) + ' km'; } },
    { type: 'slider', key: 'e', label: { ar: 'الانحراف e', en: 'Eccentricity e' }, min: 0, max: 0.75, step: 0.01, value: 0.74, format: function (x) { return x.toFixed(2); } },
    { type: 'slider', key: 'f', label: { ar: 'الموضع على المدار', en: 'Position on orbit' }, min: 0, max: 1, step: 0.01, value: 0.5, format: function (x) { return (x * 100).toFixed(0) + '%'; } }
  ],
  render: function (v, s, m, api) {
    var MU = 398600.4418;
    var pe = s.a * (1 - s.e), ap = s.a * (1 + s.e);
    var r = pe + (ap - pe) * s.f;
    function vv(rr) { return Math.sqrt(MU * (2 / rr - 1 / s.a)); }
    var pts = [];
    for (var i = 0; i <= 100; i++) { var rr = pe + (ap - pe) * i / 100; pts.push([rr, vv(rr)]); }
    v.plot({
      x: { min: pe * 0.98, max: ap * 1.02, label: { ar: 'المسافة من مركز الأرض (كم)', en: 'radius from Earth centre (km)' } },
      y: { min: 0, max: 12, label: { ar: 'السرعة (كم/ث)', en: 'speed (km/s)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: r, y: vv(r), label: { ar: vv(r).toFixed(2) + ' km/s', en: vv(r).toFixed(2) + ' km/s' } }],
      vlines: [{ x: pe, label: { ar: 'حضيض', en: 'perigee' }, color: 'rgba(91,217,122,.8)' }, { x: ap, label: { ar: 'أوج', en: 'apogee' }, color: 'rgba(239,100,114,.8)' }]
    });
    m.v.set(vv(r).toFixed(2), 'km/s');
    m.vp.set(vv(pe).toFixed(2), 'km/s');
    m.va.set(vv(ap).toFixed(2), 'km/s');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('v² = μ(2/r − 1/a)') + '. السرعة مش ثابتة على المدار، والطاقة هي الثابتة. الحضيض سريع والأوج بطيء — ومن هنا كل مناورات تغيير المدار.',
      '<b>Takeaway:</b> ' + LAB.fx('v² = μ(2/r − 1/a)') + '. Speed is not constant on an orbit, energy is: fast at perigee, slow at apogee, and every orbit-change manoeuvre follows from that.'));
  }
});
