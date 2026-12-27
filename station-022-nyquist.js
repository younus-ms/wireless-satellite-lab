// المحطة 22: نايكويست ومعامل التدحرج — أقصى معدل رمز في نطاق معين
// هو 2B، والتنفيذ العملي بيحتاج B = Rs(1+α)/2.
LAB.simple({
  num: 22, id: 'nyquist', category: 'mod',
  title: { ar: 'نايكويست: كم رمز يستحمل عرض النطاق؟', en: 'Nyquist: how many symbols fit in a bandwidth?' },
  subtitle: { ar: 'التضمين والإشارة', en: 'Modulation & signals' },
  card: { ar: '20 ميجاهرتز تحمل 40 مليون رمز/ث نظريًا، و33.3 مليون عند α=0.2.', en: '20 MHz carries 40 Msymbol/s in theory and 33.3 Msymbol/s at α = 0.2.' },
  fact: {
    ar: 'نظرية نايكويست بتقول أقصى معدل رمز بلا تداخل في نطاق B هو 2B رمز/ث (أي 2 رمز لكل هرتز). لكن ده يحتاج نبضة sinc مثالية غير قابلة للتنفيذ، فالنظم الحقيقية بتستخدم جيب تمام مرتفع بمعامل α، والنطاق المطلوب B = Rs(1+α)/2. يعني α=0.2 بيخسّرك 20% من المعدل مقابل نبضة قابلة للتنفيذ.',
    en: 'Nyquist says the maximum symbol rate without interference in bandwidth B is 2B symbols per second, two symbols per hertz. That needs an ideal sinc pulse, which cannot be built, so real systems use a raised cosine with roll-off α and need B = Rs(1+α)/2. An α of 0.2 costs 20% of the rate in exchange for a realisable pulse.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد α لـ 1 وشوف المعدل بينزل للنص.', en: '<b>Try this:</b> raise α to 1 and watch the rate fall by half.' },
  model: { ar: 'حساب نظري مباشر بدون فقد تنفيذ أو ترميز؛ معدل البت = معدل الرمز × بتات الرمز.', en: 'Direct theoretical arithmetic with no implementation loss or coding; bit rate = symbol rate × bits per symbol.' },
  source: { label: 'Nyquist ISI criterion — 2 symbols per hertz', url: 'https://en.wikipedia.org/wiki/Nyquist_ISI_criterion' },
  ratio: 0.54,
  metrics: [
    { key: 'rs', label: { ar: 'معدل الرمز', en: 'Symbol rate' }, unit: 'Msym/s' },
    { key: 'eff', label: { ar: 'الكفاءة', en: 'Efficiency' }, unit: 'sym/s/Hz' },
    { key: 'rb', label: { ar: 'معدل البت (64-QAM)', en: 'Bit rate (64-QAM)' }, unit: 'Mbit/s' }
  ],
  controls: [
    { type: 'slider', key: 'b', label: { ar: 'عرض النطاق', en: 'Bandwidth' }, min: 1, max: 160, step: 1, value: 20, format: function (x) { return x + ' MHz'; } },
    { type: 'slider', key: 'a', label: { ar: 'معامل التدحرج α', en: 'Roll-off α' }, min: 0, max: 1, step: 0.02, value: 0.2, format: function (x) { return x.toFixed(2); } }
  ],
  render: function (v, s, m, api) {
    var B = s.b * 1e6, Rs = 2 * B / (1 + s.a);
    var series = [0, 0.2, 0.5, 1].map(function (a, i) {
      var pts = [];
      for (var b = 1; b <= 160; b += 1) pts.push([b, 2 * b / (1 + a)]);
      return { pts: pts, color: ['#5bd97a', '#37d6c2', '#f7b23f', '#9a8cf8'][i], width: Math.abs(a - s.a) < 0.02 ? 2.8 : 1.4, label: { ar: 'α = ' + a, en: 'α = ' + a } };
    });
    v.plot({
      x: { min: 0, max: 160, label: { ar: 'عرض النطاق (ميجاهرتز)', en: 'bandwidth (MHz)' } },
      y: { min: 0, max: 320, label: { ar: 'معدل الرمز (مليون/ث)', en: 'symbol rate (Msym/s)' } },
      series: series,
      markers: [{ x: s.b, y: Rs / 1e6, label: { ar: (Rs / 1e6).toFixed(1) + ' Msym/s', en: (Rs / 1e6).toFixed(1) + ' Msym/s' } }]
    });
    m.rs.set((Rs / 1e6).toFixed(1), 'Msym/s');
    m.eff.set((Rs / B).toFixed(2), 'sym/s/Hz');
    m.rb.set((Rs * 6 / 1e6).toFixed(0), 'Mbit/s');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> السقف 2 رمز/هرتز، والتنفيذ العملي ' + LAB.fx('Rs = 2B/(1+α)') + '. وكل بت إضافي في الرمز بيضرب معدل البت — وده اللي بيربط التضمين بعرض النطاق.',
      '<b>Takeaway:</b> The ceiling is two symbols per hertz; practice gives ' + LAB.fx('Rs = 2B/(1+α)') + '. Every extra bit per symbol multiplies the bit rate, which is how modulation ties to bandwidth.'));
  }
});
