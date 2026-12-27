// المحطة 67: نطاقات الأقمار الصناعية — L/S/C/X/Ku/Ka: الاستخدام،
// حساسية المطر، وحجم الهوائي المطلوب.
LAB.simple({
  num: 67, id: 'bands', category: 'satlink',
  title: { ar: 'نطاقات الأقمار: من L للملاحة لـ Ka للإنترنت', en: 'Satellite bands: L for navigation, Ka for internet' },
  subtitle: { ar: 'وصلة القمر', en: 'Satellite link' },
  card: { ar: 'L مستقر في المطر ومحتاج هوائي كبير، وKa بيدي نطاق واسع لكن بيموت في المطر.', en: 'L survives rain but needs a big antenna; Ka gives wide bandwidth and dies in rain.' },
  fact: {
    ar: 'كل نطاق مقايضة: التردد المنخفض (L وS) بيمر من المطر والسحاب ومن جوه المباني، فبيستخدم للملاحة والهواتف الفضائية، لكن الطول الموجي الكبير بيحتاج هوائيات كبيرة ومفيش نطاق واسع. التردد العالي (Ku وKa) بيدي نطاقات عريضة وهوائيات صغيرة، لكن بيعاني من المطر وامتصاص الأكسجين. النتيجة: النطاقات العالية للإنترنت والبث، والمنخفضة للملاحة والاتصال المتحرك.',
    en: 'Every band is a trade: low frequencies (L and S) pass through rain, cloud and even walls, so they serve navigation and satellite phones, but their long wavelengths need big antennas and offer little bandwidth. High frequencies (Ku and Ka) give wide channels and small dishes but suffer rain and oxygen absorption. So high bands carry internet and broadcast, low bands carry navigation and mobile links.'
  },
  tryThis: { ar: '<b>جرّب:</b> بدّل بين L وKa وقارن الفقد والطول الموجي وحساسية المطر.', en: '<b>Try this:</b> switch L to Ka and compare loss, wavelength and rain sensitivity.' },
  model: { ar: 'قيم تمثيلية لكل نطاق من جداول ITU؛ الفقد محسوب على مسافة ثابتة، وحساسية المطر وصفية من جداول النماذج.', en: 'Representative values per band from ITU tables; loss is computed at geostationary distance and rain sensitivity is described from model tables.' },
  source: { label: 'ITU frequency bands for satellite services (L/S/C/X/Ku/Ka)', url: 'https://en.wikipedia.org/wiki/Satellite_frequency_bands' },
  ratio: 0.52,
  metrics: [
    { key: 'f', label: { ar: 'التردد', en: 'Frequency' }, unit: 'GHz' },
    { key: 'lam', label: { ar: 'الطول الموجي', en: 'Wavelength' }, unit: 'cm' },
    { key: 'l', label: { ar: 'الفقد عند GEO', en: 'Loss at GEO' }, unit: 'dB' }
  ],
  controls: [
    { type: 'seg', key: 'b', label: { ar: 'النطاق', en: 'Band' }, value: 'Ku', options: [{ value: 'L', label: { ar: 'L', en: 'L' } }, { value: 'S', label: { ar: 'S', en: 'S' } }, { value: 'C', label: { ar: 'C', en: 'C' } }, { value: 'X', label: { ar: 'X', en: 'X' } }, { value: 'Ku', label: { ar: 'Ku', en: 'Ku' } }, { value: 'Ka', label: { ar: 'Ka', en: 'Ka' } }] }
  ],
  render: function (v, s, m, api) {
    var B = {
      L: { f: 1.6, use: { ar: 'ملاحة وهواتف فضائية', en: 'navigation, satphones' }, rain: { ar: 'ضعيفة', en: 'low' } },
      S: { f: 2.5, use: { ar: 'بث ومحمول', en: 'broadcast, mobile' }, rain: { ar: 'ضعيفة', en: 'low' } },
      C: { f: 6, use: { ar: 'بث وتغذية', en: 'broadcast, feeds' }, rain: { ar: 'متوسطة', en: 'moderate' } },
      X: { f: 9, use: { ar: 'عسكري', en: 'military' }, rain: { ar: 'متوسطة', en: 'moderate' } },
      Ku: { f: 13, use: { ar: 'بث وإنترنت VSAT', en: 'broadcast, VSAT' }, rain: { ar: 'عالية', en: 'high' } },
      Ka: { f: 25, use: { ar: 'إنترنت عريض', en: 'broadband internet' }, rain: { ar: 'عالية جدًا', en: 'very high' } }
    };
    var cur = B[s.b];
    var lam = 0.299792458 / cur.f;
    var L = 20 * Math.log10(35786000) + 20 * Math.log10(cur.f * 1e9) - 147.55;
    var rows = [
      [api.t('التردد', 'Frequency'), cur.f.toFixed(1) + ' GHz'],
      [api.t('الطول الموجي', 'Wavelength'), (lam * 100).toFixed(1) + ' cm'],
      [api.t('الاستخدام', 'Typical use'), api.t(cur.use.ar, cur.use.en)],
      [api.t('حساسية المطر', 'Rain sensitivity'), api.t(cur.rain.ar, cur.rain.en)],
      [api.t('الفقد عند GEO', 'Loss at GEO'), L.toFixed(0) + ' dB'],
      [api.t('هوائي بطبق 1 م', 'Gain of 1 m dish'), (10 * Math.log10(0.6 * Math.pow(Math.PI / lam, 2))).toFixed(1) + ' dBi']
    ];
    v.scene(function (ctx) {
      rows.forEach(function (r, i) {
        var y = 34 + i * 34;
        ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.02)' : 'transparent';
        ctx.fillRect(16, y - 18, v.W - 32, 30);
        v.text(r[0], 24, y, { size: 11.5, color: 'rgba(160,185,215,.9)' });
        v.text(r[1], v.W - 24, y, { align: 'right', size: 12.5, color: i === 2 ? '#f7b23f' : '#37d6c2', weight: '700' });
      });
      v.text('band ' + s.b, v.W / 2, 16, { align: 'center', size: 13, color: '#f7b23f', weight: '800' });
    });
    m.f.set(cur.f.toFixed(1), 'GHz');
    m.lam.set((lam * 100).toFixed(1), 'cm');
    m.l.set(L.toFixed(0), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> النطاق المنخفض = استقرار ومطر أقل وهوائي أكبر؛ النطاق العالي = نطاق أوسع وطبق أصغر ومطر أشد. كل نظام بيختار حسب الخدمة مش حسب «الأفضل».',
      '<b>Takeaway:</b> Low bands mean stability and small rain loss at the cost of big antennas; high bands mean wide channels and small dishes with severe rain loss. Each system picks by service, not by "best".'));
  }
});
