// المحطة 94: التوازن الحراري — حرارة القمر من توازن الطاقة الشمسية والإشعاع.
LAB.simple({
  num: 94, id: 'thermal', category: 'orbit',
  title: { ar: 'التوازن الحراري: القمر بيسخن ويبرد', en: 'Thermal balance: the satellite heats and cools' },
  subtitle: { ar: 'تشغيل القمر', en: 'Operations' },
  card: { ar: 'لوح أسود في الشمس بيوصل 393 كلفن (120 °م)؛ في الظل بينزل تحت الصفر.', en: 'A black plate in sunlight reaches 393 K (120 °C); in eclipse it falls below freezing.' },
  fact: {
    ar: 'القمر بيستقبل 1361 واط/م² من الشمس، وبيشعّ حسب قانون ستيفان-بولتزمان. حرارة التوازن = (الإشعاع الممتص ÷ (σ·الانبعاثية))^¼. عشان كده الأسطح بتتصمم بامتصاصية وانبعاثية مختلفة، والحرارة بتتوزّع بأنابيب حرارية ومرايا — وده اللي بيحدد عمر الإلكترونيات.',
    en: 'A satellite absorbs 1361 W/m² from the Sun and radiates by the Stefan–Boltzmann law. Equilibrium temperature is the fourth root of absorbed flux over emissivity times sigma, so surfaces are designed with specific absorptivity and emissivity and heat is moved by pipes and mirrors, which sets the life of the electronics.'
  },
  tryThis: { ar: '<b>جرّب:</b> غيّر الامتصاصية وشوف الحرارة بتتغيّر 60 درجة.', en: '<b>Try this:</b> change absorptivity and watch temperature swing 60 degrees.' },
  model: { ar: 'لوح مستوٍ في الفراغ بإشعاع شمسي 1361 واط/م²، بدون توصيل داخلي.', en: 'A flat plate in vacuum at 1361 W/m² solar flux, with no internal conduction.' },
  source: { label: 'Stefan–Boltzmann law and spacecraft thermal balance', url: 'https://en.wikipedia.org/wiki/Thermal_control_(spacecraft)' },
  ratio: 0.5,
  metrics: [
    { key: 't', label: { ar: 'حرارة التوازن', en: 'Equilibrium temp' }, unit: 'K' },
    { key: 'c', label: { ar: 'بالسيلزيوس', en: 'Celsius' }, unit: '°C' }
  ],
  controls: [
    { type: 'slider', key: 'ab', label: { ar: 'الامتصاصية', en: 'Absorptivity' }, min: 0.1, max: 0.95, step: 0.01, value: 0.9, format: function (x) { return x.toFixed(2); } },
    { type: 'slider', key: 'em', label: { ar: 'الانبعاثية', en: 'Emissivity' }, min: 0.1, max: 0.95, step: 0.01, value: 0.9, format: function (x) { return x.toFixed(2); } }
  ],
  render: function (v, s, m, api) {
    var SIG = 5.670374419e-8, S = 1361;
    function temp(ab, em) { return Math.pow(ab * S / (em * SIG), 0.25); }
    var T = temp(s.ab, s.em);
    var pts = [];
    for (var a = 0.1; a <= 0.95; a += 0.01) pts.push([a, temp(a, s.em)]);
    v.plot({
      x: { min: 0, max: 1, label: { ar: 'الامتصاصية', en: 'absorptivity' } },
      y: { min: 150, max: 450, label: { ar: 'حرارة التوازن (كلفن)', en: 'equilibrium temp (K)' } },
      series: [{ pts: pts, color: '#ef6472', width: 2.6 }],
      markers: [{ x: s.ab, y: T, label: { ar: T.toFixed(0) + ' K', en: T.toFixed(0) + ' K' } }]
    });
    m.t.set(T.toFixed(0), 'K');
    m.c.set((T - 273.15).toFixed(0), '°C');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('T = (αS/εσ)^¼') + '. نسبة الامتصاصية للانبعاثية هي اللي بتحكم حرارة السطح — وده تصميم وليس صدفة.',
      '<b>Takeaway:</b> ' + LAB.fx('T = (αS/εσ)^¼') + '. The ratio of absorptivity to emissivity sets surface temperature: a design choice, not an accident.'));
  }
});
