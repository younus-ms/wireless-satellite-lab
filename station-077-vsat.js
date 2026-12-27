// المحطة 77: VSAT وTDMA — كفاءة الإطار بعد خصم البادئة والفواصل الزمنية.
LAB.simple({
  num: 77, id: 'vsat', category: 'satlink',
  title: { ar: 'VSAT وTDMA: كفاءة الإطار', en: 'VSAT and TDMA: frame efficiency' },
  subtitle: { ar: 'الشبكات الفضائية', en: 'Satellite networks' },
  card: { ar: 'حزمة 1,500 بايت مع 10 مللي ثانية حماية = كفاءة 55% فقط من النطاق.', en: 'A 1,500-byte burst with 10 ms of guard time delivers only 55% of the bandwidth.' },
  fact: {
    ar: 'في TDMA المحطات بتتبعت في خانات زمنية، وكل خانة محتاجة بادئة للمزامنة وحماية زمنية للاختلاف في التأخير. الحماية الزمنية ثابتة، فكل ما الحزمة أصغر، نسبة الفقد تزيد. الكفاءة = زمن البيانات ÷ (زمن البيانات + البادئة + الحماية). وده اللي بيفسّر ليه VSAT بيستخدم حزم كبيرة، وليه أنظمة MF-TDMA بتحاول تجميع الحزم.',
    en: 'In TDMA each station transmits in a time slot, and every slot needs a preamble for synchronisation plus a guard time for delay differences. Guard time is fixed, so smaller bursts lose a larger share. Efficiency is payload time divided by payload plus preamble plus guard, which is why VSAT uses large bursts and why MF-TDMA tries to aggregate them.'
  },
  tryThis: { ar: '<b>جرّب:</b> صغّر الحزمة لـ 200 بايت وشوف الكفاءة بتنزل تحت 20%.', en: '<b>Try this:</b> shrink the burst to 200 bytes and watch efficiency fall below 20%.' },
  model: { ar: 'حساب زمني مباشر بمعدل رمز ثابت؛ بدون إعادة إرسال أو خانات تحكم.', en: 'Direct timing arithmetic at a fixed symbol rate; no retransmission or control slots.' },
  source: { label: 'TDMA frame efficiency and guard time', url: 'https://en.wikipedia.org/wiki/Time-division_multiple_access' },
  ratio: 0.52,
  metrics: [
    { key: 'eff', label: { ar: 'كفاءة الإطار', en: 'Frame efficiency' }, unit: '%' },
    { key: 'tb', label: { ar: 'زمن الحزمة', en: 'Burst time' }, unit: 'ms' },
    { key: 'tp', label: { ar: 'المعدل الفعلي', en: 'Effective rate' }, unit: 'kbit/s' }
  ],
  controls: [
    { type: 'slider', key: 'bytes', label: { ar: 'حجم الحزمة', en: 'Burst size' }, min: 100, max: 4000, step: 50, value: 1500, format: function (x) { return LAB.fmt(x) + ' B'; } },
    { type: 'slider', key: 'guard', label: { ar: 'الحماية الزمنية', en: 'Guard time' }, min: 1, max: 20, step: 0.5, value: 10, format: function (x) { return x.toFixed(1) + ' ms'; } },
    { type: 'slider', key: 'rate', label: { ar: 'معدل الرمز', en: 'Symbol rate' }, min: 100, max: 5000, step: 50, value: 1000, format: function (x) { return LAB.fmt(x) + ' ksym/s'; } }
  ],
  render: function (v, s, m, api) {
    var payloadBits = s.bytes * 8;
    var tb = payloadBits / (s.rate * 1e3 * 2) * 1000;   // ms (2 bit/symbol)
    var eff = tb / (tb + s.guard + 0.5) * 100;
    var pts = [];
    for (var b = 100; b <= 4000; b += 50) {
      var t = b * 8 / (s.rate * 1e3 * 2) * 1000;
      pts.push([b, t / (t + s.guard + 0.5) * 100]);
    }
    v.plot({
      x: { min: 0, max: 4000, label: { ar: 'حجم الحزمة (بايت)', en: 'burst size (bytes)' } },
      y: { min: 0, max: 100, label: { ar: 'كفاءة الإطار (%)', en: 'frame efficiency (%)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.bytes, y: eff, label: { ar: eff.toFixed(0) + '%', en: eff.toFixed(0) + '%' } }]
    });
    m.eff.set(eff.toFixed(0), '%');
    m.tb.set(tb.toFixed(2), 'ms');
    m.tp.set((s.rate * 2 * eff / 100).toFixed(0), 'kbit/s');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('η = Tpayload/(Tpayload + Tguard)') + '. الحماية الزمنية بتاكل من الكفاءة، فالحزم الكبيرة أفضل للنطاق — وده سبب استخدام MF-TDMA في VSAT.',
      '<b>Takeaway:</b> ' + LAB.fx('η = Tpayload/(Tpayload + Tguard)') + '. Guard time eats efficiency, so larger bursts are better for throughput, which is why VSAT uses MF-TDMA.'));
  }
});
