// المحطة 71: من C/N0 لمعدل الخطأ — Eb/N0 = C/N0 − 10log10(Rb)،
// والخطأ من دالة Q حسب التضمين.
LAB.simple({
  num: 71, id: 'ebn0', category: 'satlink',
  title: { ar: 'من C/N0 لمعدل الخطأ: الرقم الأخير', en: 'From C/N0 to error rate: the final number' },
  subtitle: { ar: 'وصلة القمر', en: 'Satellite link' },
  card: { ar: 'C/N0 90 dBHz على 20 ميجابت = Eb/N0 17 dB: خطأ أقل من 10⁻⁸ بـ QPSK.', en: 'C/N0 of 90 dBHz at 20 Mbit/s gives 17 dB of Eb/N0: better than 10⁻⁸ with QPSK.' },
  fact: {
    ar: 'C/N0 بيوصف كثافة الإشارة بالنسبة للضوضاء، لكن معدل الخطأ بيعتمد على الطاقة لكل بت: Eb/N0 = C/N0 − 10log10(معدل البت). المعنى العملي: نفس C/N0 بيشتغل بمعدل بت أعلى لو التضمين بيحمل بتات أكتر لكل رمز، لكن بشرط إن الترتيب ده محتاج Eb/N0 أعلى. وكل ده بيتقاس عند المستقبل، فهامش التصميم لازم يغطي المطر والمسافة والتوجيه.',
    en: 'C/N0 describes signal density against noise, but the error rate depends on energy per bit: Eb/N0 = C/N0 − 10log10(bit rate). In practice the same C/N0 supports a higher bit rate if the modulation carries more bits per symbol, provided that order needs more Eb/N0. All of it is measured at the receiver, so the design margin must cover rain, distance and pointing.'
  },
  tryThis: { ar: '<b>جرّب:</b> ضاعف معدل البت: Eb/N0 ينزل 3 dB والخطأ يزيد orders of magnitude.', en: '<b>Try this:</b> double the bit rate: Eb/N0 drops 3 dB and the error rate rises by orders of magnitude.' },
  model: { ar: 'قناة AWGN، تضمين QPSK، بدون ترميز قناة؛ BER من دالة Q.', en: 'AWGN channel, QPSK, no channel coding; BER from the Q function.' },
  source: { label: 'Eb/N0 and BER — QPSK BER = Q(√(2Eb/N0))', url: 'https://en.wikipedia.org/wiki/Eb/N0' },
  ratio: 0.54,
  metrics: [
    { key: 'eb', label: { ar: 'Eb/N0', en: 'Eb/N0' }, unit: 'dB' },
    { key: 'ber', label: { ar: 'معدل الخطأ', en: 'BER' } },
    { key: 'cn', label: { ar: 'C/N0', en: 'C/N0' }, unit: 'dBHz' }
  ],
  controls: [
    { type: 'slider', key: 'cn0', label: { ar: 'C/N0', en: 'C/N0' }, min: 70, max: 100, step: 0.5, value: 90, format: function (x) { return x.toFixed(1) + ' dBHz'; } },
    { type: 'slider', key: 'rb', label: { ar: 'معدل البت', en: 'Bit rate' }, min: 1, max: 100, step: 1, value: 20, format: function (x) { return x + ' Mbit/s'; } }
  ],
  render: function (v, s, m, api) {
    var eb = s.cn0 - 10 * Math.log10(s.rb * 1e6);
    var ber = LAB.Q(Math.sqrt(2 * Math.pow(10, eb / 10)));
    var series = [5, 20, 80].map(function (rb, i) {
      var pts = [];
      for (var c = 70; c <= 100; c += 0.5) {
        var e = c - 10 * Math.log10(rb * 1e6);
        pts.push([c, Math.max(LAB.Q(Math.sqrt(2 * Math.pow(10, e / 10))), 1e-14)]);
      }
      return { pts: pts, color: ['#5bd97a', '#37d6c2', '#9a8cf8'][i], width: Math.abs(rb - s.rb) < 1 ? 2.8 : 1.4, label: { ar: rb + ' Mbit/s', en: rb + ' Mbit/s' } };
    });
    v.plot({
      x: { min: 70, max: 100, label: { ar: 'C/N0 (dBHz)', en: 'C/N0 (dBHz)' } },
      y: { min: 1e-14, max: 0.5, log: true, label: { ar: 'معدل خطأ البت', en: 'bit error rate' } },
      series: series,
      markers: [{ x: s.cn0, y: Math.max(ber, 1e-14), label: { ar: 'Eb/N0 ' + eb.toFixed(1) + ' dB', en: 'Eb/N0 ' + eb.toFixed(1) + ' dB' } }]
    });
    m.eb.set(eb.toFixed(1), 'dB');
    m.ber.set(ber < 1e-3 ? ber.toExponential(2) : ber.toFixed(5), '');
    m.cn.set(s.cn0.toFixed(1), 'dBHz');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('Eb/N0 = C/N0 − 10log10(Rb)') + '. نفس كثافة الإشارة بتدي خطأ أسوأ لو المعدل أعلى — وده اللي بيخلي الترميز وتعديل الترتيب ضرورة مش رفاهية.',
      '<b>Takeaway:</b> ' + LAB.fx('Eb/N0 = C/N0 − 10log10(Rb)') + '. The same signal density gives a worse error rate at a higher bit rate, which is why coding and adaptive modulation are necessities.'));
  }
});
