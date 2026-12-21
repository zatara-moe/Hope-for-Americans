/* The lake of lights: draws the light on top of four still paintings. Units are the painting's own: 1672 wide,
   1450 tall. Stars keep a fixed place forever (placed from their number), lanterns drift slowly and breathe,
   the moon path shimmers. Nothing faster than 4 seconds, nothing rises. Under Calm or reduced motion one still
   frame is drawn. Drawing stops when the lake is off screen or the tab is hidden. */
(function () {
  var stage = document.querySelector('[data-lake]'); if (!stage) return;
  var sc = stage.querySelector('[data-stars]'), lc = stage.querySelector('[data-lights]');
  var demo = JSON.parse(stage.dataset.demo || '{}'), W = 1672, H = 1450, MINE = !!stage.dataset.mine;
  function arr(k) { try { return JSON.parse(localStorage.getItem(k) || '[]') || []; } catch (e) { return []; } }
  /* Your keepsakes: only your own lights. Lanterns you lit float; every line you wrote and star you placed shines. */
  if (MINE) demo = { tonight: arr('hfa-lanterns').length, stars: arr('hfa-journal').length + arr('hfa-mystars').length + arr('hfa-obs').length };
  var HORIZON = 791, MOON = [836, 206, 235], DOCK = [836, 1270];
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('calm');
  function g(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function s(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function rng(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }

  /* Stars: about half along the faint river of stars (lower left to upper right), the rest anywhere in the sky,
     never on the moon. Past 1,500 the river itself brightens instead of adding more points. */
  var N = demo.stars || 0, stars = [];
  for (var i = 0; stars.length < Math.min(N, 1500) && i < 20000; i++) {
    var a = rng(i), b = rng(i + 7e4), c = rng(i + 3e5), x, y;
    if (c < .55) { x = a * W; var along = 630 - (x / W) * 780; y = along + (b + rng(i + 9e5) - 1) * 110; }
    else { x = a * W; y = b * 740; }
    if (y < 8 || y > HORIZON - 40) continue;
    var dx = x - MOON[0], dy = y - MOON[1]; if (dx * dx + dy * dy < MOON[2] * MOON[2]) continue;
    stars.push({ x: x, y: y, r: MINE ? 2 + rng(i + 5e5) * 1.4 : .5 + Math.pow(rng(i + 5e5), 3) * 1.6, a: MINE ? .9 : .3 + rng(i + 6e5) * .55, tw: rng(i + 8e5) < .1, p: 4 + rng(i + 1e6) * 4, ph: rng(i + 2e6) * 6.28 });
  }
  var riverGlow = N > 1500 ? Math.min(.35, Math.log10(N / 1500) * .25) : 0;
  var fresh = MINE ? [] : stars.slice(-3).map(function (st, j) { st.born = 2 + j * 20; return st; });

  /* Tonight's lanterns: at most 40 drawn; farther ones are smaller and nearer the far shore. */
  function lantern(seed, mine) {
    var d = mine ? .78 : MINE ? .45 + rng(seed + 11) * .5 : rng(seed + 11), y = 840 + d * d * 380, t = (y - 800) / 420;
    return { x0: mine ? 700 : MINE ? 520 + rng(seed + 12) * 640 : 240 + rng(seed + 12) * (W - 480), y: y, w: 26 + 92 * t, A: (mine ? 60 : 40 + 110 * t) * (rng(seed + 13) < .5 ? -1 : 1), P: 90 + rng(seed + 14) * 90, ph: rng(seed + 15) * 6.28, fl: rng(seed + 16) * 6.28, mine: !!mine };
  }
  var lights = []; for (var k = 0; k < Math.min(demo.tonight || 0, 40); k++) lights.push(lantern(k * 31 + 1));
  var shim = []; for (var m = 0; m < 34; m++) { var yy = HORIZON + 10 + rng(m + 4e3) * 520, spread = 30 + (yy - HORIZON) * .32; shim.push({ x: MOON[0] + (rng(m + 5e3) - .5) * 2 * spread, y: yy, l: 18 + rng(m + 6e3) * 50 * (1 + (yy - HORIZON) / 400), p: 8 + rng(m + 7e3) * 4, ph: rng(m + 8e3) * 6.28 }); }

  var img = new Image(); img.src = (stage.querySelector('.lk-sky').getAttribute('src') || '/art/lake-sky.webp').replace('lake-sky.webp', 'lake-lantern.webp');
  var today = new Date().toISOString().slice(0, 10), mine = null, glide = null;
  try { var saved = JSON.parse(g('hfa-lake') || 'null'); if (!MINE && saved && saved.d === today) mine = lantern(777, true); } catch (e) {}
  if (mine) lights.push(mine);

  var sx, lx, k1 = 1, k2 = 1, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() {
    var r = lc.getBoundingClientRect(); k2 = r.width / W;
    lc.width = Math.round(r.width * dpr); lc.height = Math.round(r.height * dpr);
    var r2 = sc.getBoundingClientRect(); k1 = r2.width / W;
    sc.width = Math.round(r2.width * dpr); sc.height = Math.round(r2.height * dpr);
    sx = sc.getContext('2d'); lx = lc.getContext('2d');
    sx.setTransform(dpr * k1, 0, 0, dpr * k1, 0, 0); lx.setTransform(dpr * k2, 0, 0, dpr * k2, 0, 0);
  }

  function drawStars(t) {
    sx.clearRect(0, 0, W, H);
    if (riverGlow) { var gr = sx.createLinearGradient(0, 630, W, -150); gr.addColorStop(0, 'rgba(220,225,255,0)'); gr.addColorStop(.5, 'rgba(220,225,255,' + riverGlow * .4 + ')'); gr.addColorStop(1, 'rgba(220,225,255,0)'); sx.fillStyle = gr; sx.fillRect(0, 0, W, HORIZON); }
    for (var i = 0; i < stars.length; i++) {
      var st = stars[i], a = st.a;
      if (st.tw && !still) a *= .55 + .45 * Math.sin(t * 6.283 / st.p + st.ph);
      if (st.born !== undefined && !still) a *= Math.max(0, Math.min(1, (t - st.born) / 6));
      if (a <= 0) continue;
      sx.globalAlpha = a; sx.fillStyle = '#FFF8E6'; sx.beginPath(); sx.arc(st.x, st.y, st.r, 0, 6.283); sx.fill();
      if (st.r > 1.8 || MINE) { sx.globalAlpha = a * .25; sx.beginPath(); sx.arc(st.x, st.y, st.r * 3, 0, 6.283); sx.fill(); }
    }
    sx.globalAlpha = 1;
  }

  function drawLights(t) {
    lx.clearRect(0, 0, W, H);
    for (var i = 0; i < shim.length; i++) {
      var h = shim[i], a = .1 + .12 * (still ? .5 : .5 + .5 * Math.sin(t * 6.283 / h.p + h.ph));
      lx.globalAlpha = a; lx.strokeStyle = '#EEF0FF'; lx.lineWidth = 2.2; lx.lineCap = 'round';
      lx.beginPath(); lx.moveTo(h.x - h.l / 2, h.y); lx.lineTo(h.x + h.l / 2, h.y); lx.stroke();
    }
    lx.globalAlpha = 1;
    /* the far hills' soft reflection, so the shore meets the water without a hard line */
    var hz = lx.createLinearGradient(0, HORIZON - 30, 0, HORIZON + 60); hz.addColorStop(0, 'rgba(64,74,150,0)'); hz.addColorStop(.3, 'rgba(64,74,150,.75)'); hz.addColorStop(1, 'rgba(40,52,112,0)');
    lx.fillStyle = hz; lx.fillRect(0, HORIZON - 30, W, 90);
    var order = lights.slice().sort(function (a, b) { return a.y - b.y; });
    for (var j = 0; j < order.length; j++) {
      var L = order[j], x = L.x0 + (still ? 0 : L.A * Math.sin(t * 6.283 / L.P + L.ph)), y = L.y + (still ? 0 : 2.5 * Math.sin(t * 6.283 / 7 + L.ph)), w = L.w;
      if (L.mine && glide) { var q = Math.min(1, (t - glide.t0) / 8), e = q * q * (3 - 2 * q); x = DOCK[0] + (x - DOCK[0]) * e; y = DOCK[1] + (y - DOCK[1]) * e; w = L.w * (1.15 - .15 * e); }
      var br = .7 + .3 * (still ? .6 : Math.sin(t * 6.283 / 6 + L.fl));
      var glow = lx.createRadialGradient(x, y, 0, x, y, w * 1.5); glow.addColorStop(0, 'rgba(255,214,130,' + .42 * br + ')'); glow.addColorStop(1, 'rgba(255,214,130,0)');
      lx.fillStyle = glow; lx.beginPath(); lx.arc(x, y, w * 1.5, 0, 6.283); lx.fill();
      lx.save(); lx.translate(x, y + w * .55); lx.scale(1, 2.4); var rf = lx.createRadialGradient(0, 0, 0, 0, 0, w * .55); rf.addColorStop(0, 'rgba(255,220,150,' + .28 * br + ')'); rf.addColorStop(1, 'rgba(255,220,150,0)'); lx.fillStyle = rf; lx.beginPath(); lx.arc(0, 0, w * .55, 0, 6.283); lx.fill(); lx.restore();
      if (img.complete && img.naturalWidth) { var hgt = w * img.naturalHeight / img.naturalWidth; lx.globalAlpha = .85 + .15 * br; lx.drawImage(img, x - w / 2, y - hgt * .55, w, hgt); lx.globalAlpha = 1; }
      if (L.mine) { lx.strokeStyle = 'rgba(244,196,98,.45)'; lx.lineWidth = 1.5; lx.beginPath(); lx.ellipse(x, y + w * .12, w * .85, w * .32, 0, 0, 6.283); lx.stroke(); }
    }
  }

  var t0 = performance.now(), run = false, raf = 0, vis = true;
  function frame(now) { var t = (now - t0) / 1000; drawStars(t); drawLights(t); if (run) raf = requestAnimationFrame(frame); }
  function go() { if (still) { frame(t0); return; } if (!run && vis && !document.hidden) { run = true; raf = requestAnimationFrame(frame); } }
  function stop() { run = false; cancelAnimationFrame(raf); }
  size(); img.onload = function () { if (!run) frame(performance.now()); }; go();
  addEventListener('resize', function () { size(); if (!run) frame(performance.now()); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; vis ? go() : stop(); }).observe(stage);
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : go(); });

  /* Your lantern: one a day, set down at the dock, glides out in 8 seconds. Kept on this device only. */
  var f = document.querySelector('[data-lk-form]'); if (!f) return;
  var done = document.querySelector('[data-lk-done]'), cnt = document.querySelector('[data-count]');
  function say(name) {
    done.hidden = false; f.hidden = true;
    done.textContent = (name ? 'Your lantern for ' + name : 'Your lantern') + ' is on the lake with ' + (lights.length - 1) + ' others tonight. Tomorrow it will be a star.';
  }
  if (mine) { var sv = JSON.parse(g('hfa-lake') || '{}'); say(sv.n || ''); } else f.hidden = false;
  f.addEventListener('submit', function (e) {
    e.preventDefault(); var n = f.querySelector('input').value.trim().slice(0, 40);
    s('hfa-lake', JSON.stringify({ d: today, n: n }));
    var keep = []; try { keep = JSON.parse(g('hfa-lanterns') || '[]'); } catch (er) {} keep.push({ n: n, d: today, lake: 1 }); s('hfa-lanterns', JSON.stringify(keep));
    mine = lantern(777, true); lights.push(mine); glide = { t0: (performance.now() - t0) / 1000 };
    if (still) glide = null;
    cnt.textContent = lights.length + ' lanterns are on the lake tonight. ' + N.toLocaleString('en-US') + ' lights have become stars.';
    say(n); if (!run) frame(performance.now());
  });
})();
