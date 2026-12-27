// المحطة 3: الديسيبل والـ dBm — تحويل بين النسبة الخطية واللوغاريتمية،
// ومقياس dBm واحد يوضّح كل القدرات من ضوضاء المستقبل لحرارة 1 كيلووات.
LAB.simple({
  num: 3, id: 'dbm', category: 'rf',
  title: { ar: 'الديسيبل وdBm: ليه بنقيس القدرة باللوغاريتم', en: 'Decibels and dBm: why power is measured in logs' },
  subtitle: { ar: 'القدرة والديسيبل', en: 'Power & decibels' },
  card: { ar: 'من -120 dBm (إشارة ضعيفة جدًا) لـ +60 dBm: مقياس واحد يغطي 18 مرتبة عشرية.', en: 'From −120 dBm to +60 dBm: one scale covers eighteen orders of magnitude.' },
  fact: {
    ar: 'الديسيبل بيحوّل الضرب لجمع: مضاعفة القدرة = +3 dB، وعشرة أضعاف = +10 dB، وألف ضعف = +30 dB. والـ dBm هو القدرة بالنسبة لملي وات: 0 dBm = 1 mW، و30 dBm = 1 وات، و-100 dBm = 0.0000000001 وات. الميزة إن سلسلة من المكتسبات والفقد بتتحسب بالجمع بدل الضرب، والمدى الواسع بيتضغط في أرقام صغيرة.',
    en: 'Decibels turn multiplication into addition: double the power is +3 dB, ten times is +10 dB, a thousand times is +30 dB. dBm is power relative to one milliwatt: 0 dBm = 1 mW, 30 dBm = 1 W, −100 dBm = 0.0000000001 W. A chain of gains and losses then adds up instead of multiplying, and a huge range compresses into small numbers.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك القدرة بالملي وات وشوف الـ dBm بيتغيّر إزاي: من 1 لـ 2 ملي وات = +3 dB بس.',
    en: '<b>Try this:</b> move the power in milliwatts and watch dBm: 1 mW to 2 mW is only +3 dB.'
  },
  model: {
    ar: 'المعادلات مباشرة بدون تقريب. المقياس المرسوم يبدأ من -120 dBm وينتهي عند +60 dBm؛ القيم خارجه تُقصّ للطرف.',
    en: 'The equations are exact. The drawn scale runs from −120 dBm to +60 dBm; values outside are clamped to the ends.'
  },
  source: { label: 'dBm — power relative to 1 milliwatt, 10·log10(P/1 mW)', url: 'https://en.wikipedia.org/wiki/DBm' },
  ratio: 0.5,
  metrics: [
    { key: 'dbm', label: { ar: 'القدرة', en: 'Power' }, unit: 'dBm' },
    { key: 'w', label: { ar: 'بالملي وات', en: 'milliwatts' }, unit: 'mW' },
    { key: 'dbw', label: { ar: 'بالديسيبل وات', en: 'dBW' }, unit: 'dBW' }
  ],
  controls: [
    {
      type: 'slider', key: 'p', label: { ar: 'القدرة (ملي وات)', en: 'Power (mW)' }, min: -6, max: 3, step: 0.01, value: 0,
      format: function (x) { return LAB.si(Math.pow(10, x), 'mW', 2); }
    }
  ],
  render: function (v, s, m, api) {
    var pmw = Math.pow(10, s.p);
    var dbm = 10 * Math.log10(pmw);
    var marks = [
      { d: -120, t: 'thermal floor' }, { d: -100, t: 'phone rx' }, { d: -70, t: 'Wi-Fi weak' },
      { d: -40, t: 'Wi-Fi strong' }, { d: 0, t: '1 mW' }, { d: 20, t: '100 mW' },
      { d: 30, t: '1 W' }, { d: 50, t: '100 W' }
    ];
    var bx = 24, by = v.H * 0.42, bw = v.W - 48;
    function X(d) { return bx + (d + 120) / 180 * bw; }
    v.scene(function (ctx) {
      var g = ctx.createLinearGradient(bx, 0, bx + bw, 0);
      g.addColorStop(0, '#1b2b44'); g.addColorStop(0.55, '#1f4d5c'); g.addColorStop(1, '#5a3a1a');
      ctx.fillStyle = g; ctx.fillRect(bx, by, bw, 12);
      ctx.strokeStyle = 'rgba(120,160,200,.4)'; ctx.strokeRect(bx, by, bw, 12);
      marks.forEach(function (mk) {
        var x = X(mk.d);
        ctx.strokeStyle = 'rgba(160,190,220,.5)'; ctx.beginPath(); ctx.moveTo(x, by + 12); ctx.lineTo(x, by + 18); ctx.stroke();
        v.text(String(mk.d), x, by + 30, { align: 'center', size: 9.5, mono: true, color: 'rgba(150,175,205,.8)' });
        v.text(mk.t, x, by + 44, { align: 'center', size: 9, color: 'rgba(120,145,175,.85)' });
      });
      var x = X(LAB.clamp(dbm, -120, 60));
      ctx.fillStyle = '#f7b23f'; ctx.beginPath();
      ctx.moveTo(x, by - 4); ctx.lineTo(x - 7, by - 16); ctx.lineTo(x + 7, by - 16); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#f7b23f'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x, by - 4); ctx.lineTo(x, by + 12); ctx.stroke();
      v.text(dbm.toFixed(1) + ' dBm', LAB.clamp(x, bx + 40, bx + bw - 40), by - 24, { align: 'center', size: 15, color: '#f7b23f', weight: '800' });
      v.text(api.t('مقياس القدرة', 'power scale') + ' (dBm)', bx, by - 40, { size: 11 });
    });
    // جدول صغير للتحويلات الثابتة
    var rows = [[2, '+3.0'], [10, '+10.0'], [100, '+20.0'], [1000, '+30.0']];
    var ty = v.H * 0.14;
    v.text(api.t('نسبة خطية', 'ratio') + '  →  dB', v.W - 24, ty, { align: 'right', size: 11, color: 'rgba(160,185,215,.9)' });
    rows.forEach(function (r, i) {
      v.text('×' + r[0] + '  →  ' + r[1] + ' dB', v.W - 24, ty + 18 + i * 16, { align: 'right', size: 11, mono: true, color: '#37d6c2' });
    });
    m.dbm.set(dbm.toFixed(1), 'dBm');
    m.w.set(LAB.si(pmw, 'mW', 3), '');
    m.dbw.set((dbm - 30).toFixed(1), 'dBW');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('dB = 10·log10(P2/P1)') + ' و' + LAB.fx('dBm = 10·log10(P/1mW)') + '. الجمع في الديسيبل = ضرب في النسبة الخطية، وده اللي بيخلّي حساب الوصلة كلها جمع بسيط.',
      '<b>Takeaway:</b> ' + LAB.fx('dB = 10·log10(P2/P1)') + ' and ' + LAB.fx('dBm = 10·log10(P/1mW)') + '. Addition in decibels is multiplication in linear terms, which is what makes a whole link budget simple addition.'));
  }
});
