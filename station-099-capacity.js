// المحطة 99: سعة الحزمة لكل مستخدم — النطاق المشترك مقسوم على عدد المستخدمين.
LAB.simple({
  num: 99, id: 'capacity', category: 'satlink',
  title: { ar: 'سعة الإنترنت الفضائي لكل مستخدم', en: 'Satellite internet capacity per user' },
  subtitle: { ar: 'الخدمة', en: 'Service' },
  card: { ar: 'حزمة 500 ميجاهرتز و3 بت/هرتز = 1.5 جيجابت، مقسومة على 300 مستخدم = 5 ميجابت.', en: 'A 500 MHz beam at 3 bit/s/Hz is 1.5 Gbit/s, shared by 300 users gives 5 Mbit/s.' },
  fact: {
    ar: 'سعة الحزمة = عرض النطاق × الكفاءة الطيفية، وبعدين بتتقسم على المستخدمين المتصلين. الرقم النهائي بيتحدد بنسبة الاشتراك الزائد (overbooking) وحجم الحزمة. كل ما الحزم أصغر وأكتر، كل ما السعة لكل مستخدم أعلى — وده الفرق العملي بين قمر تقليدي وقمر عالي الإنتاجية.',
    en: 'Beam capacity is bandwidth times spectral efficiency, divided among active users. The delivered rate depends on overbooking and beam size. Smaller, more numerous beams raise capacity per user, which is the practical difference between a classic satellite and a high-throughput one.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد المستخدمين لـ 1,000 وشوف المعدل بينزل لـ 1.5 ميجابت.', en: '<b>Try this:</b> raise users to 1,000 and the rate falls to 1.5 Mbit/s.' },
  model: { ar: 'حساب متوسط بسيط بافتراض استخدام متزامن كامل؛ بدون أولويات حركة.', en: 'A simple average assuming fully simultaneous use, with no traffic priorities.' },
  source: { label: 'High-throughput satellite capacity per beam', url: 'https://en.wikipedia.org/wiki/High-throughput_satellite' },
  ratio: 0.5,
  metrics: [
    { key: 'b', label: { ar: 'سعة الحزمة', en: 'Beam capacity' }, unit: 'Mbit/s' },
    { key: 'u', label: { ar: 'لكل مستخدم', en: 'Per user' }, unit: 'Mbit/s' }
  ],
  controls: [
    { type: 'slider', key: 'bw', label: { ar: 'عرض النطاق', en: 'Bandwidth' }, min: 100, max: 1000, step: 50, value: 500, format: function (x) { return x + ' MHz'; } },
    { type: 'slider', key: 'users', label: { ar: 'عدد المستخدمين', en: 'Users' }, min: 50, max: 1000, step: 50, value: 300, format: function (x) { return String(x); } }
  ],
  render: function (v, s, m, api) {
    var cap = s.bw * 3, per = cap / s.users;
    var pts = [];
    for (var u = 50; u <= 1000; u += 50) pts.push([u, cap / u]);
    v.plot({
      x: { min: 0, max: 1000, label: { ar: 'عدد المستخدمين', en: 'users' } },
      y: { min: 0, max: 40, label: { ar: 'معدل المستخدم (ميجابت/ث)', en: 'rate per user (Mbit/s)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.users, y: per, label: { ar: per.toFixed(1) + ' Mbit/s', en: per.toFixed(1) + ' Mbit/s' } }]
    });
    m.b.set(String(cap), 'Mbit/s');
    m.u.set(per.toFixed(1), 'Mbit/s');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('per user = BW × η / users') + '. السعة مورد مشترك، والحزم الأصغر هي الطريقة الوحيدة لرفع نصيب المستخدم.',
      '<b>Takeaway:</b> ' + LAB.fx('per user = BW × η / users') + '. Capacity is shared, and smaller beams are the only way to raise each user’s share.'));
  }
});
