// المحطة 7: نماذج الانتشار — المسار الحر مقابل انعكاس الأرض (two-ray) مقابل
// نموذج Okumura-Hata للمدينة. الثلاثة محسوبين من معادلاتهم المنشورة.
LAB.simple({
  num: 7, id: 'models', category: 'antenna',
  title: { ar: 'ثلاثة نماذج للانتشار: الفضاء، انعكاس الأرض، والمدينة', en: 'Three propagation models: free space, ground reflection, city' },
  subtitle: { ar: 'الانتشار وفقد المسار', en: 'Propagation & path loss' },
  card: { ar: 'بعد نقطة الانكسار الفقد بيزيد 40 dB لكل تعشير بدل 20، وهاتا بيضيف فقد المدينة فوقهم.', en: 'Past the breakpoint loss climbs 40 dB per decade instead of 20, and Hata adds the city on top.' },
  fact: {
    ar: 'في الفضاء المفتوح الفقد بيزيد 20 dB لكل تعشير مسافة. لكن لما يكون فيه سطح عاكس (أرض أو بحر)، الموجة المباشرة والمنعكسة بتتجمعوا، وبعد مسافة معينة (نقطة الانكسار = 4π·h1·h2/λ) الفقد بيبقى 40 dB لكل تعشير. وفي المدينة المباني بتضيف فقد إضافي، ونموذج Hata بيحسبه من التردد وارتفاع الهوائي.',
    en: 'In open space loss grows 20 dB per decade. With a reflecting surface (ground or sea), direct and reflected waves combine, and past a breakpoint (4π·h1·h2/λ) the loss grows 40 dB per decade. In a city, buildings add more, and the Hata model computes it from frequency and antenna height.'
  },
  tryThis: { ar: '<b>جرّب:</b> علّي هوائي المحطة الأساسية من 10 لـ 40 متر وشوف الفقد بيقل إزاي.', en: '<b>Try this:</b> raise the base antenna from 10 m to 40 m and watch the loss fall.' },
  model: { ar: 'Hata صالح من 150 لـ 1500 ميجاهرتز وارتفاع 30–200 متر؛ بره المدى ده الرقم استقراء. المسافة أفقية والمسار بدون تضاريس.', en: 'Hata is valid for 150–1500 MHz and base heights of 30–200 m; outside that the number is an extrapolation. Distance is horizontal and terrain is flat.' },
  source: { label: 'Okumura–Hata model · two-ray ground reflection', url: 'https://en.wikipedia.org/wiki/Hata_model' },
  ratio: 0.56,
  metrics: [
    { key: 'fs', label: { ar: 'فضاء حر', en: 'free space' }, unit: 'dB' },
    { key: 'tr', label: { ar: 'انعكاس أرضي', en: 'two-ray' }, unit: 'dB' },
    { key: 'ha', label: { ar: 'Hata مدينة', en: 'Hata urban' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'd', label: { ar: 'المسافة', en: 'Distance' }, min: -1, max: 1.3, step: 0.01, value: 0, format: function (x) { return LAB.si(Math.pow(10, x) * 1000, 'm', 2); } },
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 150, max: 1500, step: 10, value: 900, format: function (x) { return LAB.fmt(x) + ' MHz'; } },
    { type: 'slider', key: 'hb', label: { ar: 'ارتفاع هوائي المحطة', en: 'Base antenna height' }, min: 10, max: 60, step: 1, value: 30, format: function (x) { return x + ' m'; } }
  ],
  render: function (v, s, m, api) {
    var f = s.f, hb = s.hb, hm = 1.7, LAM = 299792458 / (f * 1e6);
    var d = Math.pow(10, s.d);   // كم
    function fspl(dm) { return 20 * Math.log10(Math.max(dm, 0.1)) + 20 * Math.log10(f * 1e6) - 147.55; }
    var bp = 4 * Math.PI * hb * hm / LAM;      // نقطة الانكسار بالمتر
    function tw(dm) { return dm <= bp ? fspl(dm) : 40 * Math.log10(dm) - 20 * Math.log10(hb * hm); }
    function ahm() { var lf = Math.log10(f); return (1.1 * lf - 0.7) * hm - (1.56 * lf - 0.8); }
    function hata(dkm) { return 69.55 + 26.16 * Math.log10(f) - 13.82 * Math.log10(hb) - ahm() + (44.9 - 6.55 * Math.log10(hb)) * Math.log10(Math.max(dkm, 0.01)); }
    var S = [];
    [[function (dm) { return fspl(dm); }, '#37d6c2', 'free space'], [tw, '#f7b23f', 'two-ray'], [function (dm) { return hata(dm / 1000); }, '#ef6472', 'Hata urban']].forEach(function (k) {
      var pts = [];
      for (var e = -1; e <= 1.3; e += 0.04) { var dm = Math.pow(10, e) * 1000; pts.push([dm / 1000, k[0](dm)]); }
      S.push({ pts: pts, color: k[1], width: 2, label: { ar: k[2] === 'free space' ? 'فضاء حر' : k[2] === 'two-ray' ? 'انعكاس أرضي' : 'Hata', en: k[2] } });
    });
    v.plot({
      x: { min: 0.1, max: 20, log: true, label: { ar: 'المسافة (كم)', en: 'distance (km)' } },
      y: { min: 60, max: 180, label: { ar: 'الفقد (dB)', en: 'loss (dB)' } },
      series: S,
      vlines: [{ x: bp / 1000, label: { ar: 'نقطة الانكسار', en: 'breakpoint' }, color: 'rgba(154,140,248,.7)' }],
      markers: [{ x: d, y: fspl(d * 1000), r: 3.5 }, { x: d, y: tw(d * 1000), r: 3.5 }, { x: d, y: hata(d), r: 3.5 }]
    });
    v.text(api.t('نقطة الانكسار', 'breakpoint') + ' = ' + LAB.si(bp, 'm', 1), 16, 14, { size: 11, color: 'rgba(154,140,248,.95)' });
    m.fs.set(fspl(d * 1000).toFixed(1), 'dB');
    m.tr.set(tw(d * 1000).toFixed(1), 'dB');
    m.ha.set(hata(d).toFixed(1), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> نفس المسافة بثلاثة أرقام مختلفة لأن البيئة جزء من المعادلة. الفضاء الحر هو الحالة المثالية، والانعكاس الأرضي بيفسّر «الفقد 40 dB/decade»، وHata بيضيف المدينة.',
      '<b>Takeaway:</b> The same distance gives three different numbers because the environment is part of the equation: free space is the ideal case, two-ray explains the 40 dB/decade slope, and Hata adds the city.'));
  }
});
