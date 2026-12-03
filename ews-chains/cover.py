#!/usr/bin/env python3
"""Make a portrait cover for a built video: grab a frame, paint the title over the caption zone.
Usage: python3 cover.py <slug> <time> "LINE ONE" "*YELLOW LINE"  (a leading * makes a line yellow)"""
import sys, os, subprocess, glob
from PIL import Image, ImageDraw, ImageFont
slug, t, lines = sys.argv[1], sys.argv[2], sys.argv[3:]
B = os.path.expanduser(f"~/ews-build/{slug}")
env = dict(os.environ, CHROME=os.environ.get('CHROME', '/home/claude/chrome/chrome.sh'))
subprocess.run(['node', 'tools/capture.mjs', 'frames', 'review/cover', t], cwd=B, env=env, capture_output=True)
im = Image.open(sorted(glob.glob(f"{B}/review/cover/*.jpg"))[-1]).convert('RGB')
d = ImageDraw.Draw(im); font = ImageFont.truetype(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'engine/fonts/Inter-Black.otf'), 118)
y0 = 1235; d.rounded_rectangle([40, y0 - 30, 1040, y0 + len(lines) * 140 + 40], 40, fill=(26, 26, 30))
for i, ln in enumerate(lines):
    col = (255, 212, 59) if ln.startswith('*') else (255, 255, 255); ln = ln.lstrip('*')
    w = d.textlength(ln, font=font); size = 118
    while w > 940: size -= 4; font2 = ImageFont.truetype(font.path, size); w = d.textlength(ln, font=font2)
    f = ImageFont.truetype(font.path, size)
    d.text((540 - w / 2, y0 + i * 140), ln, font=f, fill=col, stroke_width=6, stroke_fill=(26, 26, 30))
out = f"/mnt/user-data/outputs/{slug}-cover.jpg"; im.save(out, quality=92); print(out)
