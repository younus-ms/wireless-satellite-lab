// المحطة 20: خطأ متجه الإشارة EVM — قياس عملي لجودة التضمين،
// وعلاقته المباشرة بنسبة الإشارة للضوضاء: EVM = 100/√SNR.
LAB.simple({
  num: 20, id: 'evm', category: 'mod',
  title: { ar: 'EVM: جودة التضمين برقم واحد', en: 'EVM: modulation quality in one number' },
  subtitle: { ar: 'التضمين والإشارة', en: 'Modulation & signals' },
  card: { ar: 'EVM 3.5% تعني SNR 29 dB — وده شرط 256-QAM في شبكات 5G.', en: '3.5% EVM means 29 dB SNR, the condition for 256-QAM in 5G.' },
  fact: {
    ar: 'EVM هو طول متجه الخطأ (الفرق بين النقطة المستقبلة والمثالية) كنسبة من متوسط حجم الإشارة. ليه علاقة مباشرة بالضوضاء: EVM = 100/جذر SNR. عشان كده EVM هو المقياس اللي بيقيسه جهاز الاختبار على المُرسِل الحقيقي: 3.5% لـ 256-QAM، 8% لـ 64-QAM، 12.5% لـ 16-QAM، 17.5% لـ QPSK.',
    en: 'EVM is the length of the error vector, the gap between the received point and the ideal one, as a fraction of the average signal magnitude. It relates directly to noise: EVM = 100/√SNR. That is why test equipment measures EVM on the real transmitter: 3.5% for 256-QAM, 8% for 64-QAM, 12.5% for 16-QAM, 17.5% for QPSK.'
  },
  tryThis: { ar: '<b>جرّب:</b> وصّل SNR لـ 29 dB وشوف EVM بيقرب 3.5% — حد 256-QAM.', en: '<b>Try this:</b> set SNR to 29 dB and watch EVM approach 3.5%, the 256-QAM limit.' },
  model: { ar: 'EVM محسوب من SNR وحده (ضوضاء غاوسية)؛ في الواقع بيشمل تشويه المُرسِل وتداخل القنوات.', en: 'EVM is computed from SNR alone (Gaussian noise); real EVM also includes transmitter distortion and channel interference.' },
  source: { label: 'Error vector magnitude — EVM = 100·√(1/SNR) %; 3GPP limits', url: 'https://en.wikipedia.org/wiki/Error_vector_magnitude' },
  ratio: 0.62,
  metrics: [
    { key: 'evm', label: { ar: 'EVM', en: 'EVM' }, unit: '%' },
    { key: 'snr', label: { ar: 'SNR المكافئ', en: 'Equivalent SNR' }, unit: 'dB' },
    { key: 'ord', label: { ar: 'أعلى ترتيب يسمح', en: 'highest order allowed' } }
  ],
  controls: [
    { type: 'slider', key: 'snr', label: { ar: 'SNR', en: 'SNR' }, min: 12, max: 40, step: 0.5, value: 29, format: function (x) { return x.toFixed(1) + ' dB'; } }
  ],
  render: function (v, s, m, api) {
    var ideal = LAB.qam(64);
    var sigma = Math.sqrt(1 / Math.pow(10, s.snr / 10) / 2);
    var pts = [];
    for (var i = 0; i < 900; i++) {
      var p = ideal[Math.floor(Math.random() * ideal.length)];
      pts.push([p[0] + sigma * LAB.randn(), p[1] + sigma * LAB.randn()]);
    }
    var evm = 100 * Math.sqrt(1 / Math.pow(10, s.snr / 10));
    v.iq({ points: pts, max: 1.45, color: 'rgba(55,214,194,.42)', dotR: 1.5, ideal: ideal.map(function (p) { return { i: p[0], q: p[1] }; }), rings: evm / 100 * 1.2, idealColor: 'rgba(247,178,63,.8)' });
    var limits = [{ n: '256-QAM', e: 3.5 }, { n: '64-QAM', e: 8 }, { n: '16-QAM', e: 12.5 }, { n: 'QPSK', e: 17.5 }];
    var best = limits.filter(function (l) { return evm <= l.e; })[0];
    v.text('EVM = ' + evm.toFixed(1) + '%', v.W - 14, 18, { align: 'right', size: 12, color: '#37d6c2' });
    limits.forEach(function (l, i) {
      v.text(l.n + ' ≤ ' + l.e + '%', v.W - 14, 40 + i * 15, { align: 'right', size: 9.5, color: evm <= l.e ? '#5bd97a' : 'rgba(120,145,175,.7)' });
    });
    m.evm.set(evm.toFixed(1), '%');
    m.snr.set(s.snr.toFixed(1), 'dB');
    m.ord.set(best ? best.n : api.t('لا شيء', 'none'), '');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('EVM = 100/√SNR') + ' %. الحلقة البرتقالية على المخطط هي حجم الخطأ المسموح: لو النقاط خرجت عنها، الترتيب ده مش صالح.',
      '<b>Takeaway:</b> ' + LAB.fx('EVM = 100/√SNR') + ' %. The orange circle is the allowed error radius: points outside it mean this order is not usable.'));
  }
});
