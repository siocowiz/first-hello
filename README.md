# First Hello

An offline Android helper for small talk, in Taglish. It has scenarios with openers, longer sample conversations, a "what not to say" with a way to recover, practice, topic cards and saved lines. No login, no network, no AI.

## Layout

- `app/`: the unpacked APK. The UI is plain HTML, CSS and JS in `app/assets/`, loaded by a small WebView shell (`classes.dex`, `AndroidManifest.xml`, `res/`).
  - `scenes.js`, `dialogues.js`, `missteps.js`, `fieldnotes.js`: the original v1.7 scenario data.
  - `conversations.js` (v1.8): longer conversations. These replace the dialogues for all 83 scenarios.
  - `topics.js` (v1.8): 47 topic cards in 5 groups.
- `content-source/`: the v1.7 and v1.8 conversations as readable text, plus the topic JSON.
- `tools/`: scripts to assemble content and build or sign an APK.
- `design/`: icon and colour-scheme concepts.

## Build a signed APK

Requires Python 3 with `cryptography`, plus the JDK's `jarsigner`.

```
python3 tools/build_apk.py app First-Hello.apk YOUR_KEYSTORE.p12 STOREPASS ALIAS
```

Sign with the same key as earlier releases so the update installs over them without losing saved lines.
