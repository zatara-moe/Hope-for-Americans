/* "Light a lantern for someone": a small remembrance ritual. Names stay in this browser (localStorage) and are
   never sent anywhere. Each lantern appears softly at the edge of the night sky and stays there on later visits. */
(function () {
  var f = document.querySelector('[data-ritual]'), sky = document.querySelector('[data-sky]'); if (!f || !sky) return;
  var li = document.querySelector('.lamp img'), SRC = li ? li.getAttribute('src').replace('lantern-3', 'lantern-float') : '';
  var K = 'hfa-lanterns', inp = f.querySelector('input'), st = f.querySelector('[data-ritual-status]'), clr = f.querySelector('[data-ritual-clear]');
  var SPOTS = [[10, 34], [88, 46], [16, 58], [82, 24], [6, 50], [93, 64], [19, 26], [79, 70], [12, 76], [91, 30], [22, 44], [84, 56]];
  function get() { try { return JSON.parse(localStorage.getItem(K) || '[]'); } catch (e) { return []; } }
  function put(a) { try { localStorage.setItem(K, JSON.stringify(a)); return true; } catch (e) { return false; } }
  function draw(item, i, rise) {
    var p = SPOTS[i % SPOTS.length], el = document.createElement('span');
    el.className = 'sky-lantern' + (rise ? ' rise' : '');
    el.style.left = p[0] + '%'; el.style.top = (p[1] - Math.floor(i / SPOTS.length) * 6) + '%';
    var im = document.createElement('img'); im.src = SRC; im.alt = ''; im.width = 240; im.height = 313; el.appendChild(im); if (item.n) { var b = document.createElement('b'); b.textContent = item.n; el.appendChild(b); }
    sky.appendChild(el);
  }
  function all() { sky.textContent = ''; var a = get(); a.forEach(function (x, i) { draw(x, i, false); }); clr.hidden = !a.length; }
  f.hidden = false; all();
  f.addEventListener('submit', function (e) {
    e.preventDefault(); var n = inp.value.trim().slice(0, 40), a = get(), item = { n: n };
    a.push(item); var ok = put(a); draw(item, a.length - 1, true); clr.hidden = false; inp.value = '';
    st.textContent = (n ? 'A lantern is lit for ' + n + '.' : 'A lantern is lit.') + (ok ? '' : ' This browser is not saving, so it will not be kept.');
  });
  clr.addEventListener('click', function () { put([]); all(); st.textContent = 'Your lanterns have been put out.'; inp.focus(); });
})();
