/* Religion (HRE4M): 2 extras for the course. "Big ideas" (quiz first, misses come back) and "What I think + why" (real cases, 4 boxes).
   the 6 units themselves are normal course files. words + sources: religion/religion.json, made by source/ideas.py.
   the hub gives us its st, render and save as fwRel.hub (set in index.html). PRO + MARKER are its scripts */
(()=>{const KEY='rel-hre4m',SK='fwllisLab:rel',NC=8,NK=3,NU=6;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);

/* ---- save: one key per thing, {v:value, at:time}. newest wins, v null = deleted ---- */
let D={};try{D=JSON.parse(localStorage.getItem(SK))||{}}catch(e){}
const wr=()=>{try{localStorage.setItem(SK,JSON.stringify(D));return true}catch(e){return false}};
const get=(k,d)=>D[k]&&D[k].v!=null?D[k].v:d;
const set=(k,v)=>{D[k]={v:v===undefined?null:v,at:Date.now()};const ok=wr();try{H.hub.save()}catch(e){}return ok};
const merge=d=>{let ch=false;for(const k in d||{})if(d[k]&&typeof d[k].at=='number'&&(!D[k]||d[k].at>D[k].at)){D[k]=d[k];ch=true}if(ch)wr();return ch};
const reset=()=>{for(const k in D)D[k]={v:null,at:Date.now()};wr()};
/* i:<unit> = card numbers known · t:<case> = {b:[4 boxes],ok:1 when finished,c:[3 checks]} */
const known=no=>get('i:'+no,[]).length,wrote=no=>{let n=0;for(let i=0;i<NK;i++)if((get('t:'+no+'-'+i,{}).ok))n++;return n};
const all=f=>{let n=0;for(let u=1;u<=NU;u++)n+=f(u);return n};

let DD=null;const data=()=>DD?Promise.resolve(DD):fetch('religion/religion.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>DD=d);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const goTop=()=>{scrollTo(0,0);try{parent!==window&&parent.scrollTo(0,0)}catch(_){}};
const nav=o=>{H.hub.st={screen:'rel',s:KEY,...o};H.hub.lastS=KEY;H.hub.lastU=o.no?{s:KEY,no:o.no,t:(H.hub.unit(KEY,o.no)||{}).t||'Unit '+o.no}:null;H.hub.render();goTop()};
const bar=(n,N)=>`<div class="trk">${PRO.fw.bar(n/N*100)}<small>${n} of ${N} done</small></div>`;

/* ---- the 2 extra parts on the unit page + the course page ---- */
const btn=(t,no,w)=>`<div class="mt-row"><button class="ka-btn" data-rel="${t}|${no}">${w}</button></div>`;
const word=(n,N)=>n>=N?'Do it again':n?'Keep going':'Start';
const sec=(h,n,N,b)=>{const e=document.createElement('section');e.className='ka-unit felt rl-sec';e.innerHTML=`<h2>${h}</h2>${bar(n,N)}<div class="sb">${b}</div>`;return e};
const deco=()=>{const st=H.hub.st;if(st.s!=KEY||(st.screen!='subj'&&st.screen!='unit')||st.fin)return;const m=document.querySelector('#app .ka-main'),h=m&&m.querySelector(':scope>.ka-head');if(!h||m.querySelector('.rl-sec'))return;
 if(st.screen=='unit'){const no=st.no,q=m.querySelector('.ka-step.s1')||h,i=known(no),t=wrote(no);
  q.after(sec('Big ideas',i,NC,btn('ideas',no,word(i,NC))));m.append(sec('What I think + why',t,NK,btn('think',no,word(t,NK))))}
 else{const w=[];for(let u=1;u<=NU;u++)w.push(u);const at=(f,N)=>w.find(u=>f(u)<N)||1;const a=sec('Big ideas',all(known),NU*NC,btn('ideas',at(known,NC),word(all(known),NU*NC))),b=sec('What I think + why',all(wrote),NU*NK,btn('think',at(wrote,NK),word(all(wrote),NU*NK)));h.after(a,b)}};

/* ---- screens ---- */
const screen=()=>'<div class="mt rl" id="rl"><p class="mt-s">loading...</p></div>';
const box=h=>`<section class="grp k rl-g">${h}</section>`;
const draw=(el,h)=>{el.innerHTML=h;const t=el.querySelector('[data-top]');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}goTop()};
const uname=no=>esc((H.hub.unit(KEY,no)||{}).t||'Unit '+no);
const mount=async()=>{const el=document.getElementById('rl');if(!el)return;const{no,t,c}=H.hub.st;try{await data()}catch(e){if(el.isConnected)el.innerHTML=box("<p class=\"rl-s\">couldn't load it. check ur wifi and go back</p>");return}if(!el.isConnected)return;t=='ideas'?ideas(el,no):c==null?cases(el,no):write(el,no,c)};

/* Big ideas: every card starts as a question. right = done. a miss shows the idea, then comes back 2 questions later until it's right */
const card=(x,big)=>`<div class="rl-card"><b>${esc(x.n)}</b><p>${esc(x.m)}</p><p class="rl-s">Example: ${esc(x.e)}</p><p class="rl-src">${esc(x.s)}</p></div>`;
const ideas=(el,no)=>{const L=DD.cards[no];let K=get('i:'+no,[]);if(K.length>=NC)return done(el,no,0);
 const Q=shuf(L.map((x,i)=>i).filter(i=>!K.includes(i))),missed=new Set();
 const one=()=>{if(!Q.length)return done(el,no,1,missed);const i=Q.shift(),x=L[i];
  draw(el,`<p class="rl-n">${uname(no)}: ${K.length} of ${NC} done</p>`+box(`<h2 data-top>${esc(x.q)}</h2><div class="rl-o">${shuf([x.n,...x.w]).map(w=>`<button class="rl-op" type="button">${esc(w)}</button>`).join('')}</div><div class="rl-a" role="status"></div>`));
  el.querySelectorAll('.rl-op').forEach(b=>b.onclick=()=>{const ok=b.textContent==x.n;el.querySelectorAll('.rl-op').forEach(o=>{o.disabled=true;if(o.textContent==x.n)o.classList.add('yes')});if(!ok)b.classList.add('no');
   if(ok){K=[...new Set([...K,i])];set('i:'+no,K)}else{missed.add(i);Q.splice(Math.min(2,Q.length),0,i)}
   el.querySelector('.rl-a').innerHTML=`<p class="${ok?'rl-yes':'rl-not'}">${ok?'Yes':'Not yet. This one comes back'}</p>${card(x)}<div class="rl-r"><button class="ka-btn" type="button">Next</button></div>`;
   const n=el.querySelector('.rl-a .ka-btn');n.onclick=one;n.focus({preventScroll:true});n.scrollIntoView&&n.scrollIntoView({block:'nearest'})})};one()};
const done=(el,no,now,missed)=>{const L=DD.cards[no];
 draw(el,box(`<h2 data-top>All ${NC} done</h2>${now?`<p class="rl-s">${missed.size?`${missed.size} came back. Say those out loud from memory`:'No misses'}</p>`:''}<div class="rl-r"><button class="ka-btn" type="button" data-rlx="mem">Memorize them</button><button class="ka-tool" type="button" data-rlx="again">Quiz again</button><button class="ka-tool" type="button" data-rlx="think">What I think + why</button></div>`)+(missed&&missed.size?box([...missed].map(i=>card(L[i])).join('')):''));
 el.onclick=e=>{const b=e.target.closest('[data-rlx]');if(!b)return;el.onclick=null;if(b.dataset.rlx=='mem')mem(el,no);else if(b.dataset.rlx=='think')nav({t:'think',no});else{set('i:'+no,[]);ideas(el,no)}}};
/* memorize: see the name, say it in ur head, look, tap how it went. "not yet" comes back */
const mem=(el,no)=>{const Q=shuf(DD.cards[no].map((x,i)=>i));let n=0;const one=()=>{if(!Q.length){draw(el,box(`<h2 data-top>U know all ${NC}</h2><div class="rl-r"><button class="ka-btn" type="button">Back to the unit</button></div>`));el.querySelector('.ka-btn').onclick=()=>{H.hub.st={screen:'unit',s:KEY,no};H.hub.render();goTop()};return}
  const i=Q.shift(),x=DD.cards[no][i];draw(el,`<p class="rl-n">${n} of ${NC} known</p>`+box(`<h2 data-top>${esc(x.n)}</h2><p class="rl-s">Say what it means, then look</p><div class="rl-a"><div class="rl-r"><button class="ka-btn" type="button">Look</button></div></div>`));
  el.querySelector('.ka-btn').onclick=()=>{const a=el.querySelector('.rl-a');a.innerHTML=card(x)+'<div class="rl-r"><button class="ka-btn" type="button">I knew it</button><button class="ka-tool" type="button">Not yet</button></div>';const[y,z]=a.querySelectorAll('button');y.focus({preventScroll:true});y.onclick=()=>{n++;one()};z.onclick=()=>{Q.splice(Math.min(2,Q.length),0,i);one()}}};one()};

/* What I think + why. box 2 is checked against the teaching. boxes 3 + 4 are never marked right or wrong */
const P=[{n:'What’s going on',c:'blue',s:['In this case, ...','The hard part is ...'],p:'the facts, in ur own words'},
 {n:'What the Church teaches',c:'lav',s:['The Church teaches that ...','A Bible line that fits is ...'],p:'say it fairly, even if u disagree'},
 {n:'What I think',c:'pink',s:['I think ...','I agree because ...','I’m not sure, because ...','I see it differently ...'],p:'ur honest view'},
 {n:'Why',c:'green',s:['My reason is ...','This happened to me: ...','Someone could say ..., but ...'],p:'ur reason, and what the other side would say'}];
const CK=['I gave a real reason','I used the teaching from box 2','I was fair to people who disagree'];
const strip=()=>`<div class="rl-strip" aria-hidden="true">${P.map(p=>`<i class="c-${p.c}">${p.n}</i>`).join('')}</div>`;
const cases=(el,no)=>{const eng=window.fwEng&&fwEng.has&&fwEng.has('shape')&&fwEng.nav,S=DD.sample;
 draw(el,box(`<h1 data-top>What I think + why</h1><p class="rl-s">A real case, then 4 small boxes. U can disagree. Just show the teaching fairly first</p>${strip()}`)+`<div class="rl-list">${DD.cases[no].map((x,i)=>{const w=get('t:'+no+'-'+i,{});return `<button class="grp k rl-g rl-case" type="button" data-rli="${i}"><b>${esc(x.t)}</b><small>${esc(x.c)}</small>${w.ok?'<em>done</em>':(w.b||[]).some(Boolean)?'<em>started</em>':''}</button>`}).join('')}</div><div class="rl-r"><button class="ka-tool" type="button" data-rlsmp aria-expanded="false">See a sample</button>${eng?'<button class="ka-tool" type="button" data-rleng4>Learn the 4 parts</button>':''}</div><div class="rl-smp" hidden>${box(`<h2>Sample: ${esc(S.t)}</h2><p class="rl-s">A different case, so u can see how the parts fit. Urs should sound like u</p>${S.P.map((t,i)=>`<div class="rl-pt c-${P[i].c}"><b>${P[i].n}</b><p>${esc(t)}</p></div>`).join('')}`)}</div>`);
 el.querySelectorAll('[data-rli]').forEach(b=>b.onclick=()=>nav({t:'think',no,c:+b.dataset.rli}));
 const s=el.querySelector('[data-rlsmp]');s.onclick=()=>{const d=el.querySelector('.rl-smp');d.hidden=!d.hidden;s.setAttribute('aria-expanded',!d.hidden);s.textContent=d.hidden?'See a sample':'Hide the sample'};
 if(eng)el.querySelector('[data-rleng4]').onclick=()=>fwEng.go('shape','reflect')};
const words=t=>(t||'').trim().split(/\s+/).filter(Boolean).length;
const write=(el,no,c)=>{const x=DD.cases[no][c],k='t:'+no+'-'+c,w=Object.assign({b:['','','',''],c:[0,0,0]},JSON.parse(JSON.stringify(get(k,{}))));let tm=0;
 const save=()=>{clearTimeout(tm);tm=0;const ok=set(k,w);const s=el.querySelector('.rl-sv');if(s)s.textContent=ok?'saved':'couldn’t save. copy ur words first'};
 draw(el,box(`<h1 data-top>${esc(x.t)}</h1><p class="rl-t">${esc(x.c)}</p><p class="rl-t"><b>${esc(x.q)}</b></p>`)+P.map((p,i)=>box(`<label class="rl-h c-${p.c}" for="rl${i}">${i+1}. ${p.n}</label><p class="rl-s">${p.p}</p><div class="rl-st">${p.s.map(s=>`<button type="button" class="rl-chip" data-rlp="${i}">${s}</button>`).join('')}</div><textarea class="rl-ta" id="rl${i}" rows="3" data-rlb="${i}">${esc(w.b[i])}</textarea>${i==1?`<div class="rl-r"><button class="ka-btn" type="button" data-rlck>Check box 2</button><button class="ka-tool" type="button" data-rlshow>Show the teaching</button></div><div class="rl-tr" role="status"></div>`:''}${i==3?`<p class="rl-s rl-ot"><b>The other side:</b> ${esc(x.o)}</p>`:''}`)).join('')
  +box(`<h2>Check urself</h2><p class="rl-s">There is no wrong opinion here. A good answer has all 3</p><div class="rl-cks">${CK.map((t,i)=>`<button type="button" class="rl-ck" role="checkbox" aria-checked="${!!w.c[i]}" data-rlc="${i}"><i></i>${t}</button>`).join('')}</div><div class="rl-r"><button class="ka-btn" type="button" data-rlfin>Done</button><button class="ka-tool" type="button" data-rlcopy>Copy it all</button></div><p class="rl-say" role="status"></p><p class="rl-sv" aria-live="off"></p>`));
 const T=[...el.querySelectorAll('.rl-ta')],say=el.querySelector('.rl-say'),tr=el.querySelector('.rl-tr');
 const grow=t=>{t.style.height='auto';t.style.height=Math.max(120,t.scrollHeight+4)+'px'};T.forEach(grow);
 T.forEach((t,i)=>{t.oninput=()=>{w.b[i]=t.value;grow(t);el.querySelector('.rl-sv').textContent='';clearTimeout(tm);tm=setTimeout(save,500)};t.onblur=()=>{if(tm)save()}});
 el.querySelectorAll('.rl-chip').forEach(b=>b.onclick=()=>{const t=T[+b.dataset.rlp],s=b.textContent.replace(/\s*\.\.\.(, but \.\.\.)?$/,' ');t.value+=(t.value.trim()?(/\s$/.test(t.value)?'':' '):'')+s;t.oninput();t.focus();t.setSelectionRange(t.value.length,t.value.length)});
 const teach=()=>`<div class="rl-card"><b>The teaching</b><p>${esc(x.m)}</p><p class="rl-src">${esc(x.s)}</p></div>`;
 el.querySelector('[data-rlck]').onclick=()=>{if(words(w.b[1])<3){tr.innerHTML='<p class="rl-not">Write 1 sentence first</p>';T[1].focus();return}
  const r=MARKER.mark(w.b[1],x.r),got=r.hit.filter(Boolean).length,ok=got>=x.n;w.t=ok?1:0;save();
  const ideas=x.r.split(';').map(s=>s.split('=')[0].trim()).filter(s=>s&&!/^any /.test(s));
  tr.innerHTML=`<p class="${ok?'rl-yes':'rl-not'}">${ok?'Yes, that’s the teaching':got?`Good start. U have ${got}, try for ${x.n}`:'Not there yet. Try again, or tap Show the teaching'}</p>${got?`<ul class="rl-got">${r.hit.map((h,i)=>h?`<li>${esc(ideas[i]||'')}</li>`:'').join('')}</ul>`:''}${ok?teach():''}`};
 el.querySelector('[data-rlshow]').onclick=()=>{tr.innerHTML=teach()+'<p class="rl-s">Now write it in ur own words</p>'};
 el.querySelectorAll('.rl-ck').forEach(b=>b.onclick=()=>{const i=+b.dataset.rlc;w.c[i]=w.c[i]?0:1;b.setAttribute('aria-checked',!!w.c[i]);say.textContent='';save()});
 el.querySelector('[data-rlfin]').onclick=()=>{const e=w.b.findIndex(t=>words(t)<3);if(e>=0){say.textContent='Box '+(e+1)+' needs a sentence';T[e].focus();T[e].scrollIntoView({block:'center'});return}
  const m=[0,1,2].find(i=>!w.c[i]);if(m!=null){say.textContent='Read it again, then tick: '+CK[m];return}w.ok=1;save();nav({t:'think',no})};
 el.querySelector('[data-rlcopy]').onclick=async()=>{const t=x.t+'\n\n'+P.map((p,i)=>p.n+'\n'+(w.b[i]||'').trim()).join('\n\n');let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch(_){}a.remove()}say.textContent=ok?'Copied':'Couldn’t copy. Select it by hand'};
 flush=()=>{if(tm)save()}};
let flush=null;addEventListener('pagehide',()=>flush&&flush());

document.addEventListener('click',e=>{if(flush&&!e.target.closest('#rl')){flush();flush=null}const b=e.target.closest&&e.target.closest('[data-rel]');if(b){const[t,no]=b.dataset.rel.split('|');nav({t,no:+no});return}
 /* back from one case goes to the list of cases, not out of the unit */
 if(e.target.closest&&e.target.closest('.homeb')&&H.hub&&H.hub.st.screen=='rel'&&H.hub.st.c!=null){e.preventDefault();e.stopImmediatePropagation();nav({t:'think',no:H.hub.st.no})}},true);
/* the hub draws a page by filling #app. add our parts right after */
const watch=()=>{const a=document.getElementById('app');if(!a)return;new MutationObserver(()=>{try{if(!H.hub)return;if(H.hub.st.screen=='rel'){const r=a.querySelector('#rl');if(r&&!r.dataset.on){r.dataset.on=1;mount()}}else deco()}catch(e){console.error(e)}}).observe(a,{childList:true})};
document.readyState=='loading'?document.addEventListener('DOMContentLoaded',()=>{watch();try{deco()}catch(e){}}):watch();
const H=window.fwRel={hub:null,KEY,screen,dump:()=>D,merge,reset,known,wrote,nav};
})();
