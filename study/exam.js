/* practice exams: a whole final, all units, timed, nothing is marked until it's handed in. needs fin.js first.
   exam-<course>.js says which questions: PRO.exams('kin',{mins,list:[{A,B,C}]}), pointers to questions the hub already has (see make-exams.js).
   one exam is E.st = {screen:'exam',s:'kin',n:0,pg,z}. z = {o: order of the choices, p: picks, t: typed words, m: marks changed by hand, u: seconds used, nt: timer off, done}
   half-done exams live in the hub's own save ('exam|kin|0'), results in prog['fin|kin|x0'] = {at, best, last, of, c, u:{unit:[got,out of]}} */
(()=>{
const P=PRO,E=P.fe,X={},LET='ABCDEFGH',PART={A:'Multiple choice',B:'Short answer',C:'Long answer'},PER={A:5,B:2,C:1};
P.exams=(sj,o)=>{X[sj]=o};P.ex=X;
const st=()=>E.st,on=()=>E.st.screen=='exam',id=(sj,n)=>`exam|${sj}|${n}`,rec=(sj,n)=>E.prog[`fin|${sj}|x${n}`]||{};
P.exId=()=>st().Q&&st().go?id(st().s,st().n):null;
const pre=()=>id(st().s,st().n)+'|',seen=()=>{const z=st().z;return Object.keys(z.p).length+Object.keys(z.t).filter(k=>z.t[k].trim()).length};
P.exSnap=()=>{const s=st(),la=P.keepOut([pre()]),n=s.Q.filter(q=>has(q)).length;return{p:[n,s.Q.length],any:1,z:{z:s.z,pg:s.pg,hs:s.Q.map(q=>q.h)},pre:[pre()]}};

/* ---------- load ---------- */
const mix=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sub=(q,k)=>({...q,k,m:q.m||1,ty:q.type=='mc'||q.type=='tf'?'mc':q.type=='blank'?'word':'la',...(q.type=='tf'?{a:'True',wrong:['False'],...(q.a?{}:{a:'False',wrong:['True']}),ord:['True','False']}:{})});
const load=async(sj,n)=>{const T=X[sj].list[n],sets=[...new Set([...T.A,...T.B,...T.C].map(r=>r.split(/[|#]/)[0]))],D={},no={};E.unitsOf(sj).forEach(u=>u.M.forEach(m=>no[m[0]]=u.no));
 await Promise.all(sets.map(async d=>D[d]=await E.getMC(d)));const out=[];
 for(const part of 'ABC')for(const r of T[part]){const d=r.split(/[|#]/)[0];let q;
  if(r.includes('#')){const x=D[d].xp&&D[d].xp.questions.find(x=>x.id==r.slice(d.length+1));q=x&&E.xConv(x,d);if(q&&q.type=='parts')q.m=undefined;else if(q)q.m=x.m||(part=='A'?1:2)}
  else{const[,t,p]=r.split('|');q=E.tItem({...D[d],meta:{id:d}},+t,p);if(q){q.d=d;q.m=q.m||1}}
  if(!q)continue;const k='q'+out.length,a={...q,k,r0:r,part,u:no[d],h:E.wh((q.q||'')+(q.p||[]).map(p=>p.q).join())};
  a.P=q.type=='parts'?q.p.map((p,i)=>sub({...p,d},k+'.'+i)):[sub(a,k)];if(a.P.length>1||q.type=='parts')a.m=a.P.reduce((s,p)=>s+p.m,0);out.push(a)}
 return out};
const all=()=>st().Q.flatMap(q=>q.P),of=L=>L.reduce((a,q)=>a+q.m,0);
/* the pages: 5 choices, 2 short ones or 1 long one at a time */
const pages=Q=>{const out=[];for(const part of 'ABC'){const L=Q.filter(q=>q.part==part);for(let i=0;i<L.length;i+=PER[part])out.push({part,L:L.slice(i,i+PER[part]),first:!i,m:of(L)})}return out};
const lq=p=>({q:p.q,a:p.a,r:p.r,m:p.m,f:p.f,self:!p.f&&!p.r,d:p.d,draw:p.draw}),lk=p=>pre()+p.k;
const fresh=Q=>({o:{},p:{},t:{},m:{},u:0});
P.exGo=async(sj,n,how)=>{E.lastS=sj;E.lastU={s:sj,no:0,t:'Finals',fin:1};E.st={screen:'exam',s:sj,n};E.render();E.toTop();let Q;
 try{Q=await load(sj,n)}catch(e){console.error(e);if(on()&&st().s==sj&&st().n==n){st().err=1;E.render()}return}
 if(!on()||st().s!=sj||st().n!=n)return;const s=st();s.Q=Q;s.G=pages(Q);const w=how!='new'&&E.wGet(id(sj,n));P.laReset(pre());
 if(w&&w.z.hs.join()==Q.map(q=>q.h).join()){if(w.pr)P.keepIn(JSON.parse(JSON.stringify(w.pr)));s.z=JSON.parse(JSON.stringify(w.z.z));s.pg=w.z.pg;s.old=1}else{s.z=fresh();s.pg=0}
 all().forEach(p=>{if(p.ty=='mc'&&!s.z.o[p.k]){const L=[p.a,...p.wrong];s.z.o[p.k]=p.ord?p.ord.map(v=>L.indexOf(v)):mix(L.length)}});
 if(s.z.done){s.go=1;s.pg=-1;all().forEach(p=>{if(p.ty=='la')P.la(lk(p),lq(p))})}
 E.render();E.toTop()};

/* ---------- marks ---------- */
const has=q=>q.P.some(p=>{const z=st().z;if(p.ty=='mc')return z.p[p.k]!=null;if(p.ty=='word')return!!(z.t[p.k]||'').trim();const s=P.laState(lk(p));return!!s&&(s.text.trim()||s.ink.length||(s.fv||[]).some(v=>v&&v.trim()))});
const half=v=>Math.round(v*2)/2;
const got=p=>{const z=st().z;if(z.m[p.k]!=null)return z.m[p.k];if(p.ty=='mc')return z.p[p.k]===0?p.m:0;if(p.ty=='word')return(z.t[p.k]||'').trim()&&P.blank(z.t[p.k],p.a)==2?p.m:0;
 const s=P.laState(lk(p));if(!s)return 0;if(s.fg||s.fin=='ok')return p.m;if(s.res){const c=P.laScore(lk(p));return c?c[0]:0}
 return p.f&&s.fr&&p.f.length>1?half(p.m*s.fr.filter(r=>r&&r.ok).length/p.f.length):0};
const sum=L=>half(L.reduce((a,q)=>a+q.P.reduce((b,p)=>b+got(p),0),0));
const keep=(first)=>{const s=st(),U={};s.Q.forEach(q=>{const u=U[q.u]=U[q.u]||[0,0];u[0]=half(u[0]+sum([q]));u[1]+=q.m});const g=sum(s.Q),o=of(s.Q),r=rec(s.s,s.n),was=r.run===s.z.run?r.prev:r.best;
 E.setP(`fin|${s.s}|x${s.n}`,{at:Date.now(),last:g,of:o,prev:was||0,best:Math.max(was||0,g),c:(r.c||0)+(first?1:0),u:U,run:s.z.run})};
const hand=()=>{const s=st();s.z.run=Date.now();s.z.done=1;s.ask=0;all().forEach(p=>{if(p.ty=='la'){P.la(lk(p),lq(p));P.laHand(lk(p))}});keep(1);s.pg=-1;E.render();E.toTop()};

/* ---------- screens ---------- */
const clock=t=>{t=Math.max(0,Math.round(t));const h=Math.floor(t/3600),m=Math.floor(t/60)%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(t%60).padStart(2,'0')};
const left=()=>X[st().s].mins*60-st().z.u,time=()=>{const l=left();return l>0?clock(l)+' left':"Time's up. Finish if u want"};
const btn=(a,t,c='')=>`<button class="ka-btn${c}" data-ex="${a}">${t}</button>`,G=' ghost';
const box=(c,t,b)=>`<section class="grp ${c}"><h2>${t}</h2><div class="form mt-b">${b}</div></section>`;
const mks=m=>`<small class="ex-m">${m} mark${m==1?'':'s'}</small>`;
const fix=h=>P.fw.mfix(String(h||''));
const one=(p,n,solo)=>{const z=st().z,D=z.done,g=got(p);
 const mark=D?`<p class="ex-g ${g>=p.m?'y':g?'h':'n'}" data-exg="${p.k}">${pts(p)}</p>`:'';let b='';
 if(p.ty=='mc'){const L=[p.a,...p.wrong];b=`<div class="ex-o" role="group">${z.o[p.k].map((v,i)=>`<button class="opt${D?v===0?' yes':z.p[p.k]===v?' no':'':z.p[p.k]===v?' sel':''}" data-exp="${p.k}|${v}" aria-pressed="${z.p[p.k]===v}"${D?' disabled':''}>${LET[i]}. ${fix(L[v])}</button>`).join('')}</div>${D&&p.why?`<div class="mt-a">${fix(p.why)}</div>`:''}`}
 else if(p.ty=='word')b=`<div class="ex-w"><input type="text" class="bl-i${D?g?' yes':' no':''}" data-ext="${p.k}" value="${String(z.t[p.k]||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}" aria-label="ur answer" placeholder="ur answer" autocomplete="off" autocapitalize="off" spellcheck="false"${D?' disabled':''}>${D&&!g?` <span>it's <b>${p.a.split('|')[0].replace(/^#|\*$/g,'')}</b></span>`:''}</div>`;
 else b=P.la(lk(p),lq(p));
 return `<div class="mt-q ex-q">${solo?'':`<b>(${LET[n].toLowerCase()}) ${fix(p.q)}</b> ${mks(p.m)}`}${b}${mark}</div>`};
const pts=p=>{const g=got(p),s=p.ty=='la'&&P.laState(lk(p)),own=s&&!s.res;return `<b>${g}</b> of ${p.m}${own&&!s.fg&&s.fin!='ok'?`<span class="ex-s"><button data-exm="${p.k}|-" aria-label="one less mark">−</button><button data-exm="${p.k}|+" aria-label="one more mark">+</button></span><small>right steps? add marks</small>`:''}`};
const ques=q=>{const n=st().Q.indexOf(q)+1,solo=q.type!='parts';return `<div class="ex-b" id="ex${n}"><h3><i>${n}</i><span>${fix(q.q)} ${mks(q.m)}</span></h3>${q.fig?`<div class="ex-f">${fix(q.fig)}</div>`:''}${q.note?`<p class="ex-n">${fix(q.note)}</p>`:''}${q.P.map((p,i)=>one(p,i,solo)).join('')}</div>`};
/* every question as a small number. tap = go there */
const map=()=>{const s=st(),D=s.z.done;return `<details class="ex-map"${s.mp?' open':''}><summary>All questions</summary><div>${s.G.map((g,i)=>g.L.map(q=>{const w=D?sum([q]):0;return `<button data-ex="p${i}|${s.Q.indexOf(q)+1}" class="${D?w>=q.m?'y':w?'h':'n':has(q)?'d':''}${i==s.pg?' c':''}" aria-label="question ${s.Q.indexOf(q)+1}${D?w>=q.m?', right':w?', part marks':', missed':has(q)?', answered':''}">${s.Q.indexOf(q)+1}</button>`}).join('')).join('')}</div></details>`};
const wrap=(h,b)=>`<div class="mt sp4 ex${st().z&&st().z.done?' ex-done':' ex-on'}">${h}${b}</div>`,title=(t,s)=>`<div class="mt-h"><div><h1>${t}</h1>${s?`<p>${s}</p>`:''}</div></div>`;
P.exScr=()=>{const s=st(),N='Practice exam '+(s.n+1),sj=E.gname(s.s);requestAnimationFrame(E.fitSv);
 if(!s.Q)return wrap(title(N,sj),`<section class="grp k"><h2 id="mtload">${s.err?"couldn't load this. check ur wifi and try again":'loading...'}</h2></section>`);
 const z=s.z,cnt=s.Q.filter(has).length;
 if(s.pv)return wrap(title(N,sj),`<div class="mt-row ex-c">${btn('pv0','Back')}</div><div class="tpv" id="expv"><p class="mt-s">opening...</p></div>`);
 if(!s.go){/* the front page */const r=rec(s.s,s.n);
  return wrap(title(N,sj),box('k','Before u start',`<ul class="ex-l"><li><b>${X[s.s].mins/60==1.5?'1.5':X[s.s].mins/60} hours</b>, ${of(s.Q)} marks</li>${[...'ABC'].map(c=>{const L=s.Q.filter(q=>q.part==c);return `<li>Part ${c}: ${L.length} ${PART[c].toLowerCase()}, ${of(L)} marks</li>`}).join('')}<li>No answers until u hand it in</li><li>It saves, so u can stop anytime</li></ul>${r.c?`<p class="ex-n">Best so far: ${r.best} of ${r.of}</p>`:''}<button class="ka-tool chip${z.nt?'':' sel'}" data-ex="nt" aria-pressed="${!z.nt}">Timer ${z.nt?'off':'on'}</button><div class="mt-row ex-c">${btn('go',s.old?`Keep going (${cnt} of ${s.Q.length})`:'Start')}${s.old?btn('new','Start over',G):''}${btn('pv','Print it',G)}</div>`)+'<p class="mt-hint">A typical final for this course. Ur school\'s can look different.</p>')}
 if(z.done&&s.pg<0)return wrap(title(N,sj),result());
 const g=s.G[s.pg],last=s.pg==s.G.length-1;
 const bar=`<div class="ex-t"><b>Page ${s.pg+1} of ${s.G.length}</b>${z.done?`<b>${sum(s.Q)} of ${of(s.Q)}</b>`:z.nt?'':`<b data-exc="1">${time()}</b>`}</div>`;
 const nav=`<div class="mt-row ex-c">${s.pg?btn('p'+(s.pg-1),'Back',G):''}${last?z.done?btn('res','See ur mark'):btn('hand','Hand it in'):btn('p'+(s.pg+1),'Next')}${z.done&&!last?btn('res','See ur mark',G):''}</div>`;
 const ask=s.ask?`<div class="ex-a" role="alert"><p>${cnt<s.Q.length?`<b>${s.Q.length-cnt}</b> not answered yet. Hand it in anyway?`:'Hand it in?'}</p><div class="mt-row">${btn('yes','Hand it in')}${btn('no','Not yet',G)}</div></div>`:'';
 return wrap(title(N,sj),bar+box({A:'b',B:'m',C:'k'}[g.part],`Part ${g.part}: ${PART[g.part]}`,(g.first?`<p>${g.m} marks</p>`:'')+g.L.map(ques).join(''))+(ask||nav)+map()+(last||z.done||ask?'':`<div class="mt-row ex-c">${btn('hand','Hand it in early',G)}</div>`))};
const result=()=>{const s=st(),g=sum(s.Q),o=of(s.Q),pc=Math.round(g/o*100),U=E.unitsOf(s.s).map(u=>{const L=s.Q.filter(q=>q.u==u.no);return L.length?{u,g:sum(L),o:of(L)}:0}).filter(Boolean),W=[...U].sort((a,b)=>a.g/a.o-b.g/b.o)[0];
 const bars=(L)=>L.map(([a,t,x,y])=>{const p=x/y;return `<div class="ex-r"><span>${a?`<small>${a}</small>`:''}<b>${t}</b></span><i class="fn-p ${p>=.8?'g':p>=.5?'m':'w'}">${x} of ${y}</i><u><s style="width:${p*100}%"></s></u></div>`}).join('');
 const miss=s.G.findIndex(p=>p.L.some(q=>sum([q])<q.m)),hasF=P.fin[s.s]&&P.fin[s.s][W.u.no];
 return `<section class="grp k"><div class="form mt-b ex-h"><p><b>${pc}%</b></p><p>${g} of ${o} marks</p>${z0(s)}<div class="mt-row ex-c">${miss>=0?btn('p'+miss,'See what u missed'):btn('p0','See ur answers')}${W.g<W.o&&hasF?`<button class="ka-btn ghost" data-fnl="fin|${s.s}|c|${W.u.no}">Check Unit ${W.u.no} next</button>`:''}</div></div></section>`
  +box('b','By unit',bars(U.map(x=>['Unit '+x.u.no,x.u.t,x.g,x.o])))+box('m','By part',bars([...'ABC'].map(c=>{const L=s.Q.filter(q=>q.part==c);return['Part '+c,PART[c],sum(L),of(L)]})))+map()+`<div class="mt-row ex-c">${btn('new','Do it again',G)}${btn('fin','Back to finals',G)}</div>`};
const z0=s=>s.z.nt?'':`<p class="ex-n">${clock(s.z.u)} used</p>`;
/* on the finals page */
P.exList=sj=>{if(!X[sj])return '';const m=X[sj].mins;return `<p class="fn-d">${m==90?'1.5':m/60} hours each. All units, like a real final.</p>`+X[sj].list.map((_,n)=>{const r=rec(sj,n),w=E.wGet(id(sj,n)),go=w&&!w.z.z.done;return `<div class="fn-u${r.c?'':' n'}"><span class="fn-t"><b>Practice exam ${n+1}</b></span>${r.c?`<i class="fn-p ${r.best/r.of>=.8?'g':r.best/r.of>=.5?'m':'w'}">best ${Math.round(r.best/r.of*100)}%</i>`:''}<button class="ka-btn ghost" data-exo="${sj}|${n}" aria-label="${go?'keep going with':r.c?'look at':'start'} practice exam ${n+1}">${go?`${w.p[0]} of ${w.p[1]}`:w?'See it':r.c?'Again':'Start'}</button></div>`}).join('')};

/* ---------- print ---------- */
const doc=()=>{const s=st(),N=s.n+1,T={match:[],mc:[],blank:[],extra:[],short:[],apply:[]},R={s:[],a:[]},F={s:[],a:[]},pic=q=>(q.fig||'').replace(/<svg(?![^>]*xmlns)/g,'<svg xmlns="http://www.w3.org/2000/svg"')+(q.note?`<br>${q.note}`:'');
 for(const q of s.Q)if(q.part=='A')T.mc.push({q:tab(q.q+pic(q)),a:q.a,wrong:q.wrong,why:q.why||''});else{const w=q.part=='B'?'s':'a',H=`Part ${q.part}: ${PART[q.part]}`,ab=q.type=='parts';
  const tx=ab?q.q+pic(q)+q.P.map((p,i)=>`<br>(${LET[i].toLowerCase()}) ${p.q}${p.ty=='mc'?' ('+s.z.o[p.k].map(v=>[p.a,...p.wrong][v]).join(' / ')+')':''}`).join(''):q.q+pic(q),an=ab?q.P.map((p,i)=>`(${LET[i].toLowerCase()}) ${p.ty=='word'?p.a.split('|')[0]:lines(p.a)}`).join('<br>'):q.a;
  T[w=='s'?'short':'apply'].push([tab(tx),q.m,tab(lines(an)),0,H]);R[w].push(ab?undefined:q.r);F[w].push(ab?null:q.f||null)}
 const o={id:`exam-${s.s}-${s.n}`,title:'Practice exam '+N,sub:(X[s.s].mins==90?'1.5':X[s.s].mins/60)+' hours',course:E.gname(s.s),file:`${E.gname(s.s)} practice exam ${N}`,test:T,rub:R,bl:[],fin:F,nice:P.faNice,mark:P.mark,blank:P.blank,labKey:P.lab};const B=FlipTest.build(o);B.mins=X[s.s].mins;return[B,o]};
P.exDoc=doc;
/* the pdf maker draws pictures and text, not tables, so a table goes in as a picture */
const lines=h=>String(h).replace(/<\/(p|li|div)>/g,'$&<br>').replace(/(<br>\s*)+((<\/\w+>\s*)*)$/,'$2'),tab=h=>String(h).replace(/<table[\s\S]*?<\/table>/g,t=>{const d=document.createElement('div');d.innerHTML=t;const R=[...d.querySelectorAll('tr')].map(r=>[...r.cells].map(c=>[c.textContent.trim(),c.tagName=='TH'])),n=Math.max(...R.map(r=>r.length)),W=[...Array(n).keys()].map(i=>Math.max(60,...R.map(r=>r[i]?r[i][0].length*9.2+26:0))),w=W.reduce((a,b)=>a+b,0),x=i=>W.slice(0,i).reduce((a,b)=>a+b,1),e=v=>v.replace(/&/g,'&amp;').replace(/</g,'&lt;');
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.max(w+2,300)} ${R.length*34+2}" font-family="Arial" font-size="16">${R.map((r,j)=>r.map((c,i)=>`<rect x="${x(i)}" y="${j*34+1}" width="${W[i]}" height="34" fill="${c[1]?'#e9e2f5':'#fff'}" stroke="#8a86ad"/><text x="${x(i)+12}" y="${j*34+23}" fill="#22243a"${c[1]?' font-weight="700"':''}>${e(c[0])}</text>`).join('')).join('')}</svg>`});
const paper=async()=>{const e=document.getElementById('expv');try{await E.fxNeed();const[T,o]=doc(),w=Math.min(860,e.clientWidth),r=await FlipPDF.view(T,o,w*Math.min(2,devicePixelRatio||1));if(!e.isConnected)return;e.innerHTML=`<div class="mt-row ex-c">${btn('dl','Download PDF')}</div>`;
  r.pages.forEach((c,i)=>{c.style.width=w+'px';c.setAttribute('role','img');c.setAttribute('aria-label','File page '+(i+1));if(i>=r.answers)c.hidden=true;if(i==r.answers){const b=document.createElement('div');b.className='mt-row ex-c';b.innerHTML=btn('an','Show the answers',G);e.append(b)}e.append(c)})}catch(x){console.error(x);if(e.isConnected)e.innerHTML='<p class="mt-s">couldn\'t open it. check ur wifi and go back</p>'}};

/* ---------- taps ---------- */
const go=n=>{st().pg=n;st().ask=0;E.render();E.toTop()};
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-ex],[data-exp],[data-exm],[data-exo]');if(!b)return;const D=b.dataset,s=st();
 if(D.exo){const[sj,n]=D.exo.split('|');P.exGo(sj,+n);return}if(!on()||!s.Q)return;const z=s.z,a=D.ex;
 if(D.exp){if(z.done)return;const[k,v]=D.exp.split('|');if(z.p[k]===+v)delete z.p[k];else z.p[k]=+v;b.closest('.ex-o').querySelectorAll('.opt').forEach(o=>{const y=o.dataset.exp==k+'|'+z.p[k];o.classList.toggle('sel',y);o.setAttribute('aria-pressed',y)});P.exMap();return}
 if(D.exm){const[k,v]=D.exm.split('|'),p=all().find(p=>p.k==k);z.m[k]=Math.max(0,Math.min(p.m,got(p)+(v=='+'?1:-1)*(p.m%1?.5:1)));keep();const g=document.querySelector(`[data-exg="${k}"]`),w=z.m[k];g.className='ex-g '+(w>=p.m?'y':w?'h':'n');g.innerHTML=pts(p);const f=g.querySelector(`[data-exm="${k}|${v}"]`);if(f)f.focus({preventScroll:true});P.exMap();return}
 if(a=='go'){s.go=1;E.render();E.toTop()}else if(a=='nt'){z.nt=z.nt?0:1;E.render()}
 else if(a=='new'){P.exGo(s.s,s.n,'new')}
 else if(a=='hand'){s.ask=1;E.render();const q=document.querySelector('.ex-a');if(q)q.scrollIntoView({block:'center'})}else if(a=='no'){s.ask=0;E.render()}else if(a=='yes')hand()
 else if(a=='res')go(-1);else if(a=='fin')P.finPage(s.s);
 else if(a=='pv'){s.pv=1;E.render();E.toTop();paper()}else if(a=='pv0'){s.pv=0;E.render();E.toTop()}
 else if(a=='an'){document.querySelectorAll('#expv canvas').forEach(c=>c.hidden=false);b.parentNode.remove()}
 else if(a=='dl'){b.disabled=true;b.textContent='Making it...';let t='Saved';try{const[T,o]=doc();if(await FlipPDF(T,E.clHost()?{...o,saveFile:E.fxFile}:o)===false)t='Download PDF'}catch(x){console.error(x);t="Didn't work"}b.disabled=false;b.textContent=t}
 else if(/^p\d/.test(a)){const[g,q]=a.slice(1).split('|');go(+g);if(q){const x=document.getElementById('ex'+q);if(x&&st().G[+g].L.length>1)x.scrollIntoView({block:'start'})}}});
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.ext;if(k&&on()&&st().z)st().z.t[k]=e.target.value;if(on()&&st().z&&!st().z.done){clearTimeout(P.exT);P.exT=setTimeout(()=>on()&&P.exMap(),200)}});
document.addEventListener('toggle',e=>{if(on()&&e.target.classList&&e.target.classList.contains('ex-map'))st().mp=e.target.open},true);
/* the numbers at the bottom, without drawing the page again */
P.exMap=()=>{const m=document.querySelector('.ex-map');if(m){const t=document.createElement('div');t.innerHTML=map();m.querySelector('div').innerHTML=t.querySelector('div').innerHTML}const b=document.querySelector('.ex-t b:last-child');if(b&&st().z.done)b.textContent=`${sum(st().Q)} of ${of(st().Q)}`};
/* enter never marks an answer before the exam is handed in */
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&on()&&st().z&&!st().z.done&&e.target.matches&&e.target.matches('.fa-i,.bl-i')){e.preventDefault();e.stopPropagation()}},true);
/* marks changed on an answer card (an idea tapped, or "marked wrong?") */
for(const f of['onMark','onFinal']){const was=P.fw[f];P.fw[f]=(k,v,el)=>{if(typeof k=='string'&&k.startsWith('exam|')){if(on()&&st().z&&st().z.done){const p=all().find(p=>lk(p)==k);if(p){delete st().z.m[p.k];setTimeout(()=>{if(!on())return;keep();const g=document.querySelector(`[data-exg="${p.k}"]`),w=got(p);if(g){g.className='ex-g '+(w>=p.m?'y':w?'h':'n');g.innerHTML=pts(p)}P.exMap()},0)}}return}return was(k,v,el)}}
/* the clock only runs while the exam is open on the screen */
setInterval(()=>{if(!on()||document.hidden)return;const s=st();if(!s.go||!s.z||s.z.done||s.pv)return;s.z.u++;const c=document.querySelector('[data-exc]');if(c)c.textContent=time()},1000);
})();
