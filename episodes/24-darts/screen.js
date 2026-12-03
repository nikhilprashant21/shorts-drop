const DP = E.P, DI = E.INS, DT = E.T, ND = DT.length;
function thrown(t) { let lo = 0, hi = ND; while (lo < hi) { const m = (lo + hi) >> 1; if (DT[m] <= t) lo = m + 1; else hi = m; } return lo; }
const PREF = (() => { const a = new Int32Array(ND + 1); for (let i = 0; i < ND; i++) a[i + 1] = a[i] + DI[i]; return a; })();
function screen(t) {
  const n = thrown(t), S = 380, x0 = 170, y0 = 262; const X = u => x0 + u * S, Y = v => y0 + S - v * S;
  ctx.fillStyle = 'rgba(255,220,160,0.05)'; ctx.fillRect(x0, y0, S, S); ctx.strokeStyle = 'rgba(255,220,160,0.7)'; ctx.lineWidth = 2; ctx.strokeRect(x0, y0, S, S);
  ctx.save(); ctx.strokeStyle = '#ffd36b'; ctx.shadowColor = '#ffcc55'; ctx.shadowBlur = 10; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x0, y0 + S, S, -Math.PI / 2, 0); ctx.stroke(); ctx.restore();
  const big = n > 150; const r = big ? 1.6 : 4;
  for (let i = 0; i < n; i++) { const [u, v] = DP[i]; ctx.fillStyle = DI[i] ? '#ffd36b' : '#7a4a14'; if (big) ctx.fillRect(X(u) - r, Y(v) - r, 2 * r, 2 * r); else { ctx.beginPath(); ctx.arc(X(u), Y(v), r, 0, TAU); ctx.fill(); } }
  for (let i = Math.max(0, n - (big ? 30 : 1)); i < n; i++) { const a = t - DT[i]; if (a < 0.25) { const [u, v] = DP[i]; ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = 14; ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.arc(X(u), Y(v), big ? 3 : 6, 0, TAU); ctx.fill(); ctx.restore(); } }
  const est = n ? 4 * PREF[n] / n : 0;
  glowTxt('π ≈ ' + (n ? est.toFixed(4) : '?'), W / 2, SY0 + 58, '36px ARCH', GOLD, 14);
  txt('4 × ' + fmt(PREF[n]) + ' / ' + fmt(n), W / 2, SY0 + 82, '700 15px JBM', CREAM);
  if (t >= E.END && t < E.END + 3) pill('π = 3.1416', SY0 + 230, t - E.END);
  tag(n < 10 ? 'ONE BY ONE' : t >= E.END ? '10,000 DARTS' : 'FAST-FORWARD');
}
function lcdVals(t) { const n = thrown(t); return [['DARTS', String(n)], ['INSIDE', String(PREF[n])], ['PI EST', n ? (4 * PREF[n] / n).toFixed(4) : '0.0000']]; }
