// المحطة 55: من الدورة للارتفاع — a = (μ(T/2π)²)^⅓، والارتفاع = a − R_E.
// أي دورة تختارها ليها ارتفاع واحد فقط.
LAB.simple({
  num: 55, id: 'altperiod', category: 'orbit',
  title: { ar: 'اختر الدورة… والارتفاع بيتحدد', en: 'Pick a period… and the altitude is decided' },
  subtitle: { ar: 'المدارات', en: 'Orbits' },
  card: { ar: 'دورة 90 دقيقة = 282 كم، ودورة 24 ساعة = 35,786 كم بالظبط.', en: 'A 90-minute period means 282 km; 24 hours means exactly 35,786 km.' },
  fact: {
    ar: 'لو محتاج القمر يعدّي فوق نفس المنطقة كل ساعة، أو يفضل ثابت في السماء، فالدورة هي قرارك الأول — والارتفاع بيتبعها بالضرورة. a = (μ(T/2π)²)^⅓. الدورة 90 دقيقة تعني مدار منخفض جدًا (282 كم) وسحب هواء قوي، والدورة 12 ساعة تعني 20,200 كم (مدار GPS)، والدورة اليوم الفلكي تعني 35,786 كم (GEO).',
    en: 'If a satellite must pass over the same region hourly, or hang fixed in the sky, the period is your first decision and altitude follows: a = (μ(T/2π)²)^⅓. A 90-minute period means a very low 282 km orbit with strong drag, twelve hours means 20,200 km (GPS), and one sidereal day means 35,786 km (GEO).'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي الدورة 1,436 دقيقة (يوم فلكي) وشوف الارتفاع بيقف عند 35,786 كم.', en: '<b>Try this:</b> set 1,436 minutes (one sidereal day) and watch altitude settle at 35,786 km.' },
  model: { ar: 'مدار دائري، أرض كروية، بدون سحب أو اضطرابات؛ اليوم الفلكي 86,164 ثانية.', en: 'A circular orbit around a spherical Earth with no drag or perturbations; the sidereal day is 86,164 s.' },
  source: { label: 'Orbital period ↔ semi-major axis (Kepler III)', url: 'https://en.wikipedia.org/wiki/Orbital_period' },
  ratio: 0.54,
  metrics: [
    { key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, unit: 'km' },
    { key: 'a', label: { ar: 'نصف المحور', en: 'Semi-major axis' }, unit: 'km' },
    { key: 'v', label: { ar: 'السرعة', en: 'Speed' }, unit: 'km/s' }
  ],
  controls: [
    { type: 'slider', key: 't', label: { ar: 'الدورة المطلوبة', en: 'Desired period' }, min: 88, max: 1500, step: 1, value: 92, format: function (x) { return LAB.fmt(x) + ' min'; } }
  ],
  render: function (v, s, m, api) {
    var MU = 398600.4418, RE = 6371;
    var T = s.t * 60;
    var a = Math.pow(MU * Math.pow(T / (2 * Math.PI), 2), 1 / 3);
    var alt = a - RE;
    var pts = [];
    for (var t = 88; t <= 1500; t += 5) {
      var aa = Math.pow(MU * Math.pow(t * 60 / (2 * Math.PI), 2), 1 / 3);
      pts.push([t, Math.max(aa - RE, 0)]);
    }
    v.plot({
      x: { min: 0, max: 1500, label: { ar: 'الدورة (دقيقة)', en: 'period (minutes)' } },
      y: { min: 0, max: 40000, label: { ar: 'الارتفاع (كم)', en: 'altitude (km)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.t, y: alt, label: { ar: LAB.fmt(Math.round(alt)) + ' km', en: LAB.fmt(Math.round(alt)) + ' km' } }],
      vlines: [{ x: 1436, label: { ar: 'يوم فلكي', en: 'sidereal day' }, color: 'rgba(247,178,63,.8)' }]
    });
    m.alt.set(LAB.fmt(Math.round(alt)), 'km');
    m.a.set(LAB.fmt(Math.round(a)), 'km');
    m.v.set(Math.sqrt(MU / a).toFixed(2), 'km/s');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('a = (μ(T/2π)²)^⅓') + '. الدورة والارتفاع وجهان لعملة واحدة؛ تختار واحدة والتانية بتيجي معاها، ومعاها السرعة والتغطية والتأخير.',
      '<b>Takeaway:</b> ' + LAB.fx('a = (μ(T/2π)²)^⅓') + '. Period and altitude are one choice: pick either and the other arrives with its speed, coverage and delay.'));
  }
});
