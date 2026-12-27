// المحطة 47: مدى المحوّل التناظري-الرقمي — SNR = 6.02N + 1.76 dB،
// وأرضية الضوضاء = القدرة القصوى − SNR.
LAB.simple({
  num: 47, id: 'adc', category: 'radar',
  title: { ar: 'محوّل ADC: كل بت إضافي = 6 dB', en: 'The ADC: every extra bit buys 6 dB' },
  subtitle: { ar: 'SDR وأخذ العينات', en: 'SDR & sampling' },
  card: { ar: '12 بت = 74 dB مدى ديناميكي؛ 16 بت = 98 dB، أي أرضية ضوضاء أقل 24 dB.', en: '12 bits give 74 dB of dynamic range; 16 bits give 98 dB, a 24 dB lower noise floor.' },
  fact: {
    ar: 'المحوّل بيقسّم مدى الجهد لدرجات؛ عدد الدرجات = 2 أس عدد البتات. الخطأ في التقدير بيبان كضوضاء، ونسبتها للمدى الكامل = 6.02×عدد البتات + 1.76 ديسيبل. المعنى العملي: محوّل 8 بت عنده 50 dB بس، فإشارة ضعيفة جنب إشارة قوية بتضيع. عشان كده الـ SDR بيستخدم 12–16 بت، وبيقلّل المكتسب قبل المحوّل لو الإشارة القوية قريبة.',
    en: 'The converter divides the voltage range into steps: 2 to the power of the bit count. The resulting quantisation error appears as noise, and its ratio to full scale is 6.02N + 1.76 dB. In practice an 8-bit converter has only about 50 dB, so a weak signal next to a strong one is lost. That is why SDRs use 12–16 bits and turn the gain down when a strong signal is near.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد بت واحد وشوف الـ SNR بيزيد 6 dB بالظبط.', en: '<b>Try this:</b> add one bit and watch SNR rise by exactly 6 dB.' },
  model: { ar: 'المعادلة النظرية لجيب كامل المدى بدون تشويه أو ضوضاء ساعة؛ المحوّلات الحقيقية أقل 1–3 dB.', en: 'The theoretical full-scale sine formula with no distortion or clock jitter; real converters fall 1–3 dB short.' },
  source: { label: 'ADC signal-to-noise ratio — SNR = 6.02N + 1.76 dB', url: 'https://en.wikipedia.org/wiki/Signal-to-noise_ratio' },
  ratio: 0.5,
  metrics: [
    { key: 'snr', label: { ar: 'نسبة الإشارة للضوضاء', en: 'SNR' }, unit: 'dB' },
    { key: 'fl', label: { ar: 'أرضية الضوضاء', en: 'Noise floor' }, unit: 'dBm' },
    { key: 'dr', label: { ar: 'المدى الديناميكي', en: 'Dynamic range' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'n', label: { ar: 'عدد البتات', en: 'Bits' }, min: 6, max: 18, step: 1, value: 12, format: function (x) { return x + ' bit'; } },
    { type: 'slider', key: 'fs', label: { ar: 'المدى الكامل', en: 'Full scale' }, min: -10, max: 20, step: 1, value: 5, format: function (x) { return x + ' dBm'; } }
  ],
  render: function (v, s, m, api) {
    var snr = 6.02 * s.n + 1.76, fl = s.fs - snr;
    var vals = [], labels = [];
    for (var n = 6; n <= 18; n++) { vals.push(6.02 * n + 1.76); labels.push({ ar: n + 'b', en: n + 'b' }); }
    v.bars({
      labels: labels, values: vals, max: 115, min: 30,
      colors: vals.map(function (_, i) { return (i + 6) === s.n ? '#f7b23f' : 'rgba(55,214,194,.5)'; }),
      valueFmt: function (val, i) { return (i + 6) === s.n ? val.toFixed(1) : ''; }
    });
    v.text(api.t('SNR مقابل عدد البتات (dB)', 'SNR against bit depth (dB)'), v.W / 2, v.H - 8, { align: 'center', size: 10.5 });
    m.snr.set(snr.toFixed(1), 'dB');
    m.fl.set(fl.toFixed(1), 'dBm');
    m.dr.set(snr.toFixed(1), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('SNR = 6.02N + 1.76') + '. كل بت = 6 dB مدى ديناميكي، والمدى هو اللي بيسمح بوجود إشارة قوية وإشارة ضعيفة في نفس الوقت.',
      '<b>Takeaway:</b> ' + LAB.fx('SNR = 6.02N + 1.76') + '. Each bit is 6 dB of dynamic range, and dynamic range is what lets a strong and a weak signal share the same converter.'));
  }
});
