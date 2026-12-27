// المحطة 78: دوبلر في LEO — إزاحة بتتغيّر بسرعة خلال المرور، ومعدل التغيّر
// هو اللي بيصعّب المزامنة.
LAB.simple({
  num: 78, id: 'leodoppler', category: 'satlink',
  title: { ar: 'دوبلر في LEO: عشرات الكيلوهرتز في المرور', en: 'LEO Doppler: tens of kilohertz in one pass' },
  subtitle: { ar: 'الوصلة المتحركة', en: 'Mobile link' },
  card: { ar: 'قمر على 550 كم و2 جيجاهرتز: إزاحة 36 كيلوهرتز، ومعدل تغيّر 100 هرتز/ثانية.', en: 'A 550 km satellite at 2 GHz shifts 36 kHz with a rate near 100 Hz per second.' },
  fact: {
    ar: 'القمر المنخفض بيمر بسرعة 7.7 كم/ث، فتردده بيبان أعلى وهو مقبل وأقل وهو مدبر. الإزاحة = سرعة الاقتراب × التردد ÷ سرعة الضوء، وأقصاها عند الأفق (سرعة اقتراب كاملة) وتقترب من الصفر فوق الرأس. المشكلة إن الإزاحة بتتغيّر بسرعة، فلازم المستقبل يعدّل تردده أثناء المرور (Doppler correction) وإلا الرمز بيدخل في الحامل المجاور.',
    en: 'A low satellite moves at 7.7 km/s, so its frequency appears higher while approaching and lower while receding. Shift equals closing speed times frequency over the speed of light, largest at the horizon and near zero overhead. Because the shift changes fast, the receiver must correct frequency during the pass or symbols drift into the neighbouring carrier.'
  },
  tryThis: { ar: '<b>جرّب:</b> اطلع التردد لـ 12 جيجاهرتز: الإزاحة توصل 216 كيلوهرتز.', en: '<b>Try this:</b> raise the frequency to 12 GHz and the shift reaches 216 kHz.' },
  model: { ar: 'مرور في السمت وسرعة مدارية ثابتة؛ معدل التغيّر تقديري من هندسة المرور.', en: 'A zenith pass at constant orbital speed; the rate of change is estimated from pass geometry.' },
  source: { label: 'Doppler shift in LEO satellite passes', url: 'https://en.wikipedia.org/wiki/Doppler_effect' },
  ratio: 0.54,
  metrics: [
    { key: 'fd', label: { ar: 'أقصى إزاحة', en: 'Max shift' }, unit: 'kHz' },
    { key: 'rate', label: { ar: 'معدل التغيّر', en: 'Rate of change' }, unit: 'Hz/s' },
    { key: 'span', label: { ar: 'مدى الإزاحة في المرور', en: 'Swing per pass' }, unit: 'kHz' }
  ],
  controls: [
    { type: 'slider', key: 'alt', label: { ar: 'الارتفاع', en: 'Altitude' }, min: 300, max: 2000, step: 10, value: 550, format: function (x) { return LAB.fmt(x) + ' km'; } },
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 0.1, max: 30, step: 0.1, value: 2, format: function (x) { return x.toFixed(1) + ' GHz'; } }
  ],
  render: function (v, s, m, api) {
    var MU = 398600.4418, RE = 6371, r = RE + s.alt;
    var vel = Math.sqrt(MU / r);
    var fd = vel * 1000 * s.f * 1e9 / 299792458;
    var T = 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / MU);
    var rate = fd / (T * 0.15);
    var series = [0.4, 2, 12].map(function (f, i) {
      var pts = [];
      for (var a = 300; a <= 2000; a += 20) {
        var vv = Math.sqrt(MU / (RE + a));
        pts.push([a, vv * 1000 * f * 1e9 / 299792458 / 1000]);
      }
      return { pts: pts, color: ['#37d6c2', '#f7b23f', '#9a8cf8'][i], width: Math.abs(f - s.f) < 0.1 ? 2.8 : 1.4, label: { ar: f + ' GHz', en: f + ' GHz' } };
    });
    v.plot({
      x: { min: 300, max: 2000, label: { ar: 'الارتفاع (كم)', en: 'altitude (km)' } },
      y: { min: 0, max: 260, label: { ar: 'أقصى إزاحة (كيلوهرتز)', en: 'max shift (kHz)' } },
      series: series,
      markers: [{ x: s.alt, y: fd / 1000, label: { ar: (fd / 1000).toFixed(1) + ' kHz', en: (fd / 1000).toFixed(1) + ' kHz' } }]
    });
    m.fd.set((fd / 1000).toFixed(1), 'kHz');
    m.rate.set(rate.toFixed(0), 'Hz/s');
    m.span.set((2 * fd / 1000).toFixed(1), 'kHz');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('fd = v·f/c') + '. في LEO الإزاحة بالكيلوهرتزات وبتتغيّر خلال دقائق، فلازم تصحيح دوبلر مستمر — وده مش موجود في GEO لأن القمر ثابت.',
      '<b>Takeaway:</b> ' + LAB.fx('fd = v·f/c') + '. In LEO the shift is tens of kilohertz and changes within minutes, so continuous Doppler correction is required, unlike a fixed geostationary satellite.'));
  }
});
