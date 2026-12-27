// المحطة 93: طاقة القمر — مساحة الألواح الشمسية والبطارية لعبور الظل.
LAB.simple({
  num: 93, id: 'power', category: 'orbit',
  title: { ar: 'طاقة القمر: شمس وظل', en: 'Satellite power: sun and shadow' },
  subtitle: { ar: 'تشغيل القمر', en: 'Operations' },
  card: { ar: 'حمل 5 كيلووات يحتاج 20 متر مربع من الخلايا، وبطارية تكفي 35 دقيقة ظل.', en: 'A 5 kW load needs 20 m² of cells and a battery for 35 minutes of eclipse.' },
  fact: {
    ar: 'الألواح الشمسية بتولّد في الشمس، والبطاريات بتشتغل في الظل. في GEO الظل بيحصل حول الاعتدالين وبيطول 70 دقيقة، وفي LEO الظل كل لفة (حوالي 35 دقيقة). حجم البطارية بيتحدد بطول الظل والحمل، وحجم الألواح بيتحدد بالحمل وفقد الشحن — والاتنين بيدخلوا في كتلة الإطلاق.',
    en: 'Solar arrays generate in sunlight and batteries carry the load through eclipse. At GEO eclipses come around the equinoxes and last up to 70 minutes; at LEO there is one per orbit, about 35 minutes. Battery size follows eclipse length and load, array size follows load and charging losses, and both add launch mass.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد الحمل لـ 10 كيلووات وشوف المساحة والبطارية بيتضاعفوا.', en: '<b>Try this:</b> double the load to 10 kW and watch area and battery double.' },
  model: { ar: 'كفاءة خلايا 30% وإشعاع 1361 واط/م²؛ بدون فقد توجيه أو حرارة.', en: '30% cell efficiency at 1361 W/m², with no pointing or thermal losses.' },
  source: { label: 'Satellite solar array sizing and eclipse battery', url: 'https://en.wikipedia.org/wiki/Solar_panels_on_spacecraft' },
  ratio: 0.5,
  metrics: [
    { key: 'a', label: { ar: 'مساحة الألواح', en: 'Array area' }, unit: 'm²' },
    { key: 'b', label: { ar: 'سعة البطارية', en: 'Battery' }, unit: 'kWh' }
  ],
  controls: [
    { type: 'slider', key: 'load', label: { ar: 'الحمل', en: 'Load' }, min: 1, max: 20, step: 0.5, value: 5, format: function (x) { return x.toFixed(1) + ' kW'; } },
    { type: 'slider', key: 'ecl', label: { ar: 'مدة الظل', en: 'Eclipse length' }, min: 10, max: 72, step: 1, value: 35, format: function (x) { return x + ' min'; } }
  ],
  render: function (v, s, m, api) {
    var area = s.load * 1000 / (1361 * 0.3) ;
    var batt = s.load * s.ecl / 60 / 0.8;
    var pts = [];
    for (var l = 1; l <= 20; l += 0.5) pts.push([l, l * 1000 / (1361 * 0.3)]);
    v.plot({
      x: { min: 0, max: 20, label: { ar: 'الحمل (كيلووات)', en: 'load (kW)' } },
      y: { min: 0, max: 60, label: { ar: 'مساحة الألواح (م²)', en: 'array area (m²)' } },
      series: [{ pts: pts, color: '#f7b23f', width: 2.6, fill: 'rgba(247,178,63,.15)' }],
      markers: [{ x: s.load, y: area, label: { ar: area.toFixed(1) + ' m²', en: area.toFixed(1) + ' m²' } }]
    });
    m.a.set(area.toFixed(1), 'm²');
    m.b.set(batt.toFixed(2), 'kWh');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المساحة = الحمل ÷ (الإشعاع × الكفاءة)، والبطارية = الحمل × مدة الظل ÷ الكفاءة. الطاقة هي اللي بتحدد كتلة القمر.',
      '<b>Takeaway:</b> Area is load over irradiance times efficiency, and battery is load times eclipse length over efficiency. Power drives satellite mass.'));
  }
});
