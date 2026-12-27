// المحطة 18: تضمين الطور PSK — مخطط الإشارة (constellation) ومعدل الخطأ
// المحسوب من دالة Q: BER = Q(√(2Eb/N0)) لـ BPSK وQPSK.
LAB.simple({
  num: 18, id: 'psk', category: 'mod',
  title: { ar: 'BPSK وQPSK: الطور بيحمل البتات', en: 'BPSK and QPSK: phase carries the bits' },
  subtitle: { ar: 'التضمين والإشارة', en: 'Modulation & signals' },
  card: { ar: 'BPSK بيحمل بت واحد وQPSK بيحمل بتين في نفس القدرة والنطاق.', en: 'BPSK carries one bit; QPSK carries two in the same power and bandwidth.' },
  fact: {
    ar: 'في PSK المعلومة في زاوية الطور: BPSK بيستخدم طورين (0 و180) فبيحمل بت واحد، وQPSK بيستخدم أربعة أطوار فبيحمل بتين في نفس القدرة والنطاق. معدل الخطأ لـ BPSK وQPSK هو Q(جذر 2Eb/N0) — نفس المنحنى، لأن QPSK بيقسّم الطاقة على بتين. النقطة المهمة: المسافة بين النقاط في المخطط هي اللي بتحدد مقاومة الضوضاء، وكل ما النقاط تقرب الخطأ يزيد.',
    en: 'In PSK the information is the phase angle: BPSK uses two phases and carries one bit, QPSK uses four and carries two bits in the same power and bandwidth. Both have the same bit error curve, Q(√(2Eb/N0)), because QPSK splits the energy across two bits. What matters is the distance between points: closer points mean more errors.'
  },
  tryThis: { ar: '<b>جرّب:</b> نزّل Eb/N0 لـ 4 dB وشوف السحابة بتتفرّش والنقاط بتتداخل.', en: '<b>Try this:</b> drop Eb/N0 to 4 dB and watch the cloud spread until the points overlap.' },
  model: { ar: 'قناة AWGN مثالية بدون ترميز أو تداخل بين الرموز؛ السحابة مولّدة عشوائيًا بـ Box–Muller وعددها 500 نقطة.', en: 'Ideal AWGN channel with no coding or ISI; the 500-point cloud is generated randomly with Box–Muller.' },
  source: { label: 'PSK — BER = Q(√(2Eb/N0))', url: 'https://en.wikipedia.org/wiki/Phase-shift_keying' },
  ratio: 0.62,
  metrics: [
    { key: 'ber', label: { ar: 'معدل خطأ البت', en: 'Bit error rate' } },
    { key: 'es', label: { ar: 'Es/N0', en: 'Es/N0' }, unit: 'dB' },
    { key: 'bps', label: { ar: 'بتات لكل رمز', en: 'Bits per symbol' } }
  ],
  controls: [
    { type: 'seg', key: 'mode', label: { ar: 'نظام التضمين', en: 'Scheme' }, value: 'qpsk', options: [{ value: 'bpsk', label: { ar: 'BPSK', en: 'BPSK' } }, { value: 'qpsk', label: { ar: 'QPSK', en: 'QPSK' } }] },
    { type: 'slider', key: 'ebn0', label: { ar: 'Eb/N0', en: 'Eb/N0' }, min: 0, max: 14, step: 0.1, value: 9, format: function (x) { return x.toFixed(1) + ' dB'; } }
  ],
  render: function (v, s, m, api) {
    var isQ = s.mode === 'qpsk';
    var k = isQ ? 2 : 1;
    var ideal = isQ ? [[0.7071, 0.7071], [-0.7071, 0.7071], [-0.7071, -0.7071], [0.7071, -0.7071]] : [[1, 0], [-1, 0]];
    var labels = isQ ? ['00', '01', '11', '10'] : ['0', '1'];
    var snrLin = Math.pow(10, s.ebn0 / 10);
    var sigma = Math.sqrt((1 / k) / snrLin / 2);
    var pts = [];
    for (var i = 0; i < 500; i++) {
      var p = ideal[i % ideal.length];
      pts.push([p[0] + sigma * LAB.randn(), p[1] + sigma * LAB.randn()]);
    }
    v.iq({
      points: pts, max: 1.75, color: 'rgba(55,214,194,.42)', dotR: 1.8,
      ideal: ideal.map(function (p, i) { return { i: p[0], q: p[1], label: labels[i] }; })
    });
    var ber = LAB.Q(Math.sqrt(2 * snrLin));
    v.text('BPSK/QPSK', v.W - 14, 18, { align: 'right', size: 11, color: 'rgba(160,185,215,.9)' });
    m.ber.set(ber < 1e-3 ? ber.toExponential(2) : ber.toFixed(5), '');
    m.es.set((s.ebn0 + 10 * Math.log10(k)).toFixed(1), 'dB');
    m.bps.set(String(k), '');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('BER = Q(√(2Eb/N0))') + '. QPSK بيحمل ضعف البتات في نفس القدرة، لكن مسافة النقاط بتقل، فالخطأ عند نفس Eb/N0 بيبقى مشابه والثمن في التعقيد.',
      '<b>Takeaway:</b> ' + LAB.fx('BER = Q(√(2Eb/N0))') + '. QPSK carries twice the bits for the same power, and because its points sit closer the error at a given Eb/N0 stays similar; the price is complexity.'));
  }
});
