const PF = E.F, NP = PF.length;
function ph(k, t) { return t < E.S ? 0 : TAU * PF[k] * (t - E.S); }
function screen(t) {
  const cx = 360, A = 230, y0 = 268, dy = 26.5;
  ctx.strokeStyle = 'rgba(255,220,170,0.25)'; ctx.setLineDash([4, 6]); ctx.beginPath(); ctx.moveTo(cx, y0 - 20); ctx.lineTo(cx, y0 + dy * (NP - 1) + 20); ctx.stroke(); ctx.setLineDash([]);
  const pts = [];
  for (let k = 0; k < NP; k++) { const x = cx + A * Math.cos(ph(k, t)); const y = y0 + k * dy; pts.push([x, y]);
    ctx.strokeStyle = 'rgba(255,220,170,0.18)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx - A - 14, y); ctx.lineTo(cx + A + 14, y); ctx.stroke(); }
  ctx.save(); ctx.strokeStyle = 'rgba(255,211,107,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore();
  pts.forEach(([x, y], k) => { const near = Math.abs(Math.cos(ph(k, t))) < 0.12; ctx.save(); ctx.shadowColor = '#ffcc55'; ctx.shadowBlur = near ? 18 : 8;
    const g = ctx.createRadialGradient(x - 3, y - 3, 1, x, y, 11); g.addColorStop(0, '#fffaf0'); g.addColorStop(1, near ? '#ffe9a8' : '#e0a030'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 10.5, 0, TAU); ctx.fill(); ctx.restore(); });
  const tp = Math.max(0, t - E.S); txt('looking down from above · ' + (t < E.S ? 'ready' : 't = ' + tp.toFixed(1) + ' s of 48'), W / 2, SY0 + 52, '700 17px JBM', CREAM);
  if (t >= E.END && t < E.END + 3) pill('IN SYNC!', SY0 + 100, t - E.END);
  tag(t >= E.END ? 'CYCLE COMPLETE' : 'PENDULUM WAVE');
}
function lcdVals(t) { let re = 0, im = 0; for (let k = 0; k < NP; k++) { re += Math.cos(ph(k, t)); im += Math.sin(ph(k, t)); } const sync = Math.hypot(re, im) / NP * 100; const tp = Math.max(0, t - E.S);
  return [['TIME S', tp.toFixed(1)], ['CYCLE %', String(Math.min(100, Math.floor(tp / 48 * 100)))], ['SYNC %', String(Math.round(sync))]]; }
