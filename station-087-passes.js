// المحطة 87: جدولة المرورات — عدد المرورات اليومية وزمن الاتصال الكلي لمحطة واحدة.
LAB.simple({
  num: 87, id: 'passes', category: 'gnss',
  title: { ar: 'كم دقيقة اتصال في اليوم؟', en: 'How many minutes of contact per day?' },
  subtitle: { ar: 'المحطة الأرضية', en: 'Ground station' },
  card: { ar: 'قمر واحد على 550 كم: 5 مرورات في اليوم، 30 دقيقة اتصال إجمالًا.', en: 'One satellite at 550 km: five passes a day, about thirty minutes of contact.' },
  fact: {
    ar: 'المحطة الأرضية بتشوف القمر المنخفض عدة مرات في اليوم، وكل مرة دقائق. زمن الاتصال اليومي = عدد المرورات × مدة المرور، وهو اللي بيحدد كمية البيانات اللي تقدر تنزّلها — عشان كده التصوير بيعتمد على محطات كتير أو روابط بين الأقمار.',
    en: 'A ground station sees a low satellite a few times a day for minutes each. Daily contact time is passes times duration, and it sets how much data can be downlinked, which is why imaging relies on many stations or inter-satellite links.'
  },
  tryThis: { ar: '<b>جرّب:</b> نزّل الارتفاع لـ 400 كم وشوف عدد المرورات بيزيد.', en: '<b>Try this:</b> drop to 400 km and watch the number of passes rise.' },
  model: { ar: 'تقدير هندسي بعدد مرورات = عدد لفّات × احتمال الرؤية؛ بدون قيود جدولة.', en: 'A geometric estimate from revolutions and visibility; no scheduling constraints.' },
  source: { label: 'Ground station contact time and passes per day', url: 'https://en.wikipedia.org/wiki/Ground_station' },
  ratio: 0.5,
  metrics: [
    { key: 'p', label: { ar: 'مرورات في اليوم', en: 'Passes/day' } },
    { key: 'c', label: { ar: 'دقائق الاتصال', en: 'Contact minutes' }, unit: 'min' },
    { key: 'd', label: { ar: 'مدة المرور', en: 'Pass length' }, unit: 'min' }
  ],
  controls: [
    { type: 'slider', key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, min: 300, max: 2000, step: 10, value: 550, format: function (x) { return LAB.fmt(x) + ' km'; } }
  ],
  render: function (v, s, m, api) {
    var MU = 398600.4418, RE = 6371, r = RE + s.alt;
    var T = 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / MU) / 60;
    var e = 10 * Math.PI / 180;
    var psi = Math.acos(RE / r * Math.cos(e)) - e;
    var dur = T * psi / Math.PI;
    var revs = 1440 / T;
    var passes = Math.max(1, Math.floor(revs * 0.33));
    var contact = passes * dur;
    var pts = [];
    for (var a = 300; a <= 2000; a += 20) {
      var rr = RE + a, tt = 2 * Math.PI * Math.sqrt(Math.pow(rr, 3) / MU) / 60;
      var ps = Math.acos(RE / rr * Math.cos(e)) - e;
      pts.push([a, Math.max(1, Math.floor(1440 / tt * 0.33)) * tt * ps / Math.PI]);
    }
    v.plot({
      x: { min: 300, max: 2000, label: { ar: 'الارتفاع (كم)', en: 'altitude (km)' } },
      y: { min: 0, max: 90, label: { ar: 'دقائق الاتصال في اليوم', en: 'contact minutes per day' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.alt, y: contact, label: { ar: contact.toFixed(0) + ' min', en: contact.toFixed(0) + ' min' } }]
    });
    m.p.set(String(passes), '');
    m.c.set(contact.toFixed(0), 'min');
    m.d.set(dur.toFixed(1), 'min');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> زمن الاتصال = مرورات × مدة. محطة واحدة مش كفاية لقمر منخفض، وده اللي بيدفع لأنظمة المحطات المتعددة أو الروابط البينية.',
      '<b>Takeaway:</b> Contact time is passes times duration. One station is not enough for a low satellite, which drives multi-station networks and inter-satellite links.'));
  }
});
