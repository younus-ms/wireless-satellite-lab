// المحطة 15: تضمين التردد FM وقاعدة كارسون — B = 2(Δf + fm)، ونسبة الانحراف D = Δf/fm.
LAB.simple({
  num: 15, id: 'fm', category: 'mod',
  title: { ar: 'تضمين التردد وقاعدة كارسون: عرض النطاق ثمن النقاء', en: 'FM and Carson’s rule: bandwidth is the price of quiet' },
  subtitle: { ar: 'التضمين والإشارة', en: 'Modulation & signals' },
  card: { ar: 'انحراف 75 كيلوهرتز وصوت 15 كيلوهرتز = نطاق 180 كيلوهرتز، مقابل 30 كيلوهرتز لـ AM.', en: '75 kHz deviation with 15 kHz audio needs 180 kHz, against 30 kHz for AM.' },
  fact: {
    ar: 'FM بيحط المعلومة في تغيّر التردد مش السعة، فالمستقبل بيقصّ أي تغيّر في السعة (وده سبب مقاومته للضوضاء). لكن الثمن نطاق أوسع: قاعدة كارسون بتقول النطاق ≈ 2(الانحراف + أعلى تردد صوتي). كل ما تزوّد الانحراف، الإشارة تبقى أنقى والطيف يبقى أوسع — ومحطات FM بتستخدم 75 كيلوهرتز عشان توصل لنسبة إشارة لضوضاء عالية.',
    en: 'FM carries information in frequency change, not amplitude, so the receiver can clip amplitude variation away, which is why it resists noise. The price is bandwidth: Carson’s rule gives roughly 2(deviation + highest audio frequency). More deviation means a cleaner signal and a wider spectrum, and broadcast FM uses 75 kHz to reach a high signal-to-noise ratio.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد الانحراف لـ 75 كيلوهرتز وشوف النطاق بيوصل 180 كيلوهرتز.', en: '<b>Try this:</b> push deviation to 75 kHz and watch bandwidth reach 180 kHz.' },
  model: { ar: 'قاعدة كارسون تقريبية (تحتوي 98% من القدرة عند D>2)؛ الرسم للنطاق فقط، مش شكل الطيف الكامل (دوال بيسل).', en: 'Carson is an approximation (it holds 98% of the power for D > 2); the drawing shows bandwidth only, not the full Bessel-function spectrum.' },
  source: { label: 'Carson’s bandwidth rule — B ≈ 2(Δf + fm)', url: 'https://en.wikipedia.org/wiki/Carson%27s_rule' },
  ratio: 0.54,
  metrics: [
    { key: 'b', label: { ar: 'النطاق (كارسون)', en: 'Carson bandwidth' }, unit: 'kHz' },
    { key: 'd', label: { ar: 'نسبة الانحراف', en: 'Deviation ratio' } },
    { key: 'am', label: { ar: 'لو كان AM', en: 'if AM' }, unit: 'kHz' }
  ],
  controls: [
    { type: 'slider', key: 'df', label: { ar: 'الانحراف Δf', en: 'Deviation Δf' }, min: 1, max: 75, step: 1, value: 75, format: function (x) { return x + ' kHz'; } },
    { type: 'slider', key: 'fm', label: { ar: 'أعلى تردد صوتي', en: 'Top audio frequency' }, min: 1, max: 15, step: 0.5, value: 15, format: function (x) { return x + ' kHz'; } }
  ],
  render: function (v, s, m, api) {
    var B = 2 * (s.df + s.fm), D = s.df / s.fm;
    var series = [3, 7.5, 15].map(function (fm, i) {
      var pts = [];
      for (var d = 1; d <= 75; d += 1) pts.push([d, 2 * (d + fm)]);
      return { pts: pts, color: ['#5bd97a', '#37d6c2', '#9a8cf8'][i], width: Math.abs(fm - s.fm) < 0.3 ? 2.8 : 1.4, label: { ar: 'fm = ' + fm + ' kHz', en: 'fm = ' + fm + ' kHz' } };
    });
    v.plot({
      x: { min: 0, max: 75, label: { ar: 'الانحراف Δf (كيلوهرتز)', en: 'deviation Δf (kHz)' } },
      y: { min: 0, max: 200, label: { ar: 'النطاق (كيلوهرتز)', en: 'bandwidth (kHz)' } },
      series: series,
      markers: [{ x: s.df, y: B, label: { ar: B.toFixed(0) + ' kHz', en: B.toFixed(0) + ' kHz' } }],
      hlines: [{ y: 200, color: 'rgba(239,100,114,.5)', label: { ar: 'قناة FM بث 200 kHz', en: 'broadcast FM 200 kHz' } }]
    });
    v.text(api.t('D = Δf / fm', 'D = Δf / fm') + ' = ' + D.toFixed(1), 16, 14, { size: 12, color: '#f7b23f' });
    m.b.set(B.toFixed(0), 'kHz');
    m.d.set(D.toFixed(1), '');
    m.am.set((2 * s.fm).toFixed(0), 'kHz');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('B ≈ 2(Δf + fm)') + '. FM بيشتري نقاء الإشارة بعرض نطاق أكبر 6 مرات من AM، وده سبب إن محطات FM متباعدة 200 كيلوهرتز.',
      '<b>Takeaway:</b> ' + LAB.fx('B ≈ 2(Δf + fm)') + '. FM buys its quiet with about six times AM’s bandwidth, which is why FM stations are spaced 200 kHz apart.'));
  }
});
