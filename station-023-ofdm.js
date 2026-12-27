// المحطة 23: تعامد حوامل OFDM — الحوامل متباعدة Δf = 1/Tu، وكل حامل بيقع
// عند أصفار التانية. أي إزاحة في التردد بتولّد تداخل بين الحوامل ICI.
LAB.simple({
  num: 23, id: 'ofdm', category: 'mod',
  title: { ar: 'OFDM: حوامل متعامدة تشارك نفس النطاق', en: 'OFDM: orthogonal subcarriers sharing one band' },
  subtitle: { ar: 'التضمين متعدد الحوامل', en: 'Multicarrier' },
  card: { ar: 'كل حامل sinc بيقع عند أصفار الباقي. إزاحة 0.1 من التباعد = تداخل −20 dB.', en: 'Each sinc sits on the zeros of the others. A 0.1 offset in spacing means −20 dB of interference.' },
  fact: {
    ar: 'OFDM بيقسّم النطاق لعشرات أو مئات الحوامل، كل واحد بيحمل رموز بطيئة. الحوامل متباعدة بمسافة Δf = 1/Tu، وده بيخلّي طيف كل حامل يعدي بصفر عند مركز الحوامل التانية — وده معنى «متعامدة»: مش متباعدة، لكن مش متداخلة في لحظة القياس. الميزة إن كل حامل بيتعامل مع قناة ضيقة (تلاشي مسطّح)، والعيب حساسية عالية لإزاحة التردد والتوقيت.',
    en: 'OFDM splits the band into tens or hundreds of subcarriers, each carrying slow symbols. They are spaced Δf = 1/Tu, which makes each subcarrier’s spectrum pass through zero at every other subcarrier’s centre: that is what orthogonal means, not separated but non-interfering at the sampling instant. Each subcarrier then sees a narrow, flat channel; the cost is sensitivity to frequency and timing offset.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد الإزاحة لـ 0.5 وشوف الحوامل بتتداخل ويظهر تداخل ICI.', en: '<b>Try this:</b> push the offset to 0.5 and watch the subcarriers interfere.' },
  model: { ar: 'ثمانية حوامل فقط للعرض؛ الشكل طيف sinc المثالي بدون تشكيل نبضة أو تسريب طيفي من المُرسِل.', en: 'Eight subcarriers are drawn; the shape is the ideal sinc spectrum without pulse shaping or transmitter spectral leakage.' },
  source: { label: 'OFDM — subcarrier spacing Δf = 1/Tu, orthogonality', url: 'https://en.wikipedia.org/wiki/Orthogonal_frequency-division_multiplexing' },
  ratio: 0.54,
  metrics: [
    { key: 'ici', label: { ar: 'تداخل الحوامل', en: 'ICI level' }, unit: 'dB' },
    { key: 'n', label: { ar: 'عدد الحوامل', en: 'Subcarriers' } },
    { key: 'sp', label: { ar: 'التباعد', en: 'Spacing' }, unit: 'kHz' }
  ],
  controls: [
    { type: 'slider', key: 'off', label: { ar: 'إزاحة التردد (×Δf)', en: 'Frequency offset (×Δf)' }, min: 0, max: 0.5, step: 0.01, value: 0, format: function (x) { return x.toFixed(2); } },
    { type: 'slider', key: 'tu', label: { ar: 'زمن الرمز المفيد Tu', en: 'Useful symbol time Tu' }, min: 10, max: 200, step: 1, value: 66.7, format: function (x) { return x.toFixed(0) + ' µs'; } }
  ],
  render: function (v, s, m, api) {
    var N = 8, half = 3.6;
    function sinc(x) { return Math.abs(x) < 1e-9 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x); }
    var series = [];
    for (var k = -3; k <= 3; k++) {
      var pts = [];
      for (var f = -half; f <= half; f += 0.02) {
        var x = f - k - s.off;
        pts.push([f, 20 * Math.log10(Math.abs(sinc(x)) + 1e-4)]);
      }
      series.push({ pts: pts, color: k === 0 ? '#f7b23f' : 'rgba(55,214,194,.75)', width: k === 0 ? 2.4 : 1.3 });
    }
    v.plot({
      x: { min: -half, max: half, label: { ar: 'التردد (بوحدات Δf)', en: 'frequency (in Δf)' } },
      y: { min: -40, max: 6, label: { ar: 'الطيف (dB)', en: 'spectrum (dB)' } },
      series: series,
      vlines: [0].map(function (x) { return { x: x, color: 'rgba(239,100,114,.5)', dash: [3, 4] }; }),
      legend: false
    });
    var ici = 0;
    for (var k2 = -3; k2 <= 3; k2++) if (k2 !== 0) ici += Math.pow(sinc(k2 + s.off), 2);
    var iciDb = 10 * Math.log10(ici + 1e-12);
    v.text(api.t('حامل مركزي + 6 حوامل حوله', 'centre subcarrier + 6 around it'), 16, 14, { size: 10.5 });
    m.ici.set(s.off === 0 ? '−∞' : iciDb.toFixed(1), 'dB');
    m.n.set(String(N), '');
    m.sp.set((1 / (s.tu * 1e-6) / 1e3).toFixed(1), 'kHz');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('Δf = 1/Tu') + '. التعامد مش صفر تداخل مطلق، لكنه صفر عند نقطة القياس بالظبط؛ أي إزاحة تردد بتحوّله لتداخل، وده سبب حاجة OFDM لمزامنة دقيقة.',
      '<b>Takeaway:</b> ' + LAB.fx('Δf = 1/Tu') + '. Orthogonality is not zero interference everywhere, it is zero exactly at the sampling instant; any frequency offset turns it into interference, which is why OFDM needs tight synchronisation.'));
  }
});
