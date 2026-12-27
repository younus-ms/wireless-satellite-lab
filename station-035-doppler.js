// المحطة 35: إزاحة دوبلر — fd = v·f·cosθ/c، وزمن التماسك Tc ≈ 0.423/fd.
LAB.simple({
  num: 35, id: 'doppler', category: 'antenna',
  title: { ar: 'دوبلر: الحركة بتغيّر التردد', en: 'Doppler: motion shifts the frequency' },
  subtitle: { ar: 'الانتشار', en: 'Propagation' },
  card: { ar: '100 كم/س على 2.6 جيجاهرتز = 240 هرتز إزاحة، وزمن تماسك 1.8 مللي ثانية.', en: '100 km/h at 2.6 GHz gives 240 Hz of shift and 1.8 ms of coherence time.' },
  fact: {
    ar: 'لما المستقبل يتحرك ناحية المُرسِل، الموجات بتوصل أسرع شوية فترددها بيزيد — والعكس. الإزاحة = سرعة×تردد×جيب تمام الزاوية ÷ سرعة الضوء. المشكلة مش الإزاحة نفسها، لكن تغيّرها السريع: زمن التماسك (المدة اللي القناة بتفضل فيها ثابتة تقريبًا) ≈ 0.423÷أقصى إزاحة. لو الرمز أطول من الزمن ده، القناة بتتغيّر جوه الرمز وبيحتاج تقدير قناة أسرع.',
    en: 'A receiver moving toward the transmitter sees a slightly higher frequency, and away a lower one: shift = speed × frequency × cos(angle) ÷ speed of light. The shift itself is not the problem, its rate of change is: the coherence time, over which the channel stays roughly constant, is about 0.423 ÷ maximum shift. If a symbol lasts longer than that, the channel changes inside the symbol and channel estimation must keep up.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي التردد 28 جيجاهرتز وسرعة 100 كم/س — الإزاحة توصل 2.6 كيلوهرتز.', en: '<b>Try this:</b> 28 GHz at 100 km/h gives a 2.6 kHz shift.' },
  model: { ar: 'سرعة ثابتة وزاوية ثابتة، ومسار مباشر واحد؛ زمن التماسك مأخوذ بالتقريب 0.423/fd (تعريف Jakes).', en: 'Constant speed and angle on a single direct path; coherence time uses the 0.423/fd approximation (Jakes definition).' },
  source: { label: 'Doppler shift — fd = v·f·cosθ/c', url: 'https://en.wikipedia.org/wiki/Doppler_effect' },
  ratio: 0.54,
  metrics: [
    { key: 'fd', label: { ar: 'إزاحة دوبلر', en: 'Doppler shift' }, unit: 'Hz' },
    { key: 'tc', label: { ar: 'زمن التماسك', en: 'Coherence time' }, unit: 'ms' },
    { key: 'rate', label: { ar: 'أقصى معدل رمز', en: 'Max symbol rate' }, unit: 'k/s' }
  ],
  controls: [
    { type: 'slider', key: 'v', label: { ar: 'السرعة', en: 'Speed' }, min: 0, max: 150, step: 1, value: 100, format: function (x) { return x + ' km/h'; } },
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 0.1, max: 30, step: 0.1, value: 2.6, format: function (x) { return x.toFixed(1) + ' GHz'; } },
    { type: 'slider', key: 'a', label: { ar: 'زاوية الحركة', en: 'Motion angle' }, min: 0, max: 90, step: 1, value: 0, format: function (x) { return x + '°'; } }
  ],
  render: function (v, s, m, api) {
    var vms = s.v / 3.6;
    function fd(vv, f) { return vv * f * 1e9 * Math.cos(s.a * Math.PI / 180) / 299792458; }
    var f0 = fd(vms, s.f);
    var series = [0.9, 2.6, 12].map(function (f, i) {
      var pts = [];
      for (var vv = 0; vv <= 150; vv += 1) pts.push([vv, fd(vv / 3.6, f)]);
      return { pts: pts, color: ['#37d6c2', '#f7b23f', '#9a8cf8'][i], width: Math.abs(f - s.f) < 0.1 ? 2.8 : 1.4, label: { ar: f + ' GHz', en: f + ' GHz' } };
    });
    v.plot({
      x: { min: 0, max: 150, label: { ar: 'السرعة (كم/س)', en: 'speed (km/h)' } },
      y: { min: 0, max: 4000, label: { ar: 'إزاحة دوبلر (هرتز)', en: 'Doppler shift (Hz)' } },
      series: series,
      markers: [{ x: s.v, y: f0, label: { ar: LAB.si(f0, 'Hz', 0), en: LAB.si(f0, 'Hz', 0) } }]
    });
    var tc = f0 > 0 ? 0.423 / f0 : Infinity;
    m.fd.set(f0 >= 1000 ? LAB.si(f0, 'Hz', 2) : f0.toFixed(0), 'Hz');
    m.tc.set(isFinite(tc) ? (tc * 1000).toFixed(2) : '∞', 'ms');
    m.rate.set(isFinite(tc) ? (1 / tc / 1000).toFixed(1) : '∞', 'k/s');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('fd = v·f·cosθ/c') + ' و' + LAB.fx('Tc ≈ 0.423/fd') + '. التردد العالي والسرعة العالية بيقصّروا زمن التماسك، وده اللي بيحدد سرعة تقدير القناة في 5G وواي فاي.',
      '<b>Takeaway:</b> ' + LAB.fx('fd = v·f·cosθ/c') + ' and ' + LAB.fx('Tc ≈ 0.423/fd') + '. High frequency and high speed shorten coherence time, and that sets how fast channel estimation must run in 5G and Wi-Fi.'));
  }
});
