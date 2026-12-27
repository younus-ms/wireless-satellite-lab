// المحطة 30: نمط ثنائي القطب — F(θ) = |cos(kl/2·cosθ) − cos(kl/2)| / sinθ،
// والاتجاهية محسوبة بالتكامل العددي على الكرة.
LAB.simple({
  num: 30, id: 'dipole', category: 'antenna',
  title: { ar: 'نمط ثنائي القطب: شكل الإشعاع بيتغيّر بطول السلك', en: 'Dipole pattern: the wire length reshapes the radiation' },
  subtitle: { ar: 'الهوائيات', en: 'Antennas' },
  card: { ar: 'نصف موجة = نمط كلوي 2.15 dBi. سلك أطول = فصوص جانبية واتجاهية أعلى.', en: 'Half a wave gives a doughnut at 2.15 dBi; a longer wire grows sidelobes and higher directivity.' },
  fact: {
    ar: 'ثنائي القطب نصف موجة هو المرجع: إشعاعه أقوى في المستوى العمودي على السلك وصفر على امتداد السلك، واتجاهيته 1.64 أي 2.15 dBi. لما تطوّل السلك لأكثر من نصف موجة، النمط بيتقسّم لفصوص جانبية والطاقة بتتركّز أكتر في المستوى الأفقي — عشان كده هوائيات البث الطويلة (كولينير) بتبقى اتجاهية في المستوى الأفقي.',
    en: 'The half-wave dipole is the reference: it radiates strongest broadside to the wire and not at all along it, with a directivity of 1.64, or 2.15 dBi. Lengthen the wire past half a wave and the pattern splits into sidelobes while energy concentrates near the horizontal plane, which is why tall collinear broadcast antennas are directional in azimuth.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي الطول 1.25λ وشوف الفصوص الجانبية بتظهر.', en: '<b>Try this:</b> set the length to 1.25λ and watch sidelobes appear.' },
  model: { ar: 'سلك رفيع مثالي في الفضاء الحر؛ الاتجاهية من تكامل عددي، ومفيش فقد أومي أو تأثير أرض.', en: 'An ideal thin wire in free space; directivity comes from numerical integration, with no ohmic loss or ground effect.' },
  source: { label: 'Dipole antenna — pattern and 2.15 dBi directivity', url: 'https://en.wikipedia.org/wiki/Dipole_antenna' },
  ratio: 0.66,
  metrics: [
    { key: 'dir', label: { ar: 'الاتجاهية', en: 'Directivity' }, unit: 'dBi' },
    { key: 'hpbw', label: { ar: 'عرض الحزمة', en: 'Beamwidth' }, unit: '°' },
    { key: 'len', label: { ar: 'الطول', en: 'Length' }, unit: 'λ' }
  ],
  controls: [
    { type: 'slider', key: 'l', label: { ar: 'طول السلك (×λ)', en: 'Wire length (×λ)' }, min: 0.1, max: 1.5, step: 0.01, value: 0.5, format: function (x) { return x.toFixed(2) + ' λ'; } }
  ],
  render: function (v, s, m, api) {
    var kl = 2 * Math.PI * s.l;
    function F(deg) {
      var th = deg * Math.PI / 180, sn = Math.sin(th);
      if (Math.abs(sn) < 1e-6) return 0;
      return Math.abs(Math.cos(kl / 2 * Math.cos(th)) - Math.cos(kl / 2)) / sn;
    }
    // اتجاهية بالتكامل: D = 2 / ∫ F² sinθ dθ (بعد تطبيع F لأقصى قيمة)
    var max = 0, i, th;
    for (i = 0; i <= 1800; i++) max = Math.max(max, F(i / 10));
    var integ = 0;
    for (i = 0; i < 1800; i++) {
      th = (i + 0.5) / 10 * Math.PI / 180;
      var f = F((i + 0.5) / 10) / max;
      integ += f * f * Math.sin(th) * (Math.PI / 1800);
    }
    var D = 2 / integ;
    v.polar({
      fn: function (deg) { return 20 * Math.log10(Math.max(F(deg) / max, 1e-4)); },
      minDb: -30, maxDb: 0, color: '#f7b23f'
    });
    // سلك الهوائي في النص (رأسي)
    v.scene(function (ctx) {
      var cx = v.W / 2, cy = v.H / 2, L = 20 + s.l * 70;
      ctx.strokeStyle = '#37d6c2'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx, cy - L); ctx.lineTo(cx, cy + L); ctx.stroke();
      v.text(s.l.toFixed(2) + 'λ', cx + 8, cy - L - 4, { size: 10, color: '#37d6c2' });
    });
    var hp = 90;
    for (i = 90; i >= 0; i--) { if (F(i) / max < 0.7071) { hp = 90 - i; break; } }
    m.dir.set((10 * Math.log10(D)).toFixed(2), 'dBi');
    m.hpbw.set(String(hp * 2), '°');
    m.len.set(s.l.toFixed(2), 'λ');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> نصف موجة = 2.15 dBi ونمط كلوي. الطول بيغيّر النمط مش بس المكتسب: 1.25λ بيدّي فصوص جانبية واتجاهية أعلى في المستوى الأفقي.',
      '<b>Takeaway:</b> Half a wave gives 2.15 dBi and a doughnut pattern. Length reshapes the pattern, not just the gain: 1.25λ grows sidelobes and higher azimuthal directivity.'));
  }
});
