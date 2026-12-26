/* finals prep: check what u know (one unit at a time) > revise the misses > sheets + tests.
   questions live in fin-<course>.js as PRO.finals('kin',{1:{go,know,mix,q}}). shape: finals/FINALS GUIDE.md
   runs on the lesson engine: a check is st.k = 'fin|kin|c|1', a revise round is 'fin|kin|r|1|K1b' (the last part is the lesson).
   saved in prog['fin|kin|1'] = {at, ok, n, m:{lesson: 0 missed, 1 right, 2 fixed}, s:{question: right}, c: times checked, off: not taught yet} */
(()=>{
const P=PRO,E=P.fe,F={},MAX=8,WANT=['bio','kin','math','phys','sci-snc2d'];
P.finals=(sj,o)=>{F[sj]=o};P.fin=F;
/* which courses show a Finals page at all */
P.finOn=sj=>!!F[sj]||WANT.includes(sj);
const plain=s=>String(s).replace(/<[^>]+>/g,'');
const key=(sj,no)=>'fin|'+sj+'|'+no,rec=(sj,no)=>E.prog[key(sj,no)]||{};
const les=(sj,no)=>(P.U[sj+'|'+no]||{}).lessons||{};
const units=sj=>E.unitsOf(sj).filter(u=>F[sj]&&F[sj][u.no]&&F[sj][u.no].q.length);
const save=(sj,no,f)=>E.setP(key(sj,no),{...f,at:Date.now()});
/* the state of a unit: off, 0 not checked, or how much of what was checked is right or fixed now */
const state=(sj,no)=>{const r=rec(sj,no),L=les(sj,no),T=Object.keys(r.m||{}).filter(i=>L[i]);if(r.off)return{off:1};if(!r.c||!T.length)return{none:1};
 const g=T.filter(i=>r.m[i]).length;return{p:g/T.length,g,n:T.length,weak:T.length-g}};
const word=z=>z.off?['o','not taught yet']:z.p>=.8?['g','got it']:z.p>=.5?['m','almost']:['w','needs work'];
/* every missed lesson that isn't fixed: weakest unit first, then the most useful lesson first */
const weak=sj=>units(sj).map(u=>({u,z:state(sj,u.no)})).filter(x=>x.z.weak).sort((a,b)=>a.z.p-b.z.p).flatMap(({u})=>{const r=rec(sj,u.no),go=F[sj][u.no].go||[],L=les(sj,u.no);
 return Object.keys(r.m).filter(i=>L[i]&&!r.m[i]).sort((a,b)=>(go.indexOf(a)+99)%99-(go.indexOf(b)+99)%99).map(i=>({no:u.no,l:i,t:L[i].t,key:`fin|${sj}|r|${u.no}|${i}`}))});
const fixed=sj=>units(sj).reduce((a,u)=>{const z=state(sj,u.no),m=rec(sj,u.no).m||{};return a+(z.p==null?0:Object.values(m).filter(v=>v==2).length)},0);
const going=k=>E.wGet('les|'+k),cKey=(sj,no)=>`fin|${sj}|c|${no}`;

/* ---------- pick the questions ---------- */
/* first time: the best ones, one per lesson. again: missed + untested lessons first, new questions before old ones */
const best=x=>x.b===1||x.best===1;
const pick=(sj,no)=>{const Q=F[sj][no].q,r=rec(sj,no),m=r.m||{},s=r.s||{},c=r.c;
 const w=x=>c?(m[x.l[0]]===1?4:0)+(x.id in s?2:0)+(best(x)?0:1):best(x)?0:1,A=Q.map((x,i)=>({x,i,w:w(x)})).sort((a,b)=>a.w-b.w||a.i-b.i),out=[],used={};
 for(const a of A)if(out.length<MAX&&!used[a.x.l[0]]){used[a.x.l[0]]=1;out.push(a)}
 for(const a of A)if(out.length<Math.min(MAX,Q.length)&&!out.includes(a))out.push(a);
 return out.sort((a,b)=>a.i-b.i).map(a=>a.x)};
/* a revise round: 3 lines to remember, then up to 4 of the lesson's own questions, the typed one last */
const ASKS=['mc','type','num','fa','sort','match','order'];
const pool=(sj,no,l)=>{const T=les(sj,no)[l];return T?T.steps.filter(x=>ASKS.includes(x.t)&&!x.g&&!x.p):[]};
const head=(sj,no,l)=>{const T=les(sj,no)[l];return{t:'see',h:'Remember',svg:`<ul class="ls-k fn-k">${T.sum.map(y=>`<li>${y}</li>`).join('')}</ul>`}};
const mixUp=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const round=(sj,no,l)=>{const Q=pool(sj,no,l),ty=Q.filter(x=>/^(type|num|fa)$/.test(x.t)),z=ty[ty.length-1],R=mixUp(Q.filter(x=>x!==z)).slice(0,z?3:4);return[head(sj,no,l),...R,...(z?[z]:[])]};

/* ---------- start, or carry on ---------- */
const at=(sj,no)=>{E.lastS=sj;E.lastU={s:sj,no:+no,t:'Finals',fin:1}};
P.finK=k=>typeof k=='string'&&k.startsWith('fin|');P.finC=k=>P.finK(k)&&k.split('|')[2]=='c';
const dress=(k,S)=>{const[,sj,m]=k.split('|');return S.map((x,i)=>({...x,i,/* b:1 = best question, not text (sort keeps its bins) */...(x.b===1?{b:0}:{}),k:sj+'|'+(m=='c'?x.l[0]:k.split('|')[4])}))};
P.finGo=(k,fresh)=>{const[,sj,m,no,l]=k.split('|');if(!F[sj]||!F[sj][no])return;at(sj,no);
 if(m=='r'&&pool(sj,no,l).length<2){P.start(sj+'|'+l);return}
 const w=!fresh&&going(k),all=m=='c'?F[sj][no].q:[...(les(sj,no)[l]?[head(sj,no,l)]:[]),...pool(sj,no,l)];
 if(w){/* the same questions as before, found by their own words */const S=w.z.L.filter(x=>!x[2]).map(([h])=>all.find(x=>E.wh(x.h||x.q||'')===h)).filter(Boolean),z=S.length>1&&P.wakeLes(k,dress(k,S));if(z&&z.j<z.L.length){E.st={screen:'les',k,...z};E.render();E.toTop();return}}
 P.mwReset('ls');E.st={screen:'les',k,L:dress(k,m=='c'?pick(sj,no):round(sj,no,l)),j:0,s:{},ok:0,n:0,run:Date.now()};E.render();E.toTop()};
const page=sj=>{at(sj,0);E.st={screen:'subj',s:sj,fin:1};E.render();E.toTop()};P.finPage=page;
/* the back button: a question goes back to the finals page, the finals page to the course */
P.finHome=()=>{const c=E.st.screen;if(c=='subj'&&E.st.fin){E.lastU=null;E.st={screen:'subj',s:E.st.s};E.render();E.toTop();return true}
 if(E.lastU&&E.lastU.fin&&c&&!['home','subj','unit'].includes(c)){page(E.lastU.s);return true}return false};

/* ---------- inside the question screen (called from pro.js) ---------- */
P.finT=s=>{const[,sj,m,no,l]=s.k.split('|');return{t:m=='c'?`Unit ${no} check`:les(sj,no)[l].t}};
/* one small line above the question */
P.finP=(s,x)=>P.finC(s.k)&&x?`<p class="ls-g">${s.j+1} of ${s.L.length}</p>`:'';
P.finY=(s,x,z)=>{if(!P.finK(s.k)||!z.done)return '';let h='';
 if(x.ww&&z.pick!=null&&!z.ok){const i=x.w.indexOf(z.o[z.pick]);if(x.ww[i])h+=`<p class="ls-y fn-w"><b>The slip:</b> ${x.ww[i]}</p>`}
 if(z.idk){if(x.t=='match')h+=`<ul class="ls-k">${x.m.map(q=>`<li><b>${q[0]}</b>: ${q[1]}</li>`).join('')}</ul>`;if(x.t=='order')h+=`<ol class="ls-k">${x.o.map(q=>`<li>${q}</li>`).join('')}</ol>`}
 return h};
P.finN=(s,x,z)=>P.finC(s.k)&&!z.done?'<button class="ka-btn ghost" data-fnl="idk">I don\'t know</button>':'';
/* the end: keep the result, once per run */
P.finDone=s=>{const[,sj,m,no,l]=s.k.split('|'),r=rec(sj,no);if(r.run===s.run)return;
 if(m=='r'){if(s.n&&s.ok/s.n>=.7&&r.m)save(sj,no,{m:{...r.m,[l]:2},run:s.run});return}
 const M={},Q={};s.L.forEach((x,j)=>{const ok=!!(s.keep[j]||{}).ok;Q[x.id]=ok?1:0;const i=x.l[0];M[i]=ok&&M[i]!==0?1:0});
 save(sj,no,{ok:s.ok,n:s.n,m:{...r.m,...M},s:{...r.s,...Q},c:(r.c||0)+1,off:0,run:s.run})};
/* finishing the whole lesson fixes it too */
const done0=P.lesDone;P.lesDone=k=>{done0(k);const[sj,l]=k.split('|'),no=P.fw.unitNo(k),r=rec(sj,no);if(r.m&&r.m[l]===0&&(!E.st.n||E.st.ok/E.st.n>=.7))save(sj,no,{m:{...r.m,[l]:2}})};
const nextUnit=sj=>units(sj).find(u=>state(sj,u.no).none);
const row=(x,sj)=>{const n=going(x.key);return `<button class="fn-r felt0" data-fnl="${x.key}"><span><small>Unit ${x.no}</small><b>${x.t}</b></span><em>${n?'Keep going':'Revise'}</em></button>`};
const stop='<button class="ka-btn ghost" data-fnl="page">Stop for now</button>';
P.finEnd=s=>{const[,sj,m,no,l]=s.k.split('|'),box=h=>`<section class="grp"><div class="form ls-f fn-e">${h}</div></section>`,W=weak(sj),nu=nextUnit(sj),
 nb=(c='')=>nu?`<button class="ka-btn${c}" data-fnl="${cKey(sj,nu.no)}">Check Unit ${nu.no}</button>`:'';
 if(m=='c'){const mine=W.filter(x=>x.no==no);
  return box(`<h2><span>${s.ok} of ${s.n} right</span></h2>${mine.length?`<p>Fix ${mine.length==1?'this one':'these'} first. About 3 min each.</p><div class="fn-l">${mine.slice(0,3).map(x=>row(x,sj)).join('')}</div>${mine.length>3?`<p class="mt-hint">+ ${mine.length-3} more on the finals page</p>`:''}`:'<p>Nothing to fix in this unit.</p>'}<div class="mt-row">${nb(mine.length?' ghost':'')}${stop}</div>`)}
 const good=s.n&&s.ok/s.n>=.7,nx=W.find(x=>x.l!=l),u=(F[sj][no].q.find(q=>q.l[0]==l&&q.l[1])||{l:[]}).l[1];
 return box(good?`<h2><span>Fixed!</span></h2><p>${s.ok} of ${s.n} right first try.</p><div class="mt-row">${nx?`<button class="ka-btn" data-fnl="${nx.key}">Next: ${nx.t}</button>`:nb()}${stop}</div>`
  :`<h2><span>Not yet</span></h2><p>${s.ok} of ${s.n} right first try. The full lesson goes slower.</p><div class="mt-row"><button class="ka-btn" data-fnl="les|${no}|${l}">Open the lesson</button><button class="ka-btn ghost" data-fnl="again">Try again</button>${stop}</div>${u&&les(sj,no)[u]?`<p class="mt-hint">Still stuck? This helps too: <button class="fn-a" data-fnl="les|${no}|${u}">${les(sj,no)[u].t}</button></p>`:''}`)};

/* ---------- the finals page ---------- */
let open={},more=false;
const pill=z=>{if(z.none)return '';const[c,t]=word(z);return `<i class="fn-p ${c}">${t}</i>`};
P.finScr=sj=>{const S0=E.S[sj],U=units(sj),wrap=(h,b)=>`<div class="ka">${E.sideBar(sj,'fin')}<div class="ka-main"><section class="ka-head felt f-${S0.c} finv" id="ka-top">${E.mascot(sj)}<div class="ka-ht"><h1>${E.gname(sj)} finals</h1></div>${h}</section>${b}</div></div>`;
 if(!U.length)return wrap('<b class="ka-soon">coming soon</b>','');
 at(sj,0);if((sj=='kin'||sj=='bio')&&!E.DG)E.dgLoad();
 const Z=U.map(u=>({u,z:state(sj,u.no),k:cKey(sj,u.no)})),on=Z.filter(x=>!x.z.off),W=weak(sj),fx=fixed(sj),nu=nextUnit(sj),run=on.find(x=>going(x.k)),wr=W.find(x=>going(x.key));
 /* the one thing to do now */
 const nxt=run?[run.k,`Keep going: Unit ${run.u.no} check`]:wr?[wr.key,'Keep going: '+wr.t]:W.length?[W[0].key,'Revise: '+W[0].t]:nu?[cKey(sj,nu.no),`${on.some(x=>!x.z.none)?'Check':'Start: check'} Unit ${nu.no}`]:null;
 const hd=nxt?`<div class="fn-n"><button class="ka-btn" data-fnl="${nxt[0]}">${nxt[1]}</button></div>`:on.length?'<p class="fn-d">All checked, nothing left to fix. Try a practice exam.</p>':'';
 const chk=Z.filter(x=>!x.z.off).map(({u,z,k})=>{const w=going(k);return `<div class="fn-u${z.none?' n':''}"><span class="fn-t"><small>Unit ${u.no}</small><b>${u.t}</b></span>${pill(z)}<button class="ka-btn ghost" data-fnl="${k}" aria-label="${w?'keep going with':z.none?'check':'check again'} unit ${u.no}">${w?`${w.p[0]} of ${w.p[1]}`:z.none?'Check':'Again'}</button></div>`}).join('');
 const off=`<details class="fn-o"${open.off?' open':''} data-fno="off"><summary>Something not taught yet?</summary><p>Tap it. It won't count.</p><div class="fn-c">${Z.map(({u,z})=>`<button class="ka-tool chip${z.off?' sel':''}" data-fnl="off|${u.no}" aria-pressed="${!!z.off}">Unit ${u.no}</button>`).join('')}</div></details>`;
 const rv=W.length?`<div class="fn-l">${W.slice(0,more?99:3).map(x=>row(x,sj)).join('')}</div>${W.length>3?`<div class="mt-row"><button class="ka-btn ghost" data-fnl="more">${more?'Show less':`Show all ${W.length}`}</button></div>`:''}`:`<p class="fn-d">${on.some(x=>!x.z.none)?'Nothing to fix right now.':'Do a check first. What u miss shows up here.'}</p>`;
 const sh=U.map(u=>{const D=F[sj][u.no],ul=(t,L)=>L&&L.length?`<h3>${t}</h3><ul class="ls-k">${L.map(x=>`<li>${x}</li>`).join('')}</ul>`:'';
  return `<details class="fn-s"${open[u.no]?' open':''} data-fno="${u.no}"><summary><small>Unit ${u.no}</small><b>${u.t}</b></summary><div>${ul('Know these',D.know)}${ul('Easy to mix up',D.mix)}${E.setRow(u,['cheat','eq','t0','t1','t2'])}</div></details>`}).join('');
 const sec=(i,t,tr,b)=>`<section class="ka-unit ka-step s${i} felt fn"><h2><i>${i}</i>${t}</h2>${tr}<div class="sb">${b}</div></section>`;
 const ex=P.exList?P.exList(sj):'';return wrap(hd,sec(2,'Check',E.trk(on.map(x=>x.z.none?0:1)),`<p class="fn-d">Up to ${MAX} questions a unit. Stop anytime, it saves.</p>${chk}${off}`)
  +(ex?sec(4,'Practice exams','',ex):'')+sec(3,'Revise',W.length+fx?E.trk([...Array(fx).fill(1),...W.map(()=>0)]):'',rv)+sec(5,'Sheets + tests','',sh)).replace(/(<h2><i>)\d(<\/i>)/g,((n=0)=>(_,a,b)=>a+(++n)+b)())};
document.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.fno;if(k)open[k]=e.target.open},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-fnl]');if(!b)return;const d=b.dataset.fnl,sj=E.lastU?E.lastU.s:E.st.s;
 if(d=='idk'){const s=E.st.s;if(s.done)return;s.idk=1;P.finMiss();P.fw.keep();return}
 if(d=='page'){page(sj);return}if(d=='again'){P.finGo(E.st.k,1);return}
 if(d=='more'){more=!more;P.fw.keep();return}
 if(d.startsWith('off|')){const no=d.slice(4);save(sj,no,{off:rec(sj,no).off?0:1});P.fw.keep();return}
 if(d.startsWith('les|')){const[,no,l]=d.split('|');at(sj,no);P.start(sj+'|'+l);return}
 P.finGo(d)});
})();
