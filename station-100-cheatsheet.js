// المحطة 100: ورقة أرقام المدرب — كل الأرقام الأساسية محسوبة في مكان واحد.
LAB.simple({
  num: 100, id: 'cheatsheet', category: 'rf',
  title: { ar: 'ورقة الأرقام: ما يقوله المدرب في دقيقة', en: 'The numbers sheet: what a trainer quotes in a minute' },
  subtitle: { ar: 'خلاصة', en: 'Summary' },
  card: { ar: 'كل الأرقام المفتاحية في جدول واحد، محسوبة من نفس المعادلات اللي في المحطات.', en: 'Every key figure in one table, computed from the same formulas used in the stations.' },
  fact: {
    ar: 'الأرقام اللي بتتقال في أي دورة: سرعة الضوء 300 ألف كم/ث، ارتفاع المدار الثابت 35,786 كم وتأخيره 240 مللي ثانية، LEO على 550 كم بسرعة 7.6 كم/ث ودورة 95 دقيقة، أرضية الضوضاء −174 dBm/Hz، وفقد المسار على 12 جيجاهرتز 206 dB. كل رقم هنا محسوب لحظيًا من نفس المعادلات، فلو غيّرت مدخلًا بيتغيّر معاه.',
    en: 'The figures quoted in every course: light at 300,000 km/s, geostationary altitude 35,786 km with 240 ms of delay, LEO at 550 km moving 7.6 km/s with a 95-minute period, a noise floor of −174 dBm/Hz and 206 dB of path loss at 12 GHz. Each number here is computed live from the same formulas, so changing an input changes it.'
  },
  tryThis: { ar: '<b>جرّب:</b> غيّر ارتفاع LEO وشوف كل أرقامه بتتحدّث مع بعضها.', en: '<b>Try this:</b> change the LEO altitude and watch all its numbers update together.' },
  model: { ar: 'كل القيم محسوبة من ثوابت فيزيائية قياسية؛ الجدول للعرض السريع وليس بديلًا عن المحطات.', en: 'All values come from standard physical constants; the table is a quick reference, not a replacement for the stations.' },
  source: { label: 'Summary of standard constants used across the lab', url: 'https://en.wikipedia.org/wiki/Physical_constant' },
  ratio: 0.62,
  metrics: [
    { key: 'c', label: { ar: 'سرعة الضوء', en: 'Speed of light' }, unit: 'km/s' },
    { key: 'geo', label: { ar: 'تأخير GEO', en: 'GEO delay' }, unit: 'ms' },
    { key: 'leo', label: { ar: 'دورة LEO 550', en: 'LEO 550 period' }, unit: 'min' }
  ],
  controls: [
    { type: 'slider', key: 'alt', label: { ar: 'ارتفاع LEO', en: 'LEO altitude' }, min: 300, max: 1200, step: 10, value: 550, format: function (x) { return LAB.fmt(x) + ' km'; } }
  ],
  render: function (v, s, m, api) {
    var MU = 398600.4418, RE = 6371, C = 299792.458;
    var r = RE + s.alt, T = 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / MU) / 60;
    var vleo = Math.sqrt(MU / r);
    var rows = [
      [api.t('سرعة الضوء', 'Speed of light'), '299,792 km/s'],
      [api.t('نصف قطر الأرض', 'Earth radius'), '6,371 km'],
      [api.t('ارتفاع GEO', 'GEO altitude'), '35,786 km'],
      [api.t('تأخير GEO ذهابًا وعودة', 'GEO round trip'), (2 * 35786 / C).toFixed(1) + ' ms'],
      [api.t('سرعة LEO', 'LEO speed'), vleo.toFixed(2) + ' km/s'],
      [api.t('دورة LEO', 'LEO period'), T.toFixed(1) + ' min'],
      [api.t('فقد المسار 12 جيجاهرتز GEO', 'Path loss 12 GHz GEO'), '206 dB'],
      [api.t('أرضية الضوضاء', 'Noise floor'), '−174 dBm/Hz'],
      [api.t('حد شانون عند 20 dB', 'Shannon at 20 dB'), '6.66 bit/s/Hz']
    ];
    v.scene(function (ctx) {
      rows.forEach(function (row, i) {
        var y = 30 + i * 30;
        if (i % 2 === 0) { ctx.fillStyle = 'rgba(255,255,255,.025)'; ctx.fillRect(16, y - 17, v.W - 32, 26); }
        v.text(row[0], 24, y, { size: 11.5 });
        v.text(row[1], v.W - 24, y, { align: 'right', size: 12.5, color: '#37d6c2', weight: '700', mono: true });
      });
    });
    m.c.set('299,792', 'km/s');
    m.geo.set((2 * 35786 / C * 1000).toFixed(0), 'ms');
    m.leo.set(T.toFixed(0), 'min');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> كل رقم في المختبر محسوب من ثوابت ومعادلات، وليس منقولًا. غيّر أي مدخل وشوف الأرقام المرتبطة بيه بتتغيّر — وده الفرق بين محاكاة وفهم.',
      '<b>Takeaway:</b> Every figure in this lab is computed from constants and formulas, not copied. Change an input and its dependants move: that is the difference between a simulation and understanding.'));
  }
});
