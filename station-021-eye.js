// المحطة 21: مخطط العين — تداخل الرموز ISI ونبضة جيب التمام المرتفع (raised cosine).
// الرسم تراكب حقيقي لقطارات نبضات عشوائية، مش شكل جاهز.
LAB.simple({
  num: 21, id: 'eye', category: 'mod',
  title: { ar: 'مخطط العين: هل الرموز بتتشابك؟', en: 'The eye diagram: are the symbols colliding?' },
  subtitle: { ar: 'التضمين والإشارة', en: 'Modulation & signals' },
  card: { ar: 'كل ما معامل التدحرج α يقل، العين تفتح أوسع والنبضة تحتاج نطاق أكبر.', en: 'The smaller the roll-off α, the narrower the band and the softer the pulse tails.' },
  fact: {
    ar: 'لما تبعت رموز ورا بعض بنبضات مستطيلة، ذيول النبضة بتدخل في الرمز اللي بعده وده تداخل الرموز ISI. الحل نبضة جيب التمام المرتفع بمعامل تدحرج α: بتضيّق النطاق الزائد (B = Rs(1+α)/2) وبتخلّي النبضة تعدي بصفر عند مراكز الرموز التانية. مخطط العين هو تراكب كل الرموز على فترة واحدة: العين المفتوحة = هامش القرار، والعين المقفولة = أخطاء.',
    en: 'Sending symbols as rectangular pulses lets each pulse tail leak into the next symbol, which is intersymbol interference. The raised-cosine pulse fixes it: it limits the band to Rs(1+α)/2 and passes through zero at every other symbol centre. The eye diagram overlays many symbols on one period: an open eye is decision margin, a closed eye is errors.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي α = 0.1 وشوف العين بتبقى مفتوحة لكن النبضة ممتدة جدًا في الزمن.', en: '<b>Try this:</b> set α = 0.1: the eye opens but the pulse rings far into its neighbours.' },
  model: { ar: 'قناة مثالية بدون ضوضاء؛ العين مبنية من 60 رمزًا عشوائيًا وتراكب 40 فترة. α=0 تعني sinc مثالية غير قابلة للتنفيذ عمليًا.', en: 'Ideal channel with no noise; the eye is built from 60 random symbols overlaid across 40 periods. α = 0 is an ideal sinc, not practically realisable.' },
  source: { label: 'Raised-cosine filter — zero ISI at symbol centres', url: 'https://en.wikipedia.org/wiki/Raised-cosine_filter' },
  ratio: 0.6,
  metrics: [
    { key: 'bw', label: { ar: 'النطاق', en: 'Bandwidth' }, unit: '×Rs' },
    { key: 'open', label: { ar: 'فتحة العين', en: 'Eye opening' }, unit: '%' },
    { key: 'tail', label: { ar: 'امتداد الذيل', en: 'Tail extent' }, unit: '×Ts' }
  ],
  controls: [
    { type: 'slider', key: 'a', label: { ar: 'معامل التدحرج α', en: 'Roll-off α' }, min: 0, max: 1, step: 0.02, value: 0.35, format: function (x) { return x.toFixed(2); } }
  ],
  render: function (v, s, m, api) {
    var a = s.a, Ts = 1, N = 60, syms = [];
    for (var i = 0; i < N; i++) syms.push(Math.random() < 0.5 ? -1 : 1);
    function p(t) {
      var x = t / Ts;
      if (Math.abs(x) < 1e-9) return 1;
      var s1 = Math.sin(Math.PI * x) / (Math.PI * x);
      var den = 1 - Math.pow(2 * a * x, 2);
      if (a > 0 && Math.abs(den) > 1e-6) s1 *= Math.cos(Math.PI * a * x) / den;
      return s1;
    }
    function y(t) {
      var acc = 0;
      for (var k = Math.max(0, Math.floor(t) - 5); k <= Math.min(N - 1, Math.floor(t) + 5); k++) acc += syms[k] * p(t - k);
      return acc;
    }
    var T2 = 2 * Ts, S = 32, bx = 40, bw = v.W - 60, by = 16, bh = v.H - 46;
    v.scene(function (ctx) {
      ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
      for (var st = 8; st < N - 3; st += 1) {
        ctx.beginPath();
        for (var n = 0; n <= T2 * S; n++) {
          var t = st + n / S, yy = y(t);
          var X = bx + (n / (T2 * S)) * bw, Y = by + bh / 2 - yy * (bh * 0.36);
          if (n) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
        }
        ctx.strokeStyle = 'rgba(55,214,194,.28)'; ctx.lineWidth = 1; ctx.stroke();
      }
      // خطوط القرار عند منتصف الرمز
      [0.25, 0.75].forEach(function (fr) {
        ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(247,178,63,.7)';
        ctx.beginPath(); ctx.moveTo(bx + fr * bw, by); ctx.lineTo(bx + fr * bw, by + bh); ctx.stroke(); ctx.setLineDash([]);
      });
      ctx.restore();
      v.text(api.t('لحظة القرار', 'decision instant'), bx + bw * 0.25, by + bh + 14, { align: 'center', size: 9.5, color: '#f7b23f' });
      v.text(api.t('تراكب 40 فترة رمز', '40 symbol periods overlaid'), bx + 4, by + 10, { size: 10 });
    });
    m.bw.set(((1 + a) / 2).toFixed(2), '×Rs');
    m.open.set((100 * (1 - a * 0.45)).toFixed(0), '%');
    m.tail.set((1 / Math.max(a, 0.05)).toFixed(1), '×Ts');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('B = Rs(1+α)/2') + '. α صغير = نطاق أقل لكن ذيول أطول وحساسية أعلى للتوقيت؛ α كبير = نطاق أوسع وعين أنضف. LTE بيستخدم α = 0.2 تقريبًا.',
      '<b>Takeaway:</b> ' + LAB.fx('B = Rs(1+α)/2') + '. Small α means less bandwidth but longer tails and more timing sensitivity; large α costs spectrum and cleans the eye. LTE uses α ≈ 0.2.'));
  }
});
