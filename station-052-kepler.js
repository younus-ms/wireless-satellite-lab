// المحطة 52: قانون كبلر الثالث — T² = 4π²a³/μ. الرسم للدورة مقابل نصف المحور
// الكبير مع علامات LEO وGEO ومولنيا.
LAB.simple({
  num: 52, id: 'kepler', category: 'orbit',
  title: { ar: 'كبلر: الدورة بتتحدد بنصف المحور الكبير', en: 'Kepler: the period follows the semi-major axis' },
  subtitle: { ar: 'المدارات', en: 'Orbits' },
  card: { ar: 'مضاعفة نصف المحور بتضاعف الدورة 2.83 مرة — علاقة أُس 3/2.', en: 'Doubling the semi-major axis multiplies the period by 2.83: a 3/2 power law.' },
  fact: {
    ar: 'قانون كبلر الثالث بيقول إن مربع الدورة يتناسب مع مكعب نصف المحور الكبير: T² = 4π²a³/μ. العلاقة دي بتحدد كل شيء في تخطيط الأقمار: عايز دورة 12 ساعة؟ يبقى نصف المحور 26,560 كم. عايز دورة يوم؟ 42,164 كم. وهي كمان سبب إن الأقمار البعيدة بتتحرك ببطء في السماء.',
    en: 'Kepler’s third law says the square of the period scales with the cube of the semi-major axis: T² = 4π²a³/μ. That single relation drives constellation planning: want a 12-hour orbit? The semi-major axis is 26,560 km. Want a day? 42,164 km. It is also why distant satellites crawl across the sky.'
  },
  tryThis: { ar: '<b>جرّب:</b> ضاعف a من 7,000 لـ 14,000 كم وشوف الدورة بتتضاعف 2.83 مرة.', en: '<b>Try this:</b> double a from 7,000 to 14,000 km and watch the period grow 2.83 times.' },
  model: { ar: 'مدار دائري (a = نصف القطر) حول أرض نقطية كتلتها كتلة الأرض؛ التوقيت بثانية.', en: 'A circular orbit (a = radius) around a point Earth of Earth’s mass; timing in seconds.' },
  source: { label: 'Kepler’s third law — T² = 4π²a³/μ, μ = 398,600 km³/s²', url: 'https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion' },
  ratio: 0.54,
  metrics: [
    { key: 't', label: { ar: 'الدورة', en: 'Period' }, unit: 'min' },
    { key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, unit: 'km' },
    { key: 'k', label: { ar: 'T²/a³', en: 'T²/a³' }, unit: 's²/km³' }
  ],
  controls: [
    { type: 'slider', key: 'a', label: { ar: 'نصف المحور الكبير', en: 'Semi-major axis' }, min: 6600, max: 50000, step: 10, value: 6771, format: function (x) { return LAB.fmt(x) + ' km'; } }
  ],
  render: function (v, s, m, api) {
    var MU = 398600.4418, RE = 6371;
    function period(a) { return 2 * Math.PI * Math.sqrt(Math.pow(a, 3) / MU); }
    var T = period(s.a);
    var pts = [];
    for (var a = 6600; a <= 50000; a += 100) pts.push([a, period(a) / 60]);
    v.plot({
      x: { min: 6000, max: 50000, label: { ar: 'نصف المحور الكبير (كم)', en: 'semi-major axis (km)' } },
      y: { min: 0, max: 1600, label: { ar: 'الدورة (دقيقة)', en: 'period (minutes)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.a, y: T / 60, label: { ar: (T / 60).toFixed(1) + ' min', en: (T / 60).toFixed(1) + ' min' } }],
      vlines: [
        { x: 6771, label: { ar: 'LEO', en: 'LEO' }, color: 'rgba(91,217,122,.7)' },
        { x: 26560, label: { ar: 'GPS 12h', en: 'GPS 12h' }, color: 'rgba(154,140,248,.7)' },
        { x: 42164, label: { ar: 'GEO', en: 'GEO' }, color: 'rgba(247,178,63,.8)' }
      ]
    });
    m.t.set((T / 60).toFixed(1), 'min');
    m.alt.set(LAB.fmt(s.a - RE), 'km');
    m.k.set((T * T / Math.pow(s.a, 3) * 1e4).toFixed(2), '×10⁻⁴');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('T = 2π√(a³/μ)') + '. العلاقة أُس 3/2: المسافة البعيدة بتكلّف زمنًا طويلًا، وده اللي بيخلي GEO ممكن وLEO سريع.',
      '<b>Takeaway:</b> ' + LAB.fx('T = 2π√(a³/μ)') + '. A 3/2 power law: distance costs time, which is what makes GEO possible and LEO fast.'));
  }
});
