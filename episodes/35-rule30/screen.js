function rowsAt(t, a, b) { return Math.floor(E.ROWS * clamp((t - a) / (b - a), 0, 1)); }
function screen(t) {
  const two = t >= E.R2 - 0.3; const G = two ? E.R30 : E.R90; const n = two ? rowsAt(t, E.Bb[0], E.Bb[1]) : rowsAt(t, E.A[0], E.A[1]);
  const cs = 3, x0 = 360 - (E.W * cs) / 2, y0 = 232;
  ctx.fillStyle = 'rgba(255,220,160,0.05)'; ctx.fillRect(x0, y0, E.W * cs, E.ROWS * cs);
  for (let r = 0; r < Math.max(1, n); r++) { const row = G[r]; const fresh = r >= n - 2; ctx.fillStyle = fresh ? '#fff3c8' : (two ? '#ffc94d' : '#ffe28a');
    for (let i = 0; i < E.W; i++) if (row.charCodeAt(i) === 49) ctx.fillRect(x0 + i * cs, y0 + r * cs, cs, cs); }
  if (two) { ctx.strokeStyle = 'rgba(255,138,76,0.6)'; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(360 + 1.5, y0); ctx.lineTo(361.5, y0 + n * cs); ctx.stroke(); ctx.setLineDash([]); }
  txt((two ? 'Rule 30' : 'Rule 90') + ':  row ' + n, W / 2, SY0 + 32, '700 17px JBM', CREAM);
  if (t >= E.END && t < E.END + 3) pill('CHAOS!', SY0 + 230, t - E.END);
  tag(two ? 'RULE 30' : 'RULE 90');
}
function lcdVals(t) { const two = t >= E.R2 - 0.3; const G = two ? E.R30 : E.R90; const n = two ? rowsAt(t, E.Bb[0], E.Bb[1]) : rowsAt(t, E.A[0], E.A[1]); let on = 0; for (let r = 0; r < n; r++) for (const ch of G[r]) if (ch === '1') on++;
  return [['RULE', two ? '30' : '90'], ['ROWS', String(n)], ['CELLS ON', String(on)]]; }
