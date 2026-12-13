const PN = E.N, PP = E.P;
function nAt(t) { if (t < 3) return 0; if (t < 15) return Math.min(49, Math.floor((t - 3) / 0.25) + 1); const u = clamp((t - 15) / 27, 0, 1); return Math.min(PN, 49 + Math.floor((PN - 49) * Math.pow(u, 1 / 0.7))); }
const SP = (() => { const a = [[0, 0]]; let x = 0, y = 0, d = 0, len = 1; const dx = [1, 0, -1, 0], dy = [0, -1, 0, 1]; while (a.length < PN) { for (let r = 0; r < 2; r++) { for (let i = 0; i < len && a.length < PN; i++) { x += dx[d]; y += dy[d]; a.push([x, y]); } d = (d + 1) % 4; } len++; } return a; })();
function screen(t) {
  const n = nAt(t); const span = Math.max(3, Math.ceil(Math.sqrt(Math.max(n, 9)))); const cs = Math.min(64, 410 / span); const cx = 360, cy = 440;
  for (let k = 0; k < n; k++) { const [x, y] = SP[k]; const px = cx + x * cs, py = cy + y * cs; const pr = PP[k];
    if (cs > 20) { ctx.fillStyle = pr ? 'rgba(255,211,107,0.95)' : 'rgba(90,60,20,0.6)'; rr(px - cs * 0.44, py - cs * 0.44, cs * 0.88, cs * 0.88, 4); ctx.fill(); txt(String(k + 1), px, py + cs * 0.15, '700 ' + Math.floor(cs * 0.38) + 'px JBM', pr ? '#3a2408' : 'rgba(255,230,190,0.6)'); }
    else { ctx.fillStyle = pr ? '#ffd36b' : 'rgba(110,70,20,0.35)'; const s = pr ? cs * 0.9 : cs * 0.45; ctx.fillRect(px - s / 2, py - s / 2, s, s); } }
  txt(n ? 'numbers: ' + fmt(n) : 'start at 1, spiral outwards', W / 2, SY0 + 52, '700 18px JBM', CREAM);
  if (t >= E.END && t < E.END + 3) pill('DIAGONALS!', SY0 + 96, t - E.END);
  tag(n <= 49 ? 'ONE BY ONE' : t >= E.END ? 'ULAM SPIRAL' : 'FAST-FORWARD');
}
function lcdVals(t) { const n = nAt(t); let p = 0; for (let k = 0; k < n; k++) p += PP[k]; return [['NUMBERS', String(n)], ['PRIMES', String(p)], ['PRIME %', n ? (100 * p / n).toFixed(1) : '0.0']]; }
