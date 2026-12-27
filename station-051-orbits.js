// المحطة 51: فئات المدارات — ارتفاع ودورة وسرعة لكل فئة، والرسم بمقياس حقيقي
// بالنسبة لنصف قطر الأرض (6371 كم).
LAB.simple({
  num: 51, id: 'orbits', category: 'orbit',
  title: { ar: 'فئات المدارات: من 400 كم للثابت', en: 'Orbit classes: from 400 km to geostationary' },
  subtitle: { ar: 'المدارات', en: 'Orbits' },
  card: { ar: 'LEO 400 كم بيدور كل 92 دقيقة، وGEO على 35,786 كم بيدور مرة كل يوم.', en: 'LEO at 400 km orbits every 92 minutes; GEO at 35,786 km orbits once a day.' },
  fact: {
    ar: 'المدار بيتحدد بارتفاعه: كل ما تطلع لفوق، الجاذبية أضعف والسرعة المطلوبة أقل، والدورة أطول. LEO من 400 لـ 2000 كم بسرعة 7.7 كم/ث ودورة 90–127 دقيقة، MEO زي GPS على 20,200 كم بدورة 12 ساعة، GEO على 35,786 كم بدورة يوم فلكي كامل، وHEO زي مولنيا بمدار بيضاوي طويل بيمكث فوق منطقة معينة معظم الوقت.',
    en: 'Altitude defines the orbit: higher means weaker gravity, a lower required speed and a longer period. LEO runs 400–2000 km at 7.7 km/s with 90–127 minute periods, MEO like GPS sits at 20,200 km with 12 hours, GEO at 35,786 km with one sidereal day, and HEO like Molniya uses a long ellipse that lingers over one region.'
  },
  tryThis: { ar: '<b>جرّب:</b> بدّل بين LEO وGEO وقارن السرعة والدورة: السرعة أقل 2.5 مرة والدورة 15 ضعف.', en: '<b>Try this:</b> switch LEO to GEO: speed drops about 2.5 times and the period grows fifteenfold.' },
  model: { ar: 'مدارات دائرية (إلا HEO) حول أرض كروية نصف قطرها 6371 كم، بدون اضطرابات أو ميل مداري.', en: 'Circular orbits (except HEO) around a spherical Earth of 6371 km radius, with no perturbations or inclination.' },
  source: { label: 'Orbital regimes — LEO/MEO/GEO/HEO altitudes and periods', url: 'https://en.wikipedia.org/wiki/Orbit' },
  ratio: 0.62,
  metrics: [
    { key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, unit: 'km' },
    { key: 't', label: { ar: 'الدورة', en: 'Period' }, unit: 'min' },
    { key: 'v', label: { ar: 'السرعة', en: 'Velocity' }, unit: 'km/s' }
  ],
  controls: [
    { type: 'seg', key: 'o', label: { ar: 'الفئة', en: 'Class' }, value: 'leo', options: [{ value: 'leo', label: { ar: 'LEO', en: 'LEO' } }, { value: 'meo', label: { ar: 'MEO', en: 'MEO' } }, { value: 'geo', label: { ar: 'GEO', en: 'GEO' } }, { value: 'heo', label: { ar: 'HEO', en: 'HEO' } }] }
  ],
  render: function (v, s, m, api) {
    var MU = 3.986004418e14, RE = 6371;
    var O = {
      leo: { a: RE + 400, label: 'LEO 400 km', color: '#37d6c2' },
      meo: { a: RE + 20200, label: 'MEO 20,200 km', color: '#5bd97a' },
      geo: { a: RE + 35786, label: 'GEO 35,786 km', color: '#f7b23f' },
      heo: { a: RE + 26554, e: 0.74, label: 'HEO Molniya', color: '#9a8cf8' }
    };
    var cur = O[s.o];
    var a = cur.a * 1000;
    var T = 2 * Math.PI * Math.sqrt(Math.pow(a, 3) / MU);
    var vel = Math.sqrt(MU / a) / 1000;
    var cx = v.W / 2, cy = v.H / 2 + 4;
    var Rmax = 45000, scale = (Math.min(v.W, v.H) / 2 - 16) / Rmax;
    v.scene(function (ctx) {
      // الأرض
      var g = ctx.createRadialGradient(cx - 6, cy - 6, 4, cx, cy, RE * scale);
      g.addColorStop(0, '#1d4b6e'); g.addColorStop(1, '#0a1a2a');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, RE * scale, 0, 6.283); ctx.fill();
      ctx.strokeStyle = 'rgba(120,190,230,.55)'; ctx.lineWidth = 1; ctx.stroke();
      // المدارات
      Object.keys(O).forEach(function (k) {
        var o = O[k], on = k === s.o;
        ctx.beginPath();
        if (o.e) {
          var aa = o.a * scale, bb = o.a * (1 - o.e) * scale, foc = o.a * o.e * scale;
          ctx.ellipse(cx - foc, cy, aa, bb, 0, 0, 6.283);
        } else {
          ctx.arc(cx, cy, o.a * scale, 0, 6.283);
        }
        ctx.strokeStyle = on ? o.color : o.color + '44';
        ctx.lineWidth = on ? 2.4 : 1.1;
        ctx.stroke();
        if (on) {
          v.text(o.label, cx, cy - o.a * scale - 6, { align: 'center', size: 10.5, color: o.color });
        }
      });
      v.text(api.t('الأرض نصف قطرها 6,371 كم — الرسم بمقياس حقيقي', 'Earth radius 6,371 km — drawn to scale'), 12, 16, { size: 10 });
    });
    m.alt.set(LAB.fmt(cur.a - RE), 'km');
    m.t.set((T / 60).toFixed(1), 'min');
    m.v.set(vel.toFixed(2), 'km/s');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('T = 2π√(a³/μ)') + '. الارتفاع بيحدد كل حاجة: السرعة والدورة والتغطية والتأخير. GEO بيدور مع الأرض، وLEO بيلف حواليها 16 مرة في اليوم.',
      '<b>Takeaway:</b> ' + LAB.fx('T = 2π√(a³/μ)') + '. Altitude sets everything: speed, period, coverage and delay. GEO turns with the Earth; LEO laps it about sixteen times a day.'));
  }
});
