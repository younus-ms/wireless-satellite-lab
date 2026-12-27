// المحطة 36: الامتداد الزمني وعرض النطاق المتماسك — Bc ≈ 1/(5·στ).
LAB.simple({
  num: 36, id: 'delay', category: 'antenna',
  title: { ar: 'الامتداد الزمني: القناة بتمطط الرمز', en: 'Delay spread: the channel smears the symbol' },
  subtitle: { ar: 'الانتشار', en: 'Propagation' },
  card: { ar: 'امتداد 1 ميكروثانية = نطاق متماسك 200 كيلوهرتز: أي رمز أسرع من كده هيتداخل.', en: 'A 1 µs delay spread gives 200 kHz of coherence bandwidth: any faster symbol will interfere.' },
  fact: {
    ar: 'في البيئات اللي فيها انعكاسات، نفس الرمز بيوصل كذا مرة بأزمنة مختلفة (امتداد زمني). لو زمن الرمز أقل من الامتداد، الرمز بيتداخل مع اللي بعده، وده ISI. عرض النطاق المتماسك هو المدى الترددي اللي القناة بتفضل فيه شبه ثابتة: Bc ≈ 1/(5·στ). القاعدة: معدل الرمز لازم يبقى أقل من Bc، وإلا محتاج مُعادِل أو OFDM.',
    en: 'With reflections the same symbol arrives several times at different delays, which is delay spread. If a symbol is shorter than the spread it collides with the next: ISI. The coherence bandwidth is the range over which the channel stays roughly flat: Bc ≈ 1/(5·στ). The rule is that symbol rate must stay below Bc, otherwise the system needs an equaliser or OFDM.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي الامتداد 5 ميكروثانية: نطاق التماسك 40 كيلوهرتز، أقل من قناة GSM.', en: '<b>Try this:</b> set 5 µs: coherence bandwidth drops to 40 kHz, below a GSM channel.' },
  model: { ar: 'قناة بتوزيع أُسّي للامتداد ومعامل 1/5 (تعريف شائع)؛ الرقم إحصائي وليس قياسًا لقناة معينة.', en: 'An exponentially decaying delay profile with the common 1/5 factor; the figure is statistical, not a measurement of one channel.' },
  source: { label: 'Coherence bandwidth — Bc ≈ 1/(5στ)', url: 'https://en.wikipedia.org/wiki/Coherence_bandwidth' },
  ratio: 0.54,
  metrics: [
    { key: 'bc', label: { ar: 'عرض النطاق المتماسك', en: 'Coherence bandwidth' }, unit: 'kHz' },
    { key: 'rs', label: { ar: 'أقصى معدل رمز', en: 'Max symbol rate' }, unit: 'k/s' },
    { key: 'ts', label: { ar: 'أقصر زمن رمز', en: 'Shortest symbol' }, unit: 'µs' }
  ],
  controls: [
    { type: 'slider', key: 'st', label: { ar: 'الامتداد الزمني στ', en: 'Delay spread στ' }, min: 0.05, max: 5, step: 0.05, value: 1, format: function (x) { return x.toFixed(2) + ' µs'; } }
  ],
  render: function (v, s, m, api) {
    var bc = 1 / (5 * s.st * 1e-6);
    var pts = [];
    for (var x = 0.05; x <= 5; x += 0.02) pts.push([x, 1 / (5 * x * 1e-6) / 1e3]);
    v.plot({
      x: { min: 0.05, max: 5, log: true, label: { ar: 'الامتداد الزمني (ميكروثانية)', en: 'delay spread (µs)' } },
      y: { min: 10, max: 10000, log: true, label: { ar: 'عرض النطاق المتماسك (كيلوهرتز)', en: 'coherence bandwidth (kHz)' } },
      series: [{ pts: pts, color: '#37d6c2', width: 2.4 }],
      markers: [{ x: s.st, y: bc / 1e3, label: { ar: LAB.si(bc, 'Hz', 1), en: LAB.si(bc, 'Hz', 1) } }],
      hlines: [
        { y: 200, color: 'rgba(247,178,63,.6)', label: { ar: 'قناة GSM 200 kHz', en: 'GSM 200 kHz' } },
        { y: 20000, color: 'rgba(154,140,248,.6)', label: { ar: 'LTE 20 MHz', en: 'LTE 20 MHz' } }
      ]
    });
    m.bc.set((bc / 1e3).toFixed(0), 'kHz');
    m.rs.set((bc / 1000).toFixed(0), 'k/s');
    m.ts.set((1 / bc * 1e6).toFixed(1), 'µs');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('Bc ≈ 1/(5στ)') + '. البيئة متعددة المسارات بتحدد أقصى سرعة رمز ممكنة؛ ولو عايز أسرع من كده، الحل OFDM (حوامل ضيقة) أو مُعادِل.',
      '<b>Takeaway:</b> ' + LAB.fx('Bc ≈ 1/(5στ)') + '. The multipath environment caps the symbol rate; to go faster you need OFDM with narrow subcarriers or an equaliser.'));
  }
});
