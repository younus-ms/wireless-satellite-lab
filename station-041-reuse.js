// المحطة 41: إعادة استخدام الترددات — S/I = (√(3N))^k / i0، وكل ما N يزيد
// التداخل يقل والسعة الكلية تقل. توازن كلاسيكي في التخطيط الخلوي.
LAB.simple({
  num: 41, id: 'reuse', category: 'cellular',
  title: { ar: 'إعادة استخدام الترددات: سعة مقابل تداخل', en: 'Frequency reuse: capacity against interference' },
  subtitle: { ar: 'الخلوي', en: 'Cellular' },
  card: { ar: 'N=7 بيدي 18.7 dB نسبة إشارة لتداخل — كافية للصوت، وN=3 بيدي 12.5 dB.', en: 'N = 7 gives 18.7 dB of signal-to-interference, enough for voice; N = 3 gives 12.5 dB.' },
  fact: {
    ar: 'في الخلوي، نفس التردد بيتكرر في خلايا بعيدة. لو حجم مجموعة التكرار N صغير، كل خلية بتاخد ترددات أكتر (سعة أعلى) لكن الخلايا اللي بتشاركها أقرب (تداخل أعلى). المعادلة: نسبة الإشارة للتداخل = (جذر 3N) أس 4 ÷ عدد الخلايا المتداخلة. عشان كده الصوت التناظري احتاج 18 dB (N=7)، وGSM احتاج 9–12 dB فاستخدم N=3 أو 4، والـ LTE بيستخدم N=1 مع تعويض التداخل.',
    en: 'In a cellular network the same frequencies repeat in distant cells. A small reuse cluster N gives each cell more channels (more capacity) but brings the co-channel cells closer (more interference). Signal-to-interference is (√3N)^4 divided by the number of interferers. Analogue voice needed 18 dB (N = 7), GSM needed 9–12 dB and used N = 3 or 4, and LTE uses N = 1 with interference coordination.'
  },
  tryThis: { ar: '<b>جرّب:</b> بدّل N من 3 لـ 12 وشوف المقايضة: تداخل أقل وسعة أقل.', en: '<b>Try this:</b> move N from 3 to 12 and watch the trade: less interference, less capacity.' },
  model: { ar: 'أس فقد 4 (بيئة حضرية)، ست خلايا متداخلة، بدون قطاعات أو هوائيات اتجاهية.', en: 'A path-loss exponent of 4 (urban), six co-channel interferers, no sectors or directional antennas.' },
  source: { label: 'Cellular frequency reuse — S/I = (√3N)^k / i₀', url: 'https://en.wikipedia.org/wiki/Frequency_reuse' },
  ratio: 0.52,
  metrics: [
    { key: 'si', label: { ar: 'نسبة الإشارة للتداخل', en: 'S/I' }, unit: 'dB' },
    { key: 'n', label: { ar: 'حجم المجموعة N', en: 'Cluster N' } },
    { key: 'cap', label: { ar: 'السعة لكل خلية', en: 'Capacity per cell' }, unit: '%' }
  ],
  controls: [
    { type: 'seg', key: 'n', label: { ar: 'حجم مجموعة التكرار', en: 'Reuse cluster size' }, value: 7, options: [{ value: 3, label: { ar: 'N=3', en: 'N=3' } }, { value: 4, label: { ar: 'N=4', en: 'N=4' } }, { value: 7, label: { ar: 'N=7', en: 'N=7' } }, { value: 9, label: { ar: 'N=9', en: 'N=9' } }, { value: 12, label: { ar: 'N=12', en: 'N=12' } }] }
  ],
  render: function (v, s, m, api) {
    var Ns = [1, 3, 4, 7, 9, 12, 13];
    var i0 = 6, k = 4;
    var vals = Ns.map(function (N) { return 10 * Math.log10(Math.pow(Math.sqrt(3 * N), k) / i0); });
    var si = 10 * Math.log10(Math.pow(Math.sqrt(3 * s.n), k) / i0);
    v.bars({
      labels: Ns.map(function (N) { return { ar: 'N=' + N, en: 'N=' + N }; }),
      values: vals, max: 30, min: 0,
      colors: Ns.map(function (N) { return N === s.n ? '#f7b23f' : 'rgba(55,214,201,.55)'; }),
      valueFmt: function (val) { return val.toFixed(1) + ' dB'; }
    });
    // خطا الحاجة: صوت تناظري 18 dB، GSM 9 dB
    var by = 18, bh = v.H - 58, bx = 52, bw = v.W - 68;
    v.scene(function (ctx) {
      [[18, '#ef6472', api.t('صوت تناظري 18 dB', 'analogue voice 18 dB')], [9, '#5bd97a', api.t('GSM 9 dB', 'GSM 9 dB')]].forEach(function (L) {
        var y = by + bh - (L[0] / 30) * bh;
        ctx.setLineDash([5, 4]); ctx.strokeStyle = L[1]; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + bw, y); ctx.stroke(); ctx.setLineDash([]);
        v.text(L[2], bx + bw - 4, y - 5, { align: 'right', size: 10, color: L[1] });
      });
    });
    m.si.set(si.toFixed(1), 'dB');
    m.n.set(String(s.n), '');
    m.cap.set((100 / s.n).toFixed(1), '%');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('S/I = (√3N)^k / i₀') + '. N صغير = سعة أعلى وتداخل أعلى؛ والأنظمة الحديثة بتستخدم N=1 مع تعويض وتنسيق بدل التخطيط الثابت.',
      '<b>Takeaway:</b> ' + LAB.fx('S/I = (√3N)^k / i₀') + '. Small N means more capacity and more interference; modern systems use N = 1 with coordination instead of fixed planning.'));
  }
});
