// المحطة 25: الطيف المنتشر بالتسلسل المباشر DSSS — كسب المعالجة = 10log10(معدل الشريحة/معدل البت)،
// وهامش مقاومة التشويش = كسب المعالجة − SNR المطلوب − فقد التنفيذ.
LAB.simple({
  num: 25, id: 'dsss', category: 'mod',
  title: { ar: 'DSSS: بتبدّد الإشارة عشان تستخبى فيها', en: 'DSSS: spread the signal to hide inside the noise' },
  subtitle: { ar: 'الطيف المنتشر', en: 'Spread spectrum' },
  card: { ar: 'شريحة 11 ميجا وبت 1 ميجا = كسب معالجة 10.4 dB، أي تشويش أقوى بعشر مرات.', en: 'An 11 Mchip/s code on a 1 Mbit/s stream gives 10.4 dB of processing gain.' },
  fact: {
    ar: 'في DSSS كل بت بيتضرب في كود طويل (شرائح). الإشارة بتنتشر على نطاق أوسع بكثير من معدل البت، فكثافة قدرتها بتنزل تحت أرضية الضوضاء — وده اللي بيخليها صعبة الاكتشاف والتشويش. المستقبل بيعيد ضرب نفس الكود ويجمع، فإشارة المستخدم بتكبر والتشويش العريض بيتقلّص. كسب المعالجة = 10log10(معدل الشريحة ÷ معدل البت)، وهو نفس الرقم اللي بيقيس مقاومة التشويش.',
    en: 'In DSSS every bit is multiplied by a long code of chips. The signal spreads far wider than the bit rate, so its power density drops below the noise floor, which makes it hard to detect and to jam. The receiver multiplies by the same code and integrates: the wanted signal grows while broadband interference shrinks. Processing gain is 10log10(chip rate ÷ bit rate), the same figure that measures jamming resistance.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد معدل الشريحة لـ 100 ميجا وشوف كسب المعالجة بيوصل 20 dB.', en: '<b>Try this:</b> push the chip rate to 100 Mchip/s and watch processing gain reach 20 dB.' },
  model: { ar: 'كسب المعالجة نظري؛ مفيش فقد تزامن كود ولا تأثير تداخل متعدد المستخدمين (MAI).', en: 'Theoretical processing gain; code-sync loss and multi-user interference (MAI) are not included.' },
  source: { label: 'Direct-sequence spread spectrum — processing gain', url: 'https://en.wikipedia.org/wiki/Direct-sequence_spread_spectrum' },
  ratio: 0.54,
  metrics: [
    { key: 'pg', label: { ar: 'كسب المعالجة', en: 'Processing gain' }, unit: 'dB' },
    { key: 'jm', label: { ar: 'هامش التشويش', en: 'Jamming margin' }, unit: 'dB' },
    { key: 'sp', label: { ar: 'نسبة الانتشار', en: 'Spreading ratio' }, unit: '×' }
  ],
  controls: [
    { type: 'slider', key: 'rc', label: { ar: 'معدل الشريحة', en: 'Chip rate' }, min: 1, max: 100, step: 1, value: 11, format: function (x) { return x + ' Mchip/s'; } },
    { type: 'slider', key: 'rb', label: { ar: 'معدل البت', en: 'Bit rate' }, min: 10, max: 2000, step: 10, value: 1000, format: function (x) { return LAB.fmt(x) + ' kbit/s'; } }
  ],
  render: function (v, s, m, api) {
    var Rc = s.rc * 1e6, Rb = s.rb * 1e3;
    var PG = 10 * Math.log10(Rc / Rb);
    var series = [100, 500, 1000].map(function (rb, i) {
      var pts = [];
      for (var rc = 1; rc <= 100; rc += 1) pts.push([rc, 10 * Math.log10(rc * 1e6 / (rb * 1e3))]);
      return { pts: pts, color: ['#5bd97a', '#37d6c2', '#9a8cf8'][i], width: Math.abs(rb - s.rb) < 20 ? 2.8 : 1.4, label: { ar: rb + ' kbit/s', en: rb + ' kbit/s' } };
    });
    v.plot({
      x: { min: 0, max: 100, label: { ar: 'معدل الشريحة (Mchip/s)', en: 'chip rate (Mchip/s)' } },
      y: { min: 0, max: 45, label: { ar: 'كسب المعالجة (dB)', en: 'processing gain (dB)' } },
      series: series,
      markers: [{ x: s.rc, y: PG, label: { ar: PG.toFixed(1) + ' dB', en: PG.toFixed(1) + ' dB' } }],
      hlines: [{ y: 10, color: 'rgba(247,178,63,.6)', label: { ar: '10 dB = تشويش ×10', en: '10 dB = 10× jamming' } }]
    });
    m.pg.set(PG.toFixed(1), 'dB');
    m.jm.set((PG - 5 - 1).toFixed(1), 'dB');
    m.sp.set(LAB.fmt(Math.round(Rc / Rb)), '×');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('PG = 10log10(Rc/Rb)') + '. كل 10 dB كسب معالجة معناها إن التشويش لازم يبقى أقوى 10 مرات، والثمن نطاق أوسع بنفس النسبة.',
      '<b>Takeaway:</b> ' + LAB.fx('PG = 10log10(Rc/Rb)') + '. Every 10 dB of processing gain means a jammer must be ten times stronger, and the price is a band ten times wider.'));
  }
});
