// Renders the SMART B2B reels to MP4 (1080x1920, 30fps, synthesized music bed).
// Usage: node render.js            -> all reels into out/
//        node render.js 3 7        -> only reels 3 and 7
//        node render.js --stills   -> contact-sheet stills into out/stills/
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const http = require('http'), fs = require('fs'), path = require('path');
const FPS = 30, ROOT = __dirname, OUT = path.join(ROOT, 'out');
const args = process.argv.slice(2), stills = args.includes('--stills');
const only = args.filter(a => /^\d+$/.test(a)).map(Number);

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});

const frame = page => page.evaluate(() => document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]);

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/index.html?render`;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto(base); await page.evaluate(() => ready);
  const info = await page.evaluate(() => reelInfo());
  fs.mkdirSync(stills ? path.join(OUT, 'stills') : OUT, { recursive: true });
  for (const r of info) {
    if (only.length && !only.includes(r.idx)) continue;
    await page.evaluate(i => setReel(i), r.idx);
    if (stills) {
      const times = await page.evaluate(i => REELS[i - 1].scenes.map(s => s.a + Math.min(s.d - 0.4, s.d * 0.85)), r.idx);
      for (const [k, t] of times.entries()) {
        await page.evaluate(t => renderFrame(t), t);
        fs.writeFileSync(path.join(OUT, 'stills', `${r.slug}_${k}.jpg`), Buffer.from(await frame(page), 'base64'));
      }
      console.log('stills', r.slug); continue;
    }
    // Voice-over: vo/<slug>_<k>.mp3 per scene. Each scene is stretched to fit its line.
    const VO_LEAD = 0.35, VO_TAIL = 0.6;
    const base = await page.evaluate(i => REELS[i - 1].scenes.map(s => s.d), r.idx);
    const voFiles = base.map((_, k) => path.join(ROOT, 'vo', `${r.slug}_${k}.mp3`));
    const hasVO = voFiles.every(f => fs.existsSync(f));
    const starts = [];
    if (hasVO) {
      const ds = voFiles.map((f, k) => {
        const len = parseFloat(require('child_process').execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
        return Math.max(base[k], VO_LEAD + len + VO_TAIL + (k === base.length - 1 ? 0.8 : 0));
      });
      r.dur = await page.evaluate(([i, ds]) => setDurations(i, ds), [r.idx, ds]);
      let t = 0; ds.forEach(d => { starts.push(t); t += d; });
    }
    const dur = r.dur, N = Math.round(dur * FPS), file = path.join(OUT, `smart-b2b-${r.slug}.mp4`);
    // Music bed: warm major pad + gentle pulse + soft ticks (fully synthesized, royalty-free).
    const root = [130.81, 146.83, 164.81, 174.61, 196.0][r.idx % 5];
    const a = `aevalsrc='0.07*sin(2*PI*${root}*t)*(0.6+0.4*sin(2*PI*0.25*t))+0.05*sin(2*PI*${root * 1.25}*t)*(0.6+0.4*sin(2*PI*0.2*t+1))+0.05*sin(2*PI*${root * 1.5}*t)+0.03*sin(2*PI*${root * 2}*t)*(0.5+0.5*sin(2*PI*0.5*t))+0.04*sin(2*PI*${root * 8}*t)*exp(-35*mod(t,0.5))+0.07*sin(2*PI*${root / 2}*t)*exp(-5*mod(t,1))':s=44100:d=${dur}`;
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-f', 'lavfi', '-i', a, ...(hasVO ? voFiles.flatMap(f => ['-i', f]) : []),
      '-filter_complex', `[1:a]lowpass=f=5000,afade=t=in:d=0.8,afade=t=out:st=${dur - 1.2}:d=1.2,volume=${hasVO ? 0.55 : 1.5}[m]` +
        (hasVO ? ';' + voFiles.map((_, k) => `[${k + 2}:a]aresample=44100,adelay=${Math.round((starts[k] + VO_LEAD) * 1000)}:all=1,volume=1.6[v${k}]`).join(';') +
          `;[m]${voFiles.map((_, k) => `[v${k}]`).join('')}amix=inputs=${voFiles.length + 1}:duration=first:normalize=0,alimiter=limit=0.95[a]` : ';[m]anull[a]'),
      '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '20', '-r', String(FPS),
      '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', file], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < N; i++) {
      await page.evaluate(t => renderFrame(t), i / FPS);
      if (!ff.stdin.write(Buffer.from(await frame(page), 'base64'))) await new Promise(res => ff.stdin.once('drain', res));
    }
    ff.stdin.end(); await new Promise(res => ff.on('close', res));
    console.log(`wrote ${path.relative(ROOT, file)} (${dur.toFixed(1)}s)`);
  }
  await browser.close(); server.close();
})();
