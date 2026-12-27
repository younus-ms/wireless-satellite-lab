// المحطة 63: المسافة المائلة — d = √(r² − (R_E cos el)²) − R_E sin el،
// وبتزيد كل ما الارتفاع يقل، ومعاها التأخير.
LAB.simple({
  num: 63, id: 'slant', category: 'gnss',
  title: { ar: 'المسافة المائلة: الأفق أبعد من فوق الرأس', en: 'Slant range: the horizon is farther than the zenith' },
  subtitle: { ar: 'المحطة الأرضية', en: 'Ground station' },
  card: { ar: 'قمر ثابت: 35,786 كم فوق الرأس و41,700 كم عند الأفق — فرق 6,000 كم.', en: 'GEO: 35,786 km at zenith and 41,700 km at the horizon, a 6,000 km difference.' },
  fact: {
    ar: 'المسافة بين المحطة والقمر مش ثابتة: أقل قيمة لما القمر فوق الرأس مباشرة (الارتفاع)، وأكبر قيمة عند الأفق. الفرق بيكبر مع انخفاض المدار، وهو اللي بيسبب اختلاف التأخير والقدرة المستقبلة في نفس المرور. المعادلة هندسة مثلث بسيط: الضلع من مركز الأرض للقمر، والضلع من المركز للمحطة، والزاوية بينهم.',
    en: 'The path to a satellite is not constant: shortest with the satellite overhead (the altitude) and longest at the horizon. The difference grows as the orbit gets lower and it changes both delay and received power during a single pass. The formula is simple triangle geometry: one side from Earth’s centre to the satellite, one to the station, and the angle between them.'
  },
  tryThis: { ar: '<b>جرّب:</b> نزّل الارتفاع لـ 550 كم وشوف المسافة بتتغير 2,500 كم بين الرأس والأفق.', en: '<b>Try this:</b> drop to 550 km and watch range swing 2,500 km between zenith and horizon.' },
  model: { ar: 'أرض كروية بدون انكسار جوي؛ الارتفاع زاوية محلية فوق الأفق.', en: 'A spherical Earth with no atmospheric refraction; elevation is the local angle above the horizon.' },
  source: { label: 'Slant range from elevation angle', url: 'https://en.wikipedia.org/wiki/Slant_range' },
  ratio: 0.54,
  metrics: [
    { key: 'd', label: { ar: 'المسافة المائلة', en: 'Slant range' }, unit: 'km' },
    { key: 't', label: { ar: 'التأخير', en: 'Delay' }, unit: 'ms' },
    { key: 'ex', label: { ar: 'الزيادة عن الرأس', en: 'Excess over zenith' }, unit: 'km' }
  ],
  controls: [
    { type: 'slider', key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, min: 400, max: 35786, step: 50, value: 35786, format: function (x) { return LAB.fmt(x) + ' km'; } },
    { type: 'slider', key: 'el', label: { ar: 'زاوية الارتفاع', en: 'Elevation' }, min: 0, max: 90, step: 1, value: 0, format: function (x) { return x + '°'; } }
  ],
  render: function (v, s, m, api) {
    var RE = 6371, r = RE + s.alt;
    function slant(elDeg) {
      var e = elDeg * Math.PI / 180;
      return Math.sqrt(r * r - Math.pow(RE * Math.cos(e), 2)) - RE * Math.sin(e);
    }
    var d = slant(s.el);
    var pts = [];
    for (var e = 0; e <= 90; e += 0.5) pts.push([e, slant(e)]);
    v.plot({
      x: { min: 0, max: 90, label: { ar: 'زاوية الارتفاع (درجة)', en: 'elevation (deg)' } },
      y: { min: 0, max: r, label: { ar: 'المسافة المائلة (كم)', en: 'slant range (km)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.el, y: d, label: { ar: LAB.fmt(Math.round(d)) + ' km', en: LAB.fmt(Math.round(d)) + ' km' } }]
    });
    m.d.set(LAB.fmt(Math.round(d)), 'km');
    m.t.set((d / 299792.458 * 1000).toFixed(1), 'ms');
    m.ex.set(LAB.fmt(Math.round(d - s.alt)), 'km');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('d = √(r² − (RE·cos el)²) − RE·sin el') + '. المسافة والتأخير بيتغيّروا مع زاوية الارتفاع، وده اللي بيخلي ميزانية الوصلة مختلفة بين بداية المرور ووسطه.',
      '<b>Takeaway:</b> ' + LAB.fx('d = √(r² − (RE·cos el)²) − RE·sin el') + '. Range and delay change with elevation, which is why the link budget differs between the start and the middle of a pass.'));
  }
});
