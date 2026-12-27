// المحطة 1: الطيف الكهرومغناطيسي — العلاقة بين التردد والطول الموجي وطاقة الفوتون،
// وأسماء نطاقات الاتحاد الدولي للاتصالات (ITU). كل الأرقام من c وh الحقيقيين.
LAB.simple({
  num: 1, id: 'spectrum', category: 'rf',
  title: { ar: 'الطيف الكهرومغناطيسي: من 10 كيلوهرتز إلى 300 جيجاهرتز', en: 'The radio spectrum: 10 kHz to 300 GHz' },
  subtitle: { ar: 'الطيف والنطاقات', en: 'Spectrum & bands' },
  card: { ar: 'التردد والطول الموجي وجهًا لوجه: كل ما تعلّي التردد يقصر الموجة وتزيد طاقة الفوتون.', en: 'Frequency against wavelength: raise the frequency and the wave shortens while the photon gains energy.' },
  fact: {
    ar: 'الموجة الكهرومغناطيسية بتسافر بسرعة الضوء، فالطول الموجي = سرعة الضوء ÷ التردد. 100 ميجاهرتز (محطة FM) طولها الموجي 3 متر، و2.4 جيجاهرتز (واي فاي) 12.5 سنتيمتر، و28 جيجاهرتز (5G) حوالي سنتيمتر. وطاقة الفوتون بتزيد مع التردد بنسبة مباشرة (E = hf)، وعشان كده الأشعة فوق البنفسجية مؤذية والموجات الراديوية مش كده: الفرق في الطاقة مش في «القوة».',
    en: 'A radio wave travels at the speed of light, so wavelength is c divided by frequency: 100 MHz (an FM station) is 3 m long, 2.4 GHz (Wi-Fi) is 12.5 cm, 28 GHz (5G) is about 1 cm. Photon energy rises in direct proportion to frequency (E = hf), which is why ultraviolet harms tissue and radio does not: the difference is energy per photon, not "strength".'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك المؤشر من نطاق HF لـ EHF وشوف الطول الموجي بينزل من عشرات الأمتار لمليمترات.',
    en: '<b>Try this:</b> slide from HF up to EHF and watch the wavelength fall from tens of metres to millimetres.'
  },
  model: {
    ar: 'النطاقات مرسومة على محور لوغاريتمي، وعرض كل نطاق على الشاشة نسبي وليس مقياس رسم حقيقي. أسماء النطاقات هي تقسيم ITU، وحدودها مكتوبة في SOURCES.md.',
    en: 'The bands sit on a logarithmic axis and each band’s width on screen is proportional, not to scale. Band names follow the ITU division; the exact edges are listed in SOURCES.md.'
  },
  source: { label: 'ITU Radio Regulations, Article 2 (frequency bands) · c = 299,792,458 m/s', url: 'https://en.wikipedia.org/wiki/Radio_spectrum' },
  ratio: 0.46,
  metrics: [
    { key: 'lam', label: { ar: 'الطول الموجي', en: 'Wavelength' }, unit: 'm' },
    { key: 'ev', label: { ar: 'طاقة الفوتون', en: 'Photon energy' }, unit: 'eV' },
    { key: 'k', label: { ar: 'عدد الموجات في المتر', en: 'Waves per metre' } }
  ],
  controls: [
    {
      type: 'slider', key: 'e', label: { ar: 'التردد', en: 'Frequency' }, min: 4, max: 11.48, step: 0.01, value: 8,
      format: function (x) { return LAB.si(Math.pow(10, x), 'Hz', 1); }
    }
  ],
  render: function (v, s, m, api) {
    var C = 299792458, H = 4.135667696e-15;
    var f = Math.pow(10, s.e);
    var lam = C / f, ev = H * f;
    var B = [
      { from: 3e3, to: 3e4, name: 'VLF', ar: 'طويل جدًا' },
      { from: 3e4, to: 3e5, name: 'LF', ar: 'طويل' },
      { from: 3e5, to: 3e6, name: 'MF', ar: 'متوسط' },
      { from: 3e6, to: 3e7, name: 'HF', ar: 'قصير' },
      { from: 3e7, to: 3e8, name: 'VHF', ar: 'جدًا قصير' },
      { from: 3e8, to: 3e9, name: 'UHF', ar: 'فوق العالي' },
      { from: 3e9, to: 3e10, name: 'SHF', ar: 'عالي جدًا' },
      { from: 3e10, to: 3e11, name: 'EHF', ar: 'عالي للغاية' }
    ];
    var cur = B.filter(function (b) { return f >= b.from && f < b.to; })[0] || B[B.length - 1];
    v.band({
      fmin: 1e4, fmax: 3e11,
      bands: B.map(function (b) { return { from: b.from, to: b.to, label: b.name, color: b.name === cur.name ? '#f7b23f' : '#37d6c2' }; }),
      marker: { f: f, label: LAB.si(f, 'Hz', 1) }
    });
    v.text('λ = ' + LAB.si(lam, 'm', 2), 16, 22, { size: 16, color: '#37d6c2', weight: '800' });
    v.text('E = ' + LAB.si(ev, 'eV', 2) + '  = h·f', 16, 42, { size: 12.5, color: '#9a8cf8' });
    v.text(api.t('النطاق', 'Band') + ': ' + cur.name + ' — ' + api.t(cur.ar, cur.name), v.W - 16, 26, { align: 'right', size: 15, color: '#f7b23f', weight: '800' });
    var ax0 = 1e-3, ax1 = 1e5, bx = 42, bw = v.W - 84, by = v.H * 0.76;
    function X(x) { return bx + (Math.log10(Math.max(x, ax0)) - Math.log10(ax0)) / (Math.log10(ax1) - Math.log10(ax0)) * bw; }
    v.scene(function (ctx) {
      v.text(api.t('الطول الموجي مقابل أحجام نعرفها', 'wavelength against everyday sizes'), bx, by - 36, { size: 11 });
      ctx.strokeStyle = 'rgba(120,160,200,.45)'; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + bw, by); ctx.stroke();
      [[1e-3, '1 mm'], [0.15, '15 cm'], [1.7, '1.7 m'], [10, '10 m'], [100, '100 m'], [1e3, '1 km'], [1e4, '10 km']].forEach(function (o) {
        var x = X(o[0]);
        ctx.strokeStyle = 'rgba(150,175,205,.55)'; ctx.beginPath(); ctx.moveTo(x, by - 5); ctx.lineTo(x, by + 5); ctx.stroke();
        v.text(o[1], x, by + 20, { align: 'center', size: 9.5, mono: true });
      });
      var x = X(lam);
      ctx.fillStyle = '#37d6c2'; ctx.beginPath(); ctx.arc(x, by, 6, 0, 6.283); ctx.fill();
      ctx.strokeStyle = 'rgba(55,214,194,.5)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, by - 6); ctx.lineTo(x, by - 26); ctx.stroke();
      v.text('λ = ' + LAB.si(lam, 'm', 2), LAB.clamp(x, bx + 45, bx + bw - 45), by - 30, { align: 'center', size: 13, color: '#37d6c2', weight: '800' });
    });
    m.lam.set(LAB.si(lam, 'm', 2), '');
    m.ev.set(LAB.si(ev, 'eV', 2), '');
    m.k.set(LAB.fmt(1 / lam, 2), '/m');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التردد والطول الموجي وجهان لكمية واحدة: ' + LAB.fx('λ·f = c') + '. النطاق بيحدد حجم الهوائي وطريقة الانتشار، وطاقة الفوتون هي اللي بتفرّق بين موجات الراديو والإشعاع المؤيّن.',
      '<b>Takeaway:</b> Frequency and wavelength are two faces of one quantity, ' + LAB.fx('λ·f = c') + '. The band sets antenna size and how the wave propagates; photon energy is what separates radio from ionizing radiation.'));
  }
});
