---
name: "pixel-beat-explainer"
description: "Make a beat-synced 3D \"how X works\" engineering short (Three.js, dithered retro grain) with code-made chiptune music, branded @engineerswithoutsleep. For the flat 2D pixel-art look, use pixel-2d-explainer instead."
---

# Beat-synced engineering explainer shorts (3D style)

**Style check first:** this skill makes the 3D look (Three.js models, moving camera, fine dither grain). If the user asks for 2D, pixel art, "like 8bit_sciences", or flat side/cross-section animation, use the `pixel-2d-explainer` skill instead. If they don't say, ask once which style (2D or 3D).

Vertical 720x1280, 30 fps, 35-60 s. Everything is code: a Three.js scene rendered in headless Chrome, a 2D caption layer, and chiptune music synthesized in numpy. Motion is locked to the music's beat grid. No AI video model, no stock music, no extra skills needed.

## 0. Start from the kit (saves most of the cost)
- The working code lives on the user's PC: `D:\Engineers Without Sleep Shorts\_kit\`. Stage `_kit\README.md` first, then only the template you need (`templates\ship\` is the best base; `templates\miata\` has the NA Miata model and 14-cyl engine; `templates\rotary\` has the Wankel rotor in the older low-res look).
- Copy the template, `npm i` with `_kit\package.json`, and change ONLY `timeline.js`, the topic-specific parts of `scene.js`, and the arrangement block of `music.py`. Never rewrite the renderer, captions, branding, dither, render scripts or music engine from scratch.
- If the PC can't be reached (desktop app closed), don't rebuild from scratch: clone the GitHub mirror instead with `git clone --depth 1 -b kit https://github.com/nikhilprashant21/shorts-drop kit` (attach the repo with add_repo first). The mirror has `package.json`, `tools/bed.py` and the templates copied so far (ship, clipper); its README says which. If the template you need isn't in the mirror, use the closest one that is, or ask the user to open the desktop app.
- PC offline: make, check and send the video in chat (and post to Instagram if asked); saving it to the numbered folder and updating `Shorts Tracker.xlsx` waits until the PC is back. Tell the user that clearly.
- Do the whole video in one fresh chat; check ONE contact sheet of test frames and one of the final file, each at most 1600 px wide (image cost grows with size).
- ONLY when you built a genuinely new reusable model, save it back into `_kit` (e.g. a new `templates\<topic>\` folder) AND push the same folder to the `kit` branch of nikhilprashant21/shorts-drop (and list it in that README) so PC-offline chats get it too. Otherwise skip this step.
- Save the finished video in a new numbered folder. Other chats may be saving at the same time: list the folder again right before saving and take the next unused number.
- **Tracker: never load a spreadsheet skill.** Re-stage `Shorts Tracker.xlsx` right before editing, take `tools/tracker_add.py` from `_kit` (or the `kit` mirror), and run `python3 -I tracker_add.py "Shorts Tracker.xlsx" add <N> "<Title> (beat explainer)" "<folder name>" <seconds> --note "<N> ... not posted yet."`; after posting, `python3 -I tracker_add.py "Shorts Tracker.xlsx" post <N> instagram <reel link>`. It inserts above 'Total posted', keeps the dropdowns, colours and totals, and never touches other rows. Commit the file back; if Excel has it open, ask the user to close it.

## 1. Plan
- Verify numbers with ONE standard-mode search covering the facts you're unsure of (specs, ratios, rpm, weights); skip it for well-known basics. Prefer comparisons the viewer knows (e.g. in Miatas).
- Pacing: START FAST, THEN SLOW DOWN. Hook = a new camera cut on every beat with everything at real speed, tagged REAL SPEED. Then explain with a speed tag that steps down: 2X SLOWER -> 4X/8X SLOWER -> SLOW-MO.
- Pick the BPM so real speed lands on the beat when possible (e.g. a 102 rpm engine at 102 BPM = one bang per beat). Otherwise 120 BPM.
- Story in bars (4 beats): hook (2 bars) -> reveal -> mechanism step by step (2 bars per step, the big moment on a downbeat) -> key ratio or why -> finale/punchline. Scene files on bar lines.
- Captions: big line Press Start 2P 32/40 px (max ~16 chars), small lines Silkscreen 24 px. Optional step badge (1/4, 2/4...).

## 2. Branding (ALWAYS)
1. `@ENGINEERSWITHOUTSLEEP` on every frame: Silkscreen 20 px, cream at ~50% opacity, centred at y = H - 34, with a dark 2 px shadow. Keep panels above y = H - 70.
2. `ENGINEERS WITHOUT SLEEP` built into the world: big pixel letters on the back wall texture, on a nameplate on the machine, on a ship hull, a number plate ('NOSLEEP'), etc.
3. Never cover captions, labels or the mechanism.

## 3. Rendering quality (high)
- Playwright + `/usr/bin/google-chrome` with `--use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`; serve the folder with `python3 -m http.server`; index.html needs an importmap for `three` and loads the two fonts (@fontsource press-start-2p, silkscreen) before importing scene.js. Restart the http server if a paused session killed it.
- Render the 3D at full 720x1280, antialias off, `ACESFilmicToneMapping`, `RoomEnvironment` via PMREM (environmentIntensity ~0.5), PCFSoft shadows (2048 map) whose ortho bounds follow the shot target (size ~ distance x 0.75, clamp 6-30 m indoors, ~260 m at sea).
- MeshStandard/Physical materials (car paint: clearcoat 1, roughness ~0.3). RoundedBoxGeometry with small radius (<= 0.1 m) for machine parts; big radii look puffy.
- Post: draw the WebGL canvas into the 2D canvas, then a 4x4 Bayer ordered dither at full res with 9 levels per channel (fine retro grain). Flashes/tints as 'screen' fills before the dither.
- Recognisable vehicles: loft the body from superellipse cross-sections along the length (side sharper on top: exponent ~4.6 top / 2.4 bottom / 6 sides), raise the bottom profile around wheels for arches, add the signature details (e.g. NA Miata pop-up headlights, small oval mouth, raked windshield frame, open cockpit tub, 7-spoke alloys).
- Hall look: lighter slate floor and branded wall, cones/crates/barrels near hero objects. Sea look: gradient sunset sky texture as background, displaced low-poly ocean (flatShading), container ship from an extruded hull + instanced containers; toggle hall/sea object visibility per shot.
- Portrait framing: long objects (drive lines, engines) read best filmed lengthwise from a 3/4 angle, not side-on.

## 4. Beat lock
- Discrete motions land ON beats: ease in over ~0.25 beat (u*u) and stop hard on the beat.
- Compute event times (bangs, pops, steps, impacts) once in timeline.js on the beat grid and use the SAME list for visuals and audio.
- Wall flashes slightly on each beat; camera fov punches ~1.2 deg on each bar; captions and labels appear on beats with typewriter text and a blip.

## 5. Music (numpy, 48 kHz)
- Minor key, 4-bar progression (e.g. Em C G D or Am F C G); 25% pulse lead hook in 8ths with dotted-8th echo, triangle bass, 12.5% pulse arps, kick/snare/hats/crash, risers and snare rolls into drops.
- Arrangement follows pacing: full energy for the fast hook, thinner as it slows down, back to full for the finale. SFX on the grid: blips, clacks, engine bangs, whooshes, coin pickups, tape-stop for reversing, etc. tanh limiter, peak about -1 dB.

## 6. Render
- Test frames first (one contact sheet), then one ffmpeg process per scene piping JPEG frames (q 0.92) into libx264 veryfast crf 18 yuv420p; write sceneN.tmp.mp4 and rename on exit 0. Run long renders in the background with nohup and poll every 4 minutes (`sleep 240`), never more than 4.5 minutes between checks: longer gaps let the conversation cache expire and every check then re-reads the whole chat at full price. Keep each poll's output to one line.
- Concat with `-c copy`, add music with `-map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest`. To fix one scene, re-render only that file.
- **Music bed (default, always):** run `python3 -I _kit/tools/bed.py video.mp4 <final-name>.mp4 --style ambient` on the finished video (about 5 s; it copies the picture, never re-renders). Use the script as is; don't rewrite it. Check its printed numbers only: bpm and key should match the track, beat_offset_s should sit on the beat grid. Deliver only the version with the bed. Skip this step only if the user says no music bed. For louder/softer, change `--level` by 3-4 dB and re-run.

## 7. Posting to Instagram (only when asked)
- Windsor connector, account `engineerswithoutsleep` (id 17841476010533725), action `create_video_post` (publishes as a Reel), `share_to_feed: true`.
- Needs a public URL: in nikhilprashant21/shorts-drop create a NEW branch from origin/main, commit the mp4, push, check `https://raw.githubusercontent.com/nikhilprashant21/shorts-drop/<branch>/<file>.mp4` returns 200, then post.
- Draft a caption (hook question, 1-2 lines of the most surprising facts, 6-8 hashtags) and get the user's OK before posting.