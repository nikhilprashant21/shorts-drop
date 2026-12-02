import * as TL from './timeline.js'; import fs from 'fs';
const ev = { B: TL.B, dur: TL.DUR_BEATS + 0.5, lines: TL.TITLES.map(([b0]) => ({ b: b0, big: true })), labels: TL.LABELS.map(([b0]) => ({ b: b0 })), sting: TL.STING, pop: TL.POP, fire: TL.FIRE, nerve: TL.NERVE, zin: TL.ZOOM_IN, zout: TL.ZOOM_OUT };
fs.writeFileSync('events.json', JSON.stringify(ev));
