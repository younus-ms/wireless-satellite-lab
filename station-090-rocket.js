// المحطة 90: معادلة الصاروخ — Δv = ve·ln(m0/mf)، والكتلة الأولية بتنمو أُسّيًا.
LAB.simple({
  num: 90, id: 'rocket', category: 'orbit',
  title: { ar: 'معادلة الصاروخ: الكتلة بتنمو أُسّيًا', en: 'The rocket equation: mass grows exponentially' },
  subtitle: { ar: 'الإطلاق', en: 'Launch' },
  card: { ar: 'Δv 9.4 كم/ث للوصول لمدار منخفض، بسرعة عادم 4.5 كم/ث = نسبة كتلة 8:1.', en: '9.4 km/s to reach low orbit at 4.5 km/s exhaust speed needs a mass ratio of 8:1.' },
  fact: {
    ar: 'كل زيادة في Δv بتكلّف كتلة وقود بنسبة أسّية: m0/mf = e^(Δv/ve). عشان كده الصواريخ بتتقسّم لمراحل: نرمي الخزانات الفارغة فيقل mf المطلوب. وده كمان سبب إن إعادة استخدام المرحلة الأولى بتغيّر الاقتصاد كله.',
    en: 'Every increment of Δv costs propellant mass exponentially: m0/mf = e^(Δv/ve). That is why rockets stage: dropping empty tanks lowers the required mass ratio, and why reusing a first stage changes the economics.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد Δv لـ 12 كم/ث وشوف النسبة بتقفز لـ 14:1.', en: '<b>Try this:</b> raise Δv to 12 km/s and the ratio jumps to 14:1.' },
  model: { ar: 'دفعة واحدة بدون مراحل وبدون جاذبية أو سحب؛ سرعة عادم 4.5 كم/ث.', en: 'A single stage with no gravity or drag losses; exhaust velocity 4.5 km/s.' },
  source: { label: 'Tsiolkovsky rocket equation', url: 'https://en.wikipedia.org/wiki/Tsiolkovsky_rocket_equation' },
  ratio: 0.5,
  metrics: [
    { key: 'r', label: { ar: 'نسبة الكتلة', en: 'Mass ratio' }, unit: '×' },
    { key: 'p', label: { ar: 'نسبة الوقود', en: 'Propellant share' }, unit: '%' }
  ],
  controls: [
    { type: 'slider', key: 'dv', label: { ar: 'Δv المطلوب', en: 'Required Δv' }, min: 2, max: 14, step: 0.1, value: 9.4, format: function (x) { return x.toFixed(1) + ' km/s'; } }
  ],
  render: function (v, s, m, api) {
    var ve = 4.5, ratio = Math.exp(s.dv / ve);
    var pts = [];
    for (var d = 2; d <= 14; d += 0.1) pts.push([d, Math.exp(d / ve)]);
    v.plot({
      x: { min: 0, max: 14, label: { ar: 'Δv (كم/ث)', en: 'Δv (km/s)' } },
      y: { min: 1, max: 25, log: true, label: { ar: 'نسبة الكتلة', en: 'mass ratio' } },
      series: [{ pts: pts, color: '#f7b23f', width: 2.6 }],
      markers: [{ x: s.dv, y: ratio, label: { ar: ratio.toFixed(1) + '×', en: ratio.toFixed(1) + '×' } }]
    });
    m.r.set(ratio.toFixed(1), '×');
    m.p.set((100 * (1 - 1 / ratio)).toFixed(1), '%');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('m0/mf = e^(Δv/ve)') + '. الوصول للمدار بيستهلك معظم كتلة الصاروخ، وده اللي بيفسّر التقسيم للمراحل وإعادة الاستخدام.',
      '<b>Takeaway:</b> ' + LAB.fx('m0/mf = e^(Δv/ve)') + '. Reaching orbit consumes most of the rocket’s mass, which explains staging and reusability.'));
  }
});
