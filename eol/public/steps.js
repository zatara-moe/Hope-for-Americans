/* Step cards: one step per screen, with Back and Next, or every step on one page (the reader's choice is kept
   in hfa-steps). Without this script every step is already shown as a plain list. "I've done this" ticks are
   kept in this browser only (hfa-crossing). No scores, no streaks. */
(function () {
  var root = document.querySelector('[data-steps-root]');
  if (!root) return;
  var list = root.querySelector('[data-steps]'), cards = [].slice.call(list.children),
    nav = root.querySelector('[data-sc-nav]'), tools = root.querySelector('[data-sc-tools]'), dots = root.querySelector('[data-dots]'),
    prev = nav.querySelector('[data-prev]'), next = nav.querySelector('[data-next]'), onward = nav.querySelector('[data-onward]'),
    pos = nav.querySelector('[data-pos]'), all = tools.querySelector('[data-all]'), pr = tools.querySelector('[data-print]'), i = 0;
  function g(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function s(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var showAll = g('hfa-steps') === 'all';
  var h = location.hash.slice(1);
  cards.forEach(function (c, j) { if (c.id === h) i = j; });

  function render(move) {
    nav.hidden = showAll; dots.hidden = showAll; tools.hidden = false;
    cards.forEach(function (c, j) { c.hidden = !showAll && j !== i; });
    [].forEach.call(dots.children, function (d, j) { if (j === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current'); });
    pos.textContent = 'Step ' + (i + 1) + ' of ' + cards.length;
    prev.disabled = i === 0;
    next.hidden = i === cards.length - 1;
    onward.hidden = i !== cards.length - 1;
    all.setAttribute('aria-pressed', String(showAll));
    all.textContent = showAll ? 'Show one step at a time' : 'Show all steps on one page';
    if (move) {
      var t = cards[i].querySelector('h2');
      try { history.replaceState(null, '', '#' + cards[i].id); } catch (e) {}
      root.scrollIntoView({ block: 'start' });
      t.focus({ preventScroll: true });
    }
  }
  prev.addEventListener('click', function () { if (i > 0) { i--; render(true); } });
  next.addEventListener('click', function () { if (i < cards.length - 1) { i++; render(true); } });
  all.addEventListener('click', function () { showAll = !showAll; s('hfa-steps', showAll ? 'all' : 'one'); render(false); });
  pr.addEventListener('click', function () { window.print(); });
  document.addEventListener('keydown', function (e) {
    if (showAll || e.altKey || e.ctrlKey || e.metaKey) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (e.key === 'ArrowRight' && i < cards.length - 1) { i++; render(true); }
    if (e.key === 'ArrowLeft' && i > 0) { i--; render(true); }
  });

  var done = []; try { done = JSON.parse(g('hfa-crossing') || '[]'); } catch (e) {}
  root.querySelectorAll('[data-done]').forEach(function (b) {
    b.checked = done.indexOf(b.dataset.done) > -1;
    b.addEventListener('change', function () {
      done = done.filter(function (x) { return x !== b.dataset.done; });
      if (b.checked) done.push(b.dataset.done);
      s('hfa-crossing', JSON.stringify(done));
    });
  });
  render(false);
})();
