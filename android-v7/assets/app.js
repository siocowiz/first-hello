'use strict';
const $ = (selector) => document.querySelector(selector);
const native = window.FirstHelloNative;
const make = (tag, text = '', css = '') => {
  const el = document.createElement(tag);
  el.className = css;
  el.textContent = text;
  return el;
};
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const dateKey = () => new Date().toDateString();
let view = 'home',
  story,
  filter,
  lastDate,
  language,
  theme,
  large;
let lengthMode = 'short',
  returnToShort = null,
  readingY = 0;
const extended = () => lengthMode !== 'short';
const editionByTopic = new Map(editions.map((item) => [item.base.topic, item]));
const byTopic = (topic) => editionByTopic.get(topic);
// The only view cached is the conversation currently on screen.
let renderedStory,
  renderedMode,
  renderedLanguage,
  lastSavedPlace = null;
let usingDarkTheme;
const extendedStories = editions.map((item) => item.base);
const shortByTopic = new Map(
  Object.keys(topics).map((key) => [key, conversations.filter((s) => s.topic === key)])
);
function appearance() {
  const device =
    theme === 'system' && (native && native.deviceDark ? native.deviceDark() : systemDark.matches);
  const dark = theme === 'dark' || (theme === 'system' && device);
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.classList.toggle('large', large);
  if (dark === usingDarkTheme) return;
  usingDarkTheme = dark;
  $('.logo').src = dark ? 'brand/lockup-reverse.svg' : 'brand/lockup.svg';
  $('.birds').src = dark ? 'brand/09-night-call.svg' : 'brand/01-call-and-response.svg';
  if (native) native.barTheme(dark);
}
window.onDeviceTheme = appearance;
if (systemDark.addEventListener) systemDark.addEventListener('change', appearance);
else systemDark.addListener(appearance);
const visitKey = (item, mode) => mode + ':' + item.id;
const validVisits = new Set([
  ...conversations.map((s) => visitKey(s, 'short')),
  ...extendedStories.flatMap((s) => [visitKey(s, 'long'), visitKey(s, 'deep')]),
]);
let visited = new Set();

function renderScenarios() {
  visited.add(visitKey(story, lengthMode));
  const fragment = document.createDocumentFragment();
  const stories = extended() ? extendedStories : conversations;
  const seen = (s) => visited.has(visitKey(s, lengthMode));
  const count = (items) => items.filter(seen).length + ' of ' + items.length;
  fragment.append(make('h2', 'Scenarios'), make('p', count(stories) + ' visited · ' + lengthMode));
  for (const [key, title] of Object.entries(topics)) {
    const choices = extended() ? [byTopic(key).base] : shortByTopic.get(key);
    const group = make(extended() ? 'div' : 'details');
    if (!extended()) {
      const summary = make('summary', title);
      summary.append(make('small', count(choices)));
      group.open = story.topic === key;
      group.append(summary);
    }
    for (const item of choices) {
      const button = make('button');
      button.type = 'button';
      const name = make('span', extended() ? title : item.lines[0][language === 'en' ? 1 : 0].split('*').join(''));
      if (!extended()) name.lang = language === 'en' ? 'en' : 'fil';
      const current = item.id === story.id;
      if (current) button.setAttribute('aria-current', 'true');
      button.append(name, make('small', current ? 'Reading' : seen(item) ? 'Visited' : 'New'));
      button.onclick = () => {
        filter = extended() ? null : key;
        story = item;
        returnToShort = null;
        showHome('#topic');
      };
      group.append(button);
    }
    fragment.append(group);
  }
  const nav = $('#scenarios');
  nav.textContent = '';
  nav.append(fragment);
}

function remember() {
  lastDate = dateKey();
  const place = JSON.stringify({
    date: lastDate,
    id: story.id,
    visited: [...visited],
    filter,
    large,
    lengthMode,
    returnToShort,
    readingY: Math.round(readingY),
  });
  if (place !== lastSavedPlace && save(placeKey, place)) lastSavedPlace = place;
}
function appendTurn(dl, pair, i) {
  const en = language === 'en';
  const role = make('dt', i % 2 ? 'Them' : 'You', i % 2 ? 'them' : 'you');
  const text = pair[en ? 1 : 0],
    speech = make('dd');
  const [index, tlHint, enHint] = details[story.id];
  const hint = en ? enHint : tlHint;
  const start = i === index ? text.toLowerCase().indexOf(hint.toLowerCase()) : -1;
  if (start >= 0) {
    const end = start + hint.length;
    speech.append(text.slice(0, start), make('mark', text.slice(start, end)), text.slice(end));
  } else if (text.includes('*')) {
    text.split('*').forEach((word, n) => speech.append(n % 2 ? make('mark', word) : word));
  } else {
    speech.textContent = text;
  }
  speech.lang = en ? 'en' : 'fil';
  dl.append(role, speech);
}

// Build the opening and the optional pause off-screen, then insert them together.
// All other turns in the same block share the same speaker counter.
function dialogue(pairs, startIndex) {
  const block = document.createDocumentFragment();
  let dl = make('dl');
  block.append(dl);
  let index = startIndex;
  for (const pair of pairs) {
    if (pair.pause) {
      dl = make('dl');
      block.append(make('p', pair.pause, 'pause'), dl);
    } else {
      appendTurn(dl, pair, index++);
    }
  }
  return { block, index };
}

let afterOpening = 0;
function renderOpening(item) {
  const first = item?.sections[0];
  const title = $('#opening');
  title.hidden = !first;
  title.textContent = first?.title || '';
  const pairs = first ? story.lines.concat(first.lines) : story.lines;
  const { block, index } = dialogue(pairs, 0);
  afterOpening = index;
  const lines = block.firstChild;
  lines.id = 'lines';
  lines.setAttribute('aria-label', 'Small talk example');
  const opening = $('#dialogue');
  opening.textContent = '';
  opening.append(block);
}

function renderEnding(item) {
  const rest = $('#rest'),
    ref = $('#reference');
  rest.textContent = ref.textContent = '';
  ref.hidden = rest.hidden = !item;
  if (!item) {
    $('#skill').textContent = skills[story.id];
    $('#tip').textContent = language === 'en' ? story.tip.replace('“Ulit”', '“Again”') : story.tip;
    return;
  }
  const deep = lengthMode === 'deep';
  const sections = deep ? item.sections.slice(1) : [{ lines: item.ending }];
  const fragment = document.createDocumentFragment();
  let offset = afterOpening;
  for (const section of sections) {
    if (section.title) fragment.append(make('h2', section.title, 'chapter'));
    const { block, index } = dialogue(section.lines, offset);
    fragment.append(block);
    offset = index;
  }
  rest.append(fragment);
  const variant = deep ? 1 : 0;
  const [heading, tip] = item.lessons[variant];
  $('#skill').textContent = heading;
  $('#tip').textContent = tip;
  const [book, note] = item.sources[variant];
  const [title, author] = bookTitles[book];
  const credit = make('p', '', 'source');
  credit.append('Inspired by ', make('cite', title), ' by ' + author);
  ref.append(credit, make('p', note));
}

function render() {
  const sameStory = renderedStory === story && renderedLanguage === language;
  if (!sameStory || lengthMode !== renderedMode) {
    const topic = topics[story.topic];
    const item = extended() ? byTopic(story.topic) : null;
    $('#home').classList.toggle('reading', extended());
    $('#situation').textContent = topic;
    $('#topic').setAttribute('aria-label', topic + '. Change situation');
    $('#lengths input[value="' + lengthMode + '"]').checked = true;
    // Long and Deep share the same first chapter. Only replace the ending.
    if (!sameStory || !item || renderedMode === 'short') renderOpening(item);
    renderEnding(item);
    renderScenarios();
    $('#announcement').textContent =
      topic + '. ' + lengthMode + ' conversation. ' + story.lines[0][language === 'en' ? 1 : 0];
    renderedStory = story;
    renderedLanguage = language;
    renderedMode = lengthMode;
  }
  remember();
}

function showHome(focus, y = 0) {
  clearTimeout(saveTimer);
  const scrollNeeded = y > 0 || window.scrollY !== 0;
  if (view !== 'home') {
    leavePanel();
    view = 'home';
    $('#options').hidden = true;
    document.documentElement.classList.remove('panel-open');
  }
  readingY = y;
  render();
  if (focus) $(focus).focus({ preventScroll: true });
  if (scrollNeeded) window.scrollTo(0, y);
}
function changeLength(mode) {
  if (mode === lengthMode) return;
  const y = window.scrollY;
  let resume = 0;
  if (mode === 'short') {
    story = conversations.find((s) => s.id === returnToShort && s.topic === story.topic) || story;
    returnToShort = null;
  } else if (!extended()) {
    returnToShort = story.id;
    story = byTopic(story.topic).base;
  } else {
    // A shorter ending should never leave the reader below the branch point.
    const cut = $('#rest').firstElementChild;
    if (cut && y) {
      const contextHeight = $('#lengths').offsetHeight + 100;
      resume = Math.min(y, Math.max(0, cut.getBoundingClientRect().top + y - contextHeight));
    }
  }
  lengthMode = mode;
  showHome(null, resume);
}
function next() {
  const set = extended() ? extendedStories : shortByTopic.get(filter) || conversations;
  story = set[(set.indexOf(story) + 1) % set.length];
  if (extended()) {
    returnToShort = null;
    filter = null;
  }
  showHome();
}
function start() {
  const place = read(placeKey) || {};
  language = get(languageKey) === 'en' ? 'en' : 'tl';
  const choice = get(themeKey);
  theme = ['light', 'dark'].includes(choice) ? choice : 'system';
  large = typeof place.large === 'boolean' ? place.large : !!(read(plusKey) || {}).largeLine;
  appearance();
  story = conversations.find((s) => s.id === place.id);
  filter = story && place.filter === story.topic ? place.filter : null;
  lengthMode = 'short';
  returnToShort = null;
  visited = new Set(Array.isArray(place.visited) ? place.visited.filter((k) => validVisits.has(k)) : []);
  renderedStory = null;
  if (story && ['long', 'deep'].includes(place.lengthMode)) {
    lengthMode = place.lengthMode;
    story = byTopic(story.topic).base;
    returnToShort = typeof place.returnToShort === 'string' ? place.returnToShort : null;
  }
  if (!story) story = conversations[0];
  const y = extended() && Number.isFinite(place.readingY) ? Math.max(0, place.readingY) : 0;
  showHome(null, y);
  if (y && document.fonts)
    document.fonts.ready.then(() => {
      if (view === 'home' && story.id === place.id && extended()) window.scrollTo(0, y);
    });
}
window.goHome = () => {
  if (view === 'home') return false;
  if (view === 'notes' || view === 'backups') settings();
  else showHome(readingY ? null : view === 'settings' ? '#gear' : '#topic', readingY);
  return true;
};
window.quickOpen = () => {
  if (view !== 'home') showHome(null, readingY);
};
window.onReturn = () => {
  if (view === 'home' && dateKey() !== lastDate) remember();
};
$('#back').onclick = window.goHome;
$('#another').onclick = next;
$('#lengths').onchange = (e) => changeLength(e.target.value);
let saveTimer;
function savePosition() {
  if (view === 'home' && extended()) {
    readingY = window.scrollY;
    remember();
  }
}
// Modern WebViews can persist once per gesture without a per-frame listener.
if ('onscrollend' in document) document.addEventListener('scrollend', savePosition);
else
  window.addEventListener(
    'scroll',
    () => {
      if (view !== 'home' || !extended()) return;
      clearTimeout(saveTimer);
      saveTimer = setTimeout(savePosition, 160);
    },
    { passive: true }
  );
document.addEventListener('visibilitychange', () => {
  if (document.hidden) savePosition();
});
$('#gear').onclick = settings;
$('#topic').onclick = situations;
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') window.goHome();
});

start();
