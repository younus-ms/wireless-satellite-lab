// المحطة 82: تحديد الموقع — المسافة من زمن الوصول، وخطأ الساعة بيتحوّل لخطأ موقع.
LAB.simple({
  num: 82, id: 'gnss', category: 'gnss',
  title: { ar: 'GPS: المسافة من الزمن، والموقع من التقاطع', en: 'GPS: range from time, position from intersection' },
  subtitle: { ar: 'الملاحة', en: 'Navigation' },
  card: { ar: 'خطأ ساعة 1 ميكروثانية = خطأ مسافة 300 متر. عشان كده الساعات ذرّية.', en: 'A one-microsecond clock error is 300 m of range error, which is why the clocks are atomic.' },
  fact: {
    ar: 'كل قمر بيبعت وقته، والمستقبل بيقيس التأخير ويضربه في سرعة الضوء. ثلاث مسافات تحدد النقطة، والرابعة بتصحح ساعة المستقبل الرخيصة. أي خطأ في التوقيت بيتحوّل مباشرة لخطأ في المسافة: 1 ميكروثانية = 300 متر، و1 نانوثانية = 30 سنتيمتر.',
    en: 'Each satellite broadcasts its time; the receiver measures the delay and multiplies by the speed of light. Three ranges fix the point and a fourth corrects the receiver’s cheap clock. Any timing error becomes range error directly: one microsecond is 300 m and one nanosecond is 30 cm.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد خطأ الساعة لـ 100 نانوثانية وشوف الخطأ بيوصل 30 متر.', en: '<b>Try this:</b> raise the clock error to 100 ns and watch the error reach 30 m.' },
  model: { ar: 'حساب مباشر لخطأ المسافة من خطأ الزمن؛ بدون تأثير الأيونوسفير أو تعدد المسارات.', en: 'Direct range error from timing error, without ionospheric or multipath effects.' },
  source: { label: 'GNSS pseudorange — one nanosecond is 30 cm', url: 'https://en.wikipedia.org/wiki/Global_Positioning_System' },
  ratio: 0.5,
  metrics: [
    { key: 'r', label: { ar: 'خطأ المسافة', en: 'Range error' }, unit: 'm' },
    { key: 't', label: { ar: 'خطأ الزمن', en: 'Timing error' }, unit: 'ns' },
    { key: 'c', label: { ar: 'عدد الأقمار المطلوب', en: 'Satellites needed' } }
  ],
  controls: [
    { type: 'slider', key: 'ns', label: { ar: 'خطأ ساعة القمر', en: 'Satellite clock error' }, min: 0.1, max: 1000, step: 0.1, value: 10, format: function (x) { return x.toFixed(1) + ' ns'; } }
  ],
  render: function (v, s, m, api) {
    var r = s.ns * 1e-9 * 299792458;
    var pts = [];
    for (var n = 0.1; n <= 1000; n *= 1.5) pts.push([n, n * 1e-9 * 299792458]);
    v.plot({
      x: { min: 0.1, max: 1000, log: true, label: { ar: 'خطأ الزمن (نانوثانية)', en: 'timing error (ns)' } },
      y: { min: 0.01, max: 1000, log: true, label: { ar: 'خطأ المسافة (متر)', en: 'range error (m)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6 }],
      markers: [{ x: s.ns, y: r, label: { ar: r.toFixed(1) + ' m', en: r.toFixed(1) + ' m' } }]
    });
    m.r.set(r.toFixed(1), 'm');
    m.t.set(s.ns.toFixed(1), 'ns');
    m.c.set('4', '');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('d = c · Δt') + '. الساعة هي المسافة: كل نانوثانية 30 سنتيمتر. وده سبب الساعات الذرّية في الأقمار وتصحيح النسبية.',
      '<b>Takeaway:</b> ' + LAB.fx('d = c · Δt') + '. The clock is the range: every nanosecond is 30 cm, which is why satellites carry atomic clocks and relativity corrections.'));
  }
});
