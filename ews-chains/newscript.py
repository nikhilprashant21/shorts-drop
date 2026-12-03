#!/usr/bin/env python3
"""Make videos/<slug>/script.json from a plain text file: first line = title, then one 'narration || CAPS | *CHUNKS' per line.
Usage: python3 newscript.py <slug> lines.txt"""
import json, sys, os
slug, src = sys.argv[1], sys.argv[2]
rows = [r for r in open(src).read().strip().split('\n') if r.strip()]
title, rows = rows[0], rows[1:]
os.makedirs(f'videos/{slug}', exist_ok=True)
json.dump({"title": title, "voice": "am_michael", "speed": 1.08, "lead": 0.3, "outro": 0.8, "gap": 0.18, "music": "bed", "sources": [],
           "lines": [{"text": a.strip(), "caps": b.strip()} for a, b in (r.split('||') for r in rows)]}, open(f'videos/{slug}/script.json', 'w'), ensure_ascii=False, indent=1)
print(slug, len(rows), 'lines')
