// المحطة 64: بصمة التغطية — نصف القطر والمساحة المرئية من ارتفاع وزاوية
// ارتفاع دنيا: ψ = acos(R_E/r · cos el) − el.
LAB.simple({
  num: 64, id: 'footprint', category: 'gnss',
  title: { ar: 'بصمة التغطية: قد إيه من الأرض شايف القمر', en: 'Footprint: how much of the Earth one satellite sees' },
  subtitle: { ar: 'المحطة الأرضية', en: 'Ground station' },
  card: { ar: 'LEO على 550 كم: بصمة نصف قطرها 1,300 كم. GEO: 8,000 كم — سدس سطح الأرض.', en: 'LEO at 550 km sees a 1,300 km radius; GEO sees 8,000 km, about a sixth of the Earth.' },
  fact: {
    ar: 'بصمة التغطية هي المساحة اللي القمر فوقها بزاوية ارتفاع كافية. بتتحسب من الزاوية المركزية ψ = acos(RE/r · cos el) − el، ونصف القطر على سطح الأرض = RE × ψ. القمر المنخفض شايف مساحة صغيرة (وعشان كده محتاج أسطول)، والقمر الثابت شايف حوالي سدس الأرض. وده اللي بيحدد هندسة أي نظام أقمار: عدد الأقمار × البصمة = التغطية.',
    en: 'The footprint is the area from which the satellite is above a usable elevation. It follows from the central angle ψ = acos(RE/r · cos el) − el, with surface radius RE × ψ. A low satellite sees a small patch, which is why it needs a constellation, while a geostationary one sees about a sixth of the Earth. This is what shapes any satellite system: satellites times footprint equals coverage.'
  },
  tryThis: { ar: '<b>جرّب:</b> نزّل الارتفاع لـ 550 كم وشوف البصمة بتصغر لـ 1,300 كم.', en: '<b>Try this:</b> drop to 550 km and the footprint shrinks to 1,300 km.' },
  model: { ar: 'أرض كروية بدون تضاريس؛ البصمة دائرية حول النقطة تحت القمر.', en: 'A spherical Earth with no terrain; the footprint is a circle around the sub-satellite point.' },
  source: { label: 'Satellite footprint — central angle to minimum elevation', url: 'https://en.wikipedia.org/wiki/Satellite_footprint' },
  ratio: 0.6,
  metrics: [
    { key: 'r', label: { ar: 'نصف قطر البصمة', en: 'Footprint radius' }, unit: 'km' },
    { key: 'a', label: { ar: 'مساحة البصمة', en: 'Footprint area' }, unit: 'Mkm²' },
    { key: 'p', label: { ar: 'نسبة سطح الأرض', en: 'Share of Earth' }, unit: '%' }
  ],
  controls: [
    { type: 'slider', key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, min: 400, max: 35786, step: 50, value: 550, format: function (x) { return LAB.fmt(x) + ' km'; } },
    { type: 'slider', key: 'el', label: { ar: 'أقل ارتفاع', en: 'Minimum elevation' }, min: 0, max: 40, step: 1, value: 10, format: function (x) { return x + '°'; } }
  ],
  render: function (v, s, m, api) {
    var RE = 6371, r = RE + s.alt;
    var e = s.el * Math.PI / 180;
    var psi = Math.acos(RE / r * Math.cos(e)) - e;
    var rad = RE * psi, area = 2 * Math.PI * RE * RE * (1 - Math.cos(psi));
    var cx = v.W / 2, cy = v.H / 2, R = Math.min(v.W, v.H) / 2 - 20;
    v.scene(function (ctx) {
      ctx.fillStyle = '#0d2135'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fill();
      ctx.strokeStyle = 'rgba(120,190,230,.5)'; ctx.stroke();
      // البصمة: قوس على السطح حول القطب الشمالي
      ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2 - psi, -Math.PI / 2 + psi);
      ctx.strokeStyle = '#f7b23f'; ctx.lineWidth = 4; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(psi) * R, cy - Math.cos(psi) * R);
      ctx.strokeStyle = 'rgba(247,178,63,.5)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - Math.sin(psi) * R, cy - Math.cos(psi) * R); ctx.stroke();
      ctx.fillStyle = 'rgba(247,178,63,.12)';
      ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2 - psi, -Math.PI / 2 + psi); ctx.lineTo(cx, cy); ctx.closePath(); ctx.fill();
      v.text(api.t('البصمة', 'footprint'), cx, cy - R + 16, { align: 'center', size: 11, color: '#f7b23f' });
      v.text(LAB.fmt(Math.round(rad)) + ' km', cx, cy - R + 34, { align: 'center', size: 11, color: '#f7b23f' });
      v.text(api.t('الأرض', 'Earth'), cx, cy + 6, { align: 'center', size: 10, color: 'rgba(160,200,230,.85)' });
      v.text(api.t('الارتفاع', 'altitude') + ' ' + LAB.fmt(s.alt) + ' km · ' + api.t('أقل ارتفاع', 'min elevation') + ' ' + s.el + '°', 12, 14, { size: 10 });
    });
    m.r.set(LAB.fmt(Math.round(rad)), 'km');
    m.a.set((area / 1e6).toFixed(1), 'Mkm²');
    m.p.set((area / (4 * Math.PI * RE * RE) * 100).toFixed(1), '%');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('ψ = acos(RE/r · cos el) − el') + '. البصمة بتكبر مع الارتفاع: LEO محتاج أسطول، وGEO بيغطي سدس الأرض بقمر واحد.',
      '<b>Takeaway:</b> ' + LAB.fx('ψ = acos(RE/r · cos el) − el') + '. Footprint grows with altitude: LEO needs a constellation, GEO covers a sixth of the Earth with one satellite.'));
  }
});
