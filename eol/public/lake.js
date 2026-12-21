/* The lake of lights: draws the light on top of four still paintings, and answers the reader's touch.
   Units are the painting's own: 1672 wide, 1450 tall.
   Three speeds of time: seconds (shimmer, breathing flames, twinkle), minutes (fireflies, a slow shooting star,
   lanterns arriving), and the reader's own touch (rings on the water, moonlight trails, stars that answer,
   hold to set a lantern). Sound is off until the reader turns it on, and is made here, with no audio files.
   "Stay a while" fills the screen, lets the words fade when idle, keeps the screen awake and can dim to dark.
   Only light moves, nothing rises, no flashing. Under Calm or reduced motion one still frame is drawn and the
   touch answers with sound only. Drawing stops when the lake is off screen or the tab is hidden. */
(function () {
  var stage = document.querySelector('[data-lake]'); if (!stage) return;
  var wrap = stage.closest('[data-lake-wrap]') || stage;
  var sc = stage.querySelector('[data-stars]'), lc = stage.querySelector('[data-lights]'), fc = stage.querySelector('[data-fx]'), touch = stage.querySelector('[data-touch]'), cbox = stage.querySelector('.lk-c');
  var demo = JSON.parse(stage.dataset.demo || '{}'), W = 1672, H = 1450, MINE = !!stage.dataset.mine;
  var HORIZON = 791, MOON = [836, 206, 235], DOCK = [836, 1270];
  var root = document.documentElement;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('calm');
  function g(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function s(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function arr(k) { try { return JSON.parse(localStorage.getItem(k) || '[]') || []; } catch (e) { return []; } }
  function rng(i) { var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function ease(q) { q = Math.max(0, Math.min(1, q)); return q * q * (3 - 2 * q); }
  /* Your keepsakes: only your own lights. Lanterns you lit float; every line you wrote and star you placed shines. */
  if (MINE) demo = { tonight: arr('hfa-lanterns').length, stars: arr('hfa-journal').length + arr('hfa-stars').length + arr('hfa-mystars').length + arr('hfa-obs').length };

  /* ---------- Stars: about half along the faint river of stars, never on the moon. Fixed places forever. ---------- */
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
  if (!MINE) stars.slice(-3).forEach(function (st, j) { st.born = 2 + j * 20; });

  /* ---------- Lanterns: at most 40; farther ones smaller and nearer the far shore. ---------- */
  function lantern(seed, mine) {
    var d = mine ? .78 : MINE ? .45 + rng(seed + 11) * .5 : rng(seed + 11), y = 840 + d * d * 380, t = (y - 800) / 420;
    return { x0: mine ? 700 : MINE ? 520 + rng(seed + 12) * 640 : 240 + rng(seed + 12) * (W - 480), y: y, w: 26 + 92 * t, A: (mine ? 60 : 40 + 110 * t) * (rng(seed + 13) < .5 ? -1 : 1), P: 90 + rng(seed + 14) * 90, ph: rng(seed + 15) * 6.28, fl: rng(seed + 16) * 6.28, mine: !!mine };
  }
  var lights = []; for (var k = 0; k < Math.min(demo.tonight || 0, 40); k++) lights.push(lantern(k * 31 + 1));
  var shim = []; for (var m = 0; m < 34; m++) { var yy = HORIZON + 10 + rng(m + 4e3) * 520, spread = 30 + (yy - HORIZON) * .32; shim.push({ x: MOON[0] + (rng(m + 5e3) - .5) * 2 * spread, y: yy, l: 18 + rng(m + 6e3) * 50 * (1 + (yy - HORIZON) / 400), p: 8 + rng(m + 7e3) * 4, ph: rng(m + 8e3) * 6.28 }); }
  var flies = []; for (var f2 = 0; f2 < 7; f2++) { var left = f2 % 2 === 0; flies.push({ cx: left ? 80 + rng(f2 + 9e3) * 330 : 1260 + rng(f2 + 9e3) * 330, cy: 1000 + rng(f2 + 9.5e3) * 330, ph: rng(f2 + 9.7e3) * 6.28, p: 5 + (f2 % 3) }); }

  var sky = stage.querySelector('.lk-sky'), cc = stage.querySelector('[data-clouds]'), cx = null;
  var img = new Image(); img.src = ((sky && sky.getAttribute('src')) || '/art/lake-sky.webp').replace('lake-sky.webp', 'lake-lantern.webp');
  /* Clouds: four thin wisps crossing the sky, in front of the moon, each at its own pace (6 to 10 minutes) */
  var CL = [[1, 60, .55, 420, .34], [2, 250, .7, 560, .28], [3, 430, .5, 360, .3], [4, 560, .62, 600, .24]].map(function (c, i) {
    var im = new Image(); im.src = img.src.replace('lake-lantern.webp', 'lake-cloud-' + c[0] + '.webp'); im.onload = function () { redraw(); };
    return { img: im, y: c[1], k: c[2], T: c[3], a: c[4], off: [.15, .62, .38, .85][i] };
  });
  function drawClouds(t) {
    if (!cx) return; cx.clearRect(0, 0, W, H);
    CL.forEach(function (c) { if (!c.img.complete || !c.img.naturalWidth) return; var w = c.img.naturalWidth * c.k, h = c.img.naturalHeight * c.k, span = W + w, q = ((still ? 0 : t) / c.T + c.off) % 1, x = -w + q * span;
      cx.globalAlpha = c.a; cx.drawImage(c.img, x, c.y, w, h); });
    cx.globalAlpha = 1;
  }
  var imgOff = new Image(); imgOff.src = img.src.replace('lake-lantern.webp', 'lake-lantern-off.webp'); imgOff.onload = function () { redraw(); };
  var WAIT = [760, 1262], greet = -99, findT = -99;
  var today = new Date().toISOString().slice(0, 10), mine = null;
  try { var saved = JSON.parse(g('hfa-lake') || 'null'); if (!MINE && saved && saved.d === today) mine = lantern(777, true); } catch (e) {}
  if (mine) lights.push(mine);

  /* ---------- Touch state ---------- */
  var ripples = [], trail = [], tapped = null, shoot = null, nextShoot = 45, nextArrive = 70, ptr = null, fly = null, hold = null;

  /* ---------- Canvas sizing: every canvas covers the whole painting box, so units map the same way. ---------- */
  var sx, lx, fx, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function fit(cv, k) { var r = cv.getBoundingClientRect(); cv.width = Math.max(1, Math.round(r.width * dpr)); cv.height = Math.max(1, Math.round(r.height * dpr)); var ctx = cv.getContext('2d'); ctx.setTransform(dpr * r.width / W, 0, 0, dpr * r.width / W, 0, 0); return ctx; }
  function size() { sx = fit(sc); lx = fit(lc); if (fc) fx = fit(fc); if (cc) cx = fit(cc); }
  function units(e) { var r = cbox.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.width * W }; }

  /* ---------- Drawing ---------- */
  function drawStars(t) {
    sx.clearRect(0, 0, W, H);
    if (riverGlow) { var gr = sx.createLinearGradient(0, 630, W, -150); gr.addColorStop(0, 'rgba(220,225,255,0)'); gr.addColorStop(.5, 'rgba(220,225,255,' + riverGlow * .4 + ')'); gr.addColorStop(1, 'rgba(220,225,255,0)'); sx.fillStyle = gr; sx.fillRect(0, 0, W, HORIZON); }
    sx.fillStyle = '#FFF8E6';
    for (var i = 0; i < stars.length; i++) {
      var st = stars[i], a = st.a, r = st.r;
      if (st.tw && !still) a *= .55 + .45 * Math.sin(t * 6.283 / st.p + st.ph);
      if (st.born !== undefined && !still) a *= Math.max(0, Math.min(1, (t - st.born) / 6));
      if (st.boost !== undefined) { var bq = still ? 0 : (t - st.boost) / 5; if (bq < 1) { a = Math.min(1, a + (1 - bq) * .7); r *= 1 + (1 - bq) * 1.2; } }
      if (a <= 0) continue;
      sx.globalAlpha = a; sx.beginPath(); sx.arc(st.x, st.y, r, 0, 6.283); sx.fill();
      if (r > 1.8 || MINE) { sx.globalAlpha = a * .25; sx.beginPath(); sx.arc(st.x, st.y, r * 3, 0, 6.283); sx.fill(); }
    }
    if (tapped) { var tq = still ? 0 : (t - tapped.t) / 5; if (tq < 1) { sx.globalAlpha = (1 - tq) * .35; sx.strokeStyle = '#E8E6FF'; sx.lineWidth = 1.2; tapped.n.forEach(function (o) { sx.beginPath(); sx.moveTo(tapped.s.x, tapped.s.y); sx.lineTo(o.x, o.y); sx.stroke(); }); } else tapped = null; }
    if (shoot) {
      var q = (t - shoot.t) / 4;
      if (q >= 1) shoot = null; else {
        var e = ease(q), hx = shoot.x + 520 * e, hy = shoot.y + 170 * e, tx = hx - 150, ty = hy - 49;
        var sg = sx.createLinearGradient(tx, ty, hx, hy); sg.addColorStop(0, 'rgba(255,250,235,0)'); sg.addColorStop(1, 'rgba(255,250,235,' + (.7 * Math.sin(Math.PI * q)) + ')');
        sx.globalAlpha = 1; sx.strokeStyle = sg; sx.lineWidth = 2; sx.lineCap = 'round'; sx.beginPath(); sx.moveTo(tx, ty); sx.lineTo(hx, hy); sx.stroke();
      }
    }
    sx.globalAlpha = 1;
  }

  function drawLights(t) {
    lx.clearRect(0, 0, W, H);
    lx.lineCap = 'round';
    for (var i = 0; i < shim.length; i++) {
      var h = shim[i], a = .1 + .12 * (still ? .5 : .5 + .5 * Math.sin(t * 6.283 / h.p + h.ph));
      lx.globalAlpha = a; lx.strokeStyle = '#EEF0FF'; lx.lineWidth = 2.2; lx.beginPath(); lx.moveTo(h.x - h.l / 2, h.y); lx.lineTo(h.x + h.l / 2, h.y); lx.stroke();
    }
    /* moonlight trails drawn by a finger or the mouse */
    trail = trail.filter(function (p) { return t - p.t < 4; });
    trail.forEach(function (p) { var q = (t - p.t) / 4; lx.globalAlpha = (1 - q) * .5; lx.strokeStyle = '#F4F2FF'; lx.lineWidth = 2; lx.beginPath(); lx.moveTo(p.x - p.l, p.y); lx.lineTo(p.x + p.l, p.y); lx.stroke(); });
    /* rings on the water: two soft rings, 4 seconds each */
    ripples = ripples.filter(function (rp) { return t - rp.t < 5; });
    ripples.forEach(function (rp) {
      for (var j = 0; j < 2; j++) { var q = (t - rp.t - j * .7) / 4; if (q <= 0 || q >= 1) continue; var rx = (14 + 150 * ease(q)) * rp.k;
        lx.globalAlpha = (1 - q) * .45; lx.strokeStyle = '#E6E8FF'; lx.lineWidth = 1.8; lx.beginPath(); lx.ellipse(rp.x, rp.y, rx, rx * .22, 0, 0, 6.283); lx.stroke(); }
    });
    lx.globalAlpha = 1;
    /* the far hills' soft reflection, so the shore meets the water without a hard line */
    var hz = lx.createLinearGradient(0, HORIZON - 30, 0, HORIZON + 60); hz.addColorStop(0, 'rgba(64,74,150,0)'); hz.addColorStop(.3, 'rgba(64,74,150,.75)'); hz.addColorStop(1, 'rgba(40,52,112,0)');
    lx.fillStyle = hz; lx.fillRect(0, HORIZON - 30, W, 90);
    var order = lights.slice().sort(function (a, b) { return a.y - b.y; });
    for (var j = 0; j < order.length; j++) if (!gliding(order[j], t)) drawOne(lx, order[j], t);
  }
  function gliding(L, t) { return L.from && !still && t < L.from.t + L.from.d; }
  /* one lantern: warm glow, a stretched reflection, the painted lantern, and a soft gold ring if it is yours */
  function drawOne(ctx, L, t) {
    var x = L.x0 + (still ? 0 : L.A * Math.sin(t * 6.283 / L.P + L.ph)), y = L.y + (still ? 0 : 2.5 * Math.sin(t * 6.283 / 7 + L.ph)), w = L.w;
    if (L.from && !still) { var gq = ease((t - L.from.t) / L.from.d); x = L.from.x + (x - L.from.x) * gq; y = L.from.y + (y - L.from.y) * gq; w = L.from.w ? L.from.w + (L.w - L.from.w) * gq : L.w; }
    L.cx = x; L.cy = y;
    var br = .7 + .3 * (still ? .6 : Math.sin(t * 6.283 / 6 + L.fl)), gq2 = (t - greet) / 4;
    if (gq2 > 0 && gq2 < 1 && !L.mine) br += .55 * Math.sin(Math.PI * gq2);
    var glow = ctx.createRadialGradient(x, y, 0, x, y, w * 1.3); glow.addColorStop(0, 'rgba(255,214,130,' + Math.min(.7, .38 * br) + ')'); glow.addColorStop(1, 'rgba(255,214,130,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y, w * 1.3, 0, 6.283); ctx.fill();
    ctx.save(); ctx.translate(x, y + w * .55); ctx.scale(1, 2.4); var rf = ctx.createRadialGradient(0, 0, 0, 0, 0, w * .5); rf.addColorStop(0, 'rgba(255,220,150,' + Math.min(.5, .24 * br) + ')'); rf.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = rf; ctx.beginPath(); ctx.arc(0, 0, w * .5, 0, 6.283); ctx.fill(); ctx.restore();
    if (img.complete && img.naturalWidth) { var hgt = w * img.naturalHeight / img.naturalWidth; ctx.globalAlpha = Math.min(1, .85 + .15 * br); ctx.drawImage(img, x - w / 2, y - hgt * .55, w, hgt); ctx.globalAlpha = 1; }
    if (L.mine) { var fq = (t - findT) / 6, extra = fq > 0 && fq < 1 ? Math.sin(Math.PI * fq) : 0;
      ctx.strokeStyle = 'rgba(244,196,98,' + (.45 + .5 * extra) + ')'; ctx.lineWidth = 1.5 + 1.5 * extra; ctx.beginPath(); ctx.ellipse(x, y + w * .12, w * (.85 + .5 * extra), w * (.32 + .18 * extra), 0, 0, 6.283); ctx.stroke(); }
  }

  function dot(ctx, x, y, r, a) { var gl = ctx.createRadialGradient(x, y, 0, x, y, r * 5); gl.addColorStop(0, 'rgba(255,236,170,' + a + ')'); gl.addColorStop(.25, 'rgba(255,226,140,' + a * .45 + ')'); gl.addColorStop(1, 'rgba(255,226,140,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y, r * 5, 0, 6.283); ctx.fill(); }
  function drawFx(t, dt) {
    if (!fx) return; fx.clearRect(0, 0, W, H);
    if (!still) flies.forEach(function (f, i) { var a = Math.pow(Math.max(0, Math.sin(t * 6.283 / f.p + f.ph)), 2) * .85; if (a < .02) return; dot(fx, f.cx + 55 * Math.sin(t / (9 + i) + f.ph), f.cy + 32 * Math.sin(t / (7 + i) + f.ph * 2), 2.6, a); });
    if (fly && ptr && !still) { var kq = Math.min(1, dt * 1.3); fly.x += (ptr.x - fly.x) * kq; fly.y += (ptr.y - fly.y) * kq; dot(fx, fly.x, fly.y, 2.8, .8 + .15 * Math.sin(t * 6.283 / 4)); }
    if (form && !mine && imgOff.complete && imgOff.naturalWidth) {
      var ww = 84, wh = ww * imgOff.naturalHeight / imgOff.naturalWidth, pulse = still ? .5 : .5 + .5 * Math.sin(t * 6.283 / 6);
      var wg = fx.createRadialGradient(WAIT[0], WAIT[1] - wh * .3, 0, WAIT[0], WAIT[1] - wh * .3, 90); wg.addColorStop(0, 'rgba(255,226,160,' + (.16 + .2 * pulse) + ')'); wg.addColorStop(1, 'rgba(255,226,160,0)');
      fx.fillStyle = wg; fx.beginPath(); fx.arc(WAIT[0], WAIT[1] - wh * .3, 90, 0, 6.283); fx.fill();
      fx.drawImage(imgOff, WAIT[0] - ww / 2, WAIT[1] - wh, ww, wh);
    }
    lights.forEach(function (L) { if (gliding(L, t)) drawOne(fx, L, t); });
    if (hold) { var hq = Math.min(1, (t - hold.t) / 1.4); dot(fx, hold.x, hold.y, 4 + 10 * hq, .3 + .6 * hq); }
  }

  /* ---------- Minutes: a slow shooting star now and then, and (preview only) a lantern arriving from the shore ---------- */
  function minutes(t) {
    if (still || MINE) return;
    if (t > nextShoot && !shoot) { shoot = { t: t, x: 120 + Math.random() * 700, y: 40 + Math.random() * 220 }; nextShoot = t + 240 + Math.random() * 120; }
    if (t > nextArrive) { nextArrive = t + 150 + Math.random() * 90; if (lights.length < 41) { var L = lantern(1000 + Math.floor(t)), side = Math.random() < .5; L.from = { t: t, d: 24, x: side ? -60 : W + 60, y: L.y + 40, s: 1 }; lights.push(L); } }
  }

  var t0 = performance.now(), last = t0, run = false, raf = 0, vis = true;
  function now() { return (performance.now() - t0) / 1000; }
  function frame(ts) { var t = (ts - t0) / 1000, dt = Math.min(.1, (ts - last) / 1000); last = ts; minutes(t); drawStars(t); drawClouds(t); drawLights(t); drawFx(t, dt); if (run) raf = requestAnimationFrame(frame); }
  function go() { if (still) { frame(performance.now()); return; } if (!run && vis && !document.hidden && !dimmed) { run = true; last = performance.now(); raf = requestAnimationFrame(frame); } }
  function stop() { run = false; cancelAnimationFrame(raf); }
  function redraw() { if (!run) frame(performance.now()); }
  var dimmed = false;
  size(); img.onload = redraw; go();
  addEventListener('resize', function () { size(); redraw(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting || root.classList.contains('lk-staying'); vis ? go() : stop(); }).observe(stage);
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : go(); });

  /* ---------- Sound: made here with Web Audio, only after the reader turns it on ---------- */
  var AC = null, master = null, verb = null, ambient = [], crickets = 0, soundOn = false;
  var PENT = [196, 220, 261.63, 293.66, 329.63, 392, 440, 523.25, 587.33];
  function noise(kind) { var len = AC.sampleRate * 4, buf = AC.createBuffer(1, len, AC.sampleRate), d = buf.getChannelData(0), l = 0; for (var i = 0; i < len; i++) { var w = Math.random() * 2 - 1; if (kind === 'brown') { l = (l + .02 * w) / 1.02; d[i] = l * 3.5; } else d[i] = w * .5; } var src = AC.createBufferSource(); src.buffer = buf; src.loop = true; return src; }
  function lfo(freq, depth, param) { var o = AC.createOscillator(), gn = AC.createGain(); o.frequency.value = freq; gn.gain.value = depth; o.connect(gn); gn.connect(param); o.start(); ambient.push(o); }
  function startAudio() {
    if (!AC) {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return false; AC = new C();
      master = AC.createGain(); master.gain.value = 0; master.connect(AC.destination);
      /* a small room: two soft echoes, darkened */
      verb = AC.createDelay(1); verb.delayTime.value = .29; var fb = AC.createGain(); fb.gain.value = .38; var tone = AC.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 1800;
      verb.connect(tone); tone.connect(fb); fb.connect(verb); tone.connect(master);
      /* water lapping: brown noise, low, swelling every ~8 seconds */
      var wn = noise('brown'), wf = AC.createBiquadFilter(), wg = AC.createGain(); wf.type = 'lowpass'; wf.frequency.value = 420; wg.gain.value = .22; wn.connect(wf); wf.connect(wg); wg.connect(master); lfo(.12, .12, wg.gain); wn.start(); ambient.push(wn);
      /* a far breeze: soft noise whose colour drifts */
      var bn = noise('white'), bf = AC.createBiquadFilter(), bg = AC.createGain(); bf.type = 'bandpass'; bf.frequency.value = 700; bf.Q.value = .6; bg.gain.value = .035; bn.connect(bf); bf.connect(bg); bg.connect(master); lfo(.05, 280, bf.frequency); lfo(.07, .02, bg.gain); bn.start(); ambient.push(bn);
    }
    AC.resume(); master.gain.cancelScheduledValues(AC.currentTime); master.gain.setTargetAtTime(.7, AC.currentTime, 1.2);
    clearTimeout(crickets); cricket(); return true;
  }
  function stopAudio() { if (!AC) return; master.gain.cancelScheduledValues(AC.currentTime); master.gain.setTargetAtTime(0, AC.currentTime, .5); clearTimeout(crickets); }
  function pan(x) { var p = AC.createStereoPanner ? AC.createStereoPanner() : null; if (p) p.pan.value = Math.max(-.7, Math.min(.7, (x / W - .5) * 1.4)); return p; }
  function out(node, x, wet) { var p = pan(x), dst = p || master; if (p) p.connect(master); node.connect(dst); if (wet) { var s2 = AC.createGain(); s2.gain.value = wet; node.connect(s2); s2.connect(verb); } }
  function note(freq, x, kind) {
    if (!soundOn || !AC) return; var t = AC.currentTime, o = AC.createOscillator(), gn = AC.createGain();
    o.type = kind === 'star' ? 'sine' : 'triangle'; o.frequency.value = freq;
    gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(kind === 'star' ? .09 : .14, t + .04); gn.gain.exponentialRampToValueAtTime(.0001, t + (kind === 'star' ? 3.2 : 2.6));
    o.connect(gn); out(gn, x, .5); o.start(t); o.stop(t + 3.4);
    if (kind === 'star') { var o2 = AC.createOscillator(), g2 = AC.createGain(); o2.frequency.value = freq * 2.76; g2.gain.setValueAtTime(.025, t); g2.gain.exponentialRampToValueAtTime(.0001, t + 1.6); o2.connect(g2); out(g2, x, .4); o2.start(t); o2.stop(t + 1.8); }
  }
  function burst(x, f, q, dur, vol, at) { var t = AC.currentTime + (at || 0), n = noise('white'), bp = AC.createBiquadFilter(), gn = AC.createGain(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q; gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(vol, t + .01); gn.gain.exponentialRampToValueAtTime(.0001, t + dur); n.connect(bp); bp.connect(gn); out(gn, x, .2); n.start(t); n.stop(t + dur + .05); }
  function lightSound(x) { if (!soundOn || !AC) return; burst(x, 3200, 1.2, .5, .06, 0); burst(x, 2400, .8, .35, .05, .18); burst(x, 5200, 2, .12, .08, .55); note(PENT[2], x, 'star'); }
  function cricket() { if (!soundOn || !AC) return; var t = AC.currentTime, x = Math.random() < .5 ? 150 : W - 150; for (var i = 0; i < 3; i++) { var o = AC.createOscillator(), gn = AC.createGain(); o.frequency.value = 4300 + Math.random() * 300; gn.gain.setValueAtTime(0, t + i * .09); gn.gain.linearRampToValueAtTime(.012, t + i * .09 + .01); gn.gain.linearRampToValueAtTime(0, t + i * .09 + .05); o.connect(gn); out(gn, x, 0); o.start(t + i * .09); o.stop(t + i * .09 + .06); } crickets = setTimeout(cricket, 1800 + Math.random() * 3500); }

  /* ---------- Touch: tap the water or a star, drag a trail, hold to set your lantern ---------- */
  var form = document.querySelector('[data-lk-form]');
  function waterNote(p) { return PENT[Math.max(0, Math.min(PENT.length - 1, Math.floor(p.x / W * PENT.length)))]; }
  function tapAt(p) {
    var t = now();
    if (form && !mine && Math.abs(p.x - WAIT[0]) < 70 && p.y > WAIT[1] - 110 && p.y < WAIT[1] + 20) { var inp = form.querySelector('input'); inp.focus({ preventScroll: true }); form.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' }); return; }
    if (p.y > HORIZON + 8) { var k = .35 + (p.y - HORIZON) / 560; if (!still) ripples.push({ x: p.x, y: p.y, t: t, k: k }); note(waterNote(p), p.x, 'water'); }
    else { var best = null, bd = 60 * 60; stars.forEach(function (st) { var d = (st.x - p.x) * (st.x - p.x) + (st.y - p.y) * (st.y - p.y); if (d < bd) { bd = d; best = st; } });
      if (best) { best.boost = t; var near = stars.filter(function (o) { return o !== best; }).sort(function (a, b) { return Math.hypot(a.x - best.x, a.y - best.y) - Math.hypot(b.x - best.x, b.y - best.y); }).slice(0, 3); tapped = { s: best, n: near, t: t }; note(PENT[Math.max(0, Math.min(8, 8 - Math.floor(best.y / HORIZON * 9)))] * 2, best.x, 'star'); } }
    redraw();
  }
  if (touch) {
    var down = null;
    touch.addEventListener('pointerdown', function (e) {
      var p = units(e); down = { x: e.clientX, y: e.clientY, p: p, t: now(), id: e.pointerId, moved: false };
      if (form && !mine && p.y > HORIZON + 30) hold = { x: p.x, y: p.y, t: now() };
      if (e.pointerType === 'mouse' || root.classList.contains('lk-staying')) { try { touch.setPointerCapture(e.pointerId); } catch (er) {} }
    });
    touch.addEventListener('pointermove', function (e) {
      var p = units(e);
      if (e.pointerType === 'mouse') { ptr = p; if (!fly) fly = { x: p.x, y: p.y }; }
      if (!down) return;
      if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 10) { down.moved = true; hold = null; }
      if (down.moved && p.y > HORIZON + 8 && (e.pointerType === 'mouse' || root.classList.contains('lk-staying'))) {
        var lp = trail[trail.length - 1]; if (!lp || Math.hypot(lp.x - p.x, lp.y - p.y) > 22) { trail.push({ x: p.x, y: p.y, t: now(), l: 10 + Math.random() * 22 }); if (soundOn && Math.random() < .25) note(waterNote(p), p.x, 'water'); }
      }
    });
    touch.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { ptr = null; fly = null; } });
    function up(e) { if (!down) return; var d = down; down = null; var h = hold; hold = null; if (d.moved) return; if (h && now() - h.t >= 1.4) { setLantern(h); return; } tapAt(d.p); }
    touch.addEventListener('pointerup', up);
    touch.addEventListener('pointercancel', function () { down = null; hold = null; });
    /* a held press sets the lantern as soon as the flame has caught, without waiting for the finger to lift */
    setInterval(function () { if (hold && down && !down.moved && now() - hold.t >= 1.4) { var h = hold; hold = null; down = null; setLantern(h); } }, 120);
  }

  /* ---------- First visit: one ring spreads once, and a small line says "Touch the water" until the first touch ---------- */
  var nudge = wrap.querySelector('[data-nudge]');
  if (nudge && !g('hfa-lake-touched')) {
    nudge.hidden = false;
    if (!still) setTimeout(function () { ripples.push({ x: 620, y: 1010, t: now(), k: .8 }); }, 3000);
    if (touch) touch.addEventListener('pointerdown', function () { s('hfa-lake-touched', '1'); nudge.hidden = true; }, { once: true });
  }

  /* ---------- Stay a while: the lake fills the screen, words fade when idle, optional sleep timer ---------- */
  var stayBtn = wrap.querySelector('[data-stay]'), leaveBtn = wrap.querySelector('[data-leave]'), sndBtns = [].slice.call(wrap.querySelectorAll('[data-sound]')), cyc = wrap.querySelector('[data-timer-cycle]'), STEPS = [0, 3, 10, 30], si = 0, dim = wrap.querySelector('[data-dim]'), hint = wrap.querySelector('[data-hint]');
  var lock = null, idleT = 0, sleepT = 0;
  function idle() { root.classList.remove('lk-idle'); clearTimeout(idleT); if (root.classList.contains('lk-staying')) idleT = setTimeout(function () { var ae = document.activeElement, kb = false; try { kb = wrap.contains(ae) && ae.matches(':focus-visible'); } catch (er) {} if (!kb) root.classList.add('lk-idle'); }, 20000); }
  function wake() { if ('wakeLock' in navigator) navigator.wakeLock.request('screen').then(function (l) { lock = l; }, function () {}); }
  function enter() {
    root.classList.add('lk-staying'); vis = true; size(); go(); idle(); wake();
    if (wrap.requestFullscreen) wrap.requestFullscreen().catch(function () {});
    if (leaveBtn) leaveBtn.focus();
  }
  function leave() {
    root.classList.remove('lk-staying', 'lk-idle'); clearTimeout(idleT); clearTimeout(sleepT); undim();
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
    if (lock) { lock.release().catch(function () {}); lock = null; }
    si = 0; if (cyc) cyc.querySelector('[data-timer-word]').textContent = 'No sleep timer';
    size(); redraw(); if (stayBtn) stayBtn.focus();
  }
  function undim() { dimmed = false; if (dim) dim.classList.remove('on'); go(); }
  function sleepIn(min) {
    clearTimeout(sleepT); undim(); if (!min) return;
    sleepT = setTimeout(function () { if (dim) dim.classList.add('on'); if (soundOn && AC) master.gain.setTargetAtTime(0, AC.currentTime, 15);
      sleepT = setTimeout(function () { dimmed = true; stop(); if (lock) { lock.release().catch(function () {}); lock = null; } }, 62000); }, min * 60000);
  }
  if (stayBtn) {
    wrap.querySelectorAll('[data-js]').forEach(function (n) { n.hidden = false; });
    stayBtn.addEventListener('click', enter);
    leaveBtn.addEventListener('click', leave);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('lk-staying')) leave(); else idle(); });
    document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && root.classList.contains('lk-staying')) leave(); else { size(); redraw(); } });
    ['pointermove', 'pointerdown', 'touchstart'].forEach(function (ev) { wrap.addEventListener(ev, function () { idle(); if (dimmed || (dim && dim.classList.contains('on'))) { undim(); if (soundOn) startAudio(); } }, { passive: true }); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && root.classList.contains('lk-staying')) wake(); });
    sndBtns.forEach(function (b) { b.addEventListener('click', function () {
      soundOn = !soundOn; if (soundOn && !startAudio()) soundOn = false; if (!soundOn) stopAudio();
      sndBtns.forEach(function (x) { x.setAttribute('aria-pressed', String(soundOn)); x.querySelector('[data-sound-word]').textContent = soundOn ? 'Sound on' : 'Sound off'; });
      s('hfa-lake-sound', soundOn ? '1' : '0');
    }); });
    if (cyc) cyc.addEventListener('click', function () { si = (si + 1) % STEPS.length; var mm = STEPS[si]; cyc.querySelector('[data-timer-word]').textContent = mm ? 'Dim to dark in ' + mm + ' min' : 'No sleep timer'; sleepIn(mm); });
  }

  /* ---------- Your lantern: one a day. Set down from the form (from the dock) or by holding the water. ---------- */
  if (!form) return;
  var done = document.querySelector('[data-lk-done]'), cnt = document.querySelector('[data-count]');
  var after = document.querySelector('[data-after]'), findBtn = document.querySelector('[data-find]');
  function say(name) {
    done.hidden = false; form.hidden = true; if (after) after.hidden = false;
    done.textContent = (name ? 'Your lantern for ' + name : 'Your lantern') + ' is on the water tonight. You can find it again in your keepsakes.';
    if (hint) hint.textContent = 'Tap the water or a star. Drag across the water to draw moonlight.';
  }
  if (mine) { var sv = JSON.parse(g('hfa-lake') || '{}'); say(sv.n || ''); } else form.hidden = false;
  function setLantern(at) {
    if (mine) return;
    var n = form.querySelector('input').value.trim().slice(0, 40);
    s('hfa-lake', JSON.stringify({ d: today, n: n }));
    var keep = arr('hfa-lanterns'); keep.push({ n: n, d: today, lake: 1 }); s('hfa-lanterns', JSON.stringify(keep));
    /* Shared lake: only the light is sent, never the name. */
    var share = document.getElementById('lkShare');
    if (stage.getAttribute('data-live') && share && share.checked && window.fetch) {
      fetch('/api/lake', { method: 'POST', headers: { accept: 'application/json' }, keepalive: true }).then(function (r) { return r.json(); }).then(function (c) {
        var line = document.querySelector('[data-lake-line]'); if (!line || !c || typeof c.tonight !== 'number') return;
        line.textContent = c.tonight === 1 ? 'Yours is the only lantern set down on the shared lake in the last day.' : 'Yours is one of ' + c.tonight.toLocaleString('en-US') + ' lanterns set down on the shared lake in the last day.';
      }).catch(function () {});
    }
    mine = lantern(777, true);
    var t1 = now();
    if (at) { mine.x0 = Math.max(200, Math.min(W - 200, at.x)); mine.y = Math.max(860, Math.min(1180, at.y)); mine.w = 26 + 92 * (mine.y - 800) / 420; mine.from = { t: t1, d: 3, x: at.x, y: at.y, w: mine.w * 1.2 }; }
    else mine.from = { t: t1 + 1.2, d: 8, x: WAIT[0], y: WAIT[1] - 20, w: 64 };
    lights.push(mine); lightSound(mine.x0); form.hidden = true;
    /* the dove wakes as the lantern leaves the dock, watches it settle, then goes back to sleep */
    var wakeAt = Math.max(0, mine.from.t - t1) * 1000, wakeFor = (mine.from.d + 9) * 1000;
    setTimeout(function () { stage.classList.add('lk-awake'); setTimeout(function () { stage.classList.remove('lk-awake'); }, wakeFor); }, wakeAt);
    /* the ceremony: the flame catches, the lantern glides out, rings spread, and every lantern brightens to greet it */
    if (!still) {
      var end = (mine.from.t - t1) + mine.from.d;
      setTimeout(function () { var p = { x: (mine.from.x + mine.x0) / 2, y: (mine.from.y + mine.y) / 2 }; ripples.push({ x: p.x, y: p.y + 10, t: now(), k: .8 }); note(PENT[3], p.x, 'water'); }, (end * .45) * 1000);
      setTimeout(function () { ripples.push({ x: mine.cx || mine.x0, y: (mine.cy || mine.y) + 8, t: now(), k: .9 }); greet = now(); note(PENT[5], mine.x0, 'star'); }, end * 1000);
    }
    if (still) say(n); else setTimeout(function () { say(n); }, ((mine.from.t - t1) + mine.from.d) * 1000 - 1500); redraw();
  }
  if (findBtn) findBtn.addEventListener('click', function () { findT = now(); stage.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' }); go(); redraw(); });
  form.addEventListener('submit', function (e) { e.preventDefault(); setLantern(null); });
})();
