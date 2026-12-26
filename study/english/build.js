/* Essay builder: one box at a time. it asks questions and shows how to start, it never writes a sentence for u. saves by itself */
(()=>{const E=window.fwEng,{R,K,KO,esc}=E;let el,id='',W=null,at=-1,T=0,scr='list',QB=null;
const BK={ham:{t:'Hamlet',a:'William Shakespeare'},gat:{t:'The Great Gatsby',a:'F. Scott Fitzgerald'}};
/* new questions. none of them has a sample, so there is nothing to copy */
const QS={ham:["What does Ophelia's story show about life at court?","What does the play say about family and loyalty?","How are Hamlet and Laertes different?","Is Gertrude guilty?"],
 gat:["Can we trust Nick to tell the story?","What do Gatsby's parties really show?","What do the eyes of Doctor T. J. Eckleburg stand for?","Is Daisy a villain or a victim?"],
 two:["Compare Horatio and Nick, the friends who tell the story.","Compare how love goes wrong in both books.","Compare Ophelia and Daisy.","Compare how both books treat the truth."],
 reflect:["A time I had to forgive someone","A time telling the truth was hard","A time someone helped me","Something unfair I noticed"]};
const all=()=>E.keys('build:e-').map(k=>[k.slice(8),E.get(k)]).sort((a,b)=>(b[1].t||0)-(a[1].t||0));
const slots=w=>K[w.k].P.flatMap((p,i)=>p.b.map((r,j)=>({r,p,i,key:i+'.'+j})));
const full=w=>slots(w).filter(s=>(w.a[s.key]||'').trim()).length;
const tally=()=>{const L=all().filter(x=>full(x[1])),n=L.filter(x=>full(x[1])==slots(x[1]).length).length;E.done('build',n,Math.max(1,L.length))};
const save=now=>{clearTimeout(T);if(!W||!id)return;const w=W,k='build:e-'+id;const go=()=>{T=0;w.t=Date.now();const ok=E.set(k,w);const s=el&&el.querySelector('.en-sv');if(s)s.textContent=ok?'saved':"didn't save, this device is full"};now?go():T=setTimeout(go,500)};
const flush=()=>{if(T){save(1);tally()}};
const name=w=>w.k=='reflect'?'Religion':w.b.map(b=>b.t).join(' + ');
const grid=(h,s,B,x='')=>{E.view(el,`<div class="mt-h"><h1 data-top>${h}</h1></div>${s?`<p class="en-s">${s}</p>`:''}<div class="en-list">${B.map((b,i)=>`<button class="felt en-kind z-${['blue','butter','lav','peach','green','pink'][i%6]}" data-i="${i}">${b[2]||''}<span><b>${b[0]}</b>${b[3]?`<small>${b[3]}</small>`:''}</span></button>`).join('')}</div>${x}`);el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{B[+b.dataset.i][1]();E.goTop()})};
const list=()=>{scr='list';id='';W=null;const L=all();if(!L.length)return pickK();
 grid('Essay builder','',[['Start a new one',pickK],...L.map(([i,w])=>[esc(w.q),()=>{id=i;W=w;const S=slots(w),n=S.findIndex(s=>!(w.a[s.key]||'').trim());n<0?show():(at=n,box())},'',esc(name(w))+', '+full(w)+' of '+slots(w).length+' boxes'])])};
const pickK=()=>{scr='k';grid('What are u writing?','pick a shape',KO.map(k=>[K[k].n,()=>pickB(k),E.mini(k),K[k].s]))};
const pickB=k=>{scr='b';if(k=='reflect')return pickQ(k,[]);if(k=='two')return grid('Which 2 books?','',[['Hamlet + The Great Gatsby',()=>pickQ(k,[BK.ham,BK.gat],'two')],['Other books',()=>typeB(k)]]);
 grid('Which book?','',[['Hamlet',()=>pickQ(k,[BK.ham],'ham')],['The Great Gatsby',()=>pickQ(k,[BK.gat],'gat')],['Another book',()=>typeB(k)]])};
const inp=(n,p,m)=>`<label class="en-l">${p}<input class="en-in" name="${n}" maxlength="${m||80}" autocomplete="off"></label>`;
const typeB=k=>{scr='b2';const two=k=='two';E.view(el,`<div class="mt-h"><h1 data-top>${two?'Which books?':'Which book?'}</h1></div><section class="grp k en-g"><form>${inp('t0',two?'Book 1':'Book name')}${inp('a0','Who wrote it')}${two?inp('t1','Book 2')+inp('a1','Who wrote it'):''}<div class="en-r"><button class="ka-btn">Next</button></div><p class="en-say" role="status"></p></form></section>`);
 const f=el.querySelector('form');f.t0.focus({preventScroll:true});f.onsubmit=e=>{e.preventDefault();const v=n=>f[n].value.trim();if(!v('t0')||two&&!v('t1')){el.querySelector('.en-say').textContent='Type the book name first';return}pickQ(k,[{t:v('t0'),a:v('a0')},...(two?[{t:v('t1'),a:v('a1')}]:[])]);E.goTop()}};
const pickQ=(k,b,s)=>{scr='q';const L=QS[k=='reflect'?'reflect':s]||[];const mk=q=>{id=Date.now().toString(36)+Math.random().toString(36).slice(2,5);W={k,b,q,a:{}};at=0;box()};
 E.view(el,`<div class="mt-h"><h1 data-top>${k=='reflect'?'What moment?':'What is ur question?'}</h1></div><section class="grp k en-g"><form>${inp('q',k=='reflect'?'Type ur own':'Type the one from ur teacher',220)}<div class="en-r"><button class="ka-btn">Use this</button></div><p class="en-say" role="status"></p></form></section>${L.length?`<p class="en-s">or practise with one of these</p><div class="en-list">${L.map((q,i)=>`<button class="felt en-kind z-${['blue','butter','lav','peach'][i]}" data-i="${i}"><span><b>${q}</b></span></button>`).join('')}</div>`:''}`);
 el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{mk(L[+x.dataset.i]);E.goTop()});const f=el.querySelector('form');f.onsubmit=e=>{e.preventDefault();const v=f.q.value.trim();if(!v){el.querySelector('.en-say').textContent='Type it first, or pick one below';return}mk(v);E.goTop()}};
const start=r=>{const b=W.b,g={book:(b[0]||{}).t,author:((b[0]||{}).a||'').split(' ').pop()||'The writer',book2:(b[1]||{}).t};return E.startOf(W.k,r).replace(/\[(\w+)\]/g,(m,x)=>r=='book'&&x=='author'?(b[0]||{}).a||'the writer':g[x]||(x=='name'?'...':m))};
/* what goes in the box when a starter is tapped: only the words before the first gap */
const lead=r=>{const s=start(r).split('...')[0].trim();return r=='proof'?'When ':s+' '};
const map=()=>`<div class="en-map" role="group" aria-label="all the boxes">${K[W.k].P.map((p,i)=>`<span>${p.b.map((r,j)=>{const key=i+'.'+j,n=slots(W).findIndex(s=>s.key==key),d=(W.a[key]||'').trim();return `<button class="${d?'c-'+R[r].c:''}${n==at?' nx':''}" data-n="${n}" aria-label="${p.n}, ${R[r].n}${d?', done':', empty'}"${n==at?' aria-current="step"':''}></button>`}).join('')}</span>`).join('')}</div>`;
const box=()=>{scr='box';const S=slots(W),s=S[at],r=R[s.r],v=W.a[s.key]||'';let q=0;const qt=/^(proof|one|two)$/.test(s.r)&&E.has('quotes');
 E.view(el,`<p class="en-tq">${esc(W.q)}</p>${map()}<section class="grp k en-g en-bx"><p class="en-pn">${s.p.n}<small>${at+1} of ${S.length}</small></p><h2 data-top class="en-h c-${r.c}">${r.n}</h2><p class="en-qt">${r.ask[0]}</p><textarea class="en-ta" rows="3" maxlength="1500" aria-label="${r.n}" placeholder="type here...">${esc(v)}</textarea><p class="en-sv" role="status"></p>
 <div class="en-r en-hp">${v.trim()?'':`<button class="ka-tool" data-x="lead">Start with “${esc(lead(s.r))}...”</button>`}${qt?'<button class="ka-tool" data-x="qb">Pick a quote</button>':''}<button class="ka-tool" data-x="ask">Ask me another way</button></div>
 <div class="en-r en-nv"><button class="ka-btn" data-x="next">${at+1<S.length?'Next':'See it all'}</button>${at?'<button class="ka-tool" data-x="prev">Back</button>':''}</div></section>`);
 const t=el.querySelector('textarea');t.focus({preventScroll:true});t.setSelectionRange(v.length,v.length);
 const put=x=>{const a=t.selectionStart,b=t.selectionEnd;t.setRangeText(x,a,b,'end');t.focus({preventScroll:true});t.dispatchEvent(new Event('input',{bubbles:true}))};
 t.oninput=()=>{const was=!!(W.a[s.key]||'').trim(),n=t.value;if(n)W.a[s.key]=n;else delete W.a[s.key];save();const b=el.querySelector('[data-x=lead]');if(b&&n.trim())b.hidden=true;else if(b)b.hidden=false;if(was!=!!n.trim()){const m=el.querySelector('.en-map');m.outerHTML=map();nav()}};
 const nav=()=>el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{flush();at=+b.dataset.n;box()});nav();
 el.querySelectorAll('[data-x]').forEach(b=>b.onclick=async()=>{const x=b.dataset.x;
  if(x=='lead'){put(lead(s.r));b.hidden=true}
  else if(x=='ask'){q=(q+1)%r.ask.length;el.querySelector('.en-qt').textContent=r.ask[q]}
  else if(x=='qb'){b.disabled=true;try{QB=QB||await E.load('quotes');if(el&&t.isConnected)QB.pick(o=>{if(o&&o.q&&t.isConnected)put('“'+o.q+'”'+(o.cite?` (${o.cite})`:''))},{book:s.r=='two'?(W.b[1]||{}).t:(W.b[0]||{}).t})}catch(_){b.textContent="couldn't open it"}b.disabled=false}
  else{flush();if(x=='prev')at--;else if(at+1<S.length)at++;else return show();box();E.goTop()}})};
const text=w=>K[w.k].P.map((p,i)=>p.b.map((r,j)=>(w.a[i+'.'+j]||'').trim()).filter(Boolean).join(' ')).filter(Boolean).join('\n\n');
/* one check at a time */
const FIX={reflect:['Is it a real moment, not a general one?','Did u say which teaching it is?','Does the last part say what u will do?'],
 _:['Does the main idea answer the question?','Is every quote copied exactly?','Does every quote have a “why” after it?','Is there a word u used too many times?','Is the ending in new words?']};
let fi=0;const show=()=>{scr='show';flush();tally();const S=slots(W),miss=S.map((s,n)=>[s,n]).filter(([s])=>!(W.a[s.key]||'').trim()),F=(FIX[W.k]||FIX._).filter(x=>W.k!='para'||!/main idea|ending/.test(x));let col=true;fi=0;
 E.view(el,`<div class="mt-h"><h1 class="en-h1" data-top>${esc(W.q)}</h1></div><p class="en-s">${esc(name(W))}</p>${miss.length?`<div class="en-ms"><p>${miss.length} empty box${miss.length==1?'':'es'}</p><button class="ka-btn" data-x="fill">Fill the next one</button></div>`:''}
 <section class="grp k en-g"><div class="en-out">${K[W.k].P.map((p,i)=>{const h=p.b.map((r,j)=>{const v=(W.a[i+'.'+j]||'').trim(),n=S.findIndex(s=>s.key==i+'.'+j);return v?`<button class="en-j c-${R[r].c}" data-n="${n}" title="change ${R[r].n}">${esc(v)}</button>`:''}).filter(Boolean).join(' ');return h?`<p>${h}</p>`:''}).join('')||'<p>nothing here yet</p>'}</div><p class="en-s">tap a sentence to change it</p>
 <div class="en-r"><button class="ka-tool" data-x="copy">Copy it</button><button class="ka-tool" data-x="col">Hide colours</button></div></section>
 ${miss.length?'':`<section class="grp k en-g en-fx"><p class="en-n">check 1 thing</p><p class="en-qt">${F[0]}</p><div class="en-r"><button class="ka-btn" data-x="yes">Yes</button><button class="ka-tool" data-x="no">I'll fix it</button></div></section>`}
 <div class="en-r en-ft"><button class="ka-tool" data-x="list">All my essays</button><button class="ka-tool" data-x="del">Delete</button></div>`);
 const tap=()=>{el.querySelectorAll('.en-out [data-n]').forEach(b=>b.onclick=()=>{at=+b.dataset.n;box();E.goTop()})};tap();
 el.querySelectorAll('[data-x]').forEach(b=>b.onclick=async()=>{const x=b.dataset.x;
  if(x=='fill'){at=miss[0][1];box();E.goTop()}
  else if(x=='copy'){const t=text(W);let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(_){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch(_){}a.remove()}b.textContent=ok?'Copied':"Didn't copy";setTimeout(()=>{b.textContent='Copy it'},1800)}
  else if(x=='col'){col=!col;el.querySelector('.en-out').classList.toggle('plain',!col);b.textContent=col?'Hide colours':'Show colours'}
  else if(x=='yes'){fi++;const c=el.querySelector('.en-fx');if(fi<F.length){c.querySelector('.en-qt').textContent=F[fi];c.querySelector('.en-n').textContent=`check ${fi+1} of ${F.length}`}else c.innerHTML='<p class="en-yes">All checked. Nice</p>'}
  else if(x=='no'){el.querySelector('.en-out').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'})}
  else if(x=='list'){list();E.goTop()}
  else if(x=='del'){if(b.dataset.sure){E.set('build:e-'+id,null);tally();list();E.goTop()}else{b.dataset.sure=1;b.textContent='Tap again to delete'}}})};
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
window.fwBuild={open(e,o){el=e;E.back=()=>{flush();if(scr=='box'||scr=='show'){if(all().length){list();return true}pickK();return true}if(scr=='b'||scr=='q'||scr=='b2'){pickK();return true}if(scr=='k'&&all().length){list();return true}return false};
 const m=/^k:(\w+)(?:\|b:(\w+))?/.exec(o.arg||'');if(m&&K[m[1]]){const k=m[1];if(k=='two')pickQ(k,[BK.ham,BK.gat],'two');else if(BK[m[2]])pickQ(k,[BK[m[2]]],m[2]);else pickB(k)}else list()},close(){flush();el=null;W=null;id=''}}
})();
