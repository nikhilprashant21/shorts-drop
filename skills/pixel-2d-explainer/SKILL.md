---
name: "pixel-2d-explainer"
description: "Make a 2D pixel-art \"how X works\" short in the 8bit_sciences style (flat side views and cross-sections, big crisp pixels, tiny labels), beat-synced chiptune, branded @engineerswithoutsleep."
---

# 2D pixel-art explainer shorts (8bit_sciences style)

Sister skill of `pixel-beat-explainer` (the 3D style). Same channel, same music engine, same saving, tracker and posting rules; only the picture and the pacing differ. Use this one when the user asks for 2D, pixel art, or "like 8bit_sciences".

## The look (what makes it read like 8bit_sciences)
- **Big crisp pixels:** draw everything on a small logical canvas of 270x480 with `imageSmoothingEnabled = false` and integer coordinates only, then scale 4x (nearest neighbour) to a 1080x1920 output canvas. Never draw at output resolution.
- **Small fixed palette (about 20-24 colours):** every fill comes from the palette. Shade with 2-3 flat bands per material (base, shadow, highlight) and a checkerboard dither between bands. No gradients, blur, glow or alpha soft edges.
- **Dark 1-px outline** (e.g. #1a1426) around every shape: fill the shape's mask offset by one pixel in the 4 directions in the outline colour, then fill the shape on top.
- **Flat views only:** side views (a leg standing on sand, a machine from the side) and layered cross-sections (skin: dead layer, epidermis cells, dermis, red vessel, yellow fat lobules, muscle fibres). No 3D camera. Move by panning and by zooming in integer steps (1x, 2x, 3x, 4x) with hard cuts or a square-iris / pixel-mosaic transition.
- **Lots of small life:** many tiny animated elements (cells, particles, flakes, blood cells sliding along a vessel), all snapped to whole pixels.
- **Text is minimal:** no stacked caption blocks. At most one short title line (pixel font, 8 logical px = 32 output px) per scene, plus tiny labels with a 1-px leader line, and time stamps such as "DAY 3" / "DAY 7". The pictures tell the story.
- **Length 25-35 s.**

## Story shape
Real-world view (2 s) -> zoom into the cross-section -> the process in 4-6 beats, each a clear visual change -> what happens next (body response, aftermath, time skip) -> back to the real-world view with the result visible. Every number in a label still gets checked with ONE quick search.

## Build
- Same pipeline as the 3D skill: headless Chrome via Playwright, a page that exposes `window.renderFrame(t)` and returns a JPEG data URL (q 0.95), one ffmpeg process per scene (libx264, crf 16, yuv420p, 1080x1920, 30 fps), concat, mux music, then `bed.py`. Fonts: Press Start 2P and Silkscreen, drawn at logical size so they pixelate with everything else.
- Keep reusable drawing code in a small helper file: palette, `outlinedFill(pathFn)`, midpoint ellipse, Bresenham line, polygon fill, dither patterns, `sprite(asciiRows, paletteMap)` for small icons, and `label(text, x, y, toX, toY)`.
- Start from `_kit\templates\2d_base\` once it exists. The first 2D video creates that folder (helpers + one example scene) and pushes it to the `kit` branch too.

## Beat lock and music
Same as the 3D skill: event times computed once on the beat grid and used for both picture and sound; discrete changes land on beats; minor-key chiptune made in numpy, then the ambient music bed. Hook stays fast (a cut every beat), the explanation slows down.

## Branding (always)
- `@ENGINEERSWITHOUTSLEEP` on every frame, small, near the bottom.
- `ENGINEERS WITHOUT SLEEP` drawn into the world (a sign, a label on an object, a lab poster), never covering the mechanism or labels.

## Check, save, post
- One contact sheet of test frames before the full render, one of the final file (each at most 1600 px wide).
- Saving to a new numbered folder, the tracker and posting to Instagram follow the 3D skill exactly: list the folder right before saving, never load a spreadsheet skill, and get the user's OK on the caption before posting.