# 2d_base: 2D pixel-art template (8bit_sciences style)
First made for video 32 (jellyfish sting, 2D).
- scene.js: 270x480 logical canvas -> palette snap (`snap`, kills anti-aliasing) -> 4x nearest upscale to 1080x1920.
  Helpers: palette `P`, `shape(path, fill)` (fill + 1px ink outline), `ell`, `poly`, `line`, `checker` (2-colour dither pattern), `text`, `label`, `title`, integer-zoom crop and pixel-mosaic transitions.
  Example scenes: sea side view with a leg + jellyfish, layered skin cross-section (dead skin, epidermis cells, dermis, vessel with sliding blood cells, fat lobules, muscle).
- timeline.js: beat grid, titles (one short line per scene), labels, event times.
- render_one.mjs uses a 1080x1920 viewport and crf 16. Change only timeline.js, the scene functions and the music arrangement.
