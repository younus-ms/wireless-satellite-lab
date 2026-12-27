// المحطة 16: تضمين ASK/OOK — بت واحد لكل رمز، والنطاق الرئيسي ≈ 2×معدل البت.
LAB.simple({
  num: 16, id: 'ask', category: 'mod',
  title: { ar: 'ASK/OOK: أبسط تضمين رقمي — يوجد أو لا يوجد', en: 'ASK/OOK: the simplest digital modulation, on or off' },
  subtitle: { ar: 'التضمين والإشارة', en: 'Modulation & signals' },
  card: { ar: 'بت واحد لكل رمز، ونطاق النبضة الرئيسي ضعف معدل البت: 100 كيلوبت تحتاج 200 كيلوهرتز.', en: 'One bit per symbol and a main-lobe width of twice the bit rate: 100 kbit/s needs 200 kHz.' },
  fact: {
    ar: 'في OOK الحامل بيشتغل للبت 1 ويقف للبت 0. هو أسهل تضمين تنفيذًا (مفتاح تشغيل) لكنه الأسوأ في مقاومة الضوضاء: القرار بيتخد بقدرة موجودة أو غير موجودة، فأي ضوضاء قريبة من المستوى بتقلب البت. النبضات المستطيلة نطاقها الرئيسي من الصفر لعرض النطاق المكافئ، وأول صفر في الطيف عند معدل البت، وعشان كده النطاق المحسوب ≈ ضعف المعدل.',
    en: 'In OOK the carrier is on for a 1 and off for a 0. It is the easiest modulation to build (a switch) and the worst against noise: the decision is presence or absence of power, so noise near the threshold flips bits. Rectangular pulses have a sinc spectrum with its first null at the bit rate, so the occupied bandwidth is about twice the rate.'
  },
  tryThis: { ar: '<b>جرّب:</b> غيّر معدل البت وشوف النبضة بتبقى أضيق والنطاق بيكبر.', en: '<b>Try this:</b> raise the bit rate and watch the pulses narrow as the bandwidth grows.' },
  model: { ar: 'الرسم بتردد حامل = 4×معدل البت ليبان الشكل؛ النطاق المحسوب هو العرض بين أول صفرين (2×Rb).', en: 'The drawn carrier is 4× the bit rate for visibility; the computed bandwidth is the main-lobe width, 2×Rb.' },
  source: { label: 'On–off keying — main-lobe bandwidth ≈ 2·Rb', url: 'https://en.wikipedia.org/wiki/On%E2%80%93off_keying' },
  ratio: 0.48,
  metrics: [
    { key: 't', label: { ar: 'زمن البت', en: 'Bit period' }, unit: 'µs' },
    { key: 'bw', label: { ar: 'النطاق الرئيسي', en: 'Main-lobe bandwidth' }, unit: 'kHz' },
    { key: 'se', label: { ar: 'الكفاءة الطيفية', en: 'Spectral efficiency' }, unit: 'bit/s/Hz' }
  ],
  controls: [
    { type: 'slider', key: 'rb', label: { ar: 'معدل البت', en: 'Bit rate' }, min: 1, max: 100, step: 1, value: 10, format: function (x) { return x + ' kbit/s'; } }
  ],
  render: function (v, s, m, api) {
    var bits = '1011001010'.split('').map(Number);
    var Rb = s.rb * 1e3, T = bits.length / Rb, fc = 4 * Rb;
    function bitAt(t) { return bits[Math.min(bits.length - 1, Math.floor(t * Rb))]; }
    v.wave({
      tMin: 0, tMax: T, yMin: -1.25, yMax: 1.25,
      fn: function (t) { return bitAt(t) * Math.cos(2 * Math.PI * fc * t); },
      color: '#37d6c2',
      bits: bits.map(function (b, i) { return { t0: i / Rb, t1: (i + 1) / Rb, v: b }; }),
      xLabel: { ar: 'الزمن (بتات)', en: 'time (bits)' }
    });
    v.text(api.t('حامل 4×Rb للعرض', 'carrier drawn at 4×Rb'), 16, 12, { size: 10.5 });
    m.t.set((1 / Rb * 1e6).toFixed(1), 'µs');
    m.bw.set((2 * Rb / 1e3).toFixed(0), 'kHz');
    m.se.set((Rb / (2 * Rb)).toFixed(2), 'bit/s/Hz');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> OOK بيحمل بت واحد لكل رمز بكفاءة طيفية 0.5 بت/هرتز، وقراره بيعتمد على وجود القدرة فقط — بسيط ورخيص وهشّ في الضوضاء.',
      '<b>Takeaway:</b> OOK carries one bit per symbol at 0.5 bit/s/Hz, and its decision rests on whether power is present at all: simple, cheap and fragile.'));
  }
});
