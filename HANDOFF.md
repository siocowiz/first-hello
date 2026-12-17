# First Hello development handoff

Start with the latest GitHub default branch, the working branch, open changes and this log. Confirm versions and pending releases separately. A historical entry cannot tell you what is installed on a phone.

Append one dated entry per change in the same commit or PR as the work. Include the starting revision, changes and features, decisions to preserve, actual checks and gaps, delivery status, and unfinished work. Keep earlier entries, including parallel work. Do not put personal data, credentials or private release details here.

## History

### 2026-12-16 · starting point `a60be06988bc`

- **Changes** — Added cross-window checks and this development log. No Android product changes.
- **Decisions** — Keep the English and Taglish conversations, highlighted details and explanations available offline. Verify both short and longer exchanges. Distinguish the direct download edition from other release channels.
- **Checks** — Reviewed the repository state and release instructions. No device tests were performed for this documentation change.
- **Status** — Use the public README and the build configuration for this edition. Keep private release information out of this repository.
- **Next** — Compare the latest commits and open work with this snapshot before the next edit. Record tests and outstanding tasks with the change.

### 2026-12-17 · WizVault coordination from `b8247a748a99`

- **Changes** — Corrected the publisher checkout and signing instructions for concurrent Codex sessions.
- **Decisions** — Preserve `app.firsthello.plus.vault` and the central certificate. Build 713 is reserved for the coordinated transition until superseded in the signed library.
- **Checks** — Reviewed the signed catalog, remote branch, queue and guide changes. No application code or device changes in this commit.
- **Status** — Documentation only. This entry does not indicate a release.
- **Next** — Check the live version and any pending request with the session helper before building.


### 2026-12-17 13:03 UTC · based on `b04a0c4a7425`

- **Changes** — Use the First Hello launcher name and direct updates to WizVault.
- **Decisions** — Keep the current Android application ID, certificate and local data. Publish only through WizVault main. Check the live signed library before any further version change.
- **Tests** — Verified signed release metadata, unsigned Android package, launcher name, version and current trust pins.
- **Status** — Unsigned release candidate in the coordinated Baseline cleanup. No physical device check. Publication requires matching owner signatures.
- **Next** — Verify the signed library and test an in-place update on Android.


### 2026-12-17 14:52 UTC · based on `cc60958d82de`

- **Changes** — Scroll below Another example for New, Reading and Visited scenarios. Resume your last conversation across days. Listening clues use bold text without an underline.
- **Decisions** — Keep installed data and the current package and signing identity. Store visits in the existing local reading record. Earlier history is unknown.
- **Tests** — Packaged reader launched offline in Chromium. Tested 36 short conversations, 9 longer stories, both languages, visit status and date changes. Eight viewport sizes, large text and dark mode tested. Tested reader state, scroll restoration and unavailable storage.
- **Status** — Unsigned candidate tested. Signed publication and Android in-place install pending.
- **Next** — Verify signed catalog, APK and in-place update. Check on an Android phone before reporting a release.
