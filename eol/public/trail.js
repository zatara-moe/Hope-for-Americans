/* The dove's lantern trail on the home page (pattern from davidzatara.com's walk): a soft trail through the page,
   the dove gliding along it as you scroll, and one short line at each stop. Wide screens only, and never under
   reduced motion, Reduce animation, Simplified reading or Quiet dove. Without this script the painted poses stay. */
(function () {
  var r = document.documentElement, j = document.querySelector('[data-journey]'); if (!j) return;
  var svg = j.querySelector('.trail'), paths = [].slice.call(svg.querySelectorAll('path')), lit = svg.querySelector('.tr-lit');
  var tv = j.querySelector('[data-traveller]'), tag = tv.querySelector('[data-tag]');
  var stops = [].slice.call(j.querySelectorAll('[data-stop]'));
  var mq = matchMedia('(min-width: 1200px) and (prefers-reduced-motion: no-preference)');
  var Y = [], X = [], Ls = [], total = 0, pts = [], cur = null, raf = 0, key = '';
  function allowed() { return mq.matches && !/\b(calm|simple|dove-quiet)\b/.test(r.className); }
  function layout() {
    var on = allowed();
    if (r.classList.contains('travelling') !== on) r.classList.toggle('travelling', on);
    if (!on) return;
    var jb = j.getBoundingClientRect(), top = jb.top + scrollY, h = j.offsetHeight;
    svg.setAttribute('width', jb.width); svg.setAttribute('height', h); svg.setAttribute('viewBox', '0 0 ' + jb.width + ' ' + h);
    pts = [].slice.call(j.querySelectorAll('[data-anchor],[data-way]')).map(function (a) { var b = a.getBoundingClientRect(); return { x: b.left + b.width / 2 - jb.left, y: b.top + b.height / 2 + scrollY - top, s: a.hasAttribute('data-anchor') ? a.closest('[data-stop]') : null }; }).sort(function (p, q) { return p.y - q.y; });
    var d = 'M' + pts[0].x + ' ' + pts[0].y;
    for (var i = 1; i < pts.length; i++) { var p = pts[i - 1], q = pts[i], m = (q.y - p.y) * .5; d += ' C' + p.x + ' ' + (p.y + m) + ' ' + q.x + ' ' + (q.y - m) + ' ' + q.x + ' ' + q.y; }
    paths.forEach(function (e) { e.setAttribute('d', d); });
    total = lit.getTotalLength(); Y = []; X = []; Ls = [];
    for (var k = 0; k <= 800; k++) { var l = total * k / 800, pt = lit.getPointAtLength(l); Ls.push(l); Y.push(pt.y); X.push(pt.x); }
    lit.style.strokeDasharray = total + ' ' + total;
    tick();
  }
  function tick() {
    raf = 0; if (!r.classList.contains('travelling') || !Y.length) return;
    var ty = scrollY + innerHeight * .55 - (j.getBoundingClientRect().top + scrollY), i = 0;
    while (i < Y.length - 1 && Y[i] < ty) i++;
    var x = X[i], y = Y[i], dir = X[Math.min(i + 6, X.length - 1)] - X[Math.max(i - 6, 0)], near = null;
    lit.style.strokeDashoffset = total - Ls[i];
    pts.forEach(function (p) { if (p.s && Math.abs(p.y - y) < 160) near = p; });
    stops.forEach(function (s) { s.classList.toggle('is-here', !!near && near.s === s); });
    tv.classList.toggle('is-landed', !!near && near.s.hasAttribute('data-land') && Math.abs(near.y - y) < 110);
    tv.classList.toggle('flip', dir < -3);
    tv.classList.toggle('tag-left', x > j.clientWidth / 2);
    tv.classList.toggle('talk', !!near);
    if (near && cur !== near) { tag.textContent = near.s.getAttribute('data-stop'); cur = near; }
    tv.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
  }
  function req() { if (!raf) raf = requestAnimationFrame(tick); }
  var rt; function later() { clearTimeout(rt); rt = setTimeout(layout, 120); }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', later); addEventListener('load', layout);
  if (mq.addEventListener) mq.addEventListener('change', layout);
  new MutationObserver(function () { var k = /\b(calm|simple|dove-quiet)\b/.test(r.className) + '|' + r.className.match(/\bcalm\b|\bsimple\b|\bdove-quiet\b/g) + '|' + (r.dataset.size || '') + (r.dataset.theme || ''); if (k !== key) { key = k; later(); } }).observe(r, { attributes: true, attributeFilter: ['class', 'data-size', 'data-theme'] });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
})();
