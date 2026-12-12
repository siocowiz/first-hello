#!/usr/bin/env python3
"""Validate rewritten conversations/topics and write conversations.js + topics.js into the build assets."""
import glob, json, re, sys
W = '/tmp/claude-0/s/940488439423/scratchpad/work'
A = '/tmp/claude-0/s/940488439423/scratchpad/build/assets'


def parse(text):
    out, cur, run = {}, None, None
    for raw in text.splitlines():
        line = raw.strip()
        if not line:
            continue
        if line.startswith('@'):
            cur = line[1:].split()[0]
            out[cur] = []
        elif line.startswith('#'):
            run = [line[1:].strip(), []]
            out[cur].append(run)
        else:
            m = re.match(r'^([YT]):\s*(.+)$', line)
            if not m:
                raise SystemExit(f'bad line in {cur}: {line!r}')
            run[1].append(['You' if m[1] == 'Y' else 'Them', m[2]])
    return out


orig = parse(open(f'{W}/current_convos.txt', encoding='utf8').read())
new = {}
for f in sorted(glob.glob(f'{W}/out/batch*.txt')):
    new.update(parse(open(f, encoding='utf8').read()))

problems = []
for sid, runs in orig.items():
    if sid not in new:
        problems.append(f'{sid}: missing')
        continue
    nr = new[sid]
    if [r[0] for r in nr] != [r[0] for r in runs]:
        problems.append(f'{sid}: labels {[r[0] for r in nr]} != {[r[0] for r in runs]}')
    for (lab, o), (_, n) in zip(runs, nr):
        if n[0][0] != o[0][0]:
            problems.append(f'{sid}/{lab}: starts with {n[0][0]} not {o[0][0]}')
        if len(n) < 8:
            problems.append(f'{sid}/{lab}: only {len(n)} lines')
        if not any(w == 'You' for w, _ in n[1:]) or not any(w == 'Them' for w, _ in n):
            problems.append(f'{sid}/{lab}: one-sided')
        for _, l in n:
            if any(c in l for c in '`|~') or '${' in l:
                problems.append(f'{sid}/{lab}: forbidden char in {l!r}')
            if len(l.split()) > 34:
                problems.append(f'{sid}/{lab}: long line ({len(l.split())}w)')
extra = set(new) - set(orig)
if extra:
    problems.append(f'unknown ids: {sorted(extra)}')

topics = []
for f in sorted(glob.glob(f'{W}/out/topics_*.json')):
    topics += json.load(open(f, encoding='utf8'))
keys = ['icon', 'label', 'group', 'why', 'openers', 'followups', 'share', 'convo', 'avoid', 'exit', 'tip']
for t in topics:
    for k in keys:
        if not t.get(k):
            problems.append(f'topic {t.get("label")}: missing {k}')
    if any(w not in ('You', 'Them') for w, _ in t.get('convo', [])):
        problems.append(f'topic {t.get("label")}: bad speaker')
labels = [t['label'] for t in topics]
if len(set(labels)) != len(labels):
    problems.append('duplicate topic labels')

for p in problems:
    print('PROBLEM', p)
lens = [len(r[1]) for v in new.values() for r in v]
print(f'scenarios {len(new)}/{len(orig)}, branches {len(lens)}, avg lines {sum(lens)/max(1,len(lens)):.1f} (was '
      f'{sum(len(r[1]) for v in orig.values() for r in v)/sum(len(v) for v in orig.values()):.1f}), topics {len(topics)}')
if problems and '--force' not in sys.argv:
    sys.exit(1)

lines = []
for sid in orig:
    if sid not in new:
        continue
    lines.append('@' + sid)
    for lab, turns in new[sid]:
        lines.append('# ' + lab)
        lines += [('Y: ' if w == 'You' else 'T: ') + l for w, l in turns]
    lines.append('')
js = ("'use strict';\n// v1.8 expanded conversations. @id starts a scenario, # a branch, Y: is you, T: is them.\n"
      "const convoText=`\n" + '\n'.join(lines) + "`;\n"
      "(()=>{let id=null,run=null;const out={};\n"
      "for(const raw of convoText.split('\\n')){const line=raw.trim();if(!line)continue;\n"
      " if(line[0]==='@'){id=line.slice(1).trim();out[id]=[];run=null;}\n"
      " else if(line[0]==='#'&&id){run=[line.slice(1).trim(),[]];out[id].push(run);}\n"
      " else{const m=/^([YT]):\\s*(.*)$/.exec(line);if(m&&run)run[1].push([m[1]==='Y'?'You':'Them',m[2]]);}}\n"
      "for(const [k,v] of Object.entries(out))if(v.length&&v.every(r=>r[1].length))window.dialogues[k]=v;\n"
      "})();\n")
open(f'{A}/conversations.js', 'w', encoding='utf8').write(js)
open(f'{A}/topics.js', 'w', encoding='utf8').write(
    "'use strict';\n// v1.8 topic cards.\nwindow.topics=" + json.dumps(topics, ensure_ascii=False, indent=0) + ";\n")
print('wrote conversations.js and topics.js')
