const DH = E.H, DX = E.X, DS = E.S, DF = E.FALL, ND = DH.length;
function angOwn(i, t) { const u = clamp((t - DS[i]) / DF[i], 0, 1); return (Math.PI / 2) * u * u; }
function ang(i, t) { let a = angOwn(i, t); if (i < ND - 1 && t >= DS[i + 1]) { const an = ang(i + 1, t), d = DX[i + 1] - 0.18 * DH[i + 1] - DX[i];
    const reach = (d + DH[i + 1] * Math.sin(an)) / DH[i]; if (reach < 1) a = Math.min(a, Math.asin(Math.max(0, reach))); } return a; }
function cur(t) { let k = 0; for (let i = 0; i < ND; i++) if (t >= DS[i]) k = i; return k; }
function screen(t) {
  const k = cur(t); const u = clamp((t - DS[k]) / DF[k], 0, 1);
  // camera: scale so current domino ~ 200px tall, follow it; smooth between dominoes
  const kk = Math.min(ND - 1, k + ease(u)); const i0 = Math.floor(kk), f = kk - i0, i1 = Math.min(ND - 1, i0 + 1);
  const hC = DH[i0] * (DH[i1] / DH[i0]) ** f, xC = DX[i0] + (DX[i1] - DX[i0]) * f;
  const sc = 230 / hC, gx = 330, gy = 630; const PX = x => gx + (x - xC) * sc;
  ctx.save(); ctx.beginPath(); ctx.rect(SX0, SY0, SX1 - SX0, 470); ctx.clip();
  ctx.strokeStyle = 'rgba(255,220,160,0.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(SX0, gy); ctx.lineTo(SX1, gy); ctx.stroke();
  // person for scale (1.7 m)
  const ph = 1.7 * sc; if (ph > 8 && ph < 2000) { const px = PX(DX[14] + 1.2); ctx.fillStyle = 'rgba(255,230,190,0.35)'; ctx.beginPath(); ctx.arc(px, gy - ph * 0.92, ph * 0.08, 0, TAU); ctx.fill(); ctx.fillRect(px - ph * 0.07, gy - ph * 0.84, ph * 0.14, ph * 0.84); if (ph > 30) txt('1.7 m person', px, gy - ph - 8, '700 12px JBM', 'rgba(255,230,190,0.7)'); }
  for (let i = 0; i < ND; i++) { const h = DH[i] * sc, w = 0.18 * DH[i] * sc; const x = PX(DX[i]); if (x - h > SX1 + 50 || x + h < SX0 - 50 || h < 0.6) continue;
    const a = ang(i, t); ctx.save(); ctx.translate(x, gy); ctx.rotate(a);
    const g = ctx.createLinearGradient(-w, 0, 0, 0); g.addColorStop(0, '#b36d10'); g.addColorStop(0.5, '#ffe28a'); g.addColorStop(1, '#c47d14');
    ctx.shadowColor = '#ffcc55'; ctx.shadowBlur = i === k ? 14 : 4; ctx.fillStyle = g; ctx.fillRect(-w, -h, w, h);
    if (h > 40) { ctx.fillStyle = 'rgba(60,30,0,0.55)'; ctx.fillRect(-w, -h * 0.5 - 1, w, 2); ctx.beginPath(); ctx.arc(-w / 2, -h * 0.75, Math.max(1.5, w * 0.12), 0, TAU); ctx.arc(-w / 2, -h * 0.25, Math.max(1.5, w * 0.12), 0, TAU); ctx.fill(); }
    ctx.restore(); }
  ctx.restore();
  const hk = DH[k]; glowTxt('domino ' + (k + 1) + ':  ' + (hk < 1 ? (hk * 100).toFixed(hk < 0.1 ? 1 : 0) + ' cm' : hk.toFixed(1) + ' m'), W / 2, SY0 + 64, '30px ARCH', GOLD, 14);
  if (t >= E.END && t < E.END + 3) pill('TIMBER!', SY0 + 120, t - E.END);
  tag(t >= E.END ? 'ALL 20 DOWN' : 'CHAIN REACTION');
}
function lcdVals(t) { const k = cur(t); return [['DOMINO', String(k + 1)], ['HEIGHT CM', String(Math.round(DH[k] * 100))], ['FALLEN', String(DS.filter((s, i) => t >= s + DF[i] * 0.95).length)]]; }
