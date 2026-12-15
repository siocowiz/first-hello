'use strict';
const peopleKey = 'firsthello.people.v1',
  journalKey = 'firsthello.journal.v1';
const savedKey = 'firsthello.savedLines.v1',
  plusKey = 'firsthello.plus';
const themeKey = 'firsthello.theme',
  languageKey = 'firsthello.lang';
const placeKey = 'firsthello.reading.v1';
const backupKeys = [
  savedKey,
  peopleKey,
  journalKey,
  'firsthello.activity',
  'firsthello.streak.v1',
  plusKey,
  'firsthello.prep.v1',
  themeKey,
  languageKey,
  placeKey,
];
const get = (k) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const read = (k) => {
  try {
    return JSON.parse(get(k));
  } catch {
    return null;
  }
};
function save(k, v) {
  try {
    localStorage.setItem(k, v);
    return true;
  } catch {
    return false;
  }
}
// Earlier editions stored notes and preferences under these same keys.
// Do not rewrite those records during normal reading.
const isObject = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const strings = (items) => items.filter((x) => typeof x === 'string' && x.trim());
function archive() {
  const notes = [];
  const add = (name, ...lines) => {
    const body = strings(lines).join('\n');
    if (body || name) notes.push([typeof name === 'string' ? name : 'Note', body]);
  };
  const records = (v) => (Array.isArray(v) ? v.filter(isObject) : []);
  const people = records(read(peopleKey));
  const names = new Map(people.map((p) => [p.id, p.name]));
  for (const p of people) add(p.name, p.where, p.interests, p.remember, p.goal, p.next, p.plan);
  for (const j of records(read(journalKey))) {
    add(
      strings([names.get(j.person) || j.who, j.date]).join(' · '),
      j.worked,
      j.wish,
      j.difficulty
    );
  }
  for (const l of records(read(savedKey))) add(l.folder || 'Saved line', l.custom || l.line);
  const p = read(plusKey) || {};
  for (const text of strings(Object.values(p.words || {}))) add('My wording', text);
  for (const b of records(p.bank)) add(b.name, b.setup, b.turn, b.detail, b.ask);
  if (p.intro) add('My introduction', p.intro.name, p.intro.tl, p.intro.en);
  return notes;
}
function snapshot() {
  const data = {};
  for (const k of backupKeys) data[k] = localStorage.getItem(k);
  return data;
}
function backupData() {
  return JSON.stringify({ format: 'FirstHelloPlus1', data: snapshot() });
}
function validate(raw) {
  const { format, data } = JSON.parse(raw);
  if (format !== 'FirstHelloPlus1' || !isObject(data)) throw Error();
  if (!Object.prototype.hasOwnProperty.call(data, placeKey)) data[placeKey] = null;
  for (const key of backupKeys) {
    const value = data[key];
    if (value === null) continue;
    if (typeof value !== 'string') throw Error();
    if (key === languageKey) {
      if (!['tl', 'en'].includes(value)) throw Error();
      continue;
    }
    if (key === themeKey) {
      if (!['light', 'dark', 'system'].includes(value)) throw Error();
      continue;
    }
    const v = JSON.parse(value);
    if ([peopleKey, journalKey, savedKey, 'firsthello.activity'].includes(key)) {
      if (!Array.isArray(v) || !v.every(isObject)) throw Error();
      const fields =
        key === peopleKey
          ? ['id', 'name']
          : key === journalKey
            ? ['id', 'date']
            : key === savedKey
              ? ['scene', 'line']
              : ['date', 'kind'];
      if (v.some((item) => fields.some((f) => typeof item[f] !== 'string'))) throw Error();
    } else if (key === plusKey && v !== null) {
      if (
        !isObject(v) ||
        (v.bank && (!Array.isArray(v.bank) || !v.bank.every(isObject))) ||
        (v.words && !isObject(v.words))
      )
        throw Error();
    } else if (
      key === placeKey &&
      (!isObject(v) || typeof v.id !== 'string' || typeof v.date !== 'string')
    )
      throw Error();
  }
  return data;
}
function applyBackup(data) {
  for (const k of backupKeys) localStorage.removeItem(k);
  for (const k of backupKeys) if (data[k] !== null) localStorage.setItem(k, data[k]);
}
window.restorePlus = (raw) => {
  let before, data;
  try {
    data = validate(raw);
    before = snapshot();
  } catch {
    alert('Couldn’t read this First Hello backup. Nothing changed.');
    return;
  }
  if (!confirm('Replace the notes and settings on this phone with the ones in this backup?'))
    return;
  try {
    applyBackup(data);
    lastSavedPlace = null;
  } catch {
    try {
      applyBackup(before);
      alert('Restore failed. Your previous data is still here.');
    } catch {
      alert('Storage is unavailable. Keep the backup and try restoring again.');
    }
    return;
  }
  start();
  settings();
  alert('Backup restored.');
};
