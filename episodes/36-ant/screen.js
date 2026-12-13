function nAt(t) { if (t < 3) return 0; if (t < 15) return Math.min(200, Math.floor((t - 3) / 0.06)); return Math.min(E.N, 200 + Math.floor((E.N - 200) * Math.pow(clamp((t - 15) / 33, 0, 1), 1 / 0.85))); }
let AN = null; function ant(n) { if (!AN || AN.n > n) AN = { n: 0, g: new Map(), x: 0, y: 0, d: 0 }; while (AN.n < n) { const k = AN.x * 4096 + AN.y; const c = AN.g.get(k) || 0; AN.d = (AN.d + (c ? 3 : 1)) % 4; if (c) AN.g.delete(k); else AN.g.set(k, 1); AN.x += [0, 1, 0, -1][AN.d]; AN.y += [-1, 0, 1, 0][AN.d]; AN.n++; } return AN; }
function screen(t) {
  const n = nAt(t), A = ant(n); const cs = n < 200 ? 14 : 4.2; const cx = 360, cy = 440;
  ctx.save(); ctx.beginPath(); ctx.rect(SX0 + 4, SY0 + 70, SX1 - SX0 - 8, 400); ctx.clip();
  if (cs > 8) { ctx.strokeStyle = 'rgba(255,220,160,0.08)'; for (let i = -20; i <= 20; i++) { ctx.beginPath(); ctx.moveTo(cx + i * cs - cs / 2, 230); ctx.lineTo(cx + i * cs - cs / 2, 660); ctx.stroke(); ctx.beginPath(); ctx.moveTo(60, cy + i * cs - cs / 2); ctx.lineTo(660, cy + i * cs - cs / 2); ctx.stroke(); } }
  ctx.fillStyle = '#ffc94d'; for (const k of A.g.keys()) { const x = Math.round(k / 4096), y = k - x * 4096; ctx.fillRect(cx + x * cs - cs / 2, cy + y * cs - cs / 2, cs, cs); }
  ctx.save(); ctx.shadowColor = '#ff7a3d'; ctx.shadowBlur = 14; ctx.fillStyle = '#ff7a3d'; ctx.beginPath(); ctx.arc(cx + A.x * cs, cy + A.y * cs, Math.max(4, cs * 0.45), 0, TAU); ctx.fill(); ctx.restore(); ctx.restore();
  txt('step ' + fmt(n), W / 2, SY0 + 52, '700 19px JBM', CREAM);
  if (t >= E.HW && t < E.HW + 3) pill('HIGHWAY!', SY0 + 96, t - E.HW);
  tag(n < 200 ? 'STEP BY STEP' : t >= E.HW ? 'HIGHWAY' : 'FAST-FORWARD');
}
function lcdVals(t) { const n = nAt(t), A = ant(n); return [['STEPS', String(n)], ['GOLD CELLS', String(A.g.size)], ['FROM START', String(Math.round(Math.hypot(A.x, A.y)))]]; }
