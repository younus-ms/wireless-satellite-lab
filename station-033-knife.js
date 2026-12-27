// المحطة 33: فقد الانحراف الحاد (knife-edge) بمعادلة ITU-R P.526،
// والمعامل ν = h√(2/λ(1/d₁+1/d₂)). عند ν=0 الفقد 6 dB.
LAB.simple({
  num: 33, id: 'knife', category: 'antenna',
  title: { ar: 'الانحراف الحاد: العائق بياكل من الإشارة', en: 'Knife-edge diffraction: the obstacle takes its cut' },
  subtitle: { ar: 'الانتشار', en: 'Propagation' },
  card: { ar: 'عائق عند حد النظر بالظبط = 6 dB. تحت الخط بـ 0.6 من نصف قطر فرينل = صفر تقريبًا.', en: 'An obstacle exactly at the line of sight costs 6 dB; 0.6 Fresnel radii below it costs almost nothing.' },
  fact: {
    ar: 'لما حافة حادة تقطع المسار، الموجة بتتلوي حولها (انحراف) والقدرة عند المستقبل بتقل. المعامل ν بيقيس قد إيه الحافة داخلة في منطقة فرينل: ν سالب = الحافة تحت خط النظر والفقد صفر تقريبًا، ν = 0 = الحافة على الخط والفقد 6 dB، وكل زيادة 1 في ν بتضيف فقد أكبر. المعادلة المستخدمة هي معادلة ITU-R P.526 القياسية.',
    en: 'When a sharp edge cuts the path, the wave bends around it and received power drops. The parameter ν measures how far the edge intrudes into the Fresnel zone: negative ν means the edge is below the line of sight with almost no loss, ν = 0 means grazing with 6 dB, and each unit of ν adds more. The formula used is the standard ITU-R P.526 one.'
  },
  tryThis: { ar: '<b>جرّب:</b> حرّك الحافة من −10 لـ +10 متر وشوف الفقد بيتحرك من صفر لـ 20 dB.', en: '<b>Try this:</b> move the edge from −10 m to +10 m and watch loss go from zero to 20 dB.' },
  model: { ar: 'حافة حادة مثالية بدون سماكة أو نباتات أو انعكاسات؛ المسار أرضي مستوٍ ومسافات متساوية.', en: 'An ideal sharp edge with no thickness, vegetation or reflections; flat ground and equal path segments.' },
  source: { label: 'ITU-R P.526 — diffraction over a single knife edge', url: 'https://en.wikipedia.org/wiki/Knife-edge_effect' },
  ratio: 0.54,
  metrics: [
    { key: 'nu', label: { ar: 'المعامل ν', en: 'Parameter ν' } },
    { key: 'loss', label: { ar: 'فقد الانحراف', en: 'Diffraction loss' }, unit: 'dB' },
    { key: 'tot', label: { ar: 'الفقد الكلي', en: 'Total loss' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'h', label: { ar: 'ارتفاع الحافة فوق خط النظر', en: 'Edge above line of sight' }, min: -10, max: 15, step: 0.2, value: 0, format: function (x) { return x.toFixed(1) + ' m'; } },
    { type: 'slider', key: 'd', label: { ar: 'طول المسار', en: 'Path length' }, min: 0.2, max: 10, step: 0.1, value: 2, format: function (x) { return x.toFixed(1) + ' km'; } },
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 0.4, max: 30, step: 0.1, value: 2.4, format: function (x) { return x.toFixed(1) + ' GHz'; } }
  ],
  render: function (v, s, m, api) {
    var lam = 0.299792458 / s.f, d1 = s.d / 2 * 1000, d2 = d1;
    var k = Math.sqrt(2 / lam * (1 / d1 + 1 / d2));
    function L(nu) { return nu > -0.78 ? 6.9 + 20 * Math.log10(Math.sqrt((nu - 0.1) * (nu - 0.1) + 1) + nu - 0.1) : 0; }
    var nu = s.h * k, loss = L(nu);
    var pts = [];
    for (var h = -10; h <= 15; h += 0.1) pts.push([h, L(h * k)]);
    var fspl = 20 * Math.log10(s.d) + 20 * Math.log10(s.f * 1000) + 32.4478;
    v.plot({
      x: { min: -10, max: 15, label: { ar: 'ارتفاع الحافة (متر)', en: 'edge height (m)' } },
      y: { min: -2, max: 30, label: { ar: 'الفقد (dB)', en: 'loss (dB)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.4, fill: 'rgba(55,214,194,.15)' }],
      markers: [{ x: s.h, y: loss, label: { ar: loss.toFixed(1) + ' dB', en: loss.toFixed(1) + ' dB' } }],
      hlines: [{ y: 6, color: 'rgba(239,100,114,.6)', label: { ar: '6 dB عند حد النظر', en: '6 dB at grazing' } }]
    });
    v.text('ν = ' + nu.toFixed(2), 16, 14, { size: 12, color: '#f7b23f' });
    m.nu.set(nu.toFixed(2), '');
    m.loss.set(loss.toFixed(1), 'dB');
    m.tot.set((fspl + loss).toFixed(1), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('ν = h√(2/λ(1/d₁+1/d₂))') + '. العائق تحت خط النظر بـ 0.6 من نصف قطر فرينل بيدي فقد صفر تقريبًا؛ اللي على الخط بيدي 6 dB؛ واللي فوقه بيدخل في فقد كبير بسرعة.',
      '<b>Takeaway:</b> ' + LAB.fx('ν = h√(2/λ(1/d₁+1/d₂))') + '. An edge 0.6 Fresnel radii below the line costs almost nothing, an edge on the line costs 6 dB, and an edge above it grows loss quickly.'));
  }
});
