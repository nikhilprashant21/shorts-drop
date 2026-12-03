function bezel() {
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
  const g = ctx.createLinearGradient(0, 168, 0, 734); g.addColorStop(0, '#b8862e'); g.addColorStop(0.5, '#8a6220'); g.addColorStop(1, '#5c3f12');
  ctx.fillStyle = g; rr(34, 168, W - 68, 566, 22); ctx.fill(); ctx.restore();
  ctx.strokeStyle = 'rgba(255,236,180,0.35)'; ctx.lineWidth = 2; rr(35, 169, W - 70, 564, 22); ctx.stroke();
  for (const [x, y] of [[48, 182], [W - 48, 182], [48, 720], [W - 48, 720]]) rivet(ctx, x, y);
  // nameplate
  ctx.fillStyle = '#f1d38a'; rr(W / 2 - 170, 707, 340, 22, 4); ctx.fill();
  ctx.strokeStyle = '#6d5f37'; ctx.lineWidth = 1.5; rr(W / 2 - 170, 707, 340, 22, 4); ctx.stroke();
  txt('EQUATION BEATS  ·  ' + EP.lab, W / 2, 723, '700 13px JBM', '#2a2312');
}
function screenBg() {
  ctx.save(); rr(SX0 - 6, SY0 - 6, SX1 - SX0 + 12, SY1 - SY0 + 12, 18); ctx.clip();
  const g = ctx.createRadialGradient(W / 2, (SY0 + SY1) / 2, 50, W / 2, (SY0 + SY1) / 2, 420);
  g.addColorStop(0, '#3a2408'); g.addColorStop(1, '#140a02'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function screenFx(flash) {
  // grid
  ctx.strokeStyle = 'rgba(255,200,110,0.06)'; ctx.lineWidth = 1;
  for (let x = SX0; x <= SX1; x += 30.2) { ctx.beginPath(); ctx.moveTo(x, SY0); ctx.lineTo(x, SY1); ctx.stroke(); }
  // scanlines
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; for (let y = SY0 - 6; y < SY1 + 6; y += 3) ctx.fillRect(0, y, W, 1);
  if (flash > 0) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,210,120,${0.16 * flash})`; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; }
  const v = ctx.createRadialGradient(W / 2, (SY0 + SY1) / 2, 200, W / 2, (SY0 + SY1) / 2, 430);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.55)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  ctx.restore();
  // glass highlight
  ctx.save(); rr(SX0 - 6, SY0 - 6, SX1 - SX0 + 12, SY1 - SY0 + 12, 18); ctx.clip();
  const hg = ctx.createLinearGradient(0, SY0, 0, SY0 + 160); hg.addColorStop(0, 'rgba(255,255,255,0.06)'); hg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = hg; ctx.fillRect(SX0, SY0, SX1 - SX0, 160); ctx.restore();
}

function watermark() {
  ctx.save(); ctx.font = '700 20px JBM'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillText('@EQUATIONBEATS', W / 2 + 2, H - 32);
  ctx.fillStyle = 'rgba(255,244,220,0.5)'; ctx.fillText('@EQUATIONBEATS', W / 2, H - 34); ctx.restore();
}

// piano
const LO = 53, HI = 96; const isBlack = m => [1, 3, 6, 8, 10].includes(m % 12);
const WHITES = []; for (let m = LO; m <= HI; m++) if (!isBlack(m)) WHITES.push(m);
function piano(t) {
  const x0 = 30, x1 = W - 30, y0 = 1040, h = 140; const ww = (x1 - x0) / WHITES.length;
  ctx.fillStyle = '#2a1806'; rr(x0 - 10, y0 - 22, x1 - x0 + 20, h + 32, 10); ctx.fill();
  ctx.fillStyle = '#d99a2b'; ctx.fillRect(x0, y0 - 6, x1 - x0, 4);
  const lit = new Map(); for (const n of E.notes) { if (n.t > t) break; const a = t - n.t; if (a < 0.22) lit.set(n.m, [n.lane, 1 - a / 0.22]); }
  const keyX = m => { let k = WHITES.indexOf(m); return x0 + k * ww; };
  WHITES.forEach((m, k) => {
    const x = x0 + k * ww; const l = lit.get(m);
    ctx.fillStyle = '#f4efe6'; ctx.fillRect(x + 1, y0, ww - 2, h);
    if (l) { ctx.fillStyle = (l[0] >= 0 ? LC[l[0]] : '#ffffff'); ctx.globalAlpha = 0.35 + 0.65 * l[1]; ctx.fillRect(x + 1, y0, ww - 2, h); ctx.globalAlpha = 1; }
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(x + 1, y0 + h - 8, ww - 2, 8);
  });
  for (let m = LO; m <= HI; m++) if (isBlack(m)) {
    const x = keyX(m - 1) + ww * 0.68; const l = lit.get(m);
    ctx.fillStyle = '#111'; ctx.fillRect(x, y0, ww * 0.64, h * 0.6);
    if (l) { ctx.fillStyle = (l[0] >= 0 ? LC[l[0]] : '#fff'); ctx.globalAlpha = 0.4 + 0.6 * l[1]; ctx.fillRect(x, y0, ww * 0.64, h * 0.6); ctx.globalAlpha = 1; }
  }
  txt('f = 110 · 2^(n/12)', x0 + 2, y0 - 10, '700 11px JBM', '#b98d5a', 'left');
  txt('A MINOR PENTATONIC', x1 - 2, y0 - 10, '700 11px JBM', '#b98d5a', 'right');
}
