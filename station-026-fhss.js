// المحطة 26: القفز الترددي FHSS — القفز بين قنوات بترتيب معروف للطرفين،
// فالتشويش على جزء من النطاق بيأثر على نسبة من الرموز فقط.
LAB.simple({
  num: 26, id: 'fhss', category: 'mod',
  title: { ar: 'FHSS: القفز أسرع من التشويش', en: 'FHSS: hop faster than the jammer' },
  subtitle: { ar: 'الطيف المنتشر', en: 'Spread spectrum' },
  card: { ar: '1600 قفزة/ثانية (بلوتوث كلاسيك) = 625 ميكروثانية للقفزة؛ التشويش بيصيب جزء فقط.', en: '1,600 hops per second (classic Bluetooth) is 625 µs per hop; a partial jammer only hits a fraction.' },
  fact: {
    ar: 'بدل ما تنتشر الإشارة بالكود، FHSS بيقفز بين ترددات كثيرة بترتيب شبه عشوائي يعرفه المُرسِل والمستقبل. لو فيه تشويش على نسبة p من النطاق، نسبة الرموز المصابة ≈ p، والباقي بيعدي سليم — وده بيخلي النظام يشتغل حتى مع تشويش جزئي قوي. بلوتوث الكلاسيك بيقفز 1600 مرة/ثانية على 79 قناة، وBLE بيستخدم 40 قناة بتباعد 2 ميجاهرتز.',
    en: 'Instead of spreading with a code, FHSS jumps between many frequencies in a pseudo-random order both ends know. If a jammer covers a fraction p of the band, roughly that fraction of symbols is hit and the rest pass cleanly, so the system survives strong partial jamming. Classic Bluetooth hops 1,600 times a second over 79 channels; BLE uses 40 channels spaced 2 MHz.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد نسبة التشويش لـ 40% وشوف نسبة الرموز السليمة بتنزل لنفس الرقم.', en: '<b>Try this:</b> raise the jammed fraction to 40% and watch good symbols fall to the same share.' },
  model: { ar: 'نموذج احتمالي: الإصابة مستقلة لكل قفزة، بدون إعادة إرسال أو تصحيح أخطاء أو تعارض مع شبكات أخرى.', en: 'A probabilistic model: hits are independent per hop, with no retransmission, error correction or co-channel collision.' },
  source: { label: 'Frequency-hopping spread spectrum — Bluetooth 1600 hops/s', url: 'https://en.wikipedia.org/wiki/Frequency-hopping_spread_spectrum' },
  ratio: 0.5,
  metrics: [
    { key: 'dwell', label: { ar: 'زمن القفزة', en: 'Dwell time' }, unit: 'µs' },
    { key: 'hit', label: { ar: 'إصابات في الثانية', en: 'Hits per second' } },
    { key: 'good', label: { ar: 'رموز سليمة', en: 'Clean symbols' }, unit: '%' }
  ],
  controls: [
    { type: 'slider', key: 'hop', label: { ar: 'معدل القفز', en: 'Hop rate' }, min: 50, max: 5000, step: 50, value: 1600, format: function (x) { return LAB.fmt(x) + ' /s'; } },
    { type: 'slider', key: 'jam', label: { ar: 'نسبة النطاق المشوّش', en: 'Jammed fraction' }, min: 0, max: 0.6, step: 0.01, value: 0.15, format: function (x) { return (x * 100).toFixed(0) + '%'; } }
  ],
  render: function (v, s, m, api) {
    var n = 60, bx = 16, bw = v.W - 32, by = v.H * 0.42, bh = 46;
    var cw = bw / n;
    v.scene(function (ctx) {
      var hits = 0;
      for (var i = 0; i < n; i++) {
        // ترتيب شبه عشوائي ثابت لكل فهرس: نفس الرسم لكل قيمة متحكم
        var r = Math.abs(Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1;
        var jammed = r < s.jam;
        if (jammed) hits++;
        ctx.fillStyle = jammed ? 'rgba(239,100,114,.55)' : 'rgba(55,214,194,.35)';
        ctx.fillRect(bx + i * cw + 1, by, cw - 2, bh);
        ctx.strokeStyle = jammed ? '#ef6472' : '#37d6c2'; ctx.lineWidth = 1;
        ctx.strokeRect(bx + i * cw + 1, by, cw - 2, bh);
      }
      v.text(api.t('كل مربع = قفزة ترددية؛ الأحمر = قفزة وقعت في التشويش', 'each box is one hop; red landed in the jammer'), bx, by - 12, { size: 10.5 });
      v.text(api.t('النطاق', 'band'), bx - 4, by + bh + 18, { size: 10, align: 'left' });
      v.text(api.t('الزمن', 'time') + ' →', bx + bw - 4, by + bh + 18, { size: 10, align: 'right' });
      v.text(n + api.t(' قفزة معروضة', ' hops shown'), bx, by + bh + 40, { size: 10 });
    });
    m.dwell.set((1e6 / s.hop).toFixed(0), 'µs');
    m.hit.set(LAB.fmt(Math.round(s.hop * s.jam)), '');
    m.good.set(((1 - s.jam) * 100).toFixed(0), '%');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> FHSS بيحوّل التشويش الجزئي لفقد نسبي: ' + LAB.fx('الرموز السليمة ≈ 1 − p') + '. القفز الأسرع بيقصّر زمن التعرض، وده جوهر مقاومة بلوتوث للتشويش.',
      '<b>Takeaway:</b> FHSS turns partial jamming into proportional loss: ' + LAB.fx('clean symbols ≈ 1 − p') + '. Faster hopping shortens exposure, which is the heart of Bluetooth’s jamming resistance.'));
  }
});
