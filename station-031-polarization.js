// المحطة 31: الاستقطاب وفقد عدم التوافق — 20log10(cos Δ) للاستقطاب الخطي،
// و3 dB دائمًا بين دائري وخطي.
LAB.simple({
  num: 31, id: 'polarization', category: 'antenna',
  title: { ar: 'الاستقطاب: 3 dB بتتوه مجانًا لو مش متوافق', en: 'Polarization: 3 dB lost for free when mismatched' },
  subtitle: { ar: 'الهوائيات', en: 'Antennas' },
  card: { ar: 'فرق 45° = 3 dB ضايعة، وفرق 90° = الإشارة تختفي تمامًا.', en: 'A 45° mismatch loses 3 dB; 90° loses the signal completely.' },
  fact: {
    ar: 'الموجة الكهرومغناطيسية ليها اتجاه للمجال الكهربي: رأسي أو أفقي (خطي) أو دوّار (دائري). لو هوائي الإرسال رأسي والاستقبال أفقي، الإشارة بتختفي. ولو الاتنين دائريين في اتجاهين متعاكسين، تختفي كمان. وفقد عدم التوافق بيتحسب بدقة: 20log10(cos Δ) للخطي، ودائمًا 3 dB بين دائري وخطي. عشان كده الهواتف بتستخدم استقطاب دائري في GPS وتخطيط متنوع في الواي فاي.',
    en: 'An electromagnetic wave has an electric field direction: vertical or horizontal (linear) or rotating (circular). A vertical transmit antenna into a horizontal receive antenna sees nothing, and two circular waves rotating opposite ways cancel too. The mismatch loss is exact: 20log10(cos Δ) between linear polarizations, and always 3 dB between circular and linear. That is why GPS uses circular polarization and Wi-Fi relies on diversity.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي الفرق 90° وشوف الفقد يوصل −∞ (إشارة صفر).', en: '<b>Try this:</b> set the difference to 90° and watch the loss run to −∞.' },
  model: { ar: 'استقطاب خطي مثالي بدون انعكاسات أو تشتيت؛ الاستقطاب الدائري معروض كحالة إضافية بمقدار 3 dB ثابت.', en: 'Ideal linear polarization with no reflections or scattering; circular is shown as an extra case with a fixed 3 dB.' },
  source: { label: 'Polarization mismatch — 20log10(cos θ)', url: 'https://en.wikipedia.org/wiki/Polarization_(waves)' },
  ratio: 0.56,
  metrics: [
    { key: 'loss', label: { ar: 'فقد عدم التوافق', en: 'Mismatch loss' }, unit: 'dB' },
    { key: 'cp', label: { ar: 'دائري ← خطي', en: 'Circular → linear' }, unit: 'dB' },
    { key: 'xpol', label: { ar: 'المكوّن المتعامد', en: 'Cross-pol component' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'd', label: { ar: 'فرق زاوية الاستقطاب', en: 'Polarization angle' }, min: 0, max: 90, step: 1, value: 30, format: function (x) { return x + '°'; } }
  ],
  render: function (v, s, m, api) {
    var loss = s.d >= 90 ? -60 : 20 * Math.log10(Math.cos(s.d * Math.PI / 180));
    var pts = [];
    for (var a = 0; a <= 89; a += 0.5) pts.push([a, 20 * Math.log10(Math.cos(a * Math.PI / 180))]);
    v.plot({
      x: { min: 0, max: 90, label: { ar: 'فرق الزاوية (درجة)', en: 'angle difference (degrees)' } },
      y: { min: -40, max: 0, label: { ar: 'الفقد (dB)', en: 'loss (dB)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.4 }],
      markers: [{ x: s.d, y: Math.max(loss, -40), label: { ar: loss.toFixed(1) + ' dB', en: loss.toFixed(1) + ' dB' } }],
      hlines: [{ y: -3, color: 'rgba(247,178,63,.6)', label: { ar: '3 dB عند 45°', en: '3 dB at 45°' } }]
    });
    // سهمان يمثلان استقطاب الإرسال والاستقبال
    v.scene(function (ctx) {
      var cx = v.W - 70, cy = 34;
      ctx.strokeStyle = '#37d6c2'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx - 20, cy); ctx.lineTo(cx + 20, cy); ctx.stroke();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(s.d * Math.PI / 180);
      ctx.strokeStyle = '#f7b23f'; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.stroke();
      ctx.restore();
      v.text(api.t('الإرسال', 'TX'), cx, cy + 26, { align: 'center', size: 9, color: '#37d6c2' });
    });
    m.loss.set(loss <= -40 ? '−40<' : loss.toFixed(1), 'dB');
    m.cp.set('-3.0', 'dB');
    m.xpol.set(s.d === 0 ? '∞' : (s.d >= 90 ? '0.0' : (-20 * Math.log10(Math.abs(Math.sin(s.d * Math.PI / 180)))).toFixed(1)), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('L = 20log10|cos Δ|') + '. التوافق في الاستقطاب مش تفصيلة: فرق 45° بياكل 3 dB من الهامش، وفرق 90° بيلغي الوصلة. الدائري مع الخطي دايمًا 3 dB.',
      '<b>Takeaway:</b> ' + LAB.fx('L = 20log10|cos Δ|') + '. Polarization alignment is not a detail: 45° eats 3 dB of margin and 90° kills the link. Circular into linear is always 3 dB.'));
  }
});
