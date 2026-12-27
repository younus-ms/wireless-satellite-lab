// المحطة 74: الحزم الموضعية وإعادة استخدام التردد — السعة بتتضاعف بعدد الحزم
// مقسومة على معامل إعادة الاستخدام.
LAB.simple({
  num: 74, id: 'spotbeams', category: 'satlink',
  title: { ar: 'الحزم الموضعية: نفس التردد مكرر عشرات المرات', en: 'Spot beams: the same frequency reused dozens of times' },
  subtitle: { ar: 'الحمولة', en: 'Payload' },
  card: { ar: '60 حزمة بمعامل إعادة استخدام 4 = 15 ضعف سعة قمر واحد بحزمة واحدة.', en: 'Sixty beams at a reuse factor of four give fifteen times the capacity of a single-beam satellite.' },
  fact: {
    ar: 'القمر التقليدي بيغطي قارة بحزمة واحدة عريضة، فالسعة محدودة. الحزم الموضعية بتقسّم التغطية لعشرات الحزم الضيقة، وكل حزمة بتستخدم نفس التردد لو كانت بعيدة عن الحزم اللي بتشاركها. السعة الكلية ≈ عدد الحزم ÷ معامل إعادة الاستخدام × عرض النطاق × الكفاءة الطيفية. الثمن: تعقيد الهوائيات والمناورة بين الحزم، وقدرة أقل لكل حزمة.',
    en: 'A classic satellite covers a continent with one wide beam, which caps capacity. Spot beams split coverage into dozens of narrow beams, and beams far enough apart can reuse the same frequencies. Total capacity is roughly beams ÷ reuse factor × bandwidth × spectral efficiency. The cost is antenna complexity, beam switching and less power per beam.'
  },
  tryThis: { ar: '<b>جرّب:</b> زوّد الحزم لـ 100 وشوف السعة بتتضاعف، وقلل معامل إعادة الاستخدام لـ 2.', en: '<b>Try this:</b> raise beams to 100 and watch capacity scale, then cut reuse to 2.' },
  model: { ar: 'حساب سعة تقريبي بعرض نطاق موحّد وكفاءة طيفية 3 بت/هرتز؛ لا يشمل توزيع الطلب أو التداخل الفعلي بين الحزم.', en: 'An approximate capacity sum with uniform bandwidth and 3 bit/s/Hz efficiency; it ignores demand distribution and actual inter-beam interference.' },
  source: { label: 'Spot beam frequency reuse in high-throughput satellites', url: 'https://en.wikipedia.org/wiki/High-throughput_satellite' },
  ratio: 0.52,
  metrics: [
    { key: 'cap', label: { ar: 'السعة الكلية', en: 'Total capacity' }, unit: 'Gbit/s' },
    { key: 'per', label: { ar: 'لكل حزمة', en: 'Per beam' }, unit: 'Mbit/s' },
    { key: 'gain', label: { ar: 'مقابل حزمة واحدة', en: 'vs single beam' }, unit: '×' }
  ],
  controls: [
    { type: 'slider', key: 'n', label: { ar: 'عدد الحزم', en: 'Beams' }, min: 1, max: 120, step: 1, value: 60, format: function (x) { return String(x); } },
    { type: 'slider', key: 'reuse', label: { ar: 'معامل إعادة الاستخدام', en: 'Reuse factor' }, min: 1, max: 7, step: 1, value: 4, format: function (x) { return String(x); } },
    { type: 'slider', key: 'bw', label: { ar: 'عرض النطاق لكل حزمة', en: 'Bandwidth per beam' }, min: 100, max: 1000, step: 50, value: 500, format: function (x) { return x + ' MHz'; } }
  ],
  render: function (v, s, m, api) {
    var per = s.bw * 1e6 * 3 / s.reuse;
    var total = per * s.n;
    var cx = v.W / 2, cy = v.H / 2 + 6, R = Math.min(v.W, v.H) / 2 - 20;
    v.scene(function (v2) { });
    v.scene(function (ctx) {
      // شبكة سداسية تمثيلية للحزم
      var cols = 9, rows = 5, rr = R / 5.2;
      var colsColors = ['rgba(55,214,194,.22)', 'rgba(247,178,63,.22)', 'rgba(154,140,248,.22)', 'rgba(91,217,122,.22)', 'rgba(239,100,114,.22)', 'rgba(120,170,220,.22)', 'rgba(200,160,120,.22)'];
      var drawn = 0;
      for (var r = 0; r < rows && drawn < s.n; r++) {
        for (var c = 0; c < cols && drawn < s.n; c++) {
          var x = cx + (c - (cols - 1) / 2) * rr * 1.74 + (r % 2 ? rr * 0.87 : 0);
          var y = cy + (r - (rows - 1) / 2) * rr * 1.5;
          if (Math.hypot(x - cx, y - cy) > R - rr * 0.4) continue;
          ctx.beginPath();
          for (var k = 0; k < 6; k++) {
            var a = Math.PI / 6 + k * Math.PI / 3;
            var px = x + Math.cos(a) * rr * 0.92, py = y + Math.sin(a) * rr * 0.92;
            if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py);
          }
          ctx.closePath();
          ctx.fillStyle = colsColors[(r * cols + c) % s.reuse];
          ctx.fill();
          ctx.strokeStyle = 'rgba(200,225,245,.35)'; ctx.lineWidth = 1; ctx.stroke();
          drawn++;
        }
      }
      v.text(api.t('كل لون = مجموعة ترددات؛ الحزم من نفس اللون بعيدة عن بعض', 'each colour is a frequency set; same-colour beams are kept apart'), 12, 16, { size: 10 });
    });
    m.cap.set((total / 1e9).toFixed(1), 'Gbit/s');
    m.per.set((per / 1e6).toFixed(0), 'Mbit/s');
    m.gain.set((s.n / s.reuse).toFixed(1), '×');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> السعة ≈ الحزم ÷ معامل إعادة الاستخدام × النطاق × الكفاءة. الحزم الموضعية هي اللي حوّلت الأقمار من بث لقدرة إنترنت حقيقية.',
      '<b>Takeaway:</b> Capacity ≈ beams ÷ reuse × bandwidth × efficiency. Spot beams are what turned satellites from broadcast into real internet capacity.'));
  }
});
