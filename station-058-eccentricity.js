// المحطة 58: الانحراف المداري — الحضيض والأوج من a وe، والرسم بمقياس حقيقي
// مع الأرض في البؤرة (قانون كبلر الأول).
LAB.simple({
  num: 58, id: 'eccentricity', category: 'orbit',
  title: { ar: 'المدار البيضاوي: الحضيض والأوج', en: 'The elliptical orbit: perigee and apogee' },
  subtitle: { ar: 'المدارات', en: 'Orbits' },
  card: { ar: 'مولنيا: e=0.74، حضيض 6,904 كم وأوج 46,204 كم — بيقضي معظم وقته فوق نصف الكرة الشمالي.', en: 'Molniya: e = 0.74, perigee 6,904 km and apogee 46,204 km, spending most of its time over the northern hemisphere.' },
  fact: {
    ar: 'المدار مش لازم يكون دايرة: البيضاوي بيتوصف بنصف المحور الكبير a والانحراف e. الحضيض = a(1−e) والأوج = a(1+e)، والأرض في إحدى البؤرتين. كل ما e يزيد، القمر بيقضي وقتًا أطول قرب الأوج (بطيء) ووقتًا أقل قرب الحضيض (سريع) — وده اللي بيخلي مدارات مولنيا وتندرا تعمل تغطية عالية الخطوط بثلاثة أقمار فقط.',
    en: 'An orbit need not be a circle: an ellipse is described by its semi-major axis a and eccentricity e. Perigee is a(1−e), apogee a(1+e), and the Earth sits at one focus. The higher e, the longer the satellite lingers near apogee and the faster it whips through perigee, which is how Molniya and Tundra orbits cover high latitudes with only three satellites.'
  },
  tryThis: { ar: '<b>جرّب:</b> ارفع e لـ 0.74 وشوف الأوج بيبعد والحضيض بيقرب.', en: '<b>Try this:</b> raise e to 0.74 and watch apogee stretch out as perigee drops.' },
  model: { ar: 'مدار كبلري مثالي بدون اضطرابات؛ الرسم بمقياس حقيقي بالنسبة لـ a وe.', en: 'An ideal Keplerian orbit with no perturbations; drawn to scale from a and e.' },
  source: { label: 'Orbital eccentricity — perigee a(1−e), apogee a(1+e)', url: 'https://en.wikipedia.org/wiki/Orbital_eccentricity' },
  ratio: 0.6,
  metrics: [
    { key: 'ap', label: { ar: 'الأوج', en: 'Apogee' }, unit: 'km' },
    { key: 'pe', label: { ar: 'الحضيض', en: 'Perigee' }, unit: 'km' },
    { key: 't', label: { ar: 'الدورة', en: 'Period' }, unit: 'h' }
  ],
  controls: [
    { type: 'slider', key: 'a', label: { ar: 'نصف المحور الكبير', en: 'Semi-major axis' }, min: 7000, max: 45000, step: 100, value: 26554, format: function (x) { return LAB.fmt(x) + ' km'; } },
    { type: 'slider', key: 'e', label: { ar: 'الانحراف e', en: 'Eccentricity e' }, min: 0, max: 0.8, step: 0.01, value: 0.74, format: function (x) { return x.toFixed(2); } }
  ],
  render: function (v, s, m, api) {
    var MU = 398600.4418, RE = 6371;
    var ap = s.a * (1 + s.e), pe = s.a * (1 - s.e);
    var T = 2 * Math.PI * Math.sqrt(Math.pow(s.a, 3) / MU);
    var cx = v.W / 2, cy = v.H / 2, R = Math.min(v.W, v.H) / 2 - 22;
    var scale = R / ap;
    v.scene(function (ctx) {
      var foc = s.a * s.e * scale;
      ctx.beginPath(); ctx.ellipse(cx - foc, cy, s.a * scale, s.a * Math.sqrt(1 - s.e * s.e) * scale, 0, 0, 6.283);
      ctx.strokeStyle = '#37d6c2'; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = '#0d2135'; ctx.beginPath(); ctx.arc(cx, cy, Math.max(RE * scale, 5), 0, 6.283); ctx.fill();
      ctx.strokeStyle = 'rgba(120,190,230,.6)'; ctx.stroke();
      var xp = cx - s.a * scale + foc, xa = cx + s.a * scale + foc;
      ctx.fillStyle = '#5bd97a'; ctx.beginPath(); ctx.arc(xp, cy, 4, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#ef6472'; ctx.beginPath(); ctx.arc(xa, cy, 4, 0, 6.283); ctx.fill();
      v.text(api.t('حضيض', 'perigee') + ' ' + LAB.fmt(Math.round(pe)), xp, cy + 18, { align: 'center', size: 10, color: '#5bd97a' });
      v.text(api.t('أوج', 'apogee') + ' ' + LAB.fmt(Math.round(ap)), xa, cy - 10, { align: 'center', size: 10, color: '#ef6472' });
      v.text('e = ' + s.e.toFixed(2), 14, 16, { size: 11, color: '#f7b23f' });
    });
    m.ap.set(LAB.fmt(Math.round(ap)), 'km');
    m.pe.set(LAB.fmt(Math.round(pe)), 'km');
    m.t.set((T / 3600).toFixed(2), 'h');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('rp = a(1−e)') + ' و' + LAB.fx('ra = a(1+e)') + '. الانحراف بيحوّل المدار لأداة تغطية: وقت طويل فوق منطقة، ومرور سريع في الحضيض.',
      '<b>Takeaway:</b> ' + LAB.fx('rp = a(1−e)') + ' and ' + LAB.fx('ra = a(1+e)') + '. Eccentricity turns an orbit into a coverage tool: long dwell over one region and a fast whip through perigee.'));
  }
});
