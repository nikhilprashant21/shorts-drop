// Comedy-chain toolkit: one call gives every shots.js the timing helpers, the pill/✗ label and shot builders.
// Usage in videos/<slug>/shots.js:
//   import { chain } from './core/chain.js';
//   export function buildShots() { const c = chain(); c.add(0, 'note', (lt, d, t) => {...}); ...; c.loop(lastLine, drawFn); return c.done(); }
import { ctx, C, W, H, clamp, lerp, seg, eo, eob, line } from './lib.js';
import { L, Le, Wd } from './timing.js';
import * as K from './kit.js';

export function chain(cam = [540, 760]) {
  const S = [];
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  // word time inside line i, relative to that line's shot start (falls back to a fraction of the line)
  const w = (i, word, frac = 0.5) => { try { return Wd(word, i) - cut(i); } catch (e) { return L(i) + (Le(i) - L(i)) * frac - cut(i); } };
  const dur = (i) => Le(i) - cut(i);
  const pop = (lt, a, b = 0.25) => (lt < a ? 0 : eob(seg(lt, a, a + b)));
  const pill = (txt, x, y, sz = 58, bg = C.ink, fg = C.yellow, sc = 1) => { if (sc > 0.08) K.pill(txt, x, y, sz, bg, fg, sc); };
  // frame-one label: white pill, red strike through it, red ✗ BESIDE it (never covering the text)
  const xLabel = (txt, x, y, sz = 64, k = 1) => {
    K.pill(txt, x, y, sz, C.white, C.ink, 1);
    ctx.font = `900 ${sz}px Inter`; const hw = (ctx.measureText(txt).width + sz * 1.1) / 2;
    if (k > 0) line([[x - hw + 10, y + 8], [lerp(x - hw + 10, x + hw - 10, k), y + 8 - 16 * k]], C.red, 11);
    if (k >= 1) K.redX(x + hw + 62, y, 0.24, 1);
  };
  const add = (i, note, draw, o = {}) => S.push({ id: 'S' + String(S.length + 1).padStart(2, '0'), at: o.at ?? cut(i), cam: o.cam || cam, zoom: o.zoom ?? 0.05, note, draw });
  // the last beat: the opening frame again, so the video loops
  const loop = (i, draw) => S.push({ id: 'S' + String(S.length + 1).padStart(2, '0'), at: Le(i) + 0.25, cam, zoom: 0.05, note: 'LOOP: frame one again', draw });
  // a person standing on the floor line gy
  const hero = (x, s = 0.6, o = {}) => K.man({ ...o, x, y: (o.gy ?? 1150) - 620 * s, s, arm: o.arm || K.ARM.down });
  const jit = (t, a) => [Math.sin(t * 47) * a, Math.cos(t * 53) * a * 0.6];
  return { S, cut, w, dur, pop, pill, xLabel, add, loop, hero, jit, done: () => ({ shots: S, cues: [] }) };
}
