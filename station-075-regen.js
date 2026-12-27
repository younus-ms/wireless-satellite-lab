// المحطة 75: التكرار الشفاف (bent-pipe) مقابل المعالج (regenerative) —
// الضوضاء بتتراكم في الأول وبتتصفّر في التاني.
LAB.simple({
  num: 75, id: 'regen', category: 'satlink',
  title: { ar: 'شفاف ولا معالج؟ تراكم الضوضاء', en: 'Bent-pipe or regenerative? Noise accumulation' },
  subtitle: { ar: 'الحمولة', en: 'Payload' },
  card: { ar: 'بوصلة نزول 15 dB وصعود 15 dB: الشفاف بيدي 12 dB، والمعالج بيحافظ على الأفضل.', en: 'With 15 dB up and 15 dB down, bent-pipe gives 12 dB while a regenerative payload keeps the better link.' },
  fact: {
    ar: 'القمر الشفاف (bent-pipe) بيحوّل التردد ويكبّر فقط، فالضوضاء بتتجمع على الوصلتين: 1/CN = 1/CN_up + 1/CN_down. القمر المعالج بيفكّ التضمين ويعيده، فالضوضاء بتتصفّر عند القمر وكل وصلة بتتعامل لوحدها. الميزة للشفاف: بساطة وتأخير أقل، وللمعالج: كفاءة أعلى ومرونة في التوجيه — وده اللي بتستخدمه أقمار الإنترنت الحديثة.',
    en: 'A transparent bent-pipe satellite only translates frequency and amplifies, so noise from both hops accumulates: 1/CN = 1/CN_up + 1/CN_down. A regenerative payload demodulates and re-modulates, resetting the noise so each hop stands alone. Bent-pipe is simpler with less delay; regenerative is more efficient and flexible, which is what modern internet constellations use.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي وصلة الصعود ضعيفة (10 dB) وشوف الفرق بين النظامين.', en: '<b>Try this:</b> make the uplink weak (10 dB) and compare the two payloads.' },
  model: { ar: 'حساب ضوضاء تراكمي فقط؛ بدون فقد تنفيذ أو ترميز قناة.', en: 'Noise accumulation only, with no implementation loss or channel coding.' },
  source: { label: 'Transparent vs regenerative satellite payloads', url: 'https://en.wikipedia.org/wiki/Communications_satellite' },
  ratio: 0.5,
  metrics: [
    { key: 'bp', label: { ar: 'الشفاف', en: 'Bent-pipe' }, unit: 'dB' },
    { key: 'rg', label: { ar: 'المعالج', en: 'Regenerative' }, unit: 'dB' },
    { key: 'd', label: { ar: 'الفرق', en: 'Gain' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'up', label: { ar: 'C/N الصعود', en: 'Uplink C/N' }, min: 8, max: 30, step: 0.5, value: 15, format: function (x) { return x.toFixed(1) + ' dB'; } },
    { type: 'slider', key: 'dn', label: { ar: 'C/N النزول', en: 'Downlink C/N' }, min: 8, max: 30, step: 0.5, value: 15, format: function (x) { return x.toFixed(1) + ' dB'; } }
  ],
  render: function (v, s, m, api) {
    var bp = 10 * Math.log10(1 / (Math.pow(10, -s.up / 10) + Math.pow(10, -s.dn / 10)));
    var rg = Math.min(s.up, s.dn);
    var upPts = [], dnPts = [], bpPts = [], rgPts = [];
    for (var u = 8; u <= 30; u += 0.5) {
      upPts.push([u, s.dn]);
      bpPts.push([u, 10 * Math.log10(1 / (Math.pow(10, -u / 10) + Math.pow(10, -s.dn / 10)))]);
      rgPts.push([u, Math.min(u, s.dn)]);
    }
    v.plot({
      x: { min: 8, max: 30, label: { ar: 'C/N الصعود (dB)', en: 'uplink C/N (dB)' } },
      y: { min: 0, max: 30, label: { ar: 'C/N الكلي (dB)', en: 'end-to-end C/N (dB)' } },
      series: [
        { pts: bpPts, color: '#f7b23f', width: 2.4, label: { ar: 'شفاف', en: 'bent-pipe' } },
        { pts: rgPts, color: '#5bd97a', width: 2.4, label: { ar: 'معالج', en: 'regenerative' } }
      ],
      markers: [{ x: s.up, y: bp, label: { ar: bp.toFixed(1) + ' dB', en: bp.toFixed(1) + ' dB' } }]
    });
    m.bp.set(bp.toFixed(1), 'dB');
    m.rg.set(rg.toFixed(1), 'dB');
    m.d.set((rg - bp).toFixed(1), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('1/CN = 1/CNup + 1/CNdn') + ' للشفاف، و' + LAB.fx('CN = min(CNup, CNdn)') + ' للمعالج. التكرار الشفاف أرخص وأسرع، والمعالجة بتشتري كفاءة.',
      '<b>Takeaway:</b> ' + LAB.fx('1/CN = 1/CNup + 1/CNdn') + ' for bent-pipe and ' + LAB.fx('CN = min(CNup, CNdn)') + ' for regenerative. Transparent is cheaper and faster; processing buys efficiency.'));
  }
});
