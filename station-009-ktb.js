// المحطة 9: الضوضاء الحرارية — N = kTB بثابت بولتزمان، وعند 290 كلفن
// كثافة الضوضاء −174 dBm/Hz. الرسم للضوضاء مقابل عرض النطاق عند ثلاث درجات حرارة.
LAB.simple({
  num: 9, id: 'ktb', category: 'capacity',
  title: { ar: 'الضوضاء الحرارية: أرضية لا يمكن النزول تحتها', en: 'Thermal noise: the floor you cannot go below' },
  subtitle: { ar: 'السعة والضوضاء', en: 'Capacity & noise' },
  card: { ar: 'عند 290 كلفن: −174 dBm في كل هرتز. عرض 20 ميجاهرتز بيرفع الأرضية لـ −101 dBm.', en: 'At 290 K: −174 dBm in every hertz. A 20 MHz channel lifts the floor to −101 dBm.' },
  fact: {
    ar: 'أي مقاومة عند درجة حرارة فوق الصفر المطلق بتولّد ضوضاء من حركة الإلكترونات: القدرة = k×T×B، حيث k ثابت بولتزمان وB عرض النطاق. عشان كده الرقم بيتحسب لكل هرتز ويبقى −174 dBm/Hz عند 290 كلفن، وأي عرض نطاق بيضيف 10log10(B). وكل 3 dB نطاق = ضعف الضوضاء، وكل تضاعف في درجة الحرارة بالكلفن = +3 dB.',
    en: 'Any resistor above absolute zero generates noise from electron motion: power = kTB, with k Boltzmann’s constant and B the bandwidth. Hence −174 dBm per hertz at 290 K, and any bandwidth adds 10log10(B). Doubling the bandwidth adds 3 dB of noise, and doubling the absolute temperature adds 3 dB too.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد عرض النطاق من 1 لـ 10 ميجاهرتز: 10 dB ضوضاء إضافية، مكسب مجاني في الحساسية مش موجود.', en: '<b>Try this:</b> widen the channel from 1 to 10 MHz: 10 dB more noise, no free sensitivity.' },
  model: { ar: 'الضوضاء بيضاء ومثالية على عرض النطاق، ودرجة الحرارة موحّدة؛ مفيش ضوضاء 1/f ولا تداخل خارجي.', en: 'The noise is ideal white noise across the bandwidth at one uniform temperature; no 1/f noise and no external interference.' },
  source: { label: 'Johnson–Nyquist noise — N = kTB, k = 1.380649×10⁻²³ J/K', url: 'https://en.wikipedia.org/wiki/Johnson%E2%80%93Nyquist_noise' },
  ratio: 0.56,
  metrics: [
    { key: 'n', label: { ar: 'قدرة الضوضاء', en: 'Noise power' }, unit: 'dBm' },
    { key: 'n0', label: { ar: 'كثافة الضوضاء', en: 'Noise density' }, unit: 'dBm/Hz' },
    { key: 'uv', label: { ar: 'الجهد على 50 أوم', en: 'Voltage, 50 Ω' }, unit: 'µV' }
  ],
  controls: [
    { type: 'slider', key: 't', label: { ar: 'درجة الحرارة', en: 'Temperature' }, min: 50, max: 1000, step: 5, value: 290, format: function (x) { return x + ' K'; } },
    { type: 'slider', key: 'b', label: { ar: 'عرض النطاق', en: 'Bandwidth' }, min: 3, max: 9, step: 0.05, value: 7.3, format: function (x) { return LAB.si(Math.pow(10, x), 'Hz', 2); } }
  ],
  render: function (v, s, m, api) {
    var K = 1.380649e-23, R = 50;
    var B = Math.pow(10, s.b);
    function np(db, bb) { return 10 * Math.log10(K * db * bb * 1000); }   // dBm
    var n = np(s.t, B);
    var series = [100, 290, 500].map(function (t, i) {
      var pts = [];
      for (var e = 3; e <= 9; e += 0.1) pts.push([Math.pow(10, e), np(t, Math.pow(10, e))]);
      return { pts: pts, color: ['#37d6c2', '#f7b23f', '#ef6472'][i], width: Math.abs(t - s.t) < 6 ? 2.6 : 1.4, label: { ar: t + ' كلفن', en: t + ' K' } };
    });
    v.plot({
      x: { min: 1e3, max: 1e9, log: true, label: { ar: 'عرض النطاق (هرتز)', en: 'bandwidth (Hz)' } },
      y: { min: -150, max: -60, label: { ar: 'قدرة الضوضاء (dBm)', en: 'noise power (dBm)' } },
      series: series,
      markers: [{ x: B, y: n, label: { ar: n.toFixed(1) + ' dBm', en: n.toFixed(1) + ' dBm' } }],
      hlines: [{ y: -100, color: 'rgba(239,100,114,.5)', label: { ar: 'حساسية −100 dBm', en: '−100 dBm' } }]
    });
    m.n.set(n.toFixed(1), 'dBm');
    m.n0.set(np(s.t, 1).toFixed(1), 'dBm/Hz');
    m.uv.set((Math.sqrt(4 * K * s.t * B * R) * 1e6).toFixed(2), 'µV');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('N = kTB') + ' — الضوضاء بتزيد مع النطاق والحرارة، مش مع الإشارة. عشان كده عرض نطاق أوسع = سرعة أعلى، لكن أرضية ضوضاء أعلى كمان.',
      '<b>Takeaway:</b> ' + LAB.fx('N = kTB') + ': noise grows with bandwidth and temperature, not with signal. A wider channel buys speed and pays for it with a higher noise floor.'));
  }
});
