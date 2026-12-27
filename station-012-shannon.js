// المحطة 12: سعة شانون — C = B·log2(1+SNR). الحد الأعلى النظري لأي وصلة.
LAB.simple({
  num: 12, id: 'shannon', category: 'capacity',
  title: { ar: 'سعة شانون: الحد الأعلى اللي مفيش وصلة تعدّيه', en: 'Shannon capacity: the ceiling no link can pass' },
  subtitle: { ar: 'السعة والضوضاء', en: 'Capacity & noise' },
  card: { ar: '20 ميجاهرتز عند 20 dB SNR = 133 ميجابت/ث نظريًا، وكفاءة طيفية 6.7 بت/هرتز.', en: '20 MHz at 20 dB SNR is 133 Mbit/s in theory, 6.7 bit/s/Hz of spectral efficiency.' },
  fact: {
    ar: 'شانون أثبت إن أقصى معدل نقل بلا أخطاء = عرض النطاق × لوغاريتم(1 + نسبة الإشارة للضوضاء). السعة بتزيد خطيًا مع النطاق، ولوغاريتميًا مع الـ SNR: كل 3 dB SNR إضافية بتضيف بت واحد لكل هرتز تقريبًا عند SNR العالي. مفيش نظام حقيقي بيوصل للحد ده، لكنه سقف بيقيس كل الأنظمة.',
    en: 'Shannon proved that the maximum error-free rate is bandwidth times log2(1 + SNR). Capacity grows linearly with bandwidth and logarithmically with SNR: at high SNR every extra 3 dB buys about one more bit per hertz. No real system reaches the limit, but it is the ceiling every system is measured against.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد النطاق للضعف: السعة بتتضاعف. زوّد SNR 3 dB: بتزيد بت/هرتز واحدة بس.', en: '<b>Try this:</b> double the bandwidth and capacity doubles; add 3 dB of SNR and you gain only about one bit per hertz.' },
  model: { ar: 'ضوضاء غاوسية بيضاء مثالية وتشفير مثالي يبلغ الحد النظري؛ مفيش أخطاء تنفيذ ولا طاقة إرسال محسوبة.', en: 'Ideal white Gaussian noise and ideal coding that reaches the bound; no implementation loss and no transmit-energy constraint.' },
  source: { label: 'Shannon–Hartley theorem — C = B·log2(1 + S/N)', url: 'https://en.wikipedia.org/wiki/Shannon%E2%80%93Hartley_theorem' },
  ratio: 0.54,
  metrics: [
    { key: 'c', label: { ar: 'السعة', en: 'Capacity' }, unit: 'Mbit/s' },
    { key: 'eff', label: { ar: 'الكفاءة الطيفية', en: 'Spectral efficiency' }, unit: 'bit/s/Hz' },
    { key: 'c3', label: { ar: 'لو زاد SNR 3 dB', en: 'with +3 dB SNR' }, unit: 'Mbit/s' }
  ],
  controls: [
    { type: 'slider', key: 'b', label: { ar: 'عرض النطاق', en: 'Bandwidth' }, min: 1, max: 160, step: 1, value: 20, format: function (x) { return x + ' MHz'; } },
    { type: 'slider', key: 'snr', label: { ar: 'نسبة الإشارة للضوضاء', en: 'SNR' }, min: -5, max: 40, step: 0.5, value: 20, format: function (x) { return x.toFixed(1) + ' dB'; } }
  ],
  render: function (v, s, m, api) {
    var B = s.b * 1e6, snr = Math.pow(10, s.snr / 10);
    function cap(b, sn) { return b * Math.log2(1 + sn) / 1e6; }
    var series = [10, 20, 100].map(function (bb, i) {
      var pts = [];
      for (var d = -5; d <= 40; d += 0.5) pts.push([d, cap(bb * 1e6, Math.pow(10, d / 10))]);
      return { pts: pts, color: ['#5bd97a', '#37d6c2', '#9a8cf8'][i], width: Math.abs(bb - s.b) < 0.5 ? 2.8 : 1.4, label: { ar: bb + ' ميجاهرتز', en: bb + ' MHz' } };
    });
    var C = cap(B, snr);
    v.plot({
      x: { min: -5, max: 40, label: { ar: 'SNR (dB)', en: 'SNR (dB)' } },
      y: { min: 0, max: 900, label: { ar: 'السعة (ميجابت/ث)', en: 'capacity (Mbit/s)' } },
      series: series,
      markers: [{ x: s.snr, y: Math.min(C, 900), label: { ar: C.toFixed(1) + ' Mbit/s', en: C.toFixed(1) + ' Mbit/s' } }]
    });
    m.c.set(C.toFixed(1), 'Mbit/s');
    m.eff.set((C * 1e6 / B).toFixed(2), 'bit/s/Hz');
    m.c3.set(cap(B, Math.pow(10, (s.snr + 3) / 10)).toFixed(1), 'Mbit/s');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('C = B·log2(1 + SNR)') + '. النطاق خطّي والـ SNR لوغاريتمي، وعشان كده في الأنظمة الجيدة زيادة القدرة أضعف من زيادة النطاق.',
      '<b>Takeaway:</b> ' + LAB.fx('C = B·log2(1 + SNR)') + '. Bandwidth is linear, SNR logarithmic, which is why in good conditions more spectrum beats more power.'));
  }
});
