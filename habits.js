/* Habit store: pure logic, no DOM. Dates are local YYYY-MM-DD strings. */
(function (root) {
  'use strict';
  var KEY = 'habit-sketchbook-v1', MAX_NAME = 40, MAX_HABITS = 30;
  function dayKey(d) { var m = d.getMonth() + 1, day = d.getDate(); return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day; }
  function lastDays(n, from) { var out = [], d = new Date(from || Date.now()); d.setHours(12, 0, 0, 0); for (var i = n - 1; i >= 0; i--) { var x = new Date(d); x.setDate(d.getDate() - i); out.push(dayKey(x)); } return out; }
  function validName(name) {
    if (typeof name !== 'string') return 'Enter a name.';
    var n = name.trim().replace(/\s+/g, ' ');
    if (!n) return 'Enter a name.';
    if (n.length > MAX_NAME) return 'Keep it under ' + MAX_NAME + ' characters.';
    return '';
  }
  function Store(storage) {
    this.storage = storage; this.habits = [];
    try { var raw = storage && storage.getItem(KEY); var data = raw ? JSON.parse(raw) : []; this.habits = Array.isArray(data) ? data.filter(function (h) { return h && typeof h.id === 'string' && typeof h.name === 'string' && Array.isArray(h.done); }).map(function (h) { return { id: h.id, name: String(h.name).slice(0, MAX_NAME), done: h.done.filter(function (d) { return /^\d{4}-\d{2}-\d{2}$/.test(d); }) }; }) : []; } catch (e) { this.habits = []; }
  }
  Store.prototype.save = function () { try { if (this.storage) this.storage.setItem(KEY, JSON.stringify(this.habits)); return true; } catch (e) { return false; } };
  Store.prototype.add = function (name) {
    var err = validName(name); if (err) throw new Error(err);
    if (this.habits.length >= MAX_HABITS) throw new Error('Maximum ' + MAX_HABITS + ' habits.');
    var n = name.trim().replace(/\s+/g, ' ');
    if (this.habits.some(function (h) { return h.name.toLowerCase() === n.toLowerCase(); })) throw new Error('You already have that habit.');
    var h = { id: 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: n, done: [] };
    this.habits.push(h); this.save(); return h;
  };
  Store.prototype.rename = function (id, name) {
    var err = validName(name); if (err) throw new Error(err);
    var h = this.habits.filter(function (x) { return x.id === id; })[0]; if (!h) throw new Error('Habit not found.');
    h.name = name.trim().replace(/\s+/g, ' '); this.save(); return h;
  };
  Store.prototype.remove = function (id) { var n = this.habits.length; this.habits = this.habits.filter(function (h) { return h.id !== id; }); this.save(); return this.habits.length < n; };
  Store.prototype.toggle = function (id, day) {
    var h = this.habits.filter(function (x) { return x.id === id; })[0]; if (!h) throw new Error('Habit not found.');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) throw new Error('Bad date.');
    var i = h.done.indexOf(day); if (i === -1) h.done.push(day); else h.done.splice(i, 1);
    this.save(); return i === -1;
  };
  Store.prototype.clear = function () { this.habits = []; this.save(); };
  function streak(habit, today) {
    var d = new Date(today || Date.now()); d.setHours(12, 0, 0, 0);
    var set = {}; habit.done.forEach(function (x) { set[x] = true; });
    if (!set[dayKey(d)]) d.setDate(d.getDate() - 1);
    var n = 0; while (set[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  root.Habits = { Store: Store, streak: streak, lastDays: lastDays, dayKey: dayKey, validName: validName, MAX_NAME: MAX_NAME };
  if (typeof module !== 'undefined') module.exports = root.Habits;
})(typeof window !== 'undefined' ? window : globalThis);
