// المحطة 14: تضمين السعة AM — الموجة الحاملة + حزبان جانبيان، ومعامل التضمين
// بيحدد القدرة والتشويه. القدرة = Pc(1 + m²/2) والكفاءة = m²/(2 + m²).
LAB.simple({
  num: 14, id: 'am', category: 'mod',
  title: { ar: 'تضمين السعة AM: حامل وحزبان جانبيان', en: 'Amplitude modulation: a carrier and two sidebands' },
  subtitle: { ar: 'التضمين والإشارة', en: 'Modulation & signals' },
  card: { ar: 'عند m=1: القدرة بقت 1.5 ضعف الحامل، والكفاءة 33% بس — باقي القدرة في الحامل.', en: 'At m = 1 the power is 1.5× the carrier but efficiency is only 33%: the rest sits in the carrier.' },
  fact: {
    ar: 'تضمين السعة بيغيّر ارتفاع الموجة الحاملة حسب الصوت، والنتيجة في الترددات: حامل في النص وحزبان جانبيان على مسافة تردد الصوت منه. معامل التضمين m هو نسبة تغيّر السعة؛ لو زاد عن 1 بيحصل تشويه (over-modulation). القدرة الكلية بتزيد بـ m²/2، لكن الجزء اللي بيحمل المعلومة هو الحزبان بس، وده سبب كفاءة AM الضعيفة.',
    en: 'Amplitude modulation varies the carrier height with the audio, and in frequency it produces a carrier in the middle plus two sidebands spaced by the audio frequency. The modulation index m is the fractional change in amplitude; above 1 it over-modulates and distorts. Total power rises by m²/2, but only the sidebands carry information, which is why AM efficiency is poor.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي m = 1.4 وشوف الغلاف بيقطع (تشويه)، وبعدها رجّعه 0.5.', en: '<b>Try this:</b> set m = 1.4 and watch the envelope clip, then return to 0.5.' },
  model: { ar: 'الحامل مرسوم على 8 أضعاف تردد الصوت عشان يبان؛ في الواقع النسبة آلاف المرات. الحسابات على m وتردد الصوت الحقيقيين.', en: 'The carrier is drawn at 8× the audio frequency so it is visible; in reality the ratio is thousands. The numbers use the real m and audio frequency.' },
  source: { label: 'Amplitude modulation — power Pt = Pc(1 + m²/2)', url: 'https://en.wikipedia.org/wiki/Amplitude_modulation' },
  ratio: 0.5,
  metrics: [
    { key: 'm', label: { ar: 'معامل التضمين', en: 'Modulation index' } },
    { key: 'p', label: { ar: 'القدرة الكلية', en: 'Total power' }, unit: '×Pc' },
    { key: 'eff', label: { ar: 'كفاءة القدرة', en: 'Power efficiency' }, unit: '%' }
  ],
  controls: [
    { type: 'slider', key: 'm', label: { ar: 'معامل التضمين m', en: 'Modulation index m' }, min: 0, max: 1.5, step: 0.01, value: 1, format: function (x) { return x.toFixed(2); } },
    { type: 'slider', key: 'fm', label: { ar: 'تردد الصوت', en: 'Audio frequency' }, min: 0.3, max: 5, step: 0.1, value: 1, format: function (x) { return x.toFixed(1) + ' kHz'; } }
  ],
  render: function (v, s, m, api) {
    var fm = s.fm * 1000, fc = 8 * fm, T = 2 / fm;
    var env = function (t) { return 1 + s.m * Math.cos(2 * Math.PI * fm * t); };
    v.wave({
      tMin: 0, tMax: T, yMin: -1.6, yMax: 1.6,
      fn: function (t) { return env(t) * Math.cos(2 * Math.PI * fc * t); },
      fn2: env, color: '#37d6c2', color2: '#f7b23f',
      xLabel: { ar: 'الزمن (دورات الصوت)', en: 'time (audio cycles)' }
    });
    v.text(api.t('الغلاف', 'envelope') + ' 1 + m·cos', 16, 14, { size: 10.5, color: '#f7b23f' });
    // طيف مصغّر: حامل + حزبان
    var sx = v.W * 0.70, sw = v.W * 0.27, sy = 20, sh = 64;
    v.scene(function (ctx) {
      ctx.strokeStyle = 'rgba(120,160,200,.35)'; ctx.strokeRect(sx, sy, sw, sh);
      v.text(api.t('الطيف', 'spectrum'), sx + 4, sy - 6, { size: 10 });
      var cx = sx + sw / 2;
      function line(dx, amp, col, lbl) {
        var h = amp * (sh - 18);
        ctx.strokeStyle = col; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx + dx, sy + sh - 4); ctx.lineTo(cx + dx, sy + sh - 4 - h); ctx.stroke();
        v.text(lbl, cx + dx, sy + sh - 6 - h, { align: 'center', size: 9, mono: true, color: col });
      }
      line(0, 1, '#37d6c2', '1');
      line(-sw * 0.18, s.m / 2, '#f7b23f', (s.m / 2).toFixed(2));
      line(sw * 0.18, s.m / 2, '#f7b23f', (s.m / 2).toFixed(2));
      v.text('fc − fm', cx - sw * 0.18, sy + sh + 11, { align: 'center', size: 8.5 });
      v.text('fc', cx, sy + sh + 11, { align: 'center', size: 8.5 });
      v.text('fc + fm', cx + sw * 0.18, sy + sh + 11, { align: 'center', size: 8.5 });
    });
    var pt = 1 + s.m * s.m / 2, eff = (s.m * s.m / 2) / pt * 100;
    m.m.set(s.m.toFixed(2), '');
    m.p.set(pt.toFixed(3), '×Pc');
    m.eff.set(eff.toFixed(1), '%');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('Pt = Pc(1 + m²/2)') + ' والكفاءة = ' + LAB.fx('m²/(2+m²)') + '. أقصى كفاءة لـ AM هي 33% عند m=1، وده اللي خلى FM وSSB يكسبوا في الراديو.',
      '<b>Takeaway:</b> ' + LAB.fx('Pt = Pc(1 + m²/2)') + ' and efficiency = ' + LAB.fx('m²/(2+m²)') + '. AM tops out at 33% at m = 1, which is why FM and SSB took over.'));
  }
});
