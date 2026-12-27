// المحطة 17: تضمين FSK — ترددان لبتين، ومؤشر التضمين h = 2Δf/Rb،
// والإشارتان متعامدتان عند h = 0.5, 1.5, ... (MSK عند 0.5).
LAB.simple({
  num: 17, id: 'fsk', category: 'mod',
  title: { ar: 'FSK: بت واحد يعني ترددًا واحدًا', en: 'FSK: one bit, one frequency' },
  subtitle: { ar: 'التضمين والإشارة', en: 'Modulation & signals' },
  card: { ar: 'مؤشر التضمين h = 2Δf/Rb. عند 0.5 الإشارتان متعامدتان بأضيق نطاق ممكن.', en: 'The modulation index is h = 2Δf/Rb; at 0.5 the two tones are orthogonal in the narrowest band.' },
  fact: {
    ar: 'FSK بيحط البت 1 على تردد والبت 0 على تردد تاني، والقرار في المستقبل بيبقى «أنهي تردد أقوى»، مش «فيه قدرة ولا لأ» — وده اللي بيخليه أقوى من ASK في الضوضاء. المسافة بين الترددين محددة بمؤشر التضمين h = 2Δf/Rb؛ عند h=0.5 (MSK) الإشارتان متعامدتان بأقل نطاق، وعند h أكبر بيزيد النطاق والتلاشي في نفس الوقت.',
    en: 'FSK puts a 1 on one frequency and a 0 on another, and the receiver decides which tone is stronger rather than whether power exists, which makes it sturdier than ASK. The tone spacing is set by the modulation index h = 2Δf/Rb; at h = 0.5 (MSK) the tones are orthogonal in the narrowest band, and larger h buys robustness with bandwidth.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي h = 0.5 وبعدين 2.0 وقارن عرض النطاق.', en: '<b>Try this:</b> set h = 0.5 then 2.0 and compare bandwidth.' },
  model: { ar: 'الرسم بترددات مكبّرة للعرض؛ النطاق محسوب بقاعدة كارسون للتضمين الرقمي 2(Δf + Rb/2).', en: 'Frequencies are scaled up for display; bandwidth uses Carson for digital FSK, 2(Δf + Rb/2).' },
  source: { label: 'Frequency-shift keying — h = 2Δf/Rb, orthogonal at h = 0.5', url: 'https://en.wikipedia.org/wiki/Frequency-shift_keying' },
  ratio: 0.48,
  metrics: [
    { key: 'h', label: { ar: 'مؤشر التضمين h', en: 'Modulation index h' } },
    { key: 'bw', label: { ar: 'النطاق', en: 'Bandwidth' }, unit: 'kHz' },
    { key: 'sep', label: { ar: 'المسافة بين النغمتين', en: 'Tone spacing' }, unit: 'kHz' }
  ],
  controls: [
    { type: 'slider', key: 'df', label: { ar: 'الانحراف Δf', en: 'Deviation Δf' }, min: 1, max: 50, step: 1, value: 5, format: function (x) { return x + ' kHz'; } },
    { type: 'slider', key: 'rb', label: { ar: 'معدل البت', en: 'Bit rate' }, min: 1, max: 100, step: 1, value: 10, format: function (x) { return x + ' kbit/s'; } }
  ],
  render: function (v, s, m, api) {
    var bits = '1011001'.split('').map(Number);
    var Rb = s.rb * 1e3, df = s.df * 1e3, T = bits.length / Rb;
    var base = 5 * Rb, f0 = base - df, f1 = base + df;
    function bitAt(t) { return bits[Math.min(bits.length - 1, Math.floor(t * Rb))]; }
    v.wave({
      tMin: 0, tMax: T, yMin: -1.2, yMax: 1.2,
      fn: function (t) { var b = bitAt(t); return Math.cos(2 * Math.PI * (b ? f1 : f0) * t); },
      color: '#9a8cf8',
      bits: bits.map(function (b, i) { return { t0: i / Rb, t1: (i + 1) / Rb, v: b }; }),
      xLabel: { ar: 'الزمن (بتات)', en: 'time (bits)' }
    });
    var h = 2 * df / Rb, bw = 2 * (df + Rb / 2);
    v.text(api.t('البت 1 = ', 'bit 1 = ') + LAB.si(f1, 'Hz', 2) + api.t('  ·  البت 0 = ', '  ·  bit 0 = ') + LAB.si(f0, 'Hz', 2), 16, 12, { size: 10.5, color: '#9a8cf8' });
    m.h.set(h.toFixed(2), '');
    m.bw.set((bw / 1e3).toFixed(0), 'kHz');
    m.sep.set((2 * df / 1e3).toFixed(0), 'kHz');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('h = 2Δf/Rb') + '. عند h=0.5 النغمتان متعامدتان بأقل نطاق (MSK)، وزيادة h بتزيد المسافة بين النغمتين — مقاومة أعلى ونطاق أوسع.',
      '<b>Takeaway:</b> ' + LAB.fx('h = 2Δf/Rb') + '. At h = 0.5 the tones are orthogonal in the narrowest band (MSK); raising h separates them further, buying robustness with bandwidth.'));
  }
});
