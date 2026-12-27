// المحطة 37: قنوات الواي فاي — في 2.4 جيجاهرتز القنوات متباعدة 5 ميجاهرتز وعرضها 20،
// فبتتداخل. المتاح غير متداخل: 1 و6 و11.
LAB.simple({
  num: 37, id: 'wifich', category: 'cellular',
  title: { ar: 'قنوات الواي فاي: ليه 1 و6 و11 بس', en: 'Wi-Fi channels: why only 1, 6 and 11' },
  subtitle: { ar: 'الواي فاي', en: 'Wi-Fi' },
  card: { ar: '13 قناة في 2.4 جيجاهرتز، لكن المتاح غير متداخل 3 فقط — الباقي بيتداخل جزئيًا.', en: 'Thirteen channels at 2.4 GHz, but only three are non-overlapping; the rest interfere partially.' },
  fact: {
    ar: 'نطاق 2.4 جيجاهرتز عرضه 83.5 ميجاهرتز بس، والقناة عرضها 20 ميجاهرتز، فمستحيل تحط 13 قناة بدون تداخل. القنوات مرقّمة كل 5 ميجاهرتز، فالقناة 1 و6 بينهم 25 ميجاهرتز — بالعافية تكفي بدون تداخل. في 5 جيجاهرتز الوضع أحسن بكتير: قنوات أكتر وعرض 80 و160 ميجاهرتز. اختيار القناة الصح بيقلل التداخل أكتر من زيادة القدرة.',
    en: 'The 2.4 GHz band is only 83.5 MHz wide and a channel is 20 MHz, so thirteen channels cannot avoid overlap. Channels are numbered every 5 MHz, so 1 and 6 are 25 MHz apart, just enough to be clear. At 5 GHz there is far more room: more channels and 80 or 160 MHz widths. Choosing the right channel beats raising power.'
  },
  tryThis: { ar: '<b>جرّب:</b> اختار القناة 3 وشوف تداخلها مع 1 و6.', en: '<b>Try this:</b> pick channel 3 and watch it overlap both 1 and 6.' },
  model: { ar: 'مخطط القنوات مطابق لتقسيم IEEE 802.11 في 2.4 جيجاهرتز (مركز القناة 1 عند 2412 ميجاهرتز)؛ التداخل محسوب بالتداخل الطيفي المبسّط.', en: 'The channel plan follows IEEE 802.11 at 2.4 GHz (channel 1 centred at 2412 MHz); overlap is a simple spectral-overlap estimate.' },
  source: { label: 'IEEE 802.11 channel allocation — 2.4 GHz plan', url: 'https://en.wikipedia.org/wiki/List_of_WLAN_channels' },
  ratio: 0.5,
  metrics: [
    { key: 'f', label: { ar: 'تردد القناة', en: 'Channel centre' }, unit: 'MHz' },
    { key: 'ov', label: { ar: 'تداخل مع الجيران', en: 'Overlap with neighbours' }, unit: '%' },
    { key: 'n', label: { ar: 'قنوات غير متداخلة', en: 'Non-overlapping' } }
  ],
  controls: [
    { type: 'slider', key: 'ch', label: { ar: 'القناة', en: 'Channel' }, min: 1, max: 13, step: 1, value: 1, format: function (x) { return 'CH ' + x; } }
  ],
  render: function (v, s, m, api) {
    var bw = 20, spacing = 5, f0 = 2412;
    var bx = 40, by = v.H * 0.38, bwPx = v.W - 70, bh = 64;
    var fmin = 2400, fmax = 2490;
    function X(f) { return bx + (f - fmin) / (fmax - fmin) * bwPx; }
    var sel = f0 + (s.ch - 1) * spacing;
    v.scene(function (ctx) {
      for (var c = 1; c <= 13; c++) {
        var fc = f0 + (c - 1) * spacing;
        var x0 = X(fc - bw / 2), x1 = X(fc + bw / 2);
        var isSel = c === s.ch;
        var overlap = Math.max(0, 1 - Math.abs(fc - sel) / bw);
        ctx.fillStyle = isSel ? 'rgba(247,178,63,.55)' : 'rgba(55,214,194,' + (0.10 + overlap * 0.28) + ')';
        ctx.fillRect(x0, by, x1 - x0, bh);
        ctx.strokeStyle = isSel ? '#f7b23f' : 'rgba(55,214,194,.5)'; ctx.lineWidth = isSel ? 2 : 1;
        ctx.strokeRect(x0, by, x1 - x0, bh);
        v.text(String(c), (x0 + x1) / 2, by + bh / 2 + 4, { align: 'center', size: 10, mono: true, color: isSel ? '#1a1200' : 'rgba(200,220,240,.85)' });
      }
      v.text(api.t('كل قناة عرضها 20 ميجاهرتز، والمراكز كل 5 ميجاهرتز', 'each channel is 20 MHz wide, centres every 5 MHz'), bx, by - 12, { size: 10.5 });
      v.text('2400 MHz', bx, by + bh + 18, { size: 9.5, mono: true });
      v.text('2490 MHz', bx + bwPx, by + bh + 18, { size: 9.5, mono: true, align: 'right' });
      v.text(api.t('المختارة: ', 'selected: ') + 'CH ' + s.ch + ' @ ' + sel + ' MHz', bx, by - 36, { size: 12, color: '#f7b23f' });
    });
    var ov = 0;
    for (var c2 = 1; c2 <= 13; c2++) {
      if (c2 === s.ch) continue;
      var fc2 = f0 + (c2 - 1) * spacing;
      ov += Math.max(0, 1 - Math.abs(fc2 - sel) / bw);
    }
    m.f.set(String(sel), 'MHz');
    m.ov.set(Math.min(100, ov * 100).toFixed(0), '%');
    m.n.set('3', '');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> عرض النطاق ثابت والقنوات متباعدة 5 ميجاهرتز، فالتداخل حتمي. في 2.4 جيجاهرتز استخدم 1/6/11، وفي 5 جيجاهرتز عندك مساحة أكبر بكتير.',
      '<b>Takeaway:</b> The band is fixed and channels are 5 MHz apart, so overlap is unavoidable. Use 1/6/11 at 2.4 GHz; at 5 GHz there is far more room.'));
  }
});
