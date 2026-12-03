// Inside Out engine: the COMPONENT ZOO. Every reusable thing on screen lives here.
// All functions draw immediately with the shared ctx, in 1080x1920 canvas pixels unless a scale is given.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll , eo as eo_, eob as eob_ } from './lib.js';
const eo = eo_, eob = eob_;

// ═════════════════════════ PROPS ═════════════════════════
/** a piece of gum (pill shape). s = scale (1 = 80x52 px) */
export function gum(x, y, s, rot = 0, sx = 1, sy = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * sx, s * sy);
  rr(-40, -26, 80, 52, 24); ctx.fillStyle = C.gum; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.gumEdge; ctx.stroke();
  ell(-14, -11, 14, 6, C.white, -0.3);
  circle(14, 8, 4, '#E2DCD0'); circle(24, -4, 3, '#E2DCD0'); circle(-4, 10, 3, '#E2DCD0');
  ctx.restore();
}

/** the J-shaped stomach (flat, pink, highlight). s = scale; pulse 0..1 swells it */
function stomachPath() {
  ctx.beginPath(); ctx.moveTo(-30, -110);
  ctx.bezierCurveTo(-30, -40, -120, -20, -100, 50);
  ctx.bezierCurveTo(-80, 120, 40, 120, 90, 60);
  ctx.bezierCurveTo(120, 25, 110, -10, 95, -20);
}
export function stomach(x, y, s, pulse = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  stomachPath(); ctx.strokeStyle = C.pinkDark; ctx.lineWidth = 92 + pulse * 14; ctx.stroke();
  stomachPath(); ctx.strokeStyle = C.pink; ctx.lineWidth = 80 + pulse * 14; ctx.stroke();
  ctx.save(); ctx.translate(-8, -8); stomachPath(); ctx.strokeStyle = C.pinkLight; ctx.globalAlpha = 0.7; ctx.lineWidth = 22; ctx.stroke(); ctx.restore();
  ctx.restore();
}
/** the stomach's top opening in local units (where the esophagus joins), for a stomach drawn at (x, y, s) */
export const stomachTop = (x, y, s) => [x - 30 * s, y - 110 * s];

/** flat heart icon. beat 0..1 scales it up */
export function heart(x, y, s, beat = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + beat * 0.12), s * (1 + beat * 0.12));
  const p = () => { ctx.beginPath(); ctx.moveTo(0, 70); ctx.bezierCurveTo(-150, -20, -90, -130, 0, -60); ctx.bezierCurveTo(90, -130, 150, -20, 0, 70); };
  p(); ctx.fillStyle = C.pinkDark; ctx.fill(); ctx.save(); ctx.translate(-6, -6); ctx.scale(0.92, 0.92); p(); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
  ell(-48, -52, 22, 12, C.pinkLight, -0.6);
  ctx.restore();
}

/** stopwatch. ang = hand angle in radians */
export function stopwatch(x, y, s, ang) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-40, -330, 80, 60, 14); ctx.fillStyle = C.watch; ctx.fill();
  ctx.save(); ctx.rotate(0.75); rr(-22, -300, 44, 46, 10); ctx.fill(); ctx.restore();
  circle(0, 0, 280, C.watch); circle(0, 0, 240, C.white);
  for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i * Math.PI / 6); rr(-6, -226, 12, i % 3 === 0 ? 44 : 26, 6); ctx.fillStyle = C.watch; ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.rotate(ang); rr(-9, -200, 18, 220, 9); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
  circle(0, 0, 24, C.watch);
  ctx.restore();
}

/** tear-off calendar card: big number + word under it. Card is 600x680 at s = 1 */
export function calendar(x, y, s, big, small, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-300, -340, 600, 680, 46); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-300, -340, 600, 170, [46, 46, 0, 0]); ctx.fillStyle = C.red; ctx.fill(); ctx.lineWidth = 10; ctx.stroke();
  for (const bx of [-150, 150]) { rr(bx - 18, -390, 36, 100, 18); ctx.fillStyle = C.ink; ctx.fill(); }
  ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = '900 330px Inter'; ctx.fillText(big, 0, 170);
  ctx.font = '900 92px Inter'; ctx.letterSpacing = '4px'; ctx.fillText(small, 0, 285); ctx.letterSpacing = '0px';
  ctx.restore();
}

// ═════════════════════════ GRAPHICS ═════════════════════════
/** dark rounded label ("GUM BASE"). sc animates the pop */
export function pill(text, x, y, size, bg = C.ink, fg = C.white, sc = 1) {
  if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.font = `900 ${size}px Inter`; ctx.letterSpacing = '2px';
  const w = ctx.measureText(text).width + size * 1.1, h = size * 1.6;
  rr(-w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = bg; ctx.fill();
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, size * 0.05);
  ctx.letterSpacing = '0px'; ctx.restore();
}
/** label with a pointer line down to a target point */
export function tag(text, x, y, tx, ty, size = 60, sc = 1) {
  if (sc <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(sc); line([[x, y], [tx, ty]], C.ink, 8); ctx.restore();
  pill(text, x, y, size, C.ink, C.white, sc);
}
/** the danger X (red, ink outline). a = alpha */
export function redX(x, y, s, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a; ctx.lineCap = 'round';
  for (const [w, c] of [[96, C.ink], [72, C.red]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(-230, -230); ctx.lineTo(230, 230); ctx.moveTo(230, -230); ctx.lineTo(-230, 230); ctx.stroke(); }
  ctx.restore();
}
/** flat red arrow pointing along ang (radians). len in px */
export function arrow(x, y, len, ang = 0, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalAlpha = a;
  ctx.beginPath(); ctx.moveTo(-len / 2, -28); ctx.lineTo(len / 2 - 110, -28); ctx.lineTo(len / 2 - 110, -80); ctx.lineTo(len / 2, 0);
  ctx.lineTo(len / 2 - 110, 80); ctx.lineTo(len / 2 - 110, 28); ctx.lineTo(-len / 2, 28); ctx.closePath(); ctx.fillStyle = C.red; ctx.fill();
  ctx.restore();
}
/** red warning triangle with "!" */
export function warning(x, y, s) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -130); ctx.lineTo(140, 110); ctx.lineTo(-140, 110); ctx.closePath();
  ctx.lineJoin = 'round'; ctx.lineWidth = 40; ctx.strokeStyle = C.red; ctx.stroke(); ctx.fillStyle = C.red; ctx.fill();
  rr(-14, -60, 28, 110, 14); ctx.fillStyle = C.white; ctx.fill(); circle(0, 82, 17, C.white);
  ctx.restore();
}
/** "enzyme" chomper: pink pac-man. open = mouth angle (rad), flip = face left */
export function chomper(x, y, r, open, flip) {
  ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, open, TAU - open); ctx.closePath(); ctx.fillStyle = C.pink; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = C.pinkDark; ctx.stroke(); circle(r * 0.15, -r * 0.5, r * 0.13, C.ink);
  ctx.restore();
}
/** impact burst (yellow rays) */
export function burst(x, y, s, a) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.strokeStyle = C.yellow; ctx.lineCap = 'round'; ctx.lineWidth = 12;
  for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 30 * s, Math.sin(an) * 30 * s); ctx.lineTo(Math.cos(an) * 80 * s, Math.sin(an) * 80 * s); ctx.stroke(); }
  ctx.restore();
}
/** horizontal speed lines trailing left of (x, y) */
export function speedLines(x, y, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 5; i++) line([[x - 80 - i * 20, y - 60 + i * 30], [x - 260 - i * 40, y - 60 + i * 30]], C.ink, 10); ctx.restore();
}
/** three "shock" strokes around a point (head reaction) */
export function shockLines(x, y, r, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  for (const an of [-2.4, -Math.PI / 2, -0.75]) line([[x + Math.cos(an) * r, y + Math.sin(an) * r], [x + Math.cos(an) * (r + 70), y + Math.sin(an) * (r + 70)]], C.ink, 14);
  ctx.restore();
}

// ═════════════════════════ BACKGROUNDS ═════════════════════════
/** (A) real world: a simple room with a window, framed picture, plant and floor */
export function room() {
  fillAll(C.bg);
  ctx.fillStyle = C.floor; ctx.fillRect(-300, 1560, W + 600, 700);
  rr(600, 230, 360, 440, 22); ctx.fillStyle = C.white; ctx.fill();
  rr(622, 252, 316, 396, 12); ctx.fillStyle = C.sky; ctx.fill();
  ell(720, 360, 70, 30, C.white); ell(770, 345, 50, 34, C.white);
  ctx.fillStyle = C.white; ctx.fillRect(772, 252, 14, 396); ctx.fillRect(622, 442, 316, 14);
  rr(110, 330, 200, 150, 10); ctx.fillStyle = C.ink; ctx.fill(); rr(124, 344, 172, 122, 4); ctx.fillStyle = '#F7D88A'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(124, 466); ctx.lineTo(190, 390); ctx.lineTo(240, 440); ctx.lineTo(270, 410); ctx.lineTo(296, 466); ctx.fillStyle = '#E0956B'; ctx.fill();
  for (const [x, y, r] of [[130, 1170, -0.5], [170, 1140, 0], [210, 1170, 0.5], [150, 1110, -0.2], [195, 1105, 0.25]]) ell(x, y, 26, 62, C.leaf, r);
  rr(110, 1200, 120, 130, 14); ctx.fillStyle = C.pot; ctx.fill();
}
/** (B) x-ray: navy film with a cyan grid (no scan line) */
export function xray(t) {
  fillAll(C.navy);
  ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.07; ctx.lineWidth = 2;
  for (let x = 0; x <= W; x += 90) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x, H + 300); ctx.stroke(); }
  for (let y = 0; y <= H; y += 90) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
  ctx.globalAlpha = 1; // scan line removed (owner preference)
}
/** (C) inside the stomach: wobbling pink wall, folds, acid pool (acid = 0..1 strength), rising bubbles */
export function insideStomach(t, acid = 1) {
  fillAll(C.stomachBg);
  for (let i = 0; i < 7; i++) circle(rnd(i) * W + Math.sin(t + i) * 20, rnd(i + 9) * H + Math.cos(t * 0.8 + i) * 20, 120 + rnd(i + 3) * 140, C.stomachBgDark);
  ctx.beginPath();
  for (let a = 0; a <= TAU + 0.01; a += 0.05) {
    const r = 1 + 0.035 * Math.sin(3 * a + t * 2) + 0.02 * Math.sin(5 * a - t * 3);
    const x = 540 + 480 * r * Math.cos(a), y = 880 + 660 * r * Math.sin(a); a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath(); ctx.fillStyle = C.pink; ctx.fill();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = C.stomachFold; ctx.lineWidth = 20; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const y0 = 360 + i * 120; ctx.beginPath(); for (let x = 80; x <= 1000; x += 20) { const y = y0 + Math.sin(x * 0.012 + t * 1.5 + i) * 26; x === 80 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
  if (acid > 0) {
    ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 1180 + Math.sin(x * 0.015 + t * 3) * 18); ctx.lineTo(W, H); ctx.closePath();
    ctx.fillStyle = C.yellow; ctx.globalAlpha = 0.55 * acid; ctx.fill(); ctx.globalAlpha = 1;
    for (let i = 0; i < 16; i++) {
      const ph = (t * 0.6 + rnd(i)) % 1; ctx.globalAlpha = 0.85 * (1 - ph) * acid;
      ctx.beginPath(); ctx.arc(120 + rnd(i + 20) * 840 + Math.sin(t * 3 + i) * 12, 1400 - ph * 700, 10 + rnd(i + 5) * 18, 0, TAU);
      ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

// ═════════════════════════ INTESTINE ═════════════════════════
/** serpentine gut path (5 rows) filling the upper screen; returns { pts, at(u) -> [x, y, angle], draw() } */
export function makeGut({ L = 210, R = 870, r = 100, y0 = 320, rows = 5 } = {}) {
  const pts = [];
  for (let y = y0 - 260; y < y0; y += 8) pts.push([L, y]);
  for (let row = 0; row < rows; row++) {
    const y = y0 + row * 2 * r, ltr = row % 2 === 0;
    for (let i = 0; i <= 60; i++) pts.push([ltr ? lerp(L, R, i / 60) : lerp(R, L, i / 60), y]);
    if (row < rows - 1) { const cy = y + r; for (let i = 1; i <= 24; i++) { const k = i / 24, a = ltr ? -Math.PI / 2 + k * Math.PI : -Math.PI / 2 - k * Math.PI; pts.push([(ltr ? R : L) + r * Math.cos(a), cy + r * Math.sin(a)]); } }
  }
  const last = pts[pts.length - 1]; for (let x = last[0]; x < 1250; x += 10) pts.push([x, last[1]]);
  const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const len = cum[cum.length - 1];
  const at = (u) => { const d = clamp(u) * len; let i = 1; while (i < cum.length - 1 && cum[i] < d) i++; const a = pts[i - 1], b = pts[i], k = (d - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
  const draw = () => {
    const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const q of pts) ctx.lineTo(q[0], q[1]); };
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    path(); ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.25; ctx.lineWidth = 112; ctx.stroke(); ctx.globalAlpha = 1;
    path(); ctx.strokeStyle = C.pinkDark; ctx.lineWidth = 92; ctx.stroke();
    path(); ctx.strokeStyle = C.pink; ctx.lineWidth = 76; ctx.stroke();
    path(); ctx.strokeStyle = C.pinkLight; ctx.globalAlpha = 0.6; ctx.lineWidth = 22; ctx.stroke(); ctx.globalAlpha = 1;
  };
  return { pts, at, draw };
}
/** a straight gut segment across the screen at y (close-up). Returns nothing; draw blockages on top */
export function gutTube(y, t = 0, width = 300) {
  const tube = () => { ctx.beginPath(); for (let x = -150; x <= 1230; x += 20) { const yy = y + Math.sin(x * 0.006 + t * 0.5) * 20; x === -150 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } };
  ctx.lineCap = 'round';
  tube(); ctx.strokeStyle = C.pinkDark; ctx.lineWidth = width + 30; ctx.stroke();
  tube(); ctx.strokeStyle = C.pink; ctx.lineWidth = width; ctx.stroke();
  tube(); ctx.strokeStyle = C.pinkLight; ctx.globalAlpha = 0.5; ctx.lineWidth = width * 0.2; ctx.stroke(); ctx.globalAlpha = 1;
}

// ═════════════════════════ CHARACTER ═════════════════════════
// One hero: flat man, blue tee, navy pants. Origin = chest centre; at s = 1 he is ~950 px tall (head top -480, feet +620).
// Arm poses are elbow/hand points for the RIGHT arm (the left mirrors). Blend them with armPose(a, b, t).
export const ARM = {
  down: { e: [172, 0], h: [176, 138] },
  mouth: { e: [220, -50], h: [58, -262] },     // hand at the mouth (eating, gasp)
  point: { e: [240, -90], h: [205, -300] },    // index finger up (pass finger: angle)
  wave: { e: [250, -120], h: [300, -330] },
  hip: { e: [250, 20], h: [150, 110] },
};
export const armPose = (a, b, t) => ({ e: [lerp(a.e[0], b.e[0], t), lerp(a.e[1], b.e[1], t)], h: [lerp(a.h[0], b.h[0], t), lerp(a.h[1], b.h[1], t)] });
/** mouth position in the man's local coords (for things going in / out of the mouth) */
export const MOUTH = [0, -272];
/** points along the food path in local coords: mouth -> throat -> stomach top -> inside stomach */
export const FOOD_PATH = [[0, -262], [0, -200], [-4, -80], [-12, 58]];

function arm(side, pose, finger, xr) {
  const sx = side, sh = [140 * sx, -170], e = [pose.e[0] * sx, pose.e[1]], h = [pose.h[0] * sx, pose.h[1]];
  const ang = Math.atan2(h[1] - e[1], h[0] - e[0]);
  if (xr) {
    line([sh, e], C.cyan, 58); line([e, h], C.cyan, 52);
    ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); ell(6, 0, 38, 32, C.cyan); ctx.restore();
    if (finger != null) { ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(finger); rr(-15, -90, 30, 88, 15); ctx.fillStyle = C.cyan; ctx.fill(); rr(-10, -85, 20, 78, 10); ctx.fillStyle = C.xnavy; ctx.fill(); line([[0, -76], [0, -10]], C.cyan, 6); ctx.restore(); }
    line([sh, e], C.xnavy, 48); line([e, h], C.xnavy, 42);
    ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); ell(6, 0, 33, 27, C.xnavy); for (const k of [-12, 0, 12]) line([[-10, k * 0.8], [28, k]], C.cyan, 6); ctx.restore();
    line([sh, e], C.cyan, 13); circle(e[0], e[1], 11, C.cyan);
    const nx = -(h[1] - e[1]), ny = h[0] - e[0], nl = Math.hypot(nx, ny) || 1, ox = nx / nl * 7, oy = ny / nl * 7;
    line([[e[0] + ox, e[1] + oy], [h[0] + ox, h[1] + oy]], C.cyan, 7); line([[e[0] - ox, e[1] - oy], [h[0] - ox, h[1] - oy]], C.cyan, 7);
    return;
  }
  line([sh, e], C.skin, 50); line([e, h], C.skin, 44);
  line([sh, [lerp(sh[0], e[0], 0.55), lerp(sh[1], e[1], 0.55)]], C.shirt, 72);       // short sleeve
  if (finger != null) { ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(finger); rr(-11, -86, 22, 80, 11); ctx.fillStyle = C.skin; ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); ell(6, 0, 34, 28, C.skin); ell(-2, -sx * 22, 15, 10, C.skin, -0.5 * sx); ctx.restore();
}
function torsoPath() {
  ctx.beginPath(); ctx.moveTo(-50, -214);
  ctx.bezierCurveTo(-130, -214, -162, -196, -164, -120); ctx.lineTo(-140, 192); ctx.quadraticCurveTo(-138, 210, -120, 210);
  ctx.lineTo(120, 210); ctx.quadraticCurveTo(138, 210, 140, 192); ctx.lineTo(164, -120); ctx.bezierCurveTo(162, -196, 130, -214, 50, -214); ctx.closePath();
}
function skeletonTorso(pulse) {
  ctx.save(); torsoPath(); ctx.clip();
  ctx.fillStyle = C.xnavy; ctx.fillRect(-170, -220, 340, 440);
  for (let y = -192; y < 200; y += 32) { rr(-14, y, 28, 24, 7); ctx.fillStyle = C.cyan; ctx.globalAlpha = 0.9; ctx.fill(); }
  ctx.globalAlpha = 1; ctx.strokeStyle = C.cyan; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(sd * 22, -186); ctx.quadraticCurveTo(sd * 80, -202, sd * 146, -180); ctx.stroke();
    for (let i = 0; i < 6; i++) { const y = -150 + i * 37; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(sd * 18, y); ctx.quadraticCurveTo(sd * 152, y - 26, sd * 116, y + 56); ctx.stroke(); }
    ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(sd * 72, 232, 74, 46, 0, Math.PI, TAU); ctx.stroke();
  }
  line([[0, -205], [-4, -80]], C.pink, 22);
  stomach(20, 10, 0.8, pulse);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.8; torsoPath(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 7; ctx.stroke(); ctx.restore();
}
function head(o) {
  ctx.save(); ctx.translate(0, -350);
  ell(0, -34, 116, 94, C.hair);
  for (const sd of [-1, 1]) { ell(sd * 104, 14, 22, 28, C.skin); ell(sd * 106, 14, 10, 15, C.skinShade); }
  ell(0, 12, 102, 112, C.skin);
  // fringe with side part
  ctx.beginPath(); ctx.moveTo(-104, -6); ctx.quadraticCurveTo(-118, -112, -14, -124); ctx.quadraticCurveTo(96, -132, 112, -26);
  ctx.quadraticCurveTo(92, -70, 40, -74); ctx.quadraticCurveTo(-20, -76, -58, -50); ctx.quadraticCurveTo(-86, -34, -104, -6); ctx.closePath();
  ctx.fillStyle = C.hair; ctx.fill(); rr(-106, -40, 18, 46, 8); ctx.fill(); rr(88, -40, 18, 46, 8); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-60, -98); ctx.quadraticCurveTo(0, -118, 62, -96); ctx.strokeStyle = C.hairHi; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke();
  // brows: brow 0..1 raises them; smirk tilts
  const br = (o.brow || 0) * 16, tl = o.smirk ? 1 : 0, fr = o.frown ? 1 : 0;
  ctx.strokeStyle = C.hair; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(-66, -26 - br - fr * 6); ctx.quadraticCurveTo(-44, -40 - br - tl * 4, -20, -32 - br + tl * 6 + fr * 12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(20, -32 - br - tl * 8 + fr * 12); ctx.quadraticCurveTo(44, -42 - br - tl * 10, 66, -28 - br - tl * 6 - fr * 6); ctx.stroke();
  // eyes: 'n' | 'wide' | 'closed'
  if (o.eyes === 'wide') {
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 40, 6, 24, 27, 0, 0, TAU); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.stroke(); circle(sd * 40, 8, 12, C.ink); circle(sd * 40 + 4, 3, 4, C.white); }
  } else if (o.eyes === 'closed') {
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 40, 2, 13, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.stroke(); }
  } else {
    const look = o.look || 0;
    for (const sd of [-1, 1]) { ell(sd * 40 + look * 6, 6, 11, 14, C.ink); circle(sd * 40 + 4 + look * 6, 1, 4, C.white); }
  }
  ctx.beginPath(); ctx.moveTo(4, 26); ctx.quadraticCurveTo(16, 44, 0, 48); ctx.strokeStyle = C.skinShade; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.stroke();
  ctx.globalAlpha = 0.3; for (const sd of [-1, 1]) ell(sd * 62, 46, 20, 12, C.pink); ctx.globalAlpha = 1;
  // mouth: 'smile' | 'smirk' | 'chew' | 'o' | 'flat' | 'grin'
  const m = o.mouth || 'smile'; ctx.lineCap = 'round'; ctx.strokeStyle = C.mouth; ctx.lineWidth = 8;
  if (m === 'smile') { ctx.beginPath(); ctx.moveTo(-24, 70); ctx.quadraticCurveTo(0, 90, 24, 70); ctx.stroke(); }
  if (m === 'smirk') { ctx.beginPath(); ctx.moveTo(-22, 74); ctx.quadraticCurveTo(8, 88, 32, 64); ctx.stroke(); }
  if (m === 'flat') { ctx.beginPath(); ctx.moveTo(-20, 76); ctx.lineTo(20, 76); ctx.stroke(); }
  if (m === 'chew') ell(0, 76, 18, 4 + 8 * (o.chew || 0), C.mouth);
  if (m === 'o') { ell(0, 80, 20, 27, C.mouth); ell(0, 96, 13, 8, C.pink); }
  if (m === 'grin') { ctx.beginPath(); ctx.moveTo(-34, 66); ctx.quadraticCurveTo(0, 112, 34, 66); ctx.closePath(); ctx.fillStyle = C.mouth; ctx.fill(); rr(-26, 66, 52, 12, 4); ctx.fillStyle = C.white; ctx.fill(); }
  ctx.restore();
}
/**
 * The hero. o = { x, y, s, arm (pose), finger (rad or null), eyes, mouth, chew, brow, smirk, frown, look (-1..1),
 *   xray (bool: whole body becomes x-ray, head stays normal), pulse (stomach swell 0..1),
 *   holding: [drawFn(x, y)] drawn at the right hand, inside: [x, y, rot] a gum drawn inside the body (local coords) }
 */
export function man(o) {
  const s = o.s || 1, XR = !!o.xray;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s);
  if (XR) {
    for (const x of [-128, 6]) {
      rr(x, 180, 122, 440, 40); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
      const cx = x + 61; line([[cx, 200], [cx, 380]], C.cyan, 16); circle(cx, 400, 20, C.cyan); line([[cx - 9, 420], [cx - 9, 600]], C.cyan, 8); line([[cx + 9, 420], [cx + 9, 600]], C.cyan, 8);
    }
    rr(-36, -250, 72, 60, 20); ctx.fillStyle = C.xnavy; ctx.fill();
    for (let y = -246; y < -200; y += 22) { rr(-13, y, 26, 16, 6); ctx.fillStyle = C.cyan; ctx.fill(); }
  } else {
    rr(-128, 180, 122, 440, 40); ctx.fillStyle = C.pants; ctx.fill(); rr(6, 180, 122, 440, 40); ctx.fill();
    rr(6, 180, 40, 440, [0, 0, 0, 30]); ctx.fillStyle = C.pantsShade; ctx.fill();
    rr(-36, -250, 72, 60, 20); ctx.fillStyle = C.skin; ctx.fill();
  }
  arm(-1, o.armL || ARM.down, null, XR);
  if (XR) skeletonTorso(o.pulse || 0);
  else {
    torsoPath(); ctx.fillStyle = C.shirt; ctx.fill();
    ctx.save(); torsoPath(); ctx.clip(); ctx.beginPath(); ctx.moveTo(95, -220); ctx.quadraticCurveTo(70, 0, 100, 220); ctx.lineTo(200, 220); ctx.lineTo(200, -220); ctx.closePath(); ctx.fillStyle = C.shirtShade; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, -214, 46, 26, 0, 0, Math.PI); ctx.fillStyle = C.skin; ctx.fill(); ctx.strokeStyle = C.shirtShade; ctx.lineWidth = 12; ctx.stroke();
  }
  head(o);
  const ra = o.arm || ARM.down;
  arm(1, ra, o.finger ?? null, XR);
  if (o.holding) o.holding(ra.h[0] - 34, ra.h[1] - 14);
  if (o.inside) gum(o.inside[0], o.inside[1], 0.5, o.inside[2] || 0);
  ctx.restore();
}
/** follow FOOD_PATH: u 0..1 → [x, y] in the man's local coords */
export function foodAt(u) {
  const P = FOOD_PATH, n = P.length - 1, k = clamp(u) * n, i = Math.min(n - 1, Math.floor(k)), f = k - i;
  return [lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f)];
}

// ═════════════════════════ PLANE TOPIC KIT ═════════════════════════
// Extra flat shades (darker/lighter tones of the palette) + the force colours: lift blue, weight red, drag yellow, thrust green.
export const PL = { hill: '#8ACB8F', shade: '#D8D3C6', steel: '#C9CFD8', steelDark: '#8E98A8', skyDark: '#9ECFE3', lift: '#3A7BD5', thrust: '#5BAE6A' };

/** a flat cloud */
export function cloud(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(0, 10, 110, 36, C.white); ell(-40, -10, 52, 44, C.white); ell(24, -24, 62, 52, C.white);
  ctx.restore();
}
/** sunny sky with sun, drifting clouds and two flat hills (real-world mode) */
export function landscape(t = 0, hills = true) {
  fillAll(C.sky);
  circle(170, 330, 92, C.yellow);
  for (const [cx, cy, sc, sp] of [[240, 210, 1, 16], [760, 400, 0.8, 11], [520, 120, 0.6, 20]]) cloud(((cx + t * sp + 500) % (W + 1000)) - 500, cy, sc);
  if (!hills) return;
  ctx.beginPath(); ctx.moveTo(-300, 1180); ctx.bezierCurveTo(100, 900, 500, 1000, 700, 1100); ctx.bezierCurveTo(900, 1180, 1100, 1050, 1400, 1100);
  ctx.lineTo(1400, 2300); ctx.lineTo(-300, 2300); ctx.closePath(); ctx.fillStyle = PL.hill; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-300, 1300); ctx.bezierCurveTo(200, 1220, 700, 1340, 1400, 1250);
  ctx.lineTo(1400, 2300); ctx.lineTo(-300, 2300); ctx.closePath(); ctx.fillStyle = C.leaf; ctx.fill();
}
/** side-view airliner facing right. Origin = middle of the fuselage; s = 1 is ~660 px long */
export function airliner(x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineWidth = 9; ctx.strokeStyle = C.ink;
  ctx.beginPath(); ctx.moveTo(-250, -30); ctx.lineTo(-330, -170); ctx.lineTo(-250, -170); ctx.lineTo(-150, -40); ctx.closePath(); ctx.fillStyle = C.shirt; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-20, 10); ctx.lineTo(-150, 150); ctx.lineTo(-70, 150); ctx.lineTo(110, 10); ctx.closePath(); ctx.fillStyle = PL.shade; ctx.fill(); ctx.stroke();
  rr(-50, 96, 110, 46, 23); ctx.fillStyle = PL.steelDark; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-300, -10); ctx.bezierCurveTo(-300, -60, -270, -62, -230, -62); ctx.lineTo(160, -62);
  ctx.bezierCurveTo(260, -62, 330, -30, 330, 10); ctx.bezierCurveTo(330, 44, 280, 54, 200, 54); ctx.lineTo(-200, 54); ctx.bezierCurveTo(-270, 54, -300, 30, -300, -10); ctx.closePath();
  ctx.fillStyle = C.white; ctx.fill(); ctx.stroke();
  line([[-280, 30], [290, 30]], C.shirt, 12);
  for (let i = 0; i < 9; i++) circle(-170 + i * 46, -14, 11, PL.skyDark);
  ctx.beginPath(); ctx.moveTo(214, -50); ctx.lineTo(284, -34); ctx.lineTo(250, -12); ctx.lineTo(210, -12); ctx.closePath(); ctx.fillStyle = PL.skyDark; ctx.fill();
  ctx.restore();
}
/** side-view paper plane with a tiny motor + propeller, facing right. prop = propeller angle (rad), blur 0..1 = spinning fast. s = 1 is ~460 px long */
export function paperPlane(x, y, s = 1, rot = 0, prop = 0, blur = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineWidth = 8; ctx.strokeStyle = C.ink;
  ctx.beginPath(); ctx.moveTo(230, 2); ctx.lineTo(-150, 52); ctx.lineTo(-200, -26); ctx.lineTo(-40, 12); ctx.closePath(); ctx.fillStyle = PL.shade; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(230, 2); ctx.lineTo(-200, -76); ctx.lineTo(-200, -26); ctx.lineTo(-40, 12); ctx.closePath(); ctx.fillStyle = C.white; ctx.fill(); ctx.stroke();
  line([[230, 2], [-200, -26]], PL.steelDark, 5);
  rr(226, -12, 40, 30, 8); ctx.fillStyle = PL.steel; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.save(); ctx.translate(280, 3);
  if (blur > 0) { ctx.globalAlpha = 0.28 * blur; ell(0, 0, 14, 96, C.ink); ctx.globalAlpha = 1; }
  ell(0, 0, 13, Math.max(8, 92 * Math.abs(Math.cos(prop))), C.red); ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 0, 13, Math.max(8, 92 * Math.abs(Math.cos(prop))), 0, 0, TAU); ctx.stroke();
  circle(0, 0, 11, C.ink); ctx.restore();
  ctx.restore();
}
/** a fat force arrow: tail at (x, y), pointing along ang, length len. color fill, ink outline. a = alpha */
export function forceArrow(x, y, len, ang, color, a = 1, w = 34) {
  if (a <= 0 || len < 4) return;
  const hl = Math.min(w * 1.7, len * 0.7), hw = w * 1.35;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalAlpha = a; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(0, -w / 2); ctx.lineTo(len - hl, -w / 2); ctx.lineTo(len - hl, -hw); ctx.lineTo(len, 0); ctx.lineTo(len - hl, hw); ctx.lineTo(len - hl, w / 2); ctx.lineTo(0, w / 2); ctx.closePath();
  ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.fillStyle = color; ctx.fill();
  ctx.restore();
}
function airfoilPath() {
  ctx.beginPath(); ctx.moveTo(-300, 0);
  ctx.bezierCurveTo(-300, -92, -120, -112, 60, -62); ctx.bezierCurveTo(180, -30, 260, -5, 330, 10);
  ctx.bezierCurveTo(200, 26, 0, 52, -140, 62); ctx.bezierCurveTo(-250, 66, -300, 40, -300, 0); ctx.closePath();
}
/** the wing's cross-section, leading edge on the left. ang > 0 tilts the nose up. */
export function airfoil(x, y, s = 1, ang = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  airfoilPath(); ctx.fillStyle = C.white; ctx.fill();
  ctx.save(); airfoilPath(); ctx.clip(); ctx.beginPath(); ctx.moveTo(-320, 8); ctx.bezierCurveTo(-60, 20, 160, 10, 340, 12); ctx.lineTo(340, 100); ctx.lineTo(-320, 100); ctx.closePath(); ctx.fillStyle = PL.shade; ctx.fill(); ctx.restore();
  ell(-170, -50, 70, 14, C.white, -0.18);
  airfoilPath(); ctx.lineJoin = 'round'; ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.restore();
}
/** air streamlines moving right past a wing at (x, y); `down` (0..160 px) bends them downward behind the wing. */
export function flowDown(t, x, y, s = 1, a = 1, down = 0) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = 9;
  const sig = (px) => 1 / (1 + Math.exp(-(px - 170) / 80));
  for (let i = 0; i < 6; i++) {
    const top = i < 3, k = top ? i : i - 3;
    ctx.setLineDash([top ? 150 : 120, top ? 100 : 120]); ctx.lineDashOffset = -t * (top ? 520 - k * 40 : 380 - k * 30) - i * 55;
    ctx.beginPath();
    for (let px = -620; px <= 620; px += 16) {
      const base = top ? -150 - k * 62 - 82 * Math.exp(-Math.pow(px / 250, 2)) * (1 - k * 0.25) : 118 + k * 62 + 18 * Math.exp(-Math.pow(px / 250, 2));
      const yy = base + down * sig(px) * (1 - k * 0.12);
      px === -620 ? ctx.moveTo(px, yy) : ctx.lineTo(px, yy);
    }
    ctx.stroke();
  }
  ctx.setLineDash([]); ctx.restore();
}
/** wavy ink wind streaks moving along +x (dir 1) or -x (dir -1) */
export function windStreaks(t, x, y, w, a = 1, dir = 1, rows = 3, gap = 78) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = 9;
  for (let r = 0; r < rows; r++) {
    ctx.setLineDash([130 + r * 30, 110]); ctx.lineDashOffset = -dir * t * (360 + r * 60) - r * 70;
    ctx.beginPath(); for (let px = 0; px <= w; px += 16) { const yy = y + r * gap + Math.sin(px * 0.018 + r * 1.7) * 16; px === 0 ? ctx.moveTo(x + px, yy) : ctx.lineTo(x + px, yy); } ctx.stroke();
  }
  ctx.setLineDash([]); ctx.restore();
}
/** an angle marker: dashed horizontal reference + the arc from angle 0 to ang at radius r around (x, y) */
export function angleArc(x, y, r, ang, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.setLineDash([22, 16]); line([[x, y], [x + r + 60, y]], C.ink, 8); ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(x, y, r, 0, ang); ctx.lineWidth = 34; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.lineWidth = 20; ctx.strokeStyle = C.yellow; ctx.stroke();
  ctx.restore();
}
/** green check badge */
export function tick(x, y, s = 1, a = 1) {
  if (a <= 0 || s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a;
  circle(0, 0, 90, C.ink); circle(0, 0, 78, PL.thrust);
  line([[-34, 2], [-8, 30], [38, -26]], C.white, 22);
  ctx.restore();
}


// =====================================================================================================
// WI-FI CHAIN TOPIC KIT (absurd escalation). Flat shapes, ink outlines.
// =====================================================================================================
export const WF = { tile: '#DCEFF5', tileLine: '#B9DCE6', wall: '#F4E3C3', lawn: '#9BCB7A', sky: '#BFE3F2', storm: '#5E6A80', glass: 'rgba(191,227,242,0.35)', road: '#55595F', brick: '#D9886A', roof: '#C0453B', metal: '#9AA1AD' };
export function inkF(col, w = 8) { ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = w; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.stroke(); }
export function wifiArcs(x, y, s, bars = 3, col = C.ink, ang = -Math.PI / 2) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 10, col); for (let i = 1; i <= 3; i++) { ctx.beginPath(); ctx.arc(0, 0, 22 * i + 6, ang - 0.7, ang + 0.7); ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.strokeStyle = i <= bars ? col : 'rgba(26,26,30,0.18)'; ctx.stroke(); } ctx.restore(); }
// phone in hand: state 'nowifi' | 'full' | 'noservice' | 'bars:n'
export function phone(x, y, s, state = 'nowifi') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-60, -110, 120, 220, 20); inkF('#2B2F3A', 7); rr(-48, -94, 96, 180, 10); ctx.fillStyle = '#F4F1EA'; ctx.fill();
  if (state === 'full') wifiArcs(0, 10, 0.75, 3, '#3BAA5C'); else if (state === 'nowifi') { wifiArcs(0, 10, 0.75, 0); line([[-30, -40], [30, 30]], C.red, 9); } else if (state === 'noservice') { for (let i = 0; i < 4; i++) { rr(-34 + i * 18, 20 - i * 14, 12, 14 + i * 14, 3); ctx.fillStyle = 'rgba(26,26,30,0.2)'; ctx.fill(); } line([[-30, -40], [30, 30]], C.red, 9); } else if (state.startsWith('bars:')) wifiArcs(0, 10, 0.75, +state.slice(5));
  ctx.restore(); }
export function bathroom() { fillAll(WF.tile); for (let x = 0; x < W; x += 90) line([[x, 0], [x, 1200]], WF.tileLine, 4); for (let y = 0; y < 1200; y += 90) line([[0, y], [W, y]], WF.tileLine, 4); ctx.fillStyle = '#C9D6DD'; ctx.fillRect(-20, 1150, W + 40, H); line([[-20, 1150], [W + 20, 1150]], C.ink, 8);
  // toilet
  rr(780, 760, 150, 240, 20); inkF(C.white, 8); ctx.beginPath(); ctx.ellipse(800, 1010, 150, 50, 0, 0, TAU); inkF(C.white, 8); rr(700, 1020, 170, 130, 30); inkF(C.white, 8); }
export function hallway() { fillAll(WF.wall); ctx.fillStyle = '#C79A6B'; ctx.fillRect(-20, 1150, W + 40, H); line([[-20, 1150], [W + 20, 1150]], C.ink, 8); rr(640, 300, 260, 850, 10); inkF('#E7D5B0', 8); circle(860, 760, 14, C.ink); }
export function extender(x, y, s = 1, blink = 1, spark = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-70, -90, 140, 180, 24); inkF(C.white, 8); circle(0, 50, 12, blink > 0.5 ? '#3BAA5C' : '#BFC7CF'); wifiArcs(0, -20, 0.6, 3, '#3A7BD5');
  if (spark > 0) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r0 = 100, r1 = 100 + 60 * spark; line([[Math.cos(a) * r0, Math.sin(a) * r0], [Math.cos(a) * r1, Math.sin(a) * r1]], C.yellow, 10); } ctx.restore(); }
export function microwave(x, y, s = 1, on = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-200, -120, 400, 240, 24); inkF('#E8E4DC', 8); rr(-180, -100, 270, 200, 14); inkF(on > 0 ? `rgba(255,214,120,${0.4 + 0.5 * on})` : '#2B3140', 6); rr(110, -100, 70, 200, 10); inkF('#C9C4BA', 5); ctx.restore(); }
export function waves(x0, y0, x1, y1, ph, col, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const n = 40; ctx.beginPath(); for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(x0, x1, u), y = lerp(y0, y1, u) + Math.sin(u * 14 - ph) * 22; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.lineWidth = 9; ctx.strokeStyle = col; ctx.stroke(); ctx.restore(); }
export function counter(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-260, -200, 520, 200, 10); inkF('#F2F2F2', 8); rr(-280, -230, 560, 40, 8); inkF('#8C6B4F', 7); for (const dx of [-130, 130]) { rr(dx - 100, -170, 200, 150, 8); inkF('#E7E2D8', 5); circle(dx + 70, -95, 8, C.ink); } ctx.restore(); }
export function rainCloud(x, y, s, t, rain = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (rain > 0) for (let i = 0; i < 18; i++) { const dx = -200 + (i * 47) % 400, dy = ((t * 900 + i * 137) % 500); line([[dx, 60 + dy], [dx - 10, 100 + dy]], `rgba(58,123,213,${rain})`, 8); } for (const [cx, cy, r] of [[-120, 10, 80], [-30, -30, 110], [90, 0, 90], [0, 30, 90]]) circle(cx, cy, r, '#8C97A8'); ctx.restore(); }
export function bolt(x0, y0, x1, y1, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const pts = []; for (let i = 0; i <= 7; i++) { const u = i / 7; pts.push([lerp(x0, x1, u) + (i % 2 ? 40 : -40) * (i > 0 && i < 7), lerp(y0, y1, u)]); } ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.lineWidth = 30; ctx.strokeStyle = 'rgba(255,240,120,0.5)'; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
// ---- the growing world (world coords: ground y=0, house centred x=0) ----
export function houseW(x, gap = 0, roadA = 0) { const draw = (dx, side) => { ctx.save(); ctx.beginPath(); ctx.rect(side < 0 ? -400 : gap / 2, -600, 400 - (side < 0 ? 0 : 0), 700); if (side < 0) { ctx.beginPath(); ctx.rect(-400 + x, -600, 400 - gap / 2, 700); } else { ctx.beginPath(); ctx.rect(x + gap / 2, -600, 400, 700); } ctx.clip();
    rr(x - 200, -300, 400, 300, 6); inkF(WF.wall, 8); ctx.beginPath(); ctx.moveTo(x - 240, -290); ctx.lineTo(x, -470); ctx.lineTo(x + 240, -290); ctx.closePath(); inkF(WF.roof, 8); rr(x - 40, -150, 80, 150, 6); inkF('#8C5A3C', 6); for (const sx of [-1, 1]) { rr(x + sx * 120 - 40, -240, 80, 70, 6); inkF('#BFE3F2', 6); } ctx.restore(); };
  if (gap <= 0) { draw(0, 0); ctx.save(); ctx.beginPath(); ctx.rect(x, -600, 400, 700); ctx.restore(); } else { ctx.save(); ctx.translate(-gap / 2, 0); drawHalf(-1); ctx.restore(); ctx.save(); ctx.translate(gap / 2, 0); drawHalf(1); ctx.restore(); }
  function drawHalf(side) { ctx.save(); ctx.beginPath(); side < 0 ? ctx.rect(x - 400, -600, 400, 700) : ctx.rect(x, -600, 400, 700); ctx.clip(); rr(x - 200, -300, 400, 300, 6); inkF(WF.wall, 8); ctx.beginPath(); ctx.moveTo(x - 240, -290); ctx.lineTo(x, -470); ctx.lineTo(x + 240, -290); ctx.closePath(); inkF(WF.roof, 8); rr(x - 40, -150, 80, 150, 6); inkF('#8C5A3C', 6); for (const sx of [-1, 1]) { rr(x + sx * 120 - 40, -240, 80, 70, 6); inkF('#BFE3F2', 6); } ctx.restore(); } }
export function smallHouse(x, s = 1, col = WF.brick) { ctx.save(); ctx.translate(x, 0); ctx.scale(s, s); rr(-90, -150, 180, 150, 4); inkF(col, 6); ctx.beginPath(); ctx.moveTo(-110, -145); ctx.lineTo(0, -230); ctx.lineTo(110, -145); ctx.closePath(); inkF(WF.roof, 6); rr(-20, -70, 40, 70, 4); inkF('#8C5A3C', 4); ctx.restore(); }
export function shop(x, w, col, sign) { rr(x - w / 2, -380, w, 380, 4); inkF(col, 7); rr(x - w / 2 + 20, -170, w - 40, 120, 4); inkF('#BFE3F2', 5); rr(x - w / 2 - 10, -230, w + 20, 50, 6); inkF('#FFFFFF', 5); ctx.fillStyle = C.ink; ctx.font = '900 34px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sign, x, -204); }
export function dome(cx, r, k) { if (k <= 0) return; ctx.save(); ctx.translate(0, -(1 - k) * 900); ctx.beginPath(); ctx.arc(cx, 0, r, Math.PI, 0); ctx.closePath(); ctx.fillStyle = WF.glass; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke(); for (let i = 1; i < 6; i++) { const a = Math.PI + i * Math.PI / 6; line([[cx, 0], [cx + Math.cos(a) * r, Math.sin(a) * r]], 'rgba(26,26,30,0.25)', 4); } ctx.beginPath(); ctx.arc(cx, 0, r * 0.6, Math.PI, 0); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(26,26,30,0.25)'; ctx.stroke(); ctx.beginPath(); ctx.arc(cx - r * 0.35, -r * 0.55, r * 0.18, Math.PI * 1.1, Math.PI * 1.6); ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.stroke(); ctx.restore(); }
export function tower(x, by, h, k) { if (k <= 0) return; const hh = h * k; ctx.save(); line([[x - 50, by], [x - 10, by - hh]], C.ink, 12); line([[x + 50, by], [x + 10, by - hh]], C.ink, 12); for (let y = 0; y < hh - 30; y += 60) { const w0 = lerp(50, 10, y / h), w1 = lerp(50, 10, (y + 60) / h); line([[x - w0, by - y], [x + w1, by - y - 60]], C.ink, 6); line([[x + w0, by - y], [x - w1, by - y - 60]], C.ink, 6); } if (k > 0.9) { rr(x - 40, by - hh - 30, 24, 70, 6); inkF(C.white, 5); rr(x + 16, by - hh - 30, 24, 70, 6); inkF(C.white, 5); circle(x, by - hh - 50, 12, C.red); } ctx.restore(); }
export function rod(x, k) { if (k <= 0) return; const h = 400 * eob(k); line([[x, 0], [x, -h]], C.ink, 22); line([[x, 0], [x, -h]], WF.metal, 12); circle(x, -h, 24, C.yellow); ctx.beginPath(); ctx.arc(x, -h, 24, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); }
export function powerStation(x, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, 0); ctx.scale(1, eob(k)); for (const dx of [-260, 60]) { ctx.beginPath(); ctx.moveTo(dx - 150, 0); ctx.quadraticCurveTo(dx - 60, -260, dx - 110, -520); ctx.lineTo(dx + 110, -520); ctx.quadraticCurveTo(dx + 60, -260, dx + 150, 0); ctx.closePath(); inkF('#D8D4CC', 9); } rr(260, -360, 240, 360, 6); inkF('#B9B2A6', 8); rr(330, -620, 50, 260, 6); inkF('#8C8C8C', 7); ctx.restore(); if (k > 0.8) for (const dx of [-260, 60]) for (let i = 0; i < 3; i++) circle(x + dx + i * 40 - 40, -600 - i * 60, 70 + i * 10, 'rgba(255,255,255,0.85)'); }
export function car(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-130, -90, 260, 70, 20); inkF(C.red, 7); rr(-80, -140, 150, 60, 20); inkF('#BFE3F2', 6); for (const dx of [-80, 80]) { circle(dx, -18, 30, C.ink); circle(dx, -18, 12, '#9AA1AD'); } ctx.restore(); }
// clean house in world coords; gap splits it into two halves pushed apart (for the road)
export function houseSplit(x, gap = 0) { const half = (side) => { ctx.save(); ctx.translate(side * gap / 2, 0); ctx.beginPath(); side < 0 ? ctx.rect(x - 400, -700, 400, 800) : ctx.rect(x, -700, 400, 800); ctx.clip();
    rr(x - 200, -300, 400, 300, 6); inkF(WF.wall, 8); ctx.beginPath(); ctx.moveTo(x - 240, -290); ctx.lineTo(x, -470); ctx.lineTo(x + 240, -290); ctx.closePath(); inkF(WF.roof, 8); rr(x - 40, -150, 80, 150, 6); inkF('#8C5A3C', 6); for (const sx of [-1, 1]) { rr(x + sx * 120 - 40, -240, 80, 70, 6); inkF('#BFE3F2', 6); } ctx.restore(); };
  if (gap <= 0) { half(-1); half(1); } else { half(-1); half(1); } }

// ===================== TEA CHAIN TOPIC KIT =====================
export function mug(x, y, s = 1, steam = 0, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.arc(95, -70, 45, -Math.PI / 2, Math.PI / 2); ctx.lineWidth = 22; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#E8543C'; ctx.stroke(); rr(-90, -170, 180, 170, 22); inkF('#E8543C', 8); ctx.beginPath(); ctx.ellipse(0, -170, 90, 22, 0, 0, TAU); inkF('#8C5A3C', 6);
  if (steam > 0) for (let i = -1; i <= 1; i++) { ctx.beginPath(); for (let k = 0; k < 18; k++) { const yy = -200 - k * 10, xx = i * 40 + Math.sin(k * 0.5 + t * 4 + i) * 12; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.strokeStyle = `rgba(255,255,255,${0.9 * steam})`; ctx.stroke(); } ctx.restore(); }
export function kettle(x, y, s = 1, boil = 0, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-120, -40, 240, 40, 10); inkF('#3A3F4A', 6); ctx.beginPath(); ctx.moveTo(-100, -40); ctx.lineTo(-80, -260); ctx.lineTo(80, -260); ctx.lineTo(100, -40); ctx.closePath(); inkF('#B8BEC8', 8); ctx.beginPath(); ctx.moveTo(-90, -200); ctx.lineTo(-170, -230); ctx.lineTo(-160, -250); ctx.lineTo(-85, -235); ctx.closePath(); inkF('#B8BEC8', 6); ctx.beginPath(); ctx.arc(110, -150, 60, -Math.PI / 2, Math.PI / 2); ctx.lineWidth = 18; ctx.strokeStyle = C.ink; ctx.stroke(); circle(60, -70, 10, boil > 0 ? C.red : '#555');
  if (boil > 0) for (let i = 0; i < 3; i++) circle(-170 - i * 30, -270 - i * 40 - (t * 60 % 40), 24 + i * 8, `rgba(255,255,255,${0.8 * boil})`); ctx.restore(); }
export function heater(x, y, s = 1, on = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-160, -260, 320, 260, 16); inkF('#E7E2D8', 8); for (let i = 0; i < 6; i++) { rr(-130 + i * 45, -230, 30, 180, 10); inkF(on > 0 ? `rgba(240,120,40,${0.4 + 0.5 * on})` : '#C9C4BA', 4); } ctx.restore(); }
export function fuseBox(x, y, s = 1, spark = 0, dark = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-140, -200, 280, 400, 16); inkF('#CFD4DA', 8); for (let i = 0; i < 6; i++) { rr(-100 + (i % 3) * 70, -140 + Math.floor(i / 3) * 160, 50, 110, 8); inkF(i === 2 && dark ? C.red : '#F4F1EA', 5); } if (spark > 0) for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; line([[Math.cos(a) * 160, Math.sin(a) * 160 - 60], [Math.cos(a) * (160 + 90 * spark), Math.sin(a) * (160 + 90 * spark) - 60]], C.yellow, 12); } ctx.restore(); }
export function bill(x, y, len, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-170, 0, 340, len, 6); inkF(C.white, 7); ctx.fillStyle = C.ink; ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.fillText('BILL', 0, 70); for (let yy = 120; yy < len - 40; yy += 50) line([[-130, yy], [130, yy]], 'rgba(26,26,30,0.25)', 5); if (len > 300) { ctx.fillStyle = C.red; ctx.font = '900 54px Inter'; ctx.fillText('₹₹₹₹', 0, len - 40); } ctx.restore(); }
export function solarRoof(x, k) { for (let i = 0; i < 6; i++) { const v = clamp(k * 6 - i); if (v <= 0) continue; const r = Math.floor(i / 3), c = i % 3; ctx.save(); ctx.translate(x - 150 + c * 100 + r * 30, -330 - r * 60); ctx.transform(1, 0, -0.6, 1, 0, 0); ctx.scale(1, eob(v)); rr(-40, -26, 80, 52, 4); inkF('#2E4A7A', 5); line([[0, -26], [0, 26]], '#8FB3E8', 3); line([[-40, 0], [40, 0]], '#8FB3E8', 3); ctx.restore(); } }
export function turbine(x, h, k, t) { if (k <= 0) return; const hh = h * eob(k); ctx.beginPath(); ctx.moveTo(x - 18, 0); ctx.lineTo(x - 8, -hh); ctx.lineTo(x + 8, -hh); ctx.lineTo(x + 18, 0); ctx.closePath(); inkF('#F4F4F4', 6); if (k > 0.9) { for (let i = 0; i < 3; i++) { const a = t * 6 + i * TAU / 3; ctx.save(); ctx.translate(x, -hh); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(0, -110, 20, 110, 0, 0, TAU); inkF('#F4F4F4', 5); ctx.restore(); } circle(x, -hh, 18, '#CFD4DA'); } }
export function soldSign(x, sc = 1) { if (sc <= 0) return; ctx.save(); ctx.translate(x, 0); ctx.scale(sc, sc); line([[0, 0], [0, -180]], '#8C5A3C', 12); rr(-90, -260, 180, 90, 8); inkF(C.red, 6); ctx.fillStyle = C.white; ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SOLD', 0, -214); ctx.restore(); }
export function streetLamp(x, broken = 0) { line([[x, 0], [x, -420]], C.ink, 16); line([[x, -420], [x + 70, -420]], C.ink, 14); circle(x + 80, -400, 26, broken ? '#777' : C.yellow); if (!broken) circle(x + 80, -400, 60, 'rgba(255,212,59,0.25)'); }
export function pothole(x, w = 140, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.ellipse(x, 60, w, 28, 0, 0, TAU); ctx.fillStyle = '#2B2D31'; ctx.fill(); ctx.restore(); }
export function paperPile(x, y, n, s = 1) { for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(x + Math.sin(i * 2.1) * 10, y - i * 18); ctx.rotate(Math.sin(i * 1.3) * 0.06); rr(-110 * s, -14, 220 * s, 18, 3); inkF(C.white, 4); ctx.restore(); } }
export function poster(x, y, txt, sc = 1) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); rr(-200, -260, 400, 520, 10); inkF('#3A7BD5', 8); circle(0, -110, 70, C.white); ctx.fillStyle = C.white; ctx.font = '900 70px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 110); ctx.font = '900 40px Inter'; ctx.fillText('FOR COUNCIL', 0, 190); ctx.restore(); }
export function confetti(t, a = 1) { if (a <= 0) return; for (let i = 0; i < 70; i++) { const x = (rnd(i) * W + Math.sin(t * 2 + i) * 30), y = ((rnd(i + 40) * 1300 + t * 260) % 1300); ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(t * 3 + i); ctx.fillStyle = [C.red, C.yellow, '#3A7BD5', '#3BAA5C'][i % 4]; ctx.fillRect(-10, -5, 20, 10); ctx.restore(); } }
export function calendarGrid(x, y, w, h, fill) { rr(x - w / 2, y - h / 2, w, h, 16); inkF(C.white, 8); rr(x - w / 2, y - h / 2, w, 90, [16, 16, 0, 0]); ctx.fillStyle = C.red; ctx.fill(); ctx.fillStyle = C.white; ctx.font = '900 50px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('THIS WEEK', x, y - h / 2 + 46); const cols = 5, rows = 6, cw = w / cols, ch = (h - 110) / rows; for (let i = 0; i < cols * rows; i++) { const v = clamp(fill * cols * rows - i); if (v <= 0) continue; const c = i % cols, r = Math.floor(i / cols); rr(x - w / 2 + c * cw + 8, y - h / 2 + 100 + r * ch + 6, cw - 16, ch - 12, 6); ctx.fillStyle = ['#BFE3F2', '#F7D88A', '#F5A6A6'][i % 3]; ctx.fill(); } }

// ===================== WAKE-UP CHAIN TOPIC KIT =====================
export function bedroom(dark = 0) { fillAll(dark ? '#2B3150' : '#E9DDF3'); ctx.fillStyle = '#B08A66'; ctx.fillRect(-20, 1150, W + 40, H); line([[-20, 1150], [W + 20, 1150]], C.ink, 8); rr(700, 220, 280, 300, 10); inkF(dark ? '#1B2440' : '#BFE3F2', 8); if (dark) circle(880, 300, 30, '#F4F1EA'); }
// bed seen from the side with the hero lying asleep (head on the left pillow)
export function bedSleep(x, y, s = 1, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.tilt || 0);
  rr(-360, -40, 720, 120, 14); inkF(o.fancy ? '#C9A227' : '#8C5A3C', 8); for (const lx of [-330, 300]) { rr(lx, 70, 34, 90, 6); inkF(o.fancy ? '#C9A227' : '#8C5A3C', 6); }
  rr(-380, -230, 50, 310, 12); inkF(o.fancy ? '#C9A227' : '#8C5A3C', 8); rr(-320, -90, 170, 70, 30); inkF(C.white, 6);
  ctx.save(); ctx.translate(-250, -130); ctx.rotate(-Math.PI / 2); ctx.scale(0.42, 0.42); man({ x: 0, y: 350, s: 1, eyes: o.eyes || 'closed', mouth: o.mouth || 'flat', arm: ARM.down }); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-170, -70); ctx.quadraticCurveTo(80, -150, 340, -80); ctx.lineTo(340, -10); ctx.lineTo(-170, -10); ctx.closePath(); inkF(o.fancy ? '#8E44AD' : '#5DA9E9', 7);
  ctx.restore(); }
export function zzz(x, y, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.white; ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.font = '900 70px Inter'; ctx.textAlign = 'center'; for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; ctx.globalAlpha = a * (1 - ph); const xx = x + ph * 80, yy = y - ph * 160; ctx.font = `900 ${50 + i * 14}px Inter`; ctx.strokeText('Z', xx, yy); ctx.fillText('Z', xx, yy); } ctx.restore(); }
export function digiClock(x, y, s, txt, alarm = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-150, -80, 300, 160, 24); inkF('#2B2F3A', 8); ctx.fillStyle = alarm ? C.red : '#7CFF8A'; ctx.font = '900 86px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); }
export function bellClock(x, y, s, ring = 0, t = 0) { ctx.save(); ctx.translate(x + Math.sin(t * 60) * 10 * ring, y); ctx.scale(s, s); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 110, -150, 60, Math.PI, 0); inkF('#E8C35A', 7); } ctx.beginPath(); ctx.arc(0, 0, 160, 0, TAU); inkF(C.red, 9); ctx.beginPath(); ctx.arc(0, 0, 125, 0, TAU); inkF(C.white, 6); line([[0, 0], [0, -90]], C.ink, 10); line([[0, 0], [70, 20]], C.ink, 10); for (const sx of [-1, 1]) line([[sx * 90, 130], [sx * 130, 200]], C.ink, 14); ctx.restore(); if (ring > 0) shockLines(x, y, 230 * s, ring); }
export function bolt2(x, y, s = 1, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y - (1 - k) * 120); ctx.scale(s, s); rr(-40, -30, 80, 30, 6); inkF('#9AA1AD', 6); rr(-14, 0, 28, 70, 4); inkF('#9AA1AD', 5); ctx.restore(); }
export function cracks(x, y, k, seed = 1) { if (k <= 0) return; for (let b = 0; b < 4; b++) { const pts = [[x, y]]; let cx = x, cy = y; const a0 = (b - 1.5) * 0.7 + Math.PI / 2; for (let i = 0; i < 6; i++) { cx += Math.cos(a0 + Math.sin(i * 3 + seed + b) * 0.6) * 40 * k; cy += Math.sin(a0 + Math.sin(i * 2 + b) * 0.6) * 22 * k; pts.push([cx, cy]); } line(pts, C.red, 8); } }
// ground cross-section: soil layers, bedrock, oil pocket; drill down to depth d (px)
export function groundCut(top, d, oil = 0, gush = 0, t = 0) { const layers = [['#9BCB7A', 60], ['#8C5A3C', 260], ['#A06E46', 260], ['#7A7F86', 900]]; let y = top; for (const [col, h] of layers) { ctx.fillStyle = col; ctx.fillRect(-20, y, W + 40, h); line([[-20, y], [W + 20, y]], C.ink, 6); y += h; }
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = 0; i < 40; i++) circle(rnd(i) * W, top + 80 + rnd(i + 5) * 480, 8 + rnd(i + 9) * 10, 'rgba(0,0,0,0.12)');
  ctx.beginPath(); ctx.ellipse(540, top + 760, 200, 70, 0, 0, TAU); ctx.fillStyle = '#16171B'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.beginPath(); ctx.ellipse(500, top + 740, 60, 14, 0, 0, TAU); ctx.fill();
  if (d > 0) { rr(528, top - 40, 24, d + 40, 6); inkF('#B8BEC8', 5); ctx.beginPath(); ctx.moveTo(518, top + d); ctx.lineTo(562, top + d); ctx.lineTo(540, top + d + 50); ctx.closePath(); inkF('#6E7480', 5); }
  if (gush > 0) { const hh = 700 * eob(gush); ctx.beginPath(); ctx.moveTo(510, top); ctx.quadraticCurveTo(470, top - hh * 0.6, 420 - Math.sin(t * 8) * 20, top - hh); ctx.quadraticCurveTo(540, top - hh - 90, 660 + Math.sin(t * 8) * 20, top - hh); ctx.quadraticCurveTo(610, top - hh * 0.6, 570, top); ctx.closePath(); ctx.fillStyle = '#16171B'; ctx.fill(); for (let i = 0; i < 14; i++) circle(540 + Math.sin(i * 2.3 + t * 3) * 180, top - hh + ((t * 400 + i * 90) % (hh * 0.9)), 14, '#16171B'); } }
export function moneyStack(x, y, n, s = 1) { for (let i = 0; i < n; i++) { rr(x - 70 * s, y - (i + 1) * 22 * s, 140 * s, 20 * s, 4); inkF('#6BBF59', 4); } }
