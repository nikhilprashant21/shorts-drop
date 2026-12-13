const TM = E.terms, STG = E.STG, ST = E.ST;
function stage(t) { let j = 0; for (let i = 0; i < ST.length; i++) if (t >= ST[i][0]) j = i; return j; }
function pt(K, ph) { let x = 0, y = 0; const pts = [[0, 0]]; for (let i = 0; i < K; i++) { const [k, re, im] = TM[i]; const a = k * ph; x += re * Math.cos(a) - im * Math.sin(a); y += re * Math.sin(a) + im * Math.cos(a); pts.push([x, y]); } return pts; }
function screen(t) {
  const j = stage(t), K = STG[j], [a, b] = ST[j]; const u = clamp((t - a) / (b - a), 0, 1); const ph = j === ST.length - 1 && t > b ? TAU * ((t - a) / (b - a)) : TAU * u;
  const cx = 360, cy = 440, sc = 185; const X = p => cx + p[0] * sc, Y = p => cy + p[1] * sc;
  // target ghost
  ctx.strokeStyle = 'rgba(255,220,160,0.12)'; ctx.lineWidth = 2; ctx.beginPath(); for (let q = 0; q <= 120; q++) { const p = pt(64, TAU * q / 120).pop(); q ? ctx.lineTo(X(p), Y(p)) : ctx.moveTo(X(p), Y(p)); } ctx.stroke();
  // trace so far
  ctx.save(); ctx.strokeStyle = '#ffd36b'; ctx.shadowColor = '#ffcc55'; ctx.shadowBlur = 12; ctx.lineWidth = 3.5; ctx.beginPath(); const steps = Math.max(2, Math.floor(200 * Math.min(1, ph / TAU)));
  for (let q = 0; q <= steps; q++) { const p = pt(K, Math.min(ph, TAU) * q / steps).pop(); q ? ctx.lineTo(X(p), Y(p)) : ctx.moveTo(X(p), Y(p)); } ctx.stroke(); ctx.restore();
  // circles
  const P = pt(K, ph); ctx.lineWidth = 1.2;
  for (let i = 0; i < K; i++) { const r = Math.hypot(TM[i][1], TM[i][2]) * sc; if (r < 0.8) continue; ctx.strokeStyle = 'rgba(255,230,190,0.35)'; ctx.beginPath(); ctx.arc(X(P[i]), Y(P[i]), r, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgba(255,240,210,0.8)'; ctx.beginPath(); ctx.moveTo(X(P[i]), Y(P[i])); ctx.lineTo(X(P[i + 1]), Y(P[i + 1])); ctx.stroke(); }
  const e = P[K]; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X(e), Y(e), 5, 0, TAU); ctx.fill();
  glowTxt(K + (K === 1 ? ' circle' : ' circles'), W / 2, SY0 + 58, '30px ARCH', GOLD, 12);
  if (t >= E.END && t < E.END + 3) pill('A HEART!', SY0 + 104, t - E.END);
  tag('STAGE ' + (j + 1) + ' OF 9');
}
function lcdVals(t) { const j = stage(t); return [['CIRCLES', String(STG[j])], ['STAGE', String(j + 1)], ['LOOP %', String(Math.round(100 * clamp((t - ST[j][0]) / (ST[j][1] - ST[j][0]), 0, 1)))]]; }
