---
name: "divya-katha-shorts"
description: "Make Hindi devotional / moral-story / motivation Reels and Shorts fully in code: divine kathas, shloka-chaupai meanings, good-deed stories, Hindi AI voice, Devanagari karaoke captions, premium 2.5D/3D animation."
---

# Divya Katha Shorts (हिंदी)

A sibling of `/faceless-shorts`, `/pixel-beat-explainer` and `/suspense-story-explainer`, for Hindi spiritual storytelling:
divine stories (पौराणिक कथा), line-by-line meaning of chalisa / chaupai / shloka, real good-deed stories (नेकी), and
motivation with a mythic parallel. Same promise: **everything is code**, $0: canvas + three.js in headless Chrome,
local Hindi voice, local Whisper timing, numpy music, ffmpeg. No AI images or video, no credits.

Format reference studied: @ek.kathakaar (Instagram, "Ancient Wisdom. Modern Perspective."): flat 2D cartoon Hanuman/Ram,
saffron-brown sunburst backgrounds, gold Devanagari title plaques, word-meaning cards (`सुर लोक = स्वर्ग`), Hindi karaoke
captions. Learn the *format*; never copy its character designs, scripts or frames. **Our bar is clearly higher animation
quality** (section 4). Default handle on the end card: `@ek.kathakaar` (confirm once).

| spec | value |
|---|---|
| aspect / res | 9:16, 1080x1920, 30 fps with motion blur (section 4) |
| length | 30-60 s; default 45 s (~110-130 Hindi words) |
| language | Hindi in Devanagari; Sanskrit/Awadhi verse shown as-is, then explained in simple Hindi |
| projects | `~/divya-katha/<short-name>/`; shared engine in `~/divya-katha/engine/` |

## Formats
| format | what it is | shape |
|---|---|---|
| **Chaupai Arth** `arth` | one verse line → word meanings → the story behind it → today's lesson | verse plaque, word cards, story vignette, सीख card |
| **Katha** `katha` | a complete short divine story with a moral (Hanuman, Ram, Krishna, Shiva, Ganesh, Prahlad, Dhruv, Sudama, Shabari…) | hook, 3-5 story beats, twist/miracle, moral that loops to the hook |
| **Neki** `neki` | a good-deed / kindness story (true and sourced, or clearly told as a parable) | ordinary hero, small act, ripple effect, one-line दर्शन |
| **Prerna** `prerna` | motivation: a modern struggle answered by a scripture moment (Gita, Ramayan, Chanakya…) | relatable pain, "ab suno…" mythic scene, practical takeaway |
| **Series** `din-N` | a numbered daily series ("दिन 1 · बजरंग बाण") | same template every day, episode number on the plaque |

## Visual styles
| style | look |
|---|---|
| **Chitra Katha 2.5D** `chitra` (flagship) | painted cut-out puppets in 6-8 parallax depth planes, warm temple light, god rays, bloom on gold, petals and embers, camera that dollies through the layers |
| **Mandir 3D** `mandir` | three.js toon-shaded 3D world (temple steps, forest ashram, Lanka sea, Kailash snow), stylised characters with soft rim light and volumetric haze; based on faceless-shorts **Tall Tale 3D** / **Deep Dive 3D** engines |
| **Diya Shloka** `diya` | minimal, cinematic verse card: dark background, single diya light source, gold embossed Devanagari, slow light sweeps; for quotes, Gita shlokas, motivation |

Pick: verse meaning → `chitra` (or `diya` for a pure shloka); full story → `chitra` or `mandir`; motivation → `diya` or `chitra`. Ask once if unclear.

## 0. Engine: reuse, then extend once
1. Load `/faceless-shorts` and follow its section 0 (setup.sh, selftest.sh). Reuse capture.mjs, mix.py, new_video.sh unchanged.
2. **First use only, build `~/divya-katha/engine/`** (never edit files inside other skills' folders):
   - `voice_hi.py`: copy of faceless-shorts voice.py with `--lang hi`. Kokoro v1.0 Hindi voices: `hf_alpha`, `hf_beta` (female), `hm_omega`, `hm_psi` (male); default `hm_omega`, speed 0.92 (devotional pacing). Speak each sentence in one pass, insert 250-400 ms after `।` and 600 ms between verse and explanation. Test 2 voices on one real line and let the user pick by ear.
   - Optional better voice (ask first; ~2-3 GB, slower): AI4Bharat **Indic Parler-TTS** (Apache-2.0) running locally, with a text description like "a warm, calm, deep male storyteller voice, slow pace, clear audio". If it fails to install, fall back to Kokoro silently and say so in one line.
   - `words_hi.py`: faster-whisper **multilingual `small`** (not `small.en`), `language='hi'`, `initial_prompt` = the script text. Whisper's Hindi spelling will drift, so **align, don't trust**: normalize both sides (strip nukta/chandrabindu variants, punctuation), sequence-align script words to Whisper words with difflib, take matched times, and interpolate unmatched words by character count inside the line's exact window from voice_hi.py. Output the same `data/words.json` schema as faceless-shorts.
   - Own-recording mode works the same way (`words_hi.py <proj> --audio their.m4a`). Strongly offer it: a real human Hindi voice is the single biggest quality lift for this niche.
3. **First use only, create each style** as `~/divya-katha/engine/styles/<style>/` with `style-sheet.png`, `STYLE.md`, and a complete `example/` (copy faceless-shorts Inside Out's tools/, index.html, main.js, core/{lib,timing,captions}.js; for `mandir` copy from Tall Tale 3D). Render the style sheet, look at it, show it to the user, and only then make the first video.

## 1. Intake (ONE message, defaults filled)
Format + topic (or "pitch me 3"; or "next episode of the series"), style, length (45 s), voice (AI `hm_omega` · AI female `hf_alpha` · Indic Parler · own recording), captions (Devanagari karaoke, default · Hinglish roman · none), music (code-made bed, default · none · their royalty-free file), handle. "Bas shuru karo" / "just go" = defaults.

## 2. The plan (ONE screen, then wait)
Title (Hindi + an English SEO line) · full narration, one line per cut, with caption chunks marking the highlighted word (`*हनुमान | जी ने | *समुद्र | लांघा`) · shot list (what we see, what moves, which word it lands on) · verse text with its exact source · facts/sources · new kit components. Ask **"बनाऊँ? (Build it?)"** and wait.

**Script rules (Hindi).**
- Speak like a dadi/nana telling a story to a grandchild, or a calm guru: warm, simple, flowing, everyday Hindi ("तो सुनिए…", "और फिर…", "लेकिन यहाँ एक बात समझिए…"). Avoid heavy Sanskritised Hindi in the explanation; keep the verse itself exact.
- Hook in the first 2 s, as a question or surprise: "रोज़ पढ़ते हो? पर पहली लाइन का मतलब जानते हो?" Then escalation, the moment of divine grace or the twist, and a one-line सीख that loops back to the hook. End with a soft CTA ("जय श्री राम 🙏 · अगला भाग कल") never begging.
- A line is a CUT: split sentences at natural pauses so the picture changes every 1.5-3.5 s. Write numbers in words ("सात"). Read aloud in your head; if it sounds like captions, rewrite.
- **Accuracy and reverence (non-negotiable):** every verse is checked word-for-word against an authoritative edition (Gita Press Gorakhpur, or the critical edition for Gita/Valmiki) and cited in `script.json` "sources" (text, kand/adhyay, chaupai/shloka number). If a story is a folk or regional version, say so ("लोक कथा के अनुसार…"). No invented miracles presented as scripture, no medical or money promises ("यह पढ़ो, बीमारी ठीक"), nothing that mocks or ranks other faiths or sects, nothing political. Neki stories: real ones need a reliable source and no private person's identifying details; otherwise tell it as a parable ("एक गाँव में…").
- Original writing only.

## 3. Build
1. `bash <faceless-shorts>/scripts/new_video.sh` pattern: copy `~/divya-katha/engine/styles/<style>/example/` to `~/divya-katha/<short-name>/`.
2. `script.json` (lines, caps, gaps, verse blocks, sources).
3. `voice_hi.py <proj>` → `words_hi.py <proj>` (or `--audio`, or faceless-shorts `estimate.py` for captions-only).
4. `src/shots.js`: one shot per line, placed with `cut(i)`, reveals on words with `Wd('शब्द', line)`.
5. `node tools/capture.mjs check` → `cues` → `mix.py` → QA → `video renders/<name>.mp4`.

## 4. Animation quality bar (what makes us better than the reference)
The reference is mostly static cut-outs with zooms. Ours must feel *animated*:
- **Rigged puppets, not stickers.** Every character is a bone rig (hip, chest, neck, head, upper/lower arms, hands, tail, dupatta/angavastram, crown jewels). Idle is never still: breathing (chest 1-2 %, 3.5 s cycle), blink every 2.5-5 s with a random double-blink, eye darts toward whatever matters, subtle head tilt.
- **Secondary motion with springs**: tail, dupatta, hair, garlands, flags and leaves follow their parent with a damped spring (`spring(k=120, d=14)`), so every move has follow-through.
- **Acting poses on words**: anticipation (small counter-move 4-6 frames) → action → overshoot → settle. No linear easing anywhere; use easeOutBack / easeInOutCubic / springs.
- **Lip-flap** when a character speaks in first person, driven by voice RMS (3 mouth shapes), so dialogue looks alive.
- **Depth**: 6-8 parallax planes with real camera moves (dolly, crane, slow orbit in 3D); far planes get gaussian blur (fake depth of field) and atmospheric haze; foreground leaves or temple pillars occasionally pass in front of the lens.
- **Divine light**: god rays (radial blur from the light source), soft bloom on gold and halos, an animated halo shader (slow rotating rays + shimmer) for deities, diya and torch light that flickers and actually lights nearby surfaces (multiply/add light layers).
- **Particles everywhere but quiet**: marigold/rose petals, floating embers, dust motes in light shafts, fireflies at night, water ripples, incense smoke curls (curl-noise).
- **Motion blur**: render each output frame as 4-6 sub-frames and average (capture.mjs `SUBFRAMES=5`; add it to the engine copy). This alone makes motion look cinema-smooth.
- **Texture, not flat vector**: subtle paper/canvas grain overlay, painted gradients with soft shading and a rim light on characters, a gentle vignette.
- **Transitions with meaning**: diya-flame wipe, petal burst, scroll unroll, light flash on a miracle, match cuts (Hanuman's leap → cut on the same motion to the ocean). No generic slides.
- **Typography**: gold embossed Devanagari plaques with a shine sweep on entry; word-meaning cards (`शब्द = अर्थ`) that unfold like a scroll. Fonts (all OFL, bundle in `fonts/`): titles **Rozha One** or **Tiro Devanagari Hindi**; captions **Mukta ExtraBold** or **Noto Sans Devanagari Black** with a 10-12 px dark stroke and soft shadow. Load with FontFace and `await document.fonts.ready` before the first frame.
- **Devanagari captions**: 1-3 words, split only at spaces (never inside a conjunct or matra), exactly one highlighted word in saffron-gold (#FFB400), the rest cream white; extra 18 % line height so matras and the shirorekha never clip; on the spoken word.
- **Iconography right**: Hanuman (saffron/orange, gada, crown, tail), Ram (blue-green skin, bow, pitambar), Sita, Lakshman, Krishna (blue, flute, peacock feather), Shiva (ash-blue, trishul, crescent, Ganga), Ganesh (modak, mouse). Deities are drawn with dignity: no slapstick, no injury, no distorted faces; feet never pointed at the viewer in worship scenes. Our designs are our own, not the reference channel's.

**Palette** (chitra/mandir): saffron #F28C28, deep vermilion #B3261E, temple gold #E8B04B, sandal cream #F6E7C8, night indigo #1E1B4B, peepal green #3F7D3A, ink brown #3B2414.

**Safe zones (Reels/Shorts UI)**: keep captions and plaques inside x 80-940, y 220-1500; nothing important in the bottom 380 px or the right 140 px.

## 5. Sound
Code-made, quiet under the voice (voice peaks −14 LUFS-ish, music 18-22 dB below):
tanpura drone on Sa-Pa (numpy saw + jawari buzz + slow pluck cycle), a sparse bansuri-like sine melody in a raag that fits the mood (Bhairav for dawn/devotion, Yaman for calm stories, Bhoopali for hopeful endings), temple bell on reveals, soft manjira on cuts, a shankh swell on the miracle or the title. Use `/beat-music-bed` afterwards if silent gaps feel dead.

## 6. QA: never show a frame you haven't looked at
faceless-shorts section 4 applies in full, plus:
- Every frame: is something moving (breath, particles, light)? A fully frozen frame is a bug.
- Verse text spelled exactly as the cited edition; captions match the audio; no clipped matras.
- Iconography and reverence checklist above; no anachronisms (no modern objects in a Treta-yug scene unless it's a Prerna "today" scene).
- Read the motion: anticipation and overshoot visible on key poses; springs settle; no jitter.
- Watch the whole MP4 at 1x once, on the contact sheet and in full, and listen for the Hindi pronunciation of names (Kokoro sometimes mangles them: respell phonetically in the voice text only, e.g. `हनुमान` → `हनूमान` if needed).
Tell the user what you caught and fixed.

## 7. Deliver
Open the MP4. Also give: share copy if > 35 MB (faceless-shorts ffmpeg line), best cover frame (a plaque + deity face frame), a Hindi title, a Hindi caption with the verse source, an English SEO line, and 6-10 hashtags (mix Hindi and English: #हनुमानचालीसा #JaiShriRam #SanatanDharma #HindiStory #Motivation…). Offer one round of precise changes; re-render only what changed.

## 8. Publish (only when the user asks, and confirm first)
- YouTube: follow faceless-shorts section 5b (Zapier), with `default_language: "hi"`, category Education 27 (or People & Blogs 22), `made_for_kids: false`.
- Instagram: follow `/pixel-beat-explainer`'s Windsor Instagram flow.
Confirm caption, title and visibility before posting to the user's real channel.

## Never
Generate images or video with AI; misquote scripture or present folk tales as scripture; mock any deity, faith or community; make health/wealth guarantees; copy another creator's art, script or frames; spend money or credits; post anywhere without the user asking and confirming; ship a frame you haven't looked at.