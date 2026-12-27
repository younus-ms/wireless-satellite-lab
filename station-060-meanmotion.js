// المحطة 60: الدورة والمعدل المتوسط — n = 360/T بالدرجات في الدقيقة،
// وعدد اللفات في اليوم. الرقم اللي بيحدد إعادة الزيارة.
LAB.simple({
  num: 60, id: 'meanmotion', category: 'orbit',
  title: { ar: 'عدد اللفات في اليوم: إعادة الزيارة', en: 'Revolutions per day: revisit' },
  subtitle: { ar: 'المدارات', en: 'Orbits' },
  card: { ar: 'LEO 550 كم بيلف 15.5 مرة في اليوم، فكل نقطة بتتشاهد كل 92 دقيقة تقريبًا.', en: 'LEO at 550 km makes 15.5 revolutions a day, so any point is seen about every 92 minutes.' },
  fact: {
    ar: 'المعدل المتوسط n هو عدد الدرجات المقطوعة في الدقيقة: 360 ÷ الدورة. في LEO بيكون حوالي 4 درجات في الدقيقة، أي لفة كاملة كل 92 دقيقة و15 لفة في اليوم. الرقم ده هو اللي بيحدد «إعادة الزيارة»: كل ما اللفات تزيد، المرور على نفس المنطقة يتكرر أكتر — وده أساس اختيار ارتفاع أقمار التصوير والاستطلاع.',
    en: 'Mean motion n is the degrees covered per minute, 360 divided by the period. In LEO it is about four degrees per minute, one revolution every 92 minutes and fifteen per day. That number sets revisit: more revolutions mean the same region is seen more often, which drives the altitude choice for imaging and reconnaissance constellations.'
  },
  tryThis: { ar: '<b>جرّب:</b> اطلع من 400 لـ 1200 كم وشوف عدد اللفات بينزل من 15.5 لـ 13.8.', en: '<b>Try this:</b> climb from 400 to 1200 km and watch revolutions fall from 15.5 to 13.8.' },
  model: { ar: 'مدار دائري بدون تقدم مداري (J2)؛ العدد اليومي محسوب على اليوم الشمسي.', en: 'A circular orbit with no nodal precession (J2); the daily count uses the solar day.' },
  source: { label: 'Mean motion and revisit — n = 360/T', url: 'https://en.wikipedia.org/wiki/Mean_motion' },
  ratio: 0.54,
  metrics: [
    { key: 'n', label: { ar: 'المعدل المتوسط', en: 'Mean motion' }, unit: '°/min' },
    { key: 'rev', label: { ar: 'لفات في اليوم', en: 'Revolutions/day' } },
    { key: 't', label: { ar: 'الدورة', en: 'Period' }, unit: 'min' }
  ],
  controls: [
    { type: 'slider', key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, min: 300, max: 2000, step: 10, value: 550, format: function (x) { return LAB.fmt(x) + ' km'; } }
  ],
  render: function (v, s, m, api) {
    var MU = 398600.4418, RE = 6371;
    var r = RE + s.alt;
    var T = 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / MU);
    var n = 360 / (T / 60), rev = 86400 / T;
    var pts = [], pts2 = [];
    for (var a = 300; a <= 2000; a += 10) {
      var rr = RE + a, tt = 2 * Math.PI * Math.sqrt(Math.pow(rr, 3) / MU);
      pts.push([a, 86400 / tt]); pts2.push([a, 360 / (tt / 60)]);
    }
    v.plot({
      x: { min: 300, max: 2000, label: { ar: 'الارتفاع (كم)', en: 'altitude (km)' } },
      y: { min: 0, max: 18, label: { ar: 'لفات في اليوم', en: 'revolutions per day' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.alt, y: rev, label: { ar: rev.toFixed(1) + api.t(' لفة', ' rev'), en: rev.toFixed(1) + ' rev' } }]
    });
    m.n.set(n.toFixed(2), '°/min');
    m.rev.set(rev.toFixed(1), '');
    m.t.set((T / 60).toFixed(1), 'min');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('n = 360/T') + '. عدد اللفات هو إعادة الزيارة: LEO بيلف 15 مرة في اليوم، فالتغطية متكررة، لكن كل مرور قصير — عكس GEO اللي شايف دايمًا.',
      '<b>Takeaway:</b> ' + LAB.fx('n = 360/T') + '. Revolutions per day is revisit: LEO laps fifteen times a day with short passes, unlike GEO which always sees the same face.'));
  }
});
