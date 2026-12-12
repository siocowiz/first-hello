#!/usr/bin/env python3
"""usage: set_version.py VERSION_CODE VERSION_NAME  (edits app/AndroidManifest.xml)"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
import axml
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = f'{R}/app/AndroidManifest.xml'
doc = axml.parse(open(p, 'rb').read())
S = doc['strings']
for ev in doc['events']:
    if ev[0] == 'el' and S[ev[3]] == 'manifest':
        for a in ev[4]:
            if S[a[1]] == 'versionCode':
                a[4] = int(sys.argv[1])
            elif S[a[1]] == 'versionName':
                S.append(sys.argv[2]); a[2] = len(S) - 1; a[4] = len(S) - 1
open(p, 'wb').write(axml.serialize(doc))
print('versionCode', sys.argv[1], 'versionName', sys.argv[2])
