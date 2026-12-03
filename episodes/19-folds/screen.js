const FT = E.T;
function folds(t) { return FT.filter(x => x <= t).length; }
function hAt(t) { // smooth thickness in metres (log-interpolated during a fold)
  const n = folds(t); if (n === 0) return 1e-4; const a = clamp((t - FT[n - 1]) / 0.35, 0, 1); return 1e-4 * 2 ** (n - 1 + ease(a)); }
function fmtH(h) { if (h < 0.01) return (h * 1000).toFixed(1) + ' mm'; if (h < 1) return (h * 100).toFixed(1) + ' cm'; if (h < 1000) return h.toFixed(h < 10 ? 2 : 0) + ' m'; return fmt(Math.round(h / 1000)) + ' km'; }
function screen(t) {
  const h = hAt(t), n = folds(t); const lh = Math.log10(h);
  const top = Math.max(lh + 0.6, -2.4), lo = top - 3.2; const Y0 = 640, Y1 = 250;
  const Y = v => Y0 - (Y1 - Y0) * -(Math.log10(v) - lo) / (top - lo);
  // ruler
  ctx.save(); ctx.beginPath(); ctx.rect(SX0, 230, SX1 - SX0, 420); ctx.clip();
  for (let d = Math.floor(lo); d <= top; d++) { const y = Y(10 ** d); ctx.strokeStyle = 'rgba(255,210,140,0.18)'; ctx.beginPath(); ctx.moveTo(110, y); ctx.lineTo(SX1 - 10, y); ctx.stroke();
    txt(fmtH(10 ** d), 104, y + 4, '400 12px JBR', 'rgba(255,220,170,0.7)', 'right'); }
  // tower
  const tx = 300, tw = 70; const g = ctx.createLinearGradient(tx, 0, tx + tw, 0); g.addColorStop(0, '#c47d14'); g.addColorStop(0.5, '#ffe28a'); g.addColorStop(1, '#b36d10');
  const yt = Y(h); ctx.save(); ctx.shadowColor = '#ffcc55'; ctx.shadowBlur = 16; ctx.fillStyle = g; ctx.fillRect(tx, yt, tw, 660 - yt); ctx.restore();
  ctx.strokeStyle = 'rgba(120,70,10,0.35)'; for (let y = yt + 4; y < 660; y += 5) { ctx.beginPath(); ctx.moveTo(tx, y); ctx.lineTo(tx + tw, y); ctx.stroke(); }
  // landmarks
  for (const [f, name, hm] of E.LM) { const y = Y(hm); if (y < 200 || y > 700) continue; const passed = n >= f;
    if (f === 42) { ctx.save(); ctx.shadowColor = '#fff3c8'; ctx.shadowBlur = passed ? 30 : 12; const mg = ctx.createRadialGradient(470, y - 4, 4, 480, y, 46); mg.addColorStop(0, '#fffbe8'); mg.addColorStop(1, '#b8a47a'); ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(480, y, 42, 0, TAU); ctx.fill(); ctx.restore(); }
    ctx.strokeStyle = passed ? GOLD : 'rgba(255,220,170,0.5)'; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(tx + tw + 6, y); ctx.lineTo(f === 42 ? 436 : 420, y); ctx.stroke(); ctx.setLineDash([]);
    txt(name, f === 42 ? 470 : 428, f === 42 ? y + 64 : y + 5, '700 15px JBM', passed ? GOLD : CREAM, f === 42 ? 'center' : 'left'); }
  ctx.restore();
  glowTxt(fmtH(h), W / 2, SY0 + 64, '40px ARCH', GOLD, 14);
  txt(n === 0 ? 'one sheet: 0.1 mm thick' : 'fold ' + n + ':  ' + (n <= 20 ? fmt(2 ** n) + ' layers' : '2^' + n + ' layers'), W / 2, SY0 + 94, '700 17px JBM', CREAM);
  if (t >= E.MOON && t < E.MOON + 3) pill('THE MOON!', SY0 + 140, t - E.MOON);
  tag(t >= E.MOON ? 'FOLD 42 · MOON REACHED' : n <= 10 ? 'REAL FOLDS' : 'FAST-FORWARD');
}
function lcdVals(t) { const h = hAt(t), n = folds(t); return [['FOLDS', String(n)], h < 1e5 ? ['HEIGHT M', h < 1 ? h.toFixed(3) : String(Math.round(h))] : ['HEIGHT KM', String(Math.round(h / 1000))], ['TO MOON %', (Math.min(1, h / 3.844e8) * 100).toFixed(h < 3.844e6 ? 4 : 1)]]; }
