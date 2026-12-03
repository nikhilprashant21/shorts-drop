# Equation Beats kit

Shared code for the @equationbeats sonified-math shorts (720x1280, 30 fps, 60 s). Golden lab look.
Every episode only adds what is unique to it; the frame, banner, captions, LCDs, formula card,
piano, watermark, music engine and render pipeline are shared.

```
kit/      index.html start.js common.js theme.js tail.js   (canvas frame, golden theme)
          engine.py   (numpy synth: pluck, bell, chord, tick, drums, bed(level), finish())
          tex.cjs     (MathJax -> tex/*.svg from episode.json "formulas")
          render.mjs shots.mjs sheet.py make.sh
episodes/NN-slug/
          episode.json  banner, sub, lab, formulas{key:tex}, cards[[t,key,caption]],
                        captions[[t,text]], shots[t...]   (t may be "E.<field>" from events.json)
          events.py     writes events.json: DUR, END, B, flashes[], notes[] + any scene data
          screen.js     defines screen(t) and lcdVals(t) -> [[label,value]x3]
          arr.py        from engine import *; bed(level); hits from E['notes']; finish()
```

Make one: `kit/make.sh episodes/19-folds 8150 shots` (contact sheet), then `kit/make.sh episodes/19-folds 8150`
(-> /tmp/ebbuild/19-folds/final.mp4). Needs node with playwright, @fontsource/archivo-black,
@fontsource/jetbrains-mono, dseg, mathjax-full in EB_NODE_MODULES; Chrome at /usr/bin/google-chrome; ffmpeg; numpy.

Helpers available in screen.js: txt, glowTxt, rr, typeOn, clamp, ease, fmt, tag(s), pill(s,y,age),
SX0/SX1/SY0/SY1 (screen box), CREAM/GOLD/AMBER, E (events.json), EP (episode.json), TEX.
