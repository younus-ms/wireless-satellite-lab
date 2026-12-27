// المحطة 68: تلاشي المطر — فقد نوعي γ = k·R^α (معاملات ITU-R P.838)،
// ومسار فعّال من ارتفاع المطر وزاوية الارتفاع.
LAB.simple({
  num: 68, id: 'rain', category: 'satlink',
  title: { ar: 'المطر: عدو النطاقات العالية', en: 'Rain: the enemy of high bands' },
  subtitle: { ar: 'وصلة القمر', en: 'Satellite link' },
  card: { ar: 'مطر 50 مم/س على 20 جيجاهرتز = 3.6 dB/كم، وعلى 6 جيجاهرتز 0.16 dB/كم.', en: '50 mm/h rain gives 3.6 dB/km at 20 GHz and 0.16 dB/km at 6 GHz.' },
  fact: {
    ar: 'قطرات المطر بتمتص وتشتت الموجات القصيرة، والفقد النوعي (dB لكل كيلومتر) بيتحسب بمعادلة أسّية: γ = k·R^α حيث R شدة المطر وk وα معاملات تعتمد على التردد والاستقطاب. الفقد الكلي = γ × المسار الفعّال في المطر (ارتفاع طبقة المطر ÷ جيب زاوية الارتفاع، مضروب في معامل اختزال). عشان كده أنظمة Ka بتحتاج هوامش مطر 6–10 dB، وبتستخدم تنويع موقع أو قدرة متغيرة.',
    en: 'Rain drops absorb and scatter short wavelengths, and specific attenuation in dB per kilometre follows a power law: γ = k·R^α, where R is rain rate and k and α depend on frequency and polarization. Total fade is γ times the effective path through rain (rain height divided by the sine of elevation, with a reduction factor). That is why Ka systems carry 6–10 dB of rain margin and use site diversity or variable power.'
  },
  tryThis: { ar: '<b>جرّب:</b> نفس المطر على 30 جيجاهرتز: الفقد بيقفز لضعف قيمته على 20.', en: '<b>Try this:</b> the same rain at 30 GHz roughly doubles the fade seen at 20.' },
  model: { ar: 'معاملات ITU-R P.838 المبسّطة، ارتفاع مطر 4 كم، معامل اختزال 0.7؛ الأرقام تقديرية للتخطيط وليست قياسًا لموقع.', en: 'Simplified ITU-R P.838 coefficients, 4 km rain height and a 0.7 reduction factor; figures are planning estimates, not site measurements.' },
  source: { label: 'ITU-R P.838 specific rain attenuation γ = k·R^α', url: 'https://en.wikipedia.org/wiki/Rain_fade' },
  ratio: 0.54,
  metrics: [
    { key: 'g', label: { ar: 'الفقد النوعي', en: 'Specific attenuation' }, unit: 'dB/km' },
    { key: 'l', label: { ar: 'المسار في المطر', en: 'Rain path' }, unit: 'km' },
    { key: 'a', label: { ar: 'الفقد الكلي', en: 'Total fade' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'r', label: { ar: 'شدة المطر', en: 'Rain rate' }, min: 1, max: 100, step: 1, value: 50, format: function (x) { return x + ' mm/h'; } },
    { type: 'seg', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, value: 20, options: [{ value: 6, label: { ar: '6 GHz', en: '6 GHz' } }, { value: 12, label: { ar: '12', en: '12' } }, { value: 20, label: { ar: '20', en: '20' } }, { value: 30, label: { ar: '30', en: '30' } }] },
    { type: 'slider', key: 'el', label: { ar: 'زاوية الارتفاع', en: 'Elevation' }, min: 5, max: 90, step: 1, value: 30, format: function (x) { return x + '°'; } }
  ],
  render: function (v, s, m, api) {
    var K = { 6: [0.00175, 1.308], 12: [0.0188, 1.217], 20: [0.0751, 1.099], 30: [0.187, 1.021] };
    var ka = K[s.f], g = ka[0] * Math.pow(s.r, ka[1]);
    var L = 4 / Math.sin(s.el * Math.PI / 180) * 0.7;
    var A = g * L;
    var freqs = [6, 12, 20, 30];
    v.bars({
      labels: freqs.map(function (f) { return { ar: f + ' GHz', en: f + ' GHz' }; }),
      values: freqs.map(function (f) { return K[f][0] * Math.pow(s.r, K[f][1]); }),
      max: 6,
      colors: freqs.map(function (f) { return f === s.f ? '#f7b23f' : 'rgba(55,214,194,.55)'; }),
      valueFmt: function (val) { return val.toFixed(2); }
    });
    v.text(api.t('الفقد النوعي (dB/كم) عند ', 'specific attenuation (dB/km) at ') + s.r + ' mm/h', v.W / 2, v.H - 8, { align: 'center', size: 10.5 });
    m.g.set(g.toFixed(2), 'dB/km');
    m.l.set(L.toFixed(1), 'km');
    m.a.set(A.toFixed(1), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('γ = k·R^α') + '. الفقد بيكبر أُسّيًا مع شدة المطر وخطيًا مع التردد تقريبًا، وعشان كده النطاقات العالية بتحتاج هوامش مطر محسوبة في التصميم.',
      '<b>Takeaway:</b> ' + LAB.fx('γ = k·R^α') + '. Fade grows steeply with rain rate and roughly linearly with frequency, so high bands must carry computed rain margins.'));
  }
});
