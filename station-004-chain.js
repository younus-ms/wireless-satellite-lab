// المحطة 4: سلسلة المكتسبات والفقد — القدرة بتتحسب بالجمع في الديسيبل من المصدر
// لحد الهوائي، والنتيجة هي EIRP.
LAB.simple({
  num: 4, id: 'chain', category: 'rf',
  title: { ar: 'سلسلة القدرة: من المُرسِل للهوائي بالجمع مش بالضرب', en: 'The power chain: from transmitter to antenna by adding' },
  subtitle: { ar: 'القدرة والديسيبل', en: 'Power & decibels' },
  card: { ar: 'مُرسِل 20 dBm، كابل −3، مكبّر +20، مقسّم −7، هوائي +24 = EIRP 54 dBm أي 250 وات.', en: 'A 20 dBm transmitter, −3 dB cable, +20 dB amplifier, −7 dB splitter and +24 dBi antenna give 54 dBm EIRP, about 250 W.' },
  fact: {
    ar: 'كل مكوّن في مسار الإرسال بيضيف أو يخصم ديسيبلات: الكابل بيخصم، المكبّر بيضيف، والمقسّم بيخصم. القدرة النهائية = البداية + مجموع الديسيبلات. الرقم اللي بيطلع من الهوائي اسمه EIRP، وهو اللي بيحدد مدى الوصلة، مش قدرة المُرسِل لوحده.',
    en: 'Every part of the transmit path adds or removes decibels: cable loses, the amplifier gains, the splitter loses. Final power is the start plus the sum. The figure leaving the antenna is EIRP, and it is EIRP, not transmitter power, that sets the range.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد فقد الكابل 3 dB وشوف الـ EIRP نزل بنفس الرقم بالظبط.', en: '<b>Try this:</b> add 3 dB of cable loss and watch EIRP fall by exactly 3 dB.' },
  model: { ar: 'الحساب جمع ديسيبلات مباشر؛ مفيش فقد انعكاس (VSWR) ولا ضغط على المكبّر داخل الحساب.', en: 'Straight decibel addition; reflection loss (VSWR) and amplifier back-off are not included.' },
  source: { label: 'EIRP — Pt + Gt − losses, in decibels', url: 'https://en.wikipedia.org/wiki/Equivalent_isotropically_radiated_power' },
  ratio: 0.52,
  metrics: [
    { key: 'eirp', label: { ar: 'القدرة المشعّة EIRP', en: 'EIRP' }, unit: 'dBm' },
    { key: 'w', label: { ar: 'بالوات', en: 'watts' }, unit: 'W' },
    { key: 'net', label: { ar: 'صافي المكتسب', en: 'net gain' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'pt', label: { ar: 'قدرة المُرسِل', en: 'Transmitter power' }, min: 0, max: 40, step: 1, value: 20, format: function (x) { return x + ' dBm'; } },
    { type: 'slider', key: 'cable', label: { ar: 'فقد الكابل', en: 'Cable loss' }, min: 0, max: 10, step: 0.5, value: 3, format: function (x) { return '−' + x + ' dB'; } },
    { type: 'slider', key: 'amp', label: { ar: 'مكبّر الإشارة', en: 'Amplifier gain' }, min: 0, max: 30, step: 1, value: 20, format: function (x) { return '+' + x + ' dB'; } },
    { type: 'slider', key: 'split', label: { ar: 'فقد المقسّم', en: 'Splitter loss' }, min: 0, max: 12, step: 0.5, value: 7, format: function (x) { return '−' + x + ' dB'; } },
    { type: 'slider', key: 'ant', label: { ar: 'مكتسب الهوائي', en: 'Antenna gain' }, min: 0, max: 34, step: 1, value: 24, format: function (x) { return x + ' dBi'; } }
  ],
  render: function (v, s, m, api) {
    var stages = [
      { t: api.t('المُرسِل', 'TX'), db: s.pt },
      { t: api.t('كابل', 'cable'), db: -s.cable },
      { t: api.t('مكبّر', 'amp'), db: s.amp },
      { t: api.t('مقسّم', 'splitter'), db: -s.split },
      { t: api.t('هوائي', 'antenna'), db: s.ant }
    ];
    var run = 0, pts = [], vals = [];
    stages.forEach(function (st, i) { run = i === 0 ? st.db : run + st.db; vals.push(run); pts.push([i, run]); });
    var eirp = run;
    v.plot({
      x: { min: -0.4, max: stages.length - 0.6, ticks: stages.map(function (_, i) { return i; }), fmt: function (t) { var st = stages[t]; return st ? st.t : ''; } },
      y: { min: Math.min(0, Math.min.apply(null, vals)) - 6, max: Math.max.apply(null, vals) + 10, label: { ar: 'القدرة (dBm)', en: 'power (dBm)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.4, dots: true, dotR: 4 }],
      hlines: [{ y: 0, color: 'rgba(239,100,114,.55)', label: { ar: '1 ملي وات', en: '1 mW' } }]
    });
    stages.forEach(function (st, i) {
      if (i === 0) return;
      v.text((st.db > 0 ? '+' : '') + st.db + ' dB', v.px(i), v.py(vals[i]) + (st.db > 0 ? -12 : 18), { align: 'center', size: 11, color: st.db > 0 ? '#5bd97a' : '#ef6472' });
    });
    v.text('EIRP = ' + eirp + ' dBm', v.W / 2, 16, { align: 'center', size: 15, color: '#f7b23f', weight: '800' });
    m.eirp.set(String(eirp), 'dBm');
    m.w.set(LAB.si(Math.pow(10, (eirp - 30) / 10), 'W', 2), '');
    m.net.set(String(eirp - s.pt), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('EIRP = Pt + G − L') + ' بالديسيبل. الكابل والمقسّم بيخصموا من المدى، والمكبّر والهوائي بيضيفوا. الحساب كله جمع، وده فايدة الديسيبل.',
      '<b>Takeaway:</b> ' + LAB.fx('EIRP = Pt + G − L') + ' in decibels. Cable and splitter take range away; amplifier and antenna give it back. The whole calculation is addition, which is the point of decibels.'));
  }
});
