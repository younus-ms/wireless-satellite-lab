// المحطة 96: انقطاع الشمس — القمر بيقع على خط الشمس في الاعتدالين.
LAB.simple({
  num: 96, id: 'sunoutage', category: 'orbit',
  title: { ar: 'انقطاع الشمس: دقائق حول الاعتدالين', en: 'Sun outage: minutes around the equinoxes' },
  subtitle: { ar: 'تشغيل القمر', en: 'Operations' },
  card: { ar: 'حول 21 مارس و21 سبتمبر، الشمس بتقع خلف القمر لبضع دقائق يوميًا.', en: 'Around 21 March and 21 September the Sun sits behind the satellite for a few minutes daily.' },
  fact: {
    ar: 'لما الشمس تبقى على نفس خط النظر بين المحطة والقمر، ضوضاء الشمس (حوالي 10,000 كلفن) بتغلب الإشارة. ده بيحصل في الاعتدالين لأن الشمس بتعدي على خط الاستواء السماوي اللي فيه مدارات GEO. المدة دقائق، والتخطيط بيتم مسبقًا أو بتحويل المسار لموقع آخر.',
    en: 'When the Sun lines up behind the satellite, its noise temperature, about 10,000 K, swamps the signal. It happens near the equinoxes because the Sun crosses the celestial equator where geostationary satellites sit. Outages last minutes and are planned in advance or routed around another satellite.'
  },
  tryThis: { ar: '<b>جرّب:</b> كبّر قطر الطبق وشوف المدة بتطول قليلًا.', en: '<b>Try this:</b> grow the dish and the outage lasts a little longer.' },
  model: { ar: 'تقدير هندسي بزاوية 0.5° للشمس؛ المدة تعتمد على الموقع والطبق.', en: 'A geometric estimate with the Sun’s 0.5° disc; duration depends on site and dish.' },
  source: { label: 'Sun outage — solar conjunction at the equinoxes', url: 'https://en.wikipedia.org/wiki/Sun_outage' },
  ratio: 0.5,
  metrics: [
    { key: 'd', label: { ar: 'المدة اليومية', en: 'Daily duration' }, unit: 'min' },
    { key: 'a', label: { ar: 'زاوية الشمس', en: 'Sun angle' }, unit: '°' }
  ],
  controls: [
    { type: 'slider', key: 'd', label: { ar: 'قطر الطبق', en: 'Dish diameter' }, min: 0.6, max: 8, step: 0.1, value: 3.7, format: function (x) { return x.toFixed(1) + ' m'; } }
  ],
  render: function (v, s, m, api) {
    var lam = 0.025, bw = 70 * lam / s.d;
    var dur = (bw + 0.53) / 0.25;
    v.bars({
      labels: [{ ar: 'قوس الشمس', en: 'sun disc' }, { ar: 'حزمة الطبق', en: 'dish beam' }],
      values: [0.53, bw], max: 2,
      colors: ['#f7b23f', '#37d6c2'],
      valueFmt: function (val) { return val.toFixed(2) + '°'; }
    });
    v.text(api.t('المدة التقديرية ', 'estimated duration ') + dur.toFixed(1) + api.t(' دقيقة/يوم', ' min/day'), v.W / 2, v.H - 8, { align: 'center', size: 11, color: '#f7b23f' });
    m.d.set(dur.toFixed(1), 'min');
    m.a.set(bw.toFixed(2), '°');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الانقطاع حتمي في الاعتدالين، ومدته تعتمد على عرض حزمة الطبق. التخطيط المسبق أرخص من المفاجأة.',
      '<b>Takeaway:</b> The outage is inevitable at the equinoxes and its length follows the beamwidth. Planning ahead is cheaper than surprise.'));
  }
});
