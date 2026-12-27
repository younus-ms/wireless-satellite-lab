// المحطة 61: زوايا النظر — الارتفاع والسمت والمسافة المائلة من محطة أرضية
// لقمر ثابت، بحساب كروي مباشر.
LAB.simple({
  num: 61, id: 'lookangles', category: 'gnss',
  title: { ar: 'زوايا النظر: فين أرفع الطبق؟', en: 'Look angles: where do I point the dish?' },
  subtitle: { ar: 'المحطة الأرضية', en: 'Ground station' },
  card: { ar: 'من القاهرة لقمر ثابت على نفس خط الطول: ارتفاع 55°، والمسافة المائلة 37,500 كم.', en: 'From Cairo to a satellite at the same longitude: 55° elevation, 37,500 km slant range.' },
  fact: {
    ar: 'عشان توجّه طبق، محتاج رقمين: الارتفاع (زاوية فوق الأفق) والسمت (اتجاه من الشمال). الحساب هندسة كروية: فرق خط الطول وخط عرض المحطة يحددان الزاوية. الارتفاع بيقل كل ما بعدت عن خط طول القمر، وعند حد معين بيبقى صفر — وده حد التغطية. القمر الثابت على خط طول بعيد جدًا بيبقى تحت الأفق، ومهما كبّرت الطبق مش هيوصلك.',
    en: 'Pointing a dish needs two numbers: elevation above the horizon and azimuth from north. The geometry is spherical: the longitude difference and the station’s latitude fix the angle. Elevation falls as you move away from the satellite’s longitude and reaches zero at the coverage edge, so a geostationary satellite far to the east or west simply sits below your horizon whatever dish you own.'
  },
  tryThis: { ar: '<b>جرّب:</b> حرّك خط عرض المحطة لـ 60° شمالًا وشوف الارتفاع بينزل.', en: '<b>Try this:</b> move the station to 60°N and watch elevation drop.' },
  model: { ar: 'أرض كروية، قمر ثابت على خط الاستواء، بدون انكسار جوي أو تضاريس.', en: 'A spherical Earth, a geostationary satellite on the equator, with no atmospheric refraction or terrain.' },
  source: { label: 'Satellite look angles — elevation and azimuth', url: 'https://en.wikipedia.org/wiki/Satellite_ground_station' },
  ratio: 0.62,
  metrics: [
    { key: 'el', label: { ar: 'زاوية الارتفاع', en: 'Elevation' }, unit: '°' },
    { key: 'az', label: { ar: 'السمت', en: 'Azimuth' }, unit: '°' },
    { key: 'd', label: { ar: 'المسافة المائلة', en: 'Slant range' }, unit: 'km' }
  ],
  controls: [
    { type: 'slider', key: 'lat', label: { ar: 'خط عرض المحطة', en: 'Station latitude' }, min: -60, max: 60, step: 0.5, value: 30, format: function (x) { return x.toFixed(1) + '°'; } },
    { type: 'slider', key: 'dl', label: { ar: 'فرق خط الطول عن القمر', en: 'Longitude offset' }, min: -80, max: 80, step: 1, value: 0, format: function (x) { return x + '°'; } }
  ],
  render: function (v, s, m, api) {
    var RE = 6371, RG = 42164;
    var phi = s.lat * Math.PI / 180, dl = s.dl * Math.PI / 180;
    var c = Math.cos(dl) * Math.cos(phi);
    var el = Math.atan2(c - RE / RG, Math.sqrt(Math.max(1 - c * c, 1e-9))) * 180 / Math.PI;
    var az = Math.atan2(Math.sin(dl), -Math.sin(phi) * Math.cos(dl)) * 180 / Math.PI;
    if (az < 0) az += 360;
    var d = Math.sqrt(RG * RG + RE * RE - 2 * RG * RE * c);
    // مخطط سماء قطبي: المركز = السمت (90°)، الحد = الأفق (0°)
    var cx = v.W / 2, cy = v.H / 2 + 4, R = Math.min(v.W, v.H) / 2 - 24;
    v.scene(function (ctx) {
      ctx.strokeStyle = 'rgba(120,160,200,.2)';
      [0, 30, 60].forEach(function (e) {
        var rr = R * (1 - e / 90);
        ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 6.283); ctx.stroke();
        v.text(e + '°', cx + 3, cy - rr + 11, { size: 8.5 });
      });
      ['N', 'E', 'S', 'W'].forEach(function (lbl, i) {
        var a = (i * 90 - 90) * Math.PI / 180;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.stroke();
        v.text(lbl, cx + Math.cos(a) * (R + 9), cy + Math.sin(a) * (R + 9) + 3, { align: 'center', size: 10 });
      });
      if (el > 0) {
        var rr2 = R * (1 - el / 90), a2 = (az - 90) * Math.PI / 180;
        var x = cx + Math.cos(a2) * rr2, y = cy + Math.sin(a2) * rr2;
        ctx.fillStyle = '#f7b23f'; ctx.beginPath(); ctx.arc(x, y, 6, 0, 6.283); ctx.fill();
        v.text(api.t('القمر', 'sat') + ' ' + el.toFixed(0) + '°', x, y - 12, { align: 'center', size: 10.5, color: '#f7b23f' });
      } else {
        v.text(api.t('تحت الأفق', 'below horizon'), cx, cy, { align: 'center', size: 13, color: '#ef6472' });
      }
      v.text(api.t('المركز = فوق الرأس، الحد = الأفق', 'centre = zenith, edge = horizon'), 12, 14, { size: 9.5 });
    });
    m.el.set(el.toFixed(1), '°');
    m.az.set(el > 0 ? az.toFixed(1) : '—', '°');
    m.d.set(LAB.fmt(Math.round(d)), 'km');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الارتفاع والسمت من هندسة كروية بسيطة. القمر الثابت بيبان في نفس المكان دايمًا، لكن ارتفاعه بيقل كل ما بعدت عن خط طوله — وده حد التغطية الحقيقي.',
      '<b>Takeaway:</b> Elevation and azimuth come from simple spherical geometry. A geostationary satellite stays put, but its elevation falls as you move away from its longitude, which is the real coverage limit.'));
  }
});
