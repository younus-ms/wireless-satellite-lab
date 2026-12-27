// المحطة 56: المدار الثابت — الدورة = اليوم الفلكي (86,164 ثانية) تعطي
// نصف محور 42,164 كم وارتفاع 35,786 كم، وسرعة 3.07 كم/ث.
LAB.simple({
  num: 56, id: 'geo', category: 'orbit',
  title: { ar: 'المدار الثابت: رقم واحد بيحكم صناعة كاملة', en: 'Geostationary: one number that rules an industry' },
  subtitle: { ar: 'المدارات', en: 'Orbits' },
  card: { ar: '35,786 كم فوق خط الاستواء، دورة يوم فلكي، والقمر بيفضل فوق نفس النقطة.', en: '35,786 km above the equator, one sidereal day, and the satellite stays over one point.' },
  fact: {
    ar: 'عشان القمر يبان ثابت في السماء، لازم دورة تكون مساوية لليوم الفلكي (86,164 ثانية مش 86,400)، وده بيحدد الارتفاع بدقة: 35,786 كم فوق خط الاستواء. الميزة: طبق ثابت على السطح بدون تتبع. العيوب: تأخير 240 مللي ثانية ذهابًا وعودة، وفقد مسار عالي، وصعوبة تغطية خطوط العرض العالية. وعشان المدار واحد، المواقع فيه محدودة ومحكومة بالاتفاق الدولي.',
    en: 'For a satellite to appear fixed, its period must equal the sidereal day, 86,164 seconds rather than 86,400, and that pins the altitude at 35,786 km above the equator. The benefit is a fixed dish with no tracking. The costs are a 240 ms round trip, high path loss, poor coverage of high latitudes, and a single orbit whose slots are limited and internationally coordinated.'
  },
  tryThis: { ar: '<b>جرّب:</b> شوف الفرق: لو استخدمنا 24 ساعة بالظبط، القمر بيتحرك 0.9° في اليوم.', en: '<b>Try this:</b> with a plain 24-hour period the satellite drifts about 0.9° per day.' },
  model: { ar: 'مدار دائري استوائي مثالي؛ الانحراف والميل الحقيقيان بيخلّوا القمر بيرسم شكل 8 صغير في السماء.', en: 'An ideal circular equatorial orbit; real inclination and eccentricity make the satellite trace a small figure of eight.' },
  source: { label: 'Geostationary orbit — altitude 35,786 km, sidereal day', url: 'https://en.wikipedia.org/wiki/Geostationary_orbit' },
  ratio: 0.6,
  metrics: [
    { key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, unit: 'km' },
    { key: 'v', label: { ar: 'السرعة', en: 'Speed' }, unit: 'km/s' },
    { key: 'fp', label: { ar: 'نصف قطر التغطية', en: 'Footprint radius' }, unit: 'km' }
  ],
  controls: [
    { type: 'slider', key: 'day', label: { ar: 'طول اليوم المستخدم', en: 'Day length used' }, min: 86000, max: 86800, step: 10, value: 86164, format: function (x) { return LAB.fmt(x) + ' s'; } }
  ],
  render: function (v, s, m, api) {
    var MU = 398600.4418, RE = 6371;
    var a = Math.pow(MU * Math.pow(s.day / (2 * Math.PI), 2), 1 / 3);
    var alt = a - RE, vel = Math.sqrt(MU / a);
    // التغطية عند 10 درجات ارتفاع دنيا
    var el = 10 * Math.PI / 180;
    var psi = Math.acos(RE / a * Math.cos(el)) - el;
    var fp = RE * psi;
    var cx = v.W / 2, cy = v.H / 2 + 6, R = Math.min(v.W, v.H) / 2 - 24;
    var scale = R / a;
    v.scene(function (ctx) {
      ctx.fillStyle = '#0d2135'; ctx.beginPath(); ctx.arc(cx, cy, RE * scale, 0, 6.283); ctx.fill();
      ctx.strokeStyle = 'rgba(120,190,230,.6)'; ctx.stroke();
      // مخروط التغطية
      var half = psi;
      ctx.fillStyle = 'rgba(247,178,63,.14)';
      ctx.beginPath(); ctx.arc(cx, cy, RE * scale, -Math.PI / 2 - half, -Math.PI / 2 + half); ctx.lineTo(cx, cy); ctx.closePath(); ctx.fill();
      // المدار
      ctx.strokeStyle = '#37d6c2'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(cx, cy, a * scale, 0, 6.283); ctx.stroke(); ctx.setLineDash([]);
      // القمر
      var sx = cx, sy = cy - a * scale;
      ctx.fillStyle = '#f7b23f'; ctx.fillRect(sx - 5, sy - 4, 10, 8);
      v.text(api.t('قمر ثابت', 'GEO sat'), sx, sy - 10, { align: 'center', size: 10, color: '#f7b23f' });
      v.text(LAB.fmt(Math.round(alt)) + ' km', cx + 10, cy - a * scale + 14, { size: 10, color: 'rgba(200,220,240,.9)' });
      v.text(api.t('الأرض', 'Earth'), cx, cy + 4, { align: 'center', size: 10, color: 'rgba(160,200,230,.8)' });
      v.text(api.t('التغطية عند 10° ارتفاع', 'coverage at 10° elevation') + ' ±' + LAB.fmt(Math.round(fp)) + ' km', 12, 16, { size: 10.5, color: '#f7b23f' });
      v.text(api.t('تأخير الذهاب والعودة', 'round-trip delay') + ' ' + Math.round(2 * (alt * 1000 / 299792458) * 1000) + ' ms', 12, v.H - 8, { size: 10.5 });
    });
    m.alt.set(LAB.fmt(Math.round(alt)), 'km');
    m.v.set(vel.toFixed(2), 'km/s');
    m.fp.set(LAB.fmt(Math.round(fp)), 'km');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('a = (μ(Tsidereal/2π)²)^⅓') + ' = 42,164 كم. الثبات في السماء بيتدفع تأخيرًا وفقدًا، وعدد المواقع في المدار محدود — وده اللي بيخلي تنسيق الاتحاد الدولي ضروري.',
      '<b>Takeaway:</b> ' + LAB.fx('a = (μ(Tsidereal/2π)²)^⅓') + ' = 42,164 km. Fixity in the sky is paid for in delay and loss, and slots in that one orbit are finite, which is why ITU coordination exists.'));
  }
});
