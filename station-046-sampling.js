// المحطة 46: أخذ العينات والطي (aliasing) في SDR — إشارة أعلى من نصف معدل
// العينات بتظهر كتردد مختلف، ومش ممكن نفرّق بينهم بعد كده.
LAB.simple({
  num: 46, id: 'sampling', category: 'radar',
  title: { ar: 'الطي: إشارة عالية بتظهر كأنها منخفضة', en: 'Aliasing: a high frequency that pretends to be low' },
  subtitle: { ar: 'SDR وأخذ العينات', en: 'SDR & sampling' },
  card: { ar: 'معدل 40 ميجاعينة/ث: أي إشارة فوق 20 ميجاهرتز بتظهر في مكان تاني — ومش ممكن تتفرّق.', en: 'At 40 Msample/s any signal above 20 MHz reappears somewhere else, indistinguishable.' },
  fact: {
    ar: 'نظرية أخذ العينات: لازم معدل العينات يبقى أكبر من ضعف أعلى تردد (نايكويست)، وإلا الإشارة بتتطابق مع تردد تاني منخفض. في SDR ده معناه إن أي إشارة قوية بره النطاق المطلوب بتدخل كإشارة وهمية جوه النطاق — وده أشهر خطأ في بناء راديو معرف بالبرمجيات. الحل مرشح تمرير منخفض قبل المحوّل، أو اختيار معدل عينات أذكى للاستفادة من الطي عن قصد.',
    en: 'Sampling theory says the sample rate must exceed twice the highest frequency (Nyquist); otherwise the signal maps onto a lower frequency. In an SDR that means a strong out-of-band signal appears as a ghost inside your band, the classic mistake in software radio. The cure is an anti-alias low-pass filter ahead of the converter, or deliberate undersampling that uses aliasing on purpose.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي التردد 60 ميجاهرتز والمعدل 40: هيظهر عند 20 ميجاهرتز.', en: '<b>Try this:</b> set 60 MHz with a 40 Msample/s rate: it appears at 20 MHz.' },
  model: { ar: 'عينة مثالية بدون ضوضاء أو ارتداد مرشح؛ التردد الظاهر محسوب بالطي على أقرب مضاعف لمعدل العينات.', en: 'Ideal sampling with no noise or filter roll-off; the apparent frequency is the alias onto the nearest multiple of the sample rate.' },
  source: { label: 'Nyquist–Shannon sampling theorem · aliasing', url: 'https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem' },
  ratio: 0.52,
  metrics: [
    { key: 'al', label: { ar: 'التردد الظاهر', en: 'Apparent frequency' }, unit: 'MHz' },
    { key: 'ny', label: { ar: 'حد نايكويست', en: 'Nyquist limit' }, unit: 'MHz' },
    { key: 'ok', label: { ar: 'الحالة', en: 'Status' } }
  ],
  controls: [
    { type: 'slider', key: 'fs', label: { ar: 'معدل العينات', en: 'Sample rate' }, min: 1, max: 200, step: 1, value: 40, format: function (x) { return x + ' MHz'; } },
    { type: 'slider', key: 'f', label: { ar: 'تردد الإشارة', en: 'Signal frequency' }, min: 1, max: 300, step: 1, value: 60, format: function (x) { return x + ' MHz'; } }
  ],
  render: function (v, s, m, api) {
    var alias = Math.abs(s.f - s.fs * Math.round(s.f / s.fs));
    var nyq = s.fs / 2;
    var ok = s.f < nyq;
    var bx = 40, bw = v.W - 70, by = v.H * 0.34, bh = 74;
    var span = Math.max(s.f, s.fs) * 1.05;
    function X(f) { return bx + f / span * bw; }
    v.scene(function (ctx) {
      for (var k = 0; k <= Math.ceil(span / s.fs); k++) {
        var x0 = X(k * s.fs), x1 = X((k + 1) * s.fs);
        ctx.fillStyle = k % 2 ? 'rgba(20,32,50,.5)' : 'rgba(12,20,32,.5)';
        ctx.fillRect(x0, by, Math.min(x1, bx + bw) - x0, bh);
        v.text('Z' + k, x0 + 4, by + 12, { size: 9, mono: true, color: 'rgba(140,165,195,.8)' });
      }
      var xs = X(s.f);
      ctx.strokeStyle = ok ? '#5bd97a' : '#ef6472'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(xs, by + bh); ctx.lineTo(xs, by + 14); ctx.stroke();
      v.text(LAB.si(s.f * 1e6, 'Hz', 1), xs, by + 8, { align: 'center', size: 10, color: ok ? '#5bd97a' : '#ef6472' });
      var xa = X(alias);
      ctx.setLineDash([4, 4]); ctx.strokeStyle = '#f7b23f'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(xa, by + bh); ctx.lineTo(xa, by + 26); ctx.stroke(); ctx.setLineDash([]);
      v.text(api.t('يظهر هنا', 'appears here') + ' ' + alias + ' MHz', xa, by + bh + 18, { align: 'center', size: 10.5, color: '#f7b23f' });
      var xn = X(nyq);
      ctx.setLineDash([6, 4]); ctx.strokeStyle = 'rgba(154,140,248,.8)';
      ctx.beginPath(); ctx.moveTo(xn, by - 6); ctx.lineTo(xn, by + bh); ctx.stroke(); ctx.setLineDash([]);
      v.text('fs/2 = ' + nyq + ' MHz', xn, by - 12, { align: 'center', size: 10, color: 'rgba(154,140,248,.95)' });
      v.text(api.t('المحور: التردد (ميجاهرتز) — المناطق بين مضاعفات معدل العينات', 'axis: frequency (MHz), zones between sample-rate multiples'), bx, by + bh + 38, { size: 9.5 });
    });
    m.al.set(String(alias), 'MHz');
    m.ny.set(String(nyq), 'MHz');
    m.ok.set(ok ? api.t('سليم', 'clean') : api.t('مطوي', 'aliased'), '');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('f < fs/2') + ' شرط لا مفر منه. بعد الطي مفيش طريقة تفرّق بين الإشارة الأصلية والوهمية، فالحل مرشح قبل المحوّل.',
      '<b>Takeaway:</b> ' + LAB.fx('f < fs/2') + ' is unavoidable. After aliasing there is no way to tell the original from the ghost, so the fix is a filter before the converter.'));
  }
});
