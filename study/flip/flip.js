/* flip-through practice test.
   FlipTest(box, {id, title, sub, test, rub, bl, label, mark, blank, load, save, onDone, onBack, pdf, view})
   test  = one entry of content.json "tests": {match, mc, blank, extra, short, apply}
   rub   = {s:[...], a:[...]} marking schemes, bl = [...] typed-blank answers (both from pro-*.js, optional)
   label = {img, w, h, cut, credit, sp} a labelling diagram (optional)
   mark(text, scheme), blank(text, answers) = PRO.mark, PRO.blank
   load() gives back what save(state) was handed. returns {destroy, state} */
(() => {
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const lab = l => l.replace(/_(\w+)/g, '<sub>$1</sub>');
const plain = s => String(s).replace(/<[^>]+>/g, '');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const TH = ['#7f78c4', '#b07ab0', '#5f93b8', '#c08a62', '#7e8fd0', '#c0697a', '#8d6fb8', '#a8923f', '#5b6fae', '#9a6a8a'];
const ARW = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d == 'p' ? 'M15 5 8 12l7 7' : 'M9 5l7 7-7 7'}"/></svg>`;
const TURN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.300M18 2.500v4.500h-4.500M20 12a8 8 0 0 1-14 5.300M6 21.500V17h4.500"/></svg>';
const HINT = '<svg viewBox="0 0 46 34" aria-hidden="true"><path d="M4 8c8 12 20 16 36 12M31 11l10 9-11 8"/></svg>';
/* the same shuffle every time, so the screen and the file always match */
const seeded = key => { let h = 2166136261; for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507) + 0x6D2B79F5 | 0; return ((h ^ h >>> 13) >>> 0) / 4294967296 } };
const mix = (n, key) => { const r = seeded(key), a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return n > 1 && a.every((x, i) => x == i) ? [...a.slice(1), a[0]] : a };

/* drawings */
const PENS = ['#2b2f55', '#c24f62', '#2f7fb5'], MAC = /Mac/.test(navigator.platform || navigator.userAgent), LAST = { x: null, y: null };
const PENCIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19zM13.500 7l3.500 3.500"/></svg>', KEYB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7V5h14v2M12 5v14M9 19h6"/></svg>';
const line = (g, t, W, from = 4) => { const k = W / 1000; g.lineCap = g.lineJoin = 'round'; g.globalCompositeOperation = t[0] == 'e' ? 'destination-out' : 'source-over'; g.strokeStyle = t[0] == 'e' ? '#000' : PENS[t[0]] || PENS[0];
  const seg = (a, b) => { g.lineWidth = (t[0] == 'e' ? 55 : 3.8 + .75 * t[b + 2]) * k; g.beginPath(); g.moveTo(t[a] * k, t[a + 1] * k); g.lineTo(t[b] * k + .01, t[b + 1] * k); g.stroke() }; if (t.length < 7) seg(1, 1); for (let i = Math.max(4, from); i < t.length; i += 3) seg(i - 3, i); g.globalCompositeOperation = 'source-over' };
const thumb = ink => { let a = 1000, b = 1000, c = 0, d = 0; ink.forEach(t => { if (t[0] != 'e') for (let i = 1; i < t.length; i += 3) { a = Math.min(a, t[i]); c = Math.max(c, t[i]); b = Math.min(b, t[i + 1]); d = Math.max(d, t[i + 1]) } }); a -= 15; b -= 15; const w = Math.max(c + 15 - a, 420), h = Math.max(d + 15 - b, 60), k = .8, v = document.createElement('canvas'); v.width = w * k; v.height = h * k; const all = document.createElement('canvas'); all.width = all.height = 1000 * k; const g = all.getContext('2d'); ink.forEach(t => line(g, t, 1000 * k)); v.getContext('2d').drawImage(all, -a * k, -b * k); return v.toDataURL() };
/* one plain list of questions. the screen and the test file are both made from this */
/* graphs come with wide empty sides: cut to the graph itself so it can be bigger */
const snug = v => typeof v == 'string' ? v.replace(/<svg[^>]*viewBox="[^"]*"[\s\S]*?<\/svg>/g, s => { const r = [...s.matchAll(/<clipPath[^>]*><rect ([^>]*)>/g)]; if (r.length != 1) return s; const n = k => +r[0][1].match(new RegExp(`\\b${k}="([^"]+)"`))[1]; return s.replace(/viewBox="[^"]*"/, `viewBox="${n('x') - 8} 0 ${n('width') + 16} ${n('height') + n('y') * 2}"`) }) : Array.isArray(v) ? v.map(snug) : v && typeof v == 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, snug(x)])) : v;
const build = o => {
  const t = snug(o.test), parts = [], key = o.id; let no = 0;
  const part = (name, tip, L) => { if (L.length) parts.push({ name, tip, marks: L.reduce((s, x) => s + x.m, 0), L }) };
  const M = t.match || [], G = [];
  for (let i = 0; i < M.length;) { const left = M.length - i, n = left <= 6 ? left : 5, g = M.slice(i, i + n); G.push({ t: 'match', id: 'm' + i, m: n, no: no + 1, pairs: g, ord: mix(n, key + 'm' + i) }); no += n; i += n }
  part('Match', 'Tap one, then its pair.', G);
  part('Pick one', '', (t.mc || []).map((q, i) => { const all = [q.a, ...q.wrong]; return { t: 'mc', id: 'c' + i, m: 1, no: ++no, q: q.q, why: q.why, op: mix(all.length, key + 'c' + i).map(j => ({ h: all[j], ok: j == 0 })) } }));
  const B = (t.blank || []).map((b, i) => ({ t: 'blank', id: 'b' + i, m: 1, no: ++no, q: b[0], a: b[1], key: (o.bl || [])[i] || b[1] }));
  part('Fill it in', '', B); /* no word bank: owner wants to remember the word, not spot it */
  if (o.label) part('Label it', '', [{ t: 'label', id: 'l0', m: o.label.sp.length, no: ++no, d: o.label }]);
  /* fs = the hub's own final-answer boxes: [{l: 'VA x =', v: '-1', u: ''}] */
  const W = (L, k, r, fs) => (L || []).map((x, i) => { const b = (x[2].match(/<b>(.*?)<\/b>/g) || []).map(plain), f = k == 'a' && b.length == 1 && /^[−-]?[\d.,]+\s*\S*/.test(b[0]) && /^[−-]?[\d.,]+(\s|$|°|%)/.test(b[0]) ? b[0] : null; return { t: 'write', id: k + i, m: x[1], no: ++no, q: x[0], a: x[2], fin: fs && fs[i] && fs[i].length ? null : f, fs: fs && fs[i] && fs[i].length ? fs[i] : null, rub: r && r[i] } });
  const byHead = (nm, src, L) => { for (let i = 0; i < L.length;) { const k = src[i][4] || nm; let j = i; while (j < L.length && (src[j][4] || nm) == k) j++; part(k, '', L.slice(i, j)); i = j } };
  byHead('Explain it', t.short || [], W(t.short, 's', o.rub && o.rub.s, o.fin && o.fin.s));
  byHead('Use it', t.apply || [], W(t.apply, 'a', o.rub && o.rub.a, o.fin && o.fin.a));
  const all = parts.flatMap(p => p.L), marks = all.reduce((s, x) => s + x.m, 0);
  /* rough time: how long each kind usually takes, to the nearest 5 minutes */
  const mins = all.reduce((s, x) => s + x.m * ({ match: .3, mc: .75, blank: .5, label: .5, write: 1 })[x.t], 0);
  return { parts, all, marks, n: no, mins: Math.max(5, Math.round(mins / 5) * 5) };
};

window.FlipTest = (box, o) => {
  const T = build(o), LS = k => { try { return localStorage.getItem(k) } catch (_) { return null } }, LP = (k, v) => { try { localStorage.setItem(k, v) } catch (_) { } };
  const mark = o.mark, blank = o.blank || ((v, a) => a.split('|').some(x => plain(x).trim().toLowerCase() == v.trim().toLowerCase()) ? 2 : 0);
  /* A = answers by question, D = checked ones: {got, hit:[]}. P = page, in = handed in */
  const S = Object.assign({ A: {}, D: {}, key: null, in: 0 }, (o.load && o.load()) || {});
  let saveT; const save = () => { clearTimeout(saveT); saveT = setTimeout(() => o.save && o.save(JSON.parse(JSON.stringify(S))), 150) };
  const el = document.createElement('div'); el.className = 'fx still'; el.tabIndex = -1; box.replaceChildren(el);
  el.innerHTML = `<div class="fx-front"><div class="fx-info"></div></div><button class="fx-l fx-bk" aria-label="Close the test">${ARW('p')}</button><div class="fx-book"><div class="fx-in"><div class="fx-board l"></div><div class="fx-board r"></div><div class="fx-stack l"></div><div class="fx-stack r"></div><div class="fx-slot l"></div><div class="fx-slot r"></div></div></div><button class="fx-l fx-ar p" aria-label="Page back">${ARW('p')}</button><button class="fx-l fx-ar n" aria-label="Next page">${ARW('n')}</button><div class="fx-say" role="status"></div>`;
  const $ = s => el.querySelector(s), book = $('.fx-book'), inn = $('.fx-in'), slL = $('.fx-slot.l'), slR = $('.fx-slot.r'), say = t => $('.fx-say').textContent = t;
  let W, H, sc, wide, sm, pages = [], pos = 0, read = false, turn = null, dead = false;

  /* ---------- answers ---------- */
  const isDone = q => !!S.D[q.id];
  const some = q => { const a = S.A[q.id]; if (a == null) return false; if (q.t == 'mc') return true; if (q.t == 'match') return Object.keys(a).length > 0; if (q.t == 'write') return !!((a.w || '').trim() || (a.ink && a.ink.length) || [].concat(a.f || '').join('').trim()); if (q.t == 'label') return a.some(x => x && x.trim()); return !!a.trim() };
  /* ready to check: matching and labelling wait until every box has something */
  const full = q => { const a = S.A[q.id]; return some(q) && (q.t == 'match' ? Object.keys(a).length == q.pairs.length : q.t == 'label' ? q.d.sp.every((_, i) => a[i] && a[i].trim()) : true) };
  const finOk = o.finOk || ((x, t) => blank(t, x.v) == 2);
  /* one tap sends it and counts it. gone once it's sent */
  const ask = k => { const d = S.D[k.split(':')[0]]; return o.flag && d && !d.fg && !d.self ? `<button class="fx-l fx-qm" data-ask="${k}">Marked wrong?</button>` : '' };
  const labKey = (d, i) => [...(o.labKey ? [o.labKey(d, i)] : []), d.sp[i][5], ...(d.sp[i][6] || [])].join('|');
  const numKey = p => p.a.length && p.a.some(a => a.length && a.flat(3).every(k => String(k)[0] == '#'));
  const check = q => {
    const a = S.A[q.id]; let r;
    if (q.t == 'mc') r = { got: a != null && q.op[a].ok ? 1 : 0 };
    else if (q.t == 'match') { const h = q.pairs.map((p, i) => a && a[i] != null && q.pairs[a[i]][1] === p[1]); r = { hit: h, got: h.filter(Boolean).length } }
    else if (q.t == 'blank') r = { got: a && blank(a, q.key) == 2 ? 1 : 0 };
    else if (q.t == 'label') { const h = q.d.sp.map((p, i) => !!(a && a[i] && blank(a[i], labKey(q.d, i)) == 2)); r = { hit: h, got: h.filter(Boolean).length } }
    else {
      const w = (a && a.w) || '', f = (a && [].concat(a.f || []).filter(Boolean).join(' . ')) || '', txt = w + (f ? ' . ' + f : '');
      const inked = !txt.trim() && a && a.ink && a.ink.length;
      const byBox = q.fs && !inked && (() => { const v = [].concat((a && a.f) || []), hit = q.fs.map((x, i) => !!(v[i] && v[i].trim() ? finOk(x, v[i]) : w.trim() && o.finText && o.finText(x, w))); return { need: q.fs.length, pts: q.fs.map(x => (x.l ? lab(x.l) + ' ' : '') + (o.nice ? o.nice(x) : esc([x.v, x.u].filter(Boolean).join(' ')))), hit, close: [], box: 1 } })();
      if (byBox && (!mark || !q.rub)) r = byBox;
      else if (!mark || !q.rub) r = { self: 1, got: 0, need: q.m, pts: [...Array(q.m)].map((_, i) => 'mark ' + (i + 1)), hit: Array(q.m).fill(false), close: [] };
      else {
        /* a drawing can't be read: show the points, they tap the ones they got */
        const k = mark(txt || 'x', q.rub), hit = inked ? k.p.map(() => false) : k.hit.slice(), fin = q.fin && f && (blank(f, '#' + parseFloat(q.fin.replace(/,/g, ''))) == 2);
        /* right final answer on its own earns the number marks, like a teacher would */
        if (fin) k.p.forEach((p, i) => { if (numKey(p)) hit[i] = true });
        r = { need: k.need, pts: k.p.map(p => p.n), hit, close: txt.trim() ? k.close.map((c, i) => c && !hit[i]) : [] }; if (inked) r.self = 1;
      }
      score(q, r); if (byBox && r != byBox) { score(q, byBox); if (byBox.got >= r.got) r = byBox }
    }
    S.D[q.id] = r;
  };
  const score = (q, r) => { r.got = Math.round(Math.min(r.need, r.hit.filter(Boolean).length) / r.need * q.m) };
  const got = L => L.reduce((s, q) => s + (S.D[q.id] ? S.D[q.id].got : 0), 0);

  /* ---------- the blocks on a page ---------- */
  const V = {
    match: q => { const a = S.A[q.id] || {}, d = S.D[q.id], n = q.pairs.length;
      const by = j => Object.keys(a).find(i => a[i] == j);
      return `<div class="fx-mt" data-q="${q.id}" style="--rh:${sm ? 50 : 45}px"><svg></svg>${q.pairs.map((p, i) => { const j = q.ord[i], l = by(j); return `<button class="fx-l a${a[i] != null ? ' set' : ''}${d ? d.hit[i] ? ' yes' : ' no' : ''}" data-l="${i}" style="${a[i] != null ? '--t:' + TH[(q.no - 1 + i) % 10] : ''}" ${d ? 'disabled' : ''}>${p[0]}</button><button class="fx-l b" data-r="${j}" style="${l != null ? '--t:' + TH[(q.no - 1 + +l) % 10] : ''}" ${d ? 'disabled' : ''}>${q.pairs[j][1]}</button>` }).join('')}</div>${d && d.got < n && Object.keys(a).length ? ask(q.id) : ''}` },
    mc: q => { const a = S.A[q.id], d = S.D[q.id], short = q.op.every(x => plain(x.h).length < (sm ? 13 : 23)), L = 'ABCDEF';
      const b = (x, i, c) => `<button class="fx-l ${c}" data-o="${i}" aria-pressed="${a === i}" ${d ? 'disabled' : ''}><em>${L[i]}</em><span>${x.h}</span></button>`;
      /* checked: only the right one, ur pick and the reason stay, so the page keeps its size */
      const inside = d ? q.op.map((x, i) => x.ok ? b(x, i, 'yes') : a === i ? b(x, i, 'no') : '').join('') + `<div class="fx-why">${q.why || ''}</div>` : q.op.map((x, i) => b(x, i, a === i ? 'on' : '')).join('');
      return `<div class="fx-q" data-q="${q.id}"><span class="k">${q.no}</span><div>${q.q}<div class="fx-o${short ? '' : ' one'}">${inside}</div></div></div>` },
    blank: q => { const a = S.A[q.id] || '', d = S.D[q.id];
      const f = d ? d.got ? `<span class="fx-a">${esc(a)}</span>` : `<span class="fx-a no">${q.a}${a ? `<small>not ${esc(a)}</small>` : ''}</span>` : `<input data-b="1" value="${esc(a)}" aria-label="Question ${q.no}" autocomplete="off" autocapitalize="off" spellcheck="false">`;
      return `<div class="fx-q fx-bl" data-q="${q.id}"><span class="k">${q.no}</span><div>${q.q.replace(/___([.,?!]?)/, (_, p) => `<span class="fx-nb">${f}${p}</span>`)}${d && !d.got && a ? ask(q.id) : ''}</div></div>` },
    label: q => { const a = S.A[q.id] || [], d = S.D[q.id], D = q.d, h = D.h - (D.cut || 0);
      return `<div class="fx-pic" style="aspect-ratio:${D.w}/${h}"><img src="${D.img}" alt="" draggable="false">${D.sp.map((s, i) => `<b style="left:${s[0] + s[2] / 2}%;top:${(s[1] + s[3] / 2) * D.h / h}%;width:max(30px,${s[2] + .6}%)">${i + 1}</b>`).join('')}</div>${D.credit ? `<p class="fx-cr">${D.credit}</p>` : ''}<div class="fx-lb" data-q="${q.id}">${D.sp.map((s, i) => d ? `<div><b>${i + 1}</b><span class="fx-a${d.hit[i] ? '' : ' no'}"><span>${s[5]}${!d.hit[i] && a[i] ? `<small>not ${esc(a[i])}</small>` : ''}</span>${!d.hit[i] && a[i] ? ask(q.id + ':' + i) : ''}</span></div>` : `<label><b>${i + 1}</b><input data-n="${i}" value="${esc(a[i] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`).join('')}</div>` },
    write: q => { const a = S.A[q.id] || {}, d = S.D[q.id];
      const back = d ? `<div class="bk"><div class="fx-pts">${d.pts.map((n, i) => `<button class="fx-l ${d.hit[i] ? 'y' : d.close[i] ? 'q' : ''}" data-p="${i}" aria-pressed="${!!d.hit[i]}" ${d.box ? 'disabled' : ''}>${n}</button>`).join('')}${d.self ? '<small class="fx-tp">tap what u got</small>' : ''}</div><div class="fx-md">${q.a}${d.got < q.m ? ask(q.id) : ''}</div></div>` : '';
      const ro = d ? 'readonly' : '', fv = [].concat(a.f || []), one = q.fs && q.fs.length == 1, rows = q.fs && !one ? Math.ceil(q.fs.length / (sm ? 1 : 2)) : 0, bh = q.fs ? one ? 96 : 58 + rows * 50 : 78;
      const fb = (x, i) => `<label class="fx-fin"><span>${x.l ? lab(x.l) : 'final answer'}</span><span class="u"><input data-ff="${i}" value="${esc(fv[i] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" ${ro}>${x.u ? `<i>${x.u}</i>` : ''}</span></label>`;
      return `<div class="fx-w" data-q="${q.id}" style="--bh:${bh}px;--mh:${Math.max(60 + q.m * 17 + (q.fin ? 10 : 0), bh + 40)}px"><div class="fx-q"><span class="k">${q.no}</span><div>${q.q}</div><span class="mk">${d ? d.got + ' of ' + q.m : q.m + (q.m == 1 ? ' mark' : ' marks')}</span></div><div class="fx-bx"><div class="fx-sd${d && !d.un ? ' tu' : ''}"><div class="ft${rows ? ' col' : ''}"><div class="fx-ta">${a.dr && (a.ink || []).length ? `<button class="fx-th" data-draw="1" aria-label="Ur drawing" ${d ? 'disabled' : ''}><img src="${thumb(a.ink)}" alt="ur drawing" draggable="false"></button>${d ? '' : `<button class="fx-l fx-pn" data-type="1" aria-label="Type instead">${KEYB}</button>`}` : `<textarea data-t="1" aria-label="Question ${q.no}" placeholder="${q.fin || q.fs ? 'ur work' : ''}" ${ro}>${esc(a.w || '')}</textarea>${d ? '' : `<button class="fx-l fx-pn" data-draw="1" aria-label="Draw ur answer">${PENCIL}</button>`}`}</div>${q.fin ? `<label class="fx-fin">final answer<input data-f="1" value="${esc(a.f || '')}" autocomplete="off" spellcheck="false" ${ro}></label>` : ''}${one ? fb(q.fs[0], 0) : rows ? `<div class="fx-fs">${q.fs.map(fb).join('')}</div>` : ''}</div>${back}</div>${d ? `<button class="fx-l fx-fl" data-flip="1" aria-label="Flip the answer">${TURN}</button>` : ''}</div></div>` }
  };
  const head = (p, i) => `<div class="fx-h"><h3>${p.name}</h3><span>${p.marks} marks</span></div>${p.tip ? `<p class="fx-t">${p.tip}</p>` : ''}`;

  /* ---------- pages ---------- */
  const mk = (cls, html) => { const d = document.createElement('div'); d.className = 'fx-pg ' + cls; d.style.width = W + 'px'; d.style.height = H + 'px'; d.innerHTML = html || ''; return d };
  const foot = pg => { const L = pg.qs, f = pg.el.querySelector('.fx-foot'); if (!f) return; const dn = L.filter(isDone), rest = L.length - dn.length;
    f.innerHTML = `<span class="n">${pg.no}</span>${dn.length ? `<span class="r">${got(dn)} of ${dn.reduce((s, q) => s + q.m, 0)}</span>` : ''}${rest ? `<button class="fx-l fx-ck">Check</button>` : ''}<span class="m">${pg.el.querySelector('.fx-body .fx-qm') ? '<small>one tap, no name</small>' : ''}</span>` };
  const draw = pg => { if (pg.kind == 'q') { pg.el.querySelector('.fx-body').innerHTML = pg.html(); foot(pg); fit(pg) } else if (pg.kind == 'end') endPage(pg) };
  /* results can be a little longer than the question was. shrink a touch rather than cut off or scroll */
  const fit = pg => { if (!pg.el.isConnected) return; const b = pg.el.querySelector('.fx-body'); if (!b) return; b.style.zoom = '';
    /* a checked answer gets the height its own back needs, the empty boxes give it up. no room = the "Marked wrong?" lines fold into a small ? */
    const sds = [...b.querySelectorAll('.fx-sd')].filter(x => x.querySelector(':scope>.bk')), id = x => x.closest('[data-q]').dataset.q; pg.shut = new Set();
    const open = () => sds.forEach(x => { const d = S.D[id(x)]; x.classList.toggle('tu', !!d && !d.un && !pg.shut.has(id(x))) });
    const backs = () => sds.forEach(x => { const k = x.querySelector(':scope>.bk'), bx = x.closest('.fx-bx'); k.style.zoom = ''; bx.style.minHeight = ''; const no = pg.shut.has(id(x)); k.style.display = no ? 'none' : ''; if (no) return; bx.style.flexGrow = 0; const n = k.scrollHeight; bx.style.flexGrow = ''; if (n > bx.clientHeight) bx.style.minHeight = Math.min(n + 1, 330) + 'px' });
    const over = () => b.scrollHeight > b.clientHeight + 2; backs();
    /* a picture is as wide as the page, so it has to get narrower to get shorter */
    const pic = b.querySelector('.fx-pic'); if (pic) { let w = 100; pic.style.width = ''; while (over() && w > 64) { w -= 3; pic.style.width = w + '%' } }
    let z = 1; const down = lim => { while (over() && z > lim) { z -= .04; b.style.zoom = z; backs() } }; down(.9);
    if (over() && sds.length > 1) { const ids = sds.map(id), keep = ids.includes(pg.open) ? pg.open : ids[0]; ids.forEach(x => x != keep && pg.shut.add(x)); z = 1; b.style.zoom = ''; backs(); down(.9) }
    down(.78); if (over()) b.querySelectorAll('.fx-bx').forEach(x => x.style.minHeight = '');
    open(); sds.forEach(x => { const k = x.querySelector(':scope>.bk'), room = x.clientHeight; let y = 1; if (pg.shut.has(id(x))) return; while (k.scrollHeight * y > room + 2 && y > .72) { y -= .04; k.style.zoom = y } });
    pg.el.querySelectorAll('.fx-mt').forEach(threads) };
  const threads = m => { const q = T.all.find(x => x.id == m.dataset.q), a = S.A[q.id] || {}, d = S.D[q.id], s = m.querySelector('svg'), w = m.clientWidth, h = m.clientHeight; if (!w) return; s.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const at = (b, r) => [b.offsetLeft + (r ? 0 : b.offsetWidth), b.offsetTop + b.offsetHeight / 2];
    const line = (p, r, c, o) => { const k = (r[0] - p[0]) * .5, D = `M${p[0]} ${p[1]}C${p[0] + k} ${p[1]} ${r[0] - k} ${r[1]} ${r[0]} ${r[1]}`; return `<g fill="none" stroke-linecap="round" opacity="${o}"><path d="${D}" stroke="${c}" stroke-width="6.500"/><path d="${D}" stroke="#fff" stroke-opacity=".6" stroke-width="2.200" stroke-dasharray="5 6"/></g>` };
    const get = (k, v) => m.querySelector(`[data-${k}="${v}"]`); let g = '';
    for (const i in a) { const bad = d && !d.hit[i]; g += line(at(get('l', i)), at(get('r', a[i]), 1), TH[(q.no - 1 + +i) % 10], bad ? .28 : 1); }
    if (d) q.pairs.forEach((p, i) => { if (!d.hit[i]) g += line(at(get('l', i)), at(get('r', i), 1), '#6d9c79', 1) });
    if (m._drag) g += line(...m._drag, '#8b93c9', .9); s.innerHTML = g };

  const paginate = () => {
    pages = []; 
    pages.push({ kind: 'cov', el: mk('cov R', `<div class="fx-cov"><i></i><h2>${o.title}</h2><p>${o.sub}</p></div>`) });
    const probe = mk('R', '<div class="fx-body"></div><div class="fx-foot"></div>'); probe.style.cssText += ';position:absolute;visibility:hidden;left:0;top:0'; el.append(probe);
    const pb = probe.firstChild; pb.style.flex = 'none'; const room = H - (sm ? 78 : 88) - 6;
    const fits = html => { pb.innerHTML = html; pb.querySelectorAll('.fx-w').forEach(w => w.style.flex = 'none'); pb.querySelectorAll('.fx-bx').forEach((b, i) => { const w = b.closest('.fx-w'); w.style.minHeight = ''; b.style.minHeight = (parseFloat(w.style.getPropertyValue('--mh')) - 40) + 'px' }); return pb.offsetHeight <= room };
    let cur = []; const D0 = S.D; S.D = {}; /* measure the unanswered look, so checking never moves questions to another page */
    const show = L => L.map(f => f()).join('');
    const flush = () => { if (!cur.length) return; const L = cur; cur = []; pages.push({ kind: 'q', L, qs: L.flatMap(f => f.q || []), html: () => show(L) }) };
    const fn = (f, q) => { f.q = q; return f };
    T.parts.forEach((p, pi) => {
      const hd = fn(() => head(p, pi)); let first = true;
      const put = f => { const add = first ? [hd, f] : [f]; if (cur.length && !fits(show([...cur, ...add]))) { flush() } cur.push(...add); first = false };
      p.L.forEach(q => put(fn(() => V[q.t](q), [q])));
    });
    flush(); S.D = D0; probe.remove();
    pages.push({ kind: 'end' }); let n = 0;
    pages.forEach((p, i) => { const side = !wide || i % 2 == 0 ? 'R' : 'L'; if (p.kind == 'q') { p.no = ++n; p.el = mk(side, '<div class="fx-body"></div><div class="fx-foot"></div>') } if (p.kind == 'end') p.el = mk(side, '<div class="fx-body fx-end"></div>') });
    T.pages = n; if (wide && pages.length % 2 == 0) pages.push({ kind: 'lin', el: mk('lin R') });
    pages.forEach(p => p.el._p = p); pages.forEach(draw);
  };
  const where = L => { const s = new Set(L.map(q => pages.findIndex(p => p.qs && p.qs.includes(q)))); return [...s].sort((a, b) => a - b).map(i => `<button class="fx-l" data-go="${i}" aria-label="Go to page ${pages[i].no}">${pages[i].no}</button>`).join('') };
  const endPage = pg => { const b = pg.el.querySelector('.fx-body');
    if (!S.in) { const left = T.all.filter(q => !isDone(q) && !full(q)); b.innerHTML = `<h3>That's all of it</h3>${left.length ? `<p>Not finished on these pages</p><div class="fx-go2">${where(left)}</div>` : '<p>Every question has an answer.</p>'}<button class="fx-silk" data-in="1">Hand it in</button>` }
    else { const g = got(T.all), miss = T.all.filter(q => S.D[q.id].got < q.m); b.innerHTML = `<h3>${g == T.marks ? 'Perfect' : g / T.marks >= .8 ? 'So good' : g / T.marks >= .5 ? 'Getting there' : 'Good start'}</h3><div class="big">${g}<small> of ${T.marks}</small></div><div class="fx-rows">${T.parts.map(p => `<span>${p.name}</span><b>${got(p.L)} of ${p.marks}</b>`).join('')}</div>${miss.length ? `<p>Look again at pages</p><div class="fx-go2">${where(miss)}</div>` : ''}<div class="fx-go2"><button class="fx-l" data-dl="1">Download</button><button class="fx-l" data-again="1">Start over</button></div>` } };

  /* ---------- size + place ---------- */
  const views = p => wide ? [pages[2 * p - 1], pages[2 * p]] : [null, pages[p]];
  const last = () => wide ? Math.floor((pages.length - 1) / 2) : pages.length - 1;
  const posOf = i => wide ? Math.ceil(i / 2) : i;
  const place = () => { const vw = el.clientWidth, vh = el.clientHeight; let x, y, s;
    if (read) { s = sc; x = (vw - (wide ? 2 : 1) * W * s) / 2; y = wide ? (vh - H * s) / 2 : sm ? 66 : 74 }
    else if (wide) { s = Math.min(vh * .74 / H, vw * .33 / W); x = vw * .215 - W * s / 2 - W * s; y = (vh - H * s) / 2 }
    else { const fr = $('.fx-info').offsetHeight + 22, free = vh - fr; s = Math.max(.2, Math.min((free - 50) / H, (vw - 60) / W)); x = (vw - W * s) / 2; y = Math.max(18, (free - H * s) / 2) }
    book.style.transform = `translate(${x}px,${y}px) scale(${s})`; el.style.setProperty('--hw', (wide ? W : W / 2) * sc + 'px') };
  const layout = () => { const vw = el.clientWidth, vh = el.clientHeight; if (!vw || !vh) return; const key = pages[0] && curKey();
    wide = vw >= 1060 && vh >= 520; sm = !wide && vw < 620; el.classList.toggle('one', !wide); el.classList.toggle('sm', sm);
    if (wide) { W = 600; const a = vh - 58; H = [840, 800, 760, 720, 680, 640, 600, 560].find(h => a / h >= .95) || 540; sc = Math.min(a / H, (vw - 190) / 1200, 1.2) }
    else if (sm) { W = vw - 20; H = vh - 66 - 74; sc = 1 }
    else { W = 640; const a = vh - 74 - 78; sc = Math.min((vw - 60) / W, 1.2); H = Math.max(560, Math.min(960, a / sc)); sc = Math.min(sc, a / H) }
    book.style.width = (wide ? 2 * W : W) + 'px'; book.style.height = H + 'px';
    slL.style.cssText = `left:0;width:${wide ? W : 0}px`; slR.style.cssText = `left:${wide ? W : 0}px;width:${W}px`;
    $('.fx-board.l').style.cssText = `left:-11px;width:${W + 11}px`; $('.fx-board.r').style.cssText = wide ? `left:${W}px;width:${W + 11}px` : 'left:-9px;right:-9px;border-radius:14px';
    if (turn) { turn.leaf.remove(); turn = null } paginate(); pos = key ? find(key) : 0; if (!read) pos = 0; front(); mount(); place() };
  /* the first question on the page = the bookmark, so it survives another screen size */
  const curKey = () => { const v = views(pos).filter(Boolean), q = v.find(p => p.qs && p.qs.length); return q ? q.qs[0].id : v.some(p => p.kind == 'end') ? 'end' : null };
  const find = k => { const i = pages.findIndex(p => k == 'end' ? p.kind == 'end' : p.qs && p.qs.some(q => q.id == k)); return i < 0 ? 1 : posOf(i) };
  const mount = () => { const [a, b] = views(pos); if (a) { if (slL.firstChild != a.el) slL.replaceChildren(a.el) } else slL.replaceChildren(); if (b) { if (slR.firstChild != b.el) slR.replaceChildren(b.el) } else slR.replaceChildren();
    [a, b].forEach(p => p && fit(p)); edges(pos, 0); if (read) { S.key = curKey(); save() } nav() };
  const edges = (p, f) => { const n = last(), k = wide ? 13 : 0, l = k * p / n, r = k * (n - p) / n; $('.fx-stack.l').style.cssText = `left:${-l}px;width:${l}px;opacity:${wide && p ? 1 : 0}`; $('.fx-stack.r').style.cssText = `left:${wide ? 2 * W : W}px;width:${r}px`; $('.fx-board.l').style.opacity = wide && p > 0 ? 1 : 0; $('.fx-board.l').style.left = -11 - l + 'px'; $('.fx-board.l').style.width = W + 11 + l + 'px'; if (wide) $('.fx-board.r').style.width = W + 11 + r + 'px'; inn.style.transform = '' };
  const nav = () => { $('.fx-ar.p').hidden = pos <= (wide ? 1 : 1); $('.fx-ar.n').hidden = pos >= last() };

  /* ---------- turning a page: the sheet is cut in strips, each one bends a little more ---------- */
  const N = 9, calm = matchMedia('(prefers-reduced-motion:reduce)');
  const copy = (pg, w) => { const c = pg.el.cloneNode(true), a = pg.el.querySelectorAll('input,textarea'); c.querySelectorAll('input,textarea').forEach((x, i) => { if (x.tagName == 'TEXTAREA') x.textContent = a[i].value; else x.setAttribute('value', a[i].value); x.tabIndex = -1 }); c.setAttribute('inert', ''); c.setAttribute('aria-hidden', 'true'); return c };
  const begin = to => { if (dead || !read) return false; if (turn) settleNow(); to = clamp(to, 0, last()); if (to == pos) return false;
    const lo = Math.min(pos, to), hi = Math.max(pos, to), A = views(lo), B = views(hi), sw = W / N;
    const leaf = document.createElement('div'); leaf.className = 'fx-leaf'; const X = wide ? W : 0; leaf.style.perspectiveOrigin = X + 'px 40%';
    const hold = document.createElement('div'); hold.className = 'hold'; hold.style.cssText = `left:${X}px;width:${W}px`; leaf.append(hold);
    const fc = copy(A[1]), bc = wide && B[0] ? copy(B[0]) : null; let par = hold; const st = [];
    for (let i = 0; i < N; i++) { const s = document.createElement('div'); s.className = 'fx-st'; s.style.cssText = `left:${i ? sw : 0}px;width:${sw}px`;
      const f = document.createElement('div'), b = document.createElement('div'); f.className = 'fx-f'; b.className = 'fx-f b'; const c = i ? fc.cloneNode(true) : fc; if (i) c.querySelectorAll('textarea').forEach((x, k) => x.value = x.textContent); c.style.left = -i * sw + 'px'; f.append(c, document.createElement('u'));
      let d; if (bc) d = i ? bc.cloneNode(true) : bc; else { d = document.createElement('div'); d.className = 'fx-pg L'; d.style.width = W + 'px'; d.style.height = H + 'px' } d.style.left = -(W - (i + 1) * sw) + 'px'; b.append(d, document.createElement('u')); s.append(f, b); par.append(s); par = s; st.push([s, f.lastChild, b.lastChild]) }
    const cl = document.createElement('div'), cr = document.createElement('div'); cl.className = cr.className = 'fx-cast'; cl.style.cssText = `left:0;width:${X}px`; cr.style.cssText = `left:${X}px;width:${W}px;right:auto`;
    leaf.prepend(cl, cr);
    if (A[0]) slL.replaceChildren(A[0].el); else slL.replaceChildren(); if (B[1]) slR.replaceChildren(B[1].el); else slR.replaceChildren(); [A[0], B[1]].forEach(p => p && fit(p));
    edges(lo, 0); inn.append(leaf); leaf.querySelectorAll('.fx-mt').forEach(threads);
    turn = { leaf, st, lo, hi, to, fwd: to > pos, t: to > pos ? 0 : 1, v: 0, cl, cr }; paintTurn(); hintOff(); return true };
  const paintTurn = () => { const { t, st, cl, cr, lo, leaf } = turn, th = 180 * t; let c = 62 * Math.sin(2 * Math.PI * t) + 10 * Math.sin(Math.PI * t); c = c > 0 ? Math.min(c, 2 * th, 2 * (180 - th)) : Math.max(c, -2 * th, -2 * (180 - th));
    const base = th - c / 2, step = c / (N - 1); st.forEach(([s, f, b], i) => { const phi = (base + i * step) * Math.PI / 180, k = Math.sin(phi); s.style.transform = `rotateY(${-(i ? step : base)}deg)`; f.style.opacity = .3 * k * (.55 + .45 * t); b.style.opacity = .26 * k });
    const lift = Math.sin(Math.PI * t); cr.style.opacity = t < 1 ? lift * .75 : 0; cl.style.opacity = lift * .75; const e = Math.cos(Math.PI * t);
    cr.style.background = `linear-gradient(90deg,rgba(61,44,102,.42),rgba(61,44,102,0) ${clamp(20 + 90 * Math.max(0, e), 20, 100)}%)`; cl.style.background = `linear-gradient(270deg,rgba(61,44,102,.42),rgba(61,44,102,0) ${clamp(20 + 90 * Math.max(0, -e), 20, 100)}%)`;
    if (wide && !lo) { inn.style.transform = `translateX(${-(1 - t) * W / 2}px)`; $('.fx-board.l').style.opacity = t > .97 ? 1 : 0 } if (!wide) leaf.style.opacity = t > .62 ? Math.max(0, 1 - (t - .62) / .3) : 1 };
  const end = () => { const u = turn; turn = null; const on = u.t > .5 ? u.hi : u.lo, moved = on != pos; pos = on; u.leaf.remove(); mount(); if (moved) { const v = views(pos).filter(p => p && p.no); say(v.length ? 'Page ' + v.map(p => p.no).join(' and ') : 'Last page') } hint() };
  const settleNow = () => { cancelAnimationFrame(turn.raf); turn.t = turn.goal != null ? turn.goal : Math.round(turn.t); end() };
  const settle = goal => { const u = turn; u.goal = goal; if (calm.matches) { u.t = goal; return end() } let p = performance.now(); const f = now => { if (turn != u) return; let dt = Math.min(.04, (now - p) / 1000); p = now; for (let i = 0; i < 4; i++) { u.v += (78 * (goal - u.t) - 15.5 * u.v) * dt / 4; u.t += u.v * dt / 4 } if (u.t < 0 || u.t > 1) { u.t = clamp(u.t, 0, 1); u.v = 0 } paintTurn(); if (Math.abs(goal - u.t) < .003 && Math.abs(u.v) < .05) { u.t = goal; end() } else u.raf = requestAnimationFrame(f) }; u.raf = requestAnimationFrame(f) };
  const flipTo = p => { if (document.activeElement && el.contains(document.activeElement) && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) document.activeElement.blur(); if (begin(p)) settle(turn.fwd ? 1 : 0) };
  const step = d => { const from = turn ? (settleNow(), pos) : pos; const lo = 1; if (d < 0 && from <= lo) return; flipTo(from + d) };

  /* the page edge follows the finger. room = how far the finger can go */
  const follow = (moved, room) => { const u = clamp(1 - 2 * moved / room, -1, 1), t = Math.acos(u) / Math.PI, n = turn.fwd ? t : 1 - t; const now = performance.now(), dt = Math.max(.008, (now - (turn.at || now - 16)) / 1000); turn.v = turn.v * .5 + (n - turn.t) / dt * .5; turn.at = now; turn.t = n; paintTurn() };
  const letGo = () => { if (!turn) return; const u = turn, d = u.fwd ? 1 : -1, far = u.fwd ? u.t : 1 - u.t; if (performance.now() - (u.at || 0) > 90) u.v = 0; const go = far > .5 || u.v * d > .9 || (far > .3 && u.v * d > -.3); u.v = clamp(u.v, -7, 7); settle(go ? (u.fwd ? 1 : 0) : (u.fwd ? 0 : 1)) };
  const can = d => d > 0 ? pos < last() : pos > 1;

  let g = null, eat = 0;
  el.addEventListener('pointerdown', e => { if (!read || !e.isPrimary || (e.pointerType == 'mouse' && e.button)) return; if (e.target.closest('input,textarea,.fx-ar,.fx-bk') || (e.pointerType != 'touch' && e.target.closest('.fx-mt'))) return; if (!e.target.closest('.fx-book')) return; g = { id: e.pointerId, x: e.clientX, y: e.clientY, on: false } });
  const move = e => { if (!g || e.pointerId != g.id) return; const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.on) { if (Math.abs(dx) < 9 || Math.abs(dx) < 1.2 * Math.abs(dy)) return; const d = dx < 0 ? 1 : -1; if (turn) settleNow(); if (!can(d)) { g = null; return } if (document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) document.activeElement.blur(); if (!begin(pos + d)) { g = null; return }
      const r = book.getBoundingClientRect(), sp = r.left + (wide ? r.width / 2 : 0); g.on = true; g.d = d; g.x = e.clientX; const pw = W * sc; g.room = wide ? clamp(Math.abs(e.clientX - sp) + pw * .75, pw * .8, pw * 1.75) : clamp(d > 0 ? (e.clientX - r.left) * 1.25 : (r.right - e.clientX) * 1.25, pw * .5, pw * 1.2); eat = 1; try { el.setPointerCapture(g.id) } catch (_) { } }
    follow(Math.max(0, (g.x - e.clientX) * g.d), g.room) };
  const up = e => { if (!g || e.pointerId != g.id) return; const on = g.on; g = null; if (on) { letGo(); setTimeout(() => eat = 0, 60) } };
  el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);

  /* two fingers on a trackpad, and a finger on a touch Mac (which arrives as scrolling), both turn the page */
  let w = null, quiet = 0, lastD = 0;
  const wheel = e => { if (!read || sheet || e.ctrlKey || e.deltaMode) return; const dx = e.deltaX, m = Math.abs(dx), now = performance.now(); if (m < Math.abs(e.deltaY) * 1.1 && !w) return; e.preventDefault(); if (!m) return;
    if (!w) { /* the glide after a flick is not a new swipe: wait for a pause, or a clear new push */
      if (now < quiet && !(m > lastD * 2.2 && m > 14)) { quiet = now + 110; lastD = m; return }
      const d = dx > 0 ? 1 : -1; if (turn) settleNow(); if (!can(d)) { quiet = now + 160; lastD = m; return } if (m < 1.5) return; if (document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) document.activeElement.blur(); if (!begin(pos + d)) return; w = { d, s: 0, top: 0, dn: 0 } }
    w.s += dx * w.d; w.top = Math.max(w.top, m); w.dn = m < lastD ? w.dn + 1 : 0; lastD = m; follow(Math.max(0, w.s), W * sc * 1.15); clearTimeout(w.t);
    const far = turn.fwd ? turn.t : 1 - turn.t; const stop = () => { if (!w) return; clearTimeout(w.t); w = null; quiet = performance.now() + 130; letGo() };
    if (far > .55 || (w.dn > 3 && w.top > 18 && m < w.top * .6)) stop(); else w.t = setTimeout(stop, 120) };
  el.addEventListener('wheel', wheel, { passive: false });

  const typing = () => { const a = document.activeElement; return a && /INPUT|TEXTAREA/.test(a.tagName) && !a.readOnly };
  const keys = e => { if (dead || !el.isConnected) return; if (sheet && (e.metaKey || e.ctrlKey) && e.key == 'z') { e.preventDefault(); return sheet.undo() } if ( e.metaKey || e.ctrlKey || e.altKey) return; const pg = e.key == 'PageDown' ? 1 : e.key == 'PageUp' ? -1 : 0, ar = e.key == 'ArrowRight' ? 1 : e.key == 'ArrowLeft' ? -1 : 0;
    if (sheet) { if (e.key == 'Escape') sheet.done(); return }
    if (e.key == 'Escape' && $('.fx-file')) return unpeek();
    if (!read) return; if (pg || (ar && !typing())) { e.preventDefault(); step(pg || ar) } else if (e.key == 'Escape') { if (typing()) document.activeElement.blur(); else shut() }
    else if (e.key == 'Enter' && e.target.tagName == 'INPUT' && el.contains(e.target)) { const L = [...el.querySelectorAll('.fx-slot input:not([readonly])')], n = L[L.indexOf(e.target) + 1]; if (n) { e.preventDefault(); n.focus() } } };
  document.addEventListener('keydown', keys);

  /* ---------- drawing an answer ---------- */
  /* opens big over the booklet, so a small box is still easy to draw in. ink = strokes [pen, x, y, press, x, y, press...], 0 to 1000 across a square, press 0 to 9 */
  let sheet = null;
  const drawOn = (q, pg) => { const a = S.A[q.id] = S.A[q.id] || {}; let ink = a.ink = a.ink || [], old = null, pen = 0, k = null, id = null, finger = LS('fwFinger');
    const s = document.createElement('div'); s.className = 'fx-ink'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-label', 'Draw ur answer');
    s.innerHTML = `<div class="qs"><b>${q.no}</b><div>${q.q}</div></div><div class="pad"><canvas aria-label="Drawing space"></canvas><p role="status"></p></div><div class="tl">${PENS.map((c, i) => `<button class="pc" data-c="${i}" aria-label="${['navy', 'red', 'blue'][i]} pen" style="--p:${c}"></button>`).join('')}<button class="fx-l" data-c="e">eraser</button><button class="fx-l" data-u="1">undo</button><button class="fx-l" data-x="1">clear</button>${MAC ? '<button class="fx-l" data-fg="1"></button>' : ''}<button class="fx-l ok" data-ok="1">Done</button></div>`;
    const c = s.querySelector('canvas'), msg = s.querySelector('p'), pad = s.querySelector('.pad');
    const size = () => { const n = Math.floor(Math.min(pad.clientWidth, pad.clientHeight)); c.style.width = c.style.height = n + 'px'; const r = Math.min(3, devicePixelRatio || 1); c.width = c.height = Math.round(n * r); paint() };
    const paint = () => { const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); ink.forEach(t => line(g, t, c.width)) };
    const btn = () => { s.querySelectorAll('[data-c]').forEach(b => { const on = b.dataset.c == pen; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on) }); const f = s.querySelector('[data-fg]'); if (f) { f.textContent = finger == '1' ? 'finger on' : 'not drawing?'; f.classList.toggle('on', finger == '1'); f.setAttribute('aria-pressed', finger == '1') } };
    const setFinger = v => { finger = v; LP('fwFinger', v); btn() };
    const at = (x, y, w) => { const r = c.getBoundingClientRect(); return [clamp(Math.round((x - r.left) / r.width * 1000), 0, 1000), clamp(Math.round((y - r.top) / r.height * 1000), 0, 1000), clamp(Math.round(w * 9), 1, 9)] };
    const go = p => { k = [pen, ...p]; ink.push(k); old = null; line(c.getContext('2d'), k, c.width) };
    const add = p => { const n = k.length, dx = p[0] - k[n - 3], dy = p[1] - k[n - 2]; if (dx * dx + dy * dy < 16) return; k.push(...p); line(c.getContext('2d'), k, c.width, n) };
    /* hold and drag draws. a plain click with a mouse also starts a line: move, then click again to stop */
    let free = false, x0 = 0, y0 = 0, far = 0, held = false, penAt = 0; const end = () => { id = null; if (k) { k = null; save() } if (free) { free = false; msg.textContent = '' } };
    const press = e => e.pointerType == 'pen' ? e.pressure || .4 : .4, all = e => { const l = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (l.length ? l : [e]).forEach(v => add(at(v.clientX, v.clientY, press(v)))) };
    c.addEventListener('pointerdown', e => { wEnd(); if (e.pointerType == 'pen') penAt = Date.now(); if (free) { e.preventDefault(); if (e.pointerType == 'mouse') { all(e); return end() } end() }
      if (e.pointerType == 'touch' && Date.now() - penAt < 900) return; /* a hand resting while the pencil writes */
      if (id !== null) { if (e.pointerType == 'touch') return; end() } e.preventDefault(); id = e.pointerId; x0 = e.clientX; y0 = e.clientY; far = 0; held = !!(e.buttons & 3); try { c.setPointerCapture(id) } catch (_) { } go(at(e.clientX, e.clientY, press(e))) });
    c.addEventListener('pointermove', e => { LAST.x = e.screenX; LAST.y = e.screenY; if (e.pointerType == 'pen') penAt = Date.now(); if (e.pointerId !== id || !k) return; if (e.pointerType == 'mouse' && !free && held && !(e.buttons & 3)) return end(); far = Math.max(far, Math.hypot(e.clientX - x0, e.clientY - y0)); all(e) });
    c.addEventListener('pointerup', e => { if (e.pointerId !== id || free) return; if (e.pointerType == 'mouse' && far < 5 && e.button == 0 && finger != '1') { free = true; msg.textContent = 'click again to stop'; return } end() });
    c.addEventListener('pointercancel', e => { if (e.pointerId === id) end() }); c.addEventListener('pointerleave', e => { if (free && e.pointerId === id) end() });
    c.addEventListener('contextmenu', e => e.preventDefault()); for (const t of ['touchstart', 'touchmove']) c.addEventListener(t, e => { if (e.cancelable && e.touches.length < 2) e.preventDefault() }, { passive: false });
    /* touch Macs send a finger as scrolling: follow the steps, and leave out the glide the Mac adds after the finger lifts */
    let w = null; const wEnd = () => { if (w) { clearTimeout(w.t); w = null; if (k) { k = null; save() } } };
    const glide = () => { const n = w.d.length; if (n < 7) return false; const L = w.d.slice(-7); if (L[0][2] < 3) return false; for (let i = 1; i < 7; i++) { const p = L[i - 1], b = L[i]; if (b[2] > p[2] * 1.001 || b[2] < p[2] * .6 || p[0] * b[0] + p[1] * b[1] < .985 * p[2] * b[2]) return false } return L[6][2] < L[0][2] * .93 };
    c.addEventListener('wheel', e => { if (e.ctrlKey || !MAC || e.deltaMode) return; e.preventDefault();
      if (!w) { if (finger == null && LAST.x != null && Math.hypot(e.screenX - LAST.x, e.screenY - LAST.y) > 14) setFinger('1'); if (finger != '1') return; if (id !== null) end(); w = { x: e.clientX, y: e.clientY, ex: e.clientX, ey: e.clientY, d: [], off: false }; go(at(w.x, w.y, .4)) }
      clearTimeout(w.t); w.t = setTimeout(wEnd, 140); let f = 1; try { f = frameElement ? frameElement.getBoundingClientRect().width / innerWidth || 1 : 1 } catch (_) { } const dx = -e.deltaX / f, dy = -e.deltaY / f, m = Math.hypot(dx, dy); if (!m) return;
      if (w.off) { const l = w.d[w.d.length - 1]; if ((m > l[2] * 1.6 && m > 4) || (dx * l[0] + dy * l[1] < .5 * m * l[2] && m > 2)) { clearTimeout(w.t); w = null; return } w.d.push([dx, dy, m]); return }
      w.d.push([dx, dy, m]); if (Math.hypot(e.clientX - w.ex, e.clientY - w.ey) > .5) { w.x = w.ex = e.clientX; w.y = w.ey = e.clientY } else { w.x += dx; w.y += dy }
      if (!k) return; if (glide()) { w.off = true; k.length = Math.max(4, k.length - 18); k = null; save(); return paint() } add(at(w.x, w.y, .4)) }, { passive: false });
    const undo = () => { end(); if (ink.length) ink.pop(); else if (old) { ink.push(...old); old = null } save(); paint() };
    const done = () => { end(); wEnd(); a.dr = ink.length ? 1 : 0; if (!ink.length) delete a.ink; save(); ro.disconnect(); s.remove(); sheet = null; pg = pages.find(p => p.qs && p.qs.includes(q)) || pg; draw(pg); endSoon(); const n = pg.el.querySelector(`[data-q="${q.id}"] [data-draw]`); n && n.focus({ preventScroll: true }) };
    s.addEventListener('click', e => { const b = e.target.closest('button'), D = b && b.dataset; if (!b) return; if (D.c) { pen = D.c == 'e' ? 'e' : +D.c; btn() } else if (D.u) undo(); else if (D.x) { end(); if (ink.length) old = ink.splice(0); save(); paint() } else if (D.fg) setFinger(finger == '1' ? '0' : '1'); else if (D.ok) done() });
    el.append(s); const ro = new ResizeObserver(size); ro.observe(pad); sheet = { undo, done, ro }; btn(); size(); s.querySelector('[data-ok]').focus({ preventScroll: true }) };

  /* ---------- hints ---------- */
  const hintOff = () => { const h = $('.fx-hint.pg'); if (h) { h.remove(); LP('fxTurn', '1') } };
  const hint = () => { if (!read || turn || LS('fxTurn') || $('.fx-hint.pg') || pos >= last()) return; const h = document.createElement('div'); h.className = 'fx-hint pg'; h.innerHTML = `<span>flip me</span>${HINT}`; h.style.cssText = `right:${wide ? 70 : 52}px;bottom:${wide ? 17 : 11}px`; inn.append(h) };
  const hint2 = pg => { if (LS('fxBack')) return; const b = pg.el.querySelector('.fx-fl'); if (!b || el.querySelector('.fx-hint.two')) return; const h = document.createElement('div'); h.className = 'fx-hint two'; h.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V4M5 11l7-7 7 7"/></svg><span>flip it</span>'; b.parentNode.append(h) };

  /* ---------- taps ---------- */
  const qOf = n => { const h = n.closest('[data-q]'); return h && T.all.find(q => q.id == h.dataset.q) }, pgOf = n => { const p = n.closest('.fx-pg'); return p && p._p };
  const again = n => { const p = pgOf(n); if (p) draw(p) };
  const open = i => { read = true; el.classList.remove('still'); el.classList.add('read'); place(); const to = i != null ? posOf(i) : S.key ? find(S.key) : 1; pos = 0; mount(); setTimeout(() => { if (read && !dead) flipTo(Math.max(1, to)) }, calm.matches ? 0 : 330) };
  const shut = () => { if (o.onBack && o.onBack(S)) return; if (turn) settleNow(); read = false; el.classList.remove('read'); front(); pos = 0; mount(); place(); const h = $('.fx-hint.pg'); if (h) h.remove() };
  const pair = (q, i, j) => { const a = S.A[q.id] || (S.A[q.id] = {}); for (const k in a) if (a[k] == j) delete a[k]; a[i] = j; save() };
  el.addEventListener('click', e => { if (eat) { eat = 0; e.preventDefault(); e.stopPropagation(); return }
    if (e.target.closest('.fx-ink')) return;
    const b = e.target.closest('button'), D = b && b.dataset;
    if (!read && !b && e.target.closest('.fx-book')) return open();
    if (!b) { /* tap the outer edge of a page */
      if (read && e.target.closest('.fx-book') && !e.target.closest('input,textarea,label')) { const r = book.getBoundingClientRect(), x = (e.clientX - r.left) / sc, lim = 34; if (x > (wide ? 2 * W : W) - lim) step(1); else if (x < lim) step(-1) } return }
    if (b.classList.contains('fx-ar')) return step(b.classList.contains('n') ? 1 : -1);
    if (b.classList.contains('fx-bk')) return shut();
    if (D.view) return peek(b); if (D.x) return unpeek(); if (D.ans) { el.querySelectorAll('.fx-file canvas').forEach(c => c.hidden = false); b.remove(); return }
    if (D.start) return open(); if (D.pk) return open(+D.pk); if (D.dl) return file(b); if (D.go) return flipTo(posOf(+D.go));
    if (D.again) { S.A = {}; S.D = {}; S.in = 0; S.key = null; save(); pages.forEach(draw); return flipTo(1) }
    if (D.in) { T.all.forEach(q => isDone(q) || check(q)); S.in = 1; save(); pages.forEach(draw); say(`${got(T.all)} of ${T.marks}`); o.onDone && o.onDone({ got: got(T.all), of: T.marks, misses: T.all.filter(q => S.D[q.id].got < q.m) }); return }
    const q = qOf(b), pg = pgOf(b);
    if (D.draw) return drawOn(q, pg); if (D.type) { S.A[q.id].dr = 0; save(); draw(pg); const t = pg.el.querySelector(`[data-q="${q.id}"] textarea`); t && t.focus({ preventScroll: true }); return }
    if (D.ask) { const [id, i] = D.ask.split(':'), t = T.all.find(x => x.id == id), r = S.D[id], a = S.A[id]; if (!r || r.fg) return; const was = { ...r, hit: r.hit && r.hit.slice() };
      if (i != null) { r.hit[+i] = true; r.got = r.hit.filter(Boolean).length } else { if (r.hit) r.hit = r.hit.map(() => true); r.close = r.close && r.close.map(() => false); r.got = t.m; r.fg = 1 }
      save(); o.flag(i != null ? { ...t, part: +i, a: t.d.sp[+i][5] } : t, i != null ? a[+i] : a, was); draw(pg); say('sent, ty'); endRedraw(); return }
    if (b.classList.contains('fx-ck')) { const L = pg.qs.filter(q => !isDone(q)), R = L.filter(full); if (!R.length) { pg.el.querySelector('.fx-foot .m').textContent = L.some(some) ? 'fill them all first' : 'answer one first'; return } R.forEach(check); save(); const wr = R.some(q => q.t == 'write');
      if (wr) R.forEach(q => { if (q.t == 'write') S.D[q.id].un = 1 }); draw(pg); if (wr) { pg.el.getBoundingClientRect(); requestAnimationFrame(() => requestAnimationFrame(() => { R.forEach(q => { if (q.t == 'write') delete S.D[q.id].un }); pg.el.querySelectorAll('.fx-sd').forEach(s => { const q = qOf(s); if (R.includes(q) && !(pg.shut && pg.shut.has(q.id))) s.classList.add('tu') }); hint2(pg) })) } say(`${got(R)} of ${R.reduce((s, q) => s + q.m, 0)}`); endRedraw(); return }
    if (D.flip && pg.shut && pg.shut.has(q.id)) { delete S.D[q.id].un; pg.open = q.id; fit(pg); const h = $('.fx-hint.two'); if (h) h.remove(); LP('fxBack', '1'); return }
    if (D.flip) { const s = b.parentNode.querySelector('.fx-sd'); s.classList.toggle('tu'); S.D[q.id].un = s.classList.contains('tu') ? 0 : 1; const h = $('.fx-hint.two'); if (h) h.remove(); LP('fxBack', '1'); return }
    if (D.p != null) { const r = S.D[q.id], i = +D.p; r.hit[i] = !r.hit[i]; r.close[i] = false; score(q, r); save(); b.className = 'fx-l ' + (r.hit[i] ? 'y' : ''); b.setAttribute('aria-pressed', r.hit[i]); b.closest('.fx-w').querySelector('.mk').textContent = r.got + ' of ' + q.m; foot(pg); endRedraw(); return }
    if (D.o != null) { S.A[q.id] = S.A[q.id] === +D.o ? null : +D.o; save(); b.closest('.fx-o').querySelectorAll('button').forEach(x => { const on = S.A[q.id] === +x.dataset.o; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on) }); foot(pg); endRedraw(); return }
  }, true);
  const endRedraw = () => { const p = pages.find(p => p.kind == 'end'); p && draw(p) };
  const put = n => { const q = qOf(n), D = n.dataset; if (!q) return; if (D.ff) { const a = S.A[q.id] = S.A[q.id] || {}; if (!Array.isArray(a.f)) a.f = a.f ? [a.f] : []; for (let i = 0; i < +D.ff; i++) a.f[i] = a.f[i] || ''; a.f[+D.ff] = n.value } else if (D.b) { S.A[q.id] = n.value } else if (D.n) (S.A[q.id] = S.A[q.id] || [])[+D.n] = n.value; else { const a = S.A[q.id] = S.A[q.id] || {}; a[D.f ? 'f' : 'w'] = n.value } save(); endSoon() };
  let es; const endSoon = () => { clearTimeout(es); es = setTimeout(endRedraw, 400) };
  el.addEventListener('input', e => put(e.target));

  /* matching: tap one then the other. a mouse or pencil can also pull a thread across. a finger can't, because a finger swipe turns the page */
  let mt = null, sel = null;
  el.addEventListener('pointerdown', e => { const b = e.target.closest('.fx-mt button'); if (!b || b.disabled || !e.isPrimary) return; mt = { b, m: b.closest('.fx-mt'), id: e.pointerId, x: e.clientX, y: e.clientY, on: false }; if (b.hasPointerCapture && b.hasPointerCapture(e.pointerId)) b.releasePointerCapture(e.pointerId) });
  addEventListener('pointermove', onMt); addEventListener('pointerup', upMt); addEventListener('pointercancel', upMt);
  function onMt(e) { if (!mt || e.pointerId != mt.id) return; if (!mt.on && Math.hypot(e.clientX - mt.x, e.clientY - mt.y) < 8) return; if (e.pointerType == 'touch') { mt = null; return } mt.on = true; const r = mt.m.getBoundingClientRect(), k = r.width / mt.m.clientWidth, R = mt.b.classList.contains('b'), p = [mt.b.offsetLeft + (R ? 0 : mt.b.offsetWidth), mt.b.offsetTop + mt.b.offsetHeight / 2], c = [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; mt.m._drag = R ? [c, p] : [p, c]; threads(mt.m) }
  function upMt(e) { if (!mt || e.pointerId != mt.id) return; const x = mt; mt = null; x.m._drag = null; const q = qOf(x.m), a = x.b.dataset; if (!x.on) { if (e.type == 'pointerup') tapMt(x.b, q); return } const n = document.elementFromPoint(e.clientX, e.clientY), t = n && n.closest && n.closest('.fx-mt button'); sel = null; if (t && t.closest('.fx-mt') == x.m && (t.dataset.l != null) != (a.l != null)) { const l = a.l != null ? a : t.dataset, r = a.l != null ? t.dataset : a; pair(q, +l.l, +r.r); endRedraw() } again(x.m); eat = 1; setTimeout(() => eat = 0, 40) }
  const tapMt = (b, q) => { const m = b.closest('.fx-mt'), D = b.dataset; if (sel && sel.isConnected && sel.closest('.fx-mt') == m && (sel.dataset.l != null) != (D.l != null)) { const l = D.l != null ? D.l : sel.dataset.l, r = D.r != null ? D.r : sel.dataset.r; pair(q, +l, +r); sel = null; endRedraw(); again(m) } else { m.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); if (sel == b) sel = null; else { sel = b; b.classList.add('sel') } } };
  el.addEventListener('keydown', e => { const b = e.target.closest && e.target.closest('.fx-mt button'); if (b && (e.key == 'Enter' || e.key == ' ')) { e.preventDefault(); const q = qOf(b), k = b.dataset.l != null ? `[data-l="${b.dataset.l}"]` : `[data-r="${b.dataset.r}"]`; const p = pgOf(b); tapMt(b, q); const n = p.el.querySelector(`[data-q="${q.id}"] ${k}`); n && n.focus() } });

  /* ---------- front + file ---------- */
  const front = () => { const st = S.in ? 'See ur test' : Object.keys(S.A).length || Object.keys(S.D).length ? 'Keep going' : 'Start';
    $('.fx-info').innerHTML = `<h1>${o.title}</h1><p class="s">${o.sub}</p><ul class="fx-facts"><li><b>${T.n}</b>questions</li><li><b>${T.pages}</b>pages</li><li><b>~${T.mins}</b>minutes</li></ul><div class="fx-mini"></div><div class="fx-go"><button class="fx-silk" data-start="1">${st}</button>${o.view ? '<button class="fx-l fx-dl" data-view="1">Preview</button>' : ''}<button class="fx-l fx-dl" data-dl="1">Download</button></div>`;
    const m = $('.fx-mini'), Q = pages.filter(p => p.kind == 'q'); const cols = Q.length > 12 ? 8 : Q.length < 8 ? Math.max(5, Q.length) : Math.ceil(Q.length / 2), rows = Math.ceil(Q.length / cols), gap = wide ? 14 : 9; m.style.gridTemplateColumns = `repeat(${cols},minmax(0,1fr))`;
    /* the little pages shrink until everything fits, so the front never needs scrolling */
    const room = el.clientHeight - $('.fx-info').offsetHeight - (wide ? 50 : 230), cw = clamp((room / rows - gap) * W / H, 26, 128); m.style.maxWidth = cols * cw + (cols - 1) * gap + 'px'; m.innerHTML = Q.map(p => `<button data-pk="${pages.indexOf(p)}" aria-label="Open page ${p.no}" style="aspect-ratio:${W}/${H}"></button>`).join('');
    [...m.children].forEach((b, i) => { const c = copy(Q[i]); c.style.transform = `scale(${b.clientWidth / W})`; b.append(c); c.querySelectorAll('.fx-mt').forEach(threads) }) };
  const file = async b => { const t = b.textContent; b.textContent = 'Making it'; b.disabled = true; try { const r = await o.pdf(T, o); b.textContent = r === false ? t : 'Saved' } catch (x) { console.error(x); b.textContent = 'No luck' } b.disabled = false; setTimeout(() => { if (b.isConnected) b.textContent = 'Download' }, 2200) };

  /* preview: the real file, one long scroll. the answers stay covered until they are asked for */
  const peek = async b => { const t = b.textContent; b.textContent = 'Opening'; b.disabled = true; const w = Math.min(860, el.clientWidth - 28); let r;
    try { r = await o.view(T, o, w * Math.min(2, devicePixelRatio || 1)) } catch (x) { console.error(x); b.textContent = 'No luck'; b.disabled = false; return } b.textContent = t; b.disabled = false; if (dead) return;
    const f = document.createElement('div'); f.className = 'fx-file'; f.tabIndex = 0; f.setAttribute('aria-label', 'Preview of the file'); f.innerHTML = `<div class="top"><button class="fx-l fx-x" data-x="1" aria-label="Close the preview">${ARW('p')}</button><button class="fx-l fx-dl" data-dl="1">Download</button></div>`;
    r.pages.forEach((c, i) => { c.style.width = w + 'px'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'File page ' + (i + 1)); if (i >= r.answers) c.hidden = true; if (i == r.answers) { const a = document.createElement('button'); a.className = 'fx-l fx-dl'; a.dataset.ans = '1'; a.textContent = 'Show answers'; f.append(a) } f.append(c) }); el.append(f); f.focus({ preventScroll: true }) };
  const unpeek = () => { const f = $('.fx-file'); if (f) f.remove(); const b = $('[data-view]'); if (b) b.focus({ preventScroll: true }) };
  let sz = '', rz; const ro = new ResizeObserver(() => { const k = el.clientWidth + 'x' + el.clientHeight; if (k == sz) return; if (sz && sz.split('x')[0] == el.clientWidth && typing()) return; clearTimeout(rz); rz = setTimeout(() => { const f = $('.fx-file'); if (f) f.remove(); sz = el.clientWidth + 'x' + el.clientHeight; el.classList.add('still'); layout() }, sz ? 120 : 0) }); ro.observe(el);
  /* pages are measured with the real letters, so wait for the fonts */
  if (document.fonts && document.fonts.ready) Promise.all([document.fonts.load('600 20px Fredoka'), document.fonts.load('600 20px Nunito'), document.fonts.load('700 20px Nunito')]).then(() => { if (!dead && sz) { layout() } }, () => { });
  return { pages: () => pages, checkPage: p => { p.qs.forEach(q => isDone(q) || check(q)); draw(p) }, show: p => { pos = posOf(pages.indexOf(p)); mount(); draw(p) }, el, test: T, state: S, open, destroy() { dead = true; if (sheet) sheet.ro.disconnect(); ro.disconnect(); document.removeEventListener('keydown', keys); removeEventListener('pointermove', onMt); removeEventListener('pointerup', upMt); removeEventListener('pointercancel', upMt); el.remove() } };
};
FlipTest.build = build;
})();
