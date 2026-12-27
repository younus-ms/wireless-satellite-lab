// المحطة 79: إعادة الزيارة في أسطول LEO — الزمن بين مرورين متتاليين.
LAB.simple({
  num: 79, id: 'revisit', category: 'satlink',
  title: { ar: 'إعادة الزيارة: كل قد إيه تشوف القمر', en: 'Revisit: how often the satellite comes back' },
  subtitle: { ar: 'الأسطول', en: 'Constellation' },
  card: { ar: 'أسطول 24 قمرًا على 550 كم بيدي إعادة زيارة كل 15 دقيقة تقريبًا.', en: 'A 24-satellite fleet at 550 km gives a revisit of about 15 minutes.' },
  fact: {
    ar: 'إعادة الزيارة = الدورة ÷ عدد الأقمار اللي بتغطي نفس المنطقة. زيادة الأقمار أو تقليل الارتفاع بيقلل الزمن، لكن التكلفة بترتفع. في الاتصالات المهم هو التغطية المستمرة (قمر دايمًا في مرمى المحطة)، وفي التصوير المهم هو تكرار المرور على نفس البقعة.',
    en: 'Revisit is the orbital period divided by the number of satellites covering the same area. More satellites or a lower orbit shorten it at higher cost. For communications what matters is continuous coverage, for imaging it is how often the same spot is passed.'
  },
  tryThis: { ar: '<b>جرّب:</b> ضاعف عدد الأقمار وشوف الزمن بينزل للنص.', en: '<b>Try this:</b> double the satellites and the revisit halves.' },
  model: { ar: 'تقدير بسيط بدون توزيع المدارات أو الطلب الإقليمي.', en: 'A simple estimate without orbital plane distribution or regional demand.' },
  source: { label: 'Constellation revisit time', url: 'https://en.wikipedia.org/wiki/Satellite_constellation' },
  ratio: 0.5,
  metrics: [
    { key: 'rv', label: { ar: 'إعادة الزيارة', en: 'Revisit' }, unit: 'min' },
    { key: 't', label: { ar: 'الدورة', en: 'Period' }, unit: 'min' },
    { key: 'n', label: { ar: 'الأقمار', en: 'Satellites' } }
  ],
  controls: [
    { type: 'slider', key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, min: 300, max: 2000, step: 10, value: 550, format: function (x) { return LAB.fmt(x) + ' km'; } },
    { type: 'slider', key: 'n', label: { ar: 'عدد الأقمار', en: 'Satellites' }, min: 1, max: 200, step: 1, value: 24, format: function (x) { return String(x); } }
  ],
  render: function (v, s, m, api) {
    var MU = 398600.4418, RE = 6371, r = RE + s.alt;
    var T = 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / MU) / 60;
    var rv = T / s.n;
    var pts = [];
    for (var n = 1; n <= 200; n += 1) pts.push([n, T / n]);
    v.plot({
      x: { min: 0, max: 200, label: { ar: 'عدد الأقمار', en: 'satellites' } },
      y: { min: 0, max: 100, label: { ar: 'إعادة الزيارة (دقيقة)', en: 'revisit (minutes)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.n, y: rv, label: { ar: rv.toFixed(1) + ' min', en: rv.toFixed(1) + ' min' } }]
    });
    m.rv.set(rv.toFixed(1), 'min');
    m.t.set(T.toFixed(1), 'min');
    m.n.set(String(s.n), '');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('revisit = T / N') + '. التغطية المستمرة أو التصوير المتكرر بيتدفعوا عددًا: كل ما عايز زمن أقل، محتاج أقمار أكتر.',
      '<b>Takeaway:</b> ' + LAB.fx('revisit = T / N') + '. Continuous coverage and frequent imaging are bought with numbers: shorter revisit means more satellites.'));
  }
});
