const ANIMS={"idle":{"ms":[180,180,180,180,180,180],"row":0},"idle_relaxed":{"row":1,"ms":[200,200,200,200,200,200]},"walk":{"row":2,"ms":[105,105,105,105,105,105,105,105],"dx":4},"walk_left":{"row":3,"ms":[105,105,105,105,105,105,105,105],"dx":-4},"run_left":{"row":4,"ms":[75,75,75,75,75,75,75,75],"dx":-8},"run_right":{"row":5,"ms":[75,75,75,75,75,75,75,75],"dx":8},"wave":{"row":6,"ms":[110,110,110,110,110,110,110,110]},"smile":{"row":7,"ms":[120,120,200,400,300,120]},"happy":{"row":8,"ms":[130,130,130,240,130,130,240,130]},"dance":{"row":9,"ms":[115,115,115,115,115,115]},"head_nod":{"row":10,"ms":[95,95,95,95,95,95]},"listen_headphones":{"row":11,"ms":[110,110,110,110,110,110]},"look_left":{"row":12,"ms":[140,90,90,500,300,120],"loop":[3,4]},"look_right":{"row":13,"ms":[140,90,90,500,300,120],"loop":[3,4]},"look_up":{"row":14,"ms":[140,90,90,500,300,120],"loop":[3,4]},"look_at_cursor":{"row":15,"ms":[150,150,150,150,150,150,150,150,150]},"sit":{"row":16,"ms":[200,200,200,200,200,200,90,600]},"sit_on_window":{"row":17,"ms":[150,150,150,420,150,260,150,90]},"sleep":{"row":18,"ms":[420,300,300,520,300,300]},"wake":{"row":19,"ms":[400,160,300,130,200,220,130,480,150,400]},"hold":{"row":20,"ms":[260,200,260,420,200,420,90,420],"card":[33,34,34,34,33,33,33,33]},"hold_walk_left":{"row":21,"ms":[105,105,105,105,105,105,105,105],"dx":-4,"card":[34,34,33,33,34,34,33,33]},"hold_walk_right":{"row":22,"ms":[105,105,105,105,105,105,105,105],"dx":4,"card":[34,34,33,33,34,34,33,33]},"celebrate":{"row":23,"ms":[80,80,80,80,80,80]},"thumbs_up":{"row":24,"ms":[110,110,110,460,300,110]},"hang_edge":{"row":25,"ms":[130,130,130,130,130,130,130,130]},"fall_land":{"row":26,"ms":[80,80,80,80,90,160,120,140,300],"loop":[0,2]},"turn":{"row":27,"ms":[100,100,100,100,200,100,100,100]},"jump":{"row":28,"ms":[90,110,70,90,110,80,100,110,160]},"focus":{"row":29,"ms":[130,130,130,130,130,130,130,130,130,130,130,130,520,90,260]},"stretch":{"row":30,"ms":[120,120,120,480,360,140,360,120,120,180,320]},"proud":{"row":31,"ms":[160,160,160,460,160,320]},"annoyed":{"row":32,"ms":[180,180,320,180,180,180]},"yawn":{"row":33,"ms":[130,180,130,200,620,200,130,300,160,420]},"welcome":{"row":34,"ms":[140,240,240,90,110,90,90,130,130,260]},"goodbye":{"row":35,"ms":[90,110,110,110,100,70,70,90,90,90]}};
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];

/* ---------- which computer ---------- */
const ua = navigator.userAgent, touchMac = /Mac/.test(ua) && navigator.maxTouchPoints > 1, phone = /iPhone|iPad|Android/.test(ua) || touchMac;
let os = /Win/.test(ua) ? 'win' : 'mac';
const FILES = {
  mac: ['Download for Mac', 'macOS 14 or newer, 1.5 MB', 'downloads/Buddy-for-Mac.zip'],
  win: ['Download for Windows', 'Windows 10 or 11, 1.7 MB', 'downloads/Buddy-for-Windows.zip'] };
for (const box of $$('.get')) box.innerHTML = (os === 'win' ? ['win', 'mac'] : ['mac', 'win']).map((k, i) => `<a href="${FILES[k][2]}" download data-os="${k}"${i || phone ? '' : ' class="mine"'}><span><b>${FILES[k][0]}</b>${FILES[k][1]}</span></a>`).join('');
$('.phone').hidden = !phone;
$('#copy').onclick = async e => { try { await navigator.clipboard.writeText(location.href.split('#')[0]); e.target.textContent = 'Link copied.'; } catch { e.target.textContent = location.href.split('#')[0]; } };

/* ---------- setup tabs ---------- */
function show(k, focus) {
  os = k;
  for (const n of ['mac', 'win']) { const t = $('#t-' + n), on = n === k; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; $('#p-' + n).hidden = !on; for (const x of $$('.os-' + n)) x.hidden = !on; if (on && focus) t.focus(); }
}
for (const n of ['mac', 'win']) $('#t-' + n).onclick = () => show(n);
$('.tabs').onkeydown = e => { if (/Arrow(Left|Right)/.test(e.key)) show(os === 'mac' ? 'win' : 'mac', true); };
show(os);
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-os]'); if (!a) return;
  show(a.dataset.os); $('.next').textContent = 'Buddy is downloading. Here’s what to do next.';
  if (!a.closest('#setup')) setTimeout(() => $('#setup').scrollIntoView(), 700);
});

/* ---------- the ocean, drawn pixel by pixel as in the app ---------- */
const PHASES = {
  morning: { c: '8DB7DC B9BFDD EDBFB4 FBD3A0 FFF0C2 FFE09A 5C9FC4 4583A8 33688B D8E8EE FFE3AE F3C49A', sun: .84, r: .11 },
  day: { c: '62ADDD 7FBFE6 9FD0EC C2E3F2 FFF3B5 FFF3B5 2F8FC6 2678AB 1E618D D6EEF7 F2FAF5 8FCBE6', sun: .24, r: .065 },
  golden: { c: 'F6A04D F08A3C E8702E D9562B FFE2A0 FFC76B 2F7FB5 266A9A 1D5179 8FC4E3 FFC76B F6A04D', sun: .9, r: .2 },
  night: { c: '121A38 182449 21315E 2E4376 F2EFEA CFD5E2 23467A 1A3660 122848 5F82B4 DCE4F0 8FA6CC', sun: .24, r: .068 } };
for (const p of Object.values(PHASES)) p.c = p.c.split(' ').map(h => 0xff000000 | parseInt(h.slice(4), 16) << 16 | parseInt(h.slice(2, 4), 16) << 8 | parseInt(h.slice(0, 2), 16));
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]], CLOUDS = [[.08, .78, ['..ccccc....', 'ccccccccccc']], [.36, .16, ['...cccc..', 'ccccccccc']], [.62, .5, ['..cccc...', 'cccccccccc']], [.86, .26, ['...ccccc....', 'cccccccccccc']]];
class Sea {
  constructor(el) { this.host = el.closest('[data-phase],.desk'); this.el = el; this.ctx = el.getContext('2d'); this.f = 0; this.seen = false; new ResizeObserver(() => this.fit()).observe(this.host); }
  fit() {
    const w = this.host.clientWidth, across = w / (w > 1000 ? 150 : 92), wide = w > 1000, p = Math.max(3, Math.min(9, Math.round(wide ? Math.min(this.host.clientHeight / 104, across) : across)));
    this.host.style.setProperty('--p', p + 'px'); const h = this.h = this.host.clientHeight;   // the pixel size changes the hero's height, so measure after setting it
    this.W = Math.ceil(w / p); this.H = Math.ceil(h / p); this.el.width = this.W; this.el.height = this.H; this.el.style.width = this.W * p + 'px'; this.el.style.height = this.H * p + 'px'; this.draw();
  }
  /* the hero's words stay in the sky, whatever the screen */
  horizon(H) { const t = this.host.matches('.hero') && $('.pitch'); if (t && this.host.clientWidth <= 1000) return Math.ceil((t.offsetTop + t.offsetHeight) / parseInt(this.host.style.getPropertyValue('--p'))) + 19; return t ? Math.min(H - 22, Math.max(Math.round(H * .6), H - Math.floor((this.host.clientHeight - t.offsetTop - t.offsetHeight - 22) / parseInt(this.host.style.getPropertyValue('--p'))))) : Math.round(H * .62); }
  draw() {
    const { W, H, f } = this, name = this.host.dataset.phase, ph = PHASES[name]; if (!ph || !W) return;
    const [a, b, c, d, y1, o, s, t, u, foam, g, h2] = ph.c, HZ = this.horizon(H), img = this.ctx.createImageData(W, H), q = new Uint32Array(img.data.buffer), sky = [a, b, c, d], put = (x, y, v) => { if (x >= 0 && x < W && y >= 0 && y < H) q[y * W + x] = v; };
    const low = this.host.clientWidth <= 1000, half = low && this.host.matches('.hero'), R = half ? 16 : Math.round(Math.min(H, W * .9) * ph.r), SX = Math.round(W * (this.host.matches('.night') ? (low ? .86 : .62) : this.host.matches('.hero') ? (this.host.clientWidth > 1000 ? .56 : .3) : .515)), SY = half ? HZ : Math.round(HZ * (this.host.matches('.desk') && this.host.clientWidth <= 1000 && ph.sun < .5 ? .8 : ph.sun)), deep = H - HZ;
    for (let y = 0; y < HZ; y++) { const v = Math.max(0, (y - HZ * .16) / (HZ * .84)) * 3, i = v | 0; for (let x = 0; x < W; x++) q[y * W + x] = sky[Math.min(3, i + ((v - i) * 16 > BAYER[y & 3][x & 3] + .5 ? 1 : 0))]; }
    if (name === 'night') for (let i = 0; i < W * HZ / 190; i++) { const x = i * 97 % W, y = i * i * 31 % Math.max(1, HZ - 8); if (x < W * (low ? 1 : .52) && y > HZ * .1 && y < HZ * .8) continue; put(x, y, (i + f) % 4 ? y1 : foam); if (i % 6 === 1 && (i + f) % 4) for (const [m, n] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) put(x + m, y + n, foam); }
    if (name === 'day') for (const [cx, cy, rows] of CLOUDS) rows.forEach((r, j) => [...r].forEach((k, i) => { if (k === 'c') put(Math.round(cx * W) + i, Math.round(cy * HZ) + j, j === 0 || i % 7 ? 0xfffcfaf4 : foam); }));
    for (let y = 0; y < HZ; y++) for (let x = SX - R; x <= SX + R; x++) if ((x - SX) ** 2 + (y - SY) ** 2 <= R * R - R && !(name === 'golden' && y > SY - R * .4 && (((y - SY) % 4) + 4) % 4 === 0)) put(x, y, y < SY - R * .3 || name === 'day' || name === 'night' ? y1 : o);
    if (name === 'night') for (const [x, y, w] of [[-4, -3, 3], [-3, -2, 2], [3, 2, 3], [2, -4, 1], [-2, 4, 2]]) for (let i = 0; i < w; i++) put(SX + x + i, SY + y, o);
    const m1 = Math.round(deep * .29), m2 = Math.round(deep * .67);
    for (let y = HZ; y < H; y++) {
      const D = y - HZ, base = D < m1 ? s : D < m2 ? t : u;
      for (let x = 0; x < W; x++) q[y * W + x] = D === m1 - 1 && (x + f) % 4 < 2 ? t : D === m2 - 1 && (x - f + 4) % 4 < 2 ? u : base;
      if (D % 3 === 1) { const L = 3 + D / 3 | 0, gap = 17 + D; for (let x = 0; x < W; x++) if ((((x + D * 11 + (D % 2 ? f : -f) * (1 + D / 10 | 0)) % gap) + gap) % gap < L) q[y * W + x] = D < m1 + 2 ? foam : s; }
      if (D % 2 === 0) { const w = Math.max(2, Math.round((name === 'golden' ? R * .8 : R) * (1 - D / deep))), j = [0, 2, 0, -2][(f + (D >> 1)) % 4]; for (let x = SX - w + j; x < SX + w + j; x++) if ((((x + D + f) % 7) + 7) % 7 < 5) put(x, y, D < deep * .5 ? g : h2); }
    }
    for (let x = 0; x < W; x++) if (x % 9 < 5) put(x, HZ, foam);
    this.ctx.putImageData(img, 0, 0);
  }
}
const hour = new Date().getHours(); $('.desk').dataset.phase = hour >= 5 && hour < 10 ? 'morning' : hour >= 10 && hour < 16 ? 'day' : hour >= 16 && hour < 19 ? 'golden' : 'night';
const seas = $$('.sea').map(e => new Sea(e));

/* ---------- his clothes ---------- */
const LOOKS = [['bluetee', 'Blue graphic tee', 'His original look'], ['floral', 'Floral tee', 'BRIT Awards, 2013'], ['polka', 'Polka dot shirt', 'MTV VMAs, 2012'], ['panorama', 'Slogan tee', 'Panorama, 2017'], ['greenshirt', 'Green shirt', 'Mirror selfie, 2017'], ['anorak', 'Prada anorak', 'Met Gala, 2019'], ['hoodie', 'Emerald hoodie', 'FaceTime, 2019'], ['puffer', 'Orange puffer', 'Paris, 2019'], ['blazer', 'Navy blazer', 'Over a white tee'], ['mammut', 'Blue Mammut', 'Coachella, 2023']];
const S = 112, FACE_ROW = Object.keys(ANIMS).length, sheets = {}; let sheet = null, look = 'bluetee', smiling = false;
const load = id => sheets[id] ??= new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = `assets/${id}.png`; });
function paint(ctx, name, i, sx = 0, sy = 0, w = S, h = S) { ctx.clearRect(0, 0, w, h); if (sheet) ctx.drawImage(sheet, i * S + sx, ANIMS[name].row * S + sy, w, h, 0, 0, w, h); }
function bust() { const c = $('.bust').getContext('2d'); c.clearRect(0, 0, 64, 64); c.drawImage(sheet, smiling ? 64 : 0, FACE_ROW * S, 64, 64, 0, 0, 64, 64); }
async function dress(id) {
  look = id; for (const b of $$('.looks button')) b.setAttribute('aria-pressed', b.dataset.id === id);
  const l = LOOKS.find(q => q[0] === id); $('#worn').innerHTML = `<b>${l[1]}</b><br>${l[2]}`;
  const s = await load(id); if (look !== id) return; const first = !sheet; sheet = s; bust(); redraw(); for (const p of props) p.draw(); heads(); if (!first) him.show();
}
$('.looks').innerHTML = LOOKS.map((l, i) => `<button type="button" data-id="${l[0]}" aria-pressed="false" aria-label="${l[1]}"><i style="--i:${i}"></i></button>`).join('');
$('.looks').onclick = e => { const b = e.target.closest('button'); if (b) dress(b.dataset.id).catch(() => {}); };
const heads = () => { for (const c of $$('[data-head]')) { c.width = c.height = 24; c.getContext('2d').drawImage(sheet, 44, 24, 24, 24, 0, 0, 24, 24); } };

/* small looping pictures of him */
const props = $$('canvas[data-anim]').map(el => {
  const a = ANIMS[el.dataset.anim]; el.width = 88; el.height = 112; const ctx = el.getContext('2d'); const p = { el, i: 0, due: 0, seen: false };
  const slab = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
  p.draw = () => {
    if (!sheet) return; ctx.clearRect(0, 0, 88, 112); const n = el.dataset.anim;
    if (n === 'sit_on_window') { slab(2, 95, 84, 17, '#1a1413'); slab(4, 97, 80, 8, '#fffdf9'); slab(4, 107, 80, 5, '#9fd0ec'); for (const i of [0, 1, 2]) slab(68 + i * 5, 100, 2, 2, '#1a1413'); }
    ctx.drawImage(sheet, p.i * S + 12, a.row * S, 88, 112, 0, 0, 88, 112);
    if (n === 'hold') { const y = a.card[p.i] - 22; slab(14, y, 60, 22, '#1a1413'); slab(16, y + 2, 56, 18, '#f2efea'); slab(16, y + 2, 56, 3, '#d03a40'); slab(24, y + 9, 40, 2, '#1a1413'); slab(30, y + 14, 28, 2, '#55301f'); }
  }; p.tick = t => { if (t < p.due) return; p.i = (p.i + 1) % a.ms.length; p.due = t + a.ms[p.i]; p.draw(); }; return p; });

/* ---------- him ---------- */
const STOP = {}, K = () => innerWidth < 640 ? 1 : 2, box = document.createElement('div'), cv = document.createElement('canvas'), grab = document.createElement('div'), ctx = cv.getContext('2d');
box.id = 'buddy'; cv.width = cv.height = S; grab.className = 'grab'; box.append(cv, grab);
let stage = null, x = 0, y = 0, k = 2, run = 0, cur = ['idle', 0], onWin = false, mode = 'free', card = null, busy = false, clicks = [], placed = '';
function redraw() { paint(ctx, ...cur); }
function place() {
  const w = stage ? stage.clientWidth : 0; box.style.transform = `translate(${Math.round(x - S * k / 2)}px,${Math.round(-y)}px)`; const f = cur.join(); if (f !== placed) { placed = f; redraw(); }
  if (card) card.style.bottom = (S - (ANIMS[cur[0]].card ? ANIMS[cur[0]].card[cur[1]] : 26)) * k + 'px'; return w;
}
function size() { k = K(); cv.style.width = cv.style.height = box.style.width = box.style.height = S * k + 'px'; Object.assign(grab.style, { left: 34 * k + 'px', width: 44 * k + 'px', bottom: 0, height: 88 * k + 'px' }); }
const lane = () => { const w = stage.clientWidth, right = stage.matches('.hero') && w > 1000 ? $('.bust').offsetLeft + 20 : w - 30 * k; return [30 * k, Math.max(60 * k, right)]; };
const wait = ms => new Promise(r => setTimeout(r, ms)), begin = fn => { const id = ++run; fn(id).catch(e => { if (e !== STOP) console.error(e); }); };
async function play(id, name, { times = 1, secs, frames, step } = {}) {
  const a = ANIMS[name], list = frames || a.ms.map((_, i) => i), t0 = performance.now();
  for (let n = 0; secs ? performance.now() - t0 < secs * 1000 : n < times; n++) for (const i of list) {
    if (id !== run) throw STOP; cur = [name, i]; if (a.dx && step) x += a.dx * k; place(); if (step && step(i) === false) return; await wait(a.ms[i]); if (id !== run) throw STOP;
  }
}
async function go(id, to, gait = ['walk_left', 'walk']) { if (Math.abs(to - x) < 8 * k) return; const r = to > x; await play(id, gait[r ? 1 : 0], { times: 1e4, step: () => r ? x < to : x > to }); }
async function fall(id, pose = true) {
  onWin = false; const from = y, t0 = performance.now();
  while (y > 0) { if (id !== run) throw STOP; const t = (performance.now() - t0) / 1000; y = Math.max(0, from - 1500 * t * t); cur = ['fall_land', (t * 10 | 0) % 3]; place(); await new Promise(requestAnimationFrame); }
  const [a, b] = lane(); x = Math.min(b, Math.max(a, x)); if (pose) await play(id, 'fall_land', { frames: [3, 4, 5, 6, 7, 8] });
}
async function life(id) {
  if (still) { cur = [onWin ? 'sit_on_window' : mode === 'nap' ? 'sleep' : mode === 'focus' ? 'focus' : 'idle', 0]; place(); return; }
  for (;;) {
    busy = false;
    if (onWin) { await play(id, 'sit_on_window', { secs: rnd(6, 10) }); continue; }
    if (mode === 'focus') { await play(id, 'focus', { times: 1 }); continue; }
    if (mode === 'music') { await play(id, pick(['dance', 'head_nod', 'listen_headphones', 'dance']), { secs: rnd(3, 5) }); continue; }
    if (mode === 'nap') { if (cur[0] !== 'sleep') await play(id, 'yawn'); await play(id, 'sleep', { times: 3 }); continue; }
    await play(id, 'idle', { secs: rnd(2.5, 5) }); const [a, b] = lane(), r = Math.random();
    if (r < .42) { const d = rnd(90, 380) * pick([-1, 1]); await go(id, Math.min(b, Math.max(a, x + d < a || x + d > b ? x - d : x + d))); }
    else await play(id, pick(['look_left', 'look_right', 'look_up', 'smile', 'idle_relaxed', 'stretch', 'sit']), { times: 1 });
  }
}
const resume = () => begin(life);
async function react(id, names) { busy = true; if (mode === 'nap') { setMode('free'); await play(id, 'wake'); } for (const n of names) await play(id, n); await life(id); }
const him = { show() { if (!stage || card || onWin || pressed || busy && !still) return; begin(id => react(id, still ? [] : ['turn', 'proud'])); } };
function tapped() {
  if (card) return finish();
  const now = Date.now(); clicks = clicks.filter(c => now - c < 4000).concat(now); hum('touch'); smile();
  if (still) return resume();
  if (onWin) return begin(async id => { await play(id, 'sit_on_window', { frames: [5, 6, 5, 7, 5] }); await life(id); });
  begin(id => react(id, clicks.length >= 5 ? (clicks = [], ['annoyed']) : [pick(['wave', 'happy', 'thumbs_up', 'smile', 'proud'])]));
}
let smileT; function smile() { smiling = true; if (sheet) bust(); clearTimeout(smileT); smileT = setTimeout(() => { smiling = false; bust(); }, 1800); }

/* picking him up */
let pressed = false, dragging = false, px = 0, py = 0;
grab.onpointerdown = e => { if (e.button) return; e.preventDefault(); pressed = true; dragging = false; px = e.clientX; py = e.clientY; grab.setPointerCapture(e.pointerId); };
grab.onpointermove = e => {
  if (!pressed || card) return; if (!dragging && Math.hypot(e.clientX - px, e.clientY - py) < 6) return;
  if (!dragging) { dragging = true; onWin = false; box.classList.add('held'); if (mode !== 'music') setMode('free'); begin(id => play(id, 'hang_edge', { times: 1e5 })); }
  const r = stage.getBoundingClientRect(); x = Math.min(r.width - 20, Math.max(20, e.clientX - r.left)); y = Math.min(r.height - 100 * k, Math.max(0, r.bottom - 22 - e.clientY - 94 * k)); place();
};
grab.onpointerup = grab.onpointercancel = e => {
  if (!pressed) return; pressed = false; box.classList.remove('held'); if (!dragging) { if (e.type === 'pointerup') tapped(); return; } dragging = false;
  const w = $('#win').getBoundingClientRect(), r = stage.getBoundingClientRect(), top = r.bottom - 22 - w.top, cx = r.left + x;
  if (stage.matches('.desk') && cx > w.left + 10 && cx < w.right - 10 && top > y - 6 * k && top < y + 100 * k) { onWin = true; y = top - 15 * k; tell('He’s happy up there.'); return resume(); }
  begin(async id => { await fall(id); await life(id); });
};

/* bringing a reminder */
const tell = t => { $('.status').textContent = t; };
let counting = 0;
$('#remind').onsubmit = e => {
  e.preventDefault(); if (counting || card) return; const what = $('#what').value.trim() || 'drink water'; let n = 5; const b = $('#send'); b.disabled = true; tell('Got it.');
  b.textContent = 'In 5…'; counting = setInterval(() => { if (--n > 0) { b.textContent = `In ${n}…`; return; } clearInterval(counting); counting = 0; b.textContent = 'On his way'; bring(what); }, 1000);
};
function bring(what) {
  pressed = dragging = false; box.classList.remove('held'); settle($('.desk')); setMode('free', true);
  begin(async id => {
    busy = true; if (y > 0) await fall(id); const w = stage.clientWidth, right = x > w / 2, out = right ? w + 60 * k : -60 * k;
    if (!still) await go(id, out, ['run_left', 'run_right']);
    card = document.createElement('button'); card.id = 'card'; card.type = 'button'; const s = document.createElement('span'), t = document.createElement('b'); t.textContent = what[0].toUpperCase() + what.slice(1); s.append(t, 'click when done'); card.append(s); card.onclick = finish; box.append(card);
    const wide = w > 1000, side = right && !wide; x = side ? w + 120 : -120; cur = ['hold', 0]; place(); hum('reminder'); tell('Here he comes. Click him when it’s done.');
    const stop = wide ? w * .36 : side ? w - Math.max(130, w * .2) : Math.max(130, w * .2); if (still) x = stop; else await go(id, stop, ['hold_walk_left', 'hold_walk_right']);
    await play(id, 'hold', { times: still ? 1 : 1e5 });
  });
}
function finish() { if (!card) return; card.remove(); card = null; hum('done'); smile(); tell('Done. That’s how every reminder works.'); const b = $('#send'); b.disabled = false; b.textContent = 'In 5 seconds'; begin(async id => { busy = true; if (!still) { await play(id, 'celebrate', { times: 2 }); await play(id, 'thumbs_up'); } await life(id); }); }

/* window buttons */
function setMode(m, quiet) { mode = m; for (const b of $$('.moods button')) b.setAttribute('aria-pressed', b.dataset.mode === m); if (!quiet) tell({ free: '', focus: 'Headphones on. He’s working.', music: 'In the app, this starts when your music does.', nap: 'Shh.' }[m]); }
$('.moods').onclick = e => { const b = e.target.closest('button'); if (!b || card) return; setMode(b.dataset.mode); settle($('.desk')); begin(async id => { if (y > 0) await fall(id); await life(id); }); };
let loud = false, last = 0; const clips = {};
function hum(kind) { if (!loud) return; if (kind === 'touch') { last = (last + 1 + (Math.random() * 4 | 0)) % 5; kind += last + 1; } const a = clips[kind] ??= new Audio(`assets/sounds/${kind}.m4a`); a.volume = .4; a.currentTime = 0; a.play().catch(() => {}); }
$('#sound').onclick = e => { loud = !loud; e.target.setAttribute('aria-pressed', loud); e.target.textContent = loud ? 'Sound on' : 'Sound off'; hum('touch'); };

/* he follows you between the two places he can stand */
function settle(to) { if (stage === to) return; stage = to; to.append(box); size(); onWin = false; y = 0; const w = to.clientWidth; x = to.matches('.hero') ? Math.min(w * (w > 1000 ? .42 : .24), lane()[1]) : w * (w > 1000 ? .3 : .5); }
function arrive(to) { if (stage === to || card || dragging) return; settle(to); if (sheet) begin(async id => { if (!still) await play(id, 'welcome'); await life(id); }); }
const seen = new Map(), eye = new IntersectionObserver(es => {
  for (const e of es) { seen.set(e.target, e.intersectionRatio * e.boundingClientRect.height); for (const s of seas) if (s.host === e.target) s.seen = e.isIntersecting; for (const p of props) if (p.el === e.target) p.seen = e.isIntersecting; }
  const [h, d] = $$('.stage').map(s => seen.get(s) || 0); if (h > 0 || d > 0) arrive(d > h ? $('.desk') : $('.hero'));
}, { threshold: [0, .15, .3, .45, .6, .75, .9] });
for (const e of [...seas.map(s => s.host), ...props.map(p => p.el)]) eye.observe(e);
addEventListener('resize', () => { if (!stage) return; size(); const [a, b] = lane(); if (onWin) { onWin = false; y = 0; resume(); } if (!card && !dragging) x = Math.min(b, Math.max(a, x)); place(); });

dress('bluetee').then(() => { if (stage) begin(async id => { if (!still) await play(id, 'welcome'); await life(id); }); }).catch(() => {});
if (!still) { setInterval(() => { if (!document.hidden) for (const s of seas) if (s.seen) { if (s.h !== s.host.clientHeight) s.fit(); s.f = (s.f + 1) % 4; s.draw(); } }, 450); setInterval(() => { const t = performance.now(); if (!document.hidden && sheet) for (const p of props) if (p.seen) p.tick(t); }, 60); }
}
