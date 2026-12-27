// المحطة 85: تأخير الأيونوسفير — بيتناسب مع 1/f² وبيزيد في زوايا الارتفاع المنخفضة.
LAB.simple({
  num: 85, id: 'ionosphere', category: 'gnss',
  title: { ar: 'الأيونوسفير: تأخير بيعتمد على التردد', en: 'The ionosphere: a delay that depends on frequency' },
  subtitle: { ar: 'الملاحة', en: 'Navigation' },
  card: { ar: 'على 1.5 جيجاهرتز: تأخير 5–15 متر في السمت، وأكثر عند الأفق. على 12 جيجاهرتز: سنتيمترات.', en: 'At 1.5 GHz: 5–15 m of delay at zenith, more near the horizon; at 12 GHz, centimetres.' },
  fact: {
    ar: 'الأيونوسفير (إلكترونات حرة على ارتفاع 60–1000 كم) بيبطّئ الموجات، والتأخير بيتناسب عكسيًا مع مربع التردد. عشان كده GPS بيبعت على ترددين ويقيس الفرق لتصحيح التأخير، وكل ما التردد يعلّي التأخير يقل — وده أحد أسباب استخدام Ku وKa للاتصالات.',
    en: 'The ionosphere, free electrons between 60 and 1000 km, slows waves by an amount that falls with the square of frequency. GPS broadcasts on two frequencies and uses the difference to correct it, and higher frequencies suffer less, one reason Ku and Ka carry satellite traffic.'
  },
  tryThis: { ar: '<b>جرّب:</b> نزّل التردد لـ 0.4 جيجاهرتز وشوف التأخير بيتضاعف عشرات المرات.', en: '<b>Try this:</b> drop to 0.4 GHz and watch the delay grow tens of times.' },
  model: { ar: 'نموذج TEC ثابت (10 TECU) وتأخير رأسي 1/f²؛ الأرقام إرشادية.', en: 'A fixed TEC model (10 TECU) with a 1/f² zenith delay; figures are indicative.' },
  source: { label: 'Ionospheric delay — proportional to 1/f²', url: 'https://en.wikipedia.org/wiki/Ionosphere' },
  ratio: 0.5,
  metrics: [
    { key: 'z', label: { ar: 'تأخير رأسي', en: 'Zenith delay' }, unit: 'm' },
    { key: 's', label: { ar: 'عند 10°', en: 'At 10°' }, unit: 'm' },
    { key: 'f', label: { ar: 'التردد', en: 'Frequency' }, unit: 'GHz' }
  ],
  controls: [
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 0.4, max: 30, step: 0.1, value: 1.5, format: function (x) { return x.toFixed(1) + ' GHz'; } }
  ],
  render: function (v, s, m, api) {
    function zen(f) { return 40.3 * 10e16 / (f * f * 1e18); }
    var z = zen(s.f), sl = z / Math.sin(10 * Math.PI / 180);
    var pts = [];
    for (var f = 0.4; f <= 30; f += 0.2) pts.push([f, zen(f)]);
    v.plot({
      x: { min: 0.4, max: 30, log: true, label: { ar: 'التردد (جيجاهرتز)', en: 'frequency (GHz)' } },
      y: { min: 0.001, max: 100, log: true, label: { ar: 'تأخير رأسي (متر)', en: 'zenith delay (m)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6 }],
      markers: [{ x: s.f, y: z, label: { ar: z.toFixed(2) + ' m', en: z.toFixed(2) + ' m' } }]
    });
    m.z.set(z.toFixed(2), 'm');
    m.s.set(sl.toFixed(1), 'm');
    m.f.set(s.f.toFixed(1), 'GHz');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('τ ∝ 1/f²') + '. التأخير بيهدّد دقة الملاحة على الترددات المنخفضة، وبيختفي تقريبًا على Ku وKa — وده سبب استخدام الترددين في GPS.',
      '<b>Takeaway:</b> ' + LAB.fx('τ ∝ 1/f²') + '. Delay threatens navigation accuracy at low frequencies and nearly vanishes at Ku and Ka, which is why GPS uses two frequencies.'));
  }
});
