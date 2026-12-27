// المحطة 10: حساسية المستقبل — S = −174 + 10log10(B) + NF + SNRmin.
// الرقم ده هو أرضية التصميم لأي وصلة: أقل قدرة يقدر المستقبل يفكّها.
LAB.simple({
  num: 10, id: 'sensitivity', category: 'capacity',
  title: { ar: 'حساسية المستقبل: أقل إشارة تنفع', en: 'Receiver sensitivity: the weakest signal that still works' },
  subtitle: { ar: 'السعة والضوضاء', en: 'Capacity & noise' },
  card: { ar: 'عرض 20 ميجاهرتز، رقم ضوضاء 7 dB، SNR مطلوب 10 dB = حساسية −101 dBm.', en: '20 MHz, 7 dB noise figure, 10 dB required SNR gives −101 dBm sensitivity.' },
  fact: {
    ar: 'الحساسية = أرضية الضوضاء الحرارية + رقم الضوضاء + نسبة الإشارة للضوضاء المطلوبة. أرضية الضوضاء الحرارية عند 290 كلفن هي −174 dBm/Hz، وبتزيد 10log10(عرض النطاق). رقم الضوضاء بيقول قد إيه المستقبل نفسه بيضيف ضوضاء، وSNR المطلوب بيعتمد على التضمين: BPSK محتاج أقل من 64-QAM بحوالي 15 dB.',
    en: 'Sensitivity = thermal noise floor + noise figure + required SNR. The thermal floor at 290 K is −174 dBm/Hz plus 10log10(bandwidth). Noise figure is what the receiver itself adds, and the required SNR depends on modulation: BPSK needs about 15 dB less than 64-QAM.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد رقم الضوضاء من 3 لـ 10 dB: الحساسية تسوء 7 dB بنفس الرقم.', en: '<b>Try this:</b> raise the noise figure from 3 to 10 dB: sensitivity worsens by exactly 7 dB.' },
  model: { ar: 'المعادلة الخطية القياسية بافتراض ضوضاء حرارية فقط وSNR مطلوب عند مدخل المفكّك؛ التداخل الخارجي مش داخل.', en: 'The standard linear sensitivity equation assuming thermal noise only and the required SNR at the demodulator input; external interference is not included.' },
  source: { label: 'Sensitivity — S = −174 + 10log10(B) + NF + SNRmin', url: 'https://en.wikipedia.org/wiki/Sensitivity_(electronics)' },
  ratio: 0.56,
  metrics: [
    { key: 's', label: { ar: 'الحساسية', en: 'Sensitivity' }, unit: 'dBm' },
    { key: 'fl', label: { ar: 'أرضية الضوضاء', en: 'Noise floor' }, unit: 'dBm' },
    { key: 'nf', label: { ar: 'رقم الضوضاء', en: 'Noise figure' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'b', label: { ar: 'عرض النطاق', en: 'Bandwidth' }, min: 3, max: 8, step: 0.05, value: 7.3, format: function (x) { return LAB.si(Math.pow(10, x), 'Hz', 2); } },
    { type: 'slider', key: 'nf', label: { ar: 'رقم الضوضاء', en: 'Noise figure' }, min: 0, max: 15, step: 0.5, value: 7, format: function (x) { return x + ' dB'; } },
    { type: 'slider', key: 'snr', label: { ar: 'SNR المطلوب', en: 'Required SNR' }, min: 0, max: 25, step: 0.5, value: 10, format: function (x) { return x + ' dB'; } }
  ],
  render: function (v, s, m, api) {
    var B = Math.pow(10, s.b);
    function sens(bb, nf, snr) { return -174 + 10 * Math.log10(bb) + nf + snr; }
    var series = [3, 7, 10].map(function (nf, i) {
      var pts = [];
      for (var e = 3; e <= 8; e += 0.05) pts.push([Math.pow(10, e), sens(Math.pow(10, e), nf, s.snr)]);
      return { pts: pts, color: ['#5bd97a', '#f7b23f', '#ef6472'][i], width: Math.abs(nf - s.nf) < 0.3 ? 2.6 : 1.4, label: { ar: 'NF ' + nf + ' dB', en: 'NF ' + nf + ' dB' } };
    });
    var S = sens(B, s.nf, s.snr);
    v.plot({
      x: { min: 1e3, max: 1e8, log: true, label: { ar: 'عرض النطاق (هرتز)', en: 'bandwidth (Hz)' } },
      y: { min: -130, max: -70, label: { ar: 'الحساسية (dBm)', en: 'sensitivity (dBm)' } },
      series: series,
      markers: [{ x: B, y: S, label: { ar: S.toFixed(1) + ' dBm', en: S.toFixed(1) + ' dBm' } }],
      hlines: [{ y: -90, color: 'rgba(154,140,248,.55)', label: { ar: 'حساسية Wi-Fi نموذجية', en: 'typical Wi-Fi' } }]
    });
    m.s.set(S.toFixed(1), 'dBm');
    m.fl.set((-174 + 10 * Math.log10(B)).toFixed(1), 'dBm');
    m.nf.set(s.nf.toFixed(1), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('S = −174 + 10log10(B) + NF + SNRmin') + '. الحساسية بتتحسّن بضيق النطاق ورقم ضوضاء أقل وSNR أقل — والتلاتة في تعارض مباشر مع السرعة والمدى.',
      '<b>Takeaway:</b> ' + LAB.fx('S = −174 + 10log10(B) + NF + SNRmin') + '. Sensitivity improves with narrower bandwidth, lower noise figure and lower required SNR, and all three trade directly against speed and range.'));
  }
});
