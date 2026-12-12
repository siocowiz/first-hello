# First Hello

An offline Android helper for small talk and making friends, in Taglish. No login, no network, no AI.

## What's in v2.0

- **Home:** "Before I go" prep card (3 openers, 2 topics, 1 exit, reminders about the people you'll see), line of the day with a streak, quick conversation log.
- **Explore:** 203 scenarios in 21 categories (8 "win hearts" categories first) and 47 topic cards. Conversations play line by line like a chat.
- **Practice:** four drills: write your reply, pick the best follow-up, "Okay lang ba 'to?" (is this line okay or risky), and reading exit cues.
- **People:** notes on people you meet (where you met, details, what to ask next time) and a conversation journal.
- **Saved:** every starred line, searchable.
- **Stuck? button** on every screen: lines to start, keep going, fill a silence, recover and leave.
- Mango & Ink palette with light and dark themes, and a Hi bubble launcher icon.

## Layout

- `app/`: the unpacked APK. The UI is plain HTML, CSS and JS in `app/assets/`, loaded by a small WebView shell (`classes.dex`, `AndroidManifest.xml`, `res/`).
  - `scenes.js`, `dialogues.js`, `missteps.js`, `fieldnotes.js`: the original v1.7 scenario data.
  - `conversations.js` (v1.8): longer conversations. These replace the dialogues for all 83 scenarios.
  - `topics.js` (v1.8): 47 topic cards in 5 groups.
  - `hearts.js` (v1.9): 120 "win hearts" scenarios in 8 categories.
  - `app.js`, `style.css` (v2.0): the interface. Data stays in the files above.
- `content-source/`: the v1.7 and v1.8 conversations as readable text, plus the topic JSON.
- `tools/`: scripts to assemble content and build or sign an APK.
- `design/`: icon and colour-scheme concepts; `icon-hi-bubble.svg` is the launcher icon.
- `tools/axml.py`, `tools/make_icon.py`, `tools/set_version.py`: edit the compiled manifest and icon (version, launcher icon).
- `tools/assemble_hearts.py`: validates `content-source/hearts/*.json` and writes `app/assets/hearts.js`.

## Build a signed APK

Requires Python 3 with `cryptography`, plus the JDK's `jarsigner`.

```
python3 tools/build_apk.py app First-Hello.apk YOUR_KEYSTORE.p12 STOREPASS ALIAS
```

Sign with the same key as earlier releases so the update installs over them without losing saved lines.
