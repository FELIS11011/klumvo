// The plushie shelf: 15 plushies that never stop turning, each at its own speed + direction. Drag one to turn it, tap to send it spinning.
// plushShelf(element, 'm/shelf/') fills the element. all.webp = the 15 stills (5 across, 3 down).
// turn-a.webp = 48 angles of each plushie. turn-b.webp = the 48 angles in between, so it's smooth on big screens (phones skip it). ride-... = the same, but sitting in the coaster cars.
// In a turn file every angle is its own small picture, glued one after the other. Each one says its own length, so nothing here depends on exact file sizes.
// Pictures are opened one at a time, only for plushies on screen. No 3D files here.
{
const ALL = [['bunny', 'Bunny', 'bunny fur'], ['cow', 'Cow', 'minky'], ['axolotl', 'Axolotl', 'silk'], ['bear', 'Bear', 'bunny fur'], ['chick', 'Chick', 'bunny fur'],
  ['frog', 'Frog', 'leather'], ['dog', 'Dog', 'bunny fur'], ['penguin', 'Penguin', 'silk'], ['fox', 'Fox', 'felt'], ['cat', 'Cat', 'minky'],
  ['pig', 'Pig', 'puffer'], ['sheep', 'Sheep', 'bunny fur'], ['duck', 'Duck', 'velvet'], ['goat', 'Goat', 'felt'], ['horse', 'Horse', 'velvet']];
const START = [0, 92, 8, 4, 88, 12, 2, 94, 10, 90, 6, 14, 86, 3, 93]; // the angle each one starts at, 0 to 95. all.webp shows the same angles
const N = 96, HALF = 48, W = 400, H = 430, SLOW = 9.5, FAST = 6; // SLOW + FAST = seconds for one full turn
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, small = matchMedia('(max-width:820px)').matches;
// read a glued file piece by piece while it downloads
const stream = async (url, got) => { const r = await fetch(url); if (!r.ok) throw r.status; const rd = r.body.getReader(); let parts = [], size = 0, need = 8;
  for (;;) { const { done, value } = await rd.read(); if (done) return; parts.push(value); size += value.length; if (size < need) continue; const b = new Uint8Array(size); let p = 0; for (const x of parts) { b.set(x, p); p += x.length; } p = 0; need = 8; const v = new DataView(b.buffer);
    while (p + 8 <= size) { const e = p + 8 + v.getUint32(p + 4, true); if (e > size) { need = e - p; break; } got(new Blob([b.subarray(p, e)], { type: 'image/webp' })); p = e; } parts = [b.slice(p)]; size -= p; } };
// the way the track goes: flat, a hill, flat, a loop shaped like a drop, flat. The cars go a bit faster in the loop so nobody bumps heads
const track = () => { const o = []; let x = -12, y = 0, t = 0; const D = .02, HX = -4.3, HW = 3.9, HH = 2.3, S = 22.4, C = .36, X0 = 3.9; const put = (a, z, v) => { t += D / v; o.push([x, y, a, z, t]); };
  let lx = 0; { let q = 0; for (let k = 0; k < S; k += D) { q += D * 2 * Math.PI / S * (1 - C * Math.cos(2 * Math.PI * k / S)); lx += Math.cos(q) * D; } } const IN = X0 - lx / 2;
  while (x < IN) { const h = Math.abs(x - HX) < HW, sl = h ? -HH * Math.PI / 2 / HW * Math.sin(Math.PI * (x - HX) / HW) : 0, a = Math.atan(sl); x += D * Math.cos(a); y = Math.abs(x - HX) < HW ? HH * Math.cos(Math.PI * (x - HX) / 2 / HW) ** 2 : 0; put(a, 0, 1 - .06 * y); }
  let a = 0; for (let k = 0; k < S; k += D) { const w = k / S; a += D * 2 * Math.PI / S * (1 - C * Math.cos(2 * Math.PI * w)); x += Math.cos(a) * D; y += Math.sin(a) * D; put(a, -1.3 * w * w * (3 - 2 * w), 1 + .38 * Math.sin(Math.PI * w)); }
  while (x < 12) { x += D; y *= .98; put(2 * Math.PI, -1.3, 1); } return o; };
window.plushTrack = track;
// ride: true = they ride past on the coaster instead of standing on the shelf
window.plushShelf = (el, path = 'm/shelf/', { ride = false, wide = false } = {}) => {
  const pre = ride ? 'ride-' : 'turn-'; if (ride && calm) return { waiting: () => 0, state: () => [] }; // no coaster for people who turned motion off, they have the list
  el.classList.add('pshelf'); el.setAttribute('role', 'group'); el.setAttribute('aria-label', '15 plushie designs in 3D. Drag one to turn it, tap to spin it, or use the left and right arrow keys');
  el.innerHTML = ALL.map(([k, n, f], i) => `<button type="button" class="ps1" data-plush="${k}" aria-label="${n}, ${f}. Tap to spin"><span class="psp"><i style="background:url(${path}${ride ? 'ride-' : ''}all.webp) ${i % 5 * 25}% ${Math.floor(i / 5) * 50}%/500% 300%"></i><canvas width="${W}" height="${H}" hidden></canvas></span><b>${n}</b><small>${f}</small></button>`).join('');
  const save = navigator.connection && navigator.connection.saveData, still = calm || save;
  const P = [...el.children].map((b, i) => { const base = still ? 0 : (Math.random() < .5 ? -1 : 1) * N / (FAST + Math.random() * (SLOW - FAST)); return { b, i, k: b.dataset.plush, img: b.querySelector('i'), cv: b.querySelector('canvas'), at: START[i], base, v: 0, rest: 0, see: false, shown: START[i], busy: false }; });
  const files = {}, bad = {}, load = n => { if (files[n] || bad[n] > 3) return; const F = files[n] = { list: [], done: false }; stream(`${path}${pre}${n}.webp`, b => { F.list.push(b); if (still) run(); }).then(() => { F.done = true; run(); }).catch(() => { bad[n] = (bad[n] || 0) + 1; setTimeout(() => { files[n] = null; run(); }, 4000 * bad[n]); }); };
  let raf = 0, last = 0, held = null;
  const want = p => { const a = files.a, b = files.b, at = p.i * HALF; if (!a) load('a'); if (!small && !b && a && a.done) load('b'); if (!a) return null;
    const fine = !small && b && b.list.length >= at + HALF, f = ((fine ? Math.round(p.at) : Math.round(p.at / 2) * 2) % N + N) % N, g = (f % 2 ? b : a).list[at + (f >> 1)]; return f === p.shown || !g ? null : [f, g]; };
  const draw = p => { if (p.busy || !p.see) return; const w = want(p); if (!w || !w[1]) return; p.busy = true;
    createImageBitmap(w[1]).then(m => { const c = p.cv.getContext('2d'); c.clearRect(0, 0, W, H); c.drawImage(m, 0, 0, W, H); m.close(); p.shown = w[0]; if (p.cv.hidden) { p.cv.hidden = false; p.img.style.visibility = 'hidden'; } p.busy = false; if (still) run(); }, () => { p.busy = 'stop'; }); };
  const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  function tick(t) { raf = 0; if (!el.isConnected) return; const dt = Math.min(.05, (t - last) / 1000); last = t; let go = false;
    for (const p of P) { if (!p.see) continue; if (p !== held) { const to = t < p.rest ? 0 : p.base; p.v += (to - p.v) * (1 - Math.exp(-2.2 * dt)); p.at += p.v * dt; if (Math.abs(p.v) > .3 || p.base) go = true; } draw(p); if (want(p)) go = true; }
    if (go && !document.hidden) raf = requestAnimationFrame(tick); }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && el.isConnected) run(); });
  const spin = p => { if (calm) { p.at += N / 4; run(); return; } p.rest = 0; p.v = (p.base < 0 ? -1 : 1) * 150; p.b.classList.remove('spun'); void p.b.offsetWidth; p.b.classList.add('spun'); run(); };
  let x = 0, x0 = 0, tx = 0;
  const who = e => { const b = e.target.closest('.ps1'); return b && P.find(p => p.b === b); };
  el.addEventListener('pointerdown', e => { const p = who(e); if (!p || e.button) return; held = p; x = x0 = e.clientX; tx = performance.now(); p.v = 0; p.moved = false; run(); });
  el.addEventListener('pointermove', e => { const p = held; if (!p) return; const dx = e.clientX - x; if (!p.moved && Math.abs(e.clientX - x0) < 6) return;
    if (!p.moved) { p.moved = true; p.b.classList.add('drag'); try { p.b.setPointerCapture(e.pointerId); } catch (_) {} }
    const d = dx * N / (p.b.clientWidth * 1.5), now = performance.now(); p.at += d; p.v = p.v * .6 + d / Math.max(.008, (now - tx) / 1000) * .4; tx = now; x = e.clientX; run(); });
  // let go: it keeps the push you gave it, then goes back to its own speed, the way you pushed it
  const drop = e => { const p = held; if (!p) return; held = null; p.b.classList.remove('drag'); if (calm || e.type === 'pointercancel' || performance.now() - tx > 90) p.v = 0; p.v = Math.max(-190, Math.min(190, p.v)); if (Math.abs(p.v) > 8) p.base = Math.abs(p.base) * Math.sign(p.v); run(); };
  for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, drop);
  el.addEventListener('pointerleave', e => { if (held && !held.moved) drop(e); });
  el.addEventListener('click', e => { const p = who(e); if (!p) return; if (p.moved) { p.moved = false; return; } spin(p); });
  el.addEventListener('keydown', e => { const p = who(e), s = { ArrowLeft: -4, ArrowRight: 4 }[e.key]; if (!p || !s) return; e.preventDefault(); p.moved = false; p.v = 0; p.rest = performance.now() + 4000; p.at += s; run(); });
  // only the ones on screen turn (+ load)
  let on = false; const io = new IntersectionObserver(l => { for (const e of l) { const p = P.find(q => q.b === e.target); if (p) p.see = e.isIntersecting; else on = e.isIntersecting; } run(); if (ride && on) roll(); }, { rootMargin: '60px' }); io.observe(el); P.forEach(p => io.observe(p.b));

  // the coaster: 1 hill + 1 loop. Sizes are in track units, the track picture is 24 across. Each point = [x, y, angle, depth, time]
  const TR = track(), T1 = TR[TR.length - 1][4], TILT = .16; let s = 0, rt = 0, rolling = 0;
  if (ride) el.classList.add('ride');
  if (ride && wide) { const fit = () => { el.style.marginLeft = '0px'; el.style.width = document.documentElement.clientWidth + 'px'; el.style.marginLeft = -el.getBoundingClientRect().left + 'px'; }; fit(); addEventListener('resize', () => el.isConnected && fit()); }
  function roll(t) { if (!el.isConnected || !on) { rolling = 0; return; } if (!t) { if (!rolling) { rolling = 1; rt = performance.now(); requestAnimationFrame(roll); } return; }
    requestAnimationFrame(roll); const dt = Math.min(.05, (t - rt) / 1000); rt = t; if (!held) s = (s + dt * 1.05) % T1; const W0 = el.clientWidth, slim = W0 < 700, u = slim ? W0 / 7.7 : Math.min(W0 / 15.6, (innerHeight - 90) / 8.4), mid = slim ? 3.9 : -.35;
    if (el.u !== u) { el.u = u; el.style.setProperty('--u', u + 'px'); el.style.setProperty('--mid', mid); }
    P.forEach((p, i) => { const q = (s + T1 - i * T1 / P.length) % T1; let a = 0, b = TR.length - 1; while (b - a > 1) { const m = a + b >> 1; if (TR[m][4] < q) a = m; else b = m; } const A = TR[a], B = TR[b], k = (q - A[4]) / (B[4] - A[4]), g = j => A[j] + (B[j] - A[j]) * k, x = (g(0) - mid) * u + W0 / 2, hide = x < -1.4 * u || x > W0 + 1.4 * u;
      if (p.hide !== hide) { p.hide = hide; p.b.style.visibility = hide ? 'hidden' : ''; } if (hide) return; const an = g(2), up = .085, y = (g(1) + Math.cos(an) * up) * Math.cos(TILT) - g(3) * Math.sin(TILT) - .083;
      p.b.style.zIndex = g(3) < -.6 ? 1 : 2; p.b.style.transform = `translate(${(x - Math.sin(an) * up * u).toFixed(1)}px,${((8 - y) * u).toFixed(1)}px) rotate(${(-an * 57.2958).toFixed(2)}deg)`; }); }
  return { waiting: () => P.filter(p => p.see && !p.hide && (p.busy === true || want(p))).length, state: () => P.map(p => ({ k: p.k, see: p.see, angle: +p.at.toFixed(1), drawn: p.shown, turnsPerMin: +(p.v / N * 60).toFixed(1) })) };
};
}
// The plushie journey: scroll from one plushie to the next. Each one turns on its own big cushion, and the cushions roll past like a giant wheel.
// plushJourney(element, 'm/shelf/', letters) fills the element. letters(name) = optional, makes the puffy name.
// star-a.webp = every cushion + background cloth + first look, then 72 angles of each star. star-b.webp = the 72 in between (laptops only).
// They are small pictures glued one after the other, and they work while still loading. No 3D files here.
{
const STARS = [['dog', 'Dog', '#DFE5FC'], ['cat', 'Cat', '#EAE1FB'], ['axolotl', 'Axolotl', '#D9EFFB']]; // owner's 3 picks, Dec 26. Same order as in the star files
const N = 144, HALF = 72, FW = 900, FH = 968, UNIT = FH / 2.35; // UNIT = pixels for 1 plushie unit in the pictures
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, small = matchMedia('(max-width:820px)').matches;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = x => x * x * x * (x * (x * 6 - 15) + 10), rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
// read a glued file piece by piece while it downloads
const stream = async (url, got) => { const r = await fetch(url); if (!r.ok) throw r.status; const rd = r.body.getReader(); let left = new Uint8Array(0), n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) return; const b = new Uint8Array(left.length + value.length); b.set(left); b.set(value, left.length); let p = 0; const v = new DataView(b.buffer);
    while (p + 8 <= b.length) { const e = p + 8 + v.getUint32(p + 4, true); if (e > b.length) break; got(n++, new Blob([b.subarray(p, e)], { type: 'image/webp' })); p = e; } left = b.slice(p); } };
// the puffy letters: where each one sits in the letter picture, and how wide it is
const PF = {"A":[0,0,0.733],"B":[1,0,0.631],"C":[2,0,0.653],"D":[3,0,0.677],"E":[4,0,0.625],"F":[5,0,0.635],"G":[6,0,0.741],"H":[7,0,0.672],"I":[8,0,0.261],"J":[9,0,0.553],"K":[0,1,0.619],"L":[1,1,0.591],"M":[2,1,0.831],"N":[3,1,0.692],"O":[4,1,0.743],"P":[5,1,0.617],"Q":[6,1,0.804],"R":[7,1,0.626],"S":[8,1,0.564],"T":[9,1,0.662],"U":[0,2,0.697],"V":[1,2,0.75],"W":[2,2,0.969],"X":[3,2,0.711],"Y":[4,2,0.66],"Z":[5,2,0.62],"a":[6,2,0.579],"b":[7,2,0.576],"c":[8,2,0.525],"d":[9,2,0.576],"e":[0,3,0.557],"f":[1,3,0.441],"g":[2,3,0.568],"h":[3,3,0.585],"i":[4,3,0.273],"j":[5,3,0.256],"k":[6,3,0.534],"l":[7,3,0.333],"m":[8,3,0.813],"n":[9,3,0.588],"o":[0,4,0.58],"p":[1,4,0.563],"q":[2,4,0.565],"r":[3,4,0.454],"s":[4,4,0.479],"t":[5,4,0.451],"u":[6,4,0.59],"v":[7,4,0.599],"w":[8,4,0.759],"x":[9,4,0.56],"y":[0,5,0.598],"z":[1,5,0.567],"0":[2,5,0.587],"1":[3,5,0.401],"2":[4,5,0.588],"3":[5,5,0.587],"4":[6,5,0.573],"5":[7,5,0.515],"6":[8,5,0.543],"7":[9,5,0.544],"8":[0,6,0.563],"9":[1,6,0.543],",":[2,6,0.245],".":[3,6,0.242],"'":[4,6,0.215],"+":[5,6,0.512],"&":[6,6,0.718],"!":[7,6,0.27],"?":[8,6,0.498],"-":[9,6,0.425],"%":[0,7,0.801]};
const puffy = t => `<span class="w">${[...t].map((c, i) => `<i style="--n:${i};--x:${PF[c][0]};--y:${PF[c][1]};--a:${PF[c][2]}">${c}</i>`).join('')}</span>`;
let tapAt = null; addEventListener('pointerdown', e => { tapAt = [e.clientX, e.clientY, performance.now()]; }, true);
// under = the page's header, so the journey starts behind it. enter = opens from where you tapped, and the first plushie bounces in
window.plushJourney = (el, path = 'm/shelf/', { count = STARS.length, under = null, enter = false } = {}) => {
  const S = STARS.slice(0, count), M = S.length; el.classList.add('pj'); el.style.setProperty('--n', M);
  el.innerHTML = `<div class="pjpin"><div class="pjbg">${S.map(() => '<div class="pjcloth"></div>').join('')}</div><div class="pjnames">${S.map(([, n]) => `<h3 class="pjname" aria-label="${n}"><span aria-hidden="true">${puffy(n)}</span></h3>`).join('')}</div>
  ${S.map(([k, n]) => `<div class="pjworld" data-star="${k}"><img class="pjhill" alt=""><canvas class="pjtoy" width="${FW}" height="${FH}" tabindex="0" role="img" aria-label="${n} plushie in 3D. Drag it to turn it, or use the left and right arrow keys"></canvas></div>`).join('')}</div>`;
  const q = s => [...el.querySelectorAll(s)], pin = el.firstChild, bg = q('.pjbg')[0], names = q('.pjname'), cloth = q('.pjcloth'), W = q('.pjworld').map((w, i) => ({ w, i, hill: w.firstChild, cv: w.lastChild, a: [], b: [], at: 0, dir: i % 2 ? -1 : 1, v: 0, rest: 0, mem: new Map(), drawn: -1, rgb: rgb(S[i][2]) }));
  let started = false; const start = () => { if (started) return; started = true;
    const T = 2 * STARS.length; stream(path + 'star-a.webp', (n, b) => { if (!n) { el.style.setProperty('--letters', `url(${URL.createObjectURL(b)})`); el.classList.add('puffed'); return; } n--; if (n < T) { const u = URL.createObjectURL(b), i = n >> 1; if (!W[i]) return; if (n % 2) cloth[i].style.backgroundImage = `url(${u})`; else W[i].hill.src = u; } else { n -= T; if (W[Math.floor(n / HALF)]) W[Math.floor(n / HALF)].a[n % HALF] = b; } }).then(() => small || stream(path + 'star-b.webp', (n, b) => { if (W[Math.floor(n / HALF)]) W[Math.floor(n / HALF)].b[n % HALF] = b; })).catch(() => {}); };
  const pic = (p, f) => { const b = f % 2 ? p.b[f >> 1] : p.a[f >> 1]; if (!b) return null; const m = p.mem.get(f); if (m) return m === 1 ? null : m; p.mem.set(f, 1);
    createImageBitmap(b).then(i => { p.mem.set(f, i); if (p.mem.size > 10) for (const [k, x] of p.mem) { if (k !== f && x !== 1) { const d = Math.abs(((k - p.at) % N + N * 1.5) % N - N / 2); if (d > 4) { x.close(); p.mem.delete(k); } } if (p.mem.size <= 8) break; } }, () => p.mem.delete(f)); return null; };
  // two neighbour angles melt into each other, so it turns smoothly
  const draw = p => { const step = p.b.length > HALF - 1 && p.b[HALF - 1] ? 1 : 2, x = ((p.at % N) + N) % N, f = Math.floor(x / step) * step, k = ease(clamp(((x - f) / step - .5) * (step > 1 ? 1.7 : 1.2) + .5)), g = (f + step) % N, A = pic(p, f), B = pic(p, g), ahead = p.v < 0 ? (f - step + N) % N : (g + step) % N; pic(p, ahead); const id = f + k; if (id === p.drawn || !A && !B) return; if (!(A && B) && p.drawn >= 0) return;
    const c = p.cv.getContext('2d'); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, FW, FH); if (A && B) { c.globalAlpha = 1 - k; c.drawImage(A, 0, 0); c.globalCompositeOperation = 'lighter'; c.globalAlpha = k; c.drawImage(B, 0, 0); } else { c.globalAlpha = 1; c.drawImage(A || B, 0, 0); } p.drawn = id; p.cv.classList.add('in'); };
  if (under) { el.classList.add('under'); const fit = () => { el.style.marginTop = el.style.marginLeft = '0px'; el.style.width = document.documentElement.clientWidth + 'px'; const a = el.getBoundingClientRect(); el.style.marginLeft = -a.left + 'px'; el.style.marginTop = Math.min(0, Math.round(under.getBoundingClientRect().top - a.top)) + 'px'; }; fit(); addEventListener('resize', () => el.isConnected && fit()); }
  let inAt = enter && !calm ? 0 : -1; if (!inAt) { pin.classList.add('shut'); setTimeout(() => { if (!inAt) open(); }, 1500); }
  const open = () => { inAt = performance.now(); const b = pin.getBoundingClientRect(), q = tapAt && inAt - tapAt[2] < 4000 ? tapAt : [innerWidth / 2, innerHeight * .6]; pin.style.setProperty('--ox', q[0] - b.left + 'px'); pin.style.setProperty('--oy', q[1] - b.top + 'px'); pin.classList.remove('shut'); pin.classList.add('open'); setTimeout(() => pin.classList.remove('open'), 1100); W[0].v = W[0].dir * 170; };
  let raf = 0, last = 0, y0 = scrollY, vel = 0, held = null, on = false, now = -1;
  function tick(t) { raf = 0; if (!el.isConnected || !on) return; raf = requestAnimationFrame(tick); const dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
    const r = el.getBoundingClientRect(), H = pin.clientHeight, Wd = pin.clientWidth, y = scrollY; vel += (clamp((y - y0) / H / dt, -6, 6) - vel) * (1 - Math.exp(-dt * 7)); y0 = y;
    const come = clamp(r.top / H), leave = clamp((H - r.bottom) / H), p = clamp(-r.top / Math.max(1, r.height - H)) * (M - .45), k = Math.min(M - 1, Math.floor(p)), s = k + (k < M - 1 ? ease(clamp((p - k - .45) / .55)) : 0);
    // size: the plushie fills a good part of the screen, on phones it goes by width
    const u = Math.min(H * .35, Wd * .5) / UNIT, feet = H * (Wd < H ? .76 : .87), R = Math.max(Wd, H * .9) * 1.25 + H * .3, lo = Math.floor(s), f = s - lo, a = W[lo].rgb, b = W[Math.min(M - 1, lo + 1)].rgb;
    bg.style.backgroundColor = `rgb(${a.map((c, i) => Math.round(c + (b[i] - c) * f)).join()})`; pin.style.setProperty('--come', come.toFixed(3)); pin.style.setProperty('--leave', leave.toFixed(3));
    W.forEach((w, i) => { let d = i - s, ad = Math.abs(d); const show = ad < .999; if (show !== w.show) { w.show = show; w.w.style.visibility = show ? '' : 'hidden'; } cloth[i].style.opacity = Math.max(0, 1 - ad).toFixed(3); if (!show) return;
      const grow = clamp(p - i + .55, 0, 1.0), z = (1 + .12 * grow - .16 * ad) * u, pop = inAt < 0 || i ? 0 : inAt ? clamp((t - inAt - 150) / 900) : 0, hop = inAt < 0 || i ? 0 : 1 - (1 + 2.4 * (pop - 1) ** 3 + 1.4 * (pop - 1) ** 2), rise = (come * .38 + hop * .55) * H, an = d * 52;
      w.w.style.transform = `translate(${(Wd / 2).toFixed(1)}px,${(feet + rise + R).toFixed(1)}px) rotate(${an.toFixed(3)}deg) translateY(${(-R).toFixed(1)}px) scale(${z.toFixed(4)})`;
      if (w !== held) { const base = calm || t < w.rest ? 0 : w.dir * N / 9, push = calm ? 0 : vel * 34; w.v += (base + push - w.v) * (1 - Math.exp(-dt * 3.2)); w.at += w.v * dt; } draw(w); });
    if (!inAt && W[0].drawn >= 0) open(); const n = come > .45 || !inAt || t - inAt < 420 ? -1 : f > .5 ? lo + 1 : lo, go = f > .22 && f < .78; const m = go ? -1 : n; if (m !== now) { now = m; names.forEach((x, i) => { x.classList.toggle('on', i === m); x.classList.toggle('past', i < (go ? lo + 1 : n)); }); }
    names.forEach((x, i) => { if (Math.abs(i - s) < 1) x.style.translate = `0 ${(-(p - i) * H * .05 + come * H * .1).toFixed(1)}px`; }); }
  new IntersectionObserver(l => { on = l[l.length - 1].isIntersecting; if (on) { start(); if (!raf) { last = performance.now(); y0 = scrollY; raf = requestAnimationFrame(tick); } } }, { rootMargin: '0px' }).observe(el);
  new IntersectionObserver((l, o) => { if (l[l.length - 1].isIntersecting) { start(); o.disconnect(); } }, { rootMargin: '150% 0px' }).observe(el); // gets the pictures a bit before you arrive
  // drag turns it, let go and it carries on. Up + down still scrolls
  let x = 0, tx = 0; W.forEach(w => { const c = w.cv;
    c.addEventListener('pointerdown', e => { if (e.button) return; held = w; x = e.clientX; tx = performance.now(); w.v = 0; c.setPointerCapture(e.pointerId); c.classList.add('drag'); });
    c.addEventListener('pointermove', e => { if (held !== w) return; const n = performance.now(), d = (e.clientX - x) * N / (c.getBoundingClientRect().width * 1.1); w.at += d; w.v = w.v * .6 + d / Math.max(.008, (n - tx) / 1000) * .4; x = e.clientX; tx = n; });
    for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, () => { if (held !== w) return; held = null; c.classList.remove('drag'); if (calm || performance.now() - tx > 90) w.v = 0; w.v = clamp(w.v, -260, 260); if (Math.abs(w.v) > 10) w.dir = Math.sign(w.v); });
    c.addEventListener('keydown', e => { const s = { ArrowLeft: -6, ArrowRight: 6 }[e.key]; if (!s) return; e.preventDefault(); w.v = 0; w.rest = performance.now() + 4000; w.at += s; }); });
  return { ready: () => W.filter(w => w.show && (() => { const st = w.b[HALF - 1] ? 1 : 2, x = ((w.at % N) + N) % N, f = Math.floor(x / st) * st; const ok = k => { const m = w.mem.get(k); return m && m !== 1; }; return !(ok(f) && ok((f + st) % N)); })()).length === 0 && !!W[M - 1].a[HALF - 1] && (small || !!W[M - 1].b[HALF - 1]), state: () => W.map(w => ({ show: w.show, at: +w.at.toFixed(1), v: +w.v.toFixed(1), mem: w.mem.size })) };
};
}
