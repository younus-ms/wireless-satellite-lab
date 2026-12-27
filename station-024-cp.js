// المحطة 24: بادئة دورية (cyclic prefix) — تأمين ضد الامتداد الزمني للقناة،
// بثمن نسبة من زمن الرمز. الكفاءة = Tu/(Tu + TCP).
LAB.simple({
  num: 24, id: 'cp', category: 'mod',
  title: { ar: 'البادئة الدورية: تأمين ضد الامتداد بثمن من السرعة', en: 'The cyclic prefix: insurance against delay, paid in speed' },
  subtitle: { ar: 'التضمين متعدد الحوامل', en: 'Multicarrier' },
  card: { ar: 'بادئة 4.7 ميكروثانية على رمز 66.7 = 6.6% من السرعة، وده سعر LTE.', en: 'A 4.7 µs prefix on a 66.7 µs symbol costs 6.6% of the rate, which is LTE’s price.' },
  fact: {
    ar: 'لما يبعت الرمز، نسخة منه بتتكرر قبله (بادئة دورية) عشان تمتص امتداد القناة وتخلّي الحوامل تفضل متعامدة. طول البادئة لازم يكون أكبر من امتداد التأخير في البيئة: 4.7 ميكروثانية في LTE العادي، و16.7 في الوضع الموسّع للمدن الكبيرة. الثمن مباشر: الكفاءة = Tu/(Tu+TCP)، وأي زيادة في البادئة بتاكل من السرعة.',
    en: 'Each symbol is preceded by a copy of its own tail (the cyclic prefix) so the channel’s delay spread is absorbed and the subcarriers stay orthogonal. The prefix must exceed the environment’s delay spread: 4.7 µs in normal LTE, 16.7 µs in extended mode for large cells. The price is direct: efficiency = Tu/(Tu+TCP), so every microsecond of prefix is taken from throughput.'
  },
  tryThis: { ar: '<b>جرّب:</b> كبّر البادئة لـ 16.7 ميكروثانية وشوف الكفاءة بتنزل.', en: '<b>Try this:</b> raise the prefix to 16.7 µs and watch efficiency fall.' },
  model: { ar: 'الحساب نسبة زمنية فقط؛ مفيش فقد ترميز ولا حوامل تحكم ولا إشارات مرجعية.', en: 'The arithmetic is purely time-proportional; coding loss, control channels and reference signals are not included.' },
  source: { label: 'LTE cyclic prefix — normal 4.7 µs, extended 16.7 µs', url: 'https://en.wikipedia.org/wiki/Cyclic_prefix' },
  ratio: 0.54,
  metrics: [
    { key: 'ov', label: { ar: 'نسبة البادئة', en: 'Overhead' }, unit: '%' },
    { key: 'eff', label: { ar: 'الكفاءة', en: 'Efficiency' }, unit: '%' },
    { key: 'sr', label: { ar: 'رموز في الثانية', en: 'Symbols/s' }, unit: 'k/s' }
  ],
  controls: [
    { type: 'slider', key: 'tu', label: { ar: 'الرمز المفيد Tu', en: 'Useful symbol Tu' }, min: 20, max: 120, step: 0.1, value: 66.7, format: function (x) { return x.toFixed(1) + ' µs'; } },
    { type: 'slider', key: 'cp', label: { ar: 'البادئة TCP', en: 'Prefix TCP' }, min: 0, max: 25, step: 0.1, value: 4.7, format: function (x) { return x.toFixed(1) + ' µs'; } }
  ],
  render: function (v, s, m, api) {
    var eff = s.tu / (s.tu + s.cp) * 100;
    var pts = [];
    for (var cp = 0; cp <= 25; cp += 0.1) pts.push([cp, s.tu / (s.tu + cp) * 100]);
    v.plot({
      x: { min: 0, max: 25, label: { ar: 'طول البادئة (ميكروثانية)', en: 'prefix length (µs)' } },
      y: { min: 50, max: 100, label: { ar: 'الكفاءة (%)', en: 'efficiency (%)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.4, fill: 'rgba(55,214,194,.15)' }],
      markers: [{ x: s.cp, y: eff, label: { ar: eff.toFixed(1) + '%', en: eff.toFixed(1) + '%' } }],
      vlines: [{ x: 16.7, label: { ar: 'وضع موسّع', en: 'extended' }, color: 'rgba(154,140,248,.7)' }]
    });
    m.ov.set((s.cp / (s.tu + s.cp) * 100).toFixed(1), '%');
    m.eff.set(eff.toFixed(1), '%');
    m.sr.set((1e3 / (s.tu + s.cp)).toFixed(1), 'k/s');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('η = Tu/(Tu + TCP)') + '. البادئة تأمين ضد الامتداد الزمني، وكل ميكروثانية منها بتتدفع من السرعة — وده سبب اختيار 4.7 ميكروثانية في LTE.',
      '<b>Takeaway:</b> ' + LAB.fx('η = Tu/(Tu + TCP)') + '. The prefix insures against delay spread and every microsecond of it is paid from throughput, which is why LTE chose 4.7 µs.'));
  }
});
