// المحطة 80: تأخير المسار — 240 مللي ثانية ذهابًا وعودة في GEO،
// و3.7 فقط في LEO، والفرق بيفرق في كل تطبيق تفاعلي.
LAB.simple({
  num: 80, id: 'delay', category: 'satlink',
  title: { ar: 'التأخير: 240 مللي ثانية من الفضاء', en: 'Delay: 240 ms from space' },
  subtitle: { ar: 'الوصلة الفضائية', en: 'Satellite link' },
  card: { ar: 'GEO: 239 مللي ثانية ذهابًا وعودة قبل أي معالجة. LEO 550 كم: 3.7 مللي ثانية.', en: 'GEO: 239 ms round trip before any processing. LEO at 550 km: 3.7 ms.' },
  fact: {
    ar: 'الضوء بياخد 119.7 مللي ثانية للمسافة الواحدة في GEO، أي 239 ذهابًا وعودة، وقبل أي معالجة في الشبكة. الرقم ده بيحدد إحساس المستخدم: مكالمة صوتية بتبان متأخرة، ولعب أونلاين مستحيل. LEO على 550 كم بياخد 1.8 مللي ثانية للمسافة، فالفرق 100 مرة — وهو السبب الحقيقي وراء أقمار الإنترنت القريبة.',
    en: 'Light takes 119.7 ms one way to GEO, 239 ms round trip before any network processing. That number sets user experience: voice calls feel delayed and online gaming is impossible. LEO at 550 km takes 1.8 ms one way, a hundredfold difference, and that is the real reason internet constellations fly low.'
  },
  tryThis: { ar: '<b>جرّب:</b> نزّل الارتفاع لـ 550 كم وشوف التأخير بينزل من 239 لـ 4 مللي ثانية.', en: '<b>Try this:</b> drop to 550 km and watch round-trip delay fall from 239 to 4 ms.' },
  model: { ar: 'زمن انتشار فقط في الفراغ؛ بدون معالجة أو طوابير أو بروتوكول.', en: 'Propagation time in vacuum only, with no processing, queueing or protocol.' },
  source: { label: 'Speed of light propagation delay to GEO and LEO', url: 'https://en.wikipedia.org/wiki/Geostationary_orbit' },
  ratio: 0.52,
  metrics: [
    { key: 'rt', label: { ar: 'ذهاب وعودة', en: 'Round trip' }, unit: 'ms' },
    { key: 'ow', label: { ar: 'اتجاه واحد', en: 'One way' }, unit: 'ms' },
    { key: 'km', label: { ar: 'المسافة', en: 'Distance' }, unit: 'km' }
  ],
  controls: [
    { type: 'slider', key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, min: 400, max: 35786, step: 50, value: 35786, format: function (x) { return LAB.fmt(x) + ' km'; } }
  ],
  render: function (v, s, m, api) {
    var d = s.alt;
    var ow = d / 299792.458 * 1000, rt = 2 * ow;
    var pts = [];
    for (var a = 400; a <= 35786; a += 100) pts.push([a, 2 * a / 299792.458 * 1000]);
    v.plot({
      x: { min: 0, max: 35786, label: { ar: 'الارتفاع (كم)', en: 'altitude (km)' } },
      y: { min: 0, max: 260, label: { ar: 'ذهاب وعودة (مللي ثانية)', en: 'round trip (ms)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.alt, y: rt, label: { ar: rt.toFixed(1) + ' ms', en: rt.toFixed(1) + ' ms' } }],
      vlines: [{ x: 550, label: { ar: 'LEO', en: 'LEO' }, color: 'rgba(91,217,122,.7)' }, { x: 35786, label: { ar: 'GEO', en: 'GEO' }, color: 'rgba(247,178,63,.8)' }]
    });
    m.rt.set(rt.toFixed(1), 'ms');
    m.ow.set(ow.toFixed(1), 'ms');
    m.km.set(LAB.fmt(Math.round(d)), 'km');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('t = 2d/c') + '. التأخير حقيقة فيزيائية مش مشكلة برمجة: GEO 239 مللي ثانية، LEO 4. الفرق ده هو اللي بيحدد نوع الخدمة اللي القمر يقدر يقدمها.',
      '<b>Takeaway:</b> ' + LAB.fx('t = 2d/c') + '. Delay is physics, not software: 239 ms for GEO, 4 ms for LEO, and that difference decides which services a satellite can carry.'));
  }
});
