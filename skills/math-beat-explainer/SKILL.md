---
name: "math-beat-explainer"
description: "Make a ~60 s vertical math/physics sim short where every event on screen is a note in the music (sonified math), with a lab-instrument look, branded @engineerswithoutsleep."
---

# Math beat explainer (sonified math sims)

Format studied from the top math/physics sim reels (e.g. @thel.ab67, ~1 reel a day, 60-66 s each). Take the FORMAT only. Never copy their names, music alias, titles, captions or exact scenes. Everything is ours and branded @engineerswithoutsleep.

The core idea: **the sound IS the math.** Every collision, swap, split, bounce or reading is a note. The same event list drives both the picture and the audio, so the viewer can hear the system.

Output: 720x1280, 30 fps, 55-66 s, H.264 + AAC. All in code: a 2D canvas (Three.js only when a 3D object really helps) rendered in headless Chrome, audio synthesized in numpy at 48 kHz.

## 1. Pick the topic and the hook
Topics that work: exponential growth (doubling, chain reactions), rates (rpm x cylinders, heartbeats, blade slaps), sorting algorithms, pendulum waves and polyrhythms, coupled oscillators that sync, chaos (logistic map, Lorenz), bits and combinatorics, collisions and mass ratios, physical limits (how fast/far/many before X breaks).

The hook is a question with a payoff the viewer must wait for. Patterns:
- "How many / How fast / How far ... before <something breaks>?"
- "Wait for <all of them> to <sync / close / line up>"
- "Will they <sync up / survive / land together>?"
- "Guess <the answer> before it's <built / sorted / revealed>"
- "The dumbest <X>, ranked" with a counter and a #1 punchline

Verify numbers with ONE standard web search when you're unsure. Put the real formula on screen (e.g. fires/s = rpm x cyl / 120).

## 2. Story (60 s)
- 0-3 s: title banner + the sim already moving. Something must change on the very first beat.
- 3-45 s: the rule repeats and escalates (each step faster, bigger or denser). Counters climb. Show the formula for each new stage. Chapters or rankings get a small chapter card ("CHAPTER 2 · The Star" / "#4 SLEEP SORT").
- 45-58 s: the payoff: the sync, the meltdown, the 1,000,000, the finished staircase. The music hits its fullest here.
- Last 2 s: hold the final state so the loop back to the start feels natural.

## 3. Two looks (pick one per video)
**A. Lab instrument (default).** A diegetic machine fills the frame:
- Top: title banner. Bold white caps on a red/pink rounded box, plus a smaller line in black on a white box ("before the core melts down?"). Max ~22 chars per line.
- Middle: the display. A CRT oscilloscope with a green phosphor trace and glow, or a bar-chart screen, or a reactor window, or a grid of lamps. Add knobs, screws, hazard stripes and textured metal around it.
- Below the display: LCD readouts in a row (COUNT 06/16, SWAPS 15, TIME 1.3 s) in amber 7-segment style.
- Formula card: the actual math on a cream paper strip, typeset with KaTeX, plus a tiny caption line under it.
- Bottom: a piano keyboard (or a frequency ruler) that lights up the key being played on every event.

**B. Night minimal.** Dark navy gradient background, soft glowing pastel orbs and thin arcs, an elegant serif italic title at the top ("Wait for the ... to ..."), small-caps chapter cards in the lower third, lots of empty space. Good for pendulum waves, polyrhythms and star polygons.

## 4. Branding (always)
- `@ENGINEERSWITHOUTSLEEP` on every frame, small, ~50% opacity, centred near the bottom (y = H - 34), never over the keyboard or readouts.
- Put `ENGINEERS WITHOUT SLEEP` into the world once: a nameplate on the instrument, a label on the reactor door, the chapter-card footer.
- Music credit in the caption is ours ("music made in code"), never another creator's alias.

## 5. Sonification (the important part)
- Compute ONE event list in `timeline.js` / `events.json`: `{t, kind, value}` for every hit, swap, split, bounce. The renderer and `music.py` both read it. Never time audio and visuals separately.
- Map value -> pitch with a scale, not raw frequency: `f = 110 * 2**(n/12)` with `n` snapped to a minor pentatonic or natural minor scale. Show this mapping on the formula card once.
- Height of a curve = pitch; a bar's height = its note; a collision = a pluck; a split = a short blip whose pitch rises with the generation.
- Put a beat grid under it (100-140 BPM, or tuned to the system: a 60 Hz grid, 162 BPM for 10.8 slaps/s). Quantize events to 1/16 notes when the sim allows; when it can't (real physics), keep exact times and let the drums lock the grid.
- Layers: plucked/FM bell for the events, sub bass on the roots, kick/snare/hats, risers into the payoff, and a big drop or full chord at the payoff. Thin in the middle, full at the end. tanh limiter, peak about -1 dB.
- The sounds must match the picture: a kick for a reactor bang, a clack for a sort swap, a glassy ping for an orb hitting an arc.

## 6. Motion
- Events snap on the beat with a tiny flash (screen-blend fill) and a key light-up.
- Counters tick on events, never smoothly.
- Camera is mostly locked. Use small push-ins on the payoff only.
- Phosphor traces leave a fading trail (draw last frame at 0.85 alpha, then the new trace).

## 7. Render
- index.html loads fonts (a bold sans for banners, a serif italic for Look B, a mono/7-seg font for LCDs) and KaTeX, then the scene script. Serve with `python3 -m http.server`. Playwright + `/usr/bin/google-chrome` with `--use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`.
- Expose `renderFrame(i)` and step it frame by frame (no real-time playback). Pipe JPEG frames (q 0.92) into ffmpeg libx264 veryfast crf 18 yuv420p, one process per ~15 s chunk, write `.tmp.mp4`, rename on exit 0.
- Test first: ONE contact sheet of 8 frames, at most 1600 px wide. Check the banner, formula card, readouts, keyboard and watermark don't overlap.
- Run long renders with nohup in the background and poll every 4 minutes with one-line output.
- Concat with `-c copy`, mux the music with `-map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest`. Check ONE contact sheet of the final file.
- Where the user's `_kit` (D:\Engineers Without Sleep Shorts\_kit\ or the `kit` branch of nikhilprashant21/shorts-drop) is reachable, reuse its render scripts, package.json and tracker tool instead of rewriting them. Skip the music bed: here the music is the event sound itself.

## 8. Save and track
- Save to the next unused numbered folder in `D:\Engineers Without Sleep Shorts\` (list the folder again right before saving).
- Tracker: `python3 -I tracker_add.py "Shorts Tracker.xlsx" add <N> "<Title> (math beat)" "<folder>" <seconds> --note "<N> ... not posted yet."`. Never load a spreadsheet skill.
- PC offline: make, check and send the video in chat; saving and tracking wait until the PC is back. Say so.

## 9. Caption and posting (only when asked)
- Caption: hook question + 1 emoji, then 2-3 short lines with the real numbers and the rule ("Every hit splits an atom in two. 10 hits = 1,024."), then one line saying every sound is the math, then 6-8 hashtags (#mathtok #math #physics #satisfying + topic tags).
- Post time: the niche's leaders post daily around 6:30-8:30 PM IST. Aim for that window.
- Post via the Windsor connector, account `engineerswithoutsleep` (id 17841476010533725), `create_video_post`, `share_to_feed: true`. Public URL: new branch from origin/main in nikhilprashant21/shorts-drop, commit the mp4, push, check the raw URL returns 200. Get the user's OK on the caption before posting.