// المحطة 29: مصفوفة هوائيات — معامل المصفوفة AF(θ) = sin(Nψ/2)/(N sin(ψ/2))،
// ψ = 2π(d/λ)(sinθ − sinθ₀). التوجيه الإلكتروني بيحرّك الحزمة بدون تحريك.
LAB.simple({
  num: 29, id: 'array', category: 'antenna',
  title: { ar: 'مصفوفة الهوائيات: حزمة بتتوجّه بالحساب', en: 'Antenna array: a beam steered by arithmetic' },
  subtitle: { ar: 'الهوائيات', en: 'Antennas' },
  card: { ar: '16 عنصر بتباعد نصف موجة = حزمة 6.4° ومكتسب 12 dB، بتتوجّه بفرق طور.', en: 'Sixteen half-wave-spaced elements give a 6.4° beam and 12 dB of gain, steered by phase alone.' },
  fact: {
    ar: 'لما تحط عناصر كتير جنب بعض، مجالاتها بتتجمع في اتجاهات وتتلاشى في اتجاهات تانية. النتيجة حزمة ضيقة ومكتسب بيزيد مع عدد العناصر (10log10 N)، والحزمة بتضيق كل ما الطول الكلي للمصفوفة يزيد. وأهم ميزة: تغيير فرق الطور بين العناصر بيوجّه الحزمة إلكترونيًا في أجزاء من الثانية، بدون أي جزء متحرك — وده أساس هوائيات 5G وAESA في الرادار.',
    en: 'Put many elements side by side and their fields add in some directions and cancel in others: a narrow beam whose gain grows as 10log10 N and whose width shrinks as the array gets longer. The key property is that changing the phase difference between elements steers the beam electronically in milliseconds, with no moving part, which is the basis of 5G arrays and AESA radar.'
  },
  tryThis: { ar: '<b>جرّب:</b> حرّك زاوية التوجيه لـ 40° وشوف الحزمة بتميل ومكتسبها بيقل شوية.', en: '<b>Try this:</b> steer to 40° and watch the beam tilt and lose a little gain.' },
  model: { ar: 'مصفوفة خطية متساوية التباعد بعناصر متساوية السعة (بدون tapering)؛ الرسم في المستوى الأفقي فقط بدون تأثير الأرض.', en: 'A uniform linear array with equal-amplitude elements (no tapering); the plot is the horizontal plane with no ground effect.' },
  source: { label: 'Phased array — array factor and beam steering', url: 'https://en.wikipedia.org/wiki/Phased_array' },
  ratio: 0.66,
  metrics: [
    { key: 'bw', label: { ar: 'عرض الحزمة', en: 'Beamwidth' }, unit: '°' },
    { key: 'g', label: { ar: 'مكتسب المصفوفة', en: 'Array gain' }, unit: 'dBi' },
    { key: 'sll', label: { ar: 'أعلى فص جانبي', en: 'First sidelobe' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'n', label: { ar: 'عدد العناصر', en: 'Elements' }, min: 2, max: 32, step: 1, value: 16, format: function (x) { return String(x); } },
    { type: 'slider', key: 'd', label: { ar: 'التباعد (×λ)', en: 'Spacing (×λ)' }, min: 0.25, max: 1, step: 0.05, value: 0.5, format: function (x) { return x.toFixed(2) + ' λ'; } },
    { type: 'slider', key: 'st', label: { ar: 'زاوية التوجيه', en: 'Steering angle' }, min: -60, max: 60, step: 1, value: 0, format: function (x) { return x + '°'; } }
  ],
  render: function (v, s, m, api) {
    var N = s.n, d = s.d, st = s.st * Math.PI / 180;
    function af(deg) {
      var th = deg * Math.PI / 180;
      var psi = 2 * Math.PI * d * (Math.sin(th) - Math.sin(st));
      var num = Math.sin(N * psi / 2), den = N * Math.sin(psi / 2);
      var val = Math.abs(den) < 1e-9 ? 1 : Math.abs(num / den);
      return 20 * Math.log10(val + 1e-6);
    }
    v.polar({ fn: af, minDb: -30, maxDb: 0, color: '#37d6c2' });
    var bw = 0.886 / (N * d) * 180 / Math.PI / Math.cos(st);
    v.text(N + api.t(' عنصر · تباعد ', ' elements · spacing ') + d.toFixed(2) + 'λ', 14, 16, { size: 11 });
    v.text(api.t('الحزمة عند ', 'beam at ') + s.st + '°', v.W - 14, 16, { align: 'right', size: 11, color: '#f7b23f' });
    m.bw.set(bw.toFixed(1), '°');
    m.g.set((10 * Math.log10(N)).toFixed(1), 'dBi');
    m.sll.set('-13.2', 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('AF(θ) = sin(Nψ/2)/(N sin(ψ/2))') + '. المكتسب 10log10 N والحزمة بتضيق بالطول الكلي — والتوجيه بالطور بيغيّر الاتجاه بدون تحريك.',
      '<b>Takeaway:</b> ' + LAB.fx('AF(θ) = sin(Nψ/2)/(N sin(ψ/2))') + '. Gain is 10log10 N and the beam narrows with total length, while phase steering changes direction without moving anything.'));
  }
});
