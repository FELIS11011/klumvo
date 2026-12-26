/* every equation of a course: a card on the course's first page, and a button + panel over every question.
   data: equations/index.json (which courses have a file) + equations/<course>.json, loaded only when needed.
   the button and panel are put on the outer page (this one is as tall as its content, so nothing in here can float).
   the question itself is never drawn again, so answers, drawings and the place on the page stay */
(()=>{
const app=document.getElementById('app'),FILES={};let have=[],card={},ctx=null;
let P=document;try{if(parent!==window&&parent.document.querySelector('.studyf'))P=parent.document}catch(e){}
const W=P.defaultView,here=new URL('.',document.currentScript.src).href;
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const load=s=>FILES[s]=FILES[s]||fetch(here+'equations/'+s+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{delete FILES[s];throw e});
const ROOT='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 18.500l3.500-2L11 26 16 6h13"/><path d="M19 14l7.500 10M26.500 14 19 24"/></svg>',X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

/* a real math font. macs, iphones and ipads already have it, so only the others download it, once */
for(const w of new Set([window,W]))try{const f=new w.FontFace('eqmath',`local("STIX Two Math"),local("STIXTwoMath-Regular"),url("${here}equations/stix-two-math.woff2") format("woff2")`);w.document.fonts.add(f);f.loaded.then(()=>setTimeout(()=>re(),0)).catch(()=>{})}catch(e){}
/* ---- the list, the same in both places ---- */
const row=e=>{const d=(e.v&&e.v.length?`<div class="eqv">${e.v.map(([s,n,u])=>`<span>${s}</span><span>${esc(n)}${u?` <small>(${esc(u)})</small>`:''}</span>`).join('')}</div>`:'')+(e.also||[]).map(h=>`<div class="eqm">${h}</div>`).join('')+(e.use?`<p class="equse">${esc(e.use)}</p>`:'');
 return `<div class="eqr"${d?' data-eqr':''}>${d?`<button type="button" class="eqn" aria-expanded="false">${esc(e.n)}</button>`:`<div class="eqn0 eqn">${esc(e.n)}</div>`}<div class="eqm">${e.h}</div>${d?`<div class="eqd" hidden>${d}</div>`:''}</div>`};
const consts=(D,no)=>{const L=(D.constants||[]).filter(c=>!c.units||!c.units.length||c.units.includes(no));return L.length?`<h3 class="eqg">Numbers</h3><div class="eqs">${L.map(c=>`<div class="eqr eqk"><small>${esc(c.n)}</small><span>${c.s}</span><b>${c.val} ${esc(c.u||'')}</b></div>`).join('')}</div>`:''};
const all=u=>u.groups.flatMap(g=>g.eq);
const list=(D,u,short)=>short?`<div class="eqs">${all(u).filter(e=>e.star).map(row).join('')}</div>`:u.groups.map(g=>`${u.groups.length>1||g.name?`<h3 class="eqg">${esc(g.name)}</h3>`:''}<div class="eqs">${g.eq.map(row).join('')}</div>`).join('')+consts(D,u.no);
const units=(D,no,at)=>D.units.map(u=>`<button type="button" class="equ" data-equ="${u.no}" ${at}="${u.no==no}"><i>${u.no}</i>${esc(u.name)}</button>`).join('');
/* an equation that is too wide gets smaller first, and slides only if that isn't enough */
const fit=r=>r.querySelectorAll('.eqm').forEach(m=>{if(!m.clientWidth)return;m.style.fontSize='';m.classList.remove('more');const f=m.firstElementChild;if(!f)return;const c=getComputedStyle(m),room=m.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight),over=()=>m.scrollWidth-m.clientWidth;
 if(over()<=0)return;const base=parseFloat(c.fontSize),need=room+parseFloat(c.paddingRight)+over(),s=Math.max(16/base,room/need*.98);m.style.fontSize=base*s+'px';if(over()>1)m.classList.add('more')});
const tap=e=>{const r=e.target.closest('[data-eqr]');if(!r||e.target.closest('.eqd'))return;const d=r.querySelector('.eqd'),on=d.hidden;d.hidden=!on;r.classList.toggle('on',on);r.querySelector('.eqn').setAttribute('aria-expanded',on);if(on)fit(r)};

/* ---- the card on the course page ---- */
const fill=async(b,s)=>{const c=card[s]=card[s]||{};let D;try{D=await load(s)}catch(e){b.closest('.eqc').remove();return}if(!b.isConnected)return;
 const u=D.units.find(u=>u.no==c.no),A=u?all(u):[],short=u&&!c.all&&A.length>9&&A.filter(e=>e.star).length>2;
 b.classList.toggle('op',!!c.op);b.innerHTML=`<h2>${ROOT}Equations<button type="button" class="eqtg" aria-label="show equations" aria-expanded="${!!c.op}"></button></h2><div class="eqt">${units(D,c.no,'aria-expanded')}</div>${u?`<div class="eqo">${list(D,u,short)}${short?`<button type="button" class="eqall">all ${A.length}</button>`:''}</div>`:''}`;fit(b)};
const putCard=()=>{if(!ctx||!ctx.page||!have.includes(ctx.s)||app.querySelector('.eqc'))return;const h=app.querySelector('.ka-main>.ka-head');if(!h)return;const s=ctx.s,e=document.createElement('section');e.className='ka-unit felt eqc';e.innerHTML=`<div class="eqc-in"><h2>${ROOT}Equations</h2></div>`;h.after(e);const b=e.firstChild;
 e.addEventListener('click',v=>{const t=v.target.closest('.equ'),c=card[s];if(t){const n=+t.dataset.equ;/* phones: the same sheet as over a question, it has more room */if(innerWidth<=700&&P!==document){pg=t;ctx.no=n;set(true);return}card[s]={no:c.no==n?0:n,op:1};fill(b,s).then(()=>{const q=b.querySelector(`[data-equ="${n}"]`);if(q)q.focus({preventScroll:true})})}else if(v.target.closest('.eqtg')){c.op=!c.op;b.classList.toggle('op',c.op);v.target.setAttribute('aria-expanded',c.op);fit(b)}else if(v.target.closest('.eqall')){c.all=1;fill(b,s)}else tap(v)});fill(b,s)};

/* ---- the button + panel ---- */
P.querySelectorAll('#eqx').forEach(e=>e.remove());
const H=P.createElement('div');H.id='eqx';const R=H.attachShadow({mode:'open'});
R.innerHTML=`<link rel="stylesheet" href="${here}eq.css"><div class="eqx" style="display:none"><button type="button" class="eqb" aria-label="equations" aria-expanded="false" hidden>${ROOT}<span>Equations</span></button><div class="eqbg" hidden></div><div class="eqp" role="dialog" aria-label="equations" hidden><div class="eqh"><b>Equations</b><button type="button" class="eqxx" aria-label="close">${X}</button></div><div class="eqt"></div><div class="eqbody" tabindex="-1"></div></div></div>`;
const $=q=>R.querySelector(q),box=$('.eqx'),B=$('.eqb'),G=$('.eqbg'),N=$('.eqp'),T=N.querySelector('.eqt'),Y=$('.eqbody');
$('link').onload=()=>{box.style.display=''};P.body.append(H);
let open=false,pg=null,now='',seen='',pos={};
const SIDE=372+24,dock=()=>W.innerWidth>=1100;
const top0=()=>{const d=P.querySelector('.dev');return d?Math.max(0,d.getBoundingClientRect().bottom):0};
/* laptop: the page moves over so the panel sits beside the question */
const shift=on=>{P.body.style.paddingRight=on?SIDE+'px':''};
const paint=async no=>{const s=ctx.s;let D;try{D=await load(s)}catch(e){T.innerHTML='';Y.innerHTML="<p>couldn't load. check ur wifi</p>";now='';return}if(!ctx||ctx.s!=s)return;
 const u=D.units.find(u=>u.no==no)||D.units[0],k=s+'|'+u.no;if(now==k)return;if(now)pos[now]=Y.scrollTop;now=k;T.innerHTML=units(D,u.no,'aria-pressed');Y.innerHTML=`<div class="eqin">${list(D,u)}</div>`;fit(Y);Y.scrollTop=pos[k]||0;
 const c=T.querySelector('[aria-pressed=true]');T.scrollLeft=c.offsetLeft-T.offsetLeft-16};
const place=()=>{if(!H.isConnected)return;const show=!!(ctx&&(!ctx.page||pg)&&have.includes(ctx.s))&&P.documentElement.dataset.view!='visitor'&&!document.documentElement.classList.contains('guest');
 if(!show){B.hidden=N.hidden=G.hidden=true;pg=null;if(open){open=false;shift(false)}return}
 const side=dock(),V=W.visualViewport,kb=V&&V.scale<1.05?Math.max(0,W.innerHeight-V.height-V.offsetTop):0;
 N.className='eqp '+(side?'side':'sheet');N.style.top=side?top0()+12+'px':'';N.hidden=!open;G.hidden=!open||side;B.hidden=open||!!ctx.page;B.setAttribute('aria-expanded',open);shift(open&&side);
 let gut=0;const m=document.querySelector('main');if(P!==document){const f=W.document.querySelector('.studyf');if(f&&m){const r=f.getBoundingClientRect(),k=r.width/innerWidth||1;gut=W.document.documentElement.clientWidth-(r.left+m.getBoundingClientRect().right*k)}}
 const wide=gut>=168;B.classList.toggle('sm',!wide);if(wide){B.style.top=top0()+22+'px';B.style.bottom='';B.style.right=Math.max(12,(gut-B.offsetWidth)/2)+'px'}else{B.style.top='';B.style.right='12px';B.style.bottom=`calc(${kb+12}px + env(safe-area-inset-bottom))`}};
const set=on=>{open=on;if(on){try{if(!dock()&&document.activeElement)document.activeElement.blur()}catch(e){}}place();if(on){paint(ctx.no);if(!dock())$('.eqxx').focus({preventScroll:true})}else if(pg){const t=pg;pg=null;place();t.focus({preventScroll:true})}else if(!B.hidden)B.focus({preventScroll:true})};
B.onclick=()=>set(true);$('.eqxx').onclick=G.onclick=()=>set(false);
T.onclick=e=>{const b=e.target.closest('.equ');if(b)paint(+b.dataset.equ)};Y.onclick=tap;
const key=e=>{if(e.key=='Escape'&&open){e.stopPropagation();set(false)}};addEventListener('keydown',key,true);if(P!==document)W.addEventListener('keydown',key,true);

/* ---- which course + unit is on the screen ---- */
const look=()=>{try{ctx=fwHub.eq()}catch(e){ctx=null}if(!ctx||!ctx.page)pg=null;else if(pg&&!pg.isConnected){pg=null;open=false}putCard();const k=ctx&&!ctx.page?ctx.s+'|'+ctx.no:'';if(k!=seen){seen=k;if(open&&k&&have.includes(ctx.s))paint(ctx.no)}place()};
new MutationObserver(look).observe(app,{childList:true});
const re=()=>{place();fit(Y);const c=app.querySelector('.eqc-in');if(c)fit(c)};addEventListener('resize',re);if(P!==document)W.addEventListener('resize',re);
if(W.visualViewport)W.visualViewport.addEventListener('resize',place);const tick=setInterval(place,400);
addEventListener('pagehide',e=>{if(e.persisted)return;clearInterval(tick);shift(false);H.remove();if(P!==document){W.removeEventListener('keydown',key,true);W.removeEventListener('resize',re);if(W.visualViewport)W.visualViewport.removeEventListener('resize',place)}});
fetch(here+'equations/index.json').then(r=>r.ok?r.json():[]).then(l=>{have=(Array.isArray(l)?l:l.courses||Object.keys(l)).map(c=>c.key||c.course||c);look()}).catch(()=>{});
if(document.fonts)document.fonts.ready.then(re);
})();
