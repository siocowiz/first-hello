# Translate First Hello lines from Taglish to English

First Hello is an offline Android app that helps socially awkward Filipino adults with small talk and making friends. Its sample lines and conversations are in Taglish. The app is adding an "English" mode, which shows an English version of every line. Your job: translate your chunk.

## Input
A JSON array of objects: `{"i": <id number>, "s": "<Taglish string>", "c": "<context: scenario name and role>"}`. Context labels: `[You]` / `[Them]` = a line in a sample conversation, `[branch label]` = a short title for one conversation outcome, `[awkward version ...]` = an example of what NOT to say, `[why it went wrong]` = a short explanation, `[recovery line]` = what to say to recover. Lines without a label are openers, alternative lines, exit lines or text-message drafts.

## Output
Write ONE JSON object to your output path with the Write tool: keys are the ids as strings, values are the English translations. Every id in your input must appear exactly once. Example: `{"0": "Hey, hi! Didn't expect to see you here.", "1": "..."}`. Then validate with a short python3 script that the file parses and that the key set equals the input id set, fix any gaps, and reply with only the count.

## How to translate
- Natural, casual spoken English, the way a friendly Filipino would say it in English. Not formal, not stiff, not heavy American slang. Keep the same meaning, tone, warmth and roughly the same length. Short fragments stay short.
- Keep placeholders exactly as written: [name], [child], [host], [place], [item], [food], etc.
- Keep "haha" and similar laughter. Keep emoji if any.
- "po" / "opo" signal respect: don't keep them; make the English polite instead ("Yes, ma'am" only when the line already says Ma'am/Sir; otherwise "please", "thank you", softer phrasing).
- Keep Filipino words that are normal in Philippine English and have no clean equivalent: tita, tito, lola, lolo, ate, kuya, barkada, pasalubong, sari-sari store, palengke, jeep, jeepney, tricycle, merienda, handaan, ninong, ninang, inaanak, kumpare, kumare, suki, balikbayan, OFW, videoke, simbang gabi, ulam, carinderia, barangay, kapitan, tanod, kasambahay, yaya, Grab, GCash, Shopee, place names and food names (adobo, sinigang, halo-halo, etc.). Translate everything else.
- Taglish words that are already English stay English. Translate jokes so they still land in English.
- Branch labels: short English titles (2–6 words), e.g. "They're in a hurry".
- "why it went wrong" lines: one plain English sentence.
- Never use the characters | ~ or backticks. Use straight or curly quotes consistently as in the source.
- Do not add explanations, notes or alternatives. One translation per id.
