// المحطة 19: ترتيبات QAM — 16 و64 و256 نقطة، والمسافة بين النقاط هي اللي
// بتحدد الطاقة المطلوبة. BER من التقريب القياسي لـ M-QAM.
LAB.simple({
  num: 19, id: 'qam', category: 'mod',
  title: { ar: 'QAM: 16 و64 و256 نقطة — بتات أكتر ومسافة أقل', en: 'QAM: 16, 64 and 256 points — more bits, less distance' },
  subtitle: { ar: 'التضمين والإشارة', en: 'Modulation & signals' },
  card: { ar: 'من QPSK لـ 256-QAM: 8 أضعاف البتات، بثمن 12 dB قدرة إضافية تقريبًا.', en: 'From QPSK to 256-QAM: eight times the bits for about 12 dB more power.' },
  fact: {
    ar: 'QAM بيضمّن البتات في السعة والطور مع بعض، فبيوصل لـ 4 بتات لكل رمز في 16-QAM و8 بتات في 256-QAM. لكن القدرة ثابتة، فكل ما النقاط تزيد المسافة بينها تقل، والضوضاء بتلخبطها أسهل. عشان كده كل ترتيب أعلى محتاج Eb/N0 أعلى: الفرق بين QPSK و256-QAM حوالي 12 dB عند نفس معدل الخطأ.',
    en: 'QAM encodes bits in amplitude and phase together: four bits per symbol at 16-QAM, eight at 256-QAM. With power fixed, more points mean less distance between them, so noise confuses them more easily. Each higher order therefore needs more Eb/N0: roughly 12 dB from QPSK to 256-QAM at the same error rate.'
  },
  tryThis: { ar: '<b>جرّب:</b> بدّل بين 16 و256 عند نفس Es/N0 وشوف السحابة بتلخبط.', en: '<b>Try this:</b> switch 16 to 256 at the same Es/N0 and watch the cloud blur.' },
  model: { ar: 'قناة AWGN بدون ترميز؛ النقاط مطبّعة لمتوسط قدرة 1، ومعدل الخطأ من التقريب القياسي وليس محاكاة عدّ أخطاء.', en: 'AWGN channel with no coding; points are normalised to unit average power and the error rate is the standard approximation, not a counted simulation.' },
  source: { label: 'M-QAM — BER approximation for square constellations', url: 'https://en.wikipedia.org/wiki/Quadrature_amplitude_modulation' },
  ratio: 0.62,
  metrics: [
    { key: 'ber', label: { ar: 'معدل خطأ البت', en: 'Bit error rate' } },
    { key: 'eb', label: { ar: 'Eb/N0', en: 'Eb/N0' }, unit: 'dB' },
    { key: 'req', label: { ar: 'المطلوب لـ 10⁻⁵', en: 'needed for 10⁻⁵' }, unit: 'dB' }
  ],
  controls: [
    { type: 'seg', key: 'm', label: { ar: 'الترتيب', en: 'Order' }, value: 64, options: [{ value: 16, label: { ar: '16-QAM', en: '16-QAM' } }, { value: 64, label: { ar: '64-QAM', en: '64-QAM' } }, { value: 256, label: { ar: '256-QAM', en: '256-QAM' } }] },
    { type: 'slider', key: 'es', label: { ar: 'Es/N0', en: 'Es/N0' }, min: 8, max: 36, step: 0.5, value: 26, format: function (x) { return x.toFixed(1) + ' dB'; } }
  ],
  render: function (v, s, m, api) {
    var M = s.m, k = Math.log2(M), ideal = LAB.qam(M);
    var esLin = Math.pow(10, s.es / 10);
    var sigma = Math.sqrt(1 / esLin / 2);
    var pts = [];
    for (var i = 0; i < 700; i++) {
      var p = ideal[Math.floor(Math.random() * ideal.length)];
      pts.push([p[0] + sigma * LAB.randn(), p[1] + sigma * LAB.randn()]);
    }
    v.iq({ points: pts, max: 1.55, color: 'rgba(154,140,248,.45)', dotR: 1.5, ideal: ideal.map(function (p) { return { i: p[0], q: p[1] }; }), idealColor: 'rgba(247,178,63,.85)' });
    var ebN0 = s.es - 10 * Math.log10(k);
    var gamma = Math.pow(10, ebN0 / 10);
    var ber = (4 / k) * (1 - 1 / Math.sqrt(M)) * LAB.Q(Math.sqrt(3 * k * gamma / (M - 1)));
    function need() {
      var lo = -2, hi = 40;
      for (var j = 0; j < 50; j++) {
        var mid = (lo + hi) / 2, g = Math.pow(10, mid / 10);
        var b = (4 / k) * (1 - 1 / Math.sqrt(M)) * LAB.Q(Math.sqrt(3 * k * g / (M - 1)));
        if (b > 1e-5) lo = mid; else hi = mid;
      }
      return hi;
    }
    v.text(M + '-QAM · ' + k + ' bit/symbol', v.W - 14, 18, { align: 'right', size: 11, color: 'rgba(160,185,215,.9)' });
    m.ber.set(ber < 1e-3 ? ber.toExponential(2) : ber.toFixed(5), '');
    m.eb.set(ebN0.toFixed(1), 'dB');
    m.req.set(need().toFixed(1), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> كل ترتيب أعلى = بتات أكتر ومسافة أقل. ' + LAB.fx('BER ≈ (4/k)(1−1/√M)·Q(√(3k·Eb/N0/(M−1)))') + ' — وده سبب تكيّف الترتيب مع حالة القناة في LTE و5G.',
      '<b>Takeaway:</b> Every higher order means more bits and less distance. ' + LAB.fx('BER ≈ (4/k)(1−1/√M)·Q(√(3k·Eb/N0/(M−1)))') + ', which is why LTE and 5G adapt the order to the channel.'));
  }
});
