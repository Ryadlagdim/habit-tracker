(function () {
  'use strict';
  var H = window.Habits, store, $ = function (id) { return document.getElementById(id); };
  try { store = new H.Store(window.localStorage); } catch (e) { store = new H.Store(null); }
  var DAYS = H.lastDays(7), LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  function dayLetter(k) { var p = k.split('-'); return LABELS[new Date(+p[0], +p[1] - 1, +p[2]).getDay()]; }
  function say(msg) { var e = $('err'); e.textContent = msg; e.hidden = !msg; }
  function render() {
    var list = $('list'); list.textContent = '';
    $('empty').hidden = store.habits.length > 0; $('reset').hidden = store.habits.length === 0;
    store.habits.forEach(function (h, idx) {
      var card = document.createElement('article'); card.className = 'note habit'; card.style.setProperty('--tilt', ((idx % 3) - 1) * 0.5 + 'deg');
      var top = document.createElement('div'); top.className = 'top';
      var title = document.createElement('h2'); title.textContent = h.name;
      var s = document.createElement('span'); s.className = 'streak'; var n = H.streak(h); s.textContent = n ? n + '-day streak' : 'no streak yet';
      var edit = document.createElement('button'); edit.type = 'button'; edit.className = 'icon'; edit.textContent = 'Edit'; edit.setAttribute('aria-label', 'Rename ' + h.name);
      var del = document.createElement('button'); del.type = 'button'; del.className = 'icon danger'; del.textContent = 'Delete'; del.setAttribute('aria-label', 'Delete ' + h.name);
      edit.addEventListener('click', function () { var v = window.prompt('Rename habit', h.name); if (v === null) return; try { store.rename(h.id, v); say(''); render(); } catch (e) { say(e.message); } });
      del.addEventListener('click', function () { if (window.confirm('Delete "' + h.name + '"?')) { store.remove(h.id); render(); } });
      top.appendChild(title); top.appendChild(s); top.appendChild(edit); top.appendChild(del);
      var week = document.createElement('div'); week.className = 'week';
      DAYS.forEach(function (d) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'day'; var on = h.done.indexOf(d) !== -1;
        b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', h.name + ' on ' + d); b.textContent = on ? '\u2713' : dayLetter(d);
        b.addEventListener('click', function () { store.toggle(h.id, d); render(); }); week.appendChild(b);
      });
      card.appendChild(top); card.appendChild(week); list.appendChild(card);
    });
  }
  $('add').addEventListener('submit', function (e) {
    e.preventDefault();
    try { store.add($('name').value); $('name').value = ''; say(''); render(); } catch (err) { say(err.message); }
  });
  $('reset').addEventListener('click', function () { if (window.confirm('Delete all habits? This cannot be undone.')) { store.clear(); render(); } });
  render();
})();
