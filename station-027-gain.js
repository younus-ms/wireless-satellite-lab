// المحطة 27: مكتسب الهوائي والفتحة الفعّالة — G = η(πD/λ)²، وAe = ηπD²/4،
// والعلاقة G = 4πAe/λ². الطبق الكبير على تردد عالي = مكتسب ضخم.
LAB.simple({
  num: 27, id: 'gain', category: 'antenna',
  title: { ar: 'مكتسب الهوائي: الطبق بيحوّل المساحة لمكتسب', en: 'Antenna gain: a dish turns area into gain' },
  subtitle: { ar: 'الهوائيات', en: 'Antennas' },
  card: { ar: 'طبق 1.2 متر على 12 جيجاهرتز = 42 dBi، أي 16 ألف ضعف هوائي متوازن.', en: 'A 1.2 m dish at 12 GHz gives 42 dBi, about 16,000 times an isotropic antenna.' },
  fact: {
    ar: 'مكتسب الهوائي مش «تكبير قدرة»: هو تركيز الطاقة في اتجاه واحد. علاقته بالمساحة الفيزيائية مباشرة: G = 4πAe/λ²، وللطبق الدائري G = η(πD/λ)². عشان كده نفس الطبق بيكسب أكتر على تردد أعلى (الطول الموجي أقصر)، وطبق الأقمار الصناعية الكبير مش ضروري لأنه «أقوى» لكن لأن الفتحة بتجمّع موجة أضعف بكتير.',
    en: 'Antenna gain is not amplification: it is concentration of energy in one direction, tied directly to physical area by G = 4πAe/λ², and for a circular dish G = η(πD/λ)². The same dish therefore gains more at a higher frequency, and a big satellite dish is not "stronger" but collects a much weaker wave over a larger aperture.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي القطر 1.2 م والتردد 12 جيجاهرتز، بعدين 30 جيجاهرتز — نفس الطبق، مكتسب أعلى 8 dB.', en: '<b>Try this:</b> keep 1.2 m at 12 GHz, then move to 30 GHz: same dish, 8 dB more gain.' },
  model: { ar: 'الطبق دائري بكفاءة ثابتة، والحساب على المحور الرئيسي بدون فقد إشارة أو تسريب جوانب.', en: 'A circular dish of fixed efficiency on boresight, with no feed loss or sidelobe spillover.' },
  source: { label: 'Parabolic antenna gain — G = η(πD/λ)²', url: 'https://en.wikipedia.org/wiki/Parabolic_antenna' },
  ratio: 0.54,
  metrics: [
    { key: 'g', label: { ar: 'المكتسب', en: 'Gain' }, unit: 'dBi' },
    { key: 'ae', label: { ar: 'الفتحة الفعّالة', en: 'Effective aperture' }, unit: 'm²' },
    { key: 'bw', label: { ar: 'عرض الحزمة', en: 'Beamwidth' }, unit: '°' }
  ],
  controls: [
    { type: 'slider', key: 'd', label: { ar: 'قطر الطبق', en: 'Dish diameter' }, min: 0.1, max: 5, step: 0.05, value: 1.2, format: function (x) { return x.toFixed(2) + ' m'; } },
    { type: 'slider', key: 'f', label: { ar: 'التردد', en: 'Frequency' }, min: 1, max: 30, step: 0.5, value: 12, format: function (x) { return x.toFixed(1) + ' GHz'; } },
    { type: 'slider', key: 'eta', label: { ar: 'كفاءة الطبق', en: 'Efficiency' }, min: 0.4, max: 0.75, step: 0.01, value: 0.6, format: function (x) { return (x * 100).toFixed(0) + '%'; } }
  ],
  render: function (v, s, m, api) {
    var lam = 299792458 / (s.f * 1e9);
    function G(d, lam, eta) { return eta * Math.pow(Math.PI * d / lam, 2); }
    var g = 10 * Math.log10(G(s.d, lam, s.eta));
    var series = [2, 12, 30].map(function (f, i) {
      var l = 299792458 / (f * 1e9), pts = [];
      for (var d = 0.1; d <= 5; d += 0.05) pts.push([d, 10 * Math.log10(G(d, l, s.eta))]);
      return { pts: pts, color: ['#37d6c2', '#f7b23f', '#9a8cf8'][i], width: Math.abs(f - s.f) < 0.6 ? 2.8 : 1.4, label: { ar: f + ' GHz', en: f + ' GHz' } };
    });
    v.plot({
      x: { min: 0, max: 5, label: { ar: 'قطر الطبق (متر)', en: 'dish diameter (m)' } },
      y: { min: 0, max: 60, label: { ar: 'المكتسب (dBi)', en: 'gain (dBi)' } },
      series: series,
      markers: [{ x: s.d, y: g, label: { ar: g.toFixed(1) + ' dBi', en: g.toFixed(1) + ' dBi' } }]
    });
    m.g.set(g.toFixed(1), 'dBi');
    m.ae.set((s.eta * Math.PI * s.d * s.d / 4).toFixed(2), 'm²');
    m.bw.set((70 * lam / s.d).toFixed(2), '°');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('G = η(πD/λ)²') + ' و' + LAB.fx('G = 4πAe/λ²') + '. المكتسب من المساحة والطول الموجي فقط، والتردد الأعلى بيكسب أكتر بنفس الطبق.',
      '<b>Takeaway:</b> ' + LAB.fx('G = η(πD/λ)²') + ' and ' + LAB.fx('G = 4πAe/λ²') + '. Gain comes from area and wavelength alone, and a higher frequency gains more from the same dish.'));
  }
});
