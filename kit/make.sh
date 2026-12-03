#!/bin/bash
# usage: kit/make.sh episodes/NN-slug [port] [shots|full]
#   shots: render the episode.json "shots" times into sheet.jpg (fast check)
#   full : music + 4 parallel render chunks + mux -> final.mp4 and final_sheet.jpg
set -e
EPD=$(realpath "$1"); PORT=${2:-8150}; MODE=${3:-full}
KIT=$(dirname "$(realpath "$0")"); NAME=$(basename "$EPD")
BD=${EB_BUILD:-/tmp/ebbuild}/$NAME; mkdir -p "$BD/tex" "$BD/out"; cd "$BD"
cp "$KIT"/{index.html,start.js,common.js,theme.js,tail.js,render.mjs,shots.mjs,tex.cjs,engine.py,sheet.py} .
cp -r "$EPD"/. .
[ -e node_modules ] || ln -s "${EB_NODE_MODULES:-/home/claude/coins/node_modules}" node_modules
node tex.cjs >/dev/null
python3 events.py
cat start.js common.js screen.js theme.js tail.js > scene.js
pkill -f "http.server $PORT" 2>/dev/null || true
(nohup python3 -m http.server "$PORT" >/dev/null 2>&1 &); sleep 1
if [ "$MODE" = shots ]; then
  rm -f shot_*.jpg; PORT=$PORT node shots.mjs $(python3 -c "import json;print(' '.join(map(str,json.load(open('episode.json')).get('shots',[2,12,24,36,48,56]))))") | grep -iE "err|console" || true
  python3 sheet.py shots; echo "$BD/sheet.jpg"; exit 0
fi
python3 arr.py
rm -f out/*.mp4; for c in 0 1 2 3; do PORT=$PORT node render.mjs $c > r$c.log 2>&1 & done; wait
printf "file 'out/c0.mp4'\nfile 'out/c1.mp4'\nfile 'out/c2.mp4'\nfile 'out/c3.mp4'\n" > list.txt
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy video.mp4
ffmpeg -v error -y -i video.mp4 -i music.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -af "lowpass=f=15000,volume=0.85,alimiter=limit=0.85:level=disabled" -shortest final.mp4
python3 sheet.py final; echo "$BD/final.mp4"
