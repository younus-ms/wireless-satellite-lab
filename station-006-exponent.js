// المحطة 6: أس فقد المسار (log-distance) — PL = PL0 + 10·n·log10(d/d0).
LAB.simple({
  num: 6, id: 'exponent', category: 'antenna',
  title: { ar: 'أس فقد المسار: ليه المدينة بتاكل الإشارة أسرع من الفضاء', en: 'Path-loss exponent: why a city eats signal faster than free space' },
  subtitle: { ar: 'الانتشار وفقد المسار', en: 'Propagation & path loss' },
  card: { ar: 'في الفضاء n=2، في المدينة n=4: نفس المسافة بفقد أكبر بحوالي 20 dB.', en: 'Free space has n=2, a city n=4: the same distance costs about 20 dB more.' },
  fact: {
    ar: 'الفقد في الواقع مش مربّع المسافة بالظبط: الأرض والمباني بتمتص وبتعكس، فالقدرة بتقل بأُس أكبر. المعادلة التجريبية: الفقد = الفقد عند متر + 10×n×لوغاريتم(المسافة). n=2 في الفضاء المفتوح، 3 في الضواحي، 4 في المدينة، 5 جوه المباني. كل زيادة 1 في n بتضيف 10 dB لكل تعشير مسافة.',
    en: 'Real loss is not exactly the square of distance: ground and buildings absorb and reflect, so power falls with a larger exponent. The empirical form is loss = loss at one metre + 10·n·log(distance). n is 2 in open space, 3 in suburbs, 4 in a city, 5 indoors. Each unit of n adds 10 dB per decade.'
  },
  tryThis: { ar: '<b>جرّب:</b> حرّك n من 2 لـ 5 عند مسافة 1 كم وشوف الفرق بيوصل 30 dB.', en: '<b>Try this:</b> move n from 2 to 5 at 1 km and watch the gap reach 30 dB.' },
  model: { ar: 'الفقد المرجعي عند متر واحد محسوب بـ Friis عند 2.4 جيجاهرتز؛ المنحنى أُسّي منتظم بدون تلاشي عشوائي.', en: 'The 1 m reference loss comes from Friis at 2.4 GHz; the curve is a smooth power law with no random fading.' },
  source: { label: 'Log-distance path loss model — PL = PL0 + 10n·log10(d/d0)', url: 'https://en.wikipedia.org/wiki/Log-distance_path_loss_model' },
  ratio: 0.56,
  metrics: [
    { key: 'pl', label: { ar: 'الفقد عند المسافة', en: 'loss at distance' }, unit: 'dB' },
    { key: 'pl2', label: { ar: 'لو كان فضاء حرًا', en: 'if free space' }, unit: 'dB' },
    { key: 'extra', label: { ar: 'الفرق', en: 'extra' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'd', label: { ar: 'المسافة', en: 'Distance' }, min: 0, max: 3.3, step: 0.01, value: 1, format: function (x) { return LAB.si(Math.pow(10, x), 'm', 2); } },
    { type: 'slider', key: 'n', label: { ar: 'أس الفقد n', en: 'Exponent n' }, min: 2, max: 5, step: 0.1, value: 3.5, format: function (x) { return x.toFixed(1); } }
  ],
  render: function (v, s, m, api) {
    var LAM = 299792458 / 2.4e9;
    var PL0 = 20 * Math.log10(4 * Math.PI / LAM);   // الفقد عند متر واحد (d0 = 1 m)
    var d = Math.pow(10, s.d);
    function pl(n, dd) { return PL0 + 10 * n * Math.log10(Math.max(dd, 1)); }
    var series = [2, 3, 4, 5].map(function (n, i) {
      var pts = [];
      for (var e = 0; e <= 3.3; e += 0.05) pts.push([Math.pow(10, e), pl(n, Math.pow(10, e))]);
      return { pts: pts, color: ['#37d6c2', '#5bd97a', '#f7b23f', '#ef6472'][i], width: Math.abs(n - s.n) < 0.05 ? 2.8 : 1.4, label: { ar: 'n = ' + n, en: 'n = ' + n } };
    });
    var cur = pl(s.n, d);
    v.plot({
      x: { min: 1, max: 2000, log: true, label: { ar: 'المسافة (م)', en: 'distance (m)' } },
      y: { min: 30, max: 160, label: { ar: 'الفقد (dB)', en: 'loss (dB)' } },
      series: series,
      markers: [{ x: d, y: cur, label: { ar: cur.toFixed(1) + ' dB', en: cur.toFixed(1) + ' dB' } }]
    });
    v.text(api.t('عند 2.4 جيجاهرتز، الفقد عند متر = ', 'at 2.4 GHz the 1 m loss is ') + PL0.toFixed(1) + ' dB', 16, 14, { size: 11 });
    m.pl.set(cur.toFixed(1), 'dB');
    m.pl2.set(pl(2, d).toFixed(1), 'dB');
    m.extra.set((cur - pl(2, d)).toFixed(1), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> نفس المسافة بتكلّف أكتر في بيئة مزدحمة. ' + LAB.fx('PL = PL0 + 10n·log10(d)') + ' — وكل وحدة في n تعني 10 dB إضافية لكل تعشير، أي تقليل المدى للنصف تقريبًا.',
      '<b>Takeaway:</b> The same distance costs more in a cluttered place. ' + LAB.fx('PL = PL0 + 10n·log10(d)') + ': each unit of n adds 10 dB per decade, which roughly halves the reachable range.'));
  }
});
