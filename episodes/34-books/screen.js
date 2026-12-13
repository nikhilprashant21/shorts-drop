function nb(t) { return E.T.filter(x => x <= t).length; }
function Hs(n) { let s = 0; for (let k = 1; k <= n; k++) s += 1 / k; return s; }
function screen(t) {
  const n = nb(t); if (!n) { txt('a table edge and a pile of books', W / 2, 440, '700 18px JBM', CREAM); tag('READY'); return; }
  const over = Hs(n) / 2; const L = Math.min(150, 360 / (over + 1)); const bh = Math.min(26, 300 / n); const ex = 250, ty = 620;
  ctx.fillStyle = 'rgba(120,75,25,0.95)'; ctx.fillRect(SX0, ty, ex - SX0, 30); ctx.strokeStyle = '#ffd36b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ex, ty - 330); ctx.lineTo(ex, ty + 30); ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]);
  // book k from top (1..n): right end at ex + L*sum_{j=k}^{n} 1/(2j)
  for (let k = n; k >= 1; k--) { let r = 0; for (let j = k; j <= n; j++) r += 1 / (2 * j); const x1 = ex + L * r, x0 = x1 - L, y = ty - (n - k + 1) * bh; const fresh = k === n && t - E.T[n - 1] < 0.4;
    const g = ctx.createLinearGradient(0, y, 0, y + bh); g.addColorStop(0, `hsl(${28 + (k % 5) * 6}, 85%, ${58 - (k % 3) * 8}%)`); g.addColorStop(1, '#7a4a14'); ctx.fillStyle = fresh ? '#fff3c8' : g; ctx.fillRect(x0, y + 1, L, bh - 2); }
  ctx.save(); ctx.strokeStyle = '#ff8a4c'; ctx.lineWidth = 2; const xr = ex + L * over; ctx.beginPath(); ctx.moveTo(ex, ty - n * bh - 18); ctx.lineTo(xr, ty - n * bh - 18); ctx.stroke(); ctx.restore();
  txt(n + (n === 1 ? ' book' : ' books') + ':  overhang ' + over.toFixed(3) + ' book-lengths', W / 2, SY0 + 52, '700 18px JBM', over >= 1 ? GOLD : CREAM);
  if (t >= E.B4 && t < E.B4 + 2.5) pill('FULLY OFF THE TABLE!', SY0 + 96, t - E.B4, 'rgba(201,112,26,0.95)', 26);
  if (t >= E.END && t < E.END + 3) pill('NO LIMIT!', SY0 + 96, t - E.END);
  tag(n <= 8 ? 'BOOK BY BOOK' : 'FAST-FORWARD');
}
function lcdVals(t) { const n = nb(t); return [['BOOKS', String(n)], ['OVERHANG', (Hs(n) / 2).toFixed(3)], ['NEXT ADDS', n ? (1 / (2 * (n + 1))).toFixed(3) : '0.500']]; }
