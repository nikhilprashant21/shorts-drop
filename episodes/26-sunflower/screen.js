const SG = E.SEG;
function segAt(t) { let s = 0; for (let i = 0; i < SG.length; i++) if (t >= SG[i].t0 - 0.4) s = i; return s; }
function seedsAt(s, t) { const S = SG[s]; const u = clamp((t - S.t0) / (S.t1 - S.t0), 0, 1); return Math.floor(S.n * Math.pow(u, 1 / 0.6) + 1e-6); }
function screen(t) {
  const s = segAt(t), S = SG[s], n = seedsAt(s, t); const cx = 360, cy = 430, R = 195; const c = R / Math.sqrt(S.n) * (s < 3 ? 1 : 1);
  ctx.save(); ctx.strokeStyle = 'rgba(255,220,160,0.12)'; ctx.beginPath(); ctx.arc(cx, cy, R + 12, 0, TAU); ctx.stroke(); ctx.restore();
  const big = S.n <= 400 ? 7 : 4.6;
  for (let k = 1; k <= n; k++) { const r = c * Math.sqrt(k), th = k * S.a * Math.PI / 180; const x = cx + r * Math.cos(th), y = cy + r * Math.sin(th);
    const age = n - k; const glow = age < 3; const f = k / S.n;
    ctx.fillStyle = glow ? '#fff6d8' : `hsl(${38 + 10 * f}, 90%, ${60 - 18 * f}%)`; ctx.beginPath(); ctx.arc(x, y, big * (0.75 + 0.35 * f), 0, TAU); ctx.fill(); }
  txt('angle per seed:  ' + (s === 3 ? '137.5° (golden)' : S.a + '°'), W / 2, SY0 + 56, '700 20px JBM', s === 3 ? GOLD : CREAM);
  if (t >= E.G0 && t < E.G0 + 2.2) pill('GOLDEN ANGLE', SY0 + 98, t - E.G0, 'rgba(201,112,26,0.95)', 28);
  if (t >= E.END && t < E.END + 3) pill('A SUNFLOWER!', SY0 + 98, t - E.END);
  tag(s === 3 ? 'GOLDEN ANGLE' : 'TRY ' + S.a + '°');
}
function lcdVals(t) { const s = segAt(t); return [['TRY', String(s + 1)], ['SEEDS', String(seedsAt(s, t))], ['OF', String(SG[s].n)]]; }
