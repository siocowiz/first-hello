'use strict';
let stopObservingNotes = null;

function leavePanel() {
  if (stopObservingNotes) {
    stopObservingNotes();
    stopObservingNotes = null;
  }
  $('#content').textContent = '';
}

function openPanel(name, title) {
  leavePanel();
  if (view === 'home' && extended()) {
    readingY = window.scrollY;
    remember();
  }
  view = name;
  document.documentElement.classList.add('panel-open');
  $('#options').hidden = false;
  $('#title').textContent = title;
  $('#title').focus({ preventScroll: true });
  $('#options').scrollTop = 0;
}
function row(text, action, selected) {
  const btn = make('button', text, 'row');
  btn.onclick = action;
  if (typeof selected === 'boolean') {
    btn.setAttribute('aria-pressed', String(selected));
    if (selected) {
      const tick = make('span', '✓');
      tick.setAttribute('aria-hidden', 'true');
      btn.append(tick);
    }
  }
  $('#content').append(btn);
  return btn;
}
function situations() {
  openPanel('situations', 'Change situation');
  if (!extended())
    row(
      'Mix all situations',
      () => {
        filter = null;
        next();
      },
      !filter
    );
  for (const [key, label] of Object.entries(topics)) {
    row(
      label,
      () => {
        if (extended()) {
          if (story.topic === key) {
            showHome(null, readingY);
            return;
          }
          returnToShort = null;
          filter = null;
          story = byTopic(key).base;
          showHome();
          return;
        }
        filter = key;
        if (story.topic === key) showHome('#topic');
        else next();
      },
      (extended() ? story.topic : filter) === key
    );
  }
}
function setting(text, control) {
  const label = make('label', text, 'row');
  label.append(control);
  $('#content').append(label);
}
function choose(text, value, choices, change) {
  const input = make('select');
  for (const [key, label] of Object.entries(choices)) {
    const option = make('option', label);
    option.value = key;
    input.append(option);
  }
  input.value = value;
  input.onchange = () => change(input.value);
  setting(text, input);
}
function toggle(text, value, change) {
  const input = make('input');
  input.type = 'checkbox';
  input.checked = value;
  input.onchange = () => change(input.checked);
  setting(text, input);
  return input;
}
function settings() {
  openPanel('settings', 'Settings');
  choose('Conversation', language, { tl: 'Taglish', en: 'English' }, (value) => {
    language = value;
    save(languageKey, value);
  });
  choose('Appearance', theme, { system: 'Device', light: 'Light', dark: 'Dark' }, (value) => {
    theme = value;
    save(themeKey, value);
    appearance();
  });
  toggle('Larger text', large, (value) => {
    large = value;
    remember();
    appearance();
  });
  if (native) {
    const locked = native.isLocked();
    const control = toggle('Use phone lock', locked, (value) => {
      control.disabled = true;
      native.lock(value);
    });
    control.id = 'phone-lock';
  }
  if (hasSavedNotes()) row('Saved notes', notes);
  if (native) row('Backup & restore', backups);
  $('#content').append(make('p', 'First Hello 7.1.2 · Works offline'));
}
function backups() {
  openPanel('backups', 'Backup & restore');
  $('#content').append(
    make(
      'p',
      'A backup includes your private notes and preferences. Keep the file somewhere safe. It’s readable without a password.'
    )
  );
  row('Save a backup', () => native.backup(backupData()));
  row('Restore a backup', () => native.backup(''));
}
window.onLockChanged = (value) => {
  const control = $('#phone-lock');
  if (control) {
    control.disabled = false;
    control.checked = value;
  }
};

// Just check for old records here. Building the actual archive belongs to Notes.
function hasSavedNotes() {
  for (const key of [peopleKey, journalKey, savedKey]) {
    const data = get(key);
    if (data && data !== '[]' && data !== 'null') return true;
  }
  const profile = read(plusKey);
  return Boolean(
    profile && (profile.bank?.length || profile.intro || Object.keys(profile.words || {}).length)
  );
}

function notes() {
  openPanel('notes', 'Saved notes');
  const input = make('input'),
    results = make('div');
  input.type = 'search';
  input.id = 'search';
  input.placeholder = 'Search notes';
  input.setAttribute('aria-label', 'Search notes');
  const more = make('button', 'More notes', 'row');
  $('#content').append(
    make('p', 'Read-only notes from your previous version.'),
    input,
    results,
    more
  );

  // Scan the full archive, but only construct nodes for results near the viewport.
  const all = archive().map(([title, body]) => ({
    title,
    body,
    search: (title + ' ' + body).toLowerCase(),
  }));
  const pageSize = 24;
  let query = '',
    cursor = 0;
  function appendPage() {
    const batch = document.createDocumentFragment();
    let count = 0;
    while (cursor < all.length && count < pageSize) {
      const entry = all[cursor++];
      if (!entry.search.includes(query)) continue;
      const el = make('article');
      el.append(make('strong', entry.title), make('p', entry.body));
      batch.append(el);
      count++;
    }
    results.append(batch);
    more.hidden = cursor === all.length;
    if (!results.childElementCount) results.append(make('p', 'No matching notes.'));
  }
  more.onclick = appendPage;
  input.oninput = () => {
    query = input.value.trim().toLowerCase();
    cursor = 0;
    results.textContent = '';
    appendPage();
  };
  appendPage();
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (more.isConnected && !more.hidden && entries.some((entry) => entry.isIntersecting))
          appendPage();
      },
      { root: $('#options'), rootMargin: '300px' }
    );
    observer.observe(more);
    stopObservingNotes = () => observer.disconnect();
  }
}
