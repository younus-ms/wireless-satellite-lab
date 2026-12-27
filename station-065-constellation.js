// المحطة 65: حجم الأسطول — عدد الأقمار المطلوب لتغطية كاملة من مساحة البصمة،
// مع معامل تغطية إضافي 1.3 لتغطية الحواف.
LAB.simple({
  num: 65, id: 'constellation', category: 'orbit',
  title: { ar: 'كم قمر يحتاج العالم؟', en: 'How many satellites does the world need?' },
  subtitle: { ar: 'المدارات', en: 'Orbits' },
  card: { ar: 'على 550 كم: 51 قمرًا لتغطية كاملة. على 35,786 كم: 3 أقمار تكفي هندسيًا.', en: 'At 550 km: 51 satellites for full coverage. At 35,786 km: three would do geometrically.' },
  fact: {
    ar: 'عدد الأقمار = مساحة سطح الأرض ÷ مساحة بصمة القمر، مضروب في معامل تغطية (حوالي 1.3) لتغطية الحواف والتداخل. النتيجة بتفسّر الفرق بين الأنظمة: GEO محتاج 3 أقمار لكن بتأخير عالي وتغطية ضعيفة للقطبين، وLEO محتاج عشرات لكن بتأخير 5 مللي ثانية. الاختيار مش هندسي فقط، لكنه تجاري أيضًا: إطلاق وصيانة عشرات الأقمار مقابل قمر واحد.',
    en: 'The count is Earth’s surface divided by one satellite’s footprint, times a coverage factor of about 1.3 for edges and overlap. That explains the system choices: GEO needs three satellites but carries high delay and poor polar coverage, while LEO needs dozens for 5 ms latency. The decision is commercial as much as technical: launching and maintaining dozens against one.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد أقل ارتفاع لـ 30° وشوف العدد بيقفز.', en: '<b>Try this:</b> raise the minimum elevation to 30° and watch the count jump.' },
  model: { ar: 'تغطية هندسية دائرية بدون اعتبار للطلب على السعة أو خطوط العرض أو التضاريس.', en: 'Geometric circular coverage with no allowance for capacity demand, latitude or terrain.' },
  source: { label: 'Satellite constellation sizing from footprint area', url: 'https://en.wikipedia.org/wiki/Satellite_constellation' },
  ratio: 0.54,
  metrics: [
    { key: 'n', label: { ar: 'عدد الأقمار', en: 'Satellites' } },
    { key: 'r', label: { ar: 'نصف قطر البصمة', en: 'Footprint radius' }, unit: 'km' },
    { key: 'cap', label: { ar: 'مساحة البصمة', en: 'Area each' }, unit: 'Mkm²' }
  ],
  controls: [
    { type: 'slider', key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, min: 400, max: 35786, step: 50, value: 550, format: function (x) { return LAB.fmt(x) + ' km'; } },
    { type: 'slider', key: 'el', label: { ar: 'أقل ارتفاع', en: 'Minimum elevation' }, min: 5, max: 40, step: 1, value: 10, format: function (x) { return x + '°'; } }
  ],
  render: function (v, s, m, api) {
    var RE = 6371, r = RE + s.alt;
    var e = s.el * Math.PI / 180;
    var psi = Math.acos(RE / r * Math.cos(e)) - e;
    var area = 2 * Math.PI * RE * RE * (1 - Math.cos(psi));
    var n = Math.ceil(4 * Math.PI * RE * RE / area * 1.3);
    var pts = [];
    for (var a = 400; a <= 20000; a += 100) {
      var rr = RE + a, ps = Math.acos(RE / rr * Math.cos(e)) - e;
      var ar = 2 * Math.PI * RE * RE * (1 - Math.cos(ps));
      pts.push([a, 4 * Math.PI * RE * RE / ar * 1.3]);
    }
    v.plot({
      x: { min: 400, max: 20000, label: { ar: 'الارتفاع (كم)', en: 'altitude (km)' } },
      y: { min: 0, max: 120, label: { ar: 'عدد الأقمار', en: 'satellites' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: Math.min(s.alt, 20000), y: n, label: { ar: String(n), en: String(n) } }],
      vlines: [{ x: 35786 > 20000 ? 20000 : 35786, label: { ar: 'GEO خارج الرسم', en: 'GEO beyond' }, color: 'rgba(247,178,63,.6)' }]
    });
    m.n.set(String(n), '');
    m.r.set(LAB.fmt(Math.round(RE * psi)), 'km');
    m.cap.set((area / 1e6).toFixed(1), 'Mkm²');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> العدد ≈ مساحة الأرض ÷ مساحة البصمة × 1.3. LEO بيشتري التأخير المنخفض بعشرات الأقمار، وGEO بيشتري البساطة بتأخير 240 مللي ثانية.',
      '<b>Takeaway:</b> Count ≈ Earth’s area ÷ footprint × 1.3. LEO buys low latency with dozens of satellites; GEO buys simplicity with a 240 ms round trip.'));
  }
});
