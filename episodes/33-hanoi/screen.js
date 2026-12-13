const HS = E.ST;
function stg(t) { let s = 0; for (let i = 0; i < HS.length; i++) if (t >= HS[i].t0 - 0.6) s = i; return s; }
function done(s, t) { const S = HS[s], M = S.mv.length; return Math.min(M, Math.max(0, Math.floor(M * (t - S.t0) / (S.t1 - S.t0)))); }
function state(s, k) { const S = HS[s]; const pegs = [[], [], []]; for (let d = S.n; d >= 1; d--) pegs[0].push(d); for (let i = 0; i < k; i++) { const [d, a, b] = S.mv[i]; pegs[a].pop(); pegs[b].push(d); } return pegs; }
function screen(t) {
  const s = stg(t), S = HS[s], k = done(s, t), P = state(s, k); const px = [170, 360, 550], base = 610, dh = Math.min(30, 300 / S.n);
  ctx.fillStyle = 'rgba(255,220,160,0.35)'; ctx.fillRect(90, base, 540, 8);
  px.forEach(x => { ctx.fillStyle = 'rgba(255,220,160,0.45)'; ctx.fillRect(x - 4, base - 330, 8, 330); });
  P.forEach((peg, i) => peg.forEach((d, j) => { const w = 34 + (d - 1) * (140 / Math.max(1, S.n - 1)); const y = base - (j + 1) * dh; const g = ctx.createLinearGradient(px[i] - w / 2, 0, px[i] + w / 2, 0);
    g.addColorStop(0, '#b36d10'); g.addColorStop(0.5, `hsl(${30 + d * 4}, 95%, ${70 - d * 2}%)`); g.addColorStop(1, '#b36d10'); ctx.fillStyle = g; rr(px[i] - w / 2, y + 1, w, dh - 2, Math.min(8, dh / 3)); ctx.fill(); }));
  const M = S.mv.length; txt(S.n + ' disks:  move ' + k + ' of ' + fmt(M), W / 2, SY0 + 52, '700 19px JBM', CREAM);
  if (k === M && t < S.t1 + 1.5) pill(fmt(M) + ' MOVES', SY0 + 96, t - S.t1, 'rgba(214,72,24,0.95)', 30);
  tag(S.n + ' DISKS');
}
function lcdVals(t) { const s = stg(t); return [['DISKS', String(HS[s].n)], ['MOVES', String(done(s, t))], ['NEEDED', String(HS[s].mv.length)]]; }
