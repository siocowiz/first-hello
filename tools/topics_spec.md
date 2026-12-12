# First Hello: Topics rewrite spec

First Hello is an offline Android app for socially awkward Filipino adults (Taglish lines, Philippines context: Grab, Shopee, jeep, malls, tita/tito, po/opo). The maker feels "like an alien that can't do small talk" and worries about offending people. The Topics tab currently shows each topic as only one opener, one follow-up and one tip, which feels too thin and abrupt. You are writing richer topic cards.

## Output
Write a JSON array (valid JSON, UTF-8, double quotes) to the output path you are given, using the Write tool. One object per topic, in the order listed in your assignment:

{
 "icon": "one emoji",
 "label": "Short title (English, 2–5 words)",
 "group": "<the group name from your assignment>",
 "why": "One sentence in English: why this topic works or when to use it.",
 "openers": ["3 different Taglish opening lines, short"],
 "followups": ["3 Taglish follow-up lines that pick up on a typical answer"],
 "share": "One Taglish line where you share a little about yourself on this topic, so it isn't an interview.",
 "convo": [["You","..."],["Them","..."], ...],
 "avoid": "One English sentence: what NOT to ask or say on this topic (the common way people offend).",
 "exit": "One Taglish line to close or change topic gracefully.",
 "tip": "One English sentence of practical advice."
}

- convo: a realistic sample conversation of 12–16 lines using the topic, speakers "You" or "Them" (starting speaker may be either). Arc: opener, then their answer, then a follow-up on a specific detail they said, then You share something small, then they ask back, a light moment if it fits, then a wind-down and a warm close (with a small future hook when natural). Lines short and spoken (3–20 words, never over 30), natural Taglish fragments, not cheesy, not therapy-speak.
- For emotional topics (wakes, illness, venting, apologies): gentle, simple, no clichés like "everything happens for a reason", no pushing advice; it's fine for the convo to be quieter and shorter (10–12 lines).
- For "tricky moments" topics, the convo should show the tricky moment happening and the user handling it.
- Use [name] and similar placeholders where a specific name/detail would go.
- No nosy questions about salary, weight, marriage, kids, religion or politics in the user's lines (unless the topic is about deflecting them).
- Do not use the characters | ~ or backticks in any string.

Reply with just the count written and the output path.
