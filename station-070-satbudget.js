// المحطة 70: ميزانية وصلة القمر — C/N0 = EIRP + G/T − FSPL − خسائر + 228.6.
LAB.simple({
  num: 70, id: 'satbudget', category: 'satlink',
  title: { ar: 'ميزانية الوصلة الفضائية: EIRP وG/T', en: 'Satellite link budget: EIRP and G/T' },
  subtitle: { ar: 'وصلة القمر', en: 'Satellite link' },
  card: { ar: 'EIRP 50 dBW وG/T 20 dB/K على 12 جيجاهرتز = C/N0 حوالي 92 dBHz.', en: 'EIRP 50 dBW with G/T 20 dB/K at 12 GHz gives about 92 dBHz of C/N0.' },
  fact: {
    ar: 'الوصلة الفضائية بتتحسب بنفس أسلوب أي وصلة، لكن بأرقامها: EIRP (قدرة + مكتسب الإرسال) وG/T (مكتسب الاستقبال ÷ حرارة نظام المستقبل). الناتج C/N0 = كثافة قدرة الإشارة مقابل كثافة الضوضاء، بوحدة dBHz. بعدها C/N في نطاق معين = C/N0 − 10log10(B)، وEb/N0 = C/N0 − 10log10(معدل البت). الرقم ده هو اللي بيحدد أي ترميز وتضمين ينفع.',
    en: 'A satellite link is computed like any other, with its own figures: EIRP (transmit power plus antenna gain) and G/T (receive gain divided by system noise temperature). The result is C/N0, a signal-to-noise density in dBHz. Then C/N in a bandwidth is C/N0 − 10log10(B) and Eb/N0 is C/N0 − 10log10(bit rate), the number that decides which modulation and coding fit.'
  },
  tryThis: { ar: '<b>جرّب:</b> نزّل EIRP 3 dB: كل الأرقام تنزل 3 dB، والهامش بيقل بنفس المقدار.', en: '<b>Try this:</b> drop EIRP by 3 dB: every figure falls 3 dB and the margin with it.' },
  model: { ar: 'حساب رابط واحد (وصلة نزول) بمسار حر وأمطار صفرية؛ هوائيات على المحور وبدون فقد تغذية.', en: 'One downlink with a clear path and no rain; boresight antennas with no feed loss.' },
  source: { label: 'Satellite link budget — C/N0 = EIRP + G/T − FSPL + 228.6', url: 'https://en.wikipedia.org/wiki/Satellite_link_budget' },
  ratio: 0.5,
  metrics: [
    { key: 'cn0', label: { ar: 'C/N0', en: 'C/N0' }, unit: 'dBHz' },
    { key: 'cn', label: { ar: 'C/N في 36 ميجاهرتز', en: 'C/N in 36 MHz' }, unit: 'dB' },
    { key: 'eb', label: { ar: 'Eb/N0 لـ 20 ميجابت', en: 'Eb/N0 at 20 Mbit/s' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'eirp', label: { ar: 'EIRP', en: 'EIRP' }, min: 30, max: 70, step: 1, value: 50, format: function (x) { return x + ' dBW'; } },
    { type: 'slider', key: 'gt', label: { ar: 'G/T', en: 'G/T' }, min: 0, max: 40, step: 0.5, value: 20, format: function (x) { return x.toFixed(1) + ' dB/K'; } },
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 4, max: 30, step: 0.5, value: 12, format: function (x) { return x.toFixed(1) + ' GHz'; } },
    { type: 'slider', key: 'alt', label: { ar: 'ارتفاع المدار', en: 'Orbit altitude' }, min: 550, max: 35786, step: 50, value: 35786, format: function (x) { return LAB.fmt(x) + ' km'; } }
  ],
  render: function (v, s, m, api) {
    var d = (s.alt + 6371) * 1000;
    var fspl = 20 * Math.log10(d) + 20 * Math.log10(s.f * 1e9) - 147.55;
    var cn0 = s.eirp + s.gt - fspl + 228.6 - 1.5;   // 1.5 dB فقد تغذية/توجيه
    var cn = cn0 - 10 * Math.log10(36e6);
    var eb = cn0 - 10 * Math.log10(20e6);
    var terms = [
      { t: 'EIRP', db: s.eirp, c: '#37d6c2' },
      { t: 'G/T', db: s.gt, c: '#5bd97a' },
      { t: 'FSPL', db: -fspl, c: '#ef6472' },
      { t: '+228.6', db: 228.6, c: '#9a8cf8' },
      { t: api.t('خسائر', 'losses'), db: -1.5, c: '#f7b23f' }
    ];
    v.bars({
      labels: terms.map(function (t) { return { ar: t.t, en: t.t }; }),
      values: terms.map(function (t) { return Math.abs(t.db); }),
      max: 230, min: 0,
      colors: terms.map(function (t) { return t.db >= 0 ? t.c : 'rgba(239,100,114,.6)'; }),
      valueFmt: function (val, i) { return (terms[i].db > 0 ? '+' : '−') + Math.abs(terms[i].db).toFixed(1); }
    });
    v.text('C/N0 = ' + cn0.toFixed(1) + ' dBHz', v.W / 2, v.H - 8, { align: 'center', size: 13, color: '#f7b23f', weight: '800' });
    m.cn0.set(cn0.toFixed(1), 'dBHz');
    m.cn.set(cn.toFixed(1), 'dB');
    m.eb.set(eb.toFixed(1), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('C/N0 = EIRP + G/T − FSPL + 228.6') + '. القمر بيشتري الأداء بـ EIRP من ناحية وG/T من ناحية تانية، والقرار بيعتمد على أي اتجاه هو الأغلى.',
      '<b>Takeaway:</b> ' + LAB.fx('C/N0 = EIRP + G/T − FSPL + 228.6') + '. A satellite buys performance with EIRP on one side and G/T on the other, and the choice depends on which side is more expensive.'));
  }
});
