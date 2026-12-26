/* Read with me: a hard book in tiny pieces. picture > original beside plain words > 1 tap to check.
   opened by eng.js: fwRead.open(el,{back}). books are files in english/read/ (see HOW TO ADD A BOOK.md). names start with rd- */
(()=>{const B='english/read/',P=B+'pic/',E=()=>window.fwEng;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
let el,o={},IX=null,bk=null,S={v:'books'},tok=0,dlg=null;const got={};
const grab=u=>got[u]=got[u]||fetch(u).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).catch(e=>{delete got[u];throw e});
/* ---- saved: read:<book> = {p:{scene:'1011'}, l:[scene,piece]} ---- */
const sv=id=>E().get('read:'+id,null)||{p:{},l:null};
const isDone=(id,sc,i)=>(sv(id).p[sc]||'')[i]=='1';
const cnt=(id,sc)=>(sv(id).p[sc]||'').split('1').length-1;
const total=id=>Object.keys(sv(id).p).reduce((a,k)=>a+cnt(id,k),0);
const tell=()=>E().done('read',IX.reduce((a,b)=>a+Math.min(b.n,total(b.id)),0),IX.reduce((a,b)=>a+b.n,0));
const mark=(sc,i)=>{const d=JSON.parse(JSON.stringify(sv(bk.id))),m=(d.p[sc.id]||'').padEnd(sc.p.length,'0').split('');m[i]='1';d.p[sc.id]=m.join('');E().set('read:'+bk.id,d);tell()};
const last=(s,i)=>{const d=JSON.parse(JSON.stringify(sv(bk.id)));if(d.l&&d.l[0]==s&&d.l[1]==i)return;d.l=[s,i];E().set('read:'+bk.id,d)};
/* ---- who ---- */
const who=n=>bk.cast.find(c=>c[1]==n);
const face=(p,c='')=>`<i class="rd-f ${c}" style="background-image:url(${P+p}.webp)" aria-hidden="true"></i>`;
/* ---- the picture. a = [[name, x%, mods]]. < looks left, ~ ghost, _ lying down, - far away, ^ on a head ---- */
const SKY=['p-moon','p-sun','p-star','p-cloud'];
const stage=(bg,a,cls='')=>`<div class="rd-st ${cls}" style="background-image:url(${P}bg-${bg}.webp)">${a.map(([n,x,m])=>{const pr=n.startsWith('p-'),c=pr?null:bk&&bk.cast.find(c=>c[0]==n);
 return `<img src="${P+n}.webp" alt="" class="${pr?'pr '+n+(SKY.includes(n)?' sky':''):'ch'}${m.includes('<')?' lf':''}${m.includes('_')?' ly':''}${m.includes('-')?' far':''}${m.includes('^')?' hd':''}" style="left:${x}%">${c&&cls!='mini'?`<b style="left:${x}%">${esc(m.split('=')[1]||c[1])}</b>`:''}`}).join('')}</div>`;
const tidy=()=>{const st=el.querySelector('.rd-st:not(.mini)');if(!st)return;const L=[...st.querySelectorAll('b')].sort((a,b)=>parseFloat(a.style.left)-parseFloat(b.style.left)),W=st.clientWidth;let e=[-9,-9];
 L.forEach(b=>{b.style.transform='';const w=b.offsetWidth,c=parseFloat(b.dataset.x||(b.dataset.x=b.style.left))/100*W,x=Math.max(6,Math.min(W-w-6,c-w/2));const r=x<e[0]+5?1:0;b.classList.toggle('dn',!!r);b.style.left=Math.max(x,e[r]+5)+'px';b.style.marginLeft=0;e[r]=Math.max(x,e[r]+5)+w});
 [0,1].forEach(r=>{let m=W-6;L.filter(b=>b.classList.contains('dn')==!!r).reverse().forEach(b=>{const x=parseFloat(b.style.left),w=b.offsetWidth;if(x+w>m)b.style.left=Math.max(4,m-w)+'px';m=parseFloat(b.style.left)-5})})};
/* ---- text ---- */
const spk=(sc,i)=>{if(!bk||bk.kind!='play')return'';while(i>=0&&!sc.L[i][0])i--;return i<0?'':sc.L[i][0]};
/* one row = one or more speeches, each with its own plain words */
const parts=(sc,r)=>{const[a,b,pl,st,en,by]=r,out=[];for(let i=a-1;i<b;i++){let t=sc.L[i][1];if(i==b-1&&en)t=t.slice(0,en);if(i==a-1&&st)t=t.slice(st);const n=sc.L[i][0];if(!out.length||(n&&bk.kind=='play'))out.push({n:by||n||spk(sc,i),l:[],p:pl[out.length]||''});out[out.length-1].l.push(t.replace(/\[[^\]]*\]\s*/g,'').trim())}return out};
const RX=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/'/g,'’');
const words=(t,w,used)=>{let h=esc(t);w.forEach(([k,m],i)=>{if(used.has(i))return;const r=new RegExp('(^|[^a-zà-ÿ’])('+RX(esc(k))+')(?![a-zà-ÿ])','i');if(r.test(h.replace(/<[^>]*>/g,x=>' '.repeat(x.length)))&&!/<button/.test((h.match(r)||[''])[0])){used.add(i);h=h.replace(r,(_,p,x)=>`${p}<button class="rd-w" aria-expanded="false" data-m="${esc(m).replace(/ /g,'\u00a0')}">${x}</button>`)}});return h.replace(/data-m="([^"]*)"/g,(_,m)=>`data-m="${m.replace(/\u00a0/g,' ')}"`)};
const rowH=(sc,r,p,used)=>parts(sc,r).map(x=>{const c=who(x.n),nv=bk.kind!='play',pr=!nv&&x.l.slice(1).some(t=>/^[a-z]/.test(t));
 return `<div class="rd-r"><div class="rd-o">${x.n?`<b class="rd-n">${c?face(c[0]):''}${esc(x.n)}</b>`:''}<p${nv?' class="pz"':''}>${pr?words(x.l.join(' '),p.w,used):x.l.map(t=>`<span>${words(t,p.w,used)}</span>`).join('')}</p></div><div class="rd-p"><p>${esc(x.p).replace(/^\((.*?)\)/,'<em>($1)</em>')}</p></div></div>`}).join('');
/* ---- pages ---- */
const paint=(h,top=1)=>{el.innerHTML=h;if(top){E().goTop();const t=el.querySelector('h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}}};
const go=s=>{S=s;draw()};
const back=()=>{if(dlg){shutD();return true}if(S.v=='scene'){go({v:'book',id:S.id,s:S.s});return true}if(S.v=='book'||S.v=='own'){if(IX.length>1||S.v=='own'){go({v:'books'});return true}}return false};
async function draw(){const me=++tok;shutD();try{if(!IX)IX=await grab(B+'index.json');if(me!=tok)return;tell();
  if(S.v=='books')return books();if(S.v=='own')return own();if(!bk||bk.id!=S.id){el.innerHTML='<p class="mt-s">loading...</p>';const j=await grab(B+S.id+'.json');if(me!=tok)return;bk=j}
  S.v=='book'?book():scene()}catch(e){if(e instanceof TypeError&&!/fetch|load|network/i.test(e.message))console.error(e);if(me!=tok)return;el.innerHTML='<section class="grp k en-g"><p class="rd-err">couldn\'t load it. check ur wifi</p><button class="ka-btn">Try again</button></section>';el.querySelector('button').onclick=draw}}
const bar=(d,n)=>`<span class="rd-bar" role="img" aria-label="${d} of ${n} done"><i style="width:${n?Math.round(d/n*100):0}%"></i></span>`;
function books(){bk=null;const own=E().get('read:own',null);
 paint(`<div class="mt-h"><h1>Read with me</h1></div><div class="rd-bks">${IX.map(b=>`<button class="felt rd-bk z-${b.z}" data-b="${b.id}">${stage(b.pic[0],b.pic[1],'mini')}<span><b>${esc(b.t)}</b><small>${esc(b.by)}</small>${bar(Math.min(b.n,total(b.id)),b.n)}</span></button>`).join('')}</div><button class="ka-tool rd-own" data-own>${own&&own.t?esc(own.t):'My own book'}</button>`);
 el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>go({v:'book',id:b.dataset.b}));el.querySelector('[data-own]').onclick=()=>go({v:'own'})}
const unitN=sc=>bk.kind=='play'?'Scene '+sc.id.split('.')[1]:'Chapter '+sc.id;
const longN=sc=>bk.kind=='play'?'Act '+sc.id.replace('.',', Scene '):'Chapter '+sc.id;
/* where to keep going: the first piece not done after the last one opened */
const nextUp=()=>{const l=sv(bk.id).l,A=[];bk.s.forEach((s,i)=>s.p.forEach((p,j)=>A.push([i,j])));let k=l?A.findIndex(x=>x[0]==l[0]&&x[1]==l[1]):0;if(k<0)k=0;for(let q=0;q<A.length;q++){const x=A[(k+q)%A.length];if(!isDone(bk.id,bk.s[x[0]].id,x[1]))return x}return null};
function book(){const n=nextUp(),any=total(bk.id)>0,cur=S.s!=null?S.s:n?n[0]:0,row=(s,i)=>{const f=[...new Set(s.p.flatMap(p=>p.a.map(a=>a[0])))].filter(x=>!x.startsWith('p-')).slice(0,3),d=cnt(bk.id,s.id);
  return `<button class="rd-sc${d>=s.p.length?' ok':''}" data-s="${i}"><span class="rd-fs">${f.map(x=>face(x)).join('')}</span><span class="rd-sn"><small>${unitN(s)}</small><b>${esc(s.t)}</b></span>${d>=s.p.length?'<svg viewBox="0 0 24 24" aria-label="done"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>':`<em>${d}/${s.p.length}</em>`}</button>`};
 let list;if(bk.kind=='play'){const A={};bk.s.forEach((s,i)=>(A[s.id.split('.')[0]]=A[s.id.split('.')[0]]||[]).push([s,i]));const c=bk.s[cur].id.split('.')[0];
  list=Object.keys(A).map(a=>{const d=A[a].reduce((x,[s])=>x+cnt(bk.id,s.id),0),t=A[a].reduce((x,[s])=>x+s.p.length,0);return `<details class="grp k en-g rd-act"${a==c?' open':''}><summary><h2>Act ${a}</h2>${bar(d,t)}<svg class="rd-ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><div>${A[a].map(([s,i])=>row(s,i)).join('')}</div></details>`}).join('')}
 else list=`<section class="grp k en-g rd-act"><div>${bk.s.map(row).join('')}</div></section>`;
 paint(`<div class="mt-h"><h1>${esc(bk.t)}</h1></div>${n?`<button class="ka-btn rd-go">${any?'Keep going':'Start'}</button>`:`<p class="rd-all">U read the whole thing!</p>`}
 <section class="rd-who" aria-label="Who's who">${bk.cast.map((c,i)=>`<button data-c="${i}" aria-pressed="false"><img src="${P+c[0]}.webp" alt="" loading="lazy"><b>${esc(c[1])}</b></button>`).join('')}</section><p class="rd-ci" role="status"></p>${list}<p class="rd-cite">${esc(bk.cite)}</p>`);
 if(n)el.querySelector('.rd-go').onclick=()=>go({v:'scene',id:bk.id,s:n[0],i:n[1]});
 const ci=el.querySelector('.rd-ci');el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-pressed')=='true';el.querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',false));b.setAttribute('aria-pressed',!on);const c=bk.cast[b.dataset.c];ci.innerHTML=on?'':`<b>${esc(c[1])}</b> ${esc(c[2])}`});
 el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const s=bk.s[b.dataset.s];let i=s.p.findIndex((_,j)=>!isDone(bk.id,s.id,j));go({v:'scene',id:bk.id,s:+b.dataset.s,i:i<0?0:i})})}
/* ---- one piece ---- */
const VW=[['both','Both'],['og','Original'],['pl','Plain words']];
function scene(){const sc=bk.s[S.s];if(S.i>=sc.p.length)return fin(sc);const p=sc.p[S.i],d=isDone(bk.id,sc.id,S.i);last(S.s,S.i);let shown=d?p.r.length:1;const used=new Set(),vw=E().get('read:view','both');
 const prev=S.i?sc.p[S.i-1].r.slice(-1)[0][1]:0;
 paint(`<div class="rd-top"><p>${longN(sc)}</p><button class="ka-tool" data-all>${bk.kind=='play'?'Whole scene':'Whole chapter'}</button></div>
 <div class="rd-dots" role="group" aria-label="pieces">${sc.p.map((x,j)=>`<button data-j="${j}" class="${j==S.i?'cur':''}${isDone(bk.id,sc.id,j)?' ok':''}" aria-label="piece ${j+1} of ${sc.p.length}: ${esc(x.t)}"${j==S.i?' aria-current="step"':''}></button>`).join('')}</div>
 ${S.i&&sc.p[S.i-1].s?`<button class="rd-skip" data-from="${prev}"><b>In between</b> ${esc(sc.p[S.i-1].s)}</button>`:''}
 <div class="rd-pic">${stage(p.b,p.a)}<div class="rd-cap"><h1>${esc(p.t)}</h1><p>${esc(p.c)}</p></div></div>
 <section class="grp k en-g rd-tx" data-vw="${vw}"><div class="rd-vw" role="group" aria-label="show">${VW.map(([k,n])=>`<button data-vw="${k}" aria-pressed="${k==vw}">${n}</button>`).join('')}</div><div class="rd-rows">${p.r.map((r,k)=>`<div class="rd-rw"${k>=shown?' hidden':''}>${rowH(sc,r,p,used)}</div>`).join('')}</div><button class="ka-btn rd-more">More</button></section>
 <section class="grp k en-g rd-ck" hidden><h2>${esc(p.q[0])}</h2><div class="rd-op"></div><p class="rd-y" role="status"></p><div class="rd-nx"></div></section>`);
 tidy();const Q=s=>el.querySelector(s),rows=[...el.querySelectorAll('.rd-rw')],more=Q('.rd-more'),ck=Q('.rd-ck');
 const upd=()=>{rows.forEach((r,k)=>r.classList.toggle('old',!d&&k<shown-1));more.hidden=shown>=rows.length;if(shown>=rows.length)ck.hidden=false};upd();
 const see=x=>{const c=matchMedia('(prefers-reduced-motion:reduce)').matches;requestAnimationFrame(()=>x.scrollIntoView({block:'center',behavior:c?'auto':'smooth'}))};
 more.onclick=()=>{if(!rows[shown])return;rows[shown].hidden=false;rows[shown].classList.add('in');shown++;upd();see(rows[shown-1]);if(more.hidden){ck.querySelector('h2').tabIndex=-1}else more.focus({preventScroll:true})};
 el.querySelectorAll('.rd-vw button').forEach(b=>b.onclick=()=>{E().set('read:view',b.dataset.vw);Q('.rd-tx').dataset.vw=b.dataset.vw;el.querySelectorAll('.rd-vw button').forEach(x=>x.setAttribute('aria-pressed',x==b))});
 el.querySelectorAll('.rd-w').forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-expanded')=='true';b.setAttribute('aria-expanded',!on);if(on)b.nextSibling.remove();else{const m=document.createElement('i');m.className='rd-m';m.setAttribute('role','status');m.textContent=b.dataset.m;b.after(m)}});
 el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>go({...S,i:+b.dataset.j}));
 Q('[data-all]').onclick=()=>whole(sc,p.r[0][0]);const sk=Q('.rd-skip');if(sk)sk.onclick=()=>whole(sc,+sk.dataset.from+1);
 /* the check: a wrong tap just fades, then try again */
 const y=Q('.rd-y'),nx=Q('.rd-nx'),op=Q('.rd-op'),A=E().shuf(p.q.slice(1));op.innerHTML=A.map(t=>`<button class="opt">${esc(t)}</button>`).join('');const O=[...op.children];
 const right=()=>{O.forEach(b=>{b.disabled=true;if(b.textContent==p.q[1])b.classList.add('yes');else b.classList.add('rd-off')});y.className='rd-y ok';y.textContent=p.y;nx.innerHTML='<button class="ka-btn">Next</button>';nx.firstChild.onclick=()=>go({...S,i:S.i+1})};
 O.forEach(b=>b.onclick=()=>{if(b.textContent==p.q[1]){mark(sc,S.i);const dot=el.querySelector(`[data-j="${S.i}"]`);dot.classList.add('ok');right();nx.firstChild.focus({preventScroll:true});nx.firstChild.scrollIntoView({block:'nearest'})}else{b.disabled=true;b.classList.add('no');y.className='rd-y';y.textContent='Not that one. Try again'}});
 if(d)right()}
function fin(sc){const n=bk.s[S.s+1],f=[...new Set(sc.p.flatMap(p=>p.a.map(a=>a[0])))].filter(x=>!x.startsWith('p-')).slice(0,4),all=cnt(bk.id,sc.id)>=sc.p.length,lost=sc.p.findIndex((_,j)=>!isDone(bk.id,sc.id,j));
 paint(`<div class="rd-pic">${stage(sc.p[sc.p.length-1].b,f.map((x,i)=>[x,(i+.5)/f.length*100,i>=f.length/2?'<':'']))}<div class="rd-cap"><h1>${esc(sc.t)}</h1><p>${esc(sc.g)}</p></div></div>${sc.p[sc.p.length-1].s?`<button class="rd-skip" data-from="${sc.p[sc.p.length-1].r.slice(-1)[0][1]}"><b>Then</b> ${esc(sc.p[sc.p.length-1].s)}</button>`:''}<div class="rd-end">${all?'':'<button class="ka-tool" data-lost>Finish the piece u skipped</button>'}${sc.p.length>2?'<button class="ka-tool" data-ord>Put it in order</button>':''}${n?`<button class="ka-btn">Next: ${esc(n.t)}</button>`:'<button class="ka-btn">Done</button>'}</div><section class="grp k en-g" data-q hidden></section>`);tidy();
 el.querySelector('.rd-end .ka-btn').onclick=()=>go(n?{v:'scene',id:bk.id,s:S.s+1,i:0}:{v:'book',id:bk.id});
 const k=el.querySelector('.rd-skip');if(k)k.onclick=()=>whole(sc,Math.min(sc.L.length,+k.dataset.from+1));const l=el.querySelector('[data-lost]');if(l)l.onclick=()=>go({...S,i:lost});
 const r=el.querySelector('[data-ord]');if(r)r.onclick=()=>{const q=el.querySelector('[data-q]');r.hidden=true;q.hidden=false;E().order(q,{h:'What happened first?',L:sc.p.map(p=>({t:esc(p.t)})),fin:m=>{q.innerHTML=`<p class="en-yes">${m?'Got it!':'Perfect, no misses!'}</p>`}});q.scrollIntoView({block:'nearest'})}}
/* ---- the whole scene, nothing cut. the pieces are lit up ---- */
function whole(sc,at){shutD();const hot=new Set();sc.p.forEach(p=>p.r.forEach(r=>{for(let i=r[0];i<=r[1];i++)hot.add(i)}));const f=document.activeElement;
 dlg=document.createElement('dialog');dlg.className='rd-d';dlg.setAttribute('aria-label',longN(sc));
 dlg.innerHTML=`<div class="rd-dh"><b>${longN(sc)}</b><button aria-label="close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="rd-db rd-k-${bk.kind}" tabindex="0">${sc.L.map((l,i)=>{const c=l[0]&&who(l[0].split(' & ')[0]);return `${l[2]?l[2].map(x=>`<i class="rd-sd">${esc(x)}</i>`).join(''):''}${l[0]?`<b class="rd-n">${c?face(c[0]):''}${esc(l[0])}</b>`:''}<p id="rdl${i+1}"${hot.has(i+1)?' class="hot"':''}>${esc(l[1])}</p>`}).join('')}</div>`;
 document.body.append(dlg);dlg.addEventListener('close',()=>{const d=dlg;dlg=null;d&&d.remove();f&&f.isConnected&&f.focus({preventScroll:true})});dlg.onclick=e=>{if(e.target==dlg)dlg.close()};dlg.querySelector('button').onclick=()=>dlg.close();dlg.showModal();
 const b=dlg.querySelector('.rd-db'),t=dlg.querySelector('#rdl'+at);if(t)b.scrollTop=Math.max(0,t.offsetTop-b.offsetTop-70)}
const shutD=()=>{if(dlg){const d=dlg;dlg=null;d.remove()}};
/* ---- any other book: u keep the book, this keeps ur place ---- */
function own(){const d=E().get('read:own',null)||{t:'',n:10,c:{}},save=()=>E().set('read:own',d);
 paint(`<div class="mt-h"><h1>My own book</h1></div><section class="grp k en-g"><div class="rd-of"><label>Book<input class="rd-in" data-t maxlength="80" autocomplete="off" value="${esc(d.t)}"></label><label>Chapters<input class="rd-in" data-n type="number" inputmode="numeric" min="1" max="99" value="${d.n}"></label></div><div class="rd-ol"></div></section>`);
 const ol=el.querySelector('.rd-ol'),list=()=>{ol.innerHTML=[...Array(d.n)].map((_,i)=>{const c=d.c[i+1]||{};return `<div class="rd-ch"><button data-k="${i+1}" aria-pressed="${!!c.d}" aria-label="chapter ${i+1} read"><svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></button><b>${i+1}</b><input class="rd-in" data-w="${i+1}" maxlength="200" placeholder="what happened?" aria-label="what happened in chapter ${i+1}" value="${esc(c.w||'')}"></div>`}).join('');
  ol.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const c=d.c[b.dataset.k]=d.c[b.dataset.k]||{};c.d=c.d?0:1;b.setAttribute('aria-pressed',!!c.d);save()});
  ol.querySelectorAll('[data-w]').forEach(b=>b.oninput=()=>{(d.c[b.dataset.w]=d.c[b.dataset.w]||{}).w=b.value;save()})};list();
 el.querySelector('[data-t]').oninput=e=>{d.t=e.target.value;save()};el.querySelector('[data-n]').onchange=e=>{d.n=Math.max(1,Math.min(99,parseInt(e.target.value)||1));e.target.value=d.n;save();list()}}
let rz=0;const onR=()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(()=>el&&tidy())};
window.fwRead={open(x,opt){el=document.createElement('div');el.className='rd';x.append(el);o=opt||{};E().back=back;addEventListener('resize',onR);
  /* arg = 'hamlet', or 'hamlet/1.5' to open one scene */
  const[a,b]=String(o.arg||'').split('/');S=a?{v:'book',id:a}:{v:'books'};draw().then(()=>{if(b&&bk){const i=bk.s.findIndex(s=>s.id==b);if(i>=0)go({v:'scene',id:bk.id,s:i,i:0})}})},
 close(){tok++;shutD();removeEventListener('resize',onR);if(E().back===back)E().back=null;el=null;bk=null}}
})();
