# First Hello 7.1.2

This stable Android release uses version code 712 and package ID `app.firsthello.plus`. The [GitHub APK](https://raw.githubusercontent.com/siocowiz/first-hello/e9cf660293cb1de69381aa555cf11a357b141dca/First-Hello-v7.1.2.apk) retains the direct-download signing certificate used through 7.1.1. WizVault signs its copies separately. If you installed from WizVault, update there to keep your data.

It targets Android 15 and supports Android 8 or later with an up-to-date Android System WebView.

## The whole flow

Open the app. A short conversation shows how someone responds to one small detail in another person’s words. Bold text points out that detail. The green note explains how it helped. There’s no score, microphone, account, model, analytics, internet permission or reminder. No response is required.

“Another example” moves to the next conversation. Tap the title to choose a situation or return to all situations. Scroll below Another example to browse Scenarios. The list shows New, Reading and Visited separately for each length. Earlier versions only saved the last example, so the remaining history starts with this update. The dialogue is available in Taglish or English. Explanations and settings are in English.

## Reading lengths

Short is the default. There are 36 five-line exchanges across nine situations. For each situation, one of its four openings has two extended versions. Long takes about two minutes and has its own closing exchange. Deep follows the shared opening, develops it over three scenes and takes around five minutes. Durations are estimates for two people talking at a relaxed pace with pauses. Each of the nine longer stories is offered in Taglish and English, with English notes and chapter headings.

Changing length within a situation selects that situation's extended story. Return to Short to see your earlier short selection. Another example rotates situations in Long and Deep. The last conversation, length and extended reading position are saved locally across days. The reading record is included in local backups.

## Where the techniques come from

The dialogues, setting, character details and notes are original examples. These books informed them through the authors’ public descriptions, frameworks and companion materials. All content inside the app is local. No connection is required.

- Debra Fine, [The Fine Art of Small Talk](https://debrafine.com/fine-art-small-talk/). Use an icebreaker in the shared setting, introduce yourself and end with a personal goodbye. See the meeting and school pickup stories.
- Alison Wood Brooks, [Talk](https://www.talkstudios.com/book). The [TALK framework](https://www.talkstudios.com/talk-approach) covers topics, asking, levity and kindness. The coffee queue, board game and badminton stories show playful follow-ups and attention to the other speaker.
- Charles Duhigg, [Supercommunicators](https://charlesduhigg.com/supercommunicators/). See also the [author’s guides](https://charlesduhigg.com/tools/) and [book excerpt](https://charlesduhigg.com/wp-content/uploads/2025/01/Guide-to-using-these-ideas.pdf). Identify when a practical conversation turns emotional or concerns identity. Check your interpretation, share something of your own and let the other person correct you. See the store owner and family stories.

## Updating a direct download

If you have important notes, export a backup from the existing app first. Keep backup files private. They are readable JSON. Install the APK as an update without uninstalling the prior version. If Android reports an incompatible signature, stop and retain the existing installation.

The old training, planning, logging and scoring tools have been removed. Old data stays on the device. Settings shows Saved notes when there are earlier people, journal entries, lines or personal wording. The archive is searchable and read-only. The backup includes the original data even if a specific field no longer has a screen. Restore replaces local data after confirmation. Backups do not contain your device lock. The OS normally blocks in-place downgrades.

## Performance changes in 7.1.1

This release keeps the content and interface from 7.1.0. Short conversations use the available screen height. Longer ones use regular document flow to keep layout work down. Long and Deep reuse their shared opening. The reader stays mounted behind Settings. The archive searches all notes but draws only 24 results initially and adds more near the bottom. Opening a file and writing or reading its data now runs on a single Android worker thread. The device lock toggle updates in place. Old backups are still supported.

The source is grouped by responsibility. The reader, navigation and position tracking live in assets/app.js, secondary views live in assets/panels.js and storage and backup compatibility live in assets/storage.js. The build combines the three scripts and embeds the two WOFF2 fonts in the stylesheet. There are no runtime package dependencies beyond Android and its WebView.

## Source and verification

The source archive excludes private signing credentials. Build on Linux with JDK 21, Python 3, zip, Android SDK platform 35, Android build tools 35, and Eclipse ECJ. Run build.sh with SDK set to a folder containing ecj.jar, BT set to the build-tools directory, JAR set to the platform android.jar, KEY set to your own keystore path and KEYPASS supplied through the environment. The script requires an existing keystore and fails if the key is missing. A different key cannot update an existing test installation.

From this directory, with Python Playwright and /usr/bin/chromium, run python tests/check.py with a trusted path to the v6 APK as its optional first argument, the v7.0 APK as the second and the v7.1.0 APK as the third. Run python tests/sample.py to typeset a six-page PDF of the first deep conversation from a trusted local build. This also requires Node.js. The suite loads packaged web assets on a temporary localhost server. It tests dialogues in both languages, layout, app state and the backup workflow with a simulated Android bridge. The v6 fixture tests the old app’s local records on the same origin. It does not perform a physical Android install. Device-specific insets, system credential prompts, file picker and widget behavior need a device check.

The approved bird illustrations, logo and creator credit are included alongside local DM Sans and Fraunces fonts and their OFL licenses.


The checked-in web fonts are ready to build. Use `python3 tools/fonts.py` only to regenerate them from the included masters with FontTools 4.61.1 and Brotli 1.1.0. DM Sans retains the full original character map. Fraunces is a heading font with a Latin and punctuation subset. Revisit that subset before translating headings into another script.

Run `python3 tests/perf.py old.apk First-Hello.apk` to compare trusted builds. See PERFORMANCE.md for scope and results.
