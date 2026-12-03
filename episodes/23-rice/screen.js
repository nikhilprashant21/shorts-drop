const QT = E.T;
function sq(t) { return QT.filter(x => x <= t).length; }
function short(n) { const v = 2 ** (n - 1); if (v < 1000) return String(v); const u = [['K', 1e3], ['M', 1e6], ['B', 1e9], ['T', 1e12], ['Qa', 1e15], ['Qi', 1e18]]; let s = ''; for (const [k, d] of u) if (v >= d) s = Math.floor(v / d) + k; return s; }
function weight(n) { const kg = 2 ** (n - 1) * 25e-6; if (kg < 1) return (kg * 1000).toFixed(kg < 0.01 ? 2 : 1) + ' g'; if (kg < 1000) return kg.toFixed(1) + ' kg'; return fmt(Math.round(kg / 1000)) + ' tonnes'; }
const GR = []; { let s = 11; for (let i = 0; i < 16; i++) { s = (s * 16807) % 2147483647; const a = s / 2147483647; s = (s * 16807) % 2147483647; GR.push([a, s / 2147483647]); } }
function screen(t) {
  const n = sq(t), c = 46, x0 = 176, y0 = 270;
  for (let i = 0; i < 64; i++) { const r = Math.floor(i / 8), col = r % 2 ? 7 - i % 8 : i % 8; const x = x0 + col * c, y = y0 + (7 - r) * c; const k = i + 1;
    ctx.fillStyle = (r + col) % 2 ? 'rgba(90,55,15,0.9)' : 'rgba(150,100,35,0.9)'; ctx.fillRect(x, y, c, c);
    if (k <= n) { const a = t - QT[i]; const heat = Math.min(1, (k - 1) / 63);
      if (k <= 5) { ctx.fillStyle = '#fff3c8'; for (let j = 0; j < 2 ** (k - 1); j++) { const [u, v] = GR[j]; ctx.beginPath(); ctx.ellipse(x + 8 + u * (c - 16), y + 8 + v * (c - 16), 4, 2, u * 3, 0, TAU); ctx.fill(); } }
      else { ctx.save(); ctx.globalAlpha *= 0.35 + 0.65 * heat; ctx.shadowColor = '#ffcc55'; ctx.shadowBlur = a < 0.3 ? 16 : 0; ctx.fillStyle = a < 0.3 ? '#fff3c8' : '#ffc94d'; ctx.fillRect(x + 3, y + 3, c - 6, c - 6); ctx.restore(); }
      txt(short(k), x + c / 2, y + c - 6, '700 11px JBM', k <= 5 ? CREAM : '#3a2408'); } }
  ctx.strokeStyle = 'rgba(255,220,160,0.7)'; ctx.lineWidth = 2; ctx.strokeRect(x0, y0, 8 * c, 8 * c);
  if (n > 0) { glowTxt('square ' + n + ':  ' + (n < 40 ? fmt(2 ** (n - 1)) : (2 ** (n - 1)).toExponential(1).replace('e+', ' × 10^')) + ' grains', W / 2, SY0 + 54, '700 19px JBM', GOLD, 10); txt('≈ ' + weight(n), W / 2, SY0 + 76, '700 15px JBM', CREAM); }
  if (t >= E.END && t < E.END + 3) pill('9.2 QUINTILLION!', SY0 + 260, t - E.END, 'rgba(214,72,24,0.95)', 30);
  tag(t >= E.END ? 'BOARD FULL' : 'DOUBLING');
}
function lcdVals(t) { const n = sq(t); const v = n ? 2 ** (n - 1) : 0; return [['SQUARE', String(n)], ['DIGITS', String(n ? Math.floor(Math.log10(v)) + 1 : 0)], (v * 25e-9 < 1e8 ? ['TONNES', n ? String(Math.round(v * 25e-9)) : '0'] : ['BN TONNES', (v * 25e-18).toFixed(1)])]; }
