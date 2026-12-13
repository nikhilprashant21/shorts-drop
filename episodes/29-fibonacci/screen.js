const FF = E.F, FT = E.T;
const DIRS = ['up', 'right', 'down', 'left'];
const SQ = (() => { const s = [[0, 0, 1]]; let minx = 0, miny = 0, maxx = 1, maxy = 1;
  for (let i = 1; i < FF.length; i++) { const a = FF[i], d = DIRS[i % 4]; let x, y;
    if (d === 'right') { x = maxx; y = miny; } else if (d === 'down') { x = minx; y = maxy; } else if (d === 'left') { x = minx - a; y = miny; } else { x = minx; y = miny - a; }
    s.push([x, y, a]); minx = Math.min(minx, x); miny = Math.min(miny, y); maxx = Math.max(maxx, x + a); maxy = Math.max(maxy, y + a); } return s; })();
function cnt(t) { return FT.filter(x => x <= t).length; }
function screen(t) {
  const n = cnt(t); if (!n) { txt('a 1 × 1 square is coming...', W / 2, 440, '700 18px JBM', CREAM); tag('READY'); return; }
  let minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9; const k = Math.max(0, n - 1), f = clamp((t - FT[k]) / 0.8, 0, 1);
  for (let i = 0; i < n; i++) { const [x, y, a] = SQ[i]; minx = Math.min(minx, x); miny = Math.min(miny, y); maxx = Math.max(maxx, x + a); maxy = Math.max(maxy, y + a); }
  const sc = Math.min(560 / (maxx - minx), 400 / (maxy - miny)); const ox = 360 - sc * (minx + maxx) / 2, oy = 440 - sc * (miny + maxy) / 2;
  for (let i = 0; i < n; i++) { const [x, y, a] = SQ[i]; const X = ox + x * sc, Y = oy + y * sc, S = a * sc; const fresh = i === n - 1 && f < 1;
    ctx.save(); ctx.globalAlpha *= fresh ? f : 1; ctx.fillStyle = `hsla(${36 + (i % 5) * 4}, 80%, ${22 + (i % 3) * 5}%, 0.9)`; ctx.fillRect(X, Y, S, S); ctx.strokeStyle = '#ffd36b'; ctx.lineWidth = 1.5; ctx.strokeRect(X, Y, S, S);
    if (S > 26) txt(fmt(a), X + S / 2, Y + S / 2 + Math.min(S * 0.12, 14), '700 ' + Math.min(40, Math.floor(S * 0.3)) + 'px JBM', CREAM); ctx.restore(); }
  // spiral arcs
  ctx.save(); ctx.strokeStyle = '#fff3c8'; ctx.shadowColor = '#ffcc55'; ctx.shadowBlur = 10; ctx.lineWidth = 3;
  for (let i = 0; i < n; i++) { const [x, y, a] = SQ[i]; const X = ox + x * sc, Y = oy + y * sc, S = a * sc; const d = DIRS[i % 4]; let cx, cy, a0;
    if (d === 'right') { cx = X; cy = Y + S; a0 = -Math.PI / 2; } else if (d === 'down') { cx = X; cy = Y; a0 = 0; } else if (d === 'left') { cx = X + S; cy = Y; a0 = Math.PI / 2; } else { cx = X + S; cy = Y + S; a0 = Math.PI; }
    const sweep = (i === n - 1 ? f : 1) * Math.PI / 2; ctx.beginPath(); ctx.arc(cx, cy, S, a0, a0 + sweep); ctx.stroke(); }
  ctx.restore();
  const r = n >= 2 ? FF[n - 1] / FF[n - 2] : 1; txt(n >= 2 ? fmt(FF[n - 1]) + ' / ' + fmt(FF[n - 2]) + ' = ' + r.toFixed(5) : 'start: 1', W / 2, SY0 + 52, '700 19px JBM', n > 8 ? GOLD : CREAM);
  if (t >= E.END && t < E.END + 3) pill('φ = 1.6180', SY0 + 96, t - E.END);
  tag(n < 6 ? 'SQUARE BY SQUARE' : 'GOLDEN SPIRAL');
}
function lcdVals(t) { const n = cnt(t); return [['SQUARES', String(n)], ['SIDE', String(n ? FF[n - 1] : 0)], ['RATIO', n >= 2 ? (FF[n - 1] / FF[n - 2]).toFixed(4) : '1.0000']]; }
