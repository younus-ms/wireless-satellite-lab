// المحطة 54: سرعة الإفلات — vesc = √(2μ/r) = √2 × السرعة المدارية.
// الفرق بين «يدور» و«يهرب» هو عامل جذر 2 فقط.
LAB.simple({
  num: 54, id: 'escape', category: 'orbit',
  title: { ar: 'الإفلات: جذر 2 يفصلك عن الفضاء', en: 'Escape: a factor of √2 from orbit to infinity' },
  subtitle: { ar: 'المدارات', en: 'Orbits' },
  card: { ar: 'في LEO: 7.66 كم/ث للدوران و10.83 للهروب — فرق 3.2 كم/ث فقط.', en: 'In LEO: 7.66 km/s to orbit, 10.83 to escape, only 3.2 km/s apart.' },
  fact: {
    ar: 'سرعة الإفلات هي السرعة اللي عندها الطاقة الكلية (حركية + جهد) تساوي صفر، فالمركبة تفضل ماشية للما لا نهاية: vesc = √(2μ/r). وهي دايمًا أكبر من السرعة المدارية بجذر 2، أي 41%. عشان كده الهروب من الأرض أصعب شوية من الوصول للمدار، لكن الفرق مش كبير — والمشكلة الحقيقية في الطاقة والوقود مش في الرقم نفسه.',
    en: 'Escape velocity is the speed at which total energy, kinetic plus potential, is zero, so the vehicle coasts to infinity: vesc = √(2μ/r). It is always √2, about 41%, above circular velocity. Leaving Earth is therefore only somewhat harder than reaching orbit, and the real difficulty is energy and propellant rather than the number itself.'
  },
  tryThis: { ar: '<b>جرّب:</b> قارن عند ارتفاع 400 كم: الفرق 3.2 كم/ث بس، لكنه يمثل طاقة كبيرة.', en: '<b>Try this:</b> at 400 km the difference is 3.2 km/s, which is still a large amount of energy.' },
  model: { ar: 'أرض كروية بدون غلاف جوي أو دوران؛ الإفلات من نقطة ساكنة بالنسبة للأرض.', en: 'A spherical Earth with no atmosphere or rotation; escape computed from rest relative to Earth.' },
  source: { label: 'Escape velocity — vesc = √(2μ/r)', url: 'https://en.wikipedia.org/wiki/Escape_velocity' },
  ratio: 0.54,
  metrics: [
    { key: 've', label: { ar: 'سرعة الإفلات', en: 'Escape speed' }, unit: 'km/s' },
    { key: 'vc', label: { ar: 'السرعة المدارية', en: 'Circular speed' }, unit: 'km/s' },
    { key: 'd', label: { ar: 'الفرق', en: 'Difference' }, unit: 'km/s' }
  ],
  controls: [
    { type: 'slider', key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, min: 0, max: 40000, step: 50, value: 400, format: function (x) { return LAB.fmt(x) + ' km'; } }
  ],
  render: function (v, s, m, api) {
    var MU = 398600.4418, RE = 6371, r = RE + s.alt;
    var vc = Math.sqrt(MU / r), ve = Math.sqrt(2 * MU / r);
    var s1 = [], s2 = [];
    for (var a = 0; a <= 40000; a += 200) {
      s1.push([a, Math.sqrt(MU / (RE + a))]);
      s2.push([a, Math.sqrt(2 * MU / (RE + a))]);
    }
    v.plot({
      x: { min: 0, max: 40000, label: { ar: 'الارتفاع (كم)', en: 'altitude (km)' } },
      y: { min: 0, max: 12, label: { ar: 'السرعة (كم/ث)', en: 'speed (km/s)' } },
      series: [
        { pts: s1, color: '#37d6c2', width: 2.2, label: { ar: 'مدار دائري', en: 'circular' } },
        { pts: s2, color: '#ef6472', width: 2.2, label: { ar: 'إفلات', en: 'escape' } }
      ],
      markers: [{ x: s.alt, y: ve, label: { ar: ve.toFixed(2) + ' km/s', en: ve.toFixed(2) + ' km/s' } }]
    });
    m.ve.set(ve.toFixed(2), 'km/s');
    m.vc.set(vc.toFixed(2), 'km/s');
    m.d.set((ve - vc).toFixed(2), 'km/s');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('vesc = √2 · vcirc') + '. الهروب مش ضعف الطاقة المدارية بل ضعفها بالظبط: الطاقة الحركية عند الإفلات = ضعف الطاقة المدارية.',
      '<b>Takeaway:</b> ' + LAB.fx('vesc = √2 · vcirc') + '. Escape needs exactly twice the orbital kinetic energy, not twice the speed.'));
  }
});
