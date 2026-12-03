---
name: "suspense-story-explainer"
description: "Make a 60-140 s vertical 'In this town…' suspense story short from a short idea: storyline first for approval, then blocky 3D town, AI voice, karaoke captions, all in code."
---

# Suspense Story Explainer ("In This Town…")

A sibling of `/faceless-shorts` and `/pixel-beat-explainer`. Same promise: **everything is code**, $0 — three.js in headless Chrome, local Kokoro voice, local Whisper word timing, numpy sound, ffmpeg. No AI images/video, no credits.

Format reference studied: @rearend_stories (Instagram, "Short animated Roblox stories"). Learn the *format*, never copy their premises, scripts, shots or frames.

| spec | value |
|---|---|
| aspect / res | 9:16, 1080x1920 (render 720x1280 then scale if no GPU) |
| length | 60-155 s (their 5 sampled episodes run 120-156 s); default 75 s |
| look | blocky Roblox-like low-poly people (box head, flat drawn face that changes expression), pastel low-poly town, snow/sun, soft shadows |
| voice | one first-person narrator, calm and slightly ominous; default Kokoro `am_michael` |

## Flow at a glance
short idea → **storyline screen → user approves** → script + shot plan → "Build it?" → generate → QA → deliver.
Never write the script, run the voice or touch code before the storyline is approved.

## 0. Engine: reuse, don't rebuild
- Load `/faceless-shorts` first and follow its section 0 (setup.sh, selftest.sh). All its scripts (voice.py, words.py, estimate.py, new_video.sh, capture.mjs, mix.py) are used unchanged.
- The look is a new faceless-shorts style, `blocky-town`, built from **Tall Tale 3D** (sunny 3D world, always-moving camera) with **Night File 3D** lighting for the dark acts. First time only: create `styles/blocky-town/` per faceless-shorts "Adding a new style" (style-sheet.png, STYLE.md, complete example/), then reuse it forever.
- Kit components to add once: `blockPerson({shirt,pants,hat,hair})` with a canvas-texture face that swaps between `neutral, shocked, scared, crying, smirk, angry` on a word; `townBlock()` (rows of pastel gabled houses, pines, road, fence); `interior()` (bedroom/living room/door); `propMacro()` — the hero object of the premise filling the frame (watch dial, ticket, phone screen, mark on a hand) with a live-updating number; `fadeBlack()`.

## 1. Intake (one message, defaults filled)
Premise idea (or "pitch me 3"), length (75 s), voice, captions style (A or B below), music (built-in suspense bed / none), handle to watermark. "Just go" = defaults. Then go straight to 1b.

## 1b. Storyline first — approval gate (ALWAYS)
When the user gives a short idea (even one line, e.g. "a town where mirrors lie"), do NOT start building. Send ONE storyline screen and wait:

1. **Title:** `In This Town, [premise]!`
2. **Hook options (3):** each the exact words of the first ~5 s, following section 2's formula, with the premise object named. Mark your pick.
3. **The rule & the object:** what the strange rule is, what object makes it visible (watch, ticket, mark…), and the number/detail shown on it.
4. **Narrator:** who "I" is, age, and their personal stake.
5. **Beat sheet with timings** (scaled to the target length):
   - 0-6 s hook
   - 6-25 s world rules (list the 3-5 examples shown on townspeople)
   - 25-40 s "I" enters, personal stake
   - 40-~100 s escalation (2-4 beats: a choice, a secret, a rule bent)
   - countdown climax (what the object shows as it runs out)
   - twist · quiet last line · fade-to-black ending
6. **The twist** in one sentence, and the **moral** for the post caption (in brackets).
7. **Locations & characters** needed, and any new kit pieces they require.

End with: **"Approve this storyline, or tell me what to change?"** and stop. Revise only what they asked and re-show until they approve ("ok", "approved", "go").
If they ask for ideas, first give 3 one-line premises each with its hook line, let them pick, then show this screen.

After approval: write the full narration + caption chunks + shot list (the faceless-shorts plan screen) strictly from the approved storyline, show it, and on "Build it?" → yes, generate. If the user says "just go" when approving, take it straight through to the build without the second stop.

## 2. The hook — the whole skill lives or dies here
Observed in every episode: the hook is **fully stated by ~5 s**, then a hard cut into the story.

**Line formula:** `In this town, [everyone / people who X] [have / get / must] [ONE strange rule or object].` + `[It does Y] / [Win → reward, lose → death].`
Shape examples (write your own): "In this town, everyone is born wearing a watch. It counts down to the exact second you'll die." · "In this town, people drowning in debt play kids' games. Win, they're rich. Lose, they die." · "In this town, you never go into the woods. We call it the Echo. It takes people."

**Three hook types seen across 5 episodes (pick one per story):**
- **Gift/curse object:** everyone has X, and X does Y. ("born wearing a watch… counts down to the second you'll die"; "every kid gets a clay twin, and every hurt goes to the twin instead")
- **Prohibition + named threat:** you never do X until/unless Y, because of a named thing. ("you never open a door after dark until you count the knocks… the Hollow"; "you never go into the woods… the Echo")
- **Game with binary stakes:** a group must do X; win → reward, lose → death.

**Show a concrete example inside the hook.** Right after the rule, one 1-2 s demo makes it real ("fall off your bike…" → the twin gets the scrape; "count the knocks" → close-up of the door). Give the threat a short capitalised name.

**Rules**
1. Literal opening words are always **"In this town"** — it's the series brand; the title repeats it.
2. One rule, one object, stakes that touch life/death or identity. No backstory before 5 s.
3. Numbers and specifics over vagueness: "to the exact second", "52Y 41D 07:42:15".
4. Binary stakes when possible (win/lose, cross/stay, open/don't).
5. The rule must raise a question the viewer needs answered ("what happens at zero?").

**Hook shot grammar (0-6 s)**
- 0.0-1.5 s: wide aerial establishing shot of the town, camera already drifting. For dark/prohibition stories, open on 0.5 s of black with "IN THIS TOWN", then cut to a snowy night street with one warm-lit window.
- 1.5-3 s: camera pushes down toward ONE character on the street.
- 3-5 s: **macro of the premise object** filling the frame, alive (countdown ticking, coins raining, glowing eyes) — shown the instant it's named.
- 5-6 s: reaction close-up or the threat itself, then hard cut to a new location: story starts.
- Cuts every 0.7-1.5 s in the hook; camera never still.

## 2b. Suspense rules (learned the hard way: a story that broke these was rejected)
Studied from full episodes of the reference channel, frame by frame and by audio level:
1. **A hunter, not a mechanism.** Every story has a named threat (the Hollow, the Counter) that is physically coming for the hero tonight and is on screen or heard in most acts. A counter, a tag or a jar alone is not a threat.
2. **Hide the mechanism.** Never show every number or explain the logic. Show symptoms; plant one quiet clue (a painted-over door number); reveal at the twist. If the viewer can solve it before the hero, rewrite. On-screen numbers only when the number IS the scare (a count-along, a tap per flame).
3. **A rule with a loophole the hero must use under pressure**, and a second rule that makes the loophole deadly ("blow out your candle and it counts three" vs "if your candle goes out while it's counting, you go with it"). The hero's impossible choice is the climax.
4. **No lesson in the narration.** The rule must not become an instruction to the audience ("say people's names"). End on a chill or a bittersweet sting ("I'm still here" / "and I hadn't lit it"); the moral lives only in the post caption.
5. **Dark, intimate, close.** Most scenes at night with one light source (a candle, a crack under a door); tight close-ups on scared faces; the threat seen in pieces (feet in the snow, a finger on the glass) before it is seen whole.
6. **Pre-check before showing the storyline:** threat named by 10 s? hero in danger tonight? mechanism hidden? impossible choice? chilling last line? If any answer is no, fix it first.

## 3. Story arc (after the hook)
1. **World rules:** 3-5 quick consequences of the rule shown on other townspeople, each a new prop macro or vignette.
2. **"I" enters:** the narrator's personal stake. Close-ups with drawn-face emotions on the key word.
3. **Escalation:** a choice, a secret, a rule bent. Interiors, door/midnight beats, night lighting.
4. **Countdown climax:** the premise object returns in macro with the number running out; cuts tighten.
5. **Twist:** a reversal that reframes the rule (the kind babysitter was already dead; the extra flame was Dad).
6. **Ending:** a chilling or bittersweet last line, slow push on a symbolic object, hard cut or fade to black (loops into the aerial opener). No moral spoken.

## 4. Script rules
- First person past tense after the hook ("I was eleven when…"), spoken, flowing sentences; ~150 words/min.
- A line is a CUT (1.5-3 s each); hook lines ~1 s.
- Write numbers as spoken. Original premises only. Must match the approved storyline; any change goes back to the user.

## 5. Captions
- Centre of frame (y ≈ 45-55%), heavy rounded open-license display font, white with thick black outline + soft shadow.
- **Style A (default):** 1-3 word chunks (the reference channel often shows just 1-2), the spoken word turns **yellow** (karaoke).
- **Style B (fast):** one word at a time, yellow-gold, slightly smaller.
- Never cover the premise object's number; move captions below it during macros.

## 6. Sound
- **The music carries the tension and must be felt, not a quiet pad.** Measured on the reference: a dark beat with a heavy sub-bass hit every 1.5-2.5 s, nearly as loud as the voice (bass band only ~3-6 dB under the voice peaks), running under every line. Build it in code: half-time 808/sub hits, a minor music-box or piano motif, wind/room ambience, risers into reveals.
- **Sections follow the story:** full beat for hook and rules, thinner for the personal stake, beat cuts out entirely when the threat arrives so every tap/knock lands, heartbeat only during the impossible choice, one deep hit on the twist, beat creeps back for the chilling last line.
- Check it: compare low-band (<180 Hz) RMS of the mix with the voice; if the music is more than ~8 dB under, it is too quiet.
- SFX on words: whoosh on cuts, tick per countdown second, thud on reveals, 0.5 s silence before the twist line.

## 7. Build & QA
Only after the storyline is approved (1b). Then follow faceless-shorts sections 3-5 exactly (plan screen → "Build it?" → voice → words → shots.js → check → cues → mix → contact-sheet QA → render). Extra QA for this style:
- By 5.0 s the full premise is said AND the object has been shown.
- Faces change expression on the right word; no blank faces in close-ups.
- Countdown numbers are consistent with the story's timeline.
- Last frame fades to black; first frame reads as a loop.

## 8. Deliver
MP4, cover frame (the premise macro is the best thumbnail), title `In This Town, [premise]!`, caption with a one-line moral in brackets, hashtags like #inthistown #shortstory #shortstories #animation #suspense. Posting: faceless-shorts 5b (YouTube) or pixel-beat-explainer section 7 (Instagram), only when the user asks and confirms.

## Never
Skip the storyline approval; copy another creator's premise, script or shots; use Roblox's name, logo or assets (the look is generic blocky low-poly); use AI images/video; post without confirmation.