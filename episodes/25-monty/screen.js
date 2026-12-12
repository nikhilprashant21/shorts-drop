const GT = E.T, NG = GT.length;
function done(t) { const n = games(t); if (n > 0 && n <= 6 && t - GT[n - 1] < 1.4) return n - 1; return n; }
function games(t) { let lo = 0, hi = NG; while (lo < hi) { const m = (lo + hi) >> 1; if (GT[m] <= t) lo = m + 1; else hi = m; } return lo; }
function door(x, y, w, h, open, label, hl, content) {
  ctx.save(); if (hl) { ctx.shadowColor = '#ffcc55'; ctx.shadowBlur = 18; }
  ctx.fillStyle = 'rgba(30,18,4,0.9)'; ctx.fillRect(x, y, w, h); ctx.restore();
  if (open) { txt(content === 'car' ? '🚗' : '🐐', x + w / 2, y + h * 0.62, (w * 0.5) + 'px sans-serif', '#fff'); }
  const ow = open ? w * 0.18 : w; const g = ctx.createLinearGradient(x, 0, x + ow, 0); g.addColorStop(0, '#b36d10'); g.addColorStop(0.5, '#ffe28a'); g.addColorStop(1, '#c47d14');
  ctx.fillStyle = g; ctx.fillRect(x, y, ow, h); if (!open) { ctx.fillStyle = '#5a3a10'; ctx.beginPath(); ctx.arc(x + w * 0.82, y + h * 0.55, 5, 0, TAU); ctx.fill(); txt(label, x + w / 2, y + h * 0.3, '30px ARCH', '#5a3a10'); }
  if (hl) { ctx.strokeStyle = '#fff3c8'; ctx.lineWidth = 3; ctx.strokeRect(x - 3, y - 3, w + 6, h + 6); }
}
function screen(t) {
  const n = games(t); const i = Math.max(0, Math.min(NG - 1, n - 1)); const since = n ? t - GT[i] : -1; const slow = i < 6 && n > 0;
  const w = 120, h = 170, y = 250, xs = [130, 300, 470];
  for (let d = 0; d < 3; d++) {
    const opened = n === 0 ? false : slow ? (d === E.host[i] && since > 0.7) || since > 1.4 : true;
    const content = d === E.car[i] ? 'car' : 'goat';
    door(xs[d], y, w, h, opened, String(d + 1), n > 0 && d === E.pick[i], content);
  }
  if (n > 0 && (!slow || since > 1.4)) { const sw = E.car[i] !== E.pick[i]; txt('game ' + fmt(n) + ':  ' + (sw ? 'SWITCH wins' : 'STAY wins'), W / 2, y + h + 34, '700 18px JBM', sw ? GOLD : CREAM); }
  else txt(n === 0 ? 'one car, two goats' : since < 0.7 ? 'you pick door ' + (E.pick[i] + 1) : 'host opens door ' + (E.host[i] + 1) + ': a goat', W / 2, y + h + 34, '700 18px JBM', CREAM);
  // tally bars
  const nd = done(t), j = nd - 1; const cs = nd ? E.CS[j] : 0, cw = nd ? E.CW[j] : 0, tot = Math.max(1, nd); const bx = 140, bw = 440, by = 500;
  [['STAY', cs, '#c9a06a'], ['SWITCH', cw, '#ffd36b']].forEach(([lab, v, col], k) => { const yy = by + k * 56;
    txt(lab, bx - 10, yy + 26, '700 16px JBM', CREAM, 'right'); ctx.fillStyle = 'rgba(255,220,160,0.12)'; rr(bx, yy, bw, 36, 8); ctx.fill();
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 10; ctx.fillStyle = col; rr(bx, yy, Math.max(8, bw * v / tot), 36, 8); ctx.fill(); ctx.restore();
    txt((100 * v / tot).toFixed(1) + '%', bx + bw - 8, yy + 25, '700 17px JBM', '#2a1806', 'right'); });
  if (t >= E.END && t < E.END + 3) pill('SWITCH: 2 IN 3', SY0 + 70, t - E.END);
  tag(n <= 6 ? 'GAME BY GAME' : t >= E.END ? '1,000 GAMES' : 'FAST-FORWARD');
}
function lcdVals(t) { const n = done(t), i = Math.max(0, n - 1); return [['GAMES', String(n)], ['STAY WINS', String(n ? E.CS[i] : 0)], ['SWITCH WINS', String(n ? E.CW[i] : 0)]]; }
