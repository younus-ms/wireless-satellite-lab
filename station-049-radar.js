// المحطة 49: معادلة الرادار — القدرة المرتدة تتناسب مع 1/R⁴، والمدى الأقصى
// من معادلة الرادار الكلاسيكية Rmax = (Pt G² λ² σ / ((4π)³ Pmin))^¼.
LAB.simple({
  num: 49, id: 'radar', category: 'radar',
  title: { ar: 'معادلة الرادار: القدرة بترجع بقوة رابعة', en: 'The radar equation: power returns as the fourth power' },
  subtitle: { ar: 'الرادار', en: 'Radar' },
  card: { ar: 'مضاعفة المدى محتاجة 16 ضعف القدرة — لأن الإشارة بتروح وترجع وتتشتت.', en: 'Doubling the range needs sixteen times the power: the signal goes out, scatters and comes back.' },
  fact: {
    ar: 'الرادار بيبعت نبضة، جزء صغير منها بيترد من الهدف (حسب مقطعه الراداري σ)، وجزء أصغر بيرجع للهوائي. الفقد في الاتجاهين = مربّع الفقد في اتجاه واحد، فالقدرة المرتدة بتتناسب مع 1/R⁴ — وده أشد من أي وصلة عادية (1/R²). عشان كده مدى الرادار بيتحسن ببطء شديد مع القدرة: مضاعفة المدى محتاجة 16 ضعف قدرة أو 4 أضعاف في مكتسب الهوائي.',
    en: 'A radar sends a pulse, a small part scatters back from the target according to its radar cross-section, and a smaller part returns to the antenna. Loss applies in both directions, so received power falls as 1/R⁴, far steeper than an ordinary link’s 1/R². Range therefore improves slowly with power: doubling it needs sixteen times the power or four times the antenna gain.'
  },
  tryThis: { ar: '<b>جرّب:</b> ضاعف القدرة وشوف المدى بيزيد 19% بس.', en: '<b>Try this:</b> double the power and watch range rise by only 19%.' },
  model: { ar: 'هدف نقطي بمقطع ثابت، مسار حر، بدون فقد جوي أو تضاريس أو ضوضاء حرارية مفصّلة (Pmin تعبير عنها).', en: 'A point target of fixed cross-section on a clear path, with no atmospheric loss, terrain or detailed thermal noise (Pmin stands in for it).' },
  source: { label: 'Radar equation — Rmax ∝ (Pt G² λ² σ / Pmin)^¼', url: 'https://en.wikipedia.org/wiki/Radar_equation' },
  ratio: 0.54,
  metrics: [
    { key: 'rmax', label: { ar: 'المدى الأقصى', en: 'Max range' }, unit: 'km' },
    { key: 'pr', label: { ar: 'القدرة عند 10 كم', en: 'Power at 10 km' }, unit: 'dBm' },
    { key: 'p4', label: { ar: 'ثمن مضاعفة المدى', en: 'Cost to double range' }, unit: '×' }
  ],
  controls: [
    { type: 'slider', key: 'pt', label: { ar: 'قدرة الإرسال', en: 'Transmit power' }, min: 1, max: 1000, step: 1, value: 100, format: function (x) { return LAB.fmt(x) + ' W'; } },
    { type: 'slider', key: 'g', label: { ar: 'مكتسب الهوائي', en: 'Antenna gain' }, min: 10, max: 50, step: 1, value: 35, format: function (x) { return x + ' dBi'; } },
    { type: 'slider', key: 'sig', label: { ar: 'المقطع الراداري', en: 'Radar cross-section' }, min: 0.01, max: 10, step: 0.01, value: 1, format: function (x) { return x.toFixed(2) + ' m²'; } },
    { type: 'slider', key: 'pmin', label: { ar: 'أقل قدرة مكتشفة', en: 'Minimum detectable' }, min: -130, max: -80, step: 1, value: -110, format: function (x) { return x + ' dBm'; } },
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 1, max: 10, step: 0.1, value: 3, format: function (x) { return x.toFixed(1) + ' GHz'; } }
  ],
  render: function (v, s, m, api) {
    var lam = 299792458 / (s.f * 1e9);
    var ptW = s.pt, gLin = Math.pow(10, s.g / 10), pminW = Math.pow(10, (s.pmin - 30) / 10);
    var rmax = Math.pow(ptW * gLin * gLin * lam * lam * s.sig / (Math.pow(4 * Math.PI, 3) * pminW), 0.25);
    function prAt(Rm) { return 10 * Math.log10(ptW * gLin * gLin * lam * lam * s.sig / (Math.pow(4 * Math.PI, 3) * Math.pow(Rm, 4))) + 30; }
    var pts = [];
    for (var e = 1; e <= 5.7; e += 0.02) pts.push([Math.pow(10, e) / 1000, prAt(Math.pow(10, e))]);
    v.plot({
      x: { min: 1, max: 500000, log: true, label: { ar: 'المسافة (كم)', en: 'range (km)' } },
      y: { min: -170, max: -40, label: { ar: 'القدرة المرتدة (dBm)', en: 'returned power (dBm)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.4, fill: 'rgba(55,214,194,.15)' }],
      hlines: [{ y: s.pmin, color: 'rgba(239,100,114,.7)', label: { ar: 'حد الاكتشاف', en: 'detection floor' } }],
      markers: [{ x: rmax / 1000, y: s.pmin, label: { ar: (rmax / 1000).toFixed(1) + ' km', en: (rmax / 1000).toFixed(1) + ' km' } }]
    });
    m.rmax.set((rmax / 1000).toFixed(1), 'km');
    m.pr.set(prAt(10000).toFixed(1), 'dBm');
    m.p4.set('16', '×');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('Rmax ∝ (Pt G² λ² σ / Pmin)^¼') + '. لأن القدرة بترجع بـ 1/R⁴، مضاعفة المدى محتاجة 16 ضعف قدرة — عشان كده الرادارات بتكبر الهوائي وتقلّل الضوضاء بدل زيادة القدرة.',
      '<b>Takeaway:</b> ' + LAB.fx('Rmax ∝ (Pt G² λ² σ / Pmin)^¼') + '. Because returned power goes as 1/R⁴, doubling range needs sixteen times the power, which is why radars grow antennas and cut noise instead of adding watts.'));
  }
});
