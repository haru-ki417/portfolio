/* トップの「読影室のワークステーション」— 十字線がポインターを追い、4 つ目の画面に生体信号の波形を流す（ライブラリなし） */
(function () {
  'use strict';
  var doc = document;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* 十字線と座標 */
  Array.prototype.forEach.call(doc.querySelectorAll('.vp'), function (vp) {
    var xy = vp.querySelector('[data-xy]');
    var img = vp.querySelector('img');
    var move = function (e) {
      var r = vp.getBoundingClientRect();
      var x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      var y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      vp.style.setProperty('--x', (x * 100).toFixed(2) + '%');
      vp.style.setProperty('--y', (y * 100).toFixed(2) + '%');
      if (xy) {
        var w = img && img.naturalWidth ? img.naturalWidth : 512, h = img && img.naturalHeight ? img.naturalHeight : 512;
        xy.textContent = 'X ' + String(Math.round(x * w)).padStart(3, '0') + '  Y ' + String(Math.round(y * h)).padStart(3, '0');
      }
    };
    var leave = function () { vp.style.setProperty('--x', '50%'); vp.style.setProperty('--y', '50%'); };
    vp.addEventListener('pointermove', move);
    vp.addEventListener('pointerleave', leave);
  });

  /* 生体信号の画面（心電図・脈波・加速度） */
  var cv = doc.getElementById('vp-wave');
  if (!cv) return;
  var ctx = cv.getContext('2d'), W = 0, H = 0, head = 0, last = 0, raf = 0, visible = true;
  var hrEl = doc.getElementById('vp-hr');
  var ecg = function (p) {
    var g = function (c, w, a) { return a * Math.exp(-Math.pow((p - c) / w, 2)); };
    return g(.18, .03, .14) - g(.36, .009, .16) + g(.385, .012, 1) - g(.41, .01, .28) + g(.62, .05, .26);
  };
  var pleth = function (p) {
    var up = p < .2 ? Math.sin(p / .2 * Math.PI / 2) : 0;
    var down = p >= .2 ? Math.exp(-(p - .2) * 3.4) * (1 + .2 * Math.exp(-Math.pow((p - .48) / .06, 2))) : 0;
    return up + down;
  };
  var CH = [
    { name: 'ECG  II', col: '#3ef0a6', fn: ecg, per: 118, amp: .78 },
    { name: 'PLETH', col: '#5cc8ff', fn: pleth, per: 118, amp: .5, off: .12 },
    { name: 'ACC  Z', col: '#ffb547', fn: function (p) { return Math.sin(p * Math.PI * 2 * 5) * (.55 + .2 * Math.sin(p * Math.PI * 2)); }, per: 300, amp: .42 }
  ];
  var data = [];
  var resize = function () {
    var r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(10, Math.round(r.width)); H = Math.max(10, Math.round(r.height));
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    data = CH.map(function (c) { var a = new Array(W); for (var x = 0; x < W; x++) a[x] = sample(c, x); return a; });
    head = 0;
  };
  var sample = function (c, x) { return c.fn(((x / c.per) + (c.off || 0)) % 1) + (Math.random() - .5) * .025; };
  var draw = function (sweep) {
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 1;
    for (var gx = 0; gx < W; gx += 24) { ctx.beginPath(); ctx.moveTo(gx + .5, 0); ctx.lineTo(gx + .5, H); ctx.stroke(); }
    for (var gy = 0; gy < H; gy += 24) { ctx.beginPath(); ctx.moveTo(0, gy + .5); ctx.lineTo(W, gy + .5); ctx.stroke(); }
    var top = 34, band = (H - top - 30) / CH.length;
    CH.forEach(function (c, i) {
      var mid = top + band * (i + .62), amp = band * c.amp, d = data[i];
      ctx.lineWidth = 1.7; ctx.lineJoin = 'round'; ctx.strokeStyle = c.col; ctx.shadowColor = c.col; ctx.shadowBlur = 8;
      ctx.beginPath();
      var on = false;
      for (var x = 0; x < W; x++) {
        if (sweep) { var a = (x - head + W) % W; if (a > 0 && a <= 16) { on = false; continue; } }
        var y = mid - d[x] * amp;
        if (!on) { ctx.moveTo(x, y); on = true; } else ctx.lineTo(x, y);
      }
      ctx.stroke(); ctx.shadowBlur = 0;
      ctx.fillStyle = c.col; ctx.font = '500 12px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillText(c.name, 12, top + band * i + 14);
    });
  };
  var step = function (dx) {
    for (var k = 0; k < dx; k++) {
      head = (head + 1) % W;
      for (var i = 0; i < CH.length; i++) {
        if (head === 0) CH[i].off = ((CH[i].off || 0) + W / CH[i].per) % 1;
        data[i][head] = sample(CH[i], head);
      }
    }
  };
  var loop = function (t) {
    raf = 0;
    if (!visible || doc.hidden || reduce.matches) return;
    var dx = last ? Math.min(6, Math.round((t - last) / 1000 * 80)) : 1;
    if (dx > 0) { last = t; step(dx); draw(true); }
    raf = requestAnimationFrame(loop);
  };
  var start = function () {
    if (reduce.matches) { draw(false); return; }
    if (!raf) { last = 0; raf = requestAnimationFrame(loop); }
  };
  resize(); draw(!reduce.matches); start();
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); }).observe(cv);
  doc.addEventListener('visibilitychange', start);
  var rt = 0;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { resize(); draw(!reduce.matches); }, 150); });
  if (hrEl) setInterval(function () { hrEl.textContent = String(70 + Math.round(Math.random() * 4)); }, 2000);
})();
