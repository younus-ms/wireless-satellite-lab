// المحطة 76: MODCOD في DVB-S2 — كل تركيبة تضمين وترميز ليها حد Es/N0
// وكفاءة طيفية، والنظام بيختار الأعلى اللي ينفع.
LAB.simple({
  num: 76, id: 'modcod', category: 'satlink',
  title: { ar: 'DVB-S2: 28 تركيبة تضمين وترميز', en: 'DVB-S2: twenty-eight modulation and coding sets' },
  subtitle: { ar: 'البث الفضائي', en: 'Broadcast' },
  card: { ar: 'من QPSK 1/4 (0.49 بت/هرتز عند 1 dB) لـ 32APSK 9/10 (4.45 بت/هرتز عند 16 dB).', en: 'From QPSK 1/4 at 0.49 bit/s/Hz near 1 dB to 32APSK 9/10 at 4.45 bit/s/Hz near 16 dB.' },
  fact: {
    ar: 'DVB-S2 بيستخدم مجموعة MODCOD: كل واحدة تضمين (QPSK/8PSK/16APSK/32APSK) مع معدل ترميز LDPC. كل ما الترميز أقوى، الكفاءة الطيفية تقل لكن الحد الأدنى من الإشارة يقل. النظام بيقيس الحالة ويختار أعلى MODCOD شغال (ACM)، فالوصلة بتفضل شغالة في المطر بسرعة أقل بدل ما تقطع. ده أهم تحسّن في البث الفضائي الحديث.',
    en: 'DVB-S2 defines a set of MODCODs: a modulation (QPSK, 8PSK, 16APSK, 32APSK) paired with an LDPC code rate. Stronger coding means lower spectral efficiency but a lower signal threshold, and the system measures conditions and picks the highest working MODCOD (adaptive coding and modulation). The link then slows in rain instead of dropping, which is the key advance in modern satellite broadcast.'
  },
  tryThis: { ar: '<b>جرّب:</b> نزّل C/N لـ 5 dB وشوف النظام بينزل لأدنى MODCOD بدل ما يقطع.', en: '<b>Try this:</b> drop C/N to 5 dB and watch the system fall to the lowest MODCOD rather than fail.' },
  model: { ar: 'قيم تقريبية لحدود Es/N0 للتركيبات الشائعة؛ الأداء الحقيقي بيعتمد على التنفيذ ومعدل الخطأ المستهدف.', en: 'Approximate Es/N0 thresholds for common MODCODs; real performance depends on implementation and target error rate.' },
  source: { label: 'DVB-S2 MODCOD table — spectral efficiency vs Es/N0', url: 'https://en.wikipedia.org/wiki/DVB-S2' },
  ratio: 0.54,
  metrics: [
    { key: 'mc', label: { ar: 'التركيبة المختارة', en: 'Selected MODCOD' } },
    { key: 'eff', label: { ar: 'الكفاءة الطيفية', en: 'Spectral efficiency' }, unit: 'bit/s/Hz' },
    { key: 'th', label: { ar: 'الحد الأدنى', en: 'Threshold' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'cn', label: { ar: 'C/N المتاح', en: 'Available C/N' }, min: 0, max: 22, step: 0.5, value: 12, format: function (x) { return x.toFixed(1) + ' dB'; } }
  ],
  render: function (v, s, m, api) {
    var T = [
      ['QPSK 1/4', 0.7, 0.49], ['QPSK 1/3', 1.5, 0.66], ['QPSK 1/2', 2.6, 0.99], ['QPSK 3/5', 4.0, 1.19],
      ['QPSK 2/3', 4.8, 1.32], ['QPSK 3/4', 5.6, 1.49], ['QPSK 5/6', 6.8, 1.65], ['8PSK 3/5', 7.9, 1.78],
      ['8PSK 2/3', 9.0, 1.98], ['8PSK 3/4', 9.9, 2.23], ['16APSK 2/3', 11.3, 2.64], ['16APSK 3/4', 12.2, 2.97],
      ['16APSK 5/6', 13.2, 3.30], ['32APSK 3/4', 14.8, 3.72], ['32APSK 5/6', 15.9, 4.13], ['32APSK 9/10', 17.1, 4.45]
    ];
    var best = T[0];
    T.forEach(function (r) { if (s.cn >= r[1]) best = r; });
    v.bars({
      labels: T.map(function (r) { return { ar: r[0].split(' ')[0], en: r[0].split(' ')[0] }; }),
      values: T.map(function (r) { return r[1]; }), max: 20,
      colors: T.map(function (r) { return s.cn >= r[1] ? 'rgba(55,214,194,.6)' : 'rgba(120,145,175,.25)'; }),
      valueFmt: function (val) { return val.toFixed(1); }
    });
    v.text(api.t('حد Es/N0 لكل تركيبة (dB)', 'Es/N0 threshold per MODCOD (dB)'), v.W / 2, v.H - 8, { align: 'center', size: 10.5 });
    m.mc.set(best[0], '');
    m.eff.set(best[2].toFixed(2), 'bit/s/Hz');
    m.th.set(best[1].toFixed(1), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> كل MODCOD بيشتري كفاءة أعلى بحد إشارة أعلى. الترميز المتكيّف بيختار النقطة المناسبة، فالوصلة بتضعف مش بتقطع.',
      '<b>Takeaway:</b> Every MODCOD buys higher efficiency with a higher signal threshold. Adaptive coding picks the right point, so the link degrades instead of failing.'));
  }
});
