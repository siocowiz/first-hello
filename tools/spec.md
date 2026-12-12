# First Hello: conversation rewrite spec

First Hello is an offline Android app for socially awkward Filipino adults. It gives Taglish lines for everyday situations (Philippines context: Grab, Shopee, sari-sari, tita/tito, po/opo, malls, jeep, condo elevators). The user who made it says they feel "like an alien that can't do small talk" and worry about offending people. Each scenario has two sample conversations ("branches") that the app shows as chat bubbles in "Expound mode". The current ones average 5–6 lines and feel too short and abrupt: they end before the conversation has a natural close.

## Your job
Rewrite BOTH branches of every scenario in your input file so they read as realistic, complete conversations.

## Output format (strict, plain text)
```
@<id>
# <branch label, unchanged>
Y: <line said by the user>
T: <line said by the other person>
...
# <second branch label, unchanged>
...
```
- Copy `@<id>` exactly (drop the `{...}` comment). Keep both branch labels exactly and in the same order.
- Every line starts with `Y: ` or `T: `. One utterance per line, no blank lines inside a scenario, a blank line between scenarios.
- Keep the speaker who starts each branch the same as the input (some branches start with `T:` because the other person speaks first).
- Keep the first line of each branch the same as the input, or nearly the same (the app shows it elsewhere as the suggested opener).
- Keep placeholders like [name], [child], [host], [item] where a real name or detail would go. Don't invent brand-new placeholders unless needed.
- Do not use the `|` or `~` characters or backticks anywhere.

## What "good" looks like
- Length: 12–16 lines per branch for ordinary small talk; 10–14 for quick passing encounters, service small talk or a branch where the other person is busy or not in the mood (show that it's okay to keep it short, but still end gracefully rather than cutting off). Speakers may say two lines in a row only when it's natural; normally alternate.
- Arc: opener, then their answer, then a follow-up that picks up a specific detail they said (not a new random question), then the user shares a small detail of their own (so it's not an interview), then they ask something back or add something, and maybe a light callback or gentle joke. Then a clear wind-down signal (e.g. "Sige, balik na ako sa…", "Di na kita aabalahin…") and a warm close with a small future hook when it fits ("Kita tayo sa next game", "Kwento mo ulit next time"). The other person's goodbye comes last or second to last.
- Lines are short and spoken: mostly 3–20 words, never over about 30. Natural Taglish fragments, "haha", "ay", "uy", "sige", "gets", "po" with elders. Not polished essays, not cheesy, not therapy-speak.
- The user's lines model good habits: listen and follow up, take turns sharing, light humor only when the mood fits, respect cues (if they're busy or short, wrap up sooner), no nosy questions about salary, weight, marriage, kids, religion or politics.
- The other person sounds like a real person: sometimes brief, sometimes asks back, sometimes adds a tangent.
- Hard conversations, boundaries, clients & vendors, work: the added length should be substance, not small-talk padding: acknowledge their side, restate the specific issue, agree on a concrete next step or date, confirm it, close politely. The user stays firm and kind; do not have the user cave on a boundary.
- Keep each branch's situation and outcome (the label describes it). Branch 2 is usually the variant where things go differently (they're busy, they decline, they push back); keep that difference clear.
- Stay consistent with the facts already in the input conversation (names, places, items) unless improving them.

Write your whole output to the output file path you are given, using the Write tool, then reply with just: the number of scenarios written and any ids you had trouble with. Read your input file first.
