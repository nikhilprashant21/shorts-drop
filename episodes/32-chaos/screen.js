function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const VX = [[360, 236], [128, 640], [592, 640]], CC = ['#ffe28a', '#ff9a4d', '#ffc94d'];
function nAt(t) { if (t < 3) return 0; if (t < 15) return Math.min(20, Math.floor((t - 3) / 0.6) + 1); return Math.min(E.N, 20 + Math.floor((E.N - 20) * Math.pow(clamp((t - 15) / 30, 0, 1), 1 / 0.8))); }
const CV = document.createElement('canvas'); CV.width = W; CV.height = H; const cg = CV.getContext('2d');
let ST = null; function adv(n) { if (!ST || ST.n > n) { cg.clearRect(0, 0, W, H); ST = { n: 0, r: rng(32), x: 360, y: 480, last: [], lv: 0 }; }
  while (ST.n < n) { const v = Math.floor(ST.r() * 3); const nx = (ST.x + VX[v][0]) / 2, ny = (ST.y + VX[v][1]) / 2; ST.last.push([ST.x, ST.y, nx, ny, v]); if (ST.last.length > 3) ST.last.shift();
    ST.x = nx; ST.y = ny; ST.lv = v; cg.fillStyle = CC[v]; const r = ST.n < 20 ? 3.5 : 1.1; cg.beginPath(); cg.arc(nx, ny, r, 0, TAU); cg.fill(); ST.n++; } return ST; }
function screen(t) {
  const n = nAt(t), S = adv(n);
  VX.forEach(([x, y], i) => { ctx.save(); ctx.shadowColor = CC[i]; ctx.shadowBlur = 14; ctx.fillStyle = CC[i]; ctx.beginPath(); ctx.arc(x, y, 8, 0, TAU); ctx.fill(); ctx.restore(); txt(String(i + 1), x, y + (i ? 26 : -14), '700 16px JBM', CREAM); });
  ctx.drawImage(CV, 0, 0);
  if (n > 0 && n <= 20) { const [x0, y0, x1, y1, v] = S.last[S.last.length - 1]; ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(255,230,190,0.7)'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(VX[v][0], VX[v][1]); ctx.stroke(); ctx.setLineDash([]);
    ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = 14; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x1, y1, 6, 0, TAU); ctx.fill(); ctx.restore(); txt('rolled corner ' + (v + 1) + ': jump halfway', W / 2, SY0 + 52, '700 17px JBM', CREAM); }
  else txt(fmt(n) + ' dots', W / 2, SY0 + 52, '700 18px JBM', CREAM);
  if (t >= E.END && t < E.END + 3) pill('SIERPINSKI!', SY0 + 96, t - E.END);
  tag(n <= 20 ? 'ONE JUMP AT A TIME' : 'FAST-FORWARD');
}
function lcdVals(t) { const n = nAt(t); return [['DOTS', String(n)], ['CORNERS', '3'], ['LAST ROLL', String(n ? ST.lv + 1 : 0)]]; }
