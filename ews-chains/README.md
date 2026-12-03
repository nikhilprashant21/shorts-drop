# ews-chains

Shared environment for **Engineers Without Sleep** comedy-chain shorts ("How to X" → believable escalation → twist that loops).

```
engine/            one shared Inside Out (2D) engine: canvas, captions, timing, the full kit, capture + mix tools
  src/core/kit.js    every component made so far (people, rooms, houses, street, power, money, clocks...)
  src/core/chain.js  chain() helper: timing, pills, frame-one ✗ label, shot builder, loop shot
videos/<slug>/     only what is unique to a video
  script.json        narration lines + caption chunks
  shots.js           one shot per line, built with chain()
  kit_extra.js       (optional) new components for this video; promote reusable ones into engine/kit.js
make.sh <slug> [all|voice|check|sheet|render]
```

## House rules (standing preferences)
- Portrait 1080x1920, Kokoro voice `am_michael` at speed 1.08, built-in music bed, **no sound effects** (`cues: []`), no x-ray scan line.
- Frame one is already busy, with a white label struck through and a red ✗ **beside** it (`c.xLabel`).
- One continuous thread; every line is one complete sentence; each step is a believable consequence of the last ("ridiculous doesn't mean stupid").
- Captions: 1-3 words per chunk, exactly one `*yellow` word.
- No comment call to action unless asked. Last line loops into frame one (`c.loop`).
- QA every frame on the contact sheet before rendering.
