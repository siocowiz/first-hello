#!/usr/bin/env python3
"""Validate content-source/hearts/batch*.json and write app/assets/hearts.js."""
import glob, json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GROUPS = {'warm': 'Make people feel liked', 'friend': 'From acquaintance to friend', 'keep': 'Keep friendships warm',
          'pinoy': 'Suki, kapitbahay & kanto', 'kin': 'Your family', 'trust': 'Loyal staff, suki clients',
          'tribe': 'Find your people', 'deep': 'Go deeper, stay liked'}
# retired in v2.3: Filipino family scenarios replaced by the Filchi family pack (batch9-12). Sources kept.
RETIRED = {'mbiyenan', 'mlola', 'mpamangkin', 'minaanak', 'mbalikbayan', 'mofwcall', 'mkapatid', 'mbagongsalta', 'mkusina', 'mkumpare', 'mmagulang', 'mkritiko', 'wkusina'}
MOVE = {'mteacher': 'family'}
rows, problems, seen = [], [], set()
for f in sorted(glob.glob(f'{R}/content-source/hearts/batch*.json')):
    try:
        data = json.load(open(f, encoding='utf8'))
    except Exception as e:
        problems.append(f'{os.path.basename(f)}: {e}')
        continue
    for s in data:
        sid = s.get('id', '?')
        def bad(msg): problems.append(f'{os.path.basename(f)} {sid}: {msg}')
        if not re.fullmatch(r'[a-z]{3,30}', sid): bad('bad id')
        if sid in seen: bad('duplicate id')
        seen.add(sid)
        if s.get('category') not in GROUPS: bad('bad category')
        for k in ('icon', 'name', 'caption', 'heart', 'exit', 'why', 'repair'):
            if not isinstance(s.get(k), str) or not s[k].strip(): bad(f'missing {k}')
        br = s.get('branches') or []
        if len(br) != 2: bad('needs 2 branches')
        for b in br:
            ls = b.get('lines') or []
            if not b.get('label'): bad('branch label')
            if len(ls) < 8: bad(f'branch has {len(ls)} lines')
            if any(len(l) != 2 or l[0] not in ('You', 'Them') for l in ls): bad('bad speaker')
            if not any(l[0] == 'You' for l in ls) or not any(l[0] == 'Them' for l in ls): bad('one-sided')
            if not any(l[0] == 'Them' and any(m[0] == 'You' for m in ls[i + 1:]) for i, l in enumerate(ls)): bad('no reply turn')
        bd = s.get('bad') or []
        if len(bd) < 2 or any(len(l) != 2 for l in bd) or bd[0][0] != 'You': bad('bad misstep')
        blob = json.dumps(s, ensure_ascii=False)
        if any(c in blob for c in '`|~') or '${' in blob: bad('forbidden character')
        if sid in RETIRED: continue
        if sid in MOVE: s['category'] = MOVE[sid]
        rows.append(s)
for p in problems: print('PROBLEM', p)
n = [len(b['lines']) for s in rows for b in s.get('branches', [])]
print(f'{len(rows)} scenarios, {len(n)} conversations, avg {sum(n)/max(1,len(n)):.1f} lines')
if problems and '--force' not in sys.argv: sys.exit(1)
js = ("'use strict';\n// v1.9 win-hearts pack. Source: content-source/hearts/*.json, built by tools/assemble_hearts.py.\n"
      "Object.assign(groupNames," + json.dumps(GROUPS, ensure_ascii=False) + ");\n"
      "for(const s of " + json.dumps(rows, ensure_ascii=False, separators=(',', ':')) + "){\n"
      " const [a,b]=s.branches,first=a.lines,second=b.lines;\n"
      " const lead=ls=>ls.find(([w])=>w==='You')[1];\n"
      " const open=lead(first),alt=lead(second);\n"
      " window.dialogues[s.id]=[[a.label,first],[b.label,second]];\n"
      " window.missteps[s.id]={bad:s.bad,why:s.why,repair:s.repair};\n"
      " window.scenes.push({id:s.id,category:s.category,icon:s.icon,name:s.name,caption:s.caption,open,variants:alt===open?[]:[alt],tip:s.heart,convo:first,"
      "text:s.text?open:'',cue:s.caption,choices:[[open,a.label],[alt,b.label]],exit:s.exit});\n}\n")
open(f'{R}/app/assets/hearts.js', 'w', encoding='utf8').write(js)
print('wrote app/assets/hearts.js')
