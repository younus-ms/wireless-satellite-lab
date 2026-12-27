// المحطة 48: التداخل وتحليل الطيف — إشارة مطلوبة، مشوّش، ومرشح استقبال.
// الناتج هو نسبة الإشارة للتداخل ثم SINR بعد إضافة الضوضاء.
LAB.simple({
  num: 48, id: 'interference', category: 'radar',
  title: { ar: 'التداخل: إشارة قوية جوه النطاق بتخنق الضعيفة', en: 'Interference: a strong signal in band strangles a weak one' },
  subtitle: { ar: 'الطيف والتداخل', en: 'Spectrum & interference' },
  card: { ar: 'مشوّش أقوى 20 dB جوه قناة المستقبل = C/I سالب، والوصلة بتقع مهما كانت القدرة.', en: 'A jammer 20 dB stronger inside the receive channel gives negative C/I, and the link fails whatever the power.' },
  fact: {
    ar: 'في التحليل الطيفي بنشوف القدرة على محور الترددات: إشارة مطلوبة، ضوضاء عند الأرضية، وإشارات تانية في القنوات المجاورة. المستقبل بيرشّح حول قناته، فالمشوّش اللي جوه النطاق بيدخل كامل، واللي بره بيتخفف بحدود المرشح. النسبة المهمة هي C/I، وبعد إضافة الضوضاء بنحسب SINR — وهو الرقم اللي بيحدد معدل الخطأ فعلًا. زيادة قدرة الإرسال مش بتحل مشكلة مشوّش قريب، لأن الاتنين بيكبروا مع بعض.',
    en: 'A spectrum view shows power against frequency: the wanted signal, noise at the floor, and other signals in neighbouring channels. The receiver filters around its own channel, so a jammer inside the band passes whole while one outside is attenuated by the filter skirt. The key ratio is C/I, and after noise it becomes SINR, the number that actually sets the error rate. Raising transmit power does not fix a nearby jammer, because both grow together.'
  },
  tryThis: { ar: '<b>جرّب:</b> حرّك المشوّش بره النطاق وشوف C/I بيتحسن فجأة.', en: '<b>Try this:</b> move the jammer out of band and watch C/I jump.' },
  model: { ar: 'مرشح مثالي بحواف حادة (بدون انحدار تدريجي) وضوضاء عند −100 dBm؛ المشوّش نغمة واحدة.', en: 'An ideal brick-wall filter (no skirt) with the noise at −100 dBm; the interferer is a single tone.' },
  source: { label: 'Co-channel and adjacent-channel interference · C/I, SINR', url: 'https://en.wikipedia.org/wiki/Co-channel_interference' },
  ratio: 0.5,
  metrics: [
    { key: 'ci', label: { ar: 'نسبة الإشارة للتداخل', en: 'C/I' }, unit: 'dB' },
    { key: 'sinr', label: { ar: 'SINR', en: 'SINR' }, unit: 'dB' },
    { key: 'in', label: { ar: 'المشوّش داخل النطاق؟', en: 'Jammer in band?' } }
  ],
  controls: [
    { type: 'slider', key: 'pi', label: { ar: 'قدرة المشوّش', en: 'Jammer power' }, min: -100, max: -40, step: 1, value: -50, format: function (x) { return x + ' dBm'; } },
    { type: 'slider', key: 'off', label: { ar: 'إزاحة التردد', en: 'Frequency offset' }, min: 0, max: 30, step: 0.5, value: 3, format: function (x) { return x.toFixed(1) + ' MHz'; } },
    { type: 'slider', key: 'bwf', label: { ar: 'عرض مرشح الاستقبال', en: 'Receive filter width' }, min: 2, max: 40, step: 1, value: 20, format: function (x) { return x + ' MHz'; } }
  ],
  render: function (v, s, m, api) {
    var C = -70, NOISE = -100;
    var inBand = Math.abs(s.off) <= s.bwf / 2;
    var ci = inBand ? C - s.pi : 40;
    var sinr = 10 * Math.log10(Math.pow(10, C / 10) / (Math.pow(10, NOISE / 10) + (inBand ? Math.pow(10, s.pi / 10) : 0)));
    var fmin = -30, fmax = 30, bx = 44, bw = v.W - 64, by = 20, bh = v.H - 66;
    function X(f) { return bx + (f - fmin) / (fmax - fmin) * bw; }
    function Y(dbm) { return by + bh - (dbm + 120) / 90 * bh; }
    v.scene(function (ctx) {
      ctx.strokeStyle = 'rgba(120,160,200,.16)';
      [-120, -100, -80, -60, -40].forEach(function (d) {
        var y = Y(d); ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + bw, y); ctx.stroke();
        v.text(d + ' dBm', bx - 6, y + 3, { align: 'right', size: 9, mono: true });
      });
      // أرضية الضوضاء
      ctx.strokeStyle = 'rgba(147,166,192,.7)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(bx, Y(NOISE)); ctx.lineTo(bx + bw, Y(NOISE)); ctx.stroke();
      // مرشح الاستقبال
      ctx.fillStyle = 'rgba(55,214,194,.07)';
      ctx.fillRect(X(-s.bwf / 2), by, X(s.bwf / 2) - X(-s.bwf / 2), bh);
      ctx.strokeStyle = 'rgba(55,214,194,.5)'; ctx.strokeRect(X(-s.bwf / 2), by, X(s.bwf / 2) - X(-s.bwf / 2), bh);
      v.text(api.t('نطاق المرشح', 'filter'), X(0), by + 12, { align: 'center', size: 9.5, color: 'rgba(55,214,194,.9)' });
      // الإشارة المطلوبة (على شكل هضبة)
      ctx.fillStyle = '#5bd97a'; ctx.fillRect(X(-1), Y(C), X(1) - X(-1), Y(-120) - Y(C));
      v.text(api.t('مطلوبة', 'wanted') + ' ' + C, X(0), Y(C) - 6, { align: 'center', size: 10, color: '#5bd97a' });
      // المشوّش
      ctx.fillStyle = inBand ? '#ef6472' : 'rgba(239,100,114,.45)';
      ctx.fillRect(X(s.off) - 3, Y(s.pi), 6, Y(-120) - Y(s.pi));
      v.text(api.t('مشوّش', 'jammer') + ' ' + s.pi, X(s.off), Y(s.pi) - 6, { align: 'center', size: 10, color: '#ef6472' });
    });
    m.ci.set(inBand ? ci.toFixed(1) : '> 40', 'dB');
    m.sinr.set(sinr.toFixed(1), 'dB');
    m.in.set(inBand ? api.t('نعم', 'yes') : api.t('لا', 'no'), '');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> SINR هو اللي بيحدد الخطأ: ' + LAB.fx('SINR = C / (N + I)') + '. المشوّش القريب بيتحل بالعزل والاتجاه والفلترة — مش بزيادة القدرة.',
      '<b>Takeaway:</b> SINR decides the error rate: ' + LAB.fx('SINR = C / (N + I)') + '. A nearby jammer is beaten by isolation, directivity and filtering, not by more power.'));
  }
});
