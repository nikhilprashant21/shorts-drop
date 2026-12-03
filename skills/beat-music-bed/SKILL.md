---
name: "beat-music-bed"
description: "Add a faint, beat-matched background music bed to a finished short so silent stretches never go dead; detects tempo, key and quiet gaps, keeps the original."
---

# Beat-matched background music bed

Adds a soft, original music bed to ONE finished video (from `D:\Engineers Without Sleep Shorts\NN - Title\` or an upload): it follows the video's own beat and key, rises in quiet stretches and ducks under voice/SFX. The video stream is copied, never re-encoded. Never overwrite or post anything unless asked.

## Steps
1. **Get the script:** stage `D:\Engineers Without Sleep Shorts\_kit\tools\bed.py` (device_stage_files) and run it as is. Don't rewrite it. (If the PC can't be reached, ask the user to open the Claude desktop app.)
2. **Get the video:** stage only the chosen `.mp4` (or use the one just made). Ask which video only if the user didn't say.
3. **Run:** `python3 -I bed.py in.mp4 out.mp4 [--style chiptune|lofi|ambient] [--level -26]` (about 5 s). Defaults: `lofi` for narrated faceless shorts, `ambient` under beat explainers (they already have music).
4. **Check by numbers only:** the script prints bpm, beat_confidence, beat_offset_s, key, quiet_percent. No contact sheets. If beat_confidence < 0.2 (no clear beat, e.g. voice only) it uses 110 BPM aligned to the first scene cut; say so.
5. **Deliver:** send the file and save it next to the original as `<original-name>-bed.mp4` in the same folder (device_commit_files with the SendUserFile fileUuid for big files). Update the tracker only if this version gets posted.
6. One line to the user: tempo, key, how much was quiet, and that they can ask for louder/softer or another style (re-run only the script).

## What the script does (tested 17 Nov 2026 on 102 and 120 BPM videos and a voice-only clip)
- Bed about 26 dB under the content's peak (`--level`); +9 dB in quiet gaps (>= 0.4 s below peak-30 dB) with 0.3 s ramps; ducked up to 60% from the content's own envelope while it plays.
- Tempo snaps to a whole BPM when within 0.35; beat grid aligned to the kick drums (< 150 Hz), about 10 ms accuracy; key from a long-window chroma (80-1000 Hz) matched to major/minor profiles; chords i-VI-III-VII of the (relative) minor.
- 0.5 s fade-in, 1 s fade-out, peak about -1 dBFS, AAC 192k, `-c:v copy`. All music generated in code (no samples, no copyrighted tracks).

## Tuning on request
- "Louder/softer": change `--level` by 3-4 dB and re-run.
- "Different vibe": `--style lofi` (warmer) or `ambient` (pads only, no plucks).
- If the BPM comes out half or double, force it (set `bpm=` after detection in a working copy) and re-run.