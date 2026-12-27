// المحطة 66: فقد المسار على مسافة القمر الصناعي — نفس معادلة Friis لكن
// على 36,000 كم، والنتيجة توضّح ليه الأطباق كبيرة.
LAB.simple({
  num: 66, id: 'satfspl', category: 'satlink',
  title: { ar: 'فقد المسار من الأرض للقمر', en: 'Path loss from ground to satellite' },
  subtitle: { ar: 'وصلة القمر', en: 'Satellite link' },
  card: { ar: 'على 12 جيجاهرتز و36,000 كم: 205 dB. ولهذا الطبق الكبير مش رفاهية.', en: 'At 12 GHz over 36,000 km: 205 dB, which is why the big dish is not a luxury.' },
  fact: {
    ar: 'نفس معادلة الفضاء الحر، لكن المسافة 36 ألف كيلومتر: 20 لوغاريتم المسافة لوحدها بيضيف 150 dB، والتردد بيضيف 60 dB أخرى. النتيجة إن الوصلة لازم تعوّض 200 dB بحدود: قدرة عالية، مكتسب عالي، وحساسية عالية — والتلاتة مكلفة في القمر. عشان كده الترددات والمسافات بتختار بعناية، والهوائيات الاتجاهية هي القاعدة.',
    en: 'The same free-space formula, but over 36,000 km: the distance term alone adds 150 dB and the frequency another 60. The link must recover about 200 dB from a combination of high power, high gain and high sensitivity, all of which cost money on a satellite. That is why bands, orbits and directional antennas are chosen with such care.'
  },
  tryThis: { ar: '<b>جرّب:</b> بدّل من L إلى Ka وشوف الفقد بيزيد 15 dB تقريبًا.', en: '<b>Try this:</b> switch from L to Ka and watch loss grow by about 15 dB.' },
  model: { ar: 'مسار حر بدون امتصاص جوي أو مطر؛ المسافة ثابتة (مدار ثابت).', en: 'A clear path with no atmospheric or rain loss; the distance is fixed (geostationary).' },
  source: { label: 'Free-space loss at geostationary distance', url: 'https://en.wikipedia.org/wiki/Free-space_path_loss' },
  ratio: 0.5,
  metrics: [
    { key: 'l', label: { ar: 'الفقد', en: 'Path loss' }, unit: 'dB' },
    { key: 'd', label: { ar: 'المسافة', en: 'Distance' }, unit: 'km' },
    { key: 't', label: { ar: 'التأخير', en: 'One-way delay' }, unit: 'ms' }
  ],
  controls: [
    { type: 'seg', key: 'b', label: { ar: 'النطاق', en: 'Band' }, value: 12, options: [{ value: 1.6, label: { ar: 'L 1.6', en: 'L 1.6' } }, { value: 4, label: { ar: 'C 4', en: 'C 4' } }, { value: 8, label: { ar: 'X 8', en: 'X 8' } }, { value: 12, label: { ar: 'Ku 12', en: 'Ku 12' } }, { value: 20, label: { ar: 'Ka 20', en: 'Ka 20' } }, { value: 30, label: { ar: 'Ka 30', en: 'Ka 30' } }] },
    { type: 'slider', key: 'alt', label: { ar: 'ارتفاع المدار', en: 'Orbit altitude' }, min: 550, max: 35786, step: 50, value: 35786, format: function (x) { return LAB.fmt(x) + ' km'; } }
  ],
  render: function (v, s, m, api) {
    var d = s.alt + 6371;
    function fspl(f, dd) { return 20 * Math.log10(dd) + 20 * Math.log10(f * 1e9) - 147.55; }
    var L = fspl(s.b, d * 1000);
    var bands = [1.6, 4, 8, 12, 20, 30];
    v.bars({
      labels: bands.map(function (b) { return { ar: b + ' GHz', en: b + ' GHz' }; }),
      values: bands.map(function (b) { return fspl(b, d * 1000); }),
      max: 230, min: 150,
      colors: bands.map(function (b) { return b === s.b ? '#f7b23f' : 'rgba(55,214,194,.55)'; }),
      valueFmt: function (val) { return val.toFixed(0); }
    });
    v.text(api.t('الفقد (dB) عند ', 'loss (dB) at ') + LAB.fmt(s.alt) + ' km', v.W / 2, v.H - 8, { align: 'center', size: 10.5 });
    m.l.set(L.toFixed(1), 'dB');
    m.d.set(LAB.fmt(d), 'km');
    m.t.set((d / 299792.458 * 1000).toFixed(1), 'ms');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('FSPL = 20log10(d) + 20log10(f) + 32.45') + '. على مسافة القمر الفقد 200 dB تقريبًا، فالمكتسب العالي والتردد المنخفض بيوفروا عشرات الديسيبل.',
      '<b>Takeaway:</b> ' + LAB.fx('FSPL = 20log10(d) + 20log10(f) + 32.45') + '. At satellite distance loss is about 200 dB, so high gain and lower frequency each save tens of decibels.'));
  }
});
