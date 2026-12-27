// المحطة 5: فقد المسار الحر (Friis) — FSPL = 20log10(d_km) + 20log10(f_MHz) + 32.45.
LAB.simple({
  num: 5, id: 'fspl', category: 'rf',
  title: { ar: 'فقد المسار الحر: القدرة بتتبدّد مع مربّع المسافة', en: 'Free-space path loss: power spreads with the square of distance' },
  subtitle: { ar: 'الانتشار وفقد المسار', en: 'Propagation & path loss' },
  card: { ar: 'من 1 متر لـ 36 ألف كيلومتر: الفقد بيزيد 20 dB كل تعشير مسافة، و6 dB كل مضاعفة تردد.', en: 'From 1 m to 36,000 km: loss grows 20 dB per decade of distance and 6 dB per doubling of frequency.' },
  fact: {
    ar: 'الموجة بتنتشر على سطح كرة، فكثافة القدرة بتقل بمربّع المسافة، ومعامل الهوائي بيضيف اعتماد على التردد. النتيجة: الفقد الحر = 20 لوغاريتم المسافة + 20 لوغاريتم التردد + ثابت. عشان كده القمر الصناعي محتاج طبق كبير: المسافة لوحدها بتاكل حوالي 200 dB.',
    en: 'A wave spreads over a sphere, so power density falls with the square of distance, and the antenna aperture adds a frequency term. The result is 20 log distance + 20 log frequency + a constant. That is why a satellite needs a big dish: distance alone eats about 200 dB.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي المسافة 36,000 كم (مدار ثابت) وشوف الفقد عند 12 جيجاهرتز.', en: '<b>Try this:</b> set 36,000 km (geostationary) and read the loss at 12 GHz.' },
  model: { ar: 'المعادلة هي Friis في صورتها اللوغاريتمية بافتراض هوائيات متوازنة ومسار حر بدون عوائق أو امتصاص جوي.', en: 'Friis in logarithmic form, assuming isotropic antennas and a clear path with no atmospheric absorption.' },
  source: { label: 'Free-space path loss — FSPL(dB) = 20log10(4πd/λ)', url: 'https://en.wikipedia.org/wiki/Free-space_path_loss' },
  ratio: 0.56,
  metrics: [
    { key: 'loss', label: { ar: 'الفقد عند المسافة', en: 'loss at distance' }, unit: 'dB' },
    { key: 'per', label: { ar: 'لكل مضاعفة مسافة', en: 'per doubling' }, unit: 'dB' },
    { key: 'at1', label: { ar: 'الفقد عند 1 كم', en: 'loss at 1 km' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'd', label: { ar: 'المسافة', en: 'Distance' }, min: -1, max: 4.56, step: 0.01, value: 1, format: function (x) { return LAB.si(Math.pow(10, x), 'km', 2); } },
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 0.1, max: 30, step: 0.1, value: 2.4, format: function (x) { return x.toFixed(1) + ' GHz'; } }
  ],
  render: function (v, s, m, api) {
    var dkm = Math.pow(10, s.d), fmhz = s.f * 1000;
    function fspl(dd, ff) { return 20 * Math.log10(Math.max(dd, 1e-6)) + 20 * Math.log10(ff) + 32.4478; }
    var curves = [0.9, 2.4, 12].map(function (g, i) {
      var pts = [];
      for (var e = -1; e <= 4.56; e += 0.05) pts.push([Math.pow(10, e), fspl(Math.pow(10, e), g * 1000)]);
      return { pts: pts, color: ['#37d6c2', '#f7b23f', '#9a8cf8'][i], width: Math.abs(g - s.f) < 0.05 ? 2.6 : 1.4, label: { ar: g + ' جيجاهرتز', en: g + ' GHz' } };
    });
    var loss = fspl(dkm, fmhz);
    v.plot({
      x: { min: 0.1, max: 36000, log: true, label: { ar: 'المسافة (كم)', en: 'distance (km)' } },
      y: { min: 40, max: 260, label: { ar: 'الفقد (dB)', en: 'loss (dB)' } },
      series: curves,
      markers: [{ x: dkm, y: loss, label: { ar: loss.toFixed(1) + ' dB', en: loss.toFixed(1) + ' dB' } }],
      vlines: [{ x: 35786, label: { ar: 'مدار ثابت', en: 'GEO' }, color: 'rgba(239,100,114,.6)' }]
    });
    m.loss.set(loss.toFixed(1), 'dB');
    m.per.set((20 * Math.log10(2)).toFixed(1), 'dB');
    m.at1.set(fspl(1, fmhz).toFixed(1), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('FSPL = 20log10(d) + 20log10(f) + 32.45') + '. مضاعفة المسافة = 6 dB، تعشيرها = 20 dB. وده أرخص فقد في أي وصلة، مش أسوأها.',
      '<b>Takeaway:</b> ' + LAB.fx('FSPL = 20log10(d) + 20log10(f) + 32.45') + '. Doubling distance costs 6 dB; ten times costs 20 dB. And it is the cheapest loss in any link, not the worst.'));
  }
});
