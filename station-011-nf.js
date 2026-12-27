// المحطة 11: رقم الضوضاء لسلسلة (Friis) — NF_total = NF1 + (NF2−1)/G1 + ...
// المرحلة الأولى هي اللي بتحدد الأداء، وده اللي بيفسّر ليه LNA بييجي أول حاجة.
LAB.simple({
  num: 11, id: 'nf', category: 'capacity',
  title: { ar: 'رقم الضوضاء: المرحلة الأولى هي اللي بتحكم', en: 'Noise figure: the first stage rules' },
  subtitle: { ar: 'السعة والضوضاء', en: 'Capacity & noise' },
  card: { ar: 'مكبّر أول برقم ضوضاء 1 dB ومكتسب 20 dB بيخفّي ضوضاء المرحلة التانية 20 dB.', en: 'A first stage with 1 dB noise figure and 20 dB gain buries the second stage’s noise 20 dB deep.' },
  fact: {
    ar: 'لما بتوصل مرحلتين، الضوضاء الكلية مش متوسط: ضوضاء المرحلة التانية بتتقسم على مكتسب الأولى. عشان كده أول مكبّر (LNA) لازم رقم ضوضاءه واطي ومكتسبه عالي، وبعده أي مرحلة تانية ضوضاءها مش فارقة. المعادلة: NF = NF1 + (NF2−1)/G1 بالنسب الخطية.',
    en: 'Cascaded stages do not average their noise: the second stage’s noise is divided by the first stage’s gain. So the first amplifier (the LNA) must have low noise figure and high gain, and after that later stages barely matter. In linear terms NF = NF1 + (NF2−1)/G1.'
  },
  tryThis: { ar: '<b>جرّب:</b> نزّل مكتسب المرحلة الأولى لـ 0 dB وشوف رقم الضوضاء الكلي بيقفز.', en: '<b>Try this:</b> drop the first-stage gain to 0 dB and watch the total noise figure jump.' },
  model: { ar: 'مرحلتان فقط، مطابقة مثالية، وضوضاء حرارية عند 290 كلفن؛ مفيش فقد كابل قبل المكبّر.', en: 'Two stages only, perfect matching, thermal noise at 290 K; no cable loss ahead of the amplifier.' },
  source: { label: 'Friis noise formula for cascaded stages', url: 'https://en.wikipedia.org/wiki/Noise_figure' },
  ratio: 0.5,
  metrics: [
    { key: 'tot', label: { ar: 'رقم الضوضاء الكلي', en: 'Total NF' }, unit: 'dB' },
    { key: 'add', label: { ar: 'إضافة المرحلة 2', en: 'stage 2 adds' }, unit: 'dB' },
    { key: 'deg', label: { ar: 'التدهور عن المرحلة 1', en: 'degradation' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'nf1', label: { ar: 'رقم ضوضاء المرحلة 1', en: 'Stage 1 NF' }, min: 0, max: 8, step: 0.1, value: 1, format: function (x) { return x.toFixed(1) + ' dB'; } },
    { type: 'slider', key: 'g1', label: { ar: 'مكتسب المرحلة 1', en: 'Stage 1 gain' }, min: 0, max: 30, step: 1, value: 20, format: function (x) { return x + ' dB'; } },
    { type: 'slider', key: 'nf2', label: { ar: 'رقم ضوضاء المرحلة 2', en: 'Stage 2 NF' }, min: 0, max: 15, step: 0.5, value: 10, format: function (x) { return x + ' dB'; } }
  ],
  render: function (v, s, m, api) {
    function lin(nf) { return Math.pow(10, nf / 10); }
    function db(x) { return 10 * Math.log10(x); }
    var g1 = lin(s.g1);
    var total = db(lin(s.nf1) + (lin(s.nf2) - 1) / g1);
    var pts = [];
    for (var g = 0; g <= 30; g += 0.5) pts.push([g, db(lin(s.nf1) + (lin(s.nf2) - 1) / lin(g))]);
    v.plot({
      x: { min: 0, max: 30, label: { ar: 'مكتسب المرحلة الأولى (dB)', en: 'stage 1 gain (dB)' } },
      y: { min: 0, max: Math.max(total, s.nf2) + 4, label: { ar: 'رقم الضوضاء الكلي (dB)', en: 'total NF (dB)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.4, fill: 'rgba(55,214,194,.18)', label: { ar: 'الكلي', en: 'cascade' } }],
      hlines: [
        { y: s.nf1, color: 'rgba(91,217,122,.8)', label: { ar: 'المرحلة 1', en: 'stage 1' } },
        { y: s.nf2, color: 'rgba(239,100,114,.7)', label: { ar: 'المرحلة 2', en: 'stage 2' } }
      ],
      markers: [{ x: s.g1, y: total, label: { ar: total.toFixed(2) + ' dB', en: total.toFixed(2) + ' dB' } }]
    });
    m.tot.set(total.toFixed(2), 'dB');
    m.add.set((total - s.nf1).toFixed(2), 'dB');
    m.deg.set((10 * Math.log10(lin(total) / lin(s.nf1))).toFixed(2), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('NF = NF1 + (NF2−1)/G1') + ' — مكتسب المرحلة الأولى بيقسّم ضوضاء اللي بعدها. عشان كده الهوائي بيتوصل بأقصر كابل بأول مكبّر.',
      '<b>Takeaway:</b> ' + LAB.fx('NF = NF1 + (NF2−1)/G1') + ': first-stage gain divides the noise of everything after it. That is why the antenna feeds the first amplifier through the shortest cable.'));
  }
});
