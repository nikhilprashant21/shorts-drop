// Equation Beats kit: golden lab look. Reads events.json (shared with arr.py) and episode.json.
const W = 720, H = 1280;
const E = await fetch('events.json').then(r => r.json());
const EP = await fetch('episode.json').then(r => r.json());
const B = E.B;
const LC = ['#ffd36b', '#ffb347', '#ffe9a8', '#ff9a4d', '#ff7a3d'];
const cv = document.createElement('canvas'); cv.width = W; cv.height = H; document.body.appendChild(cv);
const ctx = cv.getContext('2d');

// ---------- assets ----------
const TEX = {};
for (const k of Object.keys(EP.formulas)) {
  const im = new Image(); im.src = 'tex/' + k + '.svg'; await im.decode(); TEX[k] = im;
}
// metal background, made once
const bg = document.createElement('canvas'); bg.width = W; bg.height = H;
{
  const g = bg.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#5a3a14'); gr.addColorStop(0.5, '#3d260b'); gr.addColorStop(1, '#241505');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const id = g.getImageData(0, 0, W, H); let s = 7;
  for (let i = 0; i < id.data.length; i += 4) { s = (s * 16807) % 2147483647; const n = (s / 2147483647 - 0.5) * 14; id.data[i] += n; id.data[i + 1] += n; id.data[i + 2] += n; }
  g.putImageData(id, 0, 0);
  // brushed streaks
  g.globalAlpha = 0.05; for (let y = 0; y < H; y += 3) { g.fillStyle = (y * 7919) % 5 < 2 ? '#fff' : '#000'; g.fillRect(0, y, W, 1); } g.globalAlpha = 1;
  // panel seams + rivets
  g.strokeStyle = 'rgba(0,0,0,0.55)'; g.lineWidth = 2;
  for (const y of [160, 736, 1016, 1200]) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.07)'; for (const y of [162, 738, 1018, 1202]) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  for (const y of [172, 1028, 1212]) for (const x of [14, W - 14]) rivet(g, x, y);
  // hazard stripes top + bottom
  for (const [y0, h] of [[0, 14], [H - 14, 14]]) {
    g.save(); g.beginPath(); g.rect(0, y0, W, h); g.clip();
    for (let x = -40; x < W + 40; x += 28) { g.fillStyle = '#f2c12e'; g.beginPath(); g.moveTo(x, y0 + h); g.lineTo(x + 14, y0); g.lineTo(x + 28, y0); g.lineTo(x + 14, y0 + h); g.fill(); }
    g.restore();
  }
}
function rivet(g, x, y) {
  const r = g.createRadialGradient(x - 1.5, y - 1.5, 0.5, x, y, 5); r.addColorStop(0, '#ffe2a0'); r.addColorStop(1, '#7a5418');
  g.fillStyle = r; g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill();
}

