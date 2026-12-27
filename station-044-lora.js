// المحطة 44: LoRa — عامل الانتشار SF يحدد زمن الرمز ومعدل البيانات ومدى الوصول:
// Tsym = 2^SF/BW، Rb = SF·BW/2^SF·(4/5).
LAB.simple({
  num: 44, id: 'lora', category: 'cellular',
  title: { ar: 'LoRa: كل زيادة في المدى بتكلّف سرعة', en: 'LoRa: every extra kilometre is paid in speed' },
  subtitle: { ar: 'الشبكات الواسعة', en: 'LPWAN' },
  card: { ar: 'SF7 على 125 كيلوهرتز = 5.5 كيلوبت. SF12 = 293 بت بس، لكن بمدى أكبر 15 dB.', en: 'SF7 at 125 kHz gives 5.5 kbit/s; SF12 gives 293 bit/s with 15 dB more reach.' },
  fact: {
    ar: 'LoRa بيستخدم تشكيل شرائح (chirp) بيتوسّع أكتر مع كل خطوة في عامل الانتشار. زيادة SF بمقدار 1 بتضاعف زمن الرمز وتضيف حوالي 3 dB في حساسية المستقبل، أي ضعف المدى تقريبًا — لكنها بتنصّف المعدل. عشان كده SF7 للبيانات السريعة القريبة وSF12 للحساسات البعيدة جدًا: 12 خطوة بينهم في النطاق. البطارية بتدوم سنين لأن الإرسال قصير ونادر، مش لأن القدرة عالية.',
    en: 'LoRa uses chirps that stretch with each step of the spreading factor. One step of SF doubles the symbol time and adds about 3 dB of receiver sensitivity, roughly doubling range, while halving the data rate. So SF7 serves fast nearby devices and SF12 reaches very distant sensors, a 15 dB span between them. Batteries last years because transmissions are short and rare, not because power is high.'
  },
  tryThis: { ar: '<b>جرّب:</b> قارن SF7 وSF12 على نفس عرض النطاق: المعدل 20 ضعف والزمن 32 ضعف.', en: '<b>Try this:</b> compare SF7 and SF12 at the same bandwidth: 20 times the rate and 32 times the airtime.' },
  model: { ar: 'الحساب النظري لمعامل الترميز 4/5 وبدون preamble إضافي؛ زمن الإرسال لحمولة 20 بايت بمعادلة LoRa القياسية.', en: 'Theoretical figures at coding rate 4/5 without extra preamble; airtime for a 20-byte payload uses the standard LoRa formula.' },
  source: { label: 'LoRa — spreading factor, symbol time and data rate', url: 'https://en.wikipedia.org/wiki/LoRa' },
  ratio: 0.52,
  metrics: [
    { key: 'ts', label: { ar: 'زمن الرمز', en: 'Symbol time' }, unit: 'ms' },
    { key: 'rb', label: { ar: 'معدل البيانات', en: 'Data rate' }, unit: 'bit/s' },
    { key: 'toa', label: { ar: 'زمن إرسال 20 بايت', en: 'Airtime, 20 B' }, unit: 'ms' }
  ],
  controls: [
    { type: 'slider', key: 'sf', label: { ar: 'عامل الانتشار SF', en: 'Spreading factor' }, min: 7, max: 12, step: 1, value: 9, format: function (x) { return 'SF' + x; } },
    { type: 'seg', key: 'bw', label: { ar: 'عرض النطاق', en: 'Bandwidth' }, value: 125, options: [{ value: 125, label: { ar: '125 kHz', en: '125 kHz' } }, { value: 250, label: { ar: '250 kHz', en: '250 kHz' } }, { value: 500, label: { ar: '500 kHz', en: '500 kHz' } }] }
  ],
  render: function (v, s, m, api) {
    var bw = s.bw * 1e3;
    var tsym = Math.pow(2, s.sf) / bw;
    var rb = s.sf * bw / Math.pow(2, s.sf) * 0.8;
    var pl = 20;
    var np = 8 + Math.max(Math.ceil((8 * pl - 4 * s.sf + 28 + 16) / (4 * s.sf)) * 5, 0);
    var toa = tsym * (12.25 + np);
    var vals = [], labels = [];
    for (var sf = 7; sf <= 12; sf++) {
      vals.push(sf * bw / Math.pow(2, sf) * 0.8);
      labels.push({ ar: 'SF' + sf, en: 'SF' + sf });
    }
    v.bars({
      labels: labels, values: vals, max: 7000,
      colors: vals.map(function (_, i) { return (i + 7) === s.sf ? '#f7b23f' : 'rgba(55,214,194,.55)'; }),
      valueFmt: function (val) { return val >= 1000 ? (val / 1000).toFixed(1) + 'k' : val.toFixed(0); }
    });
    v.text(api.t('معدل البيانات (بت/ث) لكل عامل انتشار على ', 'data rate (bit/s) per spreading factor at ') + s.bw + ' kHz', v.W / 2, v.H - 8, { align: 'center', size: 10.5 });
    m.ts.set((tsym * 1000).toFixed(2), 'ms');
    m.rb.set(rb.toFixed(0), 'bit/s');
    m.toa.set((toa * 1000).toFixed(0), 'ms');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('Tsym = 2^SF/BW') + '. كل خطوة SF بتضاعف زمن الرمز وتنصّف المعدل مقابل 3 dB حساسية — مقايضة مدى/سرعة صريحة.',
      '<b>Takeaway:</b> ' + LAB.fx('Tsym = 2^SF/BW') + '. Each SF step doubles the symbol time and halves the rate for 3 dB of sensitivity: an explicit range-versus-speed trade.'));
  }
});
