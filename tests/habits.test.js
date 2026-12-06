// Run: node tests/habits.test.js
const { Store, streak, lastDays, dayKey } = require('../habits.js');
let fails = 0; function check(n, c) { console.log((c ? 'ok - ' : 'FAIL - ') + n); if (!c) fails++; }
function mem() { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = v; }, m }; }
function throws(fn) { try { fn(); } catch (e) { return e.message; } return ''; }
const s = new Store(mem()); const h = s.add('  Read   10 pages ');
check('add trims and collapses spaces', h.name === 'Read 10 pages');
check('empty name rejected', throws(() => s.add('   ')) !== '');
check('too long name rejected', throws(() => s.add('x'.repeat(41))) !== '');
check('duplicate rejected (case-insensitive)', throws(() => s.add('read 10 PAGES')) !== '');
check('non-string rejected', throws(() => s.add(null)) !== '');
check('rename works', s.rename(h.id, 'Read more').name === 'Read more');
const today = dayKey(new Date()); s.toggle(h.id, today);
check('toggle marks the day', s.habits[0].done.includes(today));
check('bad date rejected', throws(() => s.toggle(h.id, '<img src=x>')) !== '');
check('streak counts today', streak(s.habits[0]) === 1);
const y = lastDays(3)[0]; s.toggle(h.id, lastDays(2)[0]); check('streak counts consecutive days', streak(s.habits[0]) === 2);
check('lastDays returns 7 sorted days', lastDays(7).length === 7 && lastDays(7)[6] === today);
const store = mem(); const a = new Store(store); a.add('Walk'); const b = new Store(store);
check('persists and reloads', b.habits.length === 1 && b.habits[0].name === 'Walk');
const bad = mem(); bad.setItem('habit-sketchbook-v1', '{not json'); check('corrupt storage is safe', new Store(bad).habits.length === 0);
const evil = mem(); evil.setItem('habit-sketchbook-v1', JSON.stringify([{ id: 1, name: 5 }, { id: 'a', name: '<b>x</b>', done: ['2026-01-01', 'bad'] }]));
const e = new Store(evil); check('malformed saved items are dropped or cleaned', e.habits.length === 1 && e.habits[0].done.length === 1);
check('works without storage', new Store(null).add('Stretch').name === 'Stretch');
const full = { getItem: () => null, setItem: () => { throw new Error('quota'); } }; check('storage errors do not crash', new Store(full).add('Sleep').name === 'Sleep');
check('remove works', s.remove(h.id) === true && s.habits.length === 0);
process.exit(fails ? 1 : 0);
