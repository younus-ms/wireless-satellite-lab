// المحطة 45: NFC/RFID — الاقتران المغناطيسي في المجال القريب، والقدرة بتقل
// مع الأس السادس للمسافة، فالمدى سنتيمترات.
LAB.simple({
  num: 45, id: 'nfc', category: 'cellular',
  title: { ar: 'NFC: مدى بالسنتيمتر لأن المجال بيضعف بسرعة', en: 'NFC: centimetres of range because the field dies fast' },
  subtitle: { ar: 'الشبكات الشخصية', en: 'Personal area' },
  card: { ar: 'على 13.56 ميجاهرتز، بطاقة بدون بطارية بتاخد طاقتها من مجال القارئ على 4 سنتيمتر.', en: 'At 13.56 MHz a battery-less card draws its power from the reader field at 4 cm.' },
  fact: {
    ar: 'NFC وRFID بيشتغلوا في المجال القريب المغناطيسي، مش بالموجات المنتشرة: القارئ بيعمل مجال مغناطيسي متغير، والبطاقة بتحوّله لكهرباء. شدة المجال بتقل مع مكعب المسافة، والقدرة مع الأس السادس، فالمدى بيفضل سنتيمترات. الميزة إن البطاقة مش محتاجة بطارية، والعيب إن المستخدم لازم يقرّب الجهاز. التردد 13.56 ميجاهرتز عالمي، والمعدلات 106 لـ 424 كيلوبت.',
    en: 'NFC and RFID work in the near magnetic field, not by radiated waves: the reader creates an alternating magnetic field and the card turns it into power. Field strength falls with the cube of distance and power with the sixth power, so range stays in centimetres. The advantage is a card with no battery; the cost is that the user must bring the device close. The 13.56 MHz band is global and rates run from 106 to 424 kbit/s.'
  },
  tryThis: { ar: '<b>جرّب:</b> كبّر قطر هوائي القارئ لـ 6 سنتيمتر وشوف المدى بيزيد.', en: '<b>Try this:</b> grow the reader coil to 6 cm and watch the range extend.' },
  model: { ar: 'نموذج اقتران مغناطيسي معاير (القدرة تتناسب مع 1/d⁶) وليس محاكاة مجال كاملة؛ الهوائيان متوازيان ومتمركزان.', en: 'A calibrated magnetic-coupling model (power ∝ 1/d⁶), not a full field simulation; the coils are parallel and centred.' },
  source: { label: 'ISO/IEC 14443 · NFC 13.56 MHz inductive coupling', url: 'https://en.wikipedia.org/wiki/Near-field_communication' },
  ratio: 0.52,
  metrics: [
    { key: 'r', label: { ar: 'أقصى مدى', en: 'Max range' }, unit: 'cm' },
    { key: 'p', label: { ar: 'القدرة عند 4 سم', en: 'Power at 4 cm' }, unit: 'dBm' },
    { key: 'dr', label: { ar: 'معدل البيانات', en: 'Data rate' }, unit: 'kbit/s' }
  ],
  controls: [
    { type: 'slider', key: 'rad', label: { ar: 'قطر هوائي القارئ', en: 'Reader coil diameter' }, min: 1, max: 8, step: 0.5, value: 4, format: function (x) { return x.toFixed(1) + ' cm'; } },
    { type: 'slider', key: 'pt', label: { ar: 'قدرة القارئ', en: 'Reader power' }, min: 0.1, max: 2, step: 0.05, value: 1, format: function (x) { return x.toFixed(2) + ' W'; } },
    { type: 'slider', key: 'sens', label: { ar: 'حساسية البطاقة', en: 'Tag sensitivity' }, min: -20, max: 0, step: 1, value: -10, format: function (x) { return x + ' dBm'; } },
    { type: 'seg', key: 'dr', label: { ar: 'المعدل', en: 'Rate' }, value: 424, options: [{ value: 106, label: { ar: '106', en: '106' } }, { value: 212, label: { ar: '212', en: '212' } }, { value: 424, label: { ar: '424', en: '424' } }] }
  ],
  render: function (v, s, m, api) {
    var r1 = s.rad / 100, r2 = 0.02;
    var ptx = 10 * Math.log10(s.pt * 1000);
    function pr(d) { return ptx + 10 * Math.log10(0.5) + 40 * Math.log10(r1 * r2) - 60 * Math.log10(d) + 23; }
    var dmax = Math.pow(10, (ptx + 10 * Math.log10(0.5) + 40 * Math.log10(r1 * r2) + 23 - s.sens) / 60);
    var pts = [];
    for (var d = 0.005; d <= 0.3; d += 0.002) pts.push([d * 100, pr(d)]);
    v.plot({
      x: { min: 0.5, max: 30, log: true, label: { ar: 'المسافة (سنتيمتر)', en: 'distance (cm)' } },
      y: { min: -70, max: 0, label: { ar: 'القدرة عند البطاقة (dBm)', en: 'power at tag (dBm)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.4, fill: 'rgba(55,214,194,.15)' }],
      markers: [{ x: dmax * 100, y: s.sens, label: { ar: (dmax * 100).toFixed(1) + ' cm', en: (dmax * 100).toFixed(1) + ' cm' } }],
      hlines: [{ y: s.sens, color: 'rgba(239,100,114,.7)', label: { ar: 'حساسية البطاقة', en: 'tag sensitivity' } }]
    });
    m.r.set((dmax * 100).toFixed(1), 'cm');
    m.p.set(pr(0.04).toFixed(1), 'dBm');
    m.dr.set(String(s.dr), 'kbit/s');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> القدرة بتتناسب مع ' + LAB.fx('1/d⁶') + ' في الاقتران المغناطيسي. عشان كده NFC مداه سنتيمترات، وRFID طويل المدى (UHF) بيستخدم موجات منتشرة مش اقتران.',
      '<b>Takeaway:</b> Coupled power goes as ' + LAB.fx('1/d⁶') + ', which is why NFC stays within centimetres while long-range UHF RFID uses radiated waves instead of coupling.'));
  }
});
