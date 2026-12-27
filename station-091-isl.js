// المحطة 91: الروابط بين الأقمار — المسافة والتأخير والقدرة المطلوبة.
LAB.simple({
  num: 91, id: 'isl', category: 'satlink',
  title: { ar: 'الروابط بين الأقمار: شبكة في السماء', en: 'Inter-satellite links: a network in the sky' },
  subtitle: { ar: 'الأسطول', en: 'Constellation' },
  card: { ar: 'قمران على 550 كم بينهم 2,000 كم: تأخير 6.7 مللي ثانية وفقد 165 dB.', en: 'Two 550 km satellites 2,000 km apart: 6.7 ms of delay and 165 dB of loss.' },
  fact: {
    ar: 'الروابط البينية بتخلّي الأسطول شبكة مش مجموعة أقمار منفصلة: البيانات تنقل بين الأقمار لحد ما توصل محطة أرضية. الميزة إن التأخير أقل من GEO بكتير، والتحدي إن القمرين بيتحركوا فلازم توجيه مستمر — عشان كده الروابط الضوئية (laser) بتستخدم في الأنظمة الحديثة.',
    en: 'Inter-satellite links make a constellation a network rather than isolated satellites: data hops between satellites until it reaches a ground station. Delay stays far below GEO, and the challenge is continuous pointing between moving satellites, which is why modern systems use optical links.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد المسافة لـ 5,000 كم وشوف الفقد والتأخير.', en: '<b>Try this:</b> raise the separation to 5,000 km and watch loss and delay grow.' },
  model: { ar: 'مسار حر في الفراغ بين قمرين في نفس المدار؛ بدون فقد توجيه أو امتصاص.', en: 'A clear free-space path between two co-orbital satellites, with no pointing loss or absorption.' },
  source: { label: 'Inter-satellite links in LEO constellations', url: 'https://en.wikipedia.org/wiki/Inter-satellite_link' },
  ratio: 0.5,
  metrics: [
    { key: 't', label: { ar: 'التأخير', en: 'Delay' }, unit: 'ms' },
    { key: 'l', label: { ar: 'الفقد', en: 'Path loss' }, unit: 'dB' },
    { key: 'd', label: { ar: 'المسافة', en: 'Distance' }, unit: 'km' }
  ],
  controls: [
    { type: 'slider', key: 'd', label: { ar: 'المسافة بين القمرين', en: 'Separation' }, min: 500, max: 8000, step: 100, value: 2000, format: function (x) { return LAB.fmt(x) + ' km'; } },
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 20, max: 200, step: 5, value: 155, format: function (x) { return x + ' GHz'; } }
  ],
  render: function (v, s, m, api) {
    var d = s.d * 1000, f = s.f * 1e9;
    var fspl = 20 * Math.log10(d) + 20 * Math.log10(f) - 147.55;
    var t = d / 299792458 * 1000;
    var pts = [];
    for (var dd = 500; dd <= 8000; dd += 100) pts.push([dd, 20 * Math.log10(dd * 1000) + 20 * Math.log10(f) - 147.55]);
    v.plot({
      x: { min: 0, max: 8000, label: { ar: 'المسافة (كم)', en: 'separation (km)' } },
      y: { min: 140, max: 200, label: { ar: 'الفقد (dB)', en: 'loss (dB)' } },
      series: [{ pts: pts, color: '#9a8cf8', width: 2.6 }],
      markers: [{ x: s.d, y: fspl, label: { ar: fspl.toFixed(0) + ' dB', en: fspl.toFixed(0) + ' dB' } }]
    });
    m.t.set(t.toFixed(1), 'ms');
    m.l.set(fspl.toFixed(0), 'dB');
    m.d.set(LAB.fmt(s.d), 'km');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الروابط البينية بتقلل الاعتماد على المحطات الأرضية، والروابط الضوئية بتكسب فقدًا أقل بكتير من RF على نفس المسافة.',
      '<b>Takeaway:</b> Inter-satellite links reduce dependence on ground stations, and optical links lose far less than RF over the same distance.'));
  }
});
