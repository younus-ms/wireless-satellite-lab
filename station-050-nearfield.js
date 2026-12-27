// المحطة 50: المجال القريب والبعيد — مسافة فرانهوفر Rff = 2D²/λ،
// ومنطقة المجال التفاعلي 0.62√(D³/λ). قبلها الهوائي مش «هوائي» بالمعنى المعتاد.
LAB.simple({
  num: 50, id: 'nearfield', category: 'antenna',
  title: { ar: 'المجال القريب والبعيد: الهوائي مش بيشع من أول سنتيمتر', en: 'Near and far field: an antenna does not radiate from the first centimetre' },
  subtitle: { ar: 'الهوائيات', en: 'Antennas' },
  card: { ar: 'طبق 1.2 متر على 12 جيجاهرتز: المجال البعيد يبدأ عند 115 متر من الطبق.', en: 'A 1.2 m dish at 12 GHz reaches its far field only 115 m away.' },
  fact: {
    ar: 'قريب من الهوائي، المجال مش موجة منتشرة بل منطقة انتقالية: المجال التفاعلي (تفاعل مع الهوائي نفسه) ثم منطقة فرينل (شعاع متقارب). مسافة فرانهوفر هي اللي بعدها بنقدر نتكلم عن «نمط إشعاع» ومكتسب ثابت: Rff = 2D²/λ. النتيجة العملية: قياس هوائي طبق كبير لازم يكون على مسافة كبيرة، وده اللي بيحدد حجم غرف القياس أو القياس في الفضاء الحر.',
    en: 'Close to an antenna the field is not a propagating wave but a transition: a reactive region that interacts with the antenna, then a Fresnel region of converging beam. Only beyond the Fraunhofer distance can we speak of a radiation pattern and a fixed gain: Rff = 2D²/λ. In practice a large dish must be measured far away, which sets the size of test ranges or the need for open-air measurement.'
  },
  tryThis: { ar: '<b>جرّب:</b> كبّر الطبق لـ 3 متر: مسافة المجال البعيد بتبقى 720 متر.', en: '<b>Try this:</b> grow the dish to 3 m and the far field moves to 720 m.' },
  model: { ar: 'صيغة فرانهوفر القياسية بافتراض هوائي فتحة موحّد الإضاءة؛ الأرقام إرشادية للقياس وليست حدًا حادًا.', en: 'The standard Fraunhofer formula for a uniformly illuminated aperture; the numbers guide measurement rather than marking a sharp boundary.' },
  source: { label: 'Near and far field — Fraunhofer distance 2D²/λ', url: 'https://en.wikipedia.org/wiki/Near_and_far_field' },
  ratio: 0.52,
  metrics: [
    { key: 'ff', label: { ar: 'مسافة المجال البعيد', en: 'Fraunhofer distance' }, unit: 'm' },
    { key: 'nf', label: { ar: 'المجال التفاعلي', en: 'Reactive near field' }, unit: 'm' },
    { key: 'g', label: { ar: 'المكتسب', en: 'Gain' }, unit: 'dBi' }
  ],
  controls: [
    { type: 'slider', key: 'd', label: { ar: 'قطر الهوائي D', en: 'Antenna D' }, min: 0.1, max: 3, step: 0.05, value: 1.2, format: function (x) { return x.toFixed(2) + ' m'; } },
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 1, max: 30, step: 0.5, value: 12, format: function (x) { return x.toFixed(1) + ' GHz'; } }
  ],
  render: function (v, s, m, api) {
    var lam = 299792458 / (s.f * 1e9);
    var ff = 2 * s.d * s.d / lam;
    var nf = 0.62 * Math.sqrt(Math.pow(s.d, 3) / lam);
    var bx = 40, bw = v.W - 70, by = v.H * 0.40, bh = 62;
    var lo = 0.1, hi = Math.max(ff * 2, 100);
    function X(x) { return bx + (Math.log10(x) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo)) * bw; }
    v.scene(function (ctx) {
      var xa = X(Math.max(nf, lo)), xb = X(ff);
      ctx.fillStyle = 'rgba(239,100,114,.16)'; ctx.fillRect(bx, by, xa - bx, bh);
      ctx.fillStyle = 'rgba(247,178,63,.14)'; ctx.fillRect(xa, by, xb - xa, bh);
      ctx.fillStyle = 'rgba(55,214,194,.14)'; ctx.fillRect(xb, by, bx + bw - xb, bh);
      ctx.strokeStyle = 'rgba(120,160,200,.35)'; ctx.strokeRect(bx, by, bw, bh);
      v.text(api.t('تفاعلي', 'reactive'), (bx + xa) / 2, by + bh / 2 + 4, { align: 'center', size: 10, color: '#ef6472' });
      v.text(api.t('فرينل', 'Fresnel'), (xa + xb) / 2, by + bh / 2 + 4, { align: 'center', size: 10, color: '#f7b23f' });
      v.text(api.t('المجال البعيد', 'far field'), (xb + bx + bw) / 2, by + bh / 2 + 4, { align: 'center', size: 10, color: '#37d6c2' });
      ctx.strokeStyle = '#f7b23f'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(xb, by - 6); ctx.lineTo(xb, by + bh + 6); ctx.stroke();
      v.text('Rff = ' + LAB.si(ff, 'm', 2), LAB.clamp(xb, bx + 60, bx + bw - 60), by - 14, { align: 'center', size: 12, color: '#f7b23f' });
      [0.1, 1, 10, 100, 1000].forEach(function (t) { if (t >= lo && t <= hi) v.text(LAB.si(t, 'm', 0), X(t), by + bh + 16, { align: 'center', size: 9, mono: true }); });
      v.text(api.t('المسافة (مقياس لوغاريتمي)', 'distance (log scale)'), bx + bw / 2, by + bh + 34, { align: 'center', size: 9.5 });
    });
    m.ff.set(LAB.si(ff, 'm', 2), '');
    m.nf.set(LAB.si(nf, 'm', 2), '');
    m.g.set((10 * Math.log10(0.6 * Math.pow(Math.PI * s.d / lam, 2))).toFixed(1), 'dBi');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('Rff = 2D²/λ') + '. المكتسب والنمط معناهم يبدأ بعد المسافة دي؛ قبلها بنتكلم عن مجال قريب، وده يفسّر ليه قياس الهوائيات الكبيرة محتاج مسافة.',
      '<b>Takeaway:</b> ' + LAB.fx('Rff = 2D²/λ') + '. Gain and pattern only mean something beyond that distance; before it you are in the near field, which is why measuring big antennas needs space.'));
  }
});
