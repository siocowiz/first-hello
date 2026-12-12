'use strict';
/* First Hello v2: rebuilt interface. Data comes from scenes.js, dialogues.js, missteps.js,
   fieldnotes.js, hearts.js, conversations.js and topics.js; this file only renders. */

// ---------- tiny helpers ----------
const main = document.querySelector('#main'), toastEl = document.querySelector('#toast');
function h(tag, attrs, ...kids) {
  const n = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k === 'text') n.textContent = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) n.append(k instanceof Node ? k : document.createTextNode(String(k)));
  return n;
}
const btn = (label, fn, cls, attrs) => h('button', { type: 'button', class: cls, onclick: fn, ...attrs }, label);
let toastTimer = 0;
const toast = t => { toastEl.textContent = t; toastEl.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1800); };
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { toast('Hindi ma-save sa device na ito'); return false; } }
};
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const dayNumber = () => Math.floor(new Date(today() + 'T00:00:00').getTime() / 864e5);
function seeded(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function pick(arr, n, rnd = Math.random) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); }
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// ---------- icons ----------
const ICONS = {
  home: 'M3 11l9-7 9 7 M5 10v10h5v-6h4v6h5V10',
  explore: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M15.5 8.5l-2 5-5 2 2-5z',
  practice: 'M4 19l4-.8 11-11L16 4 5 15z M14 6l3 3 M12 20h8',
  people: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M2 20a6 6 0 0 1 12 0 M14 16a6 6 0 0 1 8 4',
  saved: 'M12 3l2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z',
  back: 'M15 5l-7 7 7 7',
  chevron: 'M9 5l7 7-7 7',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14 M20 20l-4-4',
  copy: 'M9 9h11v11H9z M5 15H4V4h11v1',
  plus: 'M12 5v14 M5 12h14',
  close: 'M6 6l12 12 M18 6L6 18',
  flame: 'M12 21c-4 0-7-3-7-7 0-3 2-5 3-7 1 2 2 3 3 3 0-3 1-5 3-7 1 3 5 6 5 11 0 4-3 7-7 7z',
  shuffle: 'M3 7h4l10 10h4 M3 17h4l3-3 M14 10l3-3h4 M18 4l3 3-3 3 M18 14l3 3-3 3',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
  auto: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 3v18 M12 7h4 M12 11h6 M12 15h5',
  bag: 'M5 8h14l-1 12H6z M9 8V6a3 3 0 0 1 6 0v2',
  book: 'M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z M20 4h-4a2 2 0 0 0-2 2',
  check: 'M5 12l5 5 9-10',
  play: 'M7 4l13 8-13 8z',
  sos: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M5.6 5.6l3.6 3.6 M14.8 14.8l3.6 3.6 M18.4 5.6l-3.6 3.6 M9.2 14.8l-3.6 3.6',
  chat: 'M4 5h16v11H9l-5 4z',
  bulb: 'M9 18h6 M10 22h4 M8 15a6 6 0 1 1 8 0l-1 3H9z',
  door: 'M5 21V3h11v18 M5 21h14 M12 12h.01',
  scale: 'M12 4v16 M5 8h14 M5 8l-3 6a3 3 0 0 0 6 0z M19 8l-3 6a3 3 0 0 0 6 0z M8 20h8',
  meet: 'M4 5h13a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M7 10h7',
  connect: 'M10 13a4 4 0 0 0 6 1l4-4a4 4 0 0 0-6-6l-2 2 M14 11a4 4 0 0 0-6-1l-4 4a4 4 0 0 0 6 6l2-2',
  family: 'M3 11l9-7 9 7 M5 10v10h14V10 M10 20v-6h4v6',
  work: 'M3 7h18v13H3z M8 7V4h8v3 M3 12h18 M10 12v2h4v-2',
  market: 'M4 8h16l1 12H3z M9 8V6a3 3 0 0 1 6 0v2',
  awk: 'M12 21a9 9 0 1 0 0-18 9 9 0 1 0 0 18 M8 12h8',
  help: 'M12 20s-8-5.2-8-10a4.3 4.3 0 0 1 8-2 4.3 4.3 0 0 1 8 2c0 4.8-8 10-8 10z',
  travel: 'M21 4 2 11l8 3 3 8z M10 14 21 4',
  style: 'M12 3l2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4z',
  service: 'M4 8h13v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z M17 9h2a2 2 0 0 1 0 4h-2 M3 21h17',
  direct: 'M4 5h16v12h-9l-5 4v-4H4z M12 8v4 M12 14h.1',
  business: 'M7 4h10v16H5V4z M8 9h6 M8 13h6 M8 17h3 M17 7h2v14',
  warm: 'M12 20s-8-5.2-8-10a4.3 4.3 0 0 1 8-2 4.3 4.3 0 0 1 8 2c0 4.8-8 10-8 10z M9 11h6',
  friend: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M2 20a6 6 0 0 1 12 0 M14 16a6 6 0 0 1 8 4',
  keep: 'M12 21c-4-2-7-5.5-7-10 2 0 3 1 4 2 0-4 1-7 4-10 1 3 4 5 4 9 1-1 1.5-2 1.5-3C20 12 19 18 12 21z',
  pinoy: 'M3 10l2-5h14l2 5 M4 10v10h16V10 M3 10h18 M9 20v-6h6v6',
  kin: 'M12 21V11 M12 11C9 11 6 9 6 5c4 0 6 2 6 6 M12 13c3 0 6-2 6-6-4 0-6 2-6 6 M7 21h10',
  trust: 'M3 12l5-5 4 3 4-3 5 5 M7 13l4 4a2 2 0 0 0 3 0l5-5 M3 12l4 4',
  tribe: 'M12 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M5 14a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5 M19 14a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5 M6 21a6 6 0 0 1 12 0',
  deep: 'M12 3v12 M7 10l5 5 5-5 M4 20h16'
};
function icon(name, cls = 'ic') {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('class', cls);
  const p = document.createElementNS(svg.namespaceURI, 'path'); p.setAttribute('d', ICONS[name] || ICONS.meet); svg.append(p); return svg;
}

// ---------- theme ----------
const THEMES = ['system', 'light', 'dark'];
let theme = 'system';
try { const t = localStorage.getItem('firsthello.theme'); if (THEMES.includes(t)) theme = t; } catch { }
const applyTheme = () => { document.documentElement.dataset.theme = theme; };
applyTheme();

// ---------- data ----------
const HEART_KEYS = ['warm', 'friend', 'keep', 'pinoy', 'kin', 'trust', 'tribe', 'deep'];
const SHORT = { warm: 'Be liked', friend: 'Make friends', keep: 'Keep friends', pinoy: 'Suki & kanto', kin: 'Family hearts', trust: 'Staff & suki', tribe: 'Your people', deep: 'Go deeper',
  meet: 'Quick hellos', connect: 'Stay in touch', family: 'Family & school', work: 'Work', chat: 'Chats & calls', market: 'Marketplace', awk: 'Boundaries', help: 'Help', travel: 'Travel',
  style: 'Compliments', service: 'Small talk', direct: 'Hard talks', business: 'Clients & vendors' };
const catsOf = keys => keys.filter(k => scenes.some(s => s.category === k));
const heartCats = catsOf(HEART_KEYS);
const everydayCats = catsOf(Object.keys(groupNames).filter(k => !HEART_KEYS.includes(k)));
const sceneById = id => scenes.find(s => s.id === id);
const tint = k => 'tint' + ((Object.keys(SHORT).indexOf(k) % 5 + 5) % 5);

// ---------- saved lines (kept compatible with v1 storage) ----------
const SAVED_KEY = 'firsthello.savedLines.v1';
let saved = store.get(SAVED_KEY, []).filter(x => typeof x?.scene === 'string' && typeof x?.line === 'string');
const isSaved = (src, line) => saved.some(x => x.scene === src && x.line === line);
function toggleSave(src, line) {
  const was = isSaved(src, line), old = saved;
  saved = was ? saved.filter(x => x.scene !== src || x.line !== line) : [{ scene: src, line }, ...saved];
  if (!store.set(SAVED_KEY, saved)) { saved = old; return was; }
  toast(was ? 'Inalis sa Saved' : 'Na-save ★'); return !was;
}
function starBtn(src, line) {
  const b = btn(null, () => { const on = toggleSave(src, line); paint(on); }, 'icon-btn star');
  const paint = on => { b.replaceChildren(icon('saved', on ? 'ic filled' : 'ic')); b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', on ? 'Alisin sa Saved' : 'I-save ang linya'); };
  paint(isSaved(src, line)); return b;
}
function copyText(text) {
  if (!text.trim()) return;
  try { if (window.FirstHelloNative) { window.FirstHelloNative.copy(text); toast('Nakopya'); return; } } catch { }
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast('Nakopya'), () => toast('Piliin ang text para kopyahin'));
  else toast('Piliin ang text para kopyahin');
}
const copyBtn = text => btn(null, () => copyText(text), 'icon-btn', { 'aria-label': 'Kopyahin' }).appendChild(icon('copy')).parentNode;
// a line with save + copy actions
function line(src, text, cls = 'line') {
  return h('div', { class: cls }, h('p', null, text), h('div', { class: 'line-actions' }, starBtn(src, text), copyBtn(text)));
}

// ---------- streak / practice stats ----------
const STREAK_KEY = 'firsthello.streak.v1';
function streak() { return store.get(STREAK_KEY, { last: null, count: 0, total: 0 }); }
function markPracticed() {
  const s = streak(), t = today();
  if (s.last === t) { s.total++; store.set(STREAK_KEY, s); return false; }
  const y = new Date(Date.now() - 864e5); const yest = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
  s.count = s.last === yest ? s.count + 1 : 1; s.last = t; s.total++;
  store.set(STREAK_KEY, s); return true;
}
const streakAlive = () => { const s = streak(); const y = new Date(Date.now() - 864e5); const yest = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0'); return s.last === today() || s.last === yest ? s.count : 0; };

// ---------- people & journal ----------
const PEOPLE_KEY = 'firsthello.people.v1', JOURNAL_KEY = 'firsthello.journal.v1', PREP_KEY = 'firsthello.prep.v1';
const people = () => store.get(PEOPLE_KEY, []);
const journal = () => store.get(JOURNAL_KEY, []);

// ---------- navigation ----------
const TABS = [['home', 'Home', 'home'], ['explore', 'Explore', 'explore'], ['practice', 'Practice', 'practice'], ['people', 'People', 'people'], ['saved', 'Saved', 'saved']];
let stack = [{ v: 'home' }];
const cur = () => stack[stack.length - 1];
function go(view) { stack.push(view); render(); }
function replace(view) { stack[stack.length - 1] = view; render(true); }
function tab(name) { stack = [{ v: name }]; render(); }
function back() { if (closeSheet()) return true; if (stack.length > 1) { stack.pop(); render(); return true; } if (cur().v !== 'home') { tab('home'); return true; } return false; }
window.goHome = back;

const header = h('header', { class: 'topbar' });
const nav = h('nav', { class: 'tabbar', 'aria-label': 'Main' });
const sosBtn = btn([icon('sos'), h('span', null, 'Stuck?')], () => openSOS(), 'sos-fab', { 'aria-label': 'Natigilan? Mga linyang magagamit agad' });
document.body.prepend(header); document.body.append(sosBtn, nav);
function rootTab() { return stack[0].v; }

function drawChrome(title) {
  const t = cur();
  header.replaceChildren();
  if (stack.length > 1) header.append(btn(icon('back'), back, 'icon-btn', { 'aria-label': 'Bumalik' }));
  else header.append(h('span', { class: 'brand-mark', 'aria-hidden': 'true' }, 'hi'));
  header.append(h('strong', { class: 'topbar-title' }, title));
  const tIcon = theme === 'dark' ? 'moon' : theme === 'light' ? 'sun' : 'auto';
  header.append(btn(icon(tIcon), () => { theme = THEMES[(THEMES.indexOf(theme) + 1) % 3]; try { localStorage.setItem('firsthello.theme', theme); } catch { } applyTheme(); toast(theme === 'system' ? 'Tema: sunod sa phone' : theme === 'dark' ? 'Tema: dark' : 'Tema: light'); drawChrome(title); }, 'icon-btn', { 'aria-label': 'Palitan ang tema' }));
  nav.replaceChildren(...TABS.map(([k, label, ic]) => {
    const b = btn([icon(ic), h('span', null, label)], () => tab(k), 'tab');
    if (rootTab() === k) b.setAttribute('aria-current', 'page');
    return b;
  }));
  sosBtn.hidden = t.v === 'prep';
}

const VIEWS = {};
function render(keepScroll) {
  const t = cur(); const view = VIEWS[t.v] || VIEWS.home;
  main.replaceChildren();
  const title = view(t) || 'First Hello';
  drawChrome(title);
  if (!keepScroll) window.scrollTo(0, 0);
}

// ---------- shared building blocks ----------
const section = (title, ...kids) => h('section', { class: 'section' }, title ? h('h2', { class: 'section-title' }, title) : null, ...kids);
const card = (cls, ...kids) => h('div', { class: 'card ' + (cls || '') }, ...kids);
const eyebrow = t => h('span', { class: 'eyebrow' }, t);
function sceneRow(s) {
  return btn([h('span', { class: 'row-emoji', 'aria-hidden': 'true' }, s.icon), h('span', { class: 'row-text' }, h('strong', null, s.name), h('small', null, s.caption)), icon('chevron', 'ic chev')], () => go({ v: 'scene', id: s.id }), 'row');
}
function catTile(k) {
  const n = scenes.filter(s => s.category === k).length;
  return btn([h('span', { class: 'tile-icon ' + tint(k) }, icon(k)), h('strong', null, SHORT[k] || groupNames[k]), h('small', null, n + ' usapan')], () => go({ v: 'category', key: k }), 'tile', { 'aria-label': (groupNames[k] || k) + ', ' + n + ' scenarios' });
}
function bubbleList(src, turns) {
  return turns.map(([who, text]) => h('div', { class: 'bubble ' + (who === 'You' ? 'you' : 'them') },
    h('span', { class: 'who' }, who === 'You' ? 'Ikaw' : 'Sila'), h('p', null, text), who === 'You' ? starBtn(src, text) : null));
}

// ---------- HOME ----------
VIEWS.home = () => {
  const hr = new Date().getHours();
  const greet = hr < 12 ? 'Magandang umaga' : hr < 18 ? 'Magandang hapon' : 'Magandang gabi';
  main.append(h('div', { class: 'hello' }, h('h1', null, greet + '!'), h('p', null, 'Isang maliit na hello lang today. Kaya mo ’yan.')));

  // prep
  const lastPrep = store.get(PREP_KEY, null);
  const prepFresh = lastPrep && (Date.now() - lastPrep.at) < 36 * 3600e3;
  main.append(card('hero',
    h('div', { class: 'hero-text' }, eyebrow('BEFORE I GO'), h('h2', null, 'May pupuntahan ka ba?'), h('p', null, 'Ihanda natin sa loob ng isang minuto: 3 panimula, 2 topic at 1 pang-exit.')),
    h('div', { class: 'hero-actions' },
      btn('Ihanda ako', () => go({ v: 'prep', step: 1, event: null, who: [], names: [] }), 'btn primary'),
      prepFresh ? btn('Buksan ang prep ko', () => go({ v: 'prep', step: 3, ...lastPrep.sel, seed: lastPrep.seed }), 'btn ghost') : null)));

  // line of the day
  const pool = scenes.filter(s => s.open && !s.open.includes('['));
  const s = pool[dayNumber() % pool.length];
  const st = streak(), did = st.last === today(), count = streakAlive();
  const doneBtn = btn(did ? [icon('check'), ' Nagawa mo na today'] : 'Nasabi ko nang malakas', () => {
    if (streak().last === today()) return;
    markPracticed(); toast('Ayos! ' + streakAlive() + ' araw na sunod-sunod'); render(true);
  }, did ? 'btn done' : 'btn secondary', { disabled: did ? true : null });
  main.append(card('daily',
    h('div', { class: 'card-head' }, eyebrow('LINE OF THE DAY'), h('span', { class: 'streak' + (count ? ' on' : '') }, icon('flame'), count + (count === 1 ? ' araw' : ' araw'))),
    h('p', { class: 'big-quote' }, s.open),
    h('p', { class: 'muted' }, 'Gamit sa: ' + s.name + '. Sabihin nang malakas nang tatlong beses, parang totoong kausap.'),
    h('div', { class: 'row-actions' }, doneBtn, btn('Tingnan ang usapan', () => go({ v: 'scene', id: s.id }), 'btn ghost'))));

  // reminders from people
  const due = people().filter(p => p.next && p.next.trim()).slice(0, 3);
  if (due.length) main.append(section('Tandaan sa susunod',
    ...due.map(p => btn([h('span', { class: 'avatar' }, (p.name || '?')[0].toUpperCase()), h('span', { class: 'row-text' }, h('strong', null, p.name), h('small', null, 'Itanong: ' + p.next)), icon('chevron', 'ic chev')], () => go({ v: 'person', id: p.id }), 'row'))));

  // journal prompt
  main.append(card('soft',
    h('h2', null, 'Kakatapos lang ng usapan?'),
    h('p', { class: 'muted' }, 'I-log sa loob ng 30 segundo. Mas mabilis matuto kapag nakikita mo yung gumana.'),
    btn([icon('plus'), ' I-log ang usapan'], () => go({ v: 'log' }), 'btn secondary')));

  // quick categories
  main.append(section('Saan mo gustong gumaling?',
    h('div', { class: 'chips scroll' }, ...heartCats.map(k => btn([icon(k), SHORT[k]], () => go({ v: 'category', key: k }), 'chip big')))));

  main.append(btn('Bakit ito gumagana? Basahin ang research', () => go({ v: 'research' }), 'link-btn'));
  return 'First Hello';
};

// ---------- PREP (Before I go) ----------
const EVENTS = [
  { k: 'party', label: 'Party o handaan', emoji: '🎉', cats: ['meet', 'friend', 'pinoy', 'tribe', 'style'], topics: ['Everyday', 'Seasons & occasions'] },
  { k: 'family', label: 'Family gathering', emoji: '🏠', cats: ['kin', 'family'], topics: ['Seasons & occasions', 'Captive small talk'] },
  { k: 'work', label: 'Work o client', emoji: '💼', cats: ['work', 'trust', 'business'], topics: ['Everyday'] },
  { k: 'game', label: 'Laro o hobby group', emoji: '🏸', cats: ['tribe', 'meet', 'style'], topics: ['Everyday'] },
  { k: 'reunion', label: 'Reunion', emoji: '🎓', cats: ['keep', 'connect', 'tribe'], topics: ['Seasons & occasions', 'Everyday'] },
  { k: 'meetup', label: 'Kita sa bagong kaibigan', emoji: '☕', cats: ['friend', 'warm', 'deep'], topics: ['Everyday'] },
  { k: 'errands', label: 'Labas lang (mall, palengke)', emoji: '🛍️', cats: ['pinoy', 'service', 'market', 'meet'], topics: ['Everyday', 'Captive small talk'] },
  { k: 'church', label: 'Simbahan o community', emoji: '⛪', cats: ['pinoy', 'tribe', 'warm'], topics: ['Everyday', 'Seasons & occasions'] }
];
const AUDIENCE = [
  { k: 'new', label: 'Mga bagong mukha', cats: ['meet', 'friend'] },
  { k: 'known', label: 'Mga kakilala na', cats: ['warm', 'keep'] },
  { k: 'family', label: 'Pamilya o in-laws', cats: ['kin'] },
  { k: 'boss', label: 'Boss, staff o clients', cats: ['trust', 'business'] },
  { k: 'elders', label: 'Mga nakatatanda', cats: ['kin', 'family'] }
];
const MINDSET = [
  'Hindi mo kailangang maging pinaka-masaya sa kwarto. Isang magandang tanong lang, sapat na.',
  'Mas gusto ka nila kaysa sa iniisip mo. Totoo ’yan sa research.',
  'Makinig muna, saka magdagdag ng kaunti. Yun lang ang sikreto.',
  'Kapag natahimik, okay lang. Ngumiti ka lang, tapos itanong ang isang detalye.',
  'Ang goal ay isang magandang usapan, hindi perpektong usapan.',
  'Pwede kang umalis sa usapan habang maganda pa ito. Iiwan mo silang nakangiti.'
];
VIEWS.prep = t => {
  if (t.step === 1) {
    main.append(h('div', { class: 'stepper' }, h('span', { class: 'on' }), h('span'), h('span')),
      h('h1', { class: 'page-title' }, 'Saan ka pupunta?'));
    main.append(h('div', { class: 'choice-grid' }, ...EVENTS.map(e => btn([h('span', { class: 'emoji', 'aria-hidden': 'true' }, e.emoji), h('strong', null, e.label)],
      () => replace({ ...t, step: 2, event: e.k }), 'choice-tile'))));
    return 'Before I go';
  }
  if (t.step === 2) {
    const ppl = people();
    main.append(h('div', { class: 'stepper' }, h('span', { class: 'on' }), h('span', { class: 'on' }), h('span')),
      h('h1', { class: 'page-title' }, 'Sino ang makakasama mo?'), h('p', { class: 'muted' }, 'Pumili ng kahit ilan. Pwede ring wala.'));
    const chips = h('div', { class: 'chips wrap' }, ...AUDIENCE.map(a => {
      const on = t.who.includes(a.k);
      return btn(a.label, () => replace({ ...t, who: on ? t.who.filter(x => x !== a.k) : [...t.who, a.k] }), 'chip big' + (on ? ' selected' : ''), { 'aria-pressed': String(on) });
    }));
    main.append(chips);
    if (ppl.length) main.append(section('Mga taong nasa notes mo',
      h('div', { class: 'chips wrap' }, ...ppl.map(p => { const on = t.names.includes(p.id); return btn(p.name, () => replace({ ...t, names: on ? t.names.filter(x => x !== p.id) : [...t.names, p.id] }), 'chip big' + (on ? ' selected' : ''), { 'aria-pressed': String(on) }); }))));
    main.append(h('div', { class: 'sticky-actions' }, btn('Gawin ang prep card', () => replace({ ...t, step: 3, seed: Date.now() % 100000 }), 'btn primary wide')));
    return 'Before I go';
  }
  // step 3: the card
  const ev = EVENTS.find(e => e.k === t.event) || EVENTS[0];
  const rnd = seeded(t.seed || 7);
  const cats = new Set([...ev.cats, ...t.who.flatMap(w => AUDIENCE.find(a => a.k === w)?.cats || [])]);
  const pool = scenes.filter(s => cats.has(s.category) && s.open);
  const openers = pick(pool, 3, rnd);
  const tpool = topics.filter(x => ev.topics.includes(x.group));
  const tps = pick(tpool, 2, rnd);
  const exitScene = pick(pool.filter(s => s.exit), 1, rnd)[0];
  const ppl = people().filter(p => t.names.includes(p.id));
  const mind = MINDSET[Math.floor(rnd() * MINDSET.length)];
  store.set(PREP_KEY, { at: Date.now(), seed: t.seed, sel: { event: t.event, who: t.who, names: t.names } });
  main.append(h('div', { class: 'stepper' }, h('span', { class: 'on' }), h('span', { class: 'on' }), h('span', { class: 'on' })),
    h('h1', { class: 'page-title' }, ev.emoji + ' ' + ev.label), h('p', { class: 'muted' }, 'Basahin isang beses bago pumasok. Hindi mo kailangang gamitin lahat.'));
  main.append(card('prep-card',
    eyebrow('3 PANIMULA'),
    ...openers.map(s => h('div', { class: 'prep-item' }, line('prep:' + s.id, s.open), btn('Mula sa: ' + s.name, () => go({ v: 'scene', id: s.id }), 'tiny-link'))),
    eyebrow('2 TOPIC NA PWEDE'),
    ...tps.map(x => h('div', { class: 'prep-item' }, h('strong', null, x.icon + ' ' + x.label), line('topic:' + x.label, x.openers[0]))),
    ppl.length ? eyebrow('TANDAAN') : null,
    ...ppl.map(p => h('div', { class: 'prep-item remember' }, h('strong', null, p.name), p.remember ? h('p', { class: 'muted' }, p.remember) : null, p.next ? h('p', null, 'Itanong: ' + p.next) : null)),
    exitScene ? eyebrow('PANG-EXIT') : null,
    exitScene ? line('prep:' + exitScene.id, exitScene.exit) : null,
    h('p', { class: 'mindset' }, mind)));
  main.append(h('div', { class: 'row-actions center' },
    btn([icon('shuffle'), ' Iba naman'], () => replace({ ...t, seed: (t.seed * 31 + 17) % 100000 }), 'btn ghost'),
    btn('Game na ako', () => { toast('Kaya mo ’yan! I-log mo pag-uwi.'); tab('home'); }, 'btn primary')));
  return 'Your prep card';
};

// ---------- EXPLORE ----------
VIEWS.explore = t => {
  const mode = t.mode || 'scenarios', q = t.q || '';
  const search = h('label', { class: 'search' }, icon('search'), h('input', { type: 'search', placeholder: mode === 'topics' ? 'Hanapin ang topic…' : 'Hanapin: kapitbahay, tita, badminton…', value: q, 'aria-label': 'Search' }));
  const input = search.querySelector('input');
  const results = h('div');
  input.addEventListener('input', () => { t.q = input.value; draw(); });
  main.append(h('div', { class: 'seg', role: 'tablist' },
    ...[['scenarios', 'Scenarios'], ['topics', 'Topics']].map(([k, l]) => btn(l, () => replace({ v: 'explore', mode: k }), mode === k ? 'on' : '', { role: 'tab', 'aria-selected': String(mode === k) }))),
    search, results);
  function draw() {
    results.replaceChildren();
    const terms = (t.q || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (mode === 'topics') {
      const list = topics.filter(x => terms.every(w => [x.label, x.group, x.why, ...x.openers].join(' ').toLowerCase().includes(w)));
      const groups = [...new Set(list.map(x => x.group))];
      if (!list.length) results.append(h('p', { class: 'empty' }, 'Walang tugma. Subukan ang mas maikling salita.'));
      groups.forEach(g => results.append(section(g, ...list.filter(x => x.group === g).map(x => btn([h('span', { class: 'row-emoji', 'aria-hidden': 'true' }, x.icon), h('span', { class: 'row-text' }, h('strong', null, x.label), h('small', null, x.why)), icon('chevron', 'ic chev')], () => go({ v: 'topic', label: x.label }), 'row')))));
      return;
    }
    if (terms.length) {
      const list = scenes.filter(s => terms.every(w => [s.name, s.caption, s.open, s.tip, ...(s.variants || []), groupNames[s.category]].join(' ').toLowerCase().includes(w)));
      results.append(h('p', { class: 'muted count' }, list.length + ' nakita'), ...list.slice(0, 80).map(sceneRow));
      if (!list.length) results.append(h('p', { class: 'empty' }, 'Walang tugma. Subukan ang mas maikling salita.'));
      return;
    }
    results.append(section('Win hearts', h('p', { class: 'muted' }, 'Para magustuhan ka, magkaroon ng kaibigan, at manatiling close.'), h('div', { class: 'tiles' }, ...heartCats.map(catTile))));
    results.append(section('Everyday situations', h('div', { class: 'tiles' }, ...everydayCats.map(catTile))));
  }
  draw();
  return 'Explore';
};
VIEWS.category = t => {
  const list = scenes.filter(s => s.category === t.key);
  main.append(h('div', { class: 'cat-head' }, h('span', { class: 'tile-icon big ' + tint(t.key) }, icon(t.key)), h('div', null, h('h1', { class: 'page-title' }, groupNames[t.key]), h('p', { class: 'muted' }, list.length + ' scenarios'))));
  main.append(h('div', { class: 'list' }, ...list.map(sceneRow)));
  return SHORT[t.key] || 'Scenarios';
};

// ---------- SCENE ----------
VIEWS.scene = t => {
  const s = sceneById(t.id); if (!s) return VIEWS.home();
  const src = s.id;
  main.append(h('div', { class: 'scene-head' }, h('span', { class: 'scene-emoji', 'aria-hidden': 'true' }, s.icon), eyebrow((groupNames[s.category] || '').toUpperCase()), h('h1', { class: 'page-title' }, s.name), h('p', { class: 'muted' }, s.caption)));
  main.append(card('say', eyebrow('SUBUKAN ITO'), line(src, s.open, 'line hero-line'), s.tip ? h('p', { class: 'why' }, icon('bulb'), h('span', null, s.tip)) : null));

  // conversation player
  const runs = dialogues[s.id] || [['Halimbawa', s.convo]];
  const player = h('div', { class: 'player' });
  let run = t.run || 0, shown = t.shown || 2;
  function drawPlayer() {
    const turns = runs[run][1]; shown = Math.min(shown, turns.length);
    const seg = runs.length > 1 ? h('div', { class: 'seg small', role: 'tablist' }, ...runs.map(([label], i) => btn(label, () => { run = i; shown = 2; t.run = run; t.shown = shown; drawPlayer(); }, i === run ? 'on' : '', { role: 'tab', 'aria-selected': String(i === run) }))) : null;
    const chat = h('div', { class: 'chat', 'aria-live': 'polite' }, ...bubbleList(src, turns.slice(0, shown)));
    const done = shown >= turns.length;
    const ctrls = h('div', { class: 'row-actions' },
      done ? btn([icon('play'), ' Ulitin'], () => { shown = 2; t.shown = shown; drawPlayer(); }, 'btn ghost') : btn('Susunod na linya', () => { shown++; t.shown = shown; drawPlayer(); player.querySelector('.chat .bubble:last-child')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 'btn primary'),
      done ? null : btn('Ipakita lahat', () => { shown = turns.length; t.shown = shown; drawPlayer(); }, 'btn ghost'));
    player.replaceChildren(seg, chat, h('p', { class: 'muted small' }, shown + ' / ' + turns.length + ' linya'), ctrls);
  }
  drawPlayer();
  main.append(section('Panoorin ang buong usapan', h('p', { class: 'muted' }, 'Basahin isa-isa. Pansinin kung paano sinusundan ang sinabi nila.'), player));

  if (s.text) {
    const box = h('textarea', { 'aria-label': 'Draft na text', rows: '4' }); box.value = s.text;
    main.append(section('Pang-text', h('p', { class: 'muted' }, 'Palitan ang nasa [brackets], tapos kopyahin.'), box, h('div', { class: 'row-actions' }, btn([icon('copy'), ' Kopyahin'], () => copyText(box.value), 'btn primary'))));
  }
  const vars = (s.variants || []).filter(v => v && v !== s.open);
  if (vars.length) main.append(section('Iba pang paraan', ...vars.map(v => line(src, v))));
  if (s.exit) main.append(section('Pang-exit na magaan', line(src, s.exit)));

  const m = missteps[s.id];
  if (m) {
    const d = h('details', { class: 'card fold' }, h('summary', null, h('span', null, h('strong', null, 'Iwasan ito'), h('small', null, 'Ang sablay na bersyon at paano bumawi')), icon('plus', 'ic fold-ic')),
      h('div', { class: 'fold-body' }, h('div', { class: 'chat' }, ...bubbleList('x', m.bad).map(b => { b.querySelector('.star')?.remove(); b.classList.add('bad'); return b; })),
        eyebrow('BAKIT SUMABLAY'), h('p', null, m.why), eyebrow('PAANO BUMAWI'), line(src, m.repair)));
    main.append(d);
  }
  main.append(h('div', { class: 'end-actions' }, btn([icon('practice'), ' I-practice ito'], () => go({ v: 'drill', kind: 'reply', id: s.id }), 'btn primary wide')));
  return SHORT[s.category] || 'Scenario';
};

// ---------- TOPIC ----------
VIEWS.topic = t => {
  const x = topics.find(y => y.label === t.label); if (!x) return VIEWS.home();
  const src = 'topic:' + x.label;
  main.append(h('div', { class: 'scene-head' }, h('span', { class: 'scene-emoji', 'aria-hidden': 'true' }, x.icon), eyebrow(x.group.toUpperCase()), h('h1', { class: 'page-title' }, x.label), h('p', { class: 'muted' }, x.why)));
  main.append(card('say', eyebrow('PANIMULA'), ...x.openers.map(o => line(src, o))));
  main.append(section('Kapag kumagat sila', ...x.followups.map(o => line(src, o))));
  main.append(section('Magkwento ka rin ng kaunti', line(src, x.share)));
  let shown = 2; const player = h('div', { class: 'player' });
  const drawP = () => {
    const done = shown >= x.convo.length;
    player.replaceChildren(h('div', { class: 'chat' }, ...bubbleList(src, x.convo.slice(0, shown))), h('div', { class: 'row-actions' },
      done ? btn([icon('play'), ' Ulitin'], () => { shown = 2; drawP(); }, 'btn ghost') : btn('Susunod na linya', () => { shown++; drawP(); }, 'btn primary'),
      done ? null : btn('Ipakita lahat', () => { shown = x.convo.length; drawP(); }, 'btn ghost')));
  };
  drawP();
  main.append(section('Halimbawang usapan', player));
  main.append(card('warn', eyebrow('IWASAN'), h('p', null, x.avoid)));
  main.append(section('Pang-exit', line(src, x.exit)));
  main.append(h('p', { class: 'tip' }, icon('bulb'), h('span', null, x.tip)));
  return 'Topic';
};

// ---------- PRACTICE ----------
const DRILLS = [
  { kind: 'reply', icon: 'chat', title: 'Sagutin mo sila', desc: 'May sinabi sila. Isulat ang sagot mo, tapos ikumpara.' },
  { kind: 'followup', icon: 'bulb', title: 'Follow-up drill', desc: 'Piliin ang sagot na sumusunod sa sinabi nila, hindi yung nag-iiba ng usapan.' },
  { kind: 'calibrate', icon: 'scale', title: 'Okay lang ba ’to?', desc: 'Para sa takot makasakit: alamin kung alin ang okay at alin ang sablay.' },
  { kind: 'exit', icon: 'door', title: 'Gusto na ba nilang umalis?', desc: 'Basahin ang senyales, para alam mo kung kailan magpaalam.' }
];
VIEWS.practice = () => {
  const s = streak(), c = streakAlive();
  main.append(h('div', { class: 'stats' },
    h('div', { class: 'stat' }, icon('flame'), h('strong', null, String(c)), h('small', null, 'araw na sunod-sunod')),
    h('div', { class: 'stat' }, icon('check'), h('strong', null, String(s.total || 0)), h('small', null, 'reps sa kabuuan'))));
  main.append(h('div', { class: 'drills' }, ...DRILLS.map(d => btn([h('span', { class: 'tile-icon ' + tint(d.kind === 'reply' ? 'warm' : d.kind === 'followup' ? 'friend' : d.kind === 'calibrate' ? 'keep' : 'pinoy') }, icon(d.icon)), h('span', { class: 'row-text' }, h('strong', null, d.title), h('small', null, d.desc)), icon('chevron', 'ic chev')], () => go({ v: 'drill', kind: d.kind }), 'row drill'))));
  main.append(card('soft', h('h2', null, 'Tip'), h('p', { class: 'muted' }, 'Isang drill lang kada araw, sapat na para tumibay. Mas mahalaga ang araw-araw kaysa marami sa isang upuan.')));
  return 'Practice';
};

function replyFeedback(raw, model) {
  const cleaned = raw.trim(); const words = cleaned.split(/\s+/);
  const exact = cleaned.toLowerCase().replace(/[.,!?]/g, '') === model.toLowerCase().replace(/[.,!?]/g, '');
  const personal = /\b(lagi ka na lang|lagi kang|puro ka|tamad ka|wala kang disiplina|ang sensitive mo|kapal ng mukha|toxic ka|bobo ka|ikaw kasi)\b/i.test(cleaned);
  const repeated = /[!?]{3,}/.test(cleaned);
  const questions = (cleaned.match(/\?/g) || []).length;
  const soft = /\b(salamat|thank you|gets|fair|sorry|po|okay lang)\b/i.test(cleaned);
  if (exact) return ['Halos pareho sa sample. Gamitin lang kung tunog ikaw.', 'Sabihin nang malakas, tapos tanggalin ang hindi mo karaniwang sinasabi.'];
  if (personal) return ['Malinaw ang reaksyon mo, pero baka maging defensive sila dahil sa label.', 'Palitan ang label ng kung ano ang nangyari at ano ang kailangan mo.'];
  if (words.length > 42) return ['Maraming detalye, pero baka sobra para sa isang turn.', 'Unahin ang main point sa isa o dalawang pangungusap, tapos huminto.'];
  if (questions > 2) return ['Binigyan mo sila ng maraming pwedeng sagutin, pero parang interview.', 'Piliin ang isang tanong na pinaka-gusto mong marinig ang sagot.'];
  if (repeated) return ['Ramdam ang reaksyon mo, pero baka mukhang sumisigaw sa text.', 'Isang punctuation lang, tapos basahin na parang sinasabi mo.'];
  if (soft) return ['May magalang o pagkilala sa sagot mo. Maganda.', 'Siguraduhing malinaw pa rin ang gusto mong sabihin. Sa boundary, huwag hayaang maging “siguro” ang “hindi”.'];
  if (words.length <= 3) return ['Madaling sabihin, hindi sobra.', 'Kung gusto mong tumuloy ang usapan, magdagdag ng isang detalye o isang follow-up na tanong.'];
  return ['Sakto ang haba, may puwang para sa turn nila.', 'Tingnan kung sinagot mo talaga yung sinabi nila bago ka magbukas ng bagong topic.'];
}
function promptFrom(turns) {
  const i = turns.findIndex(([w], k) => w === 'Them' && k > 0 && turns[k + 1]?.[0] === 'You') >= 0
    ? turns.findIndex(([w], k) => w === 'Them' && k > 0 && turns[k + 1]?.[0] === 'You')
    : turns.findIndex(([w], k) => w === 'Them' && turns[k + 1]?.[0] === 'You');
  if (i < 0) return null;
  return { context: turns.slice(Math.max(0, i - 2), i), prompt: turns[i][1], model: turns[i + 1][1] };
}
const DISTRACT = [
  ['Ah okay. Iba naman, ano pala work mo?', 'Iniba mo agad ang usapan. Mas gusto ng tao kapag sinusundan mo yung sinabi nila.'],
  ['Ako nga, mas malala pa dyan nangyari sa akin.', 'Ginawa mong tungkol sa’yo. Hayaan muna silang matapos at magtanong ka ng detalye.'],
  ['Ah. Okay.', 'Wala silang mahahawakan para tumuloy. Magdagdag ng isang tanong o detalye.'],
  ['Bakit? Saan? Kailan? Sino kasama mo?', 'Parang interrogation. Isang tanong lang, tapos makinig.'],
  ['Dapat kasi ginawa mo na lang yung sinabi ko dati.', 'Nag-advice o nanisi agad. Unahin ang pakikinig bago ang payo.'],
  ['Hala, grabe ka naman. Ang arte mo ha haha.', 'Biro na pwedeng tumama. Sa umpisa, iwasan ang asar na tungkol sa pagkatao nila.']
];
const EXIT_CUES = [
  ['Uy, ang bilis ng oras no? Alas-sais na pala.', true, 'Ang pagbanggit ng oras ay madalas na senyales na may hinahabol sila.', 'Ay oo nga! Sige, di na kita aabalahin. Ingat ka!'],
  ['Talaga? Tapos anong nangyari after?', false, 'Nagtatanong pa sila ng follow-up. Interesado pa sila, tuloy lang.', null],
  ['Haha oo nga. Sige sige.', true, 'Ang “sige sige” na may kasamang tingin sa paligid ay madalas na pagbabalot na ng usapan.', 'Sige, nice talking to you! Kita tayo ulit.'],
  ['Teka, ikaw ba, ano yung ginagawa mo ngayon?', false, 'Nagtanong sila tungkol sa’yo. Gusto nilang makilala ka pa.', null],
  ['Ay, andyan na pala si [name]. Hinihintay ko siya.', true, 'May ibang kailangan silang puntahan. Bigyan sila ng madaling labasan.', 'Go lang! Nice seeing you. Kwento ulit next time.'],
  ['Hmm. Oo.', true, 'Maikli at walang balik na tanong nang ilang beses na. Okay lang magpaalam nang magaan.', 'Sige, enjoy ka dito! See you around.'],
  ['Grabe, same tayo! Ako rin ganyan dati.', false, 'Nakahanap sila ng pagkakapareho ninyo. Magandang sandali ito para magkwento ka rin ng kaunti.', null],
  ['Sige, tapusin ko lang ’tong kape ko tapos aalis na rin ako.', true, 'Sinabi na nila ang plano nila. Tapusin nang maayos bago sila umalis.', 'Sige! Salamat sa kwentuhan. Ingat pauwi.'],
  ['Wait, kunin ko lang number mo, i-send ko sa’yo yung link.', false, 'Gusto nilang ituloy ang koneksyon. Magandang sign ito!', null],
  ['Oo nga eh. Sige, balik na ako sa table namin.', true, 'Malinaw na pagpapaalam. Huwag nang pigilan.', 'Sige! Nice meeting you. Enjoy kayo!'],
  ['Hala, saan mo nabili yan? Gusto ko rin.', false, 'Curious sila at nagtatanong pa. Tuloy ang kwentuhan.', null],
  ['Pasensya na, may tumatawag lang.', true, 'Kapag may tawag o text na sinagot nila, magandang pagkakataon itong magpaalam nang magaan.', 'Uy go lang! Sige, kita na lang tayo ulit.']
];
VIEWS.drill = t => {
  const titles = { reply: 'Sagutin mo sila', followup: 'Follow-up drill', calibrate: 'Okay lang ba ’to?', exit: 'Gusto na ba nilang umalis?' };
  const wrap = h('div', { class: 'drill-body' }); main.append(wrap);
  const next = () => { delete t.id; delete t.item; replace({ ...t, n: (t.n || 0) + 1 }); };
  const nextBtn = label => btn([label || 'Susunod', ' ', icon('chevron')], next, 'btn primary');
  t.score = t.score || { ok: 0, all: 0 };
  const scoreLine = () => t.score.all ? h('p', { class: 'muted small center' }, t.score.ok + ' / ' + t.score.all + ' tama ngayong session') : null;
  const credit = ok => { t.score.all++; if (ok) t.score.ok++; if (t.score.all === 1) markPracticed(); };

  if (t.kind === 'reply') {
    let s = t.id ? sceneById(t.id) : null, pr = null;
    const usable = x => { const r = dialogues[x.id]; return r && promptFrom(r[0][1]); };
    if (!s || !usable(s)) { s = pick(scenes.filter(usable), 1)[0]; t.id = s.id; }
    pr = promptFrom(dialogues[s.id][0][1]);
    const box = h('textarea', { rows: '3', placeholder: 'I-type ang talagang sasabihin mo…', 'aria-label': 'Ang sagot mo' });
    const out = h('div', { 'aria-live': 'polite' });
    wrap.append(h('p', { class: 'muted' }, s.icon + ' ' + s.name + ' · ' + s.caption),
      pr.context.length ? h('div', { class: 'chat faded' }, ...bubbleList(s.id, pr.context).map(b => { b.querySelector('.star')?.remove(); return b; })) : null,
      h('div', { class: 'chat' }, ...bubbleList(s.id, [['Them', pr.prompt]])),
      box, h('div', { class: 'row-actions' }, btn('I-check ang sagot ko', () => {
        if (!box.value.trim()) { toast('Magsulat muna ng sagot'); box.focus(); return; }
        const [a, b] = replyFeedback(box.value, pr.model); credit(true);
        out.replaceChildren(card('feedback', h('p', null, a), h('p', { class: 'muted' }, b)), eyebrow('ISANG PARAAN NG PAGSABI'), line(s.id, pr.model), h('div', { class: 'row-actions' }, nextBtn('Iba pang sitwasyon')));
      }, 'btn primary'), btn('Iba na lang', next, 'btn ghost')), out);
    return titles.reply;
  }
  if (t.kind === 'followup') {
    if (!t.item) {
      const cands = [];
      for (const s of scenes) for (const [, turns] of dialogues[s.id] || []) for (let i = 1; i < turns.length - 1; i++) if (turns[i][0] === 'Them' && turns[i + 1][0] === 'You' && turns[i][1].length > 18 && turns[i + 1][1].includes('?')) cands.push([s.id, turns, i]);
      const [sid, turns, i] = pick(cands, 1)[0];
      const ds = pick(DISTRACT, 2);
      t.item = { sid, ctx: turns.slice(Math.max(0, i - 2), i + 1), right: turns[i + 1][1], opts: pick([[turns[i + 1][1], null], ...ds], 3) };
    }
    const it = t.item, s = sceneById(it.sid), out = h('div', { 'aria-live': 'polite' });
    const opts = h('div', { class: 'options' }, ...it.opts.map(([txt, why]) => btn(txt, e => {
      if (opts.dataset.done) return; opts.dataset.done = '1';
      const ok = why === null; credit(ok);
      opts.querySelectorAll('button').forEach(b => b.classList.add(b.textContent === it.right ? 'right' : 'dim'));
      e.currentTarget.classList.add(ok ? 'right' : 'wrong');
      out.replaceChildren(card(ok ? 'feedback good' : 'feedback', h('p', null, ok ? 'Yan! Sinundan mo yung sinabi nila, kaya ramdam nilang nakikinig ka.' : why), ok ? null : h('p', { class: 'muted' }, 'Mas maganda: “' + it.right + '”')), h('div', { class: 'row-actions' }, nextBtn()), scoreLine());
    }, 'option')));
    wrap.append(h('p', { class: 'muted' }, s.icon + ' ' + s.name), h('div', { class: 'chat' }, ...bubbleList(it.sid, it.ctx).map(b => { b.querySelector('.star')?.remove(); return b; })), h('h2', { class: 'q' }, 'Ano ang pinaka-magandang isagot?'), opts, out);
    return titles.followup;
  }
  if (t.kind === 'calibrate') {
    if (!t.item) {
      const risky = Object.entries(missteps).filter(([id, m]) => sceneById(id) && m.bad[0]?.[0] === 'You').map(([id, m]) => ({ id, line: m.bad[0][1], ok: false, why: m.why, better: m.repair }));
      const fine = scenes.filter(s => s.open && s.tip).map(s => ({ id: s.id, line: s.open, ok: true, why: s.tip }));
      t.item = Math.random() < 0.5 ? pick(risky, 1)[0] : pick(fine, 1)[0];
    }
    const it = t.item, s = sceneById(it.id), out = h('div', { 'aria-live': 'polite' });
    const answer = guess => {
      if (out.childNodes.length) return;
      const right = guess === it.ok; credit(right);
      out.append(card(right ? 'feedback good' : 'feedback', h('p', null, h('strong', null, it.ok ? 'Okay lang ito. ' : 'Medyo sablay ito. '), it.why), it.better ? h('p', { class: 'muted' }, 'Mas maganda: “' + it.better + '”') : null),
        h('p', { class: 'muted small' }, 'Paalala: karamihan ng linyang kinakabahan kang sabihin, okay lang talaga. Mas mabait ang tingin ng tao sa’yo kaysa sa iniisip mo.'),
        h('div', { class: 'row-actions' }, nextBtn()), scoreLine());
    };
    wrap.append(h('p', { class: 'muted' }, 'Sitwasyon: ' + s.name + ' · ' + s.caption), card('say', h('p', { class: 'big-quote' }, '“' + it.line + '”')),
      h('h2', { class: 'q' }, 'Okay lang ba itong sabihin?'),
      h('div', { class: 'row-actions split' }, btn('👍 Okay lang', () => answer(true), 'btn secondary'), btn('😬 Medyo sablay', () => answer(false), 'btn secondary')), out);
    return titles.calibrate;
  }
  // exit cues
  if (t.item == null) t.item = Math.floor(Math.random() * EXIT_CUES.length);
  const [cue, leaving, why, exitLine] = EXIT_CUES[t.item], out = h('div', { 'aria-live': 'polite' });
  const answer = guess => {
    if (out.childNodes.length) return;
    const right = guess === leaving; credit(right);
    out.append(card(right ? 'feedback good' : 'feedback', h('p', null, h('strong', null, (right ? 'Tama! ' : 'Hindi masyado. ') + (leaving ? 'Gusto na nilang umalis.' : 'Gusto pa nilang tumuloy.')), ' ' + why)),
      exitLine ? eyebrow('PWEDE MONG SABIHIN') : null, exitLine ? line('exitcue', exitLine) : null, h('div', { class: 'row-actions' }, nextBtn()), scoreLine());
  };
  wrap.append(h('p', { class: 'muted' }, 'Mga 5 minuto na kayong nag-uusap. Sabi nila:'), h('div', { class: 'chat' }, ...bubbleList('exitcue', [['Them', cue]])),
    h('h2', { class: 'q' }, 'Gusto na ba nilang tapusin ang usapan?'),
    h('div', { class: 'row-actions split' }, btn('Oo, magpaalam na', () => answer(true), 'btn secondary'), btn('Hindi, tuloy lang', () => answer(false), 'btn secondary')), out);
  return titles.exit;
};

// ---------- PEOPLE & JOURNAL ----------
const MOODS = [['😬', 'Sablay'], ['😕', 'Medyo'], ['🙂', 'Okay'], ['😊', 'Maganda'], ['🤩', 'Ang saya']];
VIEWS.people = t => {
  const mode = t.mode || 'people';
  main.append(h('div', { class: 'seg', role: 'tablist' }, ...[['people', 'Mga tao'], ['journal', 'Journal']].map(([k, l]) => btn(l, () => replace({ v: 'people', mode: k }), mode === k ? 'on' : '', { role: 'tab', 'aria-selected': String(mode === k) }))));
  if (mode === 'people') {
    const ppl = people();
    main.append(btn([icon('plus'), ' Magdagdag ng tao'], () => go({ v: 'person', id: null }), 'btn primary wide'));
    if (!ppl.length) main.append(card('soft empty-card', h('h2', null, 'Tandaan ang mga taong nakikilala mo'), h('p', { class: 'muted' }, 'Pangalan, saan kayo nagkakilala, at isang detalye. Sa susunod, ikaw yung taong nakakaalala. Ganyan nananalo ng puso.')));
    main.append(h('div', { class: 'list' }, ...ppl.map(p => btn([h('span', { class: 'avatar' }, (p.name || '?')[0].toUpperCase()), h('span', { class: 'row-text' }, h('strong', null, p.name), h('small', null, [p.where, p.next ? 'Itanong: ' + p.next : ''].filter(Boolean).join(' · '))), icon('chevron', 'ic chev')], () => go({ v: 'person', id: p.id }), 'row'))));
  } else {
    const js = journal();
    main.append(btn([icon('plus'), ' I-log ang usapan'], () => go({ v: 'log' }), 'btn primary wide'));
    if (js.length) {
      const avg = js.slice(0, 10).reduce((a, e) => a + e.mood, 0) / Math.min(10, js.length);
      main.append(card('soft', h('p', null, h('strong', null, js.length + ' usapan na ang na-log mo.'), ' Average sa huling ' + Math.min(10, js.length) + ': ' + MOODS[Math.round(avg)][0] + ' ' + MOODS[Math.round(avg)][1])));
    } else main.append(card('soft empty-card', h('h2', null, 'Ang journal mo'), h('p', { class: 'muted' }, 'Pagkatapos ng usapan, i-log kung paano ito. Makikita mong mas madalas pala itong maayos kaysa sa naaalala mo.')));
    main.append(h('div', { class: 'list' }, ...js.map(e => card('entry', h('div', { class: 'card-head' }, h('strong', null, MOODS[e.mood][0] + ' ' + (e.who || 'Usapan')), h('small', { class: 'muted' }, e.date)),
      e.worked ? h('p', null, h('span', { class: 'eyebrow inline' }, 'GUMANA '), e.worked) : null,
      e.wish ? h('p', null, h('span', { class: 'eyebrow inline' }, 'SANA SINABI KO '), e.wish) : null,
      btn('Burahin', () => { if (confirm('Burahin ang entry na ito?')) { store.set(JOURNAL_KEY, journal().filter(x => x.id !== e.id)); render(true); } }, 'tiny-link')))));
  }
  return mode === 'people' ? 'People' : 'Journal';
};
function field(label, name, value, multi, placeholder) {
  const input = multi ? h('textarea', { name, rows: '3', placeholder }) : h('input', { name, type: 'text', placeholder });
  input.value = value || '';
  return h('label', { class: 'field' }, h('span', null, label), input);
}
VIEWS.person = t => {
  const ppl = people(); const p = ppl.find(x => x.id === t.id) || { id: null, name: '', where: '', remember: '', next: '' };
  const form = h('form', { class: 'form' },
    field('Pangalan', 'name', p.name, false, 'Hal. Mia'),
    field('Saan kayo nagkakilala?', 'where', p.where, false, 'Hal. badminton, birthday ni Ana'),
    field('Mga detalyeng tatandaan', 'remember', p.remember, true, 'Hal. lilipat sa Greenhills, may aso na si Mochi'),
    field('Itanong sa susunod', 'next', p.next, false, 'Hal. kumusta yung paglipat?'),
    h('div', { class: 'row-actions' }, h('button', { type: 'submit', class: 'btn primary' }, 'I-save'), p.id ? btn('Burahin', () => { if (confirm('Burahin si ' + p.name + '?')) { store.set(PEOPLE_KEY, people().filter(x => x.id !== p.id)); back(); } }, 'btn ghost danger') : null));
  form.addEventListener('submit', e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(form).entries());
    if (!d.name.trim()) { toast('Lagyan ng pangalan'); return; }
    const rec = { ...p, ...d, name: d.name.trim(), id: p.id || uid(), updated: today() };
    store.set(PEOPLE_KEY, [rec, ...people().filter(x => x.id !== rec.id)]); toast('Na-save si ' + rec.name); back();
  });
  main.append(h('h1', { class: 'page-title' }, p.id ? p.name : 'Bagong tao'), form);
  if (p.id) {
    const mine = journal().filter(e => e.who && e.who.toLowerCase() === p.name.toLowerCase());
    if (mine.length) main.append(section('Mga usapan ninyo', ...mine.map(e => card('entry', h('strong', null, MOODS[e.mood][0] + ' ' + e.date), e.worked ? h('p', null, e.worked) : null))));
  }
  return p.id ? 'Person' : 'Add person';
};
VIEWS.log = t => {
  let mood = t.mood ?? 2;
  const ppl = people();
  const moods = h('div', { class: 'moods', role: 'radiogroup', 'aria-label': 'Paano ang usapan?' });
  const drawMoods = () => moods.replaceChildren(...MOODS.map(([e, l], i) => btn([h('span', { class: 'emoji' }, e), h('small', null, l)], () => { mood = i; t.mood = i; drawMoods(); }, 'mood' + (i === mood ? ' on' : ''), { role: 'radio', 'aria-checked': String(i === mood) })));
  drawMoods();
  const dl = h('datalist', { id: 'people-names' }, ...ppl.map(p => h('option', { value: p.name })));
  const form = h('form', { class: 'form' },
    h('label', { class: 'field' }, h('span', null, 'Sino ang kausap mo?'), h('input', { name: 'who', type: 'text', list: 'people-names', placeholder: 'Pangalan o “bagong kakilala”' })), dl,
    h('div', { class: 'field' }, h('span', null, 'Paano ito?'), moods),
    field('Ano ang gumana?', 'worked', '', true, 'Hal. tinanong ko yung aso niya, tuwang-tuwa siya'),
    field('Ano sana ang nasabi mo?', 'wish', '', true, 'Optional'),
    field('Ano ang itatanong mo sa susunod?', 'next', '', false, 'Optional, mase-save sa People'),
    h('button', { type: 'submit', class: 'btn primary wide' }, 'I-save sa journal'));
  form.addEventListener('submit', e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(form).entries());
    const entry = { id: uid(), date: today(), who: d.who.trim(), mood, worked: d.worked.trim(), wish: d.wish.trim() };
    store.set(JOURNAL_KEY, [entry, ...journal()]);
    if (entry.who && d.next.trim()) {
      const all = people(); const ex = all.find(p => p.name.toLowerCase() === entry.who.toLowerCase());
      const rec = ex ? { ...ex, next: d.next.trim() } : { id: uid(), name: entry.who, where: '', remember: '', next: d.next.trim() };
      store.set(PEOPLE_KEY, [rec, ...all.filter(p => p.id !== rec.id)]);
    }
    markPracticed();
    replace({ v: 'logged', mood });
  });
  main.append(h('h1', { class: 'page-title' }, 'I-log ang usapan'), form);
  return 'Journal';
};
VIEWS.logged = t => {
  const low = t.mood <= 1;
  main.append(card('hero done-card', h('span', { class: 'emoji huge', 'aria-hidden': 'true' }, low ? '🫂' : '🎉'),
    h('h1', null, low ? 'Salamat sa pagsubok.' : 'Ayos ’yan!'),
    h('p', null, low ? 'Sa research, palaging minamaliit ng tao kung gaano sila nagustuhan ng kausap nila. Malamang mas okay ang tingin nila sa’yo kaysa sa naramdaman mo.' : 'Tandaan kung ano ang gumana. Yan ang gagamitin mo ulit sa susunod.'),
    h('div', { class: 'row-actions center' }, btn('Tingnan ang journal', () => { stack = [{ v: 'people', mode: 'journal' }]; render(); }, 'btn primary'), btn('Home', () => tab('home'), 'btn ghost'))));
  return 'Na-log!';
};

// ---------- SAVED ----------
VIEWS.saved = t => {
  const q = (t.q || '').toLowerCase();
  const search = h('label', { class: 'search' }, icon('search'), h('input', { type: 'search', placeholder: 'Hanapin sa saved…', value: t.q || '', 'aria-label': 'Hanapin sa saved' }));
  const list = h('div', { class: 'list' });
  search.querySelector('input').addEventListener('input', e => { t.q = e.target.value; draw(); });
  main.append(search, list);
  function sourceName(src) {
    if (src.startsWith('topic:')) return src.slice(6);
    if (src.startsWith('prep:')) return sceneById(src.slice(5))?.name || 'Prep card';
    if (src === 'exitcue') return 'Exit drill';
    return sceneById(src)?.name || 'Saved line';
  }
  function draw() {
    const items = saved.filter(x => !q || (x.line + ' ' + sourceName(x.scene)).toLowerCase().includes(q));
    list.replaceChildren();
    if (!saved.length) { list.append(card('soft empty-card', h('h2', null, 'Wala pang saved'), h('p', { class: 'muted' }, 'Pindutin ang ☆ sa tabi ng kahit anong linya para mabalikan dito.'), btn('Mag-explore', () => tab('explore'), 'btn primary'))); return; }
    items.forEach(x => {
      const sid = x.scene.startsWith('prep:') ? x.scene.slice(5) : x.scene;
      const s = sceneById(sid), tp = x.scene.startsWith('topic:') ? x.scene.slice(6) : null;
      list.append(card('saved-card', eyebrow(sourceName(x.scene).toUpperCase()), h('p', { class: 'saved-line' }, x.line), h('div', { class: 'row-actions' },
        btn([icon('copy'), ' Kopyahin'], () => copyText(x.line), 'btn ghost small'),
        s ? btn('Buksan', () => go({ v: 'scene', id: s.id }), 'btn ghost small') : tp ? btn('Buksan', () => go({ v: 'topic', label: tp }), 'btn ghost small') : null,
        btn('Alisin', () => { toggleSave(x.scene, x.line); draw(); }, 'btn ghost small'))));
    });
  }
  draw();
  return 'Saved · ' + saved.length;
};

// ---------- SOS sheet ----------
const SOS = [
  ['Para magsimula', ['Hi! Ako si [name]. Paano mo nakilala si [host]?', 'First time mo rin dito?', 'Ang ganda ng [bagay na nakikita], alam mo ba saan galing?']],
  ['Para tumuloy', ['Talaga? Paano mo nasimulan yan?', 'Ano yung pinaka-gusto mo dun?', 'Kwento mo nga, curious ako.', 'Teka, ikaw yung nag-[detalye na nabanggit nila], di ba?']],
  ['Kapag natahimik', ['Uy, balik tayo dun sa sinabi mo kanina tungkol sa [detalye].', 'May napanood o nabasa ka bang okay lately?', 'Grabe, ang sarap nito. Natry mo na?']],
  ['Kapag nagkamali ka', ['Ay, mali pagkakasabi ko. Ang ibig kong sabihin…', 'Sorry, parang off yun. Hindi ko intensyon.']],
  ['Para umalis nang maayos', ['Sige, kukuha lang ako ng tubig. Nice talking to you!', 'Uy, di na kita aabalahin. Kwento ulit next time ha!', 'Sige, ingat ka! Message kita about dun sa [usapan].']]
];
let sheet = null;
function openSOS() {
  closeSheet();
  const body = h('div', { class: 'sheet-body' }, ...SOS.map(([title, lines]) => h('div', { class: 'sos-group' }, h('h3', null, title), ...lines.map(l => line('sos', l)))),
    h('p', { class: 'muted small' }, 'Huminga muna. Ngumiti. Isang linya lang ang kailangan.'));
  sheet = h('div', { class: 'sheet-wrap', onclick: e => { if (e.target === sheet) closeSheet(); } },
    h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Mga linyang magagamit agad' },
      h('div', { class: 'sheet-head' }, h('strong', null, 'Natigilan? Okay lang.'), btn(icon('close'), closeSheet, 'icon-btn', { 'aria-label': 'Isara' })), body));
  document.body.append(sheet); document.body.classList.add('locked');
  sheet.querySelector('.sheet-head .icon-btn').focus();
}
function closeSheet() { if (!sheet) return false; sheet.remove(); sheet = null; document.body.classList.remove('locked'); sosBtn.focus(); return true; }
document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet) closeSheet(); });

// ---------- RESEARCH ----------
VIEWS.research = () => {
  main.append(h('h1', { class: 'page-title' }, 'Makinig, tapos magdagdag ng kaunti.'),
    h('p', { class: 'muted' }, 'Ang mga tip dito ay base sa research tungkol sa pag-uusap, at sa natural na Taglish ng mga Pinoy online. Original ang mga halimbawa, hindi kinopya.'));
  const list = h('div', { class: 'list' });
  [
    ['Magtanong ng tunay na follow-up.', 'Sa mga get-acquainted na usapan, ang pagtatanong na nakakabit sa sagot ng kausap ay naugnay sa mas mataas na pagkagusto sa nagtatanong.', 'Huang et al. (2017)', 'https://dash.harvard.edu/entities/publication/73120379-2eb6-6bd4-e053-0100007fdf3b'],
    ['Magpalitan ng kwento.', 'Ang pagpapalitan ng pagbabahagi ay naugnay sa mas malaking pagkagusto at closeness kaysa sa isang taong nagkukwento nang matagal.', 'Sprecher et al. (2013)', 'https://doi.org/10.1016/j.jesp.2013.03.017'],
    ['Mas gusto ka nila kaysa sa akala mo.', 'Sa maraming pag-aaral, minamaliit ng tao kung gaano sila nagustuhan ng kausap nila. Ang tawag dito: liking gap.', 'Boothby et al. (2018)', 'https://doi.org/10.1177/0956797618783714'],
    ['Ang maliit na koneksyon ay mahalaga.', 'Mas maraming interaction sa mga kakilala ay naugnay sa mas mataas na well-being at belonging.', 'Sandstrom & Dunn (2014)', 'https://pubmed.ncbi.nlm.nih.gov/24769739/'],
    ['Magkaroon ng topic at exit.', 'Ang gabay ni Debra Fine ay tungkol sa pagsisimula, pakikinig, at maayos na pag-alis sa usapan.', 'The Fine Art of Small Talk', 'https://www.hachettebookgroup.com/titles/debra-fine/the-fine-art-of-small-talk/9780306831225/'],
    ['Kaunting gaan, kung bagay.', 'Inaayos ni Brooks ang mga gawi sa topic, pagtatanong, lightness at kindness.', 'Talk, Alison Wood Brooks', 'https://www.penguinrandomhouse.com/books/708473/talk-by-alison-wood-brooks/']
  ].forEach(([title, note, ref, url]) => list.append(card('research', h('strong', null, title), h('p', { class: 'muted' }, note), h('a', { href: url }, ref))));
  main.append(list, h('p', { class: 'muted small' }, 'Gumagana offline. Walang login, walang upload, walang AI.'));
  return 'Research';
};

render();
