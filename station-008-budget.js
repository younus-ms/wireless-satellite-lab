// المحطة 8: ميزانية الوصلة والهامش — Pr = Pt + Gt + Gr − FSPL، والهامش فوق حساسية
// المستقبل، والمدى الأقصى محسوب من نفس المعادلة.
LAB.simple({
  num: 8, id: 'budget', category: 'capacity',
  title: { ar: 'ميزانية الوصلة: هل الإشارة توصل ولا لأ؟', en: 'The link budget: does the signal arrive or not?' },
  subtitle: { ar: 'الوصلة والهامش', en: 'Link & margin' },
  card: { ar: 'قدرة + مكتسبات − فقد = قدرة مستقبلة. الفرق بينها وبين الحساسية هو الهامش.', en: 'Power plus gains minus loss equals received power; the gap to sensitivity is the margin.' },
  fact: {
    ar: 'ميزانية الوصلة معادلة واحدة: قدرة الإرسال + مكتسب الهوائيين − الفقد = القدرة عند المستقبل. لو القدرة دي أعلى من حساسية المستقبل، الوصلة شغالة، والفرق بينهم اسمه الهامش (fade margin). الهامش مش رفاهية: المطر والتلاشي بياخدوا منه، ولو الهامش صفر الوصلة بتقطع مع أول تغيّر.',
    en: 'A link budget is one equation: transmit power + both antenna gains − path loss = received power. If that exceeds the receiver sensitivity the link works, and the difference is the fade margin. Margin is not luxury: rain and fading eat it, and a zero margin link drops at the first change.'
  },
  tryThis: { ar: '<b>جرّب:</b> كبّر المسافة لحد ما الهامش يوصل صفر — ده المدى الأقصى للوصلة.', en: '<b>Try this:</b> push the distance until the margin hits zero; that is the link’s maximum range.' },
  model: { ar: 'الحساسية ثابتة عند −100 dBm، والوصلة أرضية بخط نظر مباشر بدون أمطار أو تلاشي أو فقد أجسام.', en: 'Sensitivity is fixed at −100 dBm and the path is clear line of sight with no rain, fading or body loss.' },
  source: { label: 'Link budget — Pr = Pt + Gt + Gr − L; margin over sensitivity', url: 'https://en.wikipedia.org/wiki/Link_budget' },
  ratio: 0.5,
  metrics: [
    { key: 'pr', label: { ar: 'القدرة المستقبلة', en: 'received power' }, unit: 'dBm' },
    { key: 'mg', label: { ar: 'الهامش', en: 'margin' }, unit: 'dB' },
    { key: 'dmax', label: { ar: 'المدى الأقصى', en: 'max range' } }
  ],
  controls: [
    { type: 'slider', key: 'pt', label: { ar: 'قدرة الإرسال', en: 'Transmit power' }, min: 0, max: 40, step: 1, value: 20, format: function (x) { return x + ' dBm'; } },
    { type: 'slider', key: 'g', label: { ar: 'مكتسب كل هوائي', en: 'Gain each side' }, min: 0, max: 40, step: 1, value: 12, format: function (x) { return x + ' dBi'; } },
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 0.4, max: 30, step: 0.1, value: 2.4, format: function (x) { return x.toFixed(1) + ' GHz'; } },
    { type: 'slider', key: 'd', label: { ar: 'المسافة', en: 'Distance' }, min: 0, max: 2, step: 0.01, value: 1, format: function (x) { return LAB.si(Math.pow(10, x), 'm', 2); } }
  ],
  render: function (v, s, m, api) {
    var SENS = -100;
    var dkm = Math.pow(10, s.d) / 1000, fmhz = s.f * 1000;
    function fspl(dd, ff) { return 20 * Math.log10(Math.max(dd, 1e-6)) + 20 * Math.log10(ff) + 32.4478; }
    var L = fspl(dkm, fmhz), pr = s.pt + 2 * s.g - L, margin = pr - SENS;
    var terms = [
      { t: api.t('الإرسال', 'TX power'), db: s.pt, c: '#37d6c2' },
      { t: api.t('هوائي الإرسال', 'TX antenna'), db: s.g, c: '#5bd97a' },
      { t: api.t('هوائي الاستقبال', 'RX antenna'), db: s.g, c: '#5bd97a' },
      { t: api.t('فقد المسار', 'path loss'), db: -L, c: '#ef6472' }
    ];
    var bx = 132, bw = v.W - bx - 56, top = 34;
    var rowH = (v.H - 96) / (terms.length + 1);
    var lo = Math.min(SENS, pr) - 8, hi = Math.max(s.pt + 2 * s.g, pr) + 8;
    function X(dbm) { return bx + (dbm - lo) / (hi - lo) * bw; }
    v.scene(function (ctx) {
      var run = 0;
      terms.forEach(function (tm, i) {
        var y = top + i * rowH, h = Math.min(22, rowH * 0.62);
        var a = X(run), b = X(run + tm.db);
        ctx.fillStyle = tm.c + '44'; ctx.fillRect(Math.min(a, b), y, Math.abs(b - a), h);
        ctx.strokeStyle = tm.c; ctx.lineWidth = 1.4; ctx.strokeRect(Math.min(a, b), y, Math.abs(b - a), h);
        v.text(tm.t, bx - 10, y + h / 2 + 4, { align: 'right', size: 11 });
        var lbl = (tm.db > 0 ? '+' : '') + tm.db.toFixed(1) + ' dB';
        var wide = Math.abs(b - a) > 62;
        v.text(lbl, wide ? (a + b) / 2 : Math.max(a, b) + 6, y + h / 2 + 4, { align: wide ? 'center' : 'left', size: 10.5, mono: true, color: wide ? (tm.db > 0 ? '#04121a' : '#ffffff') : tm.c, weight: '700' });
        run += tm.db;
      });
      var y2 = top + terms.length * rowH + 6;
      ctx.setLineDash([5, 4]); ctx.strokeStyle = 'rgba(239,100,114,.85)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(X(SENS), top - 14); ctx.lineTo(X(SENS), y2 + 26); ctx.stroke(); ctx.setLineDash([]);
      v.text(api.t('الحساسية', 'sensitivity') + ' ' + api.fx(SENS + ' dBm'), X(SENS), top - 20, { align: 'center', size: 10.5, color: '#ef6472' });
      var a2 = X(SENS), b2 = X(pr);
      ctx.fillStyle = margin >= 0 ? 'rgba(91,217,122,.30)' : 'rgba(239,100,114,.30)';
      ctx.fillRect(Math.min(a2, b2), y2, Math.abs(b2 - a2), 20);
      ctx.strokeStyle = margin >= 0 ? '#5bd97a' : '#ef6472'; ctx.lineWidth = 1.2; ctx.strokeRect(Math.min(a2, b2), y2, Math.abs(b2 - a2), 20);
      v.text(api.t('الهامش', 'margin') + ' = ' + margin.toFixed(1) + ' dB', bx - 10, y2 + 14, { align: 'right', size: 12, color: margin >= 0 ? '#5bd97a' : '#ef6472', weight: '800' });
      v.text(api.t('القدرة المستقبلة', 'received') + ' ' + api.fx(pr.toFixed(1) + ' dBm'), bx, y2 + 40, { size: 11 });
    });
    var dmax = Math.pow(10, (s.pt + 2 * s.g - SENS - 32.4478 - 20 * Math.log10(fmhz)) / 20);
    m.pr.set(pr.toFixed(1), 'dBm');
    m.mg.set(margin.toFixed(1), 'dB');
    m.dmax.set(dmax >= 1 ? LAB.fmt(dmax, 1) : LAB.fmt(dmax * 1000, 0), dmax >= 1 ? 'km' : 'm');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('Pr = Pt + Gt + Gr − FSPL') + '، والهامش = Pr − الحساسية. لو الهامش صفر، أي مطر أو جسم في المسار بيقطع الوصلة. وكل 6 dB هامش إضافي بتضاعف المدى.',
      '<b>Takeaway:</b> ' + LAB.fx('Pr = Pt + Gt + Gr − FSPL') + ', margin = Pr − sensitivity. At zero margin the first rain or body in the path cuts the link, and every extra 6 dB of margin doubles the range.'));
  }
});
