// المحطة 13: شانون مقابل الأنظمة الحقيقية — كفاءة طيفية نظرية عند SNR معين
// مقابل ما تحققه التضمينات العملية عند نفس الشرط.
LAB.simple({
  num: 13, id: 'gap', category: 'capacity',
  title: { ar: 'الفجوة بين شانون والأنظمة الحقيقية', en: 'The gap between Shannon and real systems' },
  subtitle: { ar: 'السعة والضوضاء', en: 'Capacity & noise' },
  card: { ar: 'عند 20 dB: شانون بيقول 6.7 بت/هرتز، و256-QAM عمليًا 8 بت/هرتز عند SNR أعلى بكتير.', en: 'At 20 dB Shannon allows 6.7 bit/s/Hz; 256-QAM carries 8 bit/s/Hz but only at much higher SNR.' },
  fact: {
    ar: 'كل ترتيب تضمين ليه حد أدنى من SNR عشان يشتغل بمعدل خطأ مقبول: QPSK بيحتاج حوالي 10 dB، 16-QAM حوالي 17، 64-QAM حوالي 23، و256-QAM حوالي 29 dB (عند BER 10⁻⁶ تقريبًا). فوق كل حد بيزيد عدد البتات في الرمز، وتحته النظام بيقلّل الترتيب. الفرق بين منحنى شانون وأعلى ترتيب شغال هو «الفجوة»، وبتتقلّص بالترميز الأقوى (LDPC/Turbo).',
    en: 'Each modulation order has a minimum SNR to work at an acceptable error rate: QPSK about 10 dB, 16-QAM 17, 64-QAM 23, 256-QAM 29 dB at BER near 10⁻⁶. Above each threshold the bit per symbol rises; below it the system drops order. The distance between the Shannon curve and the highest working order is the gap, and stronger coding (LDPC/Turbo) narrows it.'
  },
  tryThis: { ar: '<b>جرّب:</b> حرّك SNR من 5 لـ 35 dB وشوف الترتيب الشغال بيتغيّر إزاي.', en: '<b>Try this:</b> slide SNR from 5 to 35 dB and watch the usable order change.' },
  model: { ar: 'حدود التشغيل محسوبة من معادلة BER التقريبية لـ M-QAM عند 10⁻⁶ بدون ترميز قناة؛ الأنظمة الحقيقية بتكسب 3–6 dB بالترميز.', en: 'Thresholds come from the approximate M-QAM BER formula at 10⁻⁶ with no channel coding; real systems gain 3–6 dB from coding.' },
  source: { label: 'M-QAM BER approximation · Shannon spectral efficiency', url: 'https://en.wikipedia.org/wiki/Quadrature_amplitude_modulation' },
  ratio: 0.5,
  metrics: [
    { key: 'sh', label: { ar: 'حد شانون', en: 'Shannon limit' }, unit: 'bit/s/Hz' },
    { key: 'ord', label: { ar: 'أعلى ترتيب شغال', en: 'highest usable order' } },
    { key: 'gap', label: { ar: 'الفجوة', en: 'gap' }, unit: 'bit/s/Hz' }
  ],
  controls: [
    { type: 'slider', key: 'snr', label: { ar: 'SNR', en: 'SNR' }, min: 3, max: 36, step: 0.5, value: 20, format: function (x) { return x.toFixed(1) + ' dB'; } }
  ],
  render: function (v, s, m, api) {
    var snr = Math.pow(10, s.snr / 10);
    var sh = Math.log2(1 + snr);
    // حد كل ترتيب: أقل Eb/N0 يحقق BER 1e-6 (تقريب M-QAM)
    function reqSnr(M) {
      var k = Math.log2(M), lo = -5, hi = 40;
      for (var i = 0; i < 60; i++) {
        var mid = (lo + hi) / 2, eb = Math.pow(10, mid / 10);
        var es = eb * k;
        var arg = Math.sqrt(3 * es / (M - 1));
        var ser = 4 * (1 - 1 / Math.sqrt(M)) * LAB.Q(arg);
        var ber = ser / k;
        if (ber > 1e-6) lo = mid; else hi = mid;
      }
      return hi;
    }
    var mods = [{ M: 4, name: 'QPSK' }, { M: 16, name: '16-QAM' }, { M: 64, name: '64-QAM' }, { M: 256, name: '256-QAM' }];
    var rows = mods.map(function (mm) { var need = reqSnr(mm.M); return { name: mm.name, need: need, eff: Math.log2(mm.M), ok: s.snr >= need }; });
    var ok = rows.filter(function (r) { return r.ok; });
    var best = ok.length ? ok[ok.length - 1] : null;
    var labels = rows.map(function (r) { return { ar: r.name + ' (' + r.need.toFixed(1) + ' dB)', en: r.name + ' (' + r.need.toFixed(1) + ' dB)' }; });
    var vals = rows.map(function (r) { return r.eff; });
    v.bars({
      labels: labels, values: vals, max: 9,
      colors: rows.map(function (r) { return r.ok ? '#37d6c2' : 'rgba(120,145,175,.35)'; }),
      valueFmt: function (val, i) { return rows[i].ok ? val + ' bit/s/Hz' : '✕'; }
    });
    // خط شانون
    var by = 18, bh = v.H - 58, bx = 52, bw = v.W - 68;
    var y = by + bh - (sh / 9) * bh;
    v.scene(function (ctx) {
      ctx.setLineDash([6, 5]); ctx.strokeStyle = '#f7b23f'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + bw, y); ctx.stroke(); ctx.setLineDash([]);
      v.text(api.t('حد شانون', 'Shannon') + ' = ' + sh.toFixed(2) + ' bit/s/Hz', bx + bw - 6, y - 7, { align: 'right', size: 11, color: '#f7b23f' });
    });
    m.sh.set(sh.toFixed(2), 'bit/s/Hz');
    m.ord.set(best ? best.name : api.t('لا شيء', 'none'), '');
    m.gap.set((sh - (best ? best.eff : 0)).toFixed(2), 'bit/s/Hz');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> شانون سقف، وكل ترتيب تضمين عنده عتبة SNR. النظام الشغال بيختار أعلى ترتيب تحت السقف، والفجوة هي ثمن التنفيذ الحقيقي.',
      '<b>Takeaway:</b> Shannon is a ceiling, and every modulation order has an SNR threshold. A working system picks the highest order under the ceiling; the gap is the price of real implementation.'));
  }
});
