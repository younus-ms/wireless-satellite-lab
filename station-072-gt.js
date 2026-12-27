// المحطة 72: G/T — مكتسب الاستقبال مقابل حرارة النظام، وحجم الطبق.
LAB.simple({
  num: 72, id: 'gt', category: 'satlink',
  title: { ar: 'G/T: مقياس جودة المحطة', en: 'G/T: the figure of merit for a station' },
  subtitle: { ar: 'المحطة الأرضية', en: 'Ground station' },
  card: { ar: 'طبق 3.7 متر على Ku برقم ضوضاء 1 dB = G/T حوالي 30 dB/K.', en: 'A 3.7 m Ku dish with a 1 dB noise figure gives about 30 dB/K of G/T.' },
  fact: {
    ar: 'G/T هو مكتسب الهوائي مقسوم على حرارة نظام الاستقبال (بالكلفن). الرقم ده هو اللي بيفرق بين محطة كبيرة ومحطة صغيرة: نفس الإشارة، لكن الضوضاء الداخلية أقل. الحرارة الكلية = حرارة الهوائي (من الأرض والسماء، حوالي 30–50 كلفن لطبق كبير) + حرارة الـ LNB (290×(رقم الضوضاء الخطي − 1)). تحسين رقم الضوضاء من 1.5 لـ 0.8 dB بيدي حوالي 2.5 dB في G/T — أرخص من تكبير الطبق.',
    en: 'G/T is antenna gain divided by receive system temperature in kelvin. It is what separates a big station from a small one: the same signal with less internal noise. Total temperature is antenna temperature (ground and sky, roughly 30–50 K for a large dish) plus the LNB contribution, 290 × (linear noise factor − 1). Improving the noise figure from 1.5 to 0.8 dB gains about 2.5 dB of G/T, cheaper than a bigger dish.'
  },
  tryThis: { ar: '<b>جرّب:</b> كبّر الطبق من 1 لـ 4 متر: G/T بيزيد 12 dB.', en: '<b>Try this:</b> grow the dish from 1 m to 4 m: G/T rises 12 dB.' },
  model: { ar: 'حرارة هوائي ثابتة 40 كلفن وبدون فقد تغذية أو هطول؛ الحساب على المحور الرئيسي.', en: 'A fixed 40 K antenna temperature with no feed loss or precipitation; boresight calculation.' },
  source: { label: 'G/T figure of merit — gain over system noise temperature', url: 'https://en.wikipedia.org/wiki/G/T_ratio' },
  ratio: 0.54,
  metrics: [
    { key: 'gt', label: { ar: 'G/T', en: 'G/T' }, unit: 'dB/K' },
    { key: 'g', label: { ar: 'المكتسب', en: 'Gain' }, unit: 'dBi' },
    { key: 'ts', label: { ar: 'حرارة النظام', en: 'System temp' }, unit: 'K' }
  ],
  controls: [
    { type: 'slider', key: 'd', label: { ar: 'قطر الطبق', en: 'Dish diameter' }, min: 0.6, max: 8, step: 0.1, value: 3.7, format: function (x) { return x.toFixed(1) + ' m'; } },
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 4, max: 30, step: 0.5, value: 12, format: function (x) { return x.toFixed(1) + ' GHz'; } },
    { type: 'slider', key: 'nf', label: { ar: 'رقم ضوضاء LNB', en: 'LNB noise figure' }, min: 0.4, max: 2.5, step: 0.05, value: 1, format: function (x) { return x.toFixed(2) + ' dB'; } }
  ],
  render: function (v, s, m, api) {
    var lam = 0.299792458 / s.f;
    function gDbi(d) { return 10 * Math.log10(0.6 * Math.pow(Math.PI * d / lam, 2)); }
    var tsys = 40 + 290 * (Math.pow(10, s.nf / 10) - 1);
    var gt = gDbi(s.d) - 10 * Math.log10(tsys);
    var series = [4, 12, 30].map(function (f, i) {
      var l = 0.299792458 / f, pts = [];
      for (var d = 0.6; d <= 8; d += 0.1) pts.push([d, 10 * Math.log10(0.6 * Math.pow(Math.PI * d / l, 2)) - 10 * Math.log10(tsys)]);
      return { pts: pts, color: ['#37d6c2', '#f7b23f', '#9a8cf8'][i], width: Math.abs(f - s.f) < 0.6 ? 2.8 : 1.4, label: { ar: f + ' GHz', en: f + ' GHz' } };
    });
    v.plot({
      x: { min: 0.6, max: 8, label: { ar: 'قطر الطبق (متر)', en: 'dish diameter (m)' } },
      y: { min: 5, max: 45, label: { ar: 'G/T (dB/K)', en: 'G/T (dB/K)' } },
      series: series,
      markers: [{ x: s.d, y: gt, label: { ar: gt.toFixed(1) + ' dB/K', en: gt.toFixed(1) + ' dB/K' } }]
    });
    m.gt.set(gt.toFixed(1), 'dB/K');
    m.g.set(gDbi(s.d).toFixed(1), 'dBi');
    m.ts.set(tsys.toFixed(0), 'K');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('G/T = G − 10log10(Tsys)') + '. الطبق الأكبر بيرفع G، والـ LNB الأحسن بيقلل T — والاتنين بيدخلوا بنفس الطريقة في الميزانية.',
      '<b>Takeaway:</b> ' + LAB.fx('G/T = G − 10log10(Tsys)') + '. A bigger dish raises G and a better LNB lowers T, and both enter the budget the same way.'));
  }
});
