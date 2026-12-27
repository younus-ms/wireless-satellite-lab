// المحطة 84: النسبية في GPS — الساعة في المدار أسرع 38 ميكروثانية يوميًا.
LAB.simple({
  num: 84, id: 'relativity', category: 'gnss',
  title: { ar: 'GPS بيصحح أينشتاين كل يوم', en: 'GPS corrects Einstein every day' },
  subtitle: { ar: 'الملاحة', en: 'Navigation' },
  card: { ar: 'ساعة القمر أسرع 38 ميكروثانية/يوم = خطأ 11 كم لو مش مصحح.', en: 'A satellite clock runs 38 µs fast per day: 11 km of error if uncorrected.' },
  fact: {
    ar: 'النسبية الخاصة بتقول الساعة المتحركة أبطأ (−7 ميكروثانية/يوم)، والنسبية العامة بتقول الساعة البعيدة عن الجاذبية أسرع (+45). المحصلة +38 ميكروثانية في اليوم. وبما إن 1 ميكروثانية = 300 متر، الخطأ اليومي 11 كيلومتر — عشان كده الأقمار بتتصمم بتردد أبطأ قليلًا قبل الإطلاق.',
    en: 'Special relativity slows the moving clock by 7 µs a day and general relativity speeds the weaker-gravity clock by 45. The net is +38 µs per day. Since one microsecond is 300 m, that is 11 km of error daily, so satellite clocks are deliberately offset before launch.'
  },
  tryThis: { ar: '<b>جرّب:</b> شوف التراكم بعد 30 يومًا: 330 كم.', en: '<b>Try this:</b> watch thirty days of drift: 330 km.' },
  model: { ar: 'أرقام GPS القياسية (7 و45 و38 ميكروثانية/يوم)؛ الرسم تراكم خطي.', en: 'Standard GPS figures (7, 45 and 38 µs per day); the plot shows linear accumulation.' },
  source: { label: 'Relativistic effects in GPS — 38 µs per day', url: 'https://en.wikipedia.org/wiki/Error_analysis_for_the_Global_Positioning_System' },
  ratio: 0.5,
  metrics: [
    { key: 'dr', label: { ar: 'الانحراف اليومي', en: 'Daily drift' }, unit: 'µs' },
    { key: 'e', label: { ar: 'خطأ الموقع اليومي', en: 'Daily position error' }, unit: 'm' },
    { key: 'm', label: { ar: 'خطأ بعد المدة', en: 'Error after' }, unit: 'km' }
  ],
  controls: [
    { type: 'slider', key: 'days', label: { ar: 'عدد الأيام', en: 'Days' }, min: 1, max: 30, step: 1, value: 1, format: function (x) { return x + ' d'; } }
  ],
  render: function (v, s, m, api) {
    var perDay = 38e-6 * 299792458;
    var pts = [];
    for (var d = 1; d <= 30; d++) pts.push([d, d * perDay / 1000]);
    v.plot({
      x: { min: 0, max: 30, label: { ar: 'الأيام', en: 'days' } },
      y: { min: 0, max: 400, label: { ar: 'خطأ الموقع (كم)', en: 'position error (km)' } },
      series: [{ pts: pts, color: '#ef6472', width: 2.6, fill: 'rgba(239,100,114,.15)' }],
      markers: [{ x: s.days, y: s.days * perDay / 1000, label: { ar: Math.round(s.days * perDay / 1000) + ' km', en: Math.round(s.days * perDay / 1000) + ' km' } }]
    });
    m.dr.set('38', 'µs');
    m.e.set(LAB.fmt(Math.round(perDay)), 'm');
    m.m.set(LAB.fmt(Math.round(s.days * perDay / 1000)), 'km');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> 45 − 7 = 38 ميكروثانية في اليوم. النسبية مش نظرية مجردة: بدونها GPS بيضيع في دقائق.',
      '<b>Takeaway:</b> 45 − 7 = 38 µs per day. Relativity is not abstract: without it GPS loses the plot within minutes.'));
  }
});
