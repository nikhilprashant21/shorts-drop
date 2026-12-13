function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const DXY = [[1, 0], [-1, 0], [0, 1], [0, -1]];
let W1 = null; function walk1(n) { if (!W1 || W1.n > n) { W1 = { n: 0, r: rng(7), p: [[0, 0]] }; } while (W1.n < n) { const d = DXY[Math.floor(W1.r() * 4)]; const [x, y] = W1.p[W1.p.length - 1]; W1.p.push([x + d[0], y + d[1]]); W1.n++; } return W1.p; }
let WK = null; function walkers(n) { if (!WK || WK.n > n) { WK = { n: 0, r: rng(99), x: new Int16Array(1000), y: new Int16Array(1000) }; } while (WK.n < n) { for (let i = 0; i < 1000; i++) { const d = DXY[Math.floor(WK.r() * 4)]; WK.x[i] += d[0]; WK.y[i] += d[1]; } WK.n++; } return WK; }
function steps1(t) { const [a, b, N] = E.A1; return Math.floor(N * clamp((t - a) / (b - a), 0, 1)); }
function steps2(t) { const [a, b, N] = E.A2; return Math.floor(N * Math.pow(clamp((t - a) / (b - a), 0, 1), 2)); }
function screen(t) {
  const cx = 360, cy = 440;
  if (t < E.A2T) { const n = steps1(t), P = walk1(n), s = 7.5;
    ctx.save(); ctx.strokeStyle = 'rgba(255,211,107,0.75)'; ctx.lineWidth = 2.2; ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(cx + x * s, cy + y * s) : ctx.moveTo(cx + x * s, cy + y * s)); ctx.stroke(); ctx.restore();
    ctx.fillStyle = '#ff8a4c'; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, TAU); ctx.fill(); const [x, y] = P[P.length - 1]; ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = 14; ctx.fillStyle = '#fff6d8'; ctx.beginPath(); ctx.arc(cx + x * s, cy + y * s, 7, 0, TAU); ctx.fill(); ctx.restore();
    txt('step ' + n + '  ·  distance from start: ' + Math.hypot(x, y).toFixed(1), W / 2, SY0 + 52, '700 17px JBM', CREAM); tag('ONE WALKER'); return; }
  const n = steps2(t), K = walkers(n), s = 2.1; const R = Math.sqrt(n) * s;
  ctx.save(); ctx.strokeStyle = '#ff8a4c'; ctx.setLineDash([6, 6]); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, Math.max(2, R), 0, TAU); ctx.stroke(); ctx.restore();
  ctx.fillStyle = '#ffd36b'; for (let i = 0; i < 1000; i++) ctx.fillRect(cx + K.x[i] * s - 1.5, cy + K.y[i] * s - 1.5, 3, 3);
  let sum = 0; for (let i = 0; i < 1000; i++) sum += K.x[i] * K.x[i] + K.y[i] * K.y[i];
  txt(fmt(n) + ' steps  ·  typical distance ' + Math.sqrt(sum / 1000).toFixed(1) + '  (√n = ' + Math.sqrt(n).toFixed(1) + ')', W / 2, SY0 + 52, '700 16px JBM', CREAM);
  if (t >= E.END && t < E.END + 3) pill('≈ √STEPS', SY0 + 96, t - E.END);
  tag('1,000 WALKERS');
}
function lcdVals(t) { if (t < E.A2T) { const n = steps1(t), P = walk1(n), [x, y] = P[P.length - 1]; return [['WALKERS', '1'], ['STEPS', String(n)], ['DISTANCE', Math.hypot(x, y).toFixed(1)]]; }
  const n = steps2(t), K = walkers(n); let sum = 0; for (let i = 0; i < 1000; i++) sum += K.x[i] * K.x[i] + K.y[i] * K.y[i]; return [['WALKERS', '1000'], ['STEPS', String(n)], ['RMS DIST', Math.sqrt(sum / 1000).toFixed(1)]]; }
