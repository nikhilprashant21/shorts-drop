const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function txt(s, x, y, font, color, align = 'center') { ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.fillText(s, x, y); }
function glowTxt(s, x, y, font, color, blur = 14, align = 'center') { ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = blur; txt(s, x, y, font, color, align); ctx.restore(); }
function typeOn(s, t, t0, cps = 40) { const n = Math.floor((t - t0) * cps); return n <= 0 ? '' : s.slice(0, n); }
const SX0 = 58, SX1 = 662, SY0 = 188, SY1 = 700, TAU = Math.PI * 2;
// ---- shared pieces driven by episode.json; the episode supplies screen(t) and lcdVals(t) ----
const T_ = v => typeof v === 'number' ? v : (v.startsWith('E.') ? E[v.slice(2)] : Number(v));
const CREAM = '#ffe9c2', GOLD = '#ffd36b', AMBER = '#d9821f';
const fmt = v => v.toLocaleString('en-US');
const ease = u => u < 0 ? 0 : u > 1 ? 1 : u * u * (3 - 2 * u);
function banner() {
  const s = EP.banner; let fs = 38; ctx.font = fs + 'px ARCH'; while (ctx.measureText(s).width > 600 && fs > 26) { fs -= 2; ctx.font = fs + 'px ARCH'; }
  const w = ctx.measureText(s).width + 40;
  ctx.save(); ctx.shadowColor = 'rgba(60,30,0,0.6)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
  const g = ctx.createLinearGradient(0, 34, 0, 96); g.addColorStop(0, '#f2a633'); g.addColorStop(1, '#c9701a'); ctx.fillStyle = g; rr((W - w) / 2, 34, w, 62, 12); ctx.fill(); ctx.restore();
  txt(s, W / 2, 65 + fs * 0.37, fs + 'px ARCH', '#fff8e6');
  ctx.font = '700 22px JBM'; const w2 = ctx.measureText(EP.sub).width + 28;
  ctx.fillStyle = '#fff4dc'; rr((W - w2) / 2, 104, w2, 38, 8); ctx.fill(); txt(EP.sub, W / 2, 130, '700 22px JBM', '#3a2408');
}
function tag(s) { ctx.font = '700 15px JBM'; const tw = ctx.measureText(s).width + 20; ctx.fillStyle = AMBER; rr(SX0 + 8, SY0 + 8, tw, 26, 6); ctx.fill(); txt(s, SX0 + 18, SY0 + 26, '700 15px JBM', '#fff8e6', 'left'); }
function pill(s, y, a, col = 'rgba(214,72,24,0.95)', fs = 34) { ctx.save(); ctx.translate(W / 2, y); const k = 1 + 0.3 * Math.max(0, 1 - a * 4); ctx.scale(k, k); ctx.font = fs + 'px ARCH'; const w = ctx.measureText(s).width + 40; ctx.fillStyle = col; rr(-w / 2, -fs * 0.85, w, fs * 1.45, 10); ctx.fill(); txt(s, 0, fs * 0.3, fs + 'px ARCH', '#fff8e6'); ctx.restore(); }
function captions(t) {
  let c = null; for (const x of EP.captions) if (t >= T_(x[0])) c = [T_(x[0]), x[1]]; if (!c) return;
  let fs = 25; ctx.font = fs + 'px ARCH'; while (ctx.measureText(c[1]).width > 560 && fs > 18) { fs -= 1; ctx.font = fs + 'px ARCH'; }
  const w = ctx.measureText(c[1]).width + 30; const y = 680;
  ctx.fillStyle = 'rgba(40,22,4,0.9)'; rr(W / 2 - w / 2, y - 26, w, 38, 8); ctx.fill();
  glowTxt(typeOn(c[1], t, c[0], 40), W / 2, y + 2, fs + 'px ARCH', GOLD, 10);
}
function segText(v, xr, y) { // 7-segment text with a drawn decimal point (the font's '.' is invisible)
  const [ip, fp] = String(v).split('.'); ctx.font = '30px SEG'; ctx.textAlign = 'right';
  const draw = (str, x, ghost) => { ctx.fillStyle = '#2a1e08'; ctx.fillText(str.replace(/[0-9]/g, '8'), x, y); ctx.save(); ctx.shadowColor = '#ffae2a'; ctx.shadowBlur = 10; ctx.fillStyle = '#ffb436'; ctx.fillText(str, x, y); ctx.restore(); };
  if (fp === undefined) { draw(ip, xr); return; }
  const fw = ctx.measureText(fp).width; draw(fp, xr); const dx = xr - fw - 7; ctx.save(); ctx.shadowColor = '#ffae2a'; ctx.shadowBlur = 8; ctx.fillStyle = '#ffb436'; ctx.beginPath(); ctx.arc(dx + 3.5, y - 2.5, 3, 0, TAU); ctx.fill(); ctx.restore(); draw(ip, dx - 1);
}
function lcds(t) {
  const y = 754, gap = 10, w = (W - 72 - gap * 2) / 3; const vals = lcdVals(t);
  for (let q = 0; q < 3; q++) {
    const x = 36 + q * (w + gap);
    ctx.fillStyle = '#1c1004'; rr(x, y, w, 72, 8); ctx.fill(); ctx.strokeStyle = '#a77a2c'; ctx.lineWidth = 2; rr(x, y, w, 72, 8); ctx.stroke();
    txt(vals[q][0], x + 10, y + 17, '700 11px JBM', '#c89a3a', 'left');
    segText(vals[q][1], x + w - 12, y + 60);
  }
}
function formulaCard(t) {
  let k = null, cap = ''; for (const c of EP.cards) if (t >= T_(c[0])) { k = c[1]; cap = c[2]; } if (!k) return;
  const y = 852, h = 104;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
  ctx.fillStyle = '#fbefd2'; rr(48, y, W - 96, h, 6); ctx.fill(); ctx.restore();
  ctx.fillStyle = 'rgba(120,90,40,0.08)'; for (let yy = y + 8; yy < y + h; yy += 7) ctx.fillRect(56, yy, W - 112, 1);
  const im = TEX[k]; const sc = Math.min(62 / im.height, 590 / im.width); const iw = im.width * sc, ih = im.height * sc;
  ctx.drawImage(im, W / 2 - iw / 2, y + 6 + (64 - ih) / 2, iw, ih);
  txt(cap, W / 2, y + h - 12, '700 14px JBM', '#5b4a2c');
  ctx.fillStyle = 'rgba(240,220,150,0.55)'; ctx.save(); ctx.translate(70, y + 4); ctx.rotate(-0.5); ctx.fillRect(-22, -8, 44, 16); ctx.restore();
  ctx.save(); ctx.translate(W - 70, y + 4); ctx.rotate(0.5); ctx.fillRect(-22, -8, 44, 16); ctx.restore();
}
