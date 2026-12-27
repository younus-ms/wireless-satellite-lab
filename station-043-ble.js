// المحطة 43: بلوتوث منخفض الطاقة BLE — فاصل الاتصال والحمولة بيحددوا المعدل
// والزمن الكامن: throughput = الحمولة×8 ÷ فاصل الاتصال.
LAB.simple({
  num: 43, id: 'ble', category: 'cellular',
  title: { ar: 'BLE: المعدل والزمن الكامن على ميزان واحد', en: 'BLE: throughput and latency on one scale' },
  subtitle: { ar: 'الشبكات الشخصية', en: 'Personal area' },
  card: { ar: 'حمولة 244 بايت كل 7.5 مللي ثانية = 260 كيلوبت، لكن البطارية بتخلص أسرع.', en: 'A 244-byte payload every 7.5 ms is 260 kbit/s, at the cost of battery life.' },
  fact: {
    ar: 'BLE مش بيبعت باستمرار: الجهاز بيصحى كل «فاصل اتصال» ويتبادل حزمة أو أكتر ثم ينام. الفاصل الطويل بيوفّر البطارية لكنه بيزوّد الزمن الكامن ويقلّل المعدل؛ والفاصل القصير بيعكس. الحمولة القصوى في BLE 5 هي 251 بايت، والـ PHY 2M بيقلّل زمن الإرسال للنص. الاختيار بينهم هو قرار تصميم بين السرعة والاستهلاك.',
    en: 'BLE does not transmit continuously: the device wakes at each connection interval, exchanges one or more packets, then sleeps. A long interval saves battery but raises latency and cuts throughput; a short one does the opposite. BLE 5 allows a 251-byte payload, and the 2M PHY halves the airtime. Choosing between them is a design decision between speed and consumption.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي الفاصل 500 مللي ثانية وشوف المعدل بينزل والزمن الكامن بيطلع.', en: '<b>Try this:</b> set a 500 ms interval and watch throughput fall as latency rises.' },
  model: { ar: 'حزمة واحدة لكل حدث اتصال بدون إعادة إرسال أو تعدد حزم؛ زمن الإرسال تقديري بافتراض 10 بايت زيادة.', en: 'One packet per connection event with no retransmission or packet chaining; airtime assumes 10 bytes of overhead.' },
  source: { label: 'Bluetooth Low Energy — connection interval and throughput', url: 'https://en.wikipedia.org/wiki/Bluetooth_Low_Energy' },
  ratio: 0.5,
  metrics: [
    { key: 'tp', label: { ar: 'المعدل', en: 'Throughput' }, unit: 'kbit/s' },
    { key: 'lat', label: { ar: 'الزمن الكامن', en: 'Latency' }, unit: 'ms' },
    { key: 'air', label: { ar: 'زمن الإرسال', en: 'Airtime' }, unit: 'µs' }
  ],
  controls: [
    { type: 'slider', key: 'ci', label: { ar: 'فاصل الاتصال', en: 'Connection interval' }, min: 7.5, max: 500, step: 2.5, value: 30, format: function (x) { return x.toFixed(1) + ' ms'; } },
    { type: 'slider', key: 'pl', label: { ar: 'الحمولة', en: 'Payload' }, min: 1, max: 251, step: 1, value: 244, format: function (x) { return x + ' B'; } },
    { type: 'seg', key: 'phy', label: { ar: 'معدل PHY', en: 'PHY' }, value: 2, options: [{ value: 1, label: { ar: '1 Mbps', en: '1 Mbps' } }, { value: 2, label: { ar: '2 Mbps', en: '2 Mbps' } }] }
  ],
  render: function (v, s, m, api) {
    var tp = s.pl * 8 / (s.ci / 1000) / 1000;      // kbit/s
    var air = (s.pl + 10) * 8 / (s.phy * 1e6) * 1e6; // µs
    var bx = 30, bw = v.W - 60, by = v.H * 0.34, bh = 56;
    var n = Math.min(20, Math.floor(400 / s.ci));
    var per = bw / n;
    v.scene(function (ctx) {
      v.text(api.t('أحداث الاتصال: الجهاز بيصحى، يبعت، وينام', 'connection events: wake, send, sleep'), bx, by - 12, { size: 10.5 });
      for (var i = 0; i < n; i++) {
        var x = bx + i * per;
        ctx.fillStyle = 'rgba(18,28,44,.9)'; ctx.fillRect(x, by, per - 2, bh);
        var w = Math.max(2, per * Math.min(0.5, air / (s.ci * 1000)));
        ctx.fillStyle = '#37d6c2'; ctx.fillRect(x, by, w, bh);
        ctx.strokeStyle = 'rgba(120,160,200,.3)'; ctx.strokeRect(x, by, per - 2, bh);
      }
      v.text(api.t('الزمن', 'time') + ' →', bx + bw, by + bh + 16, { align: 'right', size: 9.5 });
      v.text(api.t('كل عمود = حدث اتصال؛ العرض الملوّن = زمن الإرسال الفعلي', 'each column is an event; the coloured part is actual airtime'), bx, by + bh + 34, { size: 9.5 });
      v.text('×' + n + api.t(' حدث معروض', ' events shown'), bx, by + bh + 50, { size: 9.5 });
    });
    m.tp.set(tp.toFixed(1), 'kbit/s');
    m.lat.set(s.ci.toFixed(1), 'ms');
    m.air.set(air.toFixed(0), 'µs');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('R = payload×8 / interval') + '. BLE بيشتري البطارية بالزمن الكامن: فاصل قصير = سرعة واستجابة، فاصل طويل = عمر بطارية.',
      '<b>Takeaway:</b> ' + LAB.fx('R = payload×8 / interval') + '. BLE buys battery with latency: a short interval gives speed and responsiveness, a long one gives battery life.'));
  }
});
