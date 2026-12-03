const KS = ['line', 'cyc', 'dip'], KN = ['straight', 'cycloid', 'dip'], KC = ['#ff9a4d', '#ffe28a', '#ffb347'];
const RX = x => 110 + x * 240, RY = y => 300 + y * 230;
function ball(x, y, c, r = 11, glow = 12) { ctx.save(); ctx.shadowColor = c; ctx.shadowBlur = glow; const g = ctx.createRadialGradient(x - 3, y - 3, 1, x, y, r); g.addColorStop(0, '#fffaf0'); g.addColorStop(1, c); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); }
function raceScene(t) {
  const f = Math.min(1799, Math.round(t * 30)); const P = E.race[f];
  KS.forEach((k, i) => { ctx.strokeStyle = KC[i]; ctx.globalAlpha *= 1; ctx.lineWidth = 4; ctx.beginPath(); E.shape[k].forEach(([x, y], j) => j ? ctx.lineTo(RX(x), RY(y)) : ctx.moveTo(RX(x), RY(y))); ctx.stroke();
    const mid = E.shape[k][Math.floor(E.shape[k].length * (i === 1 ? 0.25 : i === 2 ? 0.5 : 0.62))]; txt(KN[i], RX(mid[0]) + (i === 1 ? -14 : 12), RY(mid[1]) + (i === 0 ? -12 : 24), '700 15px JBM', KC[i], i === 1 ? 'right' : 'left'); });
  ctx.fillStyle = 'rgba(255,230,180,0.8)'; ctx.fillRect(RX(2) + 8, RY(1) - 40, 4, 60); txt('FINISH', RX(2) + 10, RY(1) - 48, '700 12px JBM', CREAM);
  KS.forEach((k, i) => ball(RX(P[i][0]), RY(P[i][1]) - 10, KC[i]));
  const slow = t >= E.R2; const tau = slow ? (t - E.R2) * E.SL : t - E.R1;
  txt(slow ? 'SLOW-MO  t = ' + Math.max(0, tau).toFixed(3) + ' s' : t >= E.R1 ? 'REAL SPEED' : 'same start, same finish', W / 2, SY0 + 56, '700 18px JBM', CREAM);
  const done = KS.map(k => slow && tau >= E.TIMES[k]); const order = [1, 2, 0];
  if (t > 16) order.forEach((i, j) => { const y = SY0 + 92 + j * 26; txt((j + 1) + '. ' + KN[i] + '  ' + E.TIMES[KS[i]].toFixed(3) + ' s', 400, y, '700 17px JBM', j === 0 ? GOLD : CREAM, 'left'); });
  if (t >= E.WIN2 && t < E.WIN2 + 2.5) pill('CYCLOID WINS!', SY0 + 120, t - E.WIN2);
  tag(slow ? 'SLOW-MO 0.12x' : 'REAL SPEED');
}
function tautoScene(t) {
  const r = E.r, sc = 150, bx = 360, by = 610; const P = phi => [bx + sc * r * (phi + Math.sin(phi)), by - sc * r * (1 - Math.cos(phi))];
  ctx.strokeStyle = '#ffe28a'; ctx.lineWidth = 4; ctx.beginPath(); for (let a = -Math.PI; a <= Math.PI + 1e-6; a += 0.04) { const [x, y] = P(a); a === -Math.PI ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
  const tau = Math.max(0, t - E.T0) * E.SL2; const cols = ['#ff7a3d', '#ff9a4d', '#ffb347', '#ffe28a'];
  E.S0.forEach((s0, i) => { const s = s0 * Math.cos(E.w * tau); const phi = -2 * Math.asin(clamp(s / (4 * r), -1, 1)); const [x, y] = P(phi); ball(x, y - 11, cols[i], 11, 14); });
  ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(255,220,170,0.5)'; ctx.beginPath(); ctx.moveTo(bx, by - 170); ctx.lineTo(bx, by + 6); ctx.stroke(); ctx.setLineDash([]);
  txt(t < E.T0 ? 'cycloid bowl · 4 balls, 4 heights' : 'SLOW-MO  t = ' + tau.toFixed(3) + ' s', W / 2, SY0 + 56, '700 18px JBM', CREAM);
  for (const m of E.MEET) if (t >= m && t < m + 2.5) pill('TOGETHER!', SY0 + 110, t - m);
  tag('TAUTOCHRONE');
}
function screen(t) { const a = ease((t - 25) / 0.6); if (a < 1) { ctx.save(); ctx.globalAlpha = 1 - a; raceScene(t); ctx.restore(); } if (a > 0) { ctx.save(); ctx.globalAlpha = a; tautoScene(t); ctx.restore(); } }
function lcdVals(t) {
  if (t < 25.3) { const slow = t >= E.R2; const tau = Math.max(0, slow ? (t - E.R2) * E.SL : t - E.R1); const c = Math.min(tau, E.TIMES.cyc), l = Math.min(tau, E.TIMES.line); return [['CYCLOID S', c.toFixed(3)], ['DIP S', Math.min(tau, E.TIMES.dip).toFixed(3)], ['STRAIGHT S', l.toFixed(3)]]; }
  const tau = Math.max(0, t - E.T0) * E.SL2; return [['TIME S', tau.toFixed(3)], ['BALLS', '4'], ['MEETINGS', String(E.MEET.filter(m => t >= m).length)]];
}
