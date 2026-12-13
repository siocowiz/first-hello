'use strict';
/* First Hello v2.1. Interface in English; conversation lines in Taglish by default,
   with an English mode (translations in en.js, keyed by the Taglish line).
   Data comes from scenes.js, dialogues.js, missteps.js, fieldnotes.js, hearts.js,
   conversations.js, topics.js and en.js; this file only renders. */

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
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { toast('Couldn’t save on this device'); return false; } }
};
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => ymd(new Date());
const yesterday = () => ymd(new Date(Date.now() - 864e5));
const dayNumber = () => Math.floor(new Date(today() + 'T00:00:00').getTime() / 864e5);
function seeded(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function pick(arr, n, rnd = Math.random) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); }
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// ---------- conversation language ----------
let lang = 'tl';
try { if (localStorage.getItem('firsthello.lang') === 'en') lang = 'en'; } catch { }
const EN = window.EN || {};
// tr: show a content line in the chosen language (Taglish lines are the keys)
const tr = s => (lang === 'en' && s && EN[s]) || s;
// L: hand-written [taglish, english] pairs in this file
const L = pair => lang === 'en' ? pair[1] : pair[0];


// ---------- fill-in blanks: [name], [child]… show as tappable sample names ----------
const SAMPLE = { 'your name': 'Sam', name: 'Alex', name2: 'Kim', name3: 'Bea', he: 'Ben', she: 'Joy', child: 'Bea', baby: 'Lia', partner: 'Paolo', host: 'Carla', groom: 'Paolo', bride: 'Carla',
  place: 'SM North', area: 'Marikina', city: 'Cebu', province: 'Batangas', school: 'St. Paul', 'floor/street': '5th floor', 'public spot': 'the mall lobby', 'visible landmark': 'the 7-Eleven', counter: 'counter 3',
  food: 'sisig', dish: 'kare-kare', 'local food': 'pastillas', drink: 'iced coffee', 'usual order': 'tapsilog',
  thing: 'the lamp', 'specific thing': 'the playlist', item: 'rice cooker', accessory: 'bag', price: '1,500', number: '1043', link: 'link', time: '6 PM', day: 'Saturday', 'day/time': 'Saturday 3 PM', date: 'Dec 20',
  issue: 'the leak', 'public issue': 'the traffic', topic: 'the trip', 'specific topic': 'the new project', part: 'the ending', detail: 'the new job', task: 'the report', 'small flaw': 'the font', 'next step': 'the site visit', offer: '10% off',
  show: 'that new K-drama', series: 'One Piece', 'other series': 'Naruto', movie: 'that new movie', song: 'that song', band: 'Ben&Ben', title: 'that book', character: 'Luffy', team: 'Ginebra', game: 'Mobile Legends', player: 'June Mar',
  hobby: 'pickleball', 'pet name': 'Mochi', pet: 'Mochi', event: 'the fun run', 'public event': 'the fiesta', news: 'the typhoon', class: 'Grade 3', ride: 'Grab', candidate: 'your candidate', work: 'the deck', 'work or thing': 'the deck', 'trip or plan': 'the Baguio trip',
  'bagay na nakikita': 'halaman', 'thing you can see': 'plant', 'detalye na nabanggit nila': 'tumakbo sa marathon', 'detail they mentioned': 'ran the marathon', detalye: 'trabaho mo', usapan: 'recipe', 'what you talked about': 'the recipe' };
const NAMES_KEY = 'firsthello.names.v1', FILL_KEY = 'firsthello.fill';
let myNames = store.get(NAMES_KEY, {});
let fillOn = store.get(FILL_KEY, true) !== false;
const SELF = /(ako(?: po)? si|i'm|i am|my name is)\s$/i;
// your own name, child and partner stay the same everywhere; other people's names belong to one scenario
const GLOBAL_SLOTS = ['your name', 'child', 'baby', 'partner', 'pet', 'pet name', 'school', 'city', 'area', 'province'];
let slotScope = '';
const slotId = key => GLOBAL_SLOTS.includes(key) ? key : slotScope + '|' + key;
// split a line into text and blanks; each blank gets a key (people named [name] in one line get name, name2…)
function parseSlots(str) {
  const parts = []; let last = 0, nth = 0; const re = /\[([^\]\n]+)\]/g; let m;
  while ((m = re.exec(str))) {
    if (m.index > last) parts.push(str.slice(last, m.index));
    const inner = m[1], low = inner.toLowerCase();
    if (/[.!?]$/.test(inner)) parts.push({ stage: inner });
    else {
      let key = low;
      const before = str.slice(Math.max(0, m.index - 14), m.index);
      if (low === 'name') key = SELF.test(before) ? 'your name' : (++nth === 1 ? 'name' : 'name' + Math.min(nth, 3));
      // a title in front decides the sample's gender: Tito Ben, Tita Joy
      var title = low === 'name' && key !== 'your name' ? (/\b(tito|uncle|kuya|ahia|angkong|lolo|mr\.?|sir|pare|mang)\s$/i.test(before) ? 'he' : /\b(tita|auntie|ate|ache|ama|lola|ms\.?|mrs\.?|ma'am|aling|teacher)\s$/i.test(before) ? 'she' : null) : null;
      parts.push({ key, raw: m[0], cap: inner[0] !== inner[0].toLowerCase(), title });
    }
    last = re.lastIndex;
  }
  if (last < str.length) parts.push(str.slice(last));
  return parts;
}
const slotValue = p => { const v = myNames[slotId(p.key)] || SAMPLE[p.title || p.key]; return v ? (p.cap ? v[0].toUpperCase() + v.slice(1) : v) : null; };
// plain text with blanks filled (for copying, text boxes and buttons)
const fill = str => !str || !str.includes('[') ? str : parseSlots(str).map(p => typeof p === 'string' ? p : p.stage ? '(' + p.stage + ')' : (fillOn && slotValue(p)) || p.raw).join('');
// nodes with tappable blanks
function rich(str) {
  if (!str || !str.includes('[')) return [str];
  return parseSlots(str).map(p => typeof p === 'string' ? p : p.stage ? h('em', { class: 'stage' }, p.stage)
    : h('button', { type: 'button', class: 'slot' + (myNames[slotId(p.key)] ? ' mine' : ''), 'aria-label': 'Change ' + p.raw, onclick: (sc => e => { e.stopPropagation(); slotScope = sc; openSlot(p); })(slotScope) }, (fillOn && slotValue(p)) || p.raw));
}
function openSlot(p) {
  const label = p.key === 'your name' ? 'your name' : p.raw.replace(/[\[\]]/g, '').toLowerCase().replace(/^name$/, 'this person');
  const id = slotId(p.key), everywhere = GLOBAL_SLOTS.includes(p.key);
  const input = h('input', { type: 'text', value: myNames[id] || '', placeholder: SAMPLE[p.title || p.key] ? 'e.g. ' + SAMPLE[p.title || p.key] : '', 'aria-label': 'Name for ' + label });
  const done = () => { store.set(NAMES_KEY, myNames); closeSheet(); render(true); };
  const form = h('form', { class: 'form' },
    h('label', { class: 'field' }, h('span', null, p.key === 'your name' ? 'Your name' : 'Fill in ' + p.raw), input),
    h('p', { class: 'muted small' }, (everywhere ? 'Used everywhere this blank appears.' : 'Used in this scenario.') + ' Saved on this phone only.'),
    h('div', { class: 'row-actions' }, h('button', { type: 'submit', class: 'btn primary' }, 'Save'),
      myNames[id] ? btn('Use sample again', () => { delete myNames[id]; done(); }, 'btn ghost') : null),
    h('label', { class: 'toggle-row' }, h('input', { type: 'checkbox', checked: fillOn ? true : null, onchange: e => { fillOn = e.target.checked; store.set(FILL_KEY, fillOn); closeSheet(); render(true); } }), h('span', null, 'Show sample names in blanks')));
  form.addEventListener('submit', e => { e.preventDefault(); const v = input.value.trim(); if (v) myNames[id] = v; else delete myNames[id]; done(); });
  openSheet(p.key === 'your name' ? 'What’s your name?' : 'Who’s ' + (p.key.startsWith('name') ? 'this?' : label + '?'), form);
  input.focus();
}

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
  chat2: 'M3 5h18v12h-7l-4 4v-4H3z M7 10h10 M7 13h6',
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
// v2.3: Filipino relative scenarios replaced by the Filchi family pack
for (const id of ['relative', 'elder']) { const i = scenes.findIndex(x => x.id === id); if (i >= 0) scenes.splice(i, 1); }
const HEART_KEYS = ['warm', 'friend', 'keep', 'pinoy', 'kin', 'trust', 'tribe', 'deep'];
const SHORT = { warm: 'Be liked', friend: 'Make friends', keep: 'Keep friends', pinoy: 'Suki & neighbors', kin: 'Your family', trust: 'Staff & clients', tribe: 'Your people', deep: 'Go deeper',
  meet: 'Quick hellos', connect: 'Stay in touch', family: 'Family & school', work: 'Work', chat: 'Chats & calls', market: 'Marketplace', awk: 'Boundaries', help: 'Help', travel: 'Travel',
  style: 'Compliments', service: 'Small talk', direct: 'Hard talks', business: 'Clients & vendors' };
const CAT_ICON = { chat: 'chat2' };
const catsOf = keys => keys.filter(k => scenes.some(s => s.category === k));
const heartCats = catsOf(HEART_KEYS);
const everydayCats = catsOf(Object.keys(groupNames).filter(k => !HEART_KEYS.includes(k)));
const sceneById = id => scenes.find(s => s.id === id);
// scenarios the user hid because they don't fit their life
const HIDDEN_KEY = 'firsthello.hidden.v1';
let hidden = store.get(HIDDEN_KEY, []);
const isHidden = id => hidden.includes(id);
const visible = () => scenes.filter(s => !isHidden(s.id));
function setHidden(id, on) { hidden = on ? [...new Set([...hidden, id])] : hidden.filter(x => x !== id); store.set(HIDDEN_KEY, hidden); }
const tint = k => 'tint' + ((Object.keys(SHORT).indexOf(k) % 5 + 5) % 5);
const catName = k => (groupNames[k] || k).replace('Suki, kapitbahay & kanto', 'Suki, neighbors & the kanto');

// ---------- saved lines (kept compatible with v1 storage; stored in Taglish) ----------
const SAVED_KEY = 'firsthello.savedLines.v1';
let saved = store.get(SAVED_KEY, []).filter(x => typeof x?.scene === 'string' && typeof x?.line === 'string');
const isSaved = (src, line) => saved.some(x => x.scene === src && x.line === line);
function toggleSave(src, line) {
  const was = isSaved(src, line), old = saved;
  saved = was ? saved.filter(x => x.scene !== src || x.line !== line) : [{ scene: src, line }, ...saved];
  if (!store.set(SAVED_KEY, saved)) { saved = old; return was; }
  toast(was ? 'Removed from Saved' : 'Saved ★'); return !was;
}
function starBtn(src, line) {
  const b = btn(null, () => { const on = toggleSave(src, line); paint(on); }, 'icon-btn star');
  const paint = on => { b.replaceChildren(icon('saved', on ? 'ic filled' : 'ic')); b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', on ? 'Remove from Saved' : 'Save this line'); };
  paint(isSaved(src, line)); return b;
}
function copyText(text) {
  if (!text.trim()) return;
  try { if (window.FirstHelloNative) { window.FirstHelloNative.copy(text); toast('Copied'); return; } } catch { }
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast('Copied'), () => toast('Select the text to copy it'));
  else toast('Select the text to copy it');
}
const copyBtn = text => btn(icon('copy'), () => copyText(fill(text)), 'icon-btn', { 'aria-label': 'Copy' });
// a content line (Taglish key) with save + copy actions, shown in the chosen language
function line(src, key, cls = 'line') {
  const shown = tr(key); if (src !== 'sos') slotScope = src.replace(/^prep:|^topic:/, '');
  return h('div', { class: cls }, h('p', null, ...rich(shown)), h('div', { class: 'line-actions' }, starBtn(src, key), copyBtn(shown)));
}

// ---------- streak / practice stats ----------
const STREAK_KEY = 'firsthello.streak.v1';
const streak = () => store.get(STREAK_KEY, { last: null, count: 0, total: 0 });
function markPracticed() {
  const s = streak(), t = today();
  if (s.last === t) { s.total++; store.set(STREAK_KEY, s); return false; }
  s.count = s.last === yesterday() ? s.count + 1 : 1; s.last = t; s.total++;
  store.set(STREAK_KEY, s); return true;
}
const streakAlive = () => { const s = streak(); return s.last === today() || s.last === yesterday() ? s.count : 0; };
const days = n => n + (n === 1 ? ' day' : ' days');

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
const sosBtn = btn([icon('sos'), h('span', null, 'Stuck?')], () => openSOS(), 'sos-fab', { 'aria-label': 'Stuck? Lines you can use right now' });
document.body.prepend(header); document.body.append(sosBtn, nav);
// the Stuck? tab tucks into the edge while scrolling, then slides back
let tuckTimer = 0;
window.addEventListener('scroll', () => { sosBtn.classList.add('tucked'); clearTimeout(tuckTimer); tuckTimer = setTimeout(() => sosBtn.classList.remove('tucked'), 700); }, { passive: true });
const rootTab = () => stack[0].v;

function drawChrome(title) {
  header.replaceChildren();
  if (stack.length > 1) header.append(btn(icon('back'), back, 'icon-btn', { 'aria-label': 'Back' }));
  else header.append(h('span', { class: 'brand-mark', 'aria-hidden': 'true' }, 'hi'));
  header.append(h('strong', { class: 'topbar-title' }, title));
  header.append(btn([h('span', { class: lang === 'tl' ? 'on' : '' }, 'TL'), h('span', { class: lang === 'en' ? 'on' : '' }, 'EN')], () => {
    lang = lang === 'tl' ? 'en' : 'tl';
    try { localStorage.setItem('firsthello.lang', lang); } catch { }
    toast(lang === 'en' ? 'Lines now in English' : 'Lines now in Taglish');
    render(true);
  }, 'lang-toggle', { 'aria-label': 'Conversation language: ' + (lang === 'en' ? 'English' : 'Taglish') + '. Tap to switch.' }));
  const tIcon = theme === 'dark' ? 'moon' : theme === 'light' ? 'sun' : 'auto';
  header.append(btn(icon(tIcon), () => { theme = THEMES[(THEMES.indexOf(theme) + 1) % 3]; try { localStorage.setItem('firsthello.theme', theme); } catch { } applyTheme(); toast(theme === 'system' ? 'Theme: match phone' : theme === 'dark' ? 'Theme: dark' : 'Theme: light'); drawChrome(title); }, 'icon-btn', { 'aria-label': 'Change theme' }));
  nav.replaceChildren(...TABS.map(([k, label, ic]) => {
    const b = btn([icon(ic), h('span', null, label)], () => tab(k), 'tab');
    if (rootTab() === k) b.setAttribute('aria-current', 'page');
    return b;
  }));
  sosBtn.hidden = cur().v === 'prep';
}

const VIEWS = {};
function render(keepScroll) {
  const y = window.scrollY;
  const t = cur(); const view = VIEWS[t.v] || VIEWS.home;
  main.replaceChildren();
  slotScope = t.id || t.label || t.v;
  const title = view(t) || 'First Hello';
  drawChrome(title);
  window.scrollTo(0, keepScroll ? y : 0);
}

// ---------- shared building blocks ----------
const section = (title, ...kids) => h('section', { class: 'section' }, title ? h('h2', { class: 'section-title' }, title) : null, ...kids);
const card = (cls, ...kids) => h('div', { class: 'card ' + (cls || '') }, ...kids);
const eyebrow = t => h('span', { class: 'eyebrow' }, t);
function sceneRow(s) {
  return btn([h('span', { class: 'row-emoji', 'aria-hidden': 'true' }, s.icon), h('span', { class: 'row-text' }, h('strong', null, s.name), h('small', null, s.caption)), icon('chevron', 'ic chev')], () => go({ v: 'scene', id: s.id }), 'row');
}
function catTile(k) {
  const n = visible().filter(s => s.category === k).length;
  return btn([h('span', { class: 'tile-icon ' + tint(k) }, icon(CAT_ICON[k] || k)), h('strong', null, SHORT[k] || catName(k)), h('small', null, n + ' scenarios')], () => go({ v: 'category', key: k }), 'tile', { 'aria-label': catName(k) + ', ' + n + ' scenarios' });
}
function bubbleList(src, turns, opts = {}) {
  slotScope = src.replace(/^prep:|^topic:/, '');
  return turns.map(([who, key]) => h('div', { class: 'bubble ' + (who === 'You' ? 'you' : 'them') + (opts.bad ? ' bad' : '') },
    h('span', { class: 'who' }, who === 'You' ? 'You' : 'Them'), h('p', null, ...rich(tr(key))), who === 'You' && !opts.noStar ? starBtn(src, key) : null));
}
function chatPlayer(src, turns, state) {
  const player = h('div', { class: 'player' });
  const draw = () => {
    state.shown = Math.min(state.shown || 2, turns.length);
    const done = state.shown >= turns.length;
    player.replaceChildren(
      h('div', { class: 'chat', 'aria-live': 'polite' }, ...bubbleList(src, turns.slice(0, state.shown))),
      h('p', { class: 'muted small' }, state.shown + ' of ' + turns.length + ' lines'),
      h('div', { class: 'row-actions' },
        done ? btn([icon('play'), ' Replay'], () => { state.shown = 2; draw(); }, 'btn ghost')
          : btn('Next line', () => { state.shown++; draw(); player.querySelector('.chat .bubble:last-child')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 'btn primary'),
        done ? null : btn('Show all', () => { state.shown = turns.length; draw(); }, 'btn ghost')));
  };
  draw(); return player;
}

// ---------- HOME ----------
VIEWS.home = () => {
  const hr = new Date().getHours();
  const greet = hr < 12 ? 'Good morning!' : hr < 18 ? 'Good afternoon!' : 'Good evening!';
  main.append(h('div', { class: 'hello' }, h('h1', null, greet), h('p', null, 'One small hello today is enough. You’ve got this.')));

  const lastPrep = store.get(PREP_KEY, null);
  const prepFresh = lastPrep && (Date.now() - lastPrep.at) < 36 * 3600e3;
  main.append(card('hero',
    h('div', { class: 'hero-text' }, eyebrow('BEFORE I GO'), h('h2', null, 'Going somewhere?'), h('p', null, 'Get ready in a minute: 3 openers, 2 topics and 1 way to leave gracefully.')),
    h('div', { class: 'hero-actions' },
      btn('Prep me', () => go({ v: 'prep', step: 1, event: null, who: [], names: [] }), 'btn primary'),
      prepFresh ? btn('Open my prep', () => go({ v: 'prep', step: 3, ...lastPrep.sel, seed: lastPrep.seed }), 'btn ghost') : null)));

  const pool = visible().filter(s => s.open && !s.open.includes('['));
  const s = pool[dayNumber() % pool.length];
  const did = streak().last === today(), count = streakAlive();
  const doneBtn = btn(did ? [icon('check'), ' Done for today'] : 'I said it out loud', () => {
    if (streak().last === today()) return;
    markPracticed(); toast('Nice! ' + days(streakAlive()) + ' in a row'); render(true);
  }, did ? 'btn done' : 'btn secondary', { disabled: did ? true : null });
  main.append(card('daily',
    h('div', { class: 'card-head' }, eyebrow('LINE OF THE DAY'), h('span', { class: 'streak' + (count ? ' on' : '') }, icon('flame'), days(count))),
    h('p', { class: 'big-quote' }, ...(slotScope = s.id, rich(tr(s.open)))),
    h('p', { class: 'muted' }, 'For: ' + s.name + '. Say it out loud three times, like you’re talking to a real person.'),
    h('div', { class: 'row-actions' }, doneBtn, btn('See the conversation', () => go({ v: 'scene', id: s.id }), 'btn ghost'))));

  const due = people().filter(p => p.next && p.next.trim()).slice(0, 3);
  if (due.length) main.append(section('Remember next time',
    ...due.map(p => btn([h('span', { class: 'avatar' }, (p.name || '?')[0].toUpperCase()), h('span', { class: 'row-text' }, h('strong', null, p.name), h('small', null, 'Ask about: ' + p.next)), icon('chevron', 'ic chev')], () => go({ v: 'person', id: p.id }), 'row'))));

  main.append(card('soft',
    h('h2', null, 'Just had a conversation?'),
    h('p', { class: 'muted' }, 'Log it in 30 seconds. You learn faster when you can see what worked.'),
    btn([icon('plus'), ' Log a conversation'], () => go({ v: 'log' }), 'btn secondary')));

  main.append(section('What do you want to get better at?',
    h('div', { class: 'chips scroll' }, ...heartCats.map(k => btn([icon(k), SHORT[k]], () => go({ v: 'category', key: k }), 'chip big')))));

  main.append(btn('Why this works: read the research', () => go({ v: 'research' }), 'link-btn'));
  return 'First Hello';
};

// ---------- PREP (Before I go) ----------
// hand-picked scenarios and topics per event (ids from scenes.js / hearts.js)
const EVENTS = [
  { k: 'party', label: 'Party or celebration', emoji: '🎉', ids: ['party', 'bump', 'name', 'strangerjoke', 'fdinner', 'ckidsparty', 'wredegg', 'whilig', 'pvideoke', 'outfit', 'scent', 'magnetic', 'wsali', 'fintro', 'newlook'], topics: ['Food & coffee', 'The place you’re in', 'Movies, shows & music', 'Congratulating (baby, promotion, new house)', 'Joining a conversation already going'] },
  { k: 'family', label: 'Family gathering', emoji: '🏠', ids: ['zsundaylunch', 'zangkong', 'zahia', 'zabroad', 'ycousin', 'yuncle', 'ytikoy', 'ysalary', 'ychinese', 'yboard', 'zauntie', 'quncle', 'qoldfriend', 'mparents'], topics: ['Reunions (family or school)', 'Your in-laws', 'Congratulating (baby, promotion, new house)', 'Being teased (asaran)'] },
  { k: 'cny', label: 'Chinese New Year or lauriat', emoji: '🧧', ids: ['yangpao', 'ysalary', 'ychinese', 'yboard', 'ycousin', 'ytoast', 'ytikoy', 'yuncle', 'quncle', 'qcousins', 'qsetup'], topics: ['New Year plans', 'Food & coffee', 'Being teased (asaran)'] },
  { k: 'work', label: 'Work, client or business dinner', emoji: '💼', ids: ['coworker', 'partnersoffice', 'flunch', 'bnewclient', 'bsukicustomer', 'bsupplier', 'bnetworkalone', 'bcompetitor', 'baskelder', 'wpick', 'whatdo', 'businesscheck', 'wpuri'], topics: ['Your boss in the elevator', 'Office Christmas party', 'Places to eat nearby', 'Traffic & commute', 'Gadgets & phones'] },
  { k: 'game', label: 'Sports, club or hobby group', emoji: '🏸', ids: ['sports', 'newtable', 'cregular', 'cuneven', 'cboardnight', 'crunpace', 'copenplay', 'ctrailday', 'centhusiast', 'drop', 'fit', 'fmerienda', 'fnod', 'callback'], topics: ['Basketball & volleyball', 'Running, gym & pickleball', 'Hobbies & games', 'Gadgets & phones'] },
  { k: 'reunion', label: 'School reunion', emoji: '🎓', ids: ['batchmate', 'kamusta', 'newlook', 'cbatchtable', 'kyears', 'story', 'sharelight', 'businesscheck', 'whatdo', 'checkin', 'catchup', 'magnetic'], topics: ['Reunions (family or school)', 'Where you’re from', 'New Year plans', 'When it gets personal'] },
  { k: 'meetup', label: 'Meeting a new friend', emoji: '☕', ids: ['fonline', 'fdinner', 'newfriend', 'fnumber', 'dsmalltoreal', 'dlittletrue', 'story', 'whilig', 'kamusta', 'whatdo', 'sharelight', 'dleavewanting', 'fsecond'], topics: ['Food & coffee', 'The place you’re in', 'Movies, shows & music', 'K-dramas & series', 'Pets', 'Hobbies & games', 'Where you’re from'] },
  { k: 'wedding', label: 'Wedding, debut or big event', emoji: '💍', ids: ['wbanquet', 'wtinghun', 'wgolden', 'wpartner', 'party', 'name', 'fdinner', 'newlook', 'batchmate', 'outfit', 'magnetic', 'wsali', 'dleavewanting'], topics: ['Wedding table with strangers', 'Food & coffee', 'Joining a conversation already going', 'Restarting after an awkward silence'] },
  { k: 'church', label: 'Church or community', emoji: '⛪', ids: ['pmisa', 'cvolunteer', 'wlolo', 'chomeowners', 'neighbor', 'fneighbor', 'walaga', 'cparentgc', 'parent', 'fparent'], topics: ['Weather, heat & typhoons', 'Where you’re from', 'Plants & gardening', 'Pets'] },
  { k: 'out', label: 'Café, salon or a ride', emoji: '🛍️', ids: ['line', 'barista', 'guard', 'waiter', 'massage', 'grab', 'bguardbyname', 'wgumana', 'wname', 'bump'], topics: ['Grab or taxi driver', 'Barber or salon', 'Weather, heat & typhoons', 'Food & coffee', 'Doctor or dentist'] }
];
const AUDIENCE = [
  { k: 'new', label: 'New faces', ids: ['bump', 'party', 'fdinner', 'name', 'strangerjoke'] },
  { k: 'known', label: 'People I already know', ids: ['kamusta', 'checkin', 'newlook', 'story', 'kyears'] },
  { k: 'family', label: 'Family or in-laws', ids: ['zahia', 'zsundaylunch', 'mparents', 'ycousin'] },
  { k: 'boss', label: 'Boss, staff or clients', ids: ['bnewclient', 'coworker', 'wpick', 'baskelder'] },
  { k: 'elders', label: 'Elders', ids: ['yangpao', 'zangkong', 'zamaphone', 'ytikoy', 'yuncle'] }
];
const MINDSET = [
  'You don’t have to be the most fun person in the room. One good question is enough.',
  'People like you more than you think. Research backs this up.',
  'Listen first, then add a little. That’s the whole secret.',
  'If it goes quiet, that’s okay. Smile, then ask about one detail they mentioned.',
  'The goal is a good conversation, not a perfect one.',
  'Leave while it’s still going well. They’ll remember you smiling.'
];
VIEWS.prep = t => {
  if (t.step === 1) {
    main.append(h('div', { class: 'stepper' }, h('span', { class: 'on' }), h('span'), h('span')),
      h('h1', { class: 'page-title' }, 'Where are you going?'));
    main.append(h('div', { class: 'choice-grid' }, ...EVENTS.map(e => btn([h('span', { class: 'emoji', 'aria-hidden': 'true' }, e.emoji), h('strong', null, e.label)],
      () => replace({ ...t, step: 2, event: e.k }), 'choice-tile'))));
    return 'Before I go';
  }
  if (t.step === 2) {
    const ppl = people();
    main.append(h('div', { class: 'stepper' }, h('span', { class: 'on' }), h('span', { class: 'on' }), h('span')),
      h('h1', { class: 'page-title' }, 'Who will be there?'), h('p', { class: 'muted' }, 'Pick any. You can also skip this.'));
    main.append(h('div', { class: 'chips wrap' }, ...AUDIENCE.map(a => {
      const on = t.who.includes(a.k);
      return btn(a.label, () => replace({ ...t, who: on ? t.who.filter(x => x !== a.k) : [...t.who, a.k] }), 'chip big' + (on ? ' selected' : ''), { 'aria-pressed': String(on) });
    })));
    if (ppl.length) main.append(section('People from your notes',
      h('div', { class: 'chips wrap' }, ...ppl.map(p => { const on = t.names.includes(p.id); return btn(p.name, () => replace({ ...t, names: on ? t.names.filter(x => x !== p.id) : [...t.names, p.id] }), 'chip big' + (on ? ' selected' : ''), { 'aria-pressed': String(on) }); }))));
    main.append(h('div', { class: 'sticky-actions' }, btn('Make my prep card', () => replace({ ...t, step: 3, seed: Date.now() % 100000 }), 'btn primary wide')));
    return 'Before I go';
  }
  const ev = EVENTS.find(e => e.k === t.event) || EVENTS[0];
  const rnd = seeded(t.seed || 7);
  const ok = s => s && s.open && !isHidden(s.id);
  const pool = ev.ids.map(sceneById).filter(ok);
  const extra = [...new Set(t.who.flatMap(w => AUDIENCE.find(a => a.k === w)?.ids || []))].map(sceneById).filter(s => ok(s) && !pool.includes(s));
  const fromWho = pick(extra, extra.length ? 1 : 0, rnd);
  const openers = [...fromWho, ...pick(pool.filter(s => !fromWho.includes(s)), 3 - fromWho.length, rnd)];
  const tps = pick(topics.filter(x => ev.topics.includes(x.label)), 2, rnd);
  const exitScene = pick([...pool, ...extra].filter(s => s.exit), 1, rnd)[0];
  const ppl = people().filter(p => t.names.includes(p.id));
  const mind = MINDSET[Math.floor(rnd() * MINDSET.length)];
  store.set(PREP_KEY, { at: Date.now(), seed: t.seed, sel: { event: t.event, who: t.who, names: t.names } });
  main.append(h('div', { class: 'stepper' }, h('span', { class: 'on' }), h('span', { class: 'on' }), h('span', { class: 'on' })),
    h('h1', { class: 'page-title' }, ev.emoji + ' ' + ev.label), h('p', { class: 'muted' }, 'Read it once before you go in. You don’t need to use all of it.'));
  main.append(card('prep-card',
    eyebrow('3 OPENERS'),
    ...openers.map(s => h('div', { class: 'prep-item' }, line('prep:' + s.id, s.open), btn('From: ' + s.name, () => go({ v: 'scene', id: s.id }), 'tiny-link'))),
    eyebrow('2 TOPICS THAT WORK'),
    ...tps.map(x => h('div', { class: 'prep-item' }, h('strong', null, x.icon + ' ' + x.label), line('topic:' + x.label, x.openers[0]))),
    ppl.length ? eyebrow('REMEMBER') : null,
    ...ppl.map(p => h('div', { class: 'prep-item remember' }, h('strong', null, p.name), p.remember ? h('p', { class: 'muted' }, p.remember) : null, p.next ? h('p', null, 'Ask about: ' + p.next) : null)),
    exitScene ? eyebrow('A GRACEFUL EXIT') : null,
    exitScene ? line('prep:' + exitScene.id, exitScene.exit) : null,
    h('p', { class: 'mindset' }, mind)));
  main.append(h('div', { class: 'row-actions center' },
    btn([icon('shuffle'), ' Shuffle'], () => replace({ ...t, seed: (t.seed * 31 + 17) % 100000 }), 'btn ghost'),
    btn('I’m ready', () => { toast('You’ve got this! Log it when you get home.'); tab('home'); }, 'btn primary')));
  return 'Your prep card';
};

// ---------- EXPLORE ----------
// search text covers both languages
const haystack = (...parts) => parts.flat().filter(Boolean).map(x => x + ' ' + (EN[x] || '')).join(' ').toLowerCase();
VIEWS.explore = t => {
  const mode = t.mode || 'scenarios';
  const search = h('label', { class: 'search' }, icon('search'), h('input', { type: 'search', placeholder: mode === 'topics' ? 'Search topics…' : 'Search: neighbor, tita, badminton…', value: t.q || '', 'aria-label': 'Search' }));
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
      const list = topics.filter(x => { const hs = haystack(x.label, x.group, x.why, x.openers); return terms.every(w => hs.includes(w)); });
      if (!list.length) results.append(h('p', { class: 'empty' }, 'No matches. Try a shorter word.'));
      [...new Set(list.map(x => x.group))].forEach(g => results.append(section(g, ...list.filter(x => x.group === g).map(x => btn([h('span', { class: 'row-emoji', 'aria-hidden': 'true' }, x.icon), h('span', { class: 'row-text' }, h('strong', null, x.label), h('small', null, x.why)), icon('chevron', 'ic chev')], () => go({ v: 'topic', label: x.label }), 'row')))));
      return;
    }
    if (terms.length) {
      const list = visible().filter(s => { const hs = haystack(s.name, s.caption, s.open, s.tip, s.variants, catName(s.category)); return terms.every(w => hs.includes(w)); });
      results.append(h('p', { class: 'muted count' }, list.length + ' found'), ...list.slice(0, 80).map(sceneRow));
      if (!list.length) results.append(h('p', { class: 'empty' }, 'No matches. Try a shorter word.'));
      return;
    }
    results.append(section('Win hearts', h('p', { class: 'muted' }, 'Get people to like you, make friends and stay close.'), h('div', { class: 'tiles' }, ...heartCats.map(catTile))));
    results.append(section('Everyday situations', h('div', { class: 'tiles' }, ...everydayCats.map(catTile))));
    if (hidden.length) results.append(section('Hidden scenarios', h('p', { class: 'muted' }, 'You hid these because they don’t fit your life. Tap one to bring it back.'),
      ...hidden.map(sceneById).filter(Boolean).map(s => btn([h('span', { class: 'row-emoji', 'aria-hidden': 'true' }, s.icon), h('span', { class: 'row-text' }, h('strong', null, s.name), h('small', null, 'Tap to show again')), icon('plus', 'ic chev')], () => { setHidden(s.id, false); toast('Back in the list'); render(true); }, 'row'))));
  }
  draw();
  return 'Explore';
};
VIEWS.category = t => {
  const list = visible().filter(s => s.category === t.key);
  main.append(h('div', { class: 'cat-head' }, h('span', { class: 'tile-icon big ' + tint(t.key) }, icon(CAT_ICON[t.key] || t.key)), h('div', null, h('h1', { class: 'page-title' }, catName(t.key)), h('p', { class: 'muted' }, list.length + ' scenarios'))));
  main.append(h('div', { class: 'list' }, ...list.map(sceneRow)));
  return SHORT[t.key] || 'Scenarios';
};

// ---------- SCENE ----------
VIEWS.scene = t => {
  const s = sceneById(t.id); if (!s) return VIEWS.home();
  const src = s.id;
  main.append(h('div', { class: 'scene-head' }, h('span', { class: 'scene-emoji', 'aria-hidden': 'true' }, s.icon), eyebrow(catName(s.category).toUpperCase()), h('h1', { class: 'page-title' }, s.name), h('p', { class: 'muted' }, s.caption)));
  main.append(card('say', eyebrow('TRY SAYING'), line(src, s.open, 'line hero-line'), s.tip ? h('p', { class: 'why' }, icon('bulb'), h('span', null, tr(s.tip))) : null));

  const runs = dialogues[s.id] || [['Example', s.convo]];
  t.run = t.run || 0; t.states = t.states || runs.map(() => ({ shown: 2 }));
  const holder = h('div');
  const drawRun = () => holder.replaceChildren(
    runs.length > 1 ? h('div', { class: 'seg small', role: 'tablist' }, ...runs.map(([label], i) => btn(tr(label), () => { t.run = i; drawRun(); }, i === t.run ? 'on' : '', { role: 'tab', 'aria-selected': String(i === t.run) }))) : null,
    chatPlayer(src, runs[t.run][1], t.states[t.run]));
  drawRun();
  main.append(section('Watch the full conversation', h('p', { class: 'muted' }, 'Go line by line. Notice how each reply follows up on what they said.'), holder));

  if (s.text) {
    const box = h('textarea', { 'aria-label': 'Text message draft', rows: '4' }); box.value = fill(tr(s.text));
    main.append(section('As a text message', h('p', { class: 'muted' }, 'Fill in the [brackets], then copy.'), box, h('div', { class: 'row-actions' }, btn([icon('copy'), ' Copy'], () => copyText(box.value), 'btn primary'))));
  }
  const vars = (s.variants || []).filter(v => v && v !== s.open);
  if (vars.length) main.append(section('Other ways to say it', ...vars.map(v => line(src, v))));
  if (s.exit) main.append(section('A graceful exit', line(src, s.exit)));

  const m = missteps[s.id];
  if (m) main.append(h('details', { class: 'card fold' }, h('summary', null, h('span', null, h('strong', null, 'What not to say'), h('small', null, 'The awkward version and how to recover')), icon('plus', 'ic fold-ic')),
    h('div', { class: 'fold-body' }, h('div', { class: 'chat' }, ...bubbleList(src, m.bad, { bad: true, noStar: true })),
      eyebrow('WHY IT WENT WRONG'), h('p', null, tr(m.why)), eyebrow('HOW TO RECOVER'), line(src, m.repair))));
  main.append(h('div', { class: 'end-actions' }, btn([icon('practice'), ' Practice this'], () => go({ v: 'drill', kind: 'reply', id: s.id }), 'btn primary wide'),
    isHidden(s.id) ? btn('Show this scenario again', () => { setHidden(s.id, false); toast('Back in the list'); render(true); }, 'link-btn')
      : btn('Not my world? Hide this scenario', () => { setHidden(s.id, true); toast('Hidden. Bring it back from Explore.'); back(); }, 'link-btn')));
  return SHORT[s.category] || 'Scenario';
};

// ---------- TOPIC ----------
VIEWS.topic = t => {
  const x = topics.find(y => y.label === t.label); if (!x) return VIEWS.home();
  const src = 'topic:' + x.label;
  main.append(h('div', { class: 'scene-head' }, h('span', { class: 'scene-emoji', 'aria-hidden': 'true' }, x.icon), eyebrow(x.group.toUpperCase()), h('h1', { class: 'page-title' }, x.label), h('p', { class: 'muted' }, x.why)));
  main.append(card('say', eyebrow('OPENERS'), ...x.openers.map(o => line(src, o))));
  main.append(section('If they bite', ...x.followups.map(o => line(src, o))));
  main.append(section('Share a little too', line(src, x.share)));
  t.state = t.state || { shown: 2 };
  main.append(section('Example conversation', chatPlayer(src, x.convo, t.state)));
  main.append(card('warn', eyebrow('AVOID'), h('p', null, x.avoid)));
  main.append(section('A graceful exit', line(src, x.exit)));
  main.append(h('p', { class: 'tip' }, icon('bulb'), h('span', null, x.tip)));
  return 'Topic';
};

// ---------- PRACTICE ----------
const DRILLS = [
  { kind: 'reply', icon: 'chat', tint: 'warm', title: 'Your turn to reply', desc: 'They say something. Write your answer, then compare.' },
  { kind: 'followup', icon: 'bulb', tint: 'friend', title: 'Follow-up drill', desc: 'Pick the reply that follows up on what they said, not the one that changes the subject.' },
  { kind: 'calibrate', icon: 'scale', tint: 'keep', title: 'Is this okay to say?', desc: 'For the fear of offending: learn which lines are fine and which are risky.' },
  { kind: 'exit', icon: 'door', tint: 'pinoy', title: 'Do they want to leave?', desc: 'Read the signals so you know when to wrap up.' }
];
VIEWS.practice = () => {
  const s = streak(), c = streakAlive();
  main.append(h('div', { class: 'stats' },
    h('div', { class: 'stat' }, icon('flame'), h('strong', null, String(c)), h('small', null, 'day streak')),
    h('div', { class: 'stat' }, icon('check'), h('strong', null, String(s.total || 0)), h('small', null, 'total reps'))));
  main.append(h('div', { class: 'drills' }, ...DRILLS.map(d => btn([h('span', { class: 'tile-icon ' + tint(d.tint) }, icon(d.icon)), h('span', { class: 'row-text' }, h('strong', null, d.title), h('small', null, d.desc)), icon('chevron', 'ic chev')], () => go({ v: 'drill', kind: d.kind }), 'row drill'))));
  main.append(card('soft', h('h2', null, 'Tip'), h('p', { class: 'muted' }, 'One drill a day is enough to build the habit. A little every day beats a lot in one sitting.')));
  return 'Practice';
};

function replyFeedback(raw, model) {
  const cleaned = raw.trim(); const words = cleaned.split(/\s+/);
  const norm = x => x.toLowerCase().replace(/[.,!?]/g, '');
  const exact = norm(cleaned) === norm(model) || norm(cleaned) === norm(tr(model));
  const personal = /\b(lagi ka na lang|lagi kang|puro ka|tamad ka|wala kang disiplina|ang sensitive mo|kapal ng mukha|toxic ka|bobo ka|ikaw kasi|you always|you never|you're so lazy|you're so sensitive|you're stupid|it's your fault)\b/i.test(cleaned);
  const repeated = /[!?]{3,}/.test(cleaned);
  const questions = (cleaned.match(/\?/g) || []).length;
  const soft = /\b(salamat|thank you|thanks|gets|fair|sorry|po|okay lang|i understand|no worries)\b/i.test(cleaned);
  if (exact) return ['Almost the same as the sample. Use it only if it sounds like you.', 'Say it out loud once and drop anything you wouldn’t normally say.'];
  if (personal) return ['Your reaction is clear, but a label about the person may make them defensive.', 'Swap the label for what happened and what you need next.'];
  if (words.length > 42) return ['There’s good detail here, but it may be a lot for one turn.', 'Lead with your main point in one or two sentences, then pause.'];
  if (questions > 2) return ['You gave them openings, but several questions at once can feel like an interview.', 'Pick the one question whose answer you most want to hear.'];
  if (repeated) return ['Your reaction comes through, but the extra punctuation can read as shouting.', 'Use one punctuation mark, then read it as you’d say it.'];
  if (soft) return ['You included a polite or acknowledging phrase. Nice.', 'Make sure the rest still says what you mean. For a boundary, don’t let “sorry” turn a no into a maybe.'];
  if (words.length <= 3) return ['Easy to say without overexplaining.', 'If you want the conversation to keep going, add one detail or one follow-up question.'];
  return ['Good length. It leaves room for their turn.', 'Check that it answers what they just said before you open a new topic.'];
}
function promptFrom(turns) {
  let i = turns.findIndex(([w], k) => w === 'Them' && k > 0 && turns[k + 1]?.[0] === 'You');
  if (i < 0) i = turns.findIndex(([w], k) => w === 'Them' && turns[k + 1]?.[0] === 'You');
  if (i < 0) return null;
  return { context: turns.slice(Math.max(0, i - 2), i), prompt: turns[i][1], model: turns[i + 1][1] };
}
const DISTRACT = [
  [['Ah okay. Iba naman, ano pala work mo?', 'Oh okay. Anyway, what do you do for work?'], 'You changed the subject right away. People feel heard when you follow up on what they said.'],
  [['Ako nga, mas malala pa dyan nangyari sa akin.', 'That’s nothing, something way worse happened to me.'], 'You made it about you. Let them finish, then ask about a detail.'],
  [['Ah. Okay.', 'Oh. Okay.'], 'It gives them nothing to work with. Add one question or one detail.'],
  [['Bakit? Saan? Kailan? Sino kasama mo?', 'Why? Where? When? Who were you with?'], 'It feels like an interrogation. Ask one question, then listen.'],
  [['Dapat kasi ginawa mo na lang yung sinabi ko dati.', 'You should have just done what I told you before.'], 'Jumping to advice or blame. Listen first, advise later (if they want it).'],
  [['Hala, grabe ka naman. Ang arte mo ha haha.', 'Wow, you’re so dramatic, haha.'], 'A joke that can sting. Early on, avoid teasing about who they are.']
];
const EXIT_CUES = [
  [['Uy, ang bilis ng oras no? Alas-sais na pala.', 'Wow, time flies, huh? It’s already six.'], true, 'Mentioning the time often means they have somewhere to be.', ['Ay oo nga! Sige, di na kita aabalahin. Ingat ka!', 'Oh, right! I won’t keep you. Take care!']],
  [['Talaga? Tapos anong nangyari after?', 'Really? So what happened after that?'], false, 'They’re asking a follow-up. They’re still interested, so keep going.', null],
  [['Haha oo nga. Sige sige.', 'Haha true. Okay, okay.'], true, '“Sige sige” (okay, okay) while glancing around usually means they’re wrapping up.', ['Sige, nice talking to you! Kita tayo ulit.', 'Okay, nice talking to you! See you again.']],
  [['Teka, ikaw ba, ano yung ginagawa mo ngayon?', 'Wait, what about you, what are you up to these days?'], false, 'They asked about you. They want to get to know you more.', null],
  [['Ay, andyan na pala si [name]. Hinihintay ko siya.', 'Oh, [name] is here. I was waiting for them.'], true, 'They have somewhere else to be. Give them an easy way out.', ['Go lang! Nice seeing you. Kwento ulit next time.', 'Go ahead! Nice seeing you. Let’s catch up next time.']],
  [['Hmm. Oo.', 'Hmm. Yeah.'], true, 'Short answers and no questions back, several times in a row. It’s okay to wrap up lightly.', ['Sige, enjoy ka dito! See you around.', 'Okay, enjoy! See you around.']],
  [['Grabe, same tayo! Ako rin ganyan dati.', 'No way, same! I used to be like that too.'], false, 'They found something you have in common. A great moment to share a little too.', null],
  [['Sige, tapusin ko lang ’tong kape ko tapos aalis na rin ako.', 'I’ll just finish this coffee and then I have to go.'], true, 'They told you their plan. Close warmly before they leave.', ['Sige! Salamat sa kwentuhan. Ingat pauwi.', 'Sure! Thanks for the chat. Get home safe.']],
  [['Wait, kunin ko lang number mo, i-send ko sa’yo yung link.', 'Wait, let me get your number, I’ll send you the link.'], false, 'They want to stay in touch. That’s a great sign!', null],
  [['Oo nga eh. Sige, balik na ako sa table namin.', 'Yeah, true. Okay, I’ll head back to our table.'], true, 'A clear goodbye. Don’t hold them back.', ['Sige! Nice meeting you. Enjoy kayo!', 'Sure! Nice meeting you. Enjoy!']],
  [['Hala, saan mo nabili yan? Gusto ko rin.', 'Oh, where did you get that? I want one too.'], false, 'They’re curious and still asking. Keep chatting.', null],
  [['Pasensya na, may tumatawag lang.', 'Sorry, someone’s calling me.'], true, 'When they take a call or a text, it’s a natural moment to say a light goodbye.', ['Uy go lang! Sige, kita na lang tayo ulit.', 'Go ahead! See you around.']]
];
const TITLES = { reply: 'Your turn to reply', followup: 'Follow-up drill', calibrate: 'Is this okay to say?', exit: 'Do they want to leave?' };
VIEWS.drill = t => {
  const wrap = h('div', { class: 'drill-body' }); main.append(wrap);
  const next = () => { delete t.id; delete t.item; replace({ ...t, n: (t.n || 0) + 1 }); };
  const nextBtn = label => btn([label || 'Next', ' ', icon('chevron')], next, 'btn primary');
  t.score = t.score || { ok: 0, all: 0 };
  const scoreLine = () => t.score.all ? h('p', { class: 'muted small center' }, t.score.ok + ' of ' + t.score.all + ' right this session') : null;
  const credit = ok => { t.score.all++; if (ok) t.score.ok++; if (t.score.all === 1) markPracticed(); };

  if (t.kind === 'reply') {
    const usable = x => { const r = dialogues[x.id]; return r && promptFrom(r[0][1]); };
    let s = t.id ? sceneById(t.id) : null;
    if (!s || !usable(s)) { s = pick(visible().filter(usable), 1)[0]; t.id = s.id; }
    const pr = promptFrom(dialogues[s.id][0][1]);
    const box = h('textarea', { rows: '3', placeholder: 'Type what you’d actually say…', 'aria-label': 'Your reply' });
    const out = h('div', { 'aria-live': 'polite' });
    wrap.append(h('p', { class: 'muted' }, s.icon + ' ' + s.name + ' · ' + s.caption),
      pr.context.length ? h('div', { class: 'chat faded' }, ...bubbleList(s.id, pr.context, { noStar: true })) : null,
      h('div', { class: 'chat' }, ...bubbleList(s.id, [['Them', pr.prompt]])),
      box, h('div', { class: 'row-actions' }, btn('Check my reply', () => {
        if (!box.value.trim()) { toast('Write a reply first'); box.focus(); return; }
        const [a, b] = replyFeedback(box.value, pr.model); credit(true);
        out.replaceChildren(card('feedback', h('p', null, a), h('p', { class: 'muted' }, b)), eyebrow('ONE WAY TO SAY IT'), line(s.id, pr.model), h('div', { class: 'row-actions' }, nextBtn('Another situation')));
      }, 'btn primary'), btn('Skip', next, 'btn ghost')), out);
    return TITLES.reply;
  }
  if (t.kind === 'followup') {
    if (!t.item) {
      const cands = [];
      for (const s of visible()) for (const [, turns] of dialogues[s.id] || []) for (let i = 1; i < turns.length - 1; i++) if (turns[i][0] === 'Them' && turns[i + 1][0] === 'You' && turns[i][1].length > 18 && turns[i + 1][1].includes('?')) cands.push([s.id, turns, i]);
      const [sid, turns, i] = pick(cands, 1)[0];
      t.item = { sid, ctx: turns.slice(Math.max(0, i - 2), i + 1), opts: pick([[turns[i + 1][1], null], ...pick(DISTRACT, 2)], 3), right: turns[i + 1][1] };
    }
    const it = t.item, s = sceneById(it.sid), out = h('div', { 'aria-live': 'polite' });
    const shown = o => fill(typeof o === 'string' ? tr(o) : L(o));
    const opts = h('div', { class: 'options' }, ...it.opts.map(([o, why]) => btn(shown(o), e => {
      if (opts.dataset.done) return; opts.dataset.done = '1';
      const ok = why === null; credit(ok);
      opts.querySelectorAll('button').forEach((b, j) => b.classList.add(it.opts[j][1] === null ? 'right' : 'dim'));
      e.currentTarget.classList.add(ok ? 'right' : 'wrong');
      out.replaceChildren(card(ok ? 'feedback good' : 'feedback', h('p', null, ok ? 'That’s it! You followed up on what they said, so they can tell you’re listening.' : why), ok ? null : h('p', { class: 'muted' }, 'Better: “' + fill(tr(it.right)) + '”')), h('div', { class: 'row-actions' }, nextBtn()), scoreLine());
    }, 'option')));
    wrap.append(h('p', { class: 'muted' }, s.icon + ' ' + s.name), h('div', { class: 'chat' }, ...bubbleList(it.sid, it.ctx, { noStar: true })), h('h2', { class: 'q' }, 'What’s the best reply?'), opts, out);
    return TITLES.followup;
  }
  if (t.kind === 'calibrate') {
    if (!t.item) {
      const risky = Object.entries(missteps).filter(([id, m]) => sceneById(id) && !isHidden(id) && m.bad[0]?.[0] === 'You').map(([id, m]) => ({ id, line: m.bad[0][1], ok: false, why: m.why, better: m.repair }));
      const fine = visible().filter(s => s.open && s.tip).map(s => ({ id: s.id, line: s.open, ok: true, why: s.tip }));
      t.item = Math.random() < 0.5 ? pick(risky, 1)[0] : pick(fine, 1)[0];
    }
    const it = t.item, s = sceneById(it.id), out = h('div', { 'aria-live': 'polite' });
    const answer = guess => {
      if (out.childNodes.length) return;
      const right = guess === it.ok; credit(right);
      out.append(card(right ? 'feedback good' : 'feedback', h('p', null, h('strong', null, it.ok ? 'This one’s fine. ' : 'This one’s a bit risky. '), tr(it.why)), it.better ? h('p', { class: 'muted' }, 'Better: “' + fill(tr(it.better)) + '”') : null),
        h('p', { class: 'muted small' }, 'Reminder: most lines you’re nervous to say are actually fine. People see you more kindly than you think.'),
        h('div', { class: 'row-actions' }, nextBtn()), scoreLine());
    };
    wrap.append(h('p', { class: 'muted' }, 'Situation: ' + s.name + ' · ' + s.caption), card('say', h('p', { class: 'big-quote' }, '“', ...rich(tr(it.line)), '”')),
      h('h2', { class: 'q' }, 'Is this okay to say?'),
      h('div', { class: 'row-actions split' }, btn('👍 It’s fine', () => answer(true), 'btn secondary'), btn('😬 A bit risky', () => answer(false), 'btn secondary')), out);
    return TITLES.calibrate;
  }
  if (t.item == null) t.item = Math.floor(Math.random() * EXIT_CUES.length);
  const [cue, leaving, why, exitLine] = EXIT_CUES[t.item], out = h('div', { 'aria-live': 'polite' });
  const answer = guess => {
    if (out.childNodes.length) return;
    const right = guess === leaving; credit(right);
    out.append(card(right ? 'feedback good' : 'feedback', h('p', null, h('strong', null, (right ? 'Right! ' : 'Not quite. ') + (leaving ? 'They’re ready to go.' : 'They want to keep talking.')), ' ' + why)),
      exitLine ? eyebrow('YOU COULD SAY') : null, exitLine ? h('div', { class: 'line' }, h('p', null, ...rich(L(exitLine))), h('div', { class: 'line-actions' }, copyBtn(L(exitLine)))) : null,
      h('div', { class: 'row-actions' }, nextBtn()), scoreLine());
  };
  wrap.append(h('p', { class: 'muted' }, 'You’ve been chatting for about 5 minutes. They say:'),
    h('div', { class: 'chat' }, h('div', { class: 'bubble them' }, h('span', { class: 'who' }, 'Them'), h('p', null, ...rich(L(cue))))),
    h('h2', { class: 'q' }, 'Do they want to end the conversation?'),
    h('div', { class: 'row-actions split' }, btn('Yes, wrap it up', () => answer(true), 'btn secondary'), btn('No, keep going', () => answer(false), 'btn secondary')), out);
  return TITLES.exit;
};

// ---------- PEOPLE & JOURNAL ----------
const MOODS = [['😬', 'Rough'], ['😕', 'Meh'], ['🙂', 'Okay'], ['😊', 'Good'], ['🤩', 'Great']];
VIEWS.people = t => {
  const mode = t.mode || 'people';
  main.append(h('div', { class: 'seg', role: 'tablist' }, ...[['people', 'People'], ['journal', 'Journal']].map(([k, l]) => btn(l, () => replace({ v: 'people', mode: k }), mode === k ? 'on' : '', { role: 'tab', 'aria-selected': String(mode === k) }))));
  if (mode === 'people') {
    const ppl = people();
    main.append(btn([icon('plus'), ' Add a person'], () => go({ v: 'person', id: null }), 'btn primary wide'));
    if (!ppl.length) main.append(card('soft empty-card', h('h2', null, 'Remember the people you meet'), h('p', { class: 'muted' }, 'Their name, where you met, and one detail. Next time, you’re the one who remembers. That’s how you win hearts.')));
    main.append(h('div', { class: 'list' }, ...ppl.map(p => btn([h('span', { class: 'avatar' }, (p.name || '?')[0].toUpperCase()), h('span', { class: 'row-text' }, h('strong', null, p.name), h('small', null, [p.where, p.next ? 'Ask about: ' + p.next : ''].filter(Boolean).join(' · '))), icon('chevron', 'ic chev')], () => go({ v: 'person', id: p.id }), 'row'))));
  } else {
    const js = journal();
    main.append(btn([icon('plus'), ' Log a conversation'], () => go({ v: 'log' }), 'btn primary wide'));
    if (js.length) {
      const n = Math.min(10, js.length), avg = Math.round(js.slice(0, n).reduce((a, e) => a + e.mood, 0) / n);
      main.append(card('soft', h('p', null, h('strong', null, js.length + (js.length === 1 ? ' conversation logged.' : ' conversations logged.')), ' Average of the last ' + n + ': ' + MOODS[avg][0] + ' ' + MOODS[avg][1])));
    } else main.append(card('soft empty-card', h('h2', null, 'Your journal'), h('p', { class: 'muted' }, 'After a conversation, log how it went. You’ll see that it goes well more often than you remember.')));
    main.append(h('div', { class: 'list' }, ...js.map(e => card('entry', h('div', { class: 'card-head' }, h('strong', null, MOODS[e.mood][0] + ' ' + (e.who || 'Conversation')), h('small', { class: 'muted' }, e.date)),
      e.worked ? h('p', null, h('span', { class: 'eyebrow inline' }, 'WORKED '), e.worked) : null,
      e.wish ? h('p', null, h('span', { class: 'eyebrow inline' }, 'WISH I’D SAID '), e.wish) : null,
      btn('Delete', () => { if (confirm('Delete this entry?')) { store.set(JOURNAL_KEY, journal().filter(x => x.id !== e.id)); render(true); } }, 'tiny-link')))));
  }
  return mode === 'people' ? 'People' : 'Journal';
};
function field(label, name, value, multi, placeholder) {
  const input = multi ? h('textarea', { name, rows: '3', placeholder }) : h('input', { name, type: 'text', placeholder });
  input.value = value || '';
  return h('label', { class: 'field' }, h('span', null, label), input);
}
VIEWS.person = t => {
  const p = people().find(x => x.id === t.id) || { id: null, name: '', where: '', remember: '', next: '' };
  const form = h('form', { class: 'form' },
    field('Name', 'name', p.name, false, 'e.g. Mia'),
    field('Where did you meet?', 'where', p.where, false, 'e.g. badminton, Ana’s birthday'),
    field('Details to remember', 'remember', p.remember, true, 'e.g. moving to Greenhills, has a dog named Mochi'),
    field('Ask about next time', 'next', p.next, false, 'e.g. how did the move go?'),
    h('div', { class: 'row-actions' }, h('button', { type: 'submit', class: 'btn primary' }, 'Save'), p.id ? btn('Delete', () => { if (confirm('Delete ' + p.name + '?')) { store.set(PEOPLE_KEY, people().filter(x => x.id !== p.id)); back(); } }, 'btn ghost danger') : null));
  form.addEventListener('submit', e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(form).entries());
    if (!d.name.trim()) { toast('Add a name'); return; }
    const rec = { ...p, ...d, name: d.name.trim(), id: p.id || uid(), updated: today() };
    store.set(PEOPLE_KEY, [rec, ...people().filter(x => x.id !== rec.id)]); toast('Saved ' + rec.name); back();
  });
  main.append(h('h1', { class: 'page-title' }, p.id ? p.name : 'New person'), form);
  if (p.id) {
    const mine = journal().filter(e => e.who && e.who.toLowerCase() === p.name.toLowerCase());
    if (mine.length) main.append(section('Your conversations', ...mine.map(e => card('entry', h('strong', null, MOODS[e.mood][0] + ' ' + e.date), e.worked ? h('p', null, e.worked) : null))));
  }
  return p.id ? 'Person' : 'Add a person';
};
VIEWS.log = t => {
  let mood = t.mood ?? 2;
  const ppl = people();
  const moods = h('div', { class: 'moods', role: 'radiogroup', 'aria-label': 'How did it go?' });
  const drawMoods = () => moods.replaceChildren(...MOODS.map(([e, l], i) => btn([h('span', { class: 'emoji' }, e), h('small', null, l)], () => { mood = i; t.mood = i; drawMoods(); }, 'mood' + (i === mood ? ' on' : ''), { role: 'radio', 'aria-checked': String(i === mood) })));
  drawMoods();
  const form = h('form', { class: 'form' },
    h('label', { class: 'field' }, h('span', null, 'Who did you talk to?'), h('input', { name: 'who', type: 'text', list: 'people-names', placeholder: 'A name, or “someone new”' })),
    h('datalist', { id: 'people-names' }, ...ppl.map(p => h('option', { value: p.name }))),
    h('div', { class: 'field' }, h('span', null, 'How did it go?'), moods),
    field('What worked?', 'worked', '', true, 'e.g. I asked about her dog and she lit up'),
    field('What do you wish you’d said?', 'wish', '', true, 'Optional'),
    field('What will you ask next time?', 'next', '', false, 'Optional, saved to People'),
    h('button', { type: 'submit', class: 'btn primary wide' }, 'Save to journal'));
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
  main.append(h('h1', { class: 'page-title' }, 'Log a conversation'), form);
  return 'Journal';
};
VIEWS.logged = t => {
  const low = t.mood <= 1;
  main.append(card('hero done-card', h('span', { class: 'emoji huge', 'aria-hidden': 'true' }, low ? '🫂' : '🎉'),
    h('h1', null, low ? 'Thanks for trying.' : 'Nice one!'),
    h('p', null, low ? 'Research shows people consistently underestimate how much the other person liked them. They probably think better of you than it felt.' : 'Remember what worked. That’s what you’ll use again next time.'),
    h('div', { class: 'row-actions center' }, btn('See journal', () => { stack = [{ v: 'people', mode: 'journal' }]; render(); }, 'btn primary'), btn('Home', () => tab('home'), 'btn ghost'))));
  return 'Logged!';
};

// ---------- SAVED ----------
VIEWS.saved = t => {
  const search = h('label', { class: 'search' }, icon('search'), h('input', { type: 'search', placeholder: 'Search saved lines…', value: t.q || '', 'aria-label': 'Search saved lines' }));
  const list = h('div', { class: 'list' });
  search.querySelector('input').addEventListener('input', e => { t.q = e.target.value; draw(); });
  main.append(search, list);
  const sourceName = src => src.startsWith('topic:') ? src.slice(6) : src.startsWith('prep:') ? (sceneById(src.slice(5))?.name || 'Prep card') : src === 'sos' ? 'Stuck? lines' : (sceneById(src)?.name || 'Saved line');
  function draw() {
    const q = (t.q || '').toLowerCase();
    const items = saved.filter(x => !q || haystack(x.line, sourceName(x.scene)).includes(q));
    list.replaceChildren();
    if (!saved.length) { list.append(card('soft empty-card', h('h2', null, 'Nothing saved yet'), h('p', { class: 'muted' }, 'Tap ☆ next to any line to keep it here.'), btn('Explore', () => tab('explore'), 'btn primary'))); return; }
    items.forEach(x => {
      const sid = x.scene.startsWith('prep:') ? x.scene.slice(5) : x.scene;
      const s = sceneById(sid), tp = x.scene.startsWith('topic:') ? x.scene.slice(6) : null;
      slotScope = s ? s.id : tp || x.scene;
      list.append(card('saved-card', eyebrow(sourceName(x.scene).toUpperCase()), h('p', { class: 'saved-line' }, ...rich(tr(x.line))), h('div', { class: 'row-actions' },
        btn([icon('copy'), ' Copy'], () => copyText(fill(tr(x.line))), 'btn ghost small'),
        s ? btn('Open', () => go({ v: 'scene', id: s.id }), 'btn ghost small') : tp ? btn('Open', () => go({ v: 'topic', label: tp }), 'btn ghost small') : null,
        btn('Remove', () => { toggleSave(x.scene, x.line); draw(); }, 'btn ghost small'))));
    });
  }
  draw();
  return 'Saved · ' + saved.length;
};

// ---------- STUCK? sheet ----------
const SOS = [
  ['To start', [['Hi! Ako si [name]. Paano mo nakilala si [host]?', 'Hi! I’m [name]. How do you know [host]?'], ['First time mo rin dito?', 'Is this your first time here too?'], ['Ang ganda ng [bagay na nakikita], alam mo ba saan galing?', 'That [thing you can see] is nice. Do you know where it’s from?']]],
  ['To keep it going', [['Talaga? Paano mo nasimulan yan?', 'Really? How did you get started with that?'], ['Ano yung pinaka-gusto mo dun?', 'What do you like most about it?'], ['Kwento mo nga, curious ako.', 'Tell me more, I’m curious.'], ['Teka, ikaw yung nag-[detalye na nabanggit nila], di ba?', 'Wait, you’re the one who [detail they mentioned], right?']]],
  ['When it goes quiet', [['Uy, balik tayo dun sa sinabi mo kanina tungkol sa [detalye].', 'Hey, going back to what you said earlier about [detail]…'], ['May napanood o nabasa ka bang okay lately?', 'Watched or read anything good lately?'], ['Grabe, ang sarap nito. Natry mo na?', 'Wow, this is really good. Have you tried it?']]],
  ['If you slip up', [['Ay, mali pagkakasabi ko. Ang ibig kong sabihin…', 'Oops, that came out wrong. What I meant was…'], ['Sorry, parang off yun. Hindi ko intensyon.', 'Sorry, that sounded off. I didn’t mean it that way.']]],
  ['To leave gracefully', [['Sige, kukuha lang ako ng tubig. Nice talking to you!', 'I’m going to grab some water. Nice talking to you!'], ['Uy, di na kita aabalahin. Kwento ulit next time ha!', 'I won’t keep you. Let’s catch up again next time!'], ['Sige, ingat ka! Message kita about dun sa [usapan].', 'Take care! I’ll message you about [what you talked about].']]]
];
// Saved SOS lines are stored in Taglish; give them English too
for (const [, lines] of SOS) for (const [tl, en] of lines) if (!EN[tl]) EN[tl] = en;
let sheet = null;
function openSheet(title, body) {
  closeSheet();
  sheet = h('div', { class: 'sheet-wrap', onclick: e => { if (e.target === sheet) closeSheet(); } },
    h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
      h('div', { class: 'sheet-head' }, h('strong', null, title), btn(icon('close'), closeSheet, 'icon-btn', { 'aria-label': 'Close' })), body));
  document.body.append(sheet); document.body.classList.add('locked');
}
function openSOS() {
  const body = h('div', { class: 'sheet-body' }, ...SOS.map(([title, lines]) => h('div', { class: 'sos-group' }, h('h3', null, title),
    ...lines.map(pair => h('div', { class: 'line' }, h('p', null, ...rich(L(pair))), h('div', { class: 'line-actions' }, starBtn('sos', pair[0]), copyBtn(L(pair))))))),
    h('p', { class: 'muted small' }, 'Breathe. Smile. You only need one line.'));
  openSheet('Stuck? That’s okay.', body);
  sheet.querySelector('.sheet-head .icon-btn').focus();
}
function closeSheet() { if (!sheet) return false; sheet.remove(); sheet = null; document.body.classList.remove('locked'); return true; }
document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet) closeSheet(); });

// ---------- RESEARCH ----------
VIEWS.research = () => {
  main.append(h('h1', { class: 'page-title' }, 'Listen, then add a little.'),
    h('p', { class: 'muted' }, 'The tips here are based on research about conversation, and on how Filipinos naturally write Taglish online. The examples are original, not quotes.'));
  const list = h('div', { class: 'list' });
  [
    ['Ask a real follow-up.', 'In get-acquainted conversations, asking questions tied to the other person’s answer was linked to greater liking.', 'Huang et al. (2017)', 'https://dash.harvard.edu/entities/publication/73120379-2eb6-6bd4-e053-0100007fdf3b'],
    ['Take turns sharing.', 'Taking turns sharing was linked with more liking and closeness than one person sharing at length before switching.', 'Sprecher et al. (2013)', 'https://doi.org/10.1016/j.jesp.2013.03.017'],
    ['They like you more than you think.', 'Across several studies, people underestimated how much their conversation partners liked them. It’s called the liking gap.', 'Boothby et al. (2018)', 'https://doi.org/10.1177/0956797618783714'],
    ['Small connections count.', 'More interactions with acquaintances were linked to greater well-being and a sense of belonging.', 'Sandstrom & Dunn (2014)', 'https://pubmed.ncbi.nlm.nih.gov/24769739/'],
    ['Have a topic and an exit ready.', 'Debra Fine’s guide covers getting started, listening, and leaving a conversation gracefully.', 'The Fine Art of Small Talk', 'https://www.hachettebookgroup.com/titles/debra-fine/the-fine-art-of-small-talk/9780306831225/'],
    ['A little levity, when it fits.', 'Brooks organizes conversation habits around topics, asking, levity and kindness.', 'Talk, Alison Wood Brooks', 'https://www.penguinrandomhouse.com/books/708473/talk-by-alison-wood-brooks/']
  ].forEach(([title, note, ref, url]) => list.append(card('research', h('strong', null, title), h('p', { class: 'muted' }, note), h('a', { href: url }, ref))));
  main.append(list, h('p', { class: 'muted small' }, 'Works offline. No login, no uploads, no AI.'));
  return 'Research';
};

render();
