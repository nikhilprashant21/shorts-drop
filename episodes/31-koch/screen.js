const KC = []; { let P = [[0, -1], [Math.sin(TAU / 3), 0.5], [-Math.sin(TAU / 3), 0.5]]; P.push(P[0]); KC.push(P);
  for (let l = 1; l <= 6; l++) { const Q = []; for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1]; const dx = (bx - ax) / 3, dy = (by - ay) / 3; const p1 = [ax + dx, ay + dy], p2 = [ax + 2 * dx, ay + 2 * dy];
    const px = p1[0] + dx * 0.5 + dy * Math.sqrt(3) / 2, py = p1[1] + dy * 0.5 - dx * Math.sqrt(3) / 2; Q.push([ax, ay], p1, [px, py], p2); } Q.push(P[P.length - 1]); KC.push(Q); P = Q; } }
function level(t) { return E.TL.filter(x => x <= t).length - 1; }
function screen(t) {
  const l = Math.max(0, level(t)); const cx = 360, cy = 450, s = 205; const P = KC[l]; const g = l > 0 ? clamp((t - E.TL[l]) / 1.5, 0, 1) : 1;
  ctx.save(); ctx.fillStyle = 'rgba(255,200,110,0.12)'; ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(cx + x * s, cy + y * s) : ctx.moveTo(cx + x * s, cy + y * s)); ctx.closePath(); ctx.fill(); ctx.restore();
  if (l > 0 && g < 1) { const Q = KC[l - 1]; ctx.strokeStyle = 'rgba(255,211,107,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); Q.forEach(([x, y], i) => i ? ctx.lineTo(cx + x * s, cy + y * s) : ctx.moveTo(cx + x * s, cy + y * s)); ctx.stroke(); }
  ctx.save(); ctx.strokeStyle = '#ffd36b'; ctx.shadowColor = '#ffcc55'; ctx.shadowBlur = 10; ctx.lineWidth = l > 4 ? 1.4 : 2.6; ctx.beginPath(); const m = Math.max(2, Math.floor(P.length * g));
  for (let i = 0; i < m; i++) { const [x, y] = P[i]; i ? ctx.lineTo(cx + x * s, cy + y * s) : ctx.moveTo(cx + x * s, cy + y * s); } ctx.stroke(); ctx.restore();
  txt('level ' + l + ':  ' + fmt(3 * 4 ** l) + ' edges', W / 2, SY0 + 52, '700 19px JBM', CREAM);
  if (t >= E.END && t < E.END + 3) pill('∞ EDGE!', SY0 + 96, t - E.END);
  tag('LEVEL ' + l);
}
function lcdVals(t) { const l = Math.max(0, level(t)); let A = 1; for (let k = 1; k <= l; k++) A += 3 * 4 ** (k - 1) / 9 ** k; return [['LEVEL', String(l)], ['EDGE X', (4 / 3) ** l < 10 ? ((4 / 3) ** l).toFixed(2) : ((4 / 3) ** l).toFixed(1)], ['AREA X', A.toFixed(3)]]; }
