// SMART B2B reel engine — deterministic canvas renderer.
// window.renderFrame(t) draws reel REEL at time t (seconds). Reel content lives in reels.js.
const W = 1080, H = 1920;
const C = {
  navy: '#0b1f5c', blue: '#1d3fd6', sky: '#3b82f6', orange: '#f47b20', orange2: '#ff9a3d',
  red: '#e11d48', green: '#16a34a', ink: '#0f172a', gray: '#475569', light: '#eef4ff', white: '#ffffff',
};
const F = 'Inter, "DejaVu Sans", sans-serif';
const TONE = { o: C.orange, b: C.blue, r: C.red, g: C.green, n: C.navy };

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const eOut = t => 1 - Math.pow(1 - t, 3);
const eIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const eBack = t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const lerp = (a, b, t) => a + (b - a) * t;

const cv = document.getElementById('c'), x = cv.getContext('2d');

// ---------- assets ----------
const IMG = {};
const ASSETS = { smart: 'assets/logo-smartb2b.png', tm: 'assets/logo-tm.png', hero: 'assets/hero.jpg',
  team: 'assets/team.jpg', thankyou: 'assets/thankyou.jpg', dashboard: 'assets/dashboard.png' };
window.ready = Promise.all(Object.entries(ASSETS).map(([k, src]) => new Promise(res => {
  const im = new Image(); im.onload = () => { IMG[k] = im; res(); }; im.onerror = res; im.src = src;
}))).then(() => document.fonts.ready);

// ---------- primitives ----------
function rr(px, py, w, h, r) { x.beginPath(); x.roundRect(px, py, w, h, r); }
function shadow(b = 30, col = 'rgba(11,31,92,0.14)', oy = 10) { x.shadowColor = col; x.shadowBlur = b; x.shadowOffsetY = oy; }
function noShadow() { x.shadowBlur = 0; x.shadowOffsetY = 0; }
function wrap(text, maxW) {
  const out = [];
  for (const para of String(text).split('\n')) {
    const words = para.split(' '); let line = '';
    for (const w of words) { const t = line ? line + ' ' + w : w;
      if (x.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }
    out.push(line);
  }
  return out;
}
function dot(px, py, r, col, glow = 0) { if (glow) { x.shadowColor = col; x.shadowBlur = glow; }
  x.fillStyle = col; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); noShadow(); }
function drawImg(im, px, py, w, h, zoom = 1, panX = 0, panY = 0) {
  if (!im) return;
  const s = Math.max(w / im.width, h / im.height) * zoom, iw = im.width * s, ih = im.height * s;
  x.drawImage(im, px + (w - iw) / 2 + panX, py + (h - ih) / 2 + panY, iw, ih);
}
function grad(x0, x1, a = C.orange, b = C.orange2) { const g = x.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, a); g.addColorStop(1, b); return g; }

// ---------- icons (drawn, no fonts needed) ----------
function icon(name, cx, cy, s, col = '#fff') {
  x.save(); x.translate(cx, cy); x.scale(s / 40, s / 40);
  x.strokeStyle = col; x.fillStyle = col; x.lineWidth = 4.5; x.lineCap = 'round'; x.lineJoin = 'round';
  const P = (pts, close) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); if (close) x.closePath(); x.stroke(); };
  switch (name) {
    case 'check': P([[-14, 0], [-4, 11], [15, -11]]); break;
    case 'x': P([[-12, -12], [12, 12]]); P([[12, -12], [-12, 12]]); break;
    case 'warn': P([[0, -16], [17, 14], [-17, 14]], 1); P([[0, -5], [0, 4]]); dot(0, 9.5, 2.4, col); break;
    case 'shield': P([[0, -17], [15, -11], [13, 5], [0, 17], [-13, 5], [-15, -11]], 1); P([[-6, 0], [-1, 5], [7, -5]]); break;
    case 'up': P([[-16, 12], [-5, 0], [3, 6], [16, -10]]); P([[8, -10], [16, -10], [16, -2]]); break;
    case 'down': P([[-16, -10], [-5, 2], [3, -4], [16, 12]]); P([[8, 12], [16, 12], [16, 4]]); break;
    case 'tool': P([[-14, 14], [4, -4]]); x.beginPath(); x.arc(9, -9, 8, Math.PI * 0.75, Math.PI * 2.25 - 0.9); x.stroke(); break;
    case 'coin': x.beginPath(); x.ellipse(0, -8, 14, 6, 0, 0, 7); x.stroke(); P([[-14, -8], [-14, 8]]); P([[14, -8], [14, 8]]);
      x.beginPath(); x.ellipse(0, 8, 14, 6, 0, 0, Math.PI); x.stroke(); break;
    case 'sad': case 'smile': x.beginPath(); x.arc(0, 0, 16, 0, 7); x.stroke(); dot(-6, -4, 2.5, col); dot(6, -4, 2.5, col);
      x.beginPath(); name === 'sad' ? x.arc(0, 10, 7, Math.PI * 1.15, Math.PI * 1.85) : x.arc(0, 2, 7, 0.2, Math.PI - 0.2); x.stroke(); break;
    case 'cal': rr(-16, -13, 32, 29, 5); x.stroke(); P([[-16, -4], [16, -4]]); P([[-8, -18], [-8, -10]]); P([[8, -18], [8, -10]]); break;
    case 'gear': x.beginPath(); x.arc(0, 0, 7, 0, 7); x.stroke();
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; P([[Math.cos(a) * 11, Math.sin(a) * 11], [Math.cos(a) * 17, Math.sin(a) * 17]]); } break;
    case 'db': x.beginPath(); x.ellipse(0, -11, 14, 5, 0, 0, 7); x.stroke(); P([[-14, -11], [-14, 11]]); P([[14, -11], [14, 11]]);
      x.beginPath(); x.ellipse(0, 0, 14, 5, 0, 0, Math.PI); x.stroke(); x.beginPath(); x.ellipse(0, 11, 14, 5, 0, 0, Math.PI); x.stroke(); break;
    case 'photo': rr(-17, -13, 34, 26, 4); x.stroke(); P([[-13, 9], [-4, 0], [3, 6], [8, 2], [14, 9]]); dot(7, -5, 3, col); break;
    case 'pulse': P([[-18, 2], [-8, 2], [-4, -10], [2, 12], [6, 2], [18, 2]]); break;
    case 'mail': rr(-17, -12, 34, 24, 4); x.stroke(); P([[-15, -9], [0, 3], [15, -9]]); break;
    case 'user': x.beginPath(); x.arc(0, -7, 7, 0, 7); x.stroke(); x.beginPath(); x.arc(0, 16, 14, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); break;
    case 'search': x.beginPath(); x.arc(-3, -3, 10, 0, 7); x.stroke(); P([[5, 5], [15, 15]]); break;
    case 'doc': rr(-12, -16, 24, 32, 4); x.stroke(); P([[-6, -6], [6, -6]]); P([[-6, 1], [6, 1]]); P([[-6, 8], [2, 8]]); break;
    case 'bolt': P([[3, -17], [-9, 2], [1, 2], [-3, 17], [10, -3], [0, -3]], 1); break;
    case 'team': x.beginPath(); x.arc(-8, -6, 6, 0, 7); x.stroke(); x.beginPath(); x.arc(9, -6, 6, 0, 7); x.stroke();
      x.beginPath(); x.arc(-8, 14, 11, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); x.beginPath(); x.arc(9, 14, 11, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); break;
    case 'star': { const pts = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 7 : 17, a = -Math.PI / 2 + i * Math.PI / 5; pts.push([Math.cos(a) * r, Math.sin(a) * r]); } P(pts, 1); break; }
    case 'apps': for (const [a, b] of [[-8, -8], [8, -8], [-8, 8], [8, 8]]) { rr(a - 6, b - 6, 12, 12, 3); x.stroke(); } break;
    case 'flow': P([[-16, 0], [12, 0]]); P([[5, -7], [13, 0], [5, 7]]); break;
    default: x.font = `800 28px ${F}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(name, 0, 2);
  }
  x.restore();
}
function badge(name, cx, cy, r, tone = 'o') {
  shadow(18, 'rgba(11,31,92,0.18)', 6);
  const g = x.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  const col = TONE[tone] || tone; g.addColorStop(0, col); g.addColorStop(1, tone === 'o' ? C.orange2 : col);
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); noShadow();
  icon(name, cx, cy, r * 1.05, '#fff');
}

// ---------- chrome ----------
function background(t) {
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#e3ecff');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // dotted grid
  x.fillStyle = 'rgba(29,63,214,0.06)';
  for (let gx = 40; gx < W; gx += 56) for (let gy = 40; gy < H; gy += 56) x.fillRect(gx, gy, 3, 3);
  // brand swooshes
  const w1 = Math.sin(t * 0.6) * 20;
  x.fillStyle = grad(600, 1080);
  x.beginPath(); x.moveTo(640, 0); x.quadraticCurveTo(900 + w1, 40, 1080, 170 + w1); x.lineTo(1080, 0); x.closePath(); x.fill();
  x.fillStyle = 'rgba(29,63,214,0.95)';
  x.beginPath(); x.moveTo(0, 1790 - w1); x.quadraticCurveTo(420, 1940, 1080, 1850 + w1); x.lineTo(1080, 1920); x.lineTo(0, 1920); x.closePath(); x.fill();
  x.fillStyle = grad(0, 700);
  x.beginPath(); x.moveTo(0, 1760 - w1); x.quadraticCurveTo(380, 1880, 820, 1860); x.quadraticCurveTo(380, 1905, 0, 1830); x.closePath(); x.fill();
}
function header(t, reel, idx, total) {
  // progress
  rr(60, 64, 960, 8, 4); x.fillStyle = 'rgba(11,31,92,0.12)'; x.fill();
  rr(60, 64, 960 * clamp(t / reel.dur), 8, 4); x.fillStyle = C.orange; x.fill();
  // logo chip
  shadow(24, 'rgba(11,31,92,0.12)', 6); rr(48, 108, 470, 112, 28); x.fillStyle = '#fff'; x.fill(); noShadow();
  if (IMG.tm) x.drawImage(IMG.tm, 76, 134, 122, 60);
  x.fillStyle = 'rgba(11,31,92,0.2)'; x.fillRect(220, 132, 3, 64);
  if (IMG.smart) x.drawImage(IMG.smart, 240, 122, 256, 84);
  // series pill
  x.font = `800 30px ${F}`; x.textBaseline = 'middle'; x.textAlign = 'center';
  rr(832, 130, 190, 66, 33); x.fillStyle = C.navy; x.fill();
  x.fillStyle = '#fff'; x.fillText(`${String(idx).padStart(2, '0')} / ${String(total).padStart(2, '0')}`, 927, 164);
  x.textAlign = 'left'; x.textBaseline = 'alphabetic';
}

// Kicker pill + headline. Returns y below headline.
function head(lt, kicker, title, y = 300) {
  const a = eOut(prog(lt, 0.05, 0.5));
  x.save(); x.globalAlpha *= a; x.translate((1 - a) * -40, 0);
  if (kicker) {
    x.font = `800 30px ${F}`; const kw = x.measureText(kicker).width + 52;
    rr(70, y, kw, 60, 30); x.fillStyle = grad(70, 70 + kw); x.fill();
    x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.fillText(kicker, 96, y + 31); x.textBaseline = 'alphabetic';
    y += 96;
  }
  x.restore();
  if (title) {
    x.font = `800 66px ${F}`; const lines = wrap(title, 940);
    lines.forEach((ln, i) => {
      const la = eOut(prog(lt, 0.15 + i * 0.1, 0.65 + i * 0.1));
      x.save(); x.globalAlpha *= la; x.fillStyle = C.navy; x.fillText(ln, 70, y + 58 + i * 78 + (1 - la) * 24); x.restore();
    });
    y += lines.length * 78 + 20;
    // accent underline
    const ua = eIO(prog(lt, 0.4, 0.9));
    rr(70, y, 160 * ua, 8, 4); x.fillStyle = C.orange; x.fill();
    y += 30;
  }
  return y;
}
// Animated drop-fibre motif (pole → home) with light pulses.
function fibreMotif(lt, y, alpha = 1) {
  x.save(); x.globalAlpha *= alpha;
  const p = s => ({ x: lerp(60, 1020, s), y: y + Math.sin(s * Math.PI) * 70 - Math.sin(s * Math.PI * 2) * 14 });
  x.lineWidth = 12; x.strokeStyle = 'rgba(11,31,92,0.85)'; x.lineCap = 'round';
  x.beginPath(); for (let s = 0; s <= 1.001; s += 0.02) { const q = p(s); s ? x.lineTo(q.x, q.y) : x.moveTo(q.x, q.y); } x.stroke();
  for (const s of [0.2, 0.45, 0.7]) { const q = p(s); rr(q.x - 9, q.y - 11, 18, 22, 4); x.fillStyle = '#facc15'; x.fill(); }
  for (let k = 0; k < 3; k++) {
    const s = (lt * 0.35 + k / 3) % 1;
    for (let tr = 0; tr < 10; tr++) { const q = p(clamp(s - tr * 0.008)); x.globalAlpha = alpha * (1 - tr / 10);
      dot(q.x, q.y, 8 - tr * 0.6, tr ? C.orange : '#fff', tr ? 0 : 24); }
  }
  x.restore();
}

// ---------- scenes ----------
const S = {};

S.hook = (p, lt) => {
  let y = p.y || 560;
  if (p.kicker) { const a = eOut(prog(lt, 0, 0.4)); x.save(); x.globalAlpha *= a;
    x.font = `800 32px ${F}`; const kw = x.measureText(p.kicker).width + 56;
    rr(70, y - 70, kw, 64, 32); x.fillStyle = C.navy; x.fill(); x.fillStyle = '#fff'; x.textBaseline = 'middle';
    x.fillText(p.kicker, 98, y - 37); x.textBaseline = 'alphabetic'; x.restore(); y += 40; }
  let size = p.size || 124;
  x.font = `900 ${size}px ${F}`;
  const widest = () => Math.max(...p.lines.map(l => x.measureText(typeof l === 'object' ? l.t : l).width));
  while (widest() > 950 && size > 70) { size -= 4; x.font = `900 ${size}px ${F}`; }
  p.lines.forEach((ln, i) => {
    const o = typeof ln === 'object', txt = o ? ln.t : ln;
    const a = eOut(prog(lt, 0.15 + i * 0.28, 0.65 + i * 0.28));
    x.save(); x.globalAlpha *= a; x.translate((1 - a) * -80, 0);
    x.fillStyle = o && ln.o ? grad(70, 900) : C.navy; x.fillText(txt, 66, y + size * 0.85 + i * size * 1.06);
    x.restore();
  });
  y += p.lines.length * size * 1.06 + 40;
  if (p.sub) {
    const a = eOut(prog(lt, 0.3 + p.lines.length * 0.28, 0.8 + p.lines.length * 0.28));
    x.save(); x.globalAlpha *= a; x.font = `500 46px ${F}`; x.fillStyle = C.gray;
    wrap(p.sub, 920).forEach((l, i) => x.fillText(l, 70, y + 40 + i * 60)); x.restore();
  }
  fibreMotif(lt, 1450, eOut(prog(lt, 0.2, 0.8)));
};

S.image = (p, lt, d) => {
  const y = head(lt, p.kicker, p.title);
  const h = p.h || 760, a = eOut(prog(lt, 0.3, 0.9));
  x.save(); x.globalAlpha *= a; x.translate(0, (1 - a) * 60);
  shadow(50, 'rgba(11,31,92,0.25)', 18); rr(60, y + 10, 960, h, 40); x.fillStyle = '#fff'; x.fill(); noShadow();
  rr(74, y + 24, 932, h - 28, 30); x.save(); x.clip();
  const z = (p.zoom || 1.0) + 0.1 * (lt / d);
  if (p.contain && IMG[p.src]) { const im = IMG[p.src], s0 = Math.min(932 / im.width, (h - 28) / im.height) * (1 + 0.06 * (lt / d)),
      iw = im.width * s0, ih = im.height * s0; x.drawImage(im, 74 + (932 - iw) / 2, y + 24 + (h - 28 - ih) / 2, iw, ih); }
  else drawImg(IMG[p.src], 74, y + 24, 932, h - 28, z, (p.panX || 0) * (lt / d), (p.panY || 0) * (lt / d));
  x.restore(); x.restore();
  if (p.sub) { const sa = eOut(prog(lt, 0.9, 1.4)); x.save(); x.globalAlpha *= sa; x.font = `600 44px ${F}`; x.fillStyle = C.navy;
    wrap(p.sub, 920).forEach((l, i) => x.fillText(l, 70, y + h + 90 + i * 58)); x.restore(); }
};

S.cards = (p, lt) => {
  const y0 = head(lt, p.kicker, p.title);
  const n = p.items.length, gap = p.gap || 26;
  // measure
  const hs = p.items.map(it => { x.font = `500 34px ${F}`; const sl = it.s ? wrap(it.s, 700).length : 0;
    x.font = `800 44px ${F}`; const tl = wrap(it.t, 700).length; return Math.max(170, 60 + tl * 54 + sl * 44); });
  const total = hs.reduce((a, b) => a + b, 0) + gap * (n - 1);
  let y = y0 + 10 + clamp((1560 - y0 - total) / 2, 0, 220);
  p.items.forEach((it, i) => {
    const a = eBack(prog(lt, 0.45 + i * (p.stagger || 0.35), 0.95 + i * (p.stagger || 0.35)));
    const h = hs[i];
    x.save(); x.globalAlpha *= clamp(a); x.translate((1 - a) * 300, 0);
    shadow(30, 'rgba(11,31,92,0.13)', 10); rr(60, y, 960, h, 32); x.fillStyle = '#fff'; x.fill(); noShadow();
    rr(60, y, 14, h, 7); x.fillStyle = TONE[it.tone || p.tone || 'o']; x.fill();
    badge(it.icon || String(i + 1), 160, y + h / 2, 52, it.tone || p.tone || 'o');
    x.font = `800 44px ${F}`; x.fillStyle = C.navy;
    const tl = wrap(it.t, 700); let ty = y + 50 + (h - 50 - (tl.length * 54 + (it.s ? wrap(it.s, 700).length * 44 : 0))) / 2 + 22;
    tl.forEach(l => { x.fillText(l, 240, ty); ty += 54; });
    if (it.s) { x.font = `500 34px ${F}`; x.fillStyle = C.gray; wrap(it.s, 700).forEach(l => { x.fillText(l, 240, ty - 4); ty += 44; }); }
    x.restore();
    y += h + gap;
  });
};

S.flow = (p, lt, d) => {
  const y0 = head(lt, p.kicker, p.title) + 10;
  const n = p.steps.length, bottom = p.bottom || 1620, per = (bottom - y0) / n;
  const lx = 140, t0 = 0.5, span = Math.min(d - 1.4, n * 0.9), stepT = span / n;
  const lineP = eIO(prog(lt, t0, t0 + span));
  // connector
  x.lineWidth = 8; x.lineCap = 'round';
  x.strokeStyle = 'rgba(11,31,92,0.12)'; x.beginPath(); x.moveTo(lx, y0 + per / 2); x.lineTo(lx, y0 + per * (n - 0.5)); x.stroke();
  x.strokeStyle = C.orange; x.beginPath(); x.moveTo(lx, y0 + per / 2); x.lineTo(lx, y0 + per / 2 + per * (n - 1) * lineP); x.stroke();
  if (lineP >= 1) { const f = ((lt - t0 - span) * 0.45) % 1; dot(lx, y0 + per / 2 + per * (n - 1) * f, 11, '#fff', 26); }
  p.steps.forEach((st, i) => {
    const cy = y0 + per * (i + 0.5);
    const a = eBack(prog(lt, t0 + i * stepT - 0.1, t0 + i * stepT + 0.4));
    const tone = st.c ? 'r' : (st.tone || 'b');
    x.save(); x.globalAlpha *= clamp(a);
    x.save(); x.translate(lx, cy); x.scale(clamp(a, 0, 1.2), clamp(a, 0, 1.2)); badge(st.icon || String(i + 1), 0, 0, Math.min(50, per * 0.32), tone); x.restore();
    const ch = Math.min(per - 22, 230);
    x.translate((1 - a) * 200, 0);
    shadow(26, 'rgba(11,31,92,0.12)', 8); rr(220, cy - ch / 2, 800, ch, 28); x.fillStyle = st.c ? '#fff4ec' : '#fff'; x.fill(); noShadow();
    if (st.c) { x.lineWidth = 4; x.strokeStyle = C.orange; x.stroke(); }
    let ty = cy;
    x.font = `800 ${p.tsize || 42}px ${F}`; const tl = wrap(st.t, 740);
    x.font = `500 ${p.ssize || 31}px ${F}`; const sl = st.s ? wrap(st.s, 740) : [];
    const blockH = tl.length * (p.tsize || 42) * 1.18 + sl.length * (p.ssize || 31) * 1.3 + (st.c ? 40 : 0);
    ty = cy - blockH / 2;
    if (st.c) { x.font = `800 24px ${F}`; x.fillStyle = C.red; x.fillText(st.c, 252, ty + 22); ty += 40; }
    x.font = `800 ${p.tsize || 42}px ${F}`; x.fillStyle = C.navy;
    tl.forEach(l => { ty += (p.tsize || 42) * 1.18; x.fillText(l, 252, ty - 8); });
    x.font = `500 ${p.ssize || 31}px ${F}`; x.fillStyle = C.gray;
    sl.forEach(l => { ty += (p.ssize || 31) * 1.3; x.fillText(l, 252, ty - 6); });
    x.restore();
  });
};

S.fibre = (p, lt) => {
  const y0 = head(lt, p.kicker, p.title);
  const base = y0 + 560;
  const a = eOut(prog(lt, 0.3, 0.9));
  x.save(); x.globalAlpha *= a;
  // ground
  x.fillStyle = 'rgba(22,163,74,0.12)'; rr(40, base, 1000, 26, 13); x.fill();
  // pole
  x.fillStyle = '#94a3b8'; x.fillRect(118, y0 + 40, 26, base - y0 - 40);
  x.fillRect(80, y0 + 80, 100, 12);
  rr(150, y0 + 120, 64, 84, 10); x.fillStyle = '#e2e8f0'; x.fill(); x.strokeStyle = '#64748b'; x.lineWidth = 3; x.stroke();
  x.font = `900 24px ${F}`; x.fillStyle = C.blue; x.fillText('TM', 164, y0 + 170);
  // house
  const hx = 700, hy = base - 300;
  x.fillStyle = '#fff'; shadow(30); x.fillRect(hx, hy, 300, 300); noShadow();
  x.fillStyle = C.navy; x.beginPath(); x.moveTo(hx - 30, hy + 4); x.lineTo(hx + 150, hy - 140); x.lineTo(hx + 330, hy + 4); x.closePath(); x.fill();
  x.fillStyle = '#bfdbfe'; x.fillRect(hx + 40, hy + 60, 90, 80); x.fillRect(hx + 170, hy + 60, 90, 80);
  x.fillStyle = '#cbd5e1'; x.fillRect(hx + 120, hy + 180, 60, 120);
  rr(hx - 22, hy + 120, 40, 54, 6); x.fillStyle = '#e2e8f0'; x.fill(); x.strokeStyle = '#64748b'; x.stroke();
  x.restore();
  // fibre
  const P0 = { x: 214, y: y0 + 170 }, P3 = { x: hx - 2, y: hy + 146 };
  const pt = s => ({ x: lerp(P0.x, P3.x, s), y: lerp(P0.y, P3.y, s) + Math.sin(Math.PI * s) * 130 });
  const dr = eIO(prog(lt, 0.5, 1.4));
  x.lineWidth = 12; x.strokeStyle = C.ink; x.lineCap = 'round'; x.beginPath();
  for (let s = 0; s <= dr + 1e-6; s += 0.02) { const q = pt(Math.min(s, dr)); s ? x.lineTo(q.x, q.y) : x.moveTo(q.x, q.y); } x.stroke();
  // labels under
  x.font = `700 28px ${F}`; x.fillStyle = C.gray; x.textAlign = 'center';
  x.fillText('TM Pole', 131, base + 64); x.fillText('Drop Fibre', 430, base + 64); x.fillText('Premises / CPE', 850, base + 64); x.textAlign = 'left';
  // pins
  p.pins.forEach((pin, i) => {
    const s = 0.16 + i * (0.72 / Math.max(1, p.pins.length - 1)), q = pt(s);
    const pa = eBack(prog(lt, 1.4 + i * 0.55, 1.9 + i * 0.55));
    if (pa <= 0) return;
    x.save(); x.translate(q.x, q.y - 70); x.scale(pa, pa);
    x.fillStyle = C.red; x.beginPath(); x.moveTo(0, 60); x.lineTo(-18, 22); x.lineTo(18, 22); x.closePath(); x.fill();
    dot(0, 0, 36, C.red, 20); icon(String(i + 1), 0, 0, 40);
    x.restore();
    const pr = (lt * 1.3 + i * 0.3) % 1;
    x.save(); x.globalAlpha *= (1 - pr) * clamp(pa); x.strokeStyle = C.red; x.lineWidth = 3; x.beginPath(); x.arc(q.x, q.y - 70, 36 + pr * 40, 0, 7); x.stroke(); x.restore();
  });
  // legend grid
  const gy = base + 110;
  p.pins.forEach((pin, i) => {
    const la = eOut(prog(lt, 1.5 + i * 0.55, 2.0 + i * 0.55));
    const col = i % 2, row = Math.floor(i / 2), bx = 60 + col * 490, by = gy + row * 130;
    x.save(); x.globalAlpha *= la; x.translate(0, (1 - la) * 30);
    shadow(20); rr(bx, by, 470, 112, 24); x.fillStyle = '#fff'; x.fill(); noShadow();
    dot(bx + 52, by + 56, 28, C.red); icon(String(i + 1), bx + 52, by + 56, 32);
    x.font = `800 32px ${F}`; x.fillStyle = C.navy; const l = wrap(pin, 360);
    l.forEach((ln, k) => x.fillText(ln, bx + 98, by + 56 + 11 - (l.length - 1) * 19 + k * 38));
    x.restore();
  });
};

S.compare = (p, lt) => {
  const y0 = head(lt, p.kicker, p.title) + 10;
  const card = (y, data, tone, ic, at) => {
    const a = eBack(prog(lt, at, at + 0.5));
    x.font = `600 46px ${F}`; const lines = wrap(data.text, 800);
    const h = 150 + lines.length * 60;
    x.save(); x.globalAlpha *= clamp(a); x.translate(0, (1 - a) * 80);
    shadow(34, 'rgba(11,31,92,0.15)', 12); rr(60, y, 960, h, 36); x.fillStyle = tone === 'r' ? '#fff1f2' : '#f0fdf4'; x.fill(); noShadow();
    x.lineWidth = 4; x.strokeStyle = TONE[tone]; x.stroke();
    badge(ic, 130, y + 76, 40, tone);
    x.font = `800 34px ${F}`; x.fillStyle = TONE[tone]; x.fillText(data.label, 190, y + 88);
    x.font = `${tone === 'g' ? 700 : 600} 46px ${F}`; x.fillStyle = C.navy;
    lines.forEach((l, i) => x.fillText(l, 100, y + 180 + i * 60));
    x.restore(); return h;
  };
  const h1 = card(y0, p.bad, 'r', 'x', 0.5);
  // arrow
  const aa = eOut(prog(lt, 1.6, 2.0));
  x.save(); x.globalAlpha *= aa; x.translate(540, y0 + h1 + 70); x.rotate(Math.PI / 2); badge('flow', 0, 0, 44, 'b'); x.restore();
  card(y0 + h1 + 140, p.good, 'g', 'check', 2.0);
};

S.stat = (p, lt) => {
  const y0 = head(lt, p.kicker, p.title);
  const cy = p.cy || Math.max(y0 + 330, 900);
  const ring = eIO(prog(lt, 0.3, 1.8));
  x.lineWidth = 26; x.lineCap = 'round';
  x.strokeStyle = 'rgba(29,63,214,0.1)'; x.beginPath(); x.arc(540, cy, 300, 0, 7); x.stroke();
  x.strokeStyle = grad(240, 840, p.tone === 'g' ? C.green : C.orange, p.tone === 'g' ? '#4ade80' : C.orange2);
  x.beginPath(); x.arc(540, cy, 300, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ring * (p.ring || 1)); x.stroke();
  const v = lerp(p.from || 0, p.to, eOut(prog(lt, 0.3, 1.8)));
  const txt = (p.pre || '') + (p.fmt ? p.fmt(v) : Math.round(v).toLocaleString('en-US')) + (p.suf || '');
  x.textAlign = 'center';
  let fs = p.size || 200; x.font = `900 ${fs}px ${F}`;
  while (x.measureText(txt).width > 520 && fs > 80) { fs -= 6; x.font = `900 ${fs}px ${F}`; }
  x.fillStyle = p.tone === 'g' ? C.green : C.navy; x.fillText(txt, 540, cy + fs * 0.34);
  if (p.unit) { x.font = `800 48px ${F}`; x.fillStyle = C.orange; x.fillText(p.unit, 540, cy + fs * 0.34 + 74); }
  const la = eOut(prog(lt, 1.0, 1.5));
  x.save(); x.globalAlpha *= la;
  x.font = `800 54px ${F}`; x.fillStyle = C.navy; wrap(p.label, 940).forEach((l, i) => x.fillText(l, 540, cy + 410 + i * 66));
  if (p.sub) { x.font = `500 38px ${F}`; x.fillStyle = C.gray; wrap(p.sub, 900).forEach((l, i) => x.fillText(l, 540, cy + 420 + wrap(p.label, 940).length * 66 + i * 50)); }
  x.restore();
  if (p.badge) {
    const ba = eBack(prog(lt, 1.8, 2.3)); x.save(); x.translate(800, cy - 260); x.scale(ba, ba); x.rotate(-0.08);
    x.font = `900 40px ${F}`; const bw = x.measureText(p.badge).width + 60;
    shadow(24, 'rgba(22,163,74,0.4)', 8); rr(-bw / 2, -40, bw, 80, 40); x.fillStyle = p.badgeTone === 'o' ? C.orange : C.green; x.fill(); noShadow();
    x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.fillText(p.badge, 0, 3); x.restore();
  }
  x.textAlign = 'left'; x.textBaseline = 'alphabetic';
};

S.bars = (p, lt) => {
  const y0 = head(lt, p.kicker, p.title);
  const top = y0 + 120, bot = p.bottom || 1420, n = p.data.length, max = Math.max(...p.data.map(d => d[1]));
  const left = 80, right = 1000, bw = (right - left) / n;
  // panel
  shadow(30); rr(50, y0 + 10, 980, bot - y0 + 90, 34); x.fillStyle = '#fff'; x.fill(); noShadow();
  if (p.avg) {
    const ay = bot - (p.avg / max) * (bot - top), aa = eOut(prog(lt, 2.4, 2.9));
    x.save(); x.globalAlpha *= aa; x.setLineDash([14, 10]); x.lineWidth = 4; x.strokeStyle = C.blue;
    x.beginPath(); x.moveTo(left, ay); x.lineTo(right, ay); x.stroke(); x.setLineDash([]);
    x.setLineDash([14, 10]); x.beginPath(); x.moveTo(left + 10, y0 + 66); x.lineTo(left + 80, y0 + 66); x.stroke(); x.setLineDash([]);
    x.font = `800 30px ${F}`; x.fillStyle = C.blue; x.fillText(p.avgLabel, left + 96, y0 + 76); x.restore();
  }
  p.data.forEach(([lab, v], i) => {
    const g = eOut(prog(lt, 0.5 + i * 0.12, 1.2 + i * 0.12)), h = (v / max) * (bot - top) * g;
    const hi = i === p.hi, bx = left + i * bw + bw * 0.16, w = bw * 0.68;
    rr(bx, bot - h, w, h, [10, 10, 0, 0]); x.fillStyle = hi ? C.green : (i === p.peak ? C.red : C.orange); x.fill();
    x.textAlign = 'center';
    x.font = `800 ${hi || i === p.peak ? 30 : 24}px ${F}`; x.fillStyle = hi ? C.green : C.navy;
    if (g > 0.6) x.fillText(String(Math.round(v * g)), bx + w / 2, bot - h - 14);
    x.font = `600 24px ${F}`; x.fillStyle = C.gray; x.fillText(lab, bx + w / 2, bot + 40);
    x.textAlign = 'left';
  });
  if (p.note) { const na = eOut(prog(lt, 2.6, 3.1)); x.save(); x.globalAlpha *= na; x.font = `700 40px ${F}`; x.fillStyle = C.navy;
    wrap(p.note, 940).forEach((l, i) => x.fillText(l, 70, bot + 170 + i * 54)); x.restore(); }
};

S.quote = (p, lt) => {
  let y = p.y || 520;
  if (p.kicker) y = head(lt, p.kicker, null, y - 120) + 20;
  const qa = eOut(prog(lt, 0, 0.5));
  x.save(); x.globalAlpha *= qa * 0.9; x.font = `900 260px Georgia, serif`; x.fillStyle = C.orange; x.fillText('“', 50, y + 150); x.restore();
  y += 180;
  const size = p.size || 72;
  let i = 0;
  for (const ln of p.lines) {
    const o = typeof ln === 'object', txt = o ? ln.t : ln;
    x.font = `${o && ln.light ? 600 : 800} ${o && ln.size ? ln.size : size}px ${F}`;
    const ls = o && ln.size ? ln.size : size;
    for (const w of wrap(txt, 930)) {
      const a = eOut(prog(lt, 0.3 + i * (p.stagger || 0.22), 0.8 + i * (p.stagger || 0.22)));
      x.save(); x.globalAlpha *= a; x.fillStyle = o && ln.o ? C.orange : (o && ln.light ? C.gray : C.navy);
      x.fillText(w, 70, y + (1 - a) * 30); x.restore();
      y += ls * 1.22; i++;
    }
    y += (o && ln.gap) || 18;
  }
};

S.outro = (p, lt) => {
  const a = eBack(prog(lt, 0.1, 0.7));
  x.save(); x.translate(540, 640); x.scale(clamp(a, 0, 1.2), clamp(a, 0, 1.2));
  if (IMG.smart) { const w = 860, h = w * IMG.smart.height / IMG.smart.width; x.drawImage(IMG.smart, -w / 2, -h / 2, w, h); }
  x.restore();
  x.textAlign = 'center';
  const b = eOut(prog(lt, 0.6, 1.1));
  x.save(); x.globalAlpha *= b;
  x.font = `italic 700 50px ${F}`; x.fillStyle = C.navy; x.fillText('Quality from Installation to Restoration.', 540, 900);
  x.font = `600 36px ${F}`; x.fillStyle = C.gray; x.fillText('TM Network Operations  |  Kedah & Perlis', 540, 966);
  x.restore();
  if (p.big) { const c = eOut(prog(lt, 0.9, 1.4)); x.save(); x.globalAlpha *= c; x.font = `900 110px ${F}`; x.fillStyle = grad(200, 880);
    x.fillText(p.big, 540, 1170); x.restore(); }
  const nc = eBack(prog(lt, 1.2, 1.7));
  if (p.next) {
    x.save(); x.translate(540, p.big ? 1330 : 1180); x.scale(nc, nc);
    x.font = `800 40px ${F}`; const label = 'NEXT  ›  ' + p.next; const w = Math.min(980, x.measureText(label).width + 90);
    shadow(30, 'rgba(244,123,32,0.35)', 10); rr(-w / 2, -60, w, 120, 60); x.fillStyle = C.navy; x.fill(); noShadow();
    x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.fillText(label, 0, 3); x.restore();
  }
  if (p.cta) { const ca = eOut(prog(lt, 1.6, 2.1)); x.save(); x.globalAlpha *= ca; x.font = `700 40px ${F}`; x.fillStyle = C.orange;
    x.fillText(p.cta, 540, p.big ? 1480 : 1330); x.restore(); }
  x.textAlign = 'left'; x.textBaseline = 'alphabetic';
  fibreMotif(lt, 1560, b);
};

// ---------- driver ----------
const params = new URLSearchParams(location.search);
let REEL_IDX = +(params.get('reel') || 1);
function setup(reel) { let t = 0; reel.scenes.forEach(s => { s.a = t; t += s.d; s.b = t; }); reel.dur = t; }
REELS.forEach(setup);
window.reelInfo = () => REELS.map((r, i) => ({ idx: i + 1, slug: r.slug, title: r.title, dur: r.dur }));
window.setReel = i => { REEL_IDX = i; };
window.setDurations = (i, ds) => { const r = REELS[i - 1]; r.scenes.forEach((s, k) => { s.d = ds[k]; }); setup(r); return r.dur; };

window.renderFrame = function (t) {
  const reel = REELS[REEL_IDX - 1];
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; noShadow();
  background(t);
  for (const s of reel.scenes) {
    if (t < s.a || t >= s.b) continue;
    const fi = s.a === 0 ? 1 : eOut(prog(t, s.a, s.a + 0.35));
    const fo = s.b >= reel.dur ? 1 : 1 - prog(t, s.b - 0.3, s.b);
    x.save(); x.globalAlpha = fi * fo; x.translate((1 - fi) * 40, 0);
    S[s.type](s, t - s.a, s.d); x.restore();
  }
  noShadow(); x.globalAlpha = 1;
  header(t, reel, REEL_IDX, REELS.length);
  const k = Math.max(1 - prog(t, 0, 0.25), prog(t, reel.dur - 0.4, reel.dur));
  if (k > 0) { x.fillStyle = `rgba(255,255,255,${k})`; x.fillRect(0, 0, W, H); }
};
