/* The Observatory sky. A tapped star opens its custom in a card under the sky and stays lit on later visits
   (hfa-obs). Opening any star also lights "Exploring beliefs" in My constellation (hfa-stars). Readers can place
   stars of their own (hfa-mystars). Everything stays in this browser; without script the stars are plain links. */
(function () {
  var root = document.querySelector('[data-obs]'); if (!root) return;
  function get(k) { try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { return []; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  var stars = [].slice.call(root.querySelectorAll('[data-star]')), card = root.querySelector('[data-card]');
  var ids = stars.map(function (s) { return s.dataset.star; }), cur = -1;
  function lightAll() { var lit = get('hfa-obs'); stars.forEach(function (s) { s.classList.toggle('lit', lit.indexOf(s.dataset.star) > -1); }); }
  function open(i) {
    cur = i; var s = stars[i], src = document.getElementById('t-' + s.dataset.star);
    stars.forEach(function (x) { x.classList.remove('open'); x.removeAttribute('aria-current'); });
    s.classList.add('open'); s.setAttribute('aria-current', 'true');
    var im = src.querySelector('img');
    card.querySelector('[data-card-img]').src = im.getAttribute('src');
    card.querySelector('[data-card-title]').textContent = src.querySelector('h3').textContent;
    card.querySelector('[data-card-from]').textContent = src.querySelector('.obs-from').textContent;
    var body = card.querySelector('[data-card-body]'); body.textContent = '';
    src.querySelectorAll('.obs-from ~ p').forEach(function (p) { body.appendChild(p.cloneNode(true)); });
    card.hidden = false; card.focus({ preventScroll: true });
    card.scrollIntoView({ behavior: document.documentElement.classList.contains('calm') || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    var lit = get('hfa-obs'); if (lit.indexOf(s.dataset.star) < 0) { lit.push(s.dataset.star); put('hfa-obs', lit); }
    var c = get('hfa-stars'); if (c.indexOf('beliefs') < 0) { c.push('beliefs'); put('hfa-stars', c); }
    lightAll();
  }
  stars.forEach(function (s, i) { s.addEventListener('click', function (e) { e.preventDefault(); open(i); }); });
  card.querySelector('[data-next]').addEventListener('click', function () { open((cur + 1) % stars.length); });
  function closeCard() { card.hidden = true; if (cur > -1) { stars[cur].classList.remove('open'); stars[cur].focus(); } }
  card.querySelector('[data-close]').addEventListener('click', closeCard);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !card.hidden) closeCard(); });
  lightAll();

  /* Stars of your own, placed in open sky away from the moon, the dove and the eight custom stars. */
  var f = root.querySelector('[data-place]'), sky = root.querySelector('[data-mine]'), inp = f.querySelector('input'),
      st = f.querySelector('[data-place-status]'), take = f.querySelector('[data-take]');
  var SPOTS = [[30, 30], [46, 14], [66, 40], [9, 20], [72, 14], [34, 47], [88, 47], [62, 24], [26, 18], [44, 36], [8, 46], [76, 30]];
  function draw(it, i, fresh) {
    var p = SPOTS[i % SPOTS.length], el = document.createElement('span');
    el.className = 'my-star' + (fresh ? ' new' : ''); el.style.left = p[0] + '%'; el.style.top = Math.max(4, p[1] - Math.floor(i / SPOTS.length) * 5) + '%';
    el.appendChild(document.createElement('i'));
    if (it.n) { var b = document.createElement('b'); b.textContent = it.n; el.appendChild(b); }
    sky.appendChild(el);
  }
  function mine() { sky.textContent = ''; var a = get('hfa-mystars'); a.forEach(function (x, i) { draw(x, i, false); }); take.hidden = !a.length; }
  f.hidden = false; mine();
  f.addEventListener('submit', function (e) {
    e.preventDefault(); var n = inp.value.trim().slice(0, 32), a = get('hfa-mystars'), it = { n: n };
    a.push(it); var ok = put('hfa-mystars', a); draw(it, a.length - 1, true); take.hidden = false; inp.value = '';
    st.textContent = (n ? 'A star for ' + n + ' is in the sky.' : 'Your star is in the sky.') + (ok ? '' : ' This browser is not saving, so it will not be kept.');
  });
  take.addEventListener('click', function () { put('hfa-mystars', []); mine(); st.textContent = 'Your stars have been taken down.'; inp.focus(); });
})();
