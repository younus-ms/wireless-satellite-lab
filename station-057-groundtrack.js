// المحطة 57: الميل المداري ومسار الأرض — خط العرض الأقصى = الميل،
// ومسار القمر بيرسم موجة على الخريطة.
LAB.simple({
  num: 57, id: 'groundtrack', category: 'orbit',
  title: { ar: 'الميل المداري: شكل المسار على الأرض', en: 'Inclination: the shape of the ground track' },
  subtitle: { ar: 'المدارات', en: 'Orbits' },
  card: { ar: 'ميل 51.6° (محطة الفضاء): المسار بيوصل 51.6° شمالًا وجنوبًا، ومش بيعدي القطبين.', en: 'At 51.6° (the space station) the track reaches 51.6° north and south and never crosses the poles.' },
  fact: {
    ar: 'الميل هو الزاوية بين مستوى المدار ومستوى خط الاستواء. القمر بيلف حول الأرض، والأرض بتلف تحته، فالنتيجة مسار أرضي على شكل موجة: أقصى خط عرض بيوصله = الميل بالظبط. ميل 0 = مدار استوائي (GEO)، ميل 90 = مدار قطبي (يرى كل الأرض مع دورانها)، وميل 51.6 هو اختيار محطة الفضاء لأنه يوصل لأغلب اليابسة الروسية والأمريكية.',
    en: 'Inclination is the angle between the orbital plane and the equator. The satellite orbits while the Earth turns beneath it, so the ground track is a wave whose highest latitude equals the inclination. Zero inclination is equatorial (GEO), 90° is polar and sees the whole rotating Earth, and 51.6° is the space station’s choice because it reaches most Russian and American land.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي الميل 90° وشوف المسار بيعدي القطبين.', en: '<b>Try this:</b> set inclination to 90° and watch the track cross both poles.' },
  model: { ar: 'مدار دائري، أرض دوّارة، بدون اضطرابات؛ المسار مرسوم لدورة واحدة.', en: 'A circular orbit over a rotating Earth with no perturbations; the track is drawn for one orbit.' },
  source: { label: 'Ground track and orbital inclination', url: 'https://en.wikipedia.org/wiki/Ground_track' },
  ratio: 0.56,
  metrics: [
    { key: 'i', label: { ar: 'الميل', en: 'Inclination' }, unit: '°' },
    { key: 'lat', label: { ar: 'أقصى خط عرض', en: 'Max latitude' }, unit: '°' },
    { key: 't', label: { ar: 'الدورة', en: 'Period' }, unit: 'min' }
  ],
  controls: [
    { type: 'slider', key: 'inc', label: { ar: 'الميل المداري', en: 'Inclination' }, min: 0, max: 90, step: 0.5, value: 51.6, format: function (x) { return x.toFixed(1) + '°'; } },
    { type: 'slider', key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, min: 300, max: 2000, step: 10, value: 420, format: function (x) { return LAB.fmt(x) + ' km'; } }
  ],
  render: function (v, s, m, api) {
    var MU = 398600.4418, RE = 6371, WE = 360 / 86164;
    var r = RE + s.alt;
    var T = 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / MU);
    var bx = 30, by = 24, bw = v.W - 60, bh = v.H - 64;
    function X(lon) { return bx + (lon + 180) / 360 * bw; }
    function Y(lat) { return by + (90 - lat) / 180 * bh; }
    v.scene(function (ctx) {
      ctx.fillStyle = 'rgba(8,16,28,.7)'; ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = 'rgba(120,160,200,.16)';
      for (var lat = -60; lat <= 60; lat += 30) { ctx.beginPath(); ctx.moveTo(bx, Y(lat)); ctx.lineTo(bx + bw, Y(lat)); ctx.stroke(); }
      for (var lon = -120; lon <= 120; lon += 60) { ctx.beginPath(); ctx.moveTo(X(lon), by); ctx.lineTo(X(lon), by + bh); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(120,160,200,.4)'; ctx.beginPath(); ctx.moveTo(bx, Y(0)); ctx.lineTo(bx + bw, Y(0)); ctx.stroke();
      v.text('60°N', bx + 4, Y(60) - 3, { size: 8.5 }); v.text('0°', bx + 4, Y(0) - 3, { size: 8.5 }); v.text('60°S', bx + 4, Y(-60) - 3, { size: 8.5 });
      ctx.strokeStyle = '#37d6c2'; ctx.lineWidth = 2; ctx.beginPath();
      var inc = s.inc * Math.PI / 180;
      var N = 720, first = true;
      for (var k = 0; k <= N; k++) {
        var th = 2 * Math.PI * k / N;
        var lat = Math.asin(Math.sin(inc) * Math.sin(th)) * 180 / Math.PI;
        var lon = (th * 180 / Math.PI) - WE * (T * k / N) - 180;
        while (lon > 180) lon -= 360;
        while (lon < -180) lon += 360;
        var x = X(lon), y = Y(lat);
        if (first) { ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y);
      }
      ctx.stroke();
      v.text(api.t('مسار أرضي لدورة واحدة', 'ground track, one orbit'), bx + bw - 6, by + 12, { align: 'right', size: 9.5 });
    });
    m.i.set(s.inc.toFixed(1), '°');
    m.lat.set(s.inc.toFixed(1), '°');
    m.t.set((T / 60).toFixed(1), 'min');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> أقصى خط عرض = الميل. ميل 0 للاتصالات الثابتة، 90 للتصوير والاستطلاع، وميل متوسط بيغطي خطوط العرض المأهولة بكفاءة أعلى.',
      '<b>Takeaway:</b> Maximum latitude equals inclination: zero for fixed communications, 90° for imaging and reconnaissance, and a middle value for efficient coverage of populated latitudes.'));
  }
});
