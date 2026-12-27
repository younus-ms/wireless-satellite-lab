// المحطة 53: السرعة المدارية — v = √(μ/r). كل ما تطلع لفوق، السرعة تقل.
LAB.simple({
  num: 53, id: 'velocity', category: 'orbit',
  title: { ar: 'السرعة المدارية: 7.7 كم/ث في LEO و3.07 في GEO', en: 'Orbital velocity: 7.7 km/s in LEO, 3.07 in GEO' },
  subtitle: { ar: 'المدارات', en: 'Orbits' },
  card: { ar: 'محطة الفضاء بسرعة 7.66 كم/ث: بتلف الأرض في 92 دقيقة.', en: 'The space station runs at 7.66 km/s and circles the Earth in 92 minutes.' },
  fact: {
    ar: 'السرعة المدارية هي السرعة اللي عندها قوة الجذب المركزي تساوي الجذب: v = √(μ/r). في LEO (400 كم) بتكون 7.66 كم/ث — حوالي 27,600 كم/س. في GEO بتقل لـ 3.07 كم/ث لأن نصف القطر أكبر 6.6 مرة. الملاحظة المهمة: الوصول لارتفاع أعلى بيحتاج طاقة أكبر لكن سرعة أقل في المدار — وده مفاجئ لأول مرة.',
    en: 'Orbital velocity is the speed at which centripetal demand equals gravity: v = √(μ/r). At 400 km it is 7.66 km/s, about 27,600 km/h. At GEO it falls to 3.07 km/s because the radius is 6.6 times larger. The counter-intuitive part: climbing higher costs energy but leaves you moving slower in orbit.'
  },
  tryThis: { ar: '<b>جرّب:</b> اطلع من 400 لـ 35,786 كم وشوف السرعة بتنزل من 7.66 لـ 3.07 كم/ث.', en: '<b>Try this:</b> climb from 400 to 35,786 km and watch speed fall from 7.66 to 3.07 km/s.' },
  model: { ar: 'مدار دائري حول أرض كروية بدون سحب هواء؛ السحب بيخصم في LEO الحقيقي.', en: 'A circular orbit around a spherical Earth with no drag; real LEO loses energy to drag.' },
  source: { label: 'Orbital speed — v = √(μ/r)', url: 'https://en.wikipedia.org/wiki/Orbital_speed' },
  ratio: 0.54,
  metrics: [
    { key: 'v', label: { ar: 'السرعة المدارية', en: 'Orbital speed' }, unit: 'km/s' },
    { key: 't', label: { ar: 'الدورة', en: 'Period' }, unit: 'min' },
    { key: 'kmh', label: { ar: 'بالكيلومتر/ساعة', en: 'km/h' }, unit: 'km/h' }
  ],
  controls: [
    { type: 'slider', key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, min: 200, max: 40000, step: 50, value: 400, format: function (x) { return LAB.fmt(x) + ' km'; } }
  ],
  render: function (v, s, m, api) {
    var MU = 398600.4418, RE = 6371;
    var r = RE + s.alt;
    var vel = Math.sqrt(MU / r);
    var T = 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / MU);
    var pts = [];
    for (var a = 200; a <= 40000; a += 100) pts.push([a, Math.sqrt(MU / (RE + a))]);
    v.plot({
      x: { min: 0, max: 40000, label: { ar: 'الارتفاع (كم)', en: 'altitude (km)' } },
      y: { min: 0, max: 8, label: { ar: 'السرعة (كم/ث)', en: 'speed (km/s)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.alt, y: vel, label: { ar: vel.toFixed(2) + ' km/s', en: vel.toFixed(2) + ' km/s' } }],
      vlines: [{ x: 35786, label: { ar: 'GEO', en: 'GEO' }, color: 'rgba(247,178,63,.8)' }]
    });
    m.v.set(vel.toFixed(2), 'km/s');
    m.t.set((T / 60).toFixed(1), 'min');
    m.kmh.set(LAB.fmt(Math.round(vel * 3600)), 'km/h');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('v = √(μ/r)') + '. السرعة بتقل مع الارتفاع، والدورة بتزيد: LEO سريع وقريب، GEO بطيء وبعيد وثابت في السماء.',
      '<b>Takeaway:</b> ' + LAB.fx('v = √(μ/r)') + '. Speed falls with altitude while the period grows: LEO is fast and close, GEO slow, distant and fixed in the sky.'));
  }
});
