// المحطة 97: مواقع المدار الثابت — عدد المواقع المتاحة وعرضها بالدرجات.
LAB.simple({
  num: 97, id: 'itu', category: 'orbit',
  title: { ar: 'مواقع المدار الثابت: أرض محدودة', en: 'Geostationary slots: a finite ring' },
  subtitle: { ar: 'التنظيم', en: 'Regulation' },
  card: { ar: 'المدار دائرة واحدة، والتباعد بين المواقع 2° يعني 180 موقعًا فقط.', en: 'One orbit and 2° spacing means only 180 slots.' },
  fact: {
    ar: 'المدار الثابت قوس واحد، والمواقع فيه محدودة ومطلوبة من كل الدول. التباعد بين الأقمار يُحدد بخطأ التوجيه وعرض الحزمة: 2° شائع، وأقل منه يحتاج تحكمًا أدق. التوزيع بيتحدد بالاتحاد الدولي للاتصالات (ITU) — تسجيل مسبق وحقوق استخدام، وده اللي بيمنع التداخل ويجعل «الموقع» أصلًا تجاريًا.',
    en: 'The geostationary orbit is a single arc whose slots are finite and demanded by every country. Spacing is set by pointing error and beamwidth: 2° is common and tighter spacing needs better control. Allocation is coordinated by the ITU through advance publication and rights of use, which prevents interference and makes a slot a commercial asset.'
  },
  tryThis: { ar: '<b>جرّب:</b> نزّل التباعد لـ 0.5° وشوف عدد المواقع بيقفز لـ 720.', en: '<b>Try this:</b> drop spacing to 0.5° and the count jumps to 720.' },
  model: { ar: 'حساب هندسي بعدد المواقع = 360 ÷ التباعد؛ بدون اعتبار للطلب أو حماية الحواف.', en: 'Geometric count of 360 divided by spacing, ignoring demand and edge protection.' },
  source: { label: 'ITU geostationary orbital slot coordination', url: 'https://en.wikipedia.org/wiki/Geostationary_orbit' },
  ratio: 0.5,
  metrics: [
    { key: 'n', label: { ar: 'عدد المواقع', en: 'Slots' } },
    { key: 'a', label: { ar: 'القوس المتاح', en: 'Arc' }, unit: '°' }
  ],
  controls: [
    { type: 'slider', key: 'sp', label: { ar: 'التباعد بين المواقع', en: 'Slot spacing' }, min: 0.25, max: 5, step: 0.25, value: 2, format: function (x) { return x.toFixed(2) + '°'; } }
  ],
  render: function (v, s, m, api) {
    var n = Math.floor(360 / s.sp);
    var pts = [];
    for (var sp = 0.25; sp <= 5; sp += 0.25) pts.push([sp, Math.floor(360 / sp)]);
    v.plot({
      x: { min: 0, max: 5, label: { ar: 'التباعد (درجة)', en: 'spacing (deg)' } },
      y: { min: 0, max: 1500, label: { ar: 'عدد المواقع', en: 'slots' } },
      series: [{ pts: pts, color: '#f7b23f', width: 2.6 }],
      markers: [{ x: s.sp, y: n, label: { ar: String(n), en: String(n) } }]
    });
    m.n.set(String(n), '');
    m.a.set('360', '°');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('slots = 360 / spacing') + '. الموارد المدارية محدودة، والتنسيق الدولي هو اللي بيحوّل المدار لسوق منظم.',
      '<b>Takeaway:</b> ' + LAB.fx('slots = 360 / spacing') + '. Orbital resource is finite, and international coordination turns the orbit into a regulated market.'));
  }
});
