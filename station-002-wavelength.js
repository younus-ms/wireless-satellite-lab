// المحطة 2: الطول الموجي مقابل حجم الهوائي — الطول الموجي محسوب من c/f،
// وطول ثنائي القطب نصف موجة λ/2، والربع موجة λ/4. الرسم بمقياس حقيقي
// بالنسبة لشخص طوله 1.7 متر.
LAB.simple({
  num: 2, id: 'wavelength', category: 'rf',
  title: { ar: 'الطول الموجي هو اللي بيحدد حجم الهوائي', en: 'Wavelength decides how big the antenna must be' },
  subtitle: { ar: 'الموجة والهوائي', en: 'Wave & antenna' },
  card: { ar: 'FM عند 100 ميجاهرتز محتاج هوائي 1.5 متر، وواي فاي 2.4 جيجاهرتز محتاج 6 سنتيمتر بس.', en: 'FM at 100 MHz wants a 1.5 m antenna; Wi-Fi at 2.4 GHz needs only 6 cm.' },
  fact: {
    ar: 'الهوائي بيشتغل بكفاءة لما يكون طوله قريب من نصف الطول الموجي، لأن التيار فيه بيرنّ عند التردد اللي طوله الموجي يساوي ضعف طوله. عشان كده هوائي FM في حدود 1.5 متر، هوائي واي فاي 6 سنتيمتر، وهوائي 28 جيجاهرتز 5 مليمتر. كل ما تعلّي التردد، كل ما تصغر الهوائيات وتقرب المسافات.',
    en: 'An antenna works well when its length is close to half a wavelength, because the current on it resonates at the frequency whose wavelength is twice its length. That is why an FM antenna is about 1.5 m, a Wi-Fi antenna 6 cm, and a 28 GHz antenna 5 mm. Higher frequency means smaller antennas and shorter ranges.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلي التردد 100 ميجاهرتز: الهوائي بنفس طول الشخص تقريبًا. بعدين 2.4 جيجاهرتز: هيصغر لدرجة إنه مش هيبان.',
    en: '<b>Try this:</b> set 100 MHz and the dipole is about as tall as the person. Set 2.4 GHz and it shrinks until it nearly disappears.'
  },
  model: {
    ar: 'الرسم بمقياس حقيقي (الشخص 1.7 متر)، لكن الهوائي مرسوم كسلك مستقيم بدون سماكة أو عوازل. معامل تقصير الهوائي الحقيقي (0.95 تقريبًا) مش مطبّق.',
    en: 'The drawing is to scale (the person is 1.7 m), but the antenna is a bare straight wire with no thickness or insulators. The real shortening factor (about 0.95) is not applied.'
  },
  source: { label: 'Dipole antenna — half-wave resonance, length ≈ λ/2', url: 'https://en.wikipedia.org/wiki/Dipole_antenna' },
  ratio: 0.44,
  metrics: [
    { key: 'lam', label: { ar: 'الطول الموجي', en: 'Wavelength' }, unit: 'm' },
    { key: 'half', label: { ar: 'هوائي نصف موجة', en: 'Half-wave dipole' }, unit: 'm' },
    { key: 'q', label: { ar: 'ربع موجة', en: 'Quarter wave' }, unit: 'm' }
  ],
  controls: [
    {
      type: 'slider', key: 'e', label: { ar: 'التردد', en: 'Frequency' }, min: 6, max: 9.85, step: 0.01, value: 8,
      format: function (x) { return LAB.si(Math.pow(10, x), 'Hz', 1); }
    }
  ],
  render: function (v, s, m, api) {
    var C = 299792458;
    var f = Math.pow(10, s.e), lam = C / f, half = lam / 2;
    var PERSON = 1.7;
    var span = Math.max(half * 1.25, PERSON * 1.15);
    var groundY = v.H - 34, topY = 30, scale = (groundY - topY) / span;
    v.scene(function (ctx, d) {
      // أرضية
      ctx.strokeStyle = 'rgba(120,160,200,.35)'; ctx.beginPath();
      ctx.moveTo(20, groundY); ctx.lineTo(d.w - 20, groundY); ctx.stroke();
      // شخص بمقياس الرسم
      var px = d.w * 0.22, ph = PERSON * scale;
      ctx.fillStyle = 'rgba(147,166,192,.55)';
      ctx.beginPath(); ctx.arc(px, groundY - ph + 8, 7, 0, 6.283); ctx.fill();
      ctx.fillRect(px - 7, groundY - ph + 16, 14, ph - 40);
      ctx.fillRect(px - 7, groundY - 22, 5, 22); ctx.fillRect(px + 2, groundY - 22, 5, 22);
      v.text(api.t('شخص 1.7 م', 'person 1.7 m'), px, groundY + 16, { align: 'center', size: 10.5 });
      // هوائي ثنائي القطب نصف موجة بمقياس الرسم
      var ax = d.w * 0.62, arm = (half / 2) * scale;
      ctx.strokeStyle = '#37d6c2'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(ax, groundY - arm * 2); ctx.lineTo(ax, groundY); ctx.stroke();
      ctx.fillStyle = '#37d6c2';
      ctx.beginPath(); ctx.arc(ax, groundY - arm * 2, 3.5, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.arc(ax, groundY, 3.5, 0, 6.283); ctx.fill();
      // سهم القياس
      ctx.strokeStyle = 'rgba(247,178,63,.8)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(ax + 16, groundY - arm * 2); ctx.lineTo(ax + 16, groundY); ctx.stroke();
      ctx.setLineDash([]);
      v.text('λ/2 = ' + LAB.si(half, 'm', 2), ax + 22, groundY - arm, { size: 12.5, color: '#f7b23f' });
      // مقياس الرسم
      v.text(api.t('مقياس الرسم', 'to scale') + ': ' + LAB.si(span, 'm', 1) + api.t(' للارتفاع الكامل', ' full height'), 20, 18, { size: 10.5 });
      // معايرة: موجة واحدة مرسومة أعلى الشاشة بطول λ
      ctx.strokeStyle = 'rgba(154,140,248,.75)'; ctx.lineWidth = 1.4; ctx.beginPath();
      var w0 = 20, w1 = Math.min(d.w - 20, w0 + lam * scale);
      for (var i = 0; i <= 120; i++) {
        var t = i / 120, x = w0 + (w1 - w0) * t, y = 26 + Math.sin(t * 2 * Math.PI) * 9;
        if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      }
      ctx.stroke();
      v.text('λ', w1 + 6, 30, { size: 11, color: 'rgba(154,140,248,.9)' });
    });
    m.lam.set(LAB.si(lam, 'm', 3), '');
    m.half.set(LAB.si(half, 'm', 3), '');
    m.q.set(LAB.si(lam / 4, 'm', 2), '');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ' + LAB.fx('λ = c / f') + ' وطول الهوائي ≈ ' + LAB.fx('λ/2') + '. عشان كده الهاتف فيه هوائيات ميكروسكوبية وبرج البث فيه هوائيات أمتار — نفس الفيزياء، ترددات مختلفة.',
      '<b>Takeaway:</b> ' + LAB.fx('λ = c / f') + ' and antenna length ≈ ' + LAB.fx('λ/2') + '. That is why a phone packs millimetre antennas while a broadcast tower carries metre-long ones: same physics, different frequency.'));
  }
});
