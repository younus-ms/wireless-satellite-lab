// المحطة 34: تلاشي رايلي — توزيع رايلي لسعة الإشارة في بيئة متعددة المسارات،
// واحتمال الانقطاع من دالة التوزيع، وتحسّن التنويع بمستقبلين.
LAB.simple({
  num: 34, id: 'rayleigh', category: 'antenna',
  title: { ar: 'تلاشي رايلي: ليه الإشارة بتختفي فجأة', en: 'Rayleigh fading: why the signal vanishes' },
  subtitle: { ar: 'الانتشار', en: 'Propagation' },
  card: { ar: 'هبوط 20 dB تحت المتوسط يحصل 1% من الوقت — وده اللي بيحدد هامش التصميم.', en: 'A 20 dB fade below the mean happens 1% of the time, and that sets the design margin.' },
  fact: {
    ar: 'في المدينة من غير خط نظر، الإشارة بتوصل من مسارات كتير متفرقة، ومجموعها بيبقى متغيّر عشوائي بسعة بتتبع توزيع رايلي. معنى ده إن الانخفاضات العميقة مش نادرة: 20 dB تحت المتوسط بيحصل 1% من الوقت، و30 dB بيحصل 0.1%. عشان كده التصميم بياخد «هامش تلاشي»، والتنويع (هوائيين أو مستقبلين) بيحسّن الاحتمال لأنه بيحتاج الاتنين يسقطوا مع بعض.',
    en: 'Without line of sight the signal arrives over many scattered paths, and their sum is a random variable whose amplitude follows a Rayleigh distribution. Deep fades are therefore not rare: 20 dB below the mean happens 1% of the time and 30 dB happens 0.1%. Design takes a fade margin, and diversity (two antennas or receivers) improves the odds because both branches must fade together.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي الهبوط 25 dB وقارن احتمال الانقطاع بحالة التنويع.', en: '<b>Try this:</b> set a 25 dB fade and compare outage with the two-branch diversity case.' },
  model: { ar: 'رايلي مستقل لكل لحظة بدون ارتباط زمني أو توجيه (لا يوجد خط نظر)؛ التنويع بفرعين مستقلين تمامًا.', en: 'Independent Rayleigh per instant with no time correlation or direct path; the two diversity branches are fully independent.' },
  source: { label: 'Rayleigh fading — CDF 1 − exp(−r²/2σ²)', url: 'https://en.wikipedia.org/wiki/Rayleigh_fading' },
  ratio: 0.54,
  metrics: [
    { key: 'p', label: { ar: 'احتمال الانقطاع', en: 'Outage probability' } },
    { key: 'pd', label: { ar: 'مع تنويع فرعين', en: 'Two-branch diversity' } },
    { key: 'imp', label: { ar: 'التحسّن', en: 'Improvement' }, unit: '×' }
  ],
  controls: [
    { type: 'slider', key: 'fd', label: { ar: 'الهبوط تحت المتوسط', en: 'Fade below mean' }, min: 0, max: 40, step: 0.5, value: 20, format: function (x) { return '−' + x.toFixed(1) + ' dB'; } }
  ],
  render: function (v, s, m, api) {
    var x = Math.pow(10, -s.fd / 20);
    function pOut(dB, div) {
      var xx = Math.pow(10, -dB / 20), p = 1 - Math.exp(-xx * xx);
      return div === 2 ? p * p : p;
    }
    var p = pOut(s.fd, 1), p2 = pOut(s.fd, 2);
    var s1 = [], s2 = [];
    for (var d = 0; d <= 40; d += 0.5) { s1.push([d, pOut(d, 1) * 100]); s2.push([d, pOut(d, 2) * 100]); }
    v.plot({
      x: { min: 0, max: 40, label: { ar: 'الهبوط تحت المتوسط (dB)', en: 'fade below mean (dB)' } },
      y: { min: 0.0001, max: 100, log: true, label: { ar: 'احتمال الانقطاع (%)', en: 'outage probability (%)' } },
      series: [
        { pts: s1, color: '#ef6472', width: 2.2, label: { ar: 'هوائي واحد', en: 'single antenna' } },
        { pts: s2, color: '#5bd97a', width: 2.2, label: { ar: 'تنويع فرعين', en: 'two branches' } }
      ],
      markers: [{ x: s.fd, y: p * 100, label: { ar: (p * 100).toFixed(2) + '%', en: (p * 100).toFixed(2) + '%' } }]
    });
    m.p.set((p * 100).toFixed(2), '%');
    m.pd.set((p2 * 100).toFixed(3), '%');
    m.imp.set(p > 0 ? LAB.fmt(Math.round(p / Math.max(p2, 1e-12))) : '—', '×');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('P(R < r) = 1 − e^(−r²/2σ²)') + '. احتمالية الانقطاع بتقل أُسّيًا مع الهامش، والتنويع بيحوّل الاحتمال لتربيعي — وده أرخص من زيادة القدرة.',
      '<b>Takeaway:</b> ' + LAB.fx('P(R < r) = 1 − e^(−r²/2σ²)') + '. Outage falls exponentially with margin, and diversity squares the probability, which is cheaper than more power.'));
  }
});
