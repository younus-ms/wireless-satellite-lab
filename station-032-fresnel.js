// المحطة 32: منطقة فرينل الأولى — نصف القطر r₁ = 17.32√(d₁d₂/(f·d))،
// وقاعدة الخلوص 60%، وفقد الانحراف عند العائق.
LAB.simple({
  num: 32, id: 'fresnel', category: 'antenna',
  title: { ar: 'منطقة فرينل: المسار مش خط رفيع', en: 'The Fresnel zone: the path is not a thin line' },
  subtitle: { ar: 'الانتشار', en: 'Propagation' },
  card: { ar: 'وصلة 2.4 جيجاهرتز على 2 كم: نصف قطر فرينل 7.9 متر في المنتصف، ومحتاجة خلوص 4.8 متر.', en: 'A 2.4 GHz link over 2 km has a 7.9 m Fresnel radius at midpoint and needs 4.8 m of clearance.' },
  fact: {
    ar: 'الطاقة مش بتنتشر في خط رفيع بين الهوائيين، لكن في شكل بيضاوي (منطقة فرينل). أول منطقة هي اللي بتحمل معظم الطاقة، ونصف قطرها في المنتصف = 17.32×جذر(d1·d2/(f·d)) بالمتر لو المسافات بالكيلومتر والتردد بالجيجاهرتز. القاعدة العملية: لازم 60% من نصف القطر ده يبقى خالي من العوائق، وإلا الفقد بيزيد. لو العائق دخل جوه المنطقة، بنحسب الفقد بنموذج الانحراف الحاد (knife-edge).',
    en: 'Energy does not travel in a thin line but in an ellipsoid, the Fresnel zone. The first zone carries most of it, with a mid-path radius of 17.32×√(d1·d2/(f·d)) metres for kilometres and gigahertz. The working rule is to keep 60% of that radius clear; otherwise loss grows. If an obstacle intrudes, the loss is computed with the knife-edge diffraction model.'
  },
  tryThis: { ar: '<b>جرّب:</b> علّي العائق لـ 9 متر وشوف الخلوص بينزل تحت 60% والفقد بيزيد.', en: '<b>Try this:</b> raise the obstacle to 9 m and watch clearance fall below 60% as loss climbs.' },
  model: { ar: 'أرض مستوية، عائق حاد الحافة، ومسافات أفقية؛ نصف القطر هو الحد الأقصى في المنتصف فقط.', en: 'Flat ground, a sharp-edged obstacle and horizontal distances; the radius shown is the maximum at mid-path.' },
  source: { label: 'Fresnel zone clearance — r₁ = 17.32√(d₁d₂/(f·d))', url: 'https://en.wikipedia.org/wiki/Fresnel_zone' },
  ratio: 0.52,
  metrics: [
    { key: 'r1', label: { ar: 'نصف قطر فرينل', en: 'Fresnel radius' }, unit: 'm' },
    { key: 'cl', label: { ar: 'الخلوص من r₁', en: 'Clearance of r₁' }, unit: '%' },
    { key: 'loss', label: { ar: 'فقد الانحراف', en: 'Diffraction loss' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'd', label: { ar: 'طول المسار', en: 'Path length' }, min: 0.2, max: 20, step: 0.1, value: 2, format: function (x) { return x.toFixed(1) + ' km'; } },
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 0.4, max: 30, step: 0.1, value: 2.4, format: function (x) { return x.toFixed(1) + ' GHz'; } },
    { type: 'slider', key: 'h', label: { ar: 'ارتفاع العائق فوق الخط', en: 'Obstacle above LOS' }, min: -10, max: 20, step: 0.5, value: 2, format: function (x) { return x.toFixed(1) + ' m'; } }
  ],
  render: function (v, s, m, api) {
    var d1 = s.d / 2, d2 = s.d / 2;
    var r1 = 17.32 * Math.sqrt(d1 * d2 / (s.f * s.d));
    var lam = 0.299792458 / s.f;           // متر (c = 299,792.458 km/s ÷ f بالجيجاهرتز = 0.29979/f متر)
    var nu = s.h * Math.sqrt(2 * ((d1 + d2) * 1000) / (lam * (d1 * 1000) * (d2 * 1000)));
    var loss = nu > -0.78 ? 6.9 + 20 * Math.log10(Math.sqrt((nu - 0.1) * (nu - 0.1) + 1) + nu - 0.1) : 0;
    var cl = (-s.h) / r1 * 100;   // الخلوص = المسافة من العائق لخط النظر، سالب لو العائق فوق الخط
    // مقطع جانبي: مرسل، مستقبل، بيضاوي فرينل، عائق
    var bx = 40, bw = v.W - 80, gy = v.H - 34, ly = v.H * 0.42;
    var scale = Math.min((gy - 60) / Math.max(r1 * 1.6, 12), 14);
    v.scene(function (ctx) {
      ctx.strokeStyle = 'rgba(120,160,200,.4)'; ctx.beginPath(); ctx.moveTo(20, gy); ctx.lineTo(v.W - 20, gy); ctx.stroke();
      // خط النظر
      ctx.setLineDash([6, 5]); ctx.strokeStyle = 'rgba(247,178,63,.7)';
      ctx.beginPath(); ctx.moveTo(bx, ly); ctx.lineTo(bx + bw, ly); ctx.stroke(); ctx.setLineDash([]);
      // بيضاوي فرينل الأول (تقريب)
      ctx.beginPath();
      var N = 90;
      for (var i = 0; i <= N; i++) {
        var t = i / N, x = bx + t * bw;
        var rr = 4 * r1 * t * (1 - t) * scale;
        if (i === 0) ctx.moveTo(x, ly - rr); else ctx.lineTo(x, ly - rr);
      }
      for (var j = N; j >= 0; j--) {
        var t2 = j / N, x2 = bx + t2 * bw;
        var rr2 = 4 * r1 * t2 * (1 - t2) * scale;
        ctx.lineTo(x2, ly + rr2);
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(55,214,194,.10)'; ctx.fill();
      ctx.strokeStyle = 'rgba(55,214,194,.45)'; ctx.stroke();
      // العائق
      var oh = s.h * scale;
      ctx.fillStyle = 'rgba(239,100,114,.55)';
      ctx.fillRect(bx + bw / 2 - 9, ly - oh, 18, gy - (ly - oh));
      // الهوائيان
      ctx.strokeStyle = '#37d6c2'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(bx, ly); ctx.lineTo(bx, ly - 18); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx + bw, ly); ctx.lineTo(bx + bw, ly - 18); ctx.stroke();
      v.text(api.t('مرسل', 'TX'), bx, ly - 24, { align: 'center', size: 9.5 });
      v.text(api.t('مستقبل', 'RX'), bx + bw, ly - 24, { align: 'center', size: 9.5 });
      v.text('r₁ = ' + r1.toFixed(1) + ' m · 60% = ' + (0.6 * r1).toFixed(1) + ' m', bx + bw / 2, ly - 4 * r1 * 0.25 * scale - 6, { align: 'center', size: 11, color: '#37d6c2' });
      v.text(api.t('عائق', 'obstacle') + ' ' + s.h.toFixed(1) + ' m', bx + bw / 2 + 16, ly - oh + 12, { size: 9.5, color: '#ef6472' });
    });
    m.r1.set(r1.toFixed(1), 'm');
    m.cl.set(cl.toFixed(0), '%');
    m.loss.set(loss.toFixed(1), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('r₁ = 17.32√(d₁d₂/(f·d))') + ' مع خلوص 60%. كل ما التردد يقل، منطقة فرينل تتسع — عشان كده وصلات الترددات المنخفضة بتحتاج أبراج أعلى.',
      '<b>Takeaway:</b> ' + LAB.fx('r₁ = 17.32√(d₁d₂/(f·d))') + ' with 60% clearance. Lower frequency means a wider Fresnel zone, which is why low-band links need taller masts.'));
  }
});
