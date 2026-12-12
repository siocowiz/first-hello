#!/usr/bin/env python3
"""Write the Hi bubble launcher icon (Mango & Ink) as res/drawable/hello.xml, plus an SVG preview."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
import axml
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PATHS = [
    ('M22,0H86Q108,0 108,22V86Q108,108 86,108H22Q0,108 0,86V22Q0,0 22,0Z', 0xFFFFC23C),  # mango tile
    ('M20,40Q20,24 36,24H72Q88,24 88,40V60Q88,76 72,76H50L32,90L35,76Q20,74 20,60Z', 0xFF1E2A4A),  # ink bubble
    ('M38,41H44.5V50.6C46.1,48.4 48.5,47.2 51.4,47.2C56.5,47.2 59,50.4 59,55.8V66H52.5V56.4C52.5,53.5 51.3,52 48.9,52C46.2,52 44.5,53.9 44.5,57.1V66H38Z', 0xFFFFF8E7),  # h
    ('M64,47.6H70.5V66H64Z', 0xFFFFF8E7),  # i stem
    ('M67.25,38.3a3.7,3.7 0 1,0 0,7.4a3.7,3.7 0 1,0 0,-7.4Z', 0xFFFFF8E7),  # i dot
]
open(f'{R}/app/res/drawable/hello.xml', 'wb').write(axml.vector(108, 108, [{'pathData': d, 'fillColor': c} for d, c in PATHS]))
svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108">' + ''.join(f'<path d="{d}" fill="#{c & 0xFFFFFF:06X}"/>' for d, c in PATHS) + '</svg>\n'
os.makedirs(f'{R}/design', exist_ok=True)
open(f'{R}/design/icon-hi-bubble.svg', 'w').write(svg)
print('wrote app/res/drawable/hello.xml and design/icon-hi-bubble.svg')
