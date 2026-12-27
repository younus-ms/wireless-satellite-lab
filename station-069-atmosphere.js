// المحطة 69: امتصاص الغلاف الجوي — الأكسجين عند 60 جيجاهرتز وبخار الماء عند 22،
// والمسار المائل = الامتصاص الرأسي ÷ جيب زاوية الارتفاع.
LAB.simple({
  num: 69, id: 'atmosphere', category: 'satlink',
  title: { ar: 'الغلاف الجوي: نافذتان مفتوحتان فقط', en: 'The atmosphere: only a couple of open windows' },
  subtitle: { ar: 'وصلة القمر', en: 'Satellite link' },
  card: { ar: 'عند 60 جيجاهرتز الأكسجين بياكل 15 dB/كم — نطاق كامل مقفول للاتصال الطويل.', en: 'At 60 GHz oxygen eats 15 dB/km, closing that band for long links.' },
  fact: {
    ar: 'الغلاف الجوي مش شفاف لكل الترددات: الأكسجين عنده قمة امتصاص حادة عند 60 جيجاهرتز (وله استخدام في الاتصال قصير المدى بين الأجهزة)، وبخار الماء عنده قمة عند 22 جيجاهرتز. بينهم «نوافذ» شبه شفافة عند 10 و30 و90 جيجاهرتز. الامتصاص الكلي على مسار مائل = القيمة الرأسية ÷ جيب زاوية الارتفاع، فالقمر المنخفض في السماء بيشوف هواء أكتر بكتير.',
    en: 'The atmosphere is not transparent everywhere: oxygen has a sharp absorption peak at 60 GHz (useful for short device-to-device links) and water vapour peaks near 22 GHz. Between them are nearly transparent windows at 10, 30 and 90 GHz. Slant-path absorption is the vertical value divided by the sine of elevation, so a satellite low on the horizon looks through far more air.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي 60 جيجاهرتز وشوف الفقد الكلي بيقفز لعشرات الديسيبل.', en: '<b>Try this:</b> set 60 GHz and watch total loss jump to tens of decibels.' },
  model: { ar: 'منحنى امتصاص تقريبي تعليمي بقمم عند 22 و60 و118 جيجاهرتز؛ القيم الحقيقية تعتمد على الرطوبة والضغط وارتفاع الموقع.', en: 'A teaching approximation with peaks at 22, 60 and 118 GHz; real values depend on humidity, pressure and site altitude.' },
  source: { label: 'Atmospheric absorption — oxygen 60 GHz, water vapour 22 GHz', url: 'https://en.wikipedia.org/wiki/Atmospheric_absorption' },
  ratio: 0.54,
  metrics: [
    { key: 'a', label: { ar: 'امتصاص رأسي', en: 'Zenith loss' }, unit: 'dB' },
    { key: 's', label: { ar: 'على المسار المائل', en: 'Slant path' }, unit: 'dB' },
    { key: 'z', label: { ar: 'عامل المسار', en: 'Path factor' }, unit: '×' }
  ],
  controls: [
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 1, max: 100, step: 0.5, value: 20, format: function (x) { return x.toFixed(1) + ' GHz'; } },
    { type: 'slider', key: 'el', label: { ar: 'زاوية الارتفاع', en: 'Elevation' }, min: 5, max: 90, step: 1, value: 30, format: function (x) { return x + '°'; } }
  ],
  render: function (v, s, m, api) {
    function zen(f) {
      return 0.03 + 0.10 * Math.exp(-Math.pow((f - 22) / 5, 2)) + 8.0 * Math.exp(-Math.pow((f - 60) / 9, 2)) + 0.6 * Math.exp(-Math.pow((f - 118) / 12, 2)) + 0.0008 * f;
    }
    var z = zen(s.f), sl = z / Math.sin(s.el * Math.PI / 180);
    var pts = [];
    for (var f = 1; f <= 100; f += 0.5) pts.push([f, zen(f)]);
    v.plot({
      x: { min: 0, max: 100, label: { ar: 'التردد (جيجاهرتز)', en: 'frequency (GHz)' } },
      y: { min: 0.01, max: 20, log: true, label: { ar: 'امتصاص رأسي (dB)', en: 'zenith loss (dB)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.4, fill: 'rgba(55,214,194,.12)' }],
      markers: [{ x: s.f, y: z, label: { ar: z.toFixed(2) + ' dB', en: z.toFixed(2) + ' dB' } }],
      vlines: [{ x: 22, label: { ar: 'بخار الماء', en: 'water vapour' }, color: 'rgba(154,140,248,.7)' }, { x: 60, label: { ar: 'أكسجين', en: 'oxygen' }, color: 'rgba(239,100,114,.8)' }]
    });
    m.a.set(z.toFixed(2), 'dB');
    m.s.set(sl.toFixed(2), 'dB');
    m.z.set((1 / Math.sin(s.el * Math.PI / 180)).toFixed(2), '×');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('A = Azenith / sin(el)') + '. النوافذ عند 10 و30 و90 جيجاهرتز هي اللي بتستخدمها الأقمار، والقمر المنخفض بيخسر ديسيبلات إضافية بسبب طول المسار في الهواء.',
      '<b>Takeaway:</b> ' + LAB.fx('A = Azenith / sin(el)') + '. Satellite links use the windows near 10, 30 and 90 GHz, and a satellite low on the horizon loses extra decibels to the longer air path.'));
  }
});
