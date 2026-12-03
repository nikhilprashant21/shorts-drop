// HOW TO STOP LOSING MY KEYS: comedy chain. Engine: ews-chains.
import { ctx, C, W, clamp, lerp, seg, eo, eio, eob, line, fillAll, circle, rr } from './core/lib.js';
import * as K from './core/kit.js';
import * as P from './core/props.js';
import { chain } from './core/chain.js';

export function buildShots() {
  const c = chain(), { add, w, pop, pill, xLabel, hero } = c, GY = 1150;
  const front = (o = {}) => { P.sky(o.night ? P.P.night : '#BFE3F2', GY, P.P.grass); if (o.night) P.moon(880, 260, 60); rr(-20, 260, 1120, 890, 4); K.inkF('#E8C9A0', 8); P.door(540, GY, 1.3, o); };
  const pockets = (x, t, s = 0.6) => { hero(x, s, { arm: K.ARM.hip, mouth: 'o', brow: 1, look: Math.sin(t * 6) > 0 ? 1 : -1 }); };
  const opener = (lt, t) => { front(); pockets(200, t); xLabel('KEYS', 420, 200); };
  add(0, 'FRAME ONE: him locked out, patting his pockets at his front door, KEYS struck ✗; the lock becomes a keypad on "keypad"', (lt, d, t) => { const kp = lt > w(0, 'keypad', 0.4) - 0.1; front({ keypad: kp }); pockets(200, t); if (!kp) xLabel('KEYS', 420, 200); else pill('A KEYPAD', 420, 200, 62, C.ink, C.yellow, 1); });
  add(1, 'him squinting at the keypad; on "door" the code 1234 is scrawled across the door in marker', (lt, d, t) => { const k = lt > w(1, 'door', 0.3) - 0.2; front({ keypad: true, code: k ? '1234' : null }); hero(200, 0.6, { arm: K.ARM.point, mouth: 'flat', brow: 1 }); P.txt('????', 790, 660, 46, C.red); pill(k ? 'WRITTEN ON THE DOOR' : 'FORGOT THE CODE', 420, 200, 52, k ? C.ink : C.red, k ? C.yellow : C.white, 1); });
  add(2, 'a masked burglar reads the code and walks off with his TV', (lt, d, t) => { front({ keypad: true, code: '1234' }); const x = lerp(800, 1250, eio(seg(lt, 0.9, c.dur(2) + 0.2))); hero(x, 0.6, { arm: K.ARM.point, mouth: 'grin' }); P.mask(x, GY, 0.6); P.tv(x + 40, 760, 0.45, 0, t); pill('BURGLED', 420, 200, 66, C.red, C.white, pop(lt, w(2, 'burgled', 0.3) - 0.2)); });
  add(3, 'a security guard in a cap stands at the door', (lt, d, t) => { front({ keypad: true, code: '1234' }); const g = pop(lt, 0.2); hero(830, 0.62 * g + 0.0001, { mouth: 'flat', frown: 1 }); if (g > 0.5) P.cap(830, GY, 0.62); pill('A SECURITY GUARD', 420, 200, 54, C.ink, C.yellow, pop(lt, w(3, 'guard', 0.3) - 0.3)); });
  add(4, 'night: a little cabin rises in the garden for the guard', (lt, d, t) => { P.sky(P.P.night, GY, '#3E5A3A'); P.moon(880, 260, 60); rr(-200, 300, 520, 850, 4); K.inkF('#C9A880', 8); P.cabin(700, GY, 1.3, eo(seg(lt, 0.3, w(4, 'cabin', 0.5) + 0.2))); hero(260, 0.55, { mouth: 'flat' }); P.cap(260, GY, 0.55); pill('A CABIN', 540, 200, 64, C.ink, C.yellow, pop(lt, w(4, 'cabin', 0.3) - 0.2)); });
  add(5, 'one shiny key handed over to the guard', (lt, d, t) => { P.sky('#BFE3F2', GY, P.P.grass); P.cabin(800, GY, 1.0, 1); hero(220, 0.58, { arm: K.ARM.point, mouth: 'grin' }); hero(560, 0.58, { mouth: 'grin' }); P.cap(560, GY, 0.58); const k = eob(seg(lt, 0.2, 0.7)); ctx.save(); ctx.globalAlpha = 0.5 * k; circle(390, 560, 110, '#FFF2A8'); ctx.restore(); P.key(390, 560, 1.2 * k, -0.4); pill('A KEY', 420, 200, 66, C.ink, C.yellow, pop(lt, w(5, 'key', 0.3) - 0.2)); });
  add(6, 'the guard patting his pockets at the locked cabin door; KEYS struck again', (lt, d, t) => { P.sky('#BFE3F2', GY, P.P.grass); P.cabin(760, GY, 1.3, 1); pockets(330, t, 0.6); P.cap(330, GY, 0.6); xLabel('KEYS', 420, 200, 64, eo(seg(lt, 0.2, 0.6))); });
  c.loop(6, (lt, d, t) => opener(lt, t));
  return c.done();
}
