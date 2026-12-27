// المحطة 88: هامش التلمتري عند زاوية ارتفاع منخفضة — نفس الوصلة بفقد أعلى.
LAB.simple({
  num: 88, id: 'telemetry', category: 'gnss',
  title: { ar: 'التلمتري: الهامش بيقرب من الصفر عند الأفق', en: 'Telemetry: the margin approaches zero at the horizon' },
  subtitle: { ar: 'المحطة الأرضية', en: 'Ground station' },
  card: { ar: 'هامش 6 dB في السمت بيبقى 2 dB عند 5° — والمرور المنخفض أول اللي يقطع.', en: 'A 6 dB margin at zenith is 2 dB at 5°, and the low pass is the first to drop.' },
  fact: {
    ar: 'وصلة التلمتري بتتصمم بهامش فوق الحساسية، لكن الهامش ده بيتاكل مع انخفاض زاوية الارتفاع (مسافة أطول وهواء أكتر). المحطة بتحسب الهامش لحظيًا وبتقرر معدل البيانات المناسب، وإلا المرور بينقطع في أسوأ لحظة.',
    en: 'A telemetry link is designed with margin over sensitivity, but that margin is eaten as elevation falls. The station computes margin in real time and adapts the data rate, otherwise the pass drops at the worst moment.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي 5° وشوف الهامش بيقرب من الصفر.', en: '<b>Try this:</b> set 5° and watch the margin approach zero.' },
  model: { ar: 'EIRP وG/T ثابتان، فقد مسار حر + هواء؛ بدون أمطار.', en: 'Fixed EIRP and G/T with free-space and air loss; no rain.' },
  source: { label: 'Telemetry link margin over elevation', url: 'https://en.wikipedia.org/wiki/Telemetry' },
  ratio: 0.5,
  metrics: [
    { key: 'm', label: { ar: 'الهامش', en: 'Margin' }, unit: 'dB' },
    { key: 'd', label: { ar: 'المسافة', en: 'Range' }, unit: 'km' },
    { key: 'c', label: { ar: 'C/N0', en: 'C/N0' }, unit: 'dBHz' }
  ],
  controls: [
    { type: 'slider', key: 'el', label: { ar: 'زاوية الارتفاع', en: 'Elevation' }, min: 5, max: 90, step: 1, value: 20, format: function (x) { return x + '°'; } },
    { type: 'slider', key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, min: 400, max: 2000, step: 10, value: 550, format: function (x) { return LAB.fmt(x) + ' km'; } }
  ],
  render: function (v, s, m, api) {
    var RE = 6371, r = RE + s.alt;
    function slant(el) { var e = el * Math.PI / 180; return Math.sqrt(r * r - Math.pow(RE * Math.cos(e), 2)) - RE * Math.sin(e); }
    function cn0(el) {
      var d = slant(el) * 1000;
      var fspl = 20 * Math.log10(d) + 20 * Math.log10(2.2e9) - 147.55;
      return 10 + 5 - fspl + 228.6 - 0.035 * (1 / Math.sin(el * Math.PI / 180));
    }
    var c = cn0(s.el), margin = c - 55;
    var pts = [];
    for (var e = 5; e <= 90; e += 1) pts.push([e, cn0(e) - 55]);
    v.plot({
      x: { min: 0, max: 90, label: { ar: 'زاوية الارتفاع (درجة)', en: 'elevation (deg)' } },
      y: { min: -5, max: 10, label: { ar: 'الهامش (dB)', en: 'margin (dB)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.el, y: margin, label: { ar: margin.toFixed(1) + ' dB', en: margin.toFixed(1) + ' dB' } }],
      hlines: [{ y: 0, color: 'rgba(239,100,114,.8)', label: { ar: 'حد القطع', en: 'cut-off' } }]
    });
    m.m.set(margin.toFixed(1), 'dB');
    m.d.set(LAB.fmt(Math.round(slant(s.el))), 'km');
    m.c.set(c.toFixed(1), 'dBHz');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الهامش بيتغيّر مع الهندسة، فالتصميم بيتحسب عند أسوأ زاوية ارتفاع مش أحسنها.',
      '<b>Takeaway:</b> Margin changes with geometry, so a link is designed at its worst elevation, not its best.'));
  }
});
