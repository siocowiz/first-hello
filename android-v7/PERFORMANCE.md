# First Hello 7.1.1 performance checks

The signed APK is 222,727 bytes, down from 493,063 bytes in 7.1.0. Android signature verification and four-byte ZIP alignment passed. Both APKs use package app.firsthello.plus and the same test certificate. The new version code is 711. There are no Android permission requests in the manifest.

## Local comparison

The test ran on Chromium 156.0.8078.79 with fourfold CPU throttling, a 390 × 800 viewport, an empty browser context per load and caching disabled. It served each APK’s extracted assets on localhost and alternated the order of the two builds. It cannot measure Android process launch, the WebView engine starting up, hardware input latency or the performance of a specific device.

| Median measurement | 7.1.0 | 7.1.1 |
|---|---:|---:|
| Page load event | 366.5 ms | 323.6 ms |
| Fonts ready plus two frame callbacks | 430.3 ms | 377.9 ms |
| Another short example | 4.7 ms | 4.1 ms |
| Another deep example | 12.3 ms | 16.2 ms |
| Switch Long and Deep | 12.4 ms | 9.3 ms |
| Settings and back | 22.5 ms | 14.0 ms |
| Settings and back with 2,000 notes | 29.9 ms | 7.1 ms |
| Open 2,000 synthetic notes | 377.2 ms | 38.7 ms |
| Search the same archive | 232.1 ms | 4.9 ms |
| Note elements initially drawn | 2,000 | 24 |
| Frame gaps above 33.5 ms during 120 programmatic scroll steps | 2 | 1 |

Run `python3 tests/perf.py previous.apk First-Hello.apk` to reproduce the comparison. Page timings summarize 11 fresh contexts per build after a discarded warm-up. The other measures summarize three runs, using the central action timing in each run. These synthetic interactions include JavaScript and synchronous layout work. They exclude actual touch input and final frame presentation. Archive search scans the whole dataset and draws the first batch of matches. More results load as the user scrolls.

## Interpreting variation

The Deep next-example time was slower in the main comparison. A dedicated repeat test alternated 18 changes per build for eight rounds, including every situation twice in each round. Across 144 changes each, median time was 25.65 ms before and 25.25 ms after. The 90th percentile was 32.8 ms before and 32.9 ms after. This measure varies with host load. There is no reliable evidence of an improvement for advancing to another Deep story. Run `python3 -B tests/switching.py previous.apk First-Hello.apk` to repeat this check. The scroll counts are also too small to establish a stable frame-rate improvement.

## Regression checks

- Compared the complete parsed dialogue data, takeaways, titles, books and highlights. They match the prior build. The icons, SVG illustrations, widget resources and font licenses are unchanged.
- Compared screenshots of the home screen and full first Long and Deep conversations with 7.1.0. They matched pixel for pixel in the tested browser.
- Tested every short and extended story in both languages. Checked large type, dark mode, changing lengths at a pause, returning from Settings, switching situations and resuming after a reload.
- Loaded saved data from the v6, v7.0 and v7.1.0 packaged interfaces. Checked backup cancellation, malformed data, rollback after a simulated write error, 2,000-note pagination and searching for the last note.
- Android lock, file provider, system bar and widget behavior still need verification on a phone. The automated tests use a simulated Android bridge.
