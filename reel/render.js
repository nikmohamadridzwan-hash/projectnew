// Renders reel.html frame-by-frame to MP4 (1080x1920, 30fps) with a generated soundtrack.
// Usage: node render.js [out.mp4] [--stills]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const FPS = 30, DUR = 30;
const out = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : path.join(__dirname, 'telecom-network-reel.mp4');
const stills = process.argv.includes('--stills');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto('file://' + path.join(__dirname, 'reel.html') + '?render');
  await page.evaluate(() => document.fonts.ready);
  if (stills) {
    for (const t of [1.5, 6, 11, 16, 21, 25, 29]) {
      await page.evaluate(t => renderFrame(t), t);
      const b64 = await page.evaluate(() => document.getElementById('c').toDataURL('image/jpeg', 0.85).split(',')[1]);
      require('fs').writeFileSync(path.join(__dirname, `still_${t}.jpg`), Buffer.from(b64, 'base64'));
    }
    await browser.close(); return;
  }
  // Soundtrack: soft pad + data "ticks", all synthesized.
  const audio = `aevalsrc='0.10*sin(2*PI*110*t)*(0.6+0.4*sin(2*PI*0.25*t))+0.06*sin(2*PI*164.81*t)*(0.6+0.4*sin(2*PI*0.17*t+1))+0.05*sin(2*PI*220*t)+0.04*sin(2*PI*329.63*t)*(0.5+0.5*sin(2*PI*0.5*t))+0.05*sin(2*PI*1760*t)*exp(-40*mod(t,0.5))+0.05*sin(2*PI*55*t)*exp(-6*mod(t,1))':s=44100:d=${DUR}`;
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error',
    '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-f', 'lavfi', '-i', audio,
    '-filter_complex', `[1:a]lowpass=f=4000,afade=t=in:d=1,afade=t=out:st=${DUR - 1.5}:d=1.5,volume=1.4[a]`,
    '-map', '0:v', '-map', '[a]',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '19', '-r', String(FPS),
    '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const N = FPS * DUR;
  for (let i = 0; i < N; i++) {
    const b64 = await page.evaluate(t => { renderFrame(t); return document.getElementById('c').toDataURL('image/jpeg', 0.95).split(',')[1]; }, i / FPS);
    if (!ff.stdin.write(Buffer.from(b64, 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 150 === 0) console.log(`frame ${i}/${N}`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log('wrote', out);
})();
