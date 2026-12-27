// ==========================================================================
// مكتبة الرسم والمحطات (lib)
// كل محطة في هذا المختبر بتحسب أرقامها بنفسها، والمكتبة دي بتتولّى الحاجات
// المشتركة: محاور ومقاييس (خطية ولوغاريتمية)، منحنيات، أعمدة، مخطط I/Q
// (constellation)، مخطط قطبي للهوائيات، موجة زمنية، شريط طيف، وأي رسم حر.
// وكذلك المصنع LAB.simple: يبني المحطة من تعريف مختصر (عنوان، متحكمات، render)
// بدل ما كل ملف يعيد كتابة نفس البناء.
// ==========================================================================
(function () {
  'use strict';
  var LAB = window.LAB;

  /* ================= رياضيات مساعدة ================= */
  // تفتيح لون مع شفافية: بتشتغل مع #rrggbb وrgba(...) — بعض الرسومات بتخلط ألوان جاهزة.
  function fade(col, a) {
    if (!col) return 'rgba(255,255,255,' + a + ')';
    if (col.charAt(0) === '#') {
      var hex = Math.round(a * 255).toString(16); if (hex.length < 2) hex = '0' + hex;
      return col.length >= 7 ? col.slice(0, 7) + hex : col;
    }
    var m = /rgba?\(([^)]+)\)/.exec(col);
    if (m) { var q = m[1].split(','); return 'rgba(' + q[0].trim() + ',' + q[1].trim() + ',' + q[2].trim() + ',' + a + ')'; }
    return col;
  }
  LAB.fade = fade;

  LAB.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  LAB.lerp = function (a, b, t) { return a + (b - a) * t; };
  // دالة الخطأ التكميلية (Chebyshev fit، خطأ أقل من 1.2e-7) — أساس حساب BER.
  function erfc(x) {
    var cof = [-1.3026537197817094, 6.4196979235649026e-1, 1.9476473204185836e-2,
      -9.561514786808631e-3, -9.46595344482036e-4, 3.66839497852761e-4,
      4.2523324806907e-5, -2.0278578112534e-5, -1.624290004647e-6,
      1.303655835580e-6, 1.5626441722e-8, -8.5238095915e-8,
      6.529054439e-9, 5.059343495e-9, -9.91364156e-10,
      -2.27365122e-10, 9.6467911e-11, 2.394038e-12, -6.886027e-12,
      8.94487e-13, 3.13092e-13, -1.12708e-13, 3.81e-16, 7.106e-15];
    var z = Math.abs(x), t = 2 / (2 + z), ty = 4 * t - 2, d = 0, dd = 0;
    for (var j = cof.length - 1; j > 0; j--) { var tmp = d; d = ty * d - dd + cof[j]; dd = tmp; }
    var ans = t * Math.exp(-z * z + 0.5 * (cof[0] + ty * d) - dd);
    return x >= 0 ? ans : 2 - ans;
  }
  LAB.erfc = erfc;
  // دالة Q: احتمال أن يتجاوز ضوضاء غاوسية معيارية قيمة x — تُستخدم في BER.
  LAB.Q = function (x) { return 0.5 * erfc(x / Math.SQRT2); };

  function niceTicks(min, max, count) {
    if (!isFinite(min) || !isFinite(max) || min === max) return [min];
    var span = max - min, raw = span / count, mag = Math.pow(10, Math.floor(Math.log10(raw))), norm = raw / mag;
    var step = (norm >= 7.5 ? 10 : norm >= 3.5 ? 5 : norm >= 1.5 ? 2 : 1) * mag;
    var out = [], start = Math.ceil(min / step) * step;
    for (var v = start; v <= max + step * 1e-9; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : +v.toPrecision(12));
    return out;
  }
  function logTicks(min, max) {
    if (!(min > 0)) min = 1e-9;
    var out = [], d0 = Math.floor(Math.log10(min)), d1 = Math.ceil(Math.log10(max));
    if (!isFinite(d0) || !isFinite(d1) || d1 - d0 > 24) return [min, max];
    for (var d = d0; d <= d1; d++) { var v = Math.pow(10, d); if (v >= min * 0.999 && v <= max * 1.001) out.push(v); }
    if (out.length < 2) { out = [min, max]; }
    return out;
  }
  function numLabel(v) {
    var a = Math.abs(v);
    if (a === 0) return '0';
    if (a >= 1e6 || a < 1e-3) return LAB.si(v, '', 1).replace(' ', '');
    if (a >= 1000) return (v / 1000).toFixed(a >= 1e4 ? 0 : 1) + 'k';
    if (a >= 10) return v.toFixed(0);
    if (a >= 1) return v.toFixed(a % 1 ? 1 : 0);
    return v.toFixed(a < 0.1 ? 2 : 1);
  }
  LAB.numLabel = numLabel;

  /* ================= واجهة الرسم ================= */
  // LAB.view(ctx,W,H) بترجّع كائن فيه كل دوال الرسم. كلها بتشتغل داخل نفس
  // الـ canvas، وبتاخد الأرقام الحقيقية وبتختار هي مكانها على المحور.
  LAB.view = function (ctx, W, H) {
    var v = { ctx: ctx, W: W, H: H };
    var MONO = 'ui-monospace,"DejaVu Sans Mono",Menlo,monospace';
    var SANS = '"Noto Kufi Arabic","Segoe UI",system-ui,sans-serif';

    v.text = function (s, x, y, o) {
      o = o || {};
      ctx.save();
      ctx.font = (o.weight || '600') + ' ' + (o.size || 11.5) + 'px ' + (o.mono ? MONO : SANS);
      ctx.fillStyle = o.color || 'rgba(160,185,215,0.92)';
      ctx.textAlign = o.align || 'left';
      ctx.textBaseline = o.baseline || 'alphabetic';
      ctx.fillText('\u2068' + s + '\u2069', x, y);
      ctx.restore();
    };

    // إطار + محاور + شبكة + منحنيات + خطوط/نقاط مساعدة + مفتاح (legend).
    v.plot = function (o) {
      o = o || {};
      var pad = o.pad || { l: 58, r: 16, t: 18, b: 38 };
      var bx = pad.l, by = pad.t, bw = W - pad.l - pad.r, bh = H - pad.t - pad.b;
      var X = o.x || {}, Y = o.y || {};
      var series = o.series || [];
      // المدى التلقائي لو مش محدد: نغطي كل النقاط.
      var xmin = X.min, xmax = X.max, ymin = Y.min, ymax = Y.max;
      if (xmin == null || xmax == null || ymin == null || ymax == null) {
        var xs = [], ys = [];
        series.forEach(function (s) { (s.pts || []).forEach(function (p) { xs.push(p[0]); ys.push(p[1]); }); });
        if (xmin == null) xmin = Math.min.apply(null, xs);
        if (xmax == null) xmax = Math.max.apply(null, xs);
        if (ymin == null) ymin = Math.min.apply(null, ys);
        if (ymax == null) ymax = Math.max.apply(null, ys);
      }
      if (xmin === xmax) { xmin -= 1; xmax += 1; }
      if (ymin === ymax) { ymin -= 1; ymax += 1; }
      if (o.yPad) { var d = (ymax - ymin) * o.yPad; ymin -= d; ymax += d; }
      var xlog = !!X.log, ylog = !!Y.log;
      var fx = xlog ? Math.log10 : function (q) { return q; };
      var fy = ylog ? Math.log10 : function (q) { return q; };
      var ax0 = fx(xmin), ax1 = fx(xmax), ay0 = fy(ymin), ay1 = fy(ymax);
      function px(q) { return bx + (fx(q) - ax0) / (ax1 - ax0) * bw; }
      function py(q) { return by + bh - (fy(q) - ay0) / (ay1 - ay0) * bh; }
      var xt = X.ticks || (xlog ? logTicks(xmin, xmax) : niceTicks(xmin, xmax, 6));
      var yt = Y.ticks || (ylog ? logTicks(ymin, ymax) : niceTicks(ymin, ymax, 5));
      ctx.save();
      ctx.strokeStyle = 'rgba(120,160,200,0.13)'; ctx.lineWidth = 1;
      ctx.font = '500 10px ' + MONO; ctx.fillStyle = 'rgba(150,175,205,0.8)';
      xt.forEach(function (t) {
        var x = px(t); if (x < bx - 1 || x > bx + bw + 1) return;
        ctx.beginPath(); ctx.moveTo(x, by); ctx.lineTo(x, by + bh); ctx.stroke();
        ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        ctx.fillText(X.fmt ? X.fmt(t) : numLabel(t), x, by + bh + 5);
      });
      yt.forEach(function (t) {
        var y = py(t); if (y < by - 1 || y > by + bh + 1) return;
        ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + bw, y); ctx.stroke();
        ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        ctx.fillText(Y.fmt ? Y.fmt(t) : numLabel(t), bx - 6, y);
      });
      ctx.restore();
      if (X.label) v.text(LAB.pick(X.label), bx + bw / 2, by + bh + 22, { align: 'center', size: 11 });
      if (Y.label) {
        ctx.save(); ctx.translate(11, by + bh / 2); ctx.rotate(-Math.PI / 2);
        v.text(LAB.pick(Y.label), 0, 0, { align: 'center', size: 11 });
        ctx.restore();
      }
      // قص الرسم داخل الإطار حتى لا تخرج المنحنيات عن المحاور.
      ctx.save();
      ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
      (o.hlines || []).forEach(function (h) {
        var y = py(h.y); if (y < by || y > by + bh) return;
        ctx.save(); ctx.setLineDash(h.dash || [5, 5]); ctx.strokeStyle = h.color || 'rgba(247,178,63,.7)';
        ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + bw, y); ctx.stroke(); ctx.restore();
        if (h.label) v.text(LAB.pick(h.label), bx + bw - 4, y - 5, { align: 'right', size: 10.5, color: h.color || '#f7b23f' });
      });
      (o.vlines || []).forEach(function (h) {
        var x = px(h.x); if (x < bx || x > bx + bw) return;
        ctx.save(); ctx.setLineDash(h.dash || [5, 5]); ctx.strokeStyle = h.color || 'rgba(239,100,114,.75)';
        ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, by); ctx.lineTo(x, by + bh); ctx.stroke(); ctx.restore();
        if (h.label) v.text(LAB.pick(h.label), x + 4, by + 12, { size: 10.5, color: h.color || '#ef6472' });
      });
      series.forEach(function (s) {
        var pts = (s.pts || []).filter(function (p) { return p && isFinite(p[0]) && isFinite(p[1]); });
        if (!pts.length) return;
        if (s.fill) {
          ctx.beginPath(); ctx.moveTo(px(pts[0][0]), by + bh);
          pts.forEach(function (p) { ctx.lineTo(px(p[0]), py(p[1])); });
          ctx.lineTo(px(pts[pts.length - 1][0]), by + bh); ctx.closePath();
          var gg = ctx.createLinearGradient(0, by, 0, by + bh);
          gg.addColorStop(0, s.fill); gg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = gg; ctx.fill();
        }
        ctx.beginPath();
        pts.forEach(function (p, i) { var X0 = px(p[0]), Y0 = py(p[1]); if (i) ctx.lineTo(X0, Y0); else ctx.moveTo(X0, Y0); });
        ctx.strokeStyle = s.color || '#37d6c2'; ctx.lineWidth = s.width || 2;
        ctx.setLineDash(s.dash || []);
        ctx.lineJoin = 'round'; ctx.stroke(); ctx.setLineDash([]);
        if (s.dots) pts.forEach(function (p) {
          ctx.beginPath(); ctx.arc(px(p[0]), py(p[1]), s.dotR || 2.4, 0, 6.283);
          ctx.fillStyle = s.color || '#37d6c2'; ctx.fill();
        });
      });
      (o.markers || []).forEach(function (mk) {
        var x = px(mk.x), y = py(mk.y);
        ctx.beginPath(); ctx.arc(x, y, mk.r || 4, 0, 6.283);
        ctx.fillStyle = mk.color || '#f7b23f'; ctx.fill();
        ctx.strokeStyle = 'rgba(3,6,12,.9)'; ctx.lineWidth = 1.5; ctx.stroke();
        if (mk.label) {
          var al = x > bx + bw * 0.7 ? 'right' : 'left';
          v.text(LAB.pick(mk.label), x + (al === 'right' ? -8 : 8), y - 8, { align: al, size: 10.5, color: mk.color || '#f7b23f' });
        }
      });
      ctx.restore();
      ctx.strokeStyle = 'rgba(120,160,200,0.3)'; ctx.lineWidth = 1; ctx.strokeRect(bx, by, bw, bh);
      // المفتاح: أعلى يمين الإطار، بأسماء قصيرة.
      var leg = series.filter(function (s) { return s.label; });
      if (o.legend !== false && leg.length) {
        var lx = bx + 8, ly = by + 12;
        leg.forEach(function (s, i) {
          var yy = ly + i * 15;
          ctx.fillStyle = s.color; ctx.fillRect(lx, yy - 4, 10, 3);
          v.text(LAB.pick(s.label), lx + 15, yy + 3, { size: 10.5, color: 'rgba(190,210,230,.9)' });
        });
      }
      v.px = px; v.py = py;
      return { px: px, py: py, box: { x: bx, y: by, w: bw, h: bh }, xmin: xmin, xmax: xmax, ymin: ymin, ymax: ymax };
    };

    // أعمدة: قيم فوقها أرقام، وتسميات تحتها (تُقصّر لو طالت).
    v.bars = function (o) {
      var bx = 52, by = 18, bw = W - 52 - 16, bh = H - 18 - 40;
      var vals = o.values || [], labels = o.labels || [];
      var max = o.max != null ? o.max : Math.max.apply(null, vals.concat([0.0001]));
      var min = o.min != null ? o.min : 0;
      var n = vals.length, gap = Math.min(18, bw / n * 0.28), cw = (bw - gap * (n + 1)) / n;
      ctx.save();
      ctx.strokeStyle = 'rgba(120,160,200,0.13)';
      niceTicks(min, max, 4).forEach(function (t) {
        var y = by + bh - (t - min) / (max - min) * bh;
        ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + bw, y); ctx.stroke();
        v.text(numLabel(t), bx - 6, y + 3, { align: 'right', size: 10, mono: true, color: 'rgba(150,175,205,.8)' });
      });
      ctx.restore();
      vals.forEach(function (val, i) {
        var h = (val - min) / (max - min) * bh;
        var x = bx + gap + i * (cw + gap);
        var col = (o.colors && o.colors[i]) || o.color || '#37d6c2';
        var g = ctx.createLinearGradient(0, by + bh - h, 0, by + bh);
        g.addColorStop(0, col); g.addColorStop(1, fade(col, 0.2));
        ctx.fillStyle = g; ctx.fillRect(x, by + bh - h, cw, h);
        ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.strokeRect(x, by + bh - h, cw, h);
        var txt = o.valueFmt ? o.valueFmt(val, i) : numLabel(val);
        v.text(txt, x + cw / 2, by + bh - h - 6, { align: 'center', size: 10.5, color: col });
        var lb = LAB.pick(labels[i] || '');
        if (lb) {
          ctx.save();
          v.text(lb.length > 14 ? lb.slice(0, 13) + '…' : lb, x + cw / 2, by + bh + 14, { align: 'center', size: 10 });
          ctx.restore();
        }
      });
      ctx.strokeStyle = 'rgba(120,160,200,0.3)'; ctx.strokeRect(bx, by, bw, bh);
      return { box: { x: bx, y: by, w: bw, h: bh } };
    };

    // مخطط I/Q (constellation): مربع متمركز، شبكة، نقاط مثالية، ونقاط مُشوّشة.
    v.iq = function (o) {
      var size = Math.min(W, H) - 44, cx = W / 2, cy = H / 2, R = size / 2;
      var max = o.max || 1.4;
      function px(i) { return cx + i / max * R; }
      function py(q) { return cy - q / max * R; }
      ctx.save();
      ctx.strokeStyle = 'rgba(120,160,200,0.16)';
      [-1, -0.5, 0.5, 1].forEach(function (g) {
        ctx.beginPath(); ctx.moveTo(px(g), cy - R); ctx.lineTo(px(g), cy + R); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - R, py(g)); ctx.lineTo(cx + R, py(g)); ctx.stroke();
      });
      ctx.strokeStyle = 'rgba(160,190,220,0.45)';
      ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke();
      if (o.rings) {
        ctx.setLineDash([3, 4]); ctx.strokeStyle = 'rgba(247,178,63,.45)';
        ctx.beginPath(); ctx.arc(cx, cy, (o.rings / max) * R, 0, 6.283); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.restore();
      v.text('I', cx + R + 6, cy + 4, { size: 10.5, mono: true });
      v.text('Q', cx + 4, cy - R - 6, { size: 10.5, mono: true });
      (o.points || []).forEach(function (p) {
        ctx.beginPath(); ctx.arc(px(p[0]), py(p[1]), o.dotR || 2, 0, 6.283);
        ctx.fillStyle = o.color || 'rgba(55,214,194,.55)'; ctx.fill();
      });
      (o.ideal || []).forEach(function (p) {
        var x = px(p[0]), y = py(p[1]);
        ctx.strokeStyle = o.idealColor || '#f7b23f'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y); ctx.moveTo(x, y - 4); ctx.lineTo(x, y + 4); ctx.stroke();
        if (p.label) v.text(p.label, x + 7, y - 5, { size: 9.5, color: 'rgba(247,178,63,.95)', mono: true });
      });
      return { px: px, py: py, cx: cx, cy: cy, R: R };
    };

    // مخطط قطبي: نمط هوائي (dB) على 360°، بحلقات عند 0 و-10 و-20 ديسيبل.
    v.polar = function (o) {
      var cx = W / 2, cy = H / 2 + 6, R = Math.min(W, H) / 2 - 26;
      var minDb = o.minDb == null ? -30 : o.minDb, maxDb = o.maxDb == null ? 3 : o.maxDb;
      function rr(db) { return R * LAB.clamp((db - minDb) / (maxDb - minDb), 0, 1); }
      ctx.save();
      ctx.strokeStyle = 'rgba(120,160,200,0.2)'; ctx.lineWidth = 1;
      [0, -10, -20, -30].forEach(function (d) {
        if (d < minDb) return;
        ctx.beginPath(); ctx.arc(cx, cy, rr(d), 0, 6.283); ctx.stroke();
        v.text(d + ' dB', cx + 3, cy - rr(d) + 10, { size: 9.5, mono: true, color: 'rgba(150,175,205,.7)' });
      });
      for (var a = 0; a < 360; a += 30) {
        var rad = (a - 90) * Math.PI / 180;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(rad) * R, cy + Math.sin(rad) * R); ctx.stroke();
        v.text(a + '°', cx + Math.cos(rad) * (R + 10), cy + Math.sin(rad) * (R + 10) + 3, { size: 9, mono: true, align: 'center', color: 'rgba(150,175,205,.6)' });
      }
      ctx.restore();
      if (o.fn) {
        ctx.beginPath();
        for (var deg = 0; deg <= 360; deg += 1) {
          var db = o.fn(deg);
          var r = rr(db), rad2 = (deg - 90) * Math.PI / 180;
          var x = cx + Math.cos(rad2) * r, y = cy + Math.sin(rad2) * r;
          if (deg === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = o.color || '#37d6c2'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = fade(o.color || '#37d6c2', 0.13); ctx.fill();
      }
      return { cx: cx, cy: cy, R: R };
    };

    // موجة زمنية: منحنيان كحد أقصى + صف بتات اختياري + علامة زمنية.
    v.wave = function (o) {
      var pad = o.pad || { l: 46, r: 14, t: o.bits ? 34 : 16, b: 30 };
      var bx = pad.l, by = pad.t, bw = W - pad.l - pad.r, bh = H - pad.t - pad.b;
      var t0 = o.tMin, t1 = o.tMax, y0 = o.yMin, y1 = o.yMax;
      function px(t) { return bx + (t - t0) / (t1 - t0) * bw; }
      function py(y) { return by + bh - (y - y0) / (y1 - y0) * bh; }
      ctx.save();
      ctx.strokeStyle = 'rgba(120,160,200,0.14)';
      niceTicks(y0, y1, 4).forEach(function (t) {
        var y = py(t); ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + bw, y); ctx.stroke();
        v.text(numLabel(t), bx - 6, y + 3, { align: 'right', size: 10, mono: true, color: 'rgba(150,175,205,.75)' });
      });
      ctx.beginPath(); ctx.moveTo(bx, py(0)); ctx.lineTo(bx + bw, py(0)); ctx.strokeStyle = 'rgba(160,190,220,.4)'; ctx.stroke();
      ctx.restore();
      if (o.bits) {
        o.bits.forEach(function (b) {
          var x0 = px(b.t0), x1 = px(b.t1);
          ctx.fillStyle = b.v ? 'rgba(55,214,194,.16)' : 'rgba(239,100,114,.10)';
          ctx.fillRect(x0, 4, x1 - x0, by - 8);
          ctx.strokeStyle = 'rgba(120,160,200,.25)'; ctx.strokeRect(x0, 4, x1 - x0, by - 8);
          v.text(String(b.v), (x0 + x1) / 2, by - 10, { align: 'center', size: 10, mono: true, color: b.v ? '#37d6c2' : '#ef6472' });
        });
      }
      ctx.save();
      ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
      [o.fn, o.fn2].forEach(function (fn, k) {
        if (!fn) return;
        ctx.beginPath();
        var N = o.samples || 420;
        for (var i = 0; i <= N; i++) {
          var t = t0 + (t1 - t0) * i / N, y = fn(t);
          if (!isFinite(y)) continue;
          var X = px(t), Y = py(LAB.clamp(y, y0, y1));
          if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
        }
        ctx.strokeStyle = k === 0 ? (o.color || '#37d6c2') : (o.color2 || '#f7b23f');
        ctx.lineWidth = k === 0 ? 1.9 : 1.4; ctx.stroke();
      });
      if (o.markerT != null) {
        var mx = px(o.markerT);
        ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(247,178,63,.8)';
        ctx.beginPath(); ctx.moveTo(mx, by); ctx.lineTo(mx, by + bh); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.restore();
      ctx.strokeStyle = 'rgba(120,160,200,0.3)'; ctx.strokeRect(bx, by, bw, bh);
      v.text(LAB.pick(o.xLabel || { ar: 'الزمن', en: 'time' }), bx + bw / 2, by + bh + 20, { align: 'center', size: 10.5 });
      return { px: px, py: py, box: { x: bx, y: by, w: bw, h: bh } };
    };

    // شريط طيف: نطاقات ملوّنة على محور ترددات لوغاريتمي + علامة عند تردد.
    v.band = function (o) {
      var bx = 16, by = H * 0.30, bw = W - 32, bh = 56;
      var fmin = o.fmin, fmax = o.fmax;
      function px(f) { return bx + (Math.log10(f) - Math.log10(fmin)) / (Math.log10(fmax) - Math.log10(fmin)) * bw; }
      (o.bands || []).forEach(function (b) {
        var x0 = px(b.from), x1 = px(b.to);
        ctx.fillStyle = b.color || '#37d6c2';
        ctx.globalAlpha = 0.20; ctx.fillRect(x0, by, x1 - x0, bh); ctx.globalAlpha = 1;
        ctx.strokeStyle = b.color || '#37d6c2'; ctx.strokeRect(x0, by, x1 - x0, bh);
        if (b.label && x1 - x0 > 26) {
          v.text(LAB.pick(b.label), (x0 + x1) / 2, by + bh / 2 + 4, { align: 'center', size: 9.5, color: b.color || '#37d6c2' });
        }
      });
      logTicks(fmin, fmax).forEach(function (t) {
        var x = px(t);
        v.text(LAB.si(t, 'Hz', 0), x, by + bh + 14, { align: 'center', size: 9.5, mono: true, color: 'rgba(150,175,205,.75)' });
        ctx.strokeStyle = 'rgba(120,160,200,.25)'; ctx.beginPath(); ctx.moveTo(x, by + bh); ctx.lineTo(x, by + bh + 4); ctx.stroke();
      });
      if (o.marker && o.marker.f) {
        var mx = px(o.marker.f);
        ctx.strokeStyle = o.marker.color || '#f7b23f'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(mx, by - 16); ctx.lineTo(mx, by + bh + 2); ctx.stroke();
        v.text(LAB.pick(o.marker.label), LAB.clamp(mx, bx + 40, bx + bw - 40), by - 22, { align: 'center', size: 11, color: o.marker.color || '#f7b23f' });
      }
      return { px: px, box: { x: bx, y: by, w: bw, h: bh } };
    };

    // رسم حر: المحطة تاخد الـ ctx والأبعاد وترسم بنفسها.
    v.scene = function (fn) { fn(ctx, { x: 0, y: 0, w: W, h: H }); };

    return v;
  };

  // نقاط التجميع المربّع (M-QAM) مطبّعة لمتوسط قدرة = 1، ومخططات PSK.
  LAB.qam = function (M) {
    var k = Math.round(Math.log2(M)), side = Math.round(Math.sqrt(M)), pts = [];
    var norm = Math.sqrt(2 * (M - 1) / 3);
    for (var i = 0; i < side; i++) for (var j = 0; j < side; j++) pts.push([(2 * i - side + 1) / norm, (2 * j - side + 1) / norm]);
    return pts;
  };
  LAB.psk = function (M) {
    var pts = [];
    for (var i = 0; i < M; i++) { var a = 2 * Math.PI * i / M; pts.push([Math.cos(a), Math.sin(a)]); }
    return pts;
  };
  // ضوضاء غاوسية بسيطة (Box–Muller) لتوليد سحابة النقاط حول الرموز.
  LAB.randn = function () {
    var u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };

  /* ================= مصنع المحطات ================= */
  // LAB.simple: يبني المحطة من تعريف مختصر. بياخد عنوانها ونصوصها ومتحكماتها،
  // ودالة render اللي بتحسب الأرقام وترسم. الباقي (لوحة الرسم، بطاقات الأرقام،
  // إعادة الرسم عند تغيير الحجم، التنظيف) المكتبة بتتولاه.
  LAB.simple = function (spec) {
    LAB.define({
      id: spec.id, num: spec.num, category: spec.category, icon: spec.icon,
      title: spec.title, subtitle: spec.subtitle, card: spec.card, fact: spec.fact,
      tryThis: spec.tryThis, schematic: spec.schematic !== false, model: spec.model, source: spec.source,
      plain: spec.plain,
      init: function (api) {
        var st, ready = false;
        var metrics = {};
        (spec.metrics || []).forEach(function (m) { metrics[m.key] = api.metric({ label: m.label, unit: m.unit }); });
        var state = {};
        function draw() {
          if (!ready || !st) return;
          var ctx = st.ctx, w = st.w, h = st.h;
          ctx.clearRect(0, 0, w, h);
          var g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, '#050a14'); g.addColorStop(1, '#03060c');
          ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
          var view = LAB.view(ctx, w, h);
          try { spec.render(view, state, metrics, api); }
          catch (e) { console.error('station ' + spec.num + ' render failed: ' + (e && e.stack ? e.stack : e)); }
        }
        st = api.stage({ ratio: spec.ratio || 0.58, onDraw: function () { draw(); } });
        (spec.controls || []).forEach(function (c) {
          var key = c.key;
          if (c.type === 'seg') {
            state[key] = c.value;
            api.ui.segmented(api.panel, {
              label: c.label, options: c.options, value: c.value,
              onchange: function (v) { state[key] = v; draw(); }
            });
          } else if (c.type === 'toggle') {
            state[key] = !!c.value;
            api.ui.toggle(api.panel, {
              label: c.label, value: c.value, onLabel: c.onLabel, offLabel: c.offLabel,
              onchange: function (v) { state[key] = v; draw(); }
            });
          } else if (c.type === 'button') {
            api.ui.button(api.panel, { label: c.label, onclick: function () { if (c.onclick) c.onclick(state, draw); } });
          } else {
            state[key] = c.value;
            api.ui.slider(api.panel, {
              label: c.label, min: c.min, max: c.max, step: c.step, value: c.value,
              format: c.format, digits: c.digits,
              oninput: function (v) { state[key] = v; draw(); }
            });
          }
        });
        ready = true;
        st.redraw();
        if (spec.tick) api.anim(function (dt) { spec.tick(dt, state, draw); });
      }
    });
  };
})();
