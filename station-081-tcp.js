// المحطة 81: أثر التأخير على TCP — معدل النافذة ÷ زمن الرحلة،
// وده اللي بيفسّر ليه GEO بطيء حتى مع نطاق واسع.
LAB.simple({
  num: 81, id: 'tcp', category: 'satlink',
  title: { ar: 'TCP والتأخير: النافذة بتحدد السرعة', en: 'TCP and delay: the window caps the speed' },
  subtitle: { ar: 'الوصلة الفضائية', en: 'Satellite link' },
  card: { ar: 'نافذة 64 كيلوبايت مع 600 مللي ثانية: 0.87 ميجابت فقط لكل اتصال.', en: 'A 64 kB window over 600 ms gives only 0.87 Mbit/s per connection.' },
  fact: {
    ar: 'TCP مش بيبعت أكتر من حجم النافذة قبل ما يستلم تأكيد، فالمعدل الأقصى = النافذة ÷ زمن الرحلة. مع تأخير GEO (240 مللي ثانية للمسار + معالجة) ونافذة 64 كيلوبايت، المعدل بيقف عند أقل من 1 ميجابت مهما كان النطاق. الحل: توسيع النافذة (window scaling) أو تسريع TCP أو تقسيم الاتصال عبر وكيل (PEP).',
    en: 'TCP sends no more than its window before an acknowledgement, so the maximum rate is window divided by round-trip time. With GEO delay and a 64 kB window the rate caps below 1 Mbit/s whatever the bandwidth. The fixes are window scaling, TCP acceleration or a performance-enhancing proxy.'
  },
  tryThis: { ar: '<b>جرّب:</b> كبّر النافذة لـ 1 ميجابايت وشوف المعدل بيقفز 16 ضعف.', en: '<b>Try this:</b> grow the window to 1 MB and the rate jumps sixteenfold.' },
  model: { ar: 'حد النافذة فقط بدون فقد حزم أو ازدحام؛ زمن الرحلة شامل المعالجة.', en: 'Window limit only, with no packet loss or congestion; round-trip time includes processing.' },
  source: { label: 'TCP throughput limited by window over RTT', url: 'https://en.wikipedia.org/wiki/Bandwidth-delay_product' },
  ratio: 0.5,
  metrics: [
    { key: 'r', label: { ar: 'أقصى معدل', en: 'Max rate' }, unit: 'Mbit/s' },
    { key: 'bw', label: { ar: 'ناتج النطاق×التأخير', en: 'Bandwidth-delay' }, unit: 'kB' },
    { key: 'rt', label: { ar: 'زمن الرحلة', en: 'RTT' }, unit: 'ms' }
  ],
  controls: [
    { type: 'slider', key: 'win', label: { ar: 'حجم النافذة', en: 'Window size' }, min: 16, max: 4096, step: 16, value: 64, format: function (x) { return LAB.fmt(x) + ' kB'; } },
    { type: 'slider', key: 'rtt', label: { ar: 'زمن الرحلة', en: 'Round-trip time' }, min: 10, max: 700, step: 10, value: 600, format: function (x) { return x + ' ms'; } }
  ],
  render: function (v, s, m, api) {
    var rate = s.win * 8 / (s.rtt / 1000) / 1000;   // kbit/s
    var pts = [];
    for (var w = 16; w <= 4096; w += 16) pts.push([w, w * 8 / (s.rtt / 1000) / 1000]);
    v.plot({
      x: { min: 0, max: 4096, label: { ar: 'حجم النافذة (كيلوبايت)', en: 'window (kB)' } },
      y: { min: 0, max: 60, label: { ar: 'أقصى معدل (ميجابت/ث)', en: 'max rate (Mbit/s)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.6, fill: 'rgba(55,214,194,.14)' }],
      markers: [{ x: s.win, y: rate, label: { ar: rate.toFixed(2) + ' Mbit/s', en: rate.toFixed(2) + ' Mbit/s' } }]
    });
    m.r.set(rate.toFixed(2), 'Mbit/s');
    m.bw.set((s.win).toFixed(0), 'kB');
    m.rt.set(String(s.rtt), 'ms');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('R = window / RTT') + '. التأخير العالي بيحوّل النافذة لعائق حقيقي، وده اللي بيفسّر إن قمر GEO بنطاق واسع بيدي سرعة ضعيفة لكل اتصال.',
      '<b>Takeaway:</b> ' + LAB.fx('R = window / RTT') + '. High delay turns the window into the real bottleneck, which is why a wide GEO link gives poor speed per connection.'));
  }
});
