// المحطة 39: أجيال الشبكات الخلوية — معدل الذروة والزمن الكامن والكفاءة الطيفية
// لكل جيل من 1G لـ 5G، على محور لوغاريتمي لأن الفروق بمئات المرات.
LAB.simple({
  num: 39, id: 'gens', category: 'cellular',
  title: { ar: 'خمسة أجيال: من 2.4 كيلوبت لـ 20 جيجابت', en: 'Five generations: 2.4 kbit/s to 20 Gbit/s' },
  subtitle: { ar: 'الخلوي', en: 'Cellular' },
  card: { ar: 'كل جيل كسب حوالي 10 أضعاف في السرعة وقلّل الزمن الكامن للنصف.', en: 'Each generation bought roughly ten times the speed and halved the latency.' },
  fact: {
    ar: 'كل جيل حل مشكلة الجيل اللي قبله: 1G كان صوتًا تماثليًا، 2G رقمي مع رسائل، 3G بيانات معقولة، 4G كل شيء عبر IP، و5G نطاق واسع وزمن كامن منخفض جدًا. المكسب مش من القدرة بس: من التضمين الأعلى، والترميز الأقوى، والهوائيات المتعددة (MIMO)، والنطاقات الأعرض. الزمن الكامن نزل من 300 مللي ثانية في 2G لـ 5 في 5G، وده اللي فتح تطبيقات زي القيادة الذاتية والتحكم الصناعي.',
    en: 'Each generation solved the previous one’s limit: 1G was analogue voice, 2G digital with messaging, 3G usable data, 4G everything over IP, and 5G wide spectrum with very low latency. The gain came not from power but from higher modulation, stronger coding, multiple antennas and wider bands. Latency fell from about 300 ms in 2G to 5 ms in 5G, which is what opened autonomous driving and industrial control.'
  },
  tryThis: { ar: '<b>جرّب:</b> بدّل بين 3G و5G وقارن الذروة والزمن الكامن.', en: '<b>Try this:</b> switch between 3G and 5G and compare peak rate with latency.' },
  model: { ar: 'أرقام الذروة النظرية المعلنة لكل جيل، مش معدلات مستخدم حقيقية؛ الكفاءة الطيفية تقديرية لكل هرتز.', en: 'Published theoretical peak figures per generation, not user-experienced rates; spectral efficiency is an estimate per hertz.' },
  source: { label: 'Cellular generations — peak rates and latency', url: 'https://en.wikipedia.org/wiki/Cellular_network' },
  ratio: 0.52,
  metrics: [
    { key: 'peak', label: { ar: 'معدل الذروة', en: 'Peak rate' }, unit: 'Mbit/s' },
    { key: 'lat', label: { ar: 'الزمن الكامن', en: 'Latency' }, unit: 'ms' },
    { key: 'eff', label: { ar: 'الكفاءة الطيفية', en: 'Spectral efficiency' }, unit: 'bit/s/Hz' }
  ],
  controls: [
    { type: 'seg', key: 'g', label: { ar: 'الجيل', en: 'Generation' }, value: 4, options: [{ value: 1, label: { ar: '1G', en: '1G' } }, { value: 2, label: { ar: '2G', en: '2G' } }, { value: 3, label: { ar: '3G', en: '3G' } }, { value: 4, label: { ar: '4G', en: '4G' } }, { value: 5, label: { ar: '5G', en: '5G' } }] }
  ],
  render: function (v, s, m, api) {
    var G = [
      { n: '1G', peak: 0.0024, lat: null, eff: 0.001, note: 'analogue voice' },
      { n: '2G', peak: 0.171, lat: 300, eff: 0.1, note: 'GSM/GPRS' },
      { n: '3G', peak: 42, lat: 100, eff: 1.5, note: 'HSPA+' },
      { n: '4G', peak: 1000, lat: 30, eff: 3.5, note: 'LTE-A' },
      { n: '5G', peak: 20000, lat: 5, eff: 15, note: 'NR mmWave' }
    ];
    var cur = G[s.g - 1];
    var bx = 56, by = 18, bw = v.W - 76, bh = v.H - 58;
    var lo = 1e-3, hi = 3e4;
    function Y(r) { return by + bh - (Math.log10(r) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo)) * bh; }
    v.scene(function (ctx) {
      for (var d = -3; d <= 4; d++) {
        var y = Y(Math.pow(10, d));
        ctx.strokeStyle = 'rgba(120,160,200,.14)'; ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + bw, y); ctx.stroke();
        v.text(LAB.si(Math.pow(10, d), 'bit/s', 0), bx - 6, y + 3, { align: 'right', size: 9, mono: true });
      }
      var gap = bw / G.length;
      G.forEach(function (gg, i) {
        var x = bx + i * gap + gap * 0.22, w = gap * 0.56;
        var y = Y(gg.peak);
        var on = (i + 1) === s.g;
        ctx.fillStyle = on ? 'rgba(247,178,63,.75)' : 'rgba(55,214,194,.35)';
        ctx.fillRect(x, y, w, by + bh - y);
        ctx.strokeStyle = on ? '#f7b23f' : 'rgba(55,214,194,.7)'; ctx.strokeRect(x, y, w, by + bh - y);
        v.text(gg.n, x + w / 2, by + bh + 16, { align: 'center', size: 11, color: on ? '#f7b23f' : 'rgba(160,185,215,.9)' });
        v.text(gg.lat ? gg.lat + ' ms' : '—', x + w / 2, y - 6, { align: 'center', size: 9, color: 'rgba(200,220,240,.8)' });
      });
      v.text(api.t('الزمن الكامن فوق كل عمود', 'latency above each bar'), bx, by - 4, { size: 10 });
    });
    m.peak.set(cur.peak >= 1 ? LAB.fmt(cur.peak, 0) : (cur.peak * 1000).toFixed(1), cur.peak >= 1 ? 'Mbit/s' : 'kbit/s');
    m.lat.set(cur.lat ? String(cur.lat) : '—', 'ms');
    m.eff.set(String(cur.eff), 'bit/s/Hz');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> كل جيل جمع مكاسب صغيرة (تضمين، ترميز، هوائيات، نطاق) وطلع بفرق هائل. الزمن الكامن هو اللي بيفتح تطبيقات جديدة، مش السرعة لوحدها.',
      '<b>Takeaway:</b> Each generation stacked small gains in modulation, coding, antennas and spectrum into a huge difference. Latency, not raw speed, is what opens new applications.'));
  }
});
