#!/usr/bin/env bash
# Build one comedy-chain short from videos/<slug>.  Usage: ./make.sh <slug> [all|voice|check|sheet|render]
# The video folder holds only script.json + shots.js (+ optional thumb.html). Everything else comes from engine/.
set -e
SLUG=$1; STEP=${2:-all}; HERE=$(cd "$(dirname "$0")" && pwd)
B=${EWS_BUILD:-$HOME/ews-build}/$SLUG; V=$HERE/videos/$SLUG
S=$(ls -d /root/.claude/skills/synced/*/faceless-shorts 2>/dev/null | head -1); PY="$S/scripts/py"
export CHROME=${CHROME:-/home/claude/chrome/chrome.sh}
mkdir -p "$B"/{data,renders,review}
cp -r "$HERE/engine/." "$B/"; cp "$V/script.json" "$B/"; cp "$V/shots.js" "$B/src/shots.js"
[ -f "$V/kit_extra.js" ] && cp "$V/kit_extra.js" "$B/src/core/" || true
cd "$B"
if [[ $STEP == all || $STEP == voice ]]; then $PY $S/scripts/voice.py . | tail -1; $PY $S/scripts/words.py . | tail -1; fi
if [[ $STEP == all || $STEP == check || $STEP == sheet ]]; then node tools/capture.mjs check | tail -1; fi
if [[ $STEP == all || $STEP == sheet ]]; then node tools/capture.mjs sheet review/all.jpg 1 10 >/dev/null 2>&1; echo "sheet: $B/review/all.jpg"; fi
if [[ $STEP == all || $STEP == render ]]; then node tools/capture.mjs cues >/dev/null; ~/.faceless-shorts/venv/bin/python tools/mix.py . | tail -1; node tools/capture.mjs video "renders/$SLUG.mp4" | tail -1; echo "video: $B/renders/$SLUG.mp4"; fi
