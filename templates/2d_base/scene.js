// 2D pixel-art renderer: draw on a 270x480 logical canvas, snap to a fixed palette, scale 4x (nearest) to 1080x1920.
import * as TL from './timeline.js';
const LW = 270, LH = 480, S = 4, OW = LW * S, OH = LH * S;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const W = mk(LW, LH), g = W.getContext('2d');          // world (logical)
const L = mk(LW, LH), lg = L.getContext('2d');         // composed logical frame
const O = mk(OW, OH), og = O.getContext('2d'); og.imageSmoothingEnabled = false;
const P = {
  ink: '#1a1426', deep: '#0e3a5c', sea: '#1c6a8c', sea2: '#2f86a6', foam: '#a8e4f0', sand: '#e2c27a', sand2: '#b8954e',
  skin: '#f0b090', skin2: '#c8805c', skin3: '#ffd6b8', red: '#d8304a', red2: '#8a1830', pink: '#f07090', pink2: '#ffb0c8',
  vio: '#9a5ac8', lil: '#d0a0f0', yel: '#ffd84a', amb: '#e89a2a', grn: '#5ad06a', grn2: '#2a8a4a', wht: '#fff4dc', gry: '#8a90a6',
  fat: '#f4d27a', fat2: '#d0a84a', mus: '#b83a3a', navy: '#2b3a8a', cyan: '#4fe0ff', brn: '#8a5a3a',
};
const PAL = Object.values(P).map((h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]);
const cache = new Map();
function snap(ctx) { // quantize the logical frame to the palette (kills anti-aliasing, gives crisp pixel edges)
  const im = ctx.getImageData(0, 0, LW, LH), d = im.data;
  for (let i = 0; i < d.length; i += 4) { const k = (d[i] >> 2) << 12 | (d[i + 1] >> 2) << 6 | (d[i + 2] >> 2); let c = cache.get(k);
    if (!c) { let best = 1e9; for (const p of PAL) { const e = (p[0] - d[i]) ** 2 * 3 + (p[1] - d[i + 1]) ** 2 * 4 + (p[2] - d[i + 2]) ** 2 * 2; if (e < best) { best = e; c = p; } } cache.set(k, c); }
    d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; }
  ctx.putImageData(im, 0, 0);
}
const R = Math.round;
const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(R(x), R(y), R(w), R(h)); };
function shape(path, fill, outline = true) { g.beginPath(); path(g); g.fillStyle = fill; g.fill(); if (outline) { g.lineWidth = 1.2; g.strokeStyle = P.ink; g.stroke(); } }
const ell = (x, y, rx, ry) => (c) => c.ellipse(R(x) + 0.5, R(y) + 0.5, Math.max(0.5, rx), Math.max(0.5, ry), 0, 0, Math.PI * 2);
const poly = (pts) => (c) => { pts.forEach(([x, y], i) => (i ? c.lineTo(R(x) + 0.5, R(y) + 0.5) : c.moveTo(R(x) + 0.5, R(y) + 0.5))); c.closePath(); };
function line(pts, col, w = 1) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(R(x) + 0.5, R(y) + 0.5) : g.moveTo(R(x) + 0.5, R(y) + 0.5))); g.strokeStyle = col; g.lineWidth = w; g.stroke(); }
const checker = (a, b2) => { const c = mk(2, 2), x = c.getContext('2d'); x.fillStyle = a; x.fillRect(0, 0, 2, 2); x.fillStyle = b2; x.fillRect(0, 0, 1, 1); x.fillRect(1, 1, 1, 1); return g.createPattern(c, 'repeat'); };
const hash = (n) => { const h = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return h - Math.floor(h); };
function text(ctx, s, x, y, col, size = 8, font = 'PS2P', align = 'left') { ctx.font = `${size}px ${font}`; ctx.textAlign = align; ctx.textBaseline = 'top'; ctx.fillStyle = col; ctx.fillText(s, R(x), R(y)); }

// ---------------- SEA (side view) ----------------
function drawSea(b, t) {
  for (let y = 0; y < LH; y += 1) { const k = y / LH; g.fillStyle = k < 0.35 ? P.sea2 : k < 0.7 ? P.sea : P.deep; g.fillRect(0, y, LW, 1); }
  g.fillStyle = checker(P.sea2, P.sea); g.fillRect(0, R(LH * 0.35) - 6, LW, 12); g.fillStyle = checker(P.sea, P.deep); g.fillRect(0, R(LH * 0.7) - 6, LW, 12);
  for (let i = 0; i < 4; i++) { const x0 = 30 + i * 70 + Math.sin(t * 0.5 + i) * 6; g.fillStyle = checker(P.sea2, P.foam); g.globalAlpha = 1; g.beginPath(); g.moveTo(x0, 0); g.lineTo(x0 + 14, 0); g.lineTo(x0 - 40, 380); g.lineTo(x0 - 50, 380); g.closePath(); g.save(); g.clip(); g.fillRect(0, 0, LW, LH); g.restore(); }
  // sand + seaweed + sign
  shape(poly([[0, 400], [80, 396], [170, 402], [270, 398], [270, 480], [0, 480]]), P.sand);
  for (let i = 0; i < 60; i++) rect(hash(i) * LW, 404 + hash(i + 7) * 70, 1, 1, P.sand2);
  [[18, 0], [242, 1], [256, 2], [60, 3]].forEach(([x, k]) => { const pts = []; for (let j = 0; j <= 8; j++) pts.push([x + Math.sin(t * 1.5 + j * 0.8 + k) * (j * 0.9), 402 - j * 9]); line(pts, P.ink, 4); line(pts, k % 2 ? P.grn : P.grn2, 2); });
  rect(36, 352, 3, 50, P.brn); shape(poly([[8, 336], [92, 336], [92, 364], [8, 364]]), P.sand2); text(g, 'ENGINEERS', 50, 340, P.ink, 8, 'SILK', 'center'); text(g, 'WITHOUT SLEEP', 50, 351, P.red2, 8, 'SILK', 'center');
  // leg (knee down), facing left: shin straight on the left, calf bulge on the right
  const flinch = b > TL.STING && b < TL.STING + 0.8 ? Math.sin((b - TL.STING) / 0.8 * Math.PI) * 4 : 0;
  g.save(); g.translate(R(flinch), R(-flinch));
  shape(poly([[112, 0], [176, 0], [178, 40], [110, 40]]), P.navy); rect(110, 36, 69, 4, P.yel); text(g, 'NOSLEEP', 144, 14, P.wht, 8, 'SILK', 'center');
  const legPts = [[116, 40], [174, 40], [176, 120], [182, 170], [190, 215], [186, 262], [172, 320], [160, 362], [162, 388], [150, 402], [92, 402], [86, 392], [112, 380], [128, 362], [124, 300], [120, 220], [118, 140]];
  shape(poly(legPts), P.skin);
  g.save(); g.beginPath(); poly(legPts)(g); g.clip(); g.fillStyle = P.skin2; g.beginPath(); g.moveTo(178, 120); g.lineTo(194, 215); g.lineTo(176, 330); g.lineTo(160, 400); g.lineTo(166, 400); g.lineTo(200, 200); g.closePath(); g.fill();
  g.fillStyle = checker(P.skin, P.skin2); g.fillRect(170, 150, 8, 170); g.fillStyle = P.skin3; g.fillRect(122, 60, 4, 280); g.restore();
  line([[150, 132], [160, 136]], P.skin2, 1); line([[96, 396], [140, 398]], P.skin2, 1);
  // welts after the sting
  const wk = b < TL.STING ? 0 : b < 8 ? TL.seg(b, TL.STING, TL.STING + 1.5) : b >= TL.ZOOM_OUT ? 0.5 : 1;
  if (wk > 0) [[160, 228, 190, 236], [154, 248, 188, 262], [150, 274, 182, 282]].forEach(([x0, y0, x1, y1], i) => { const pts = []; for (let j = 0; j <= 10; j++) { const u = j / 10; pts.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + Math.sin(u * 9 + i) * 2]); } if (wk > i * 0.3) line(pts, wk > 0.6 ? P.red : P.pink, 2); });
  g.restore();
  // jellyfish drifting in from the right, tentacles brush the calf
  if (b < TL.ZOOM_OUT) {
    const jx = b < TL.STING ? 300 - 80 * TL.ease(b / TL.STING) : 220 + (b - TL.STING) * 3, jy = 200 + Math.sin(t * 2) * 4, p = (b % 1) < 0.3 ? 1 - (b % 1) / 0.3 : 0;
    for (let i = 0; i < 7; i++) { const pts = []; for (let j = 0; j <= 14; j++) { const reach = i < 4 && b > 2.5 && b < 6 ? (1 - Math.abs(b - 4) / 2) * (j / 14) * 34 : 0; pts.push([jx - 14 + i * 4.5 + Math.sin(t * 2 + j * 0.7 + i) * 3 - reach, jy + 10 + j * 8 + reach * 0.5]); } line(pts, i % 2 ? P.pink2 : P.pink, 1); }
    shape((c) => { c.ellipse(R(jx) + 0.5, R(jy + 6) + 0.5, 22 + 2 * p, 18 - 3 * p, 0, Math.PI, 0); c.closePath(); }, P.pink);
    shape(ell(jx, jy - 2, 10, 6), P.pink2, false); [[-10, 0], [-2, -8], [8, -2], [14, 4]].forEach(([dx, dy]) => rect(jx + dx, jy + dy, 2, 2, P.wht));
  }
  if (b >= TL.STING && b < TL.STING + 1) { const k = 1 - (b - TL.STING); text(g, 'ZAP!', 190 + flinch, 226 - k * 6, k > 0.5 ? P.yel : P.wht, 16, 'PS2P', 'center'); }
  // bubbles
  for (let i = 0; i < 14; i++) { const y = LH - ((t * 24 * (0.5 + hash(i)) + hash(i + 3) * LH) % LH); rect(hash(i + 11) * LW, y, 2, 2, P.foam); }
}

// ---------------- SKIN cross-section ----------------
const SURF = 96; // skin surface y (before swelling)
const cellsX = [44, 92, 140, 188, 236];
function surfY(x, b) { const k = TL.bulge(b); return SURF - k * 14 * Math.exp(-(((x - 140) / 70) ** 2)); }
function drawSkin(b, t) {
  rect(0, 0, LW, LH, P.sea);
  const bl = TL.bulge(b), sw = TL.swell(b), hk = TL.harp(b), vk = TL.venom(b), ik = TL.inflam(b);
  const day = b >= 40; const tentOn = !day;
  // layers (top boundary follows the welt bulge)
  const top = (x) => surfY(x, b);
  const band = (y0f, y1f, col, outline = true) => { const pts = []; for (let x = 0; x <= LW; x += 6) pts.push([x, y0f(x)]); for (let x = LW; x >= 0; x -= 6) pts.push([x, y1f(x)]); shape(poly(pts), col, outline); };
  band((x) => top(x), (x) => top(x) + 8, P.wht);                                       // dead skin
  band((x) => top(x) + 8, (x) => top(x) + 62 + bl * 6, P.pink2);                         // epidermis
  band((x) => top(x) + 62 + bl * 6, () => 300, P.skin3);                                 // dermis
  band(() => 300, () => 312 + 6 * ik, P.red);                                            // vessel
  band(() => 312 + 6 * ik, () => 400, P.fat);                                            // fat
  band(() => 400, () => LH + 2, P.mus);                                                  // muscle
  // epidermis cells
  for (let r = 0; r < 4; r++) for (let x = (r % 2) * 9 + 4; x < LW; x += 18) { const y = top(x) + 14 + r * 13 + bl * 1.5 * r; const hurt = vk > 0.3 && Math.abs(x - 140) < 30 + 90 * vk && r > 0 && !day; shape(ell(x, y, 7, 5), hurt ? P.gry : (day && b < 44 && Math.abs(x - 140) < 50 && r === 0 ? P.brn : P.pink), true); rect(x - 1, y - 1, 2, 2, hurt ? P.ink : P.vio); }
  // dermis fibres, nerve, capillary loops, mast cells
  for (let i = 0; i < 22; i++) { const y = 180 + (i * 37) % 110, x = (i * 53) % LW; line([[x, y], [x + 10, y + 3], [x + 22, y - 2]], P.skin, 1); }
  const NV = [[20, 470], [40, 400], [56, 312], [80, 250], [110, 200], [128, top(128) + 70]];
  line(NV, P.ink, 4); line(NV, P.yel, 2);
  [[200, 300], [70, 300]].forEach(([x, y]) => { line([[x, y], [x - 4, y - 70], [x + 8, y - 80], [x + 10, y]], P.red2, 2); });
  const mast = [[60, 230], [200, 220], [230, 260], [96, 270], [170, 250]];
  mast.forEach(([x, y], i) => { const burst = b >= 33 && !day; shape(ell(x, y, 6, 5), P.vio); if (!burst) { rect(x - 2, y - 1, 1, 1, P.amb); rect(x + 1, y + 1, 1, 1, P.amb); } else for (let k = 0; k < 8; k++) { const a = k * 0.8 + i, r = 4 + 18 * TL.seg(b, 33, 36); rect(x + Math.cos(a) * r, y + Math.sin(a) * r, 2, 2, P.amb); } });
  // blood cells sliding along the vessel; plasma leaking upward during inflammation
  for (let i = 0; i < 14; i++) { const x = ((t * 30 + i * 22) % (LW + 20)) - 10; shape(ell(x, 306 + 3 * ik, 4, 2.5), P.red2, false); }
  if (ik > 0 && !day) for (let i = 0; i < 26; i++) { const s = (t * 0.4 + hash(i)) % 1; rect(40 + hash(i + 5) * 190, 298 - s * 120 * ik, 2, 2, P.pink); }
  // immune cells crawling from the vessel toward the sting
  if (b >= 35) for (let i = 0; i < 7; i++) { const u = day ? 1 : TL.seg(b, 35 + i * 0.4, 39.5), x0 = 60 + i * 26, x = x0 + (140 - x0) * 0.6 * u, y = 296 - u * (120 + (i % 3) * 14); if (b < 44) { shape(ell(x, y, 6, 5), P.wht); rect(x - 1, y - 1, 3, 2, P.vio); } }
  // fat lobules + muscle fibres
  for (let r = 0; r < 4; r++) for (let x = (r % 2) * 14; x < LW + 20; x += 28) shape(poly([[x - 12, 322 + r * 20 + 6 * ik], [x, 316 + r * 20 + 6 * ik], [x + 12, 322 + r * 20 + 6 * ik], [x + 12, 334 + r * 20 + 6 * ik], [x, 340 + r * 20 + 6 * ik], [x - 12, 334 + r * 20 + 6 * ik]]), r % 2 ? P.fat : P.fat2);
  for (let y = 406; y < LH; y += 8) line([[0, y], [LW, y + 2]], P.red2, 1);
  // tentacle with stinging cells lying on the skin
  if (tentOn) {
    const ty0 = 44, ty1 = top(140) - 1;
    shape(poly([[0, ty0], [LW, ty0], [LW, ty1], [0, ty1]]), P.lil); g.fillStyle = checker(P.lil, P.pink2); g.fillRect(0, ty0 + 2, LW, 6);
    cellsX.forEach((x, i) => {
      const d = i * 0.12, s2 = TL.swell(b - d), h2 = TL.harp(b - d);
      shape(ell(x, 64, 16, 18), P.pink2);                                                         // cell body
      shape(ell(x, 62, 7 + 2 * s2, 11 + s2), P.yel);                                              // capsule
      if (h2 < 0.6) { const pts = []; const n = 7 * (1 - h2); for (let k = 0; k <= 30; k++) { const u = k / 30; pts.push([x + Math.sin(u * n * Math.PI * 2) * 4, 54 + u * 14]); } line(pts, P.red, 1); }
      const popped = b >= TL.POP + d; if (!popped) rect(x - 3, 73, 7, 2, P.amb); else rect(x + 3, 70, 2, 4, P.amb);
      const bend = b >= 12 ? 1 : 0; line([[x + 8, 76], [x + 8 + 2 * bend, 82], [x + 9 + 4 * bend, ty1]], P.cyan, 1);  // trigger hair
      if (h2 > 0) { const tipY = 74 + h2 * 150; line([[x, 74], [x, tipY]], P.ink, 3); line([[x, 74], [x, tipY]], P.red, 1);
        for (let yb = tipY - 6; yb > 80 && yb > tipY - 70; yb -= 6) { line([[x - 3, yb + 3], [x, yb]], P.wht, 1); line([[x + 3, yb + 3], [x, yb]], P.wht, 1); }
        if (vk > 0) { for (let k = 0; k < 4; k++) rect(x - 1, 76 + ((t * 60 + k * 30) % Math.max(1, tipY - 76)), 3, 3, P.grn);
          for (let k = 0; k < 18; k++) { const a = k * 2.4 + i, r = 3 + 26 * vk * hash(k + i * 9); rect(x + Math.cos(a) * r, tipY + Math.sin(a) * r * 0.7, 2, 2, k % 3 ? P.grn : P.grn2); } } }
      if (b >= 13 && b < TL.POP) for (let k = 0; k < 5; k++) { const s = (t * 1.5 + k / 5) % 1, a = k * 1.3; rect(x + Math.cos(a) * 16 * (1 - s), 62 + Math.sin(a) * 18 * (1 - s), 2, 2, P.cyan); }
    });
    text(g, 'ENGINEERS WITHOUT SLEEP', 135, ty0 + 4, P.vio, 8, 'SILK', 'center');
  }
  // nerve spark
  const lastN = TL.NERVE.filter((x) => x <= b).pop();
  if (lastN !== undefined && b < 32 && b - lastN < 0.8) { const u = 1 - (b - lastN) / 0.8, i = Math.min(NV.length - 2, Math.floor(u * (NV.length - 1))), f = u * (NV.length - 1) - i; const x = NV[i][0] + (NV[i + 1][0] - NV[i][0]) * f, y = NV[i][1] + (NV[i + 1][1] - NV[i][1]) * f; shape(ell(x, y, 5, 5), P.wht); rect(x - 1, y - 1, 3, 3, P.yel); }
  if (b >= 27 && b < 28.5) text(g, 'OUCH!', 150, 150, P.yel, 16, 'PS2P', 'center');
  // day 7: flakes peeling off the top
  if (b >= 44 && b < TL.ZOOM_OUT) for (let i = 0; i < 18; i++) { const s = ((b - 44) * 0.6 + hash(i)) % 1; rect(80 + hash(i + 3) * 120, SURF - s * 60, 3, 2, P.wht); }
  return { top, NV };
}

// ---------------- labels / titles ----------------
function label(ctx, s, ax, ay, side, k) {
  const tx = side === 'L' ? 6 : LW - 6, w = s.length * 5 + 6; ctx.font = '8px SILK'; const bw = ctx.measureText(s).width + 6; const bx = side === 'L' ? tx : tx - bw;
  const by = R(ay - 6); ctx.fillStyle = P.ink; ctx.fillRect(bx, by, R(bw * k), 11); text(ctx, s.slice(0, Math.ceil(s.length * k)), bx + 3, by + 2, P.wht, 8, 'SILK');
  ctx.strokeStyle = P.wht; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(side === 'L' ? bx + bw : bx, by + 5.5); ctx.lineTo(R(ax) + 0.5, R(ay) + 0.5); ctx.stroke(); ctx.fillStyle = P.wht; ctx.fillRect(R(ax) - 1, R(ay) - 1, 3, 3);
}
function title(ctx, s, b, b0) { const k = TL.clamp01((b - b0) / 0.4); const sz = s.length > 14 ? 8 : 16; ctx.font = `${sz}px PS2P`; const w = ctx.measureText(s).width; const n = Math.ceil(s.length * k);
  ctx.fillStyle = P.ink; ctx.fillRect(R(LW / 2 - w / 2 - 6), 14, R(w + 12), sz + 10); text(ctx, s.slice(0, n), LW / 2 - w / 2, 19, P.yel, sz, 'PS2P'); }

window.renderFrame = function (t) {
  const b = t / TL.B, kind = TL.SCENE_KIND(b);
  g.clearRect(0, 0, LW, LH); let geo = null;
  if (kind === 'sea') drawSea(b, t); else geo = drawSkin(b, t);
  // camera: integer zoom crop (hook cuts every beat) + pixel-mosaic transitions
  let z = 1, cx = LW / 2, cy = LH / 2;
  if (b < TL.ZOOM_IN) { z = TL.HOOK_ZOOM[Math.floor(b)]; cx = z > 1 ? 185 : 135; cy = z > 1 ? 245 : 240; }
  const cw = LW / z, ch = LH / z, sx = Math.max(0, Math.min(LW - cw, cx - cw / 2)), sy = Math.max(0, Math.min(LH - ch, cy - ch / 2));
  lg.imageSmoothingEnabled = false; lg.clearRect(0, 0, LW, LH); lg.drawImage(W, R(sx), R(sy), R(cw), R(ch), 0, 0, LW, LH);
  const mos = Math.max(b >= TL.ZOOM_IN - 0.5 && b < TL.ZOOM_IN + 0.5 ? 1 - Math.abs(b - TL.ZOOM_IN) * 2 : 0, b >= TL.ZOOM_OUT - 0.5 && b < TL.ZOOM_OUT + 0.5 ? 1 - Math.abs(b - TL.ZOOM_OUT) * 2 : 0, b >= 39.7 && b < 40.3 ? 1 - Math.abs(b - 40) * 3.3 : 0);
  if (mos > 0.05) { const bs = Math.max(1, R(mos * 16)), sm = mk(Math.ceil(LW / bs), Math.ceil(LH / bs)); const s2 = sm.getContext('2d'); s2.drawImage(L, 0, 0, sm.width, sm.height); lg.drawImage(sm, 0, 0, LW, LH); }
  // labels (skin scene only) and title
  if (geo) { const tp = geo.top; const A = { tent: [200, 50], cell: [188, 64], dead: [30, tp(30) + 4], epi: [30, tp(30) + 36], derm: [30, 200], fat: [30, 350], mus: [30, 440], hair: [52, 86], harp: [188, 150], g: [92, 120], tox: [200, 200], nerve: [80, 250], hist: [200, 220], imm: [110, 220], welt: [180, tp(180) - 2] };
    TL.LABELS.forEach(([b0, b1, s, id, side]) => { if (b >= b0 && b < b1) label(lg, s, A[id][0], A[id][1], side, TL.clamp01((b - b0) / 0.3)); }); }
  TL.TITLES.forEach(([b0, b1, s]) => { if (b >= b0 && b < b1) title(lg, s, b, b0); });
  text(lg, '@ENGINEERSWITHOUTSLEEP', LW / 2, LH - 12, P.wht, 8, 'SILK', 'center');
  snap(lg);
  og.drawImage(L, 0, 0, OW, OH);
  return O.toDataURL('image/jpeg', 0.95);
};
window.ready = Promise.resolve(true);
