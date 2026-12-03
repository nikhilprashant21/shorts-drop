import { createRequire } from 'module'; import { spawn } from 'child_process'; import fs from 'fs';
const require = createRequire('/opt/npm-tools/node_modules/'); const { chromium } = require('playwright');
const E = JSON.parse(fs.readFileSync('events.json')); const FR = 30;
const total = Math.round(E.DUR * FR); const CH = 4; const per = Math.ceil(total / CH);
const ci = Number(process.argv[2]); const f0 = ci * per, f1 = Math.min(total, f0 + per);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 720, height: 1280 } }); p.on('pageerror', e => console.log('ERR', e.message));
await p.goto('http://localhost:'+(process.env.PORT||8150)+'/index.html'); await p.waitForFunction('window.READY === true', null, { timeout: 60000 });
fs.mkdirSync('out', { recursive: true }); const tmp = `out/c${ci}.tmp.mp4`;
const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
const done = new Promise(r => ff.on('exit', r));
for (let f = f0; f < f1; f++) { const d = await p.evaluate(t => window.renderFrame(t), f / FR); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
ff.stdin.end(); if (await done !== 0) throw new Error('ffmpeg'); fs.renameSync(tmp, `out/c${ci}.mp4`); console.log('chunk', ci, 'done', f1 - f0); await b.close();
