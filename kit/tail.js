window.renderFrame = (t) => {
  let z = 1; const pt = t - E.END; if (pt >= 0 && pt < 0.8) z = 1 + 0.025 * Math.sin(pt / 0.8 * Math.PI);
  ctx.setTransform(z, 0, 0, z, -(z - 1) * W / 2, -(z - 1) * H / 2);
  ctx.drawImage(bg, 0, 0); banner(); bezel(); screenBg(); screen(t); captions(t);
  let fl = 0; for (const f of E.flashes) { const a = t - f; if (a >= 0 && a < 0.35) fl = Math.max(fl, 1 - a / 0.35); }
  if (pt >= 0 && pt < 0.4) fl = 1 - pt / 0.4;
  screenFx(fl);
  lcds(t); formulaCard(t); piano(t); watermark();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  return cv.toDataURL('image/jpeg', 0.92);
};
window.ready = Promise.resolve();
