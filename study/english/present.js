/* presentations helper for the English page: window.fwPresent.open(el,{back}) / close()
   a talk = parts, each with the student's own idea (x), the words they kept for the cue card (key) and a slide plan (s).
   nothing here writes for them: it asks, they type. saves through fwEng, one key per talk ("present:t-…") */
(()=>{
const E=()=>window.fwEng,esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const COL=['#cfd4ec','#ece0b6','#ecd0be','#c7d9e8','#d9cdea','#c6dccb','#ecc9cb'],col=i=>COL[i%COL.length];
const WORDS=t=>String(t||'').trim().split(/\s+/).filter(Boolean),mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

/* part: [name, question, a way to start, share of the time] */
const KINDS={
book:{i:'📖',n:'Book talk',d:'1 idea about 1 book',p:[
 ['Hook','What will make them look up?','a question, a line, a picture',1],
 ['Main idea','What is ur 1 idea about the book?','I think [author] shows that…',1],
 ['Point 1','What happens in the book that shows it?','When…',2],
 ['Proof 1','Which line proves it? What does it show?','“…” This shows…',2],
 ['Point 2','What else shows it? Give a line too.','Later…',3],
 ['End','What should they remember?','So…',1]],
 ex:['Gatsby can’t let go of the past',[['“Can’t repeat the past?”','ask the class'],['Gatsby wants 5 years ago','not real Daisy'],['big house, parties','all for her'],['green light, ch. 1','trembling','so far away'],['ch. 5: she’s here','light = just a light','dream was bigger'],['chasing the past','misses his life']]]},
compare:{i:'🔁',n:'Compare 2',d:'2 books, 1 idea',p:[
 ['Hook','What do both books have in common?','Both…',1],
 ['Main idea','What do u only see when u put them together?','Together they show…',1],
 ['Same','Where do they agree? 1 moment from each.','In both…',3],
 ['Different','Where do they split? 1 moment from each.','But in…',3],
 ['So what','Why does the difference matter?','This matters because…',2],
 ['End','What should they remember?','So…',1]],
 ex:['Hamlet + Gatsby: stuck in the past',[['2 men','1 thing they can’t forget'],['the past = a trap','for both'],['Hamlet: ghost says “remember me”','Gatsby: “Can’t repeat the past?”'],['Hamlet waits, thinks','Gatsby acts, buys, plans'],['thinking or doing','still trapped'],['let go','or lose now']]]},
seminar:{i:'💬',n:'Seminar',d:'u lead the class talk',p:[
 ['Hook','What big question is this about?','What would u do if…',1],
 ['Quick facts','What must they know first? 3 things max.','Remember…',1],
 ['My idea','What do u think, and which line shows it?','I think… because…',3],
 ['Question 1','What can u ask with no yes or no answer?','Why do u think…',3],
 ['Question 2','What can u ask if it goes quiet?','What if…',3],
 ['End','How will u pull it together?','We said…',1]],
 ex:['Is Hamlet really mad?',[['pretend for so long','does it turn real?'],['dad dead','uncle is king','he plans to act mad'],['he’s in control','“mad north-north-west” 2.2'],['when does he','lose control?'],['is Ophelia','the real madness?'],['acting, grief, or both','what the class said']]]},
scene:{i:'🔍',n:'Close-up',d:'1 scene or 1 page',p:[
 ['Where we are','What just happened before this?','Right before this…',1],
 ['Read it','Which lines will u read out loud?','4 to 8 lines',2],
 ['Word 1','Which word or picture stands out? Why that one?','The word… makes…',3],
 ['Word 2','What else do u notice? Look at sound, repeats, order.','He keeps saying…',3],
 ['Whole book','How does this fit the big idea of the book?','This matters later because…',2],
 ['End','What should they remember?','So…',1]],
 ex:['Hamlet 3.1: to be, or not to be',[['he thinks he’s alone','2 men are hiding'],['read 3.1','“To be, or not to be…”'],['“sleep”','death sounds soft','then: dreams?'],['questions','no “I”, says “we”','everyone’s problem'],['thinks > acts','whole play'],['fear of not knowing','stops us']]]},
side:{i:'🚩',n:'Take a side',d:'make them agree',p:[
 ['Hook','Why should they care?','Imagine…',1],
 ['My side','What do u believe, in 1 line?','I believe…',1],
 ['Reason 1','What is ur strongest reason + proof?','First…',3],
 ['Reason 2','What is another reason + proof?','Also…',3],
 ['Other side','What would they say? What do u say back?','Some people say… but…',2],
 ['End','What do u want them to think or do?','So next time…',1]],
 ex:['Nick is not a fair storyteller',[['who told u this story?','can u trust him?'],['Nick picks a side','Gatsby’s'],['ch. 1: says he doesn’t judge','then judges'],['ch. 9: “careless people”','that’s a judgment'],['“he admits stuff”','still leaves things out'],['ask who’s talking','every book']]]},
own:{i:'✏',n:'Teacher’s way',d:'type ur own parts',p:[]}};

const NAV=[['plan','Plan'],['cards','Cards'],['slides','Slides'],['go','Practise']];
/* the last 5 are what the Ontario curriculum looks at when u speak: order, words, voice, eyes + hands, slides */
const LOOK=[['order','Easy to follow','Say “first”, “next”, “so”.'],['words','Clear words','Swap 1 hard word for one u really use.'],['voice','Voice','Slow down on the most important line.'],['eyes','Eyes + hands','Look up at the end of every card.'],['slides','Slides help','Don’t read the slide. Talk about it.']];

let root,back,S,T,tm,lock;
const save=()=>{T.up=Date.now();E().set('present:'+T.id,T);prog(T)};
const steps=t=>{const p=t.parts,n=p.length;return[n>0&&p.every(a=>WORDS(a.x).length),n>0&&p.every(a=>(a.key||[]).length),n>0&&p.every(a=>a.s&&(a.s.k=='none'||WORDS(a.s.v).length)),!!(t.runs||[]).length]};
const prog=t=>E().done&&E().done('present',steps(t).filter(Boolean).length,4);
const talks=()=>E().keys('present:t-').map(k=>E().get(k,null)).filter(t=>t&&t.id&&Array.isArray(t.parts)).sort((a,b)=>b.up-a.up);
const secs=t=>{const w=t.parts.reduce((a,p)=>a+(p.w||1),0)||1;return t.parts.map(p=>t.min*60*(p.w||1)/w)};
/* kept words that stood next to each other stay one phrase */
const phrases=p=>{const w=WORDS(p.x),k=[...(p.key||[])].sort((a,b)=>a-b),o=[];k.forEach((i,j)=>{if(j&&k[j-1]==i-1)o[o.length-1]+=' '+w[i];else o.push(w[i])});return o.filter(Boolean)};
/* the idea changed: keep the picked words that are still there */
const rekey=(p,x)=>{const old=WORDS(p.x),now=WORDS(x),used=new Set(),out=[];(p.key||[]).forEach(i=>{const at=now.findIndex((w,j)=>w==old[i]&&!used.has(j)&&(!out.length||j>out[out.length-1]));if(at>=0){used.add(at);out.push(at)}});p.x=x;p.key=out};

const ico=e=>`<span class="pr-i" aria-hidden="true">${e}</span>`;
const btn=(a,t,c='',x='')=>`<button type="button" class="ka-btn ${c}" data-pr="${a}" ${x}>${t}</button>`;
const bar=(parts,on,act)=>`<div class="pr-bar">${parts.map((p,i)=>`<${act?'button type="button"':'div'} class="pr-seg" style="--c:${col(i)};--g:${p.w||1};flex-grow:${p.w||1}" ${act?`data-pr="part" data-i="${i}" aria-label="${esc(p.n)}" ${i==on?'aria-current="step"':''}`:''}><b>${i+1}</b>${act&&(S.v=='plan'?WORDS(p.x).length:S.v=='cards'?(p.key||[]).length:p.s&&(p.s.k=='none'||WORDS(p.s.v).length))?'<i class="pr-ok"></i>':''}</${act?'button':'div'}>`).join('')}</div>`;
const card=(n,t,lines,i,by)=>`<div class="pr-card" style="--c:${col(i)}"><div class="pr-ct"><b>${n}</b><span>${esc(t)}</span>${by?`<em>${by}</em>`:''}</div><ul>${lines.map(l=>`<li>${esc(l)}</li>`).join('')}</ul></div>`;

const V={
home(){const L=talks();return `<h1 class="pr-h">Presentations</h1>
${L.length?`<div class="pr-mine">${L.map(t=>`<button type="button" class="felt pr-row" style="--z:var(--z-butter)" data-pr="open" data-id="${esc(t.id)}"><span><b>${esc(t.t||KINDS[t.k]?.n||'My talk')}</b><small>${t.min} min · next: ${(NAV[steps(t).indexOf(false)]||NAV[3])[1].toLowerCase()}</small></span><span class="pr-dots">${steps(t).map(d=>`<i class="${d?'on':''}"></i>`).join('')}</span></button>`).join('')}</div>`:''}
<h2 class="pr-h2">${L.length?'Start a new one':'What kind is it?'}</h2>
<div class="pr-kinds">${Object.entries(KINDS).map(([k,o])=>`<button type="button" class="felt pr-kind" data-pr="kind" data-k="${k}">${ico(o.i)}<span><b>${o.n}</b><small>${o.d}</small></span></button>`).join('')}</div>
<button type="button" class="felt pr-row pr-nerv" style="--z:var(--z-pink)" data-pr="nerves">${ico('❤')}<span><b>Nervous?</b><small>6 tiny things that help</small></span></button>`},

kind(){const o=KINDS[S.k],own=S.k=='own';return `<h1 class="pr-h">${o.n}</h1>
${own?`<div class="felt pr-box"><label class="pr-q" for="pr-parts">Type the parts. 1 on each line.</label><textarea id="pr-parts" class="pr-in" rows="6" placeholder="Intro&#10;Theme&#10;Quote&#10;End"></textarea></div>`
:`<div class="felt pr-box"><div class="pr-skel">${o.p.map((p,i)=>`<div class="pr-sk" style="--c:${col(i)};min-height:${44+p[3]*9}px"><b>${i+1}</b><span>${p[0]}</span></div>`).join('')}</div><p class="pr-sm">Taller = more time. Ur teacher’s way wins, u can change the parts.</p></div>
${S.ex?`<h2 class="pr-h2">Example: ${esc(o.ex[0])}</h2><div class="pr-cards">${o.ex[1].map((l,i)=>card(i+1,o.p[i][0],l,i)).join('')}</div><p class="pr-sm">See how short they are? Just an example. Make urs about ur own idea.</p>`:''}`}
<div class="felt pr-box"><label class="pr-q" for="pr-t">What’s it about?</label><input id="pr-t" class="pr-in" maxlength="80" autocomplete="off" placeholder="book or topic" value="${esc(S.t||'')}">
<p class="pr-q pr-q2" id="pr-ml">How long?</p><div class="pr-mins" role="group" aria-labelledby="pr-ml">${[3,5,8,10,15].map(m=>`<button type="button" class="pr-min" data-pr="min" data-m="${m}" aria-pressed="${S.min==m}">${m} min</button>`).join('')}</div></div>
<div class="pr-acts">${own?'':btn('ex',S.ex?'hide example':'example','ghost')}${btn('make','Start')}</div><p class="pr-err" role="alert"></p>`},

talk(){const t=T,d=steps(t);return `<div class="pr-top"><h1 class="pr-h">${esc(t.t||KINDS[t.k]?.n||'My talk')}</h1><nav class="pr-nav">${NAV.map(([k,n],i)=>`<button type="button" data-pr="nav" data-v="${k}" ${S.v==k?'aria-current="page"':''}>${n}${d[i]?'<i class="pr-ok"></i>':''}</button>`).join('')}</nav></div>${V[S.v]()}`},

plan(){const t=T,i=S.i,p=t.parts[i];if(S.edit)return V.edit();return `${bar(t.parts,i,1)}
<div class="felt pr-box"><small class="pr-k">${esc(p.n)} · about ${mmss(secs(t)[i])}</small><label class="pr-q" for="pr-x">${esc(p.q)}</label>
<textarea id="pr-x" class="pr-in" rows="4" placeholder="${esc(p.h)}">${esc(p.x)}</textarea><p class="pr-sm">Messy is fine. Spelling doesn’t matter here.</p></div>
<div class="pr-acts">${btn('edit','change parts','ghost')}${btn('next',i<t.parts.length-1?'Next':'Make the cards')}</div>`},

edit(){return `<div class="felt pr-box"><p class="pr-q">Change the parts</p>${T.parts.map((p,i)=>`<div class="pr-ed" style="--c:${col(i)}"><input class="pr-in" data-name="${i}" maxlength="40" aria-label="part ${i+1}" value="${esc(p.n)}"><button type="button" class="pr-ib" data-pr="up" data-i="${i}" aria-label="move up" ${i?'':'disabled'}><svg viewBox="0 0 24 24"><path d="M12 19V6M6 12l6-6 6 6"/></svg></button><button type="button" class="pr-ib" data-pr="cut" data-i="${i}" aria-label="${S.cut==i?'yes, remove':'remove'}" ${T.parts.length>2?'':'disabled'}>${S.cut==i?'sure?':'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'}</button></div>`).join('')}
${T.parts.length<9?btn('add','add a part','ghost'):''}<p class="pr-q pr-q2">How long?</p><div class="pr-mins">${[...new Set([3,5,8,10,15,T.min])].sort((a,b)=>a-b).map(m=>`<button type="button" class="pr-min" data-pr="min" data-m="${m}" aria-pressed="${T.min==m}">${m} min</button>`).join('')}</div></div>
<div class="pr-acts">${btn('del',S.del?'sure? delete':'delete talk','ghost')}${btn('edited','Done')}</div>`},

cards(){const t=T,i=S.i,p=t.parts[i],w=WORDS(p.x),ph=phrases(p);let by=0;const at=secs(t).map(s=>by+=s);
if(S.all)return `<div class="pr-cards">${t.parts.map((p,i)=>card(i+1,p.n,phrases(p),i,'by '+mmss(at[i]))).join('')}</div><div class="pr-acts">${btn('print','print','ghost')}${btn('nav','Slides','','data-v="slides"')}</div>`;
return `${bar(t.parts,i,1)}<div class="felt pr-box"><small class="pr-k">${esc(p.n)}</small>${w.length?`<p class="pr-q">Tap the words u need to remember</p><div class="pr-words">${w.map((x,j)=>`<button type="button" data-pr="word" data-i="${j}" aria-pressed="${(p.key||[]).includes(j)}">${esc(x)}</button>`).join('')}</div>`
:`<p class="pr-q">Nothing here yet</p>${btn('nav','plan this part','','data-v="plan"')}`}</div>
<div class="pr-live">${liveCard()}</div>
<div class="pr-acts">${btn('all','see all','ghost')}${btn('next',i<t.parts.length-1?'Next card':'Done')}</div>`},

slides(){const t=T,i=S.i,p=t.parts[i],s=p.s||{k:'word',v:''},K={word:['Big words','5 words or less'],quote:['Quote','1 short line from the book'],pic:['Picture','what will the picture be?'],none:['No slide','']};
if(S.all)return `<div class="pr-slides">${t.parts.map((p,i)=>`<div>${slide(p,i)}<small>${i+1}. ${esc(p.n)}</small></div>`).join('')}</div><p class="pr-sm">Now make them in Google Slides or Canva.</p><div class="pr-acts">${btn('printS','print','ghost')}${btn('nav','Practise','','data-v="go"')}</div>`;
return `${bar(t.parts,i,1)}<div class="felt pr-box"><small class="pr-k">${esc(p.n)}</small><p class="pr-q">What do they see while u talk?</p>
<div class="pr-mins">${Object.entries(K).map(([k,o])=>`<button type="button" class="pr-min" data-pr="sk" data-k="${k}" aria-pressed="${s.k==k}">${o[0]}</button>`).join('')}</div>
${s.k=='none'?'':`<input id="pr-s" class="pr-in" maxlength="160" autocomplete="off" aria-label="${K[s.k][0]}" placeholder="${K[s.k][1]}" value="${esc(s.v)}">${s.k=='quote'&&window.fwQuotes&&fwQuotes.pick?btn('pick','from my quote bank','ghost'):''}`}</div>
<div class="pr-live">${liveSlide()}</div>
<div class="pr-acts">${btn('all','see all','ghost')}${btn('next',i<t.parts.length-1?'Next slide':'Done')}</div>`},

go(){const t=T,r=t.runs||[],l=r[r.length-1],f=l&&LOOK.find(x=>x[0]==l.fix);return `<div class="felt pr-box pr-start"><p class="pr-q">Say it out loud. Tap when u change cards.</p>
<div class="pr-mins" role="group">${[['full','See my cards'],['peek','Hide the words']].map(([k,n])=>`<button type="button" class="pr-min" data-pr="mode" data-k="${k}" aria-pressed="${(S.mode||'full')==k}">${n}</button>`).join('')}</div>
${f?`<p class="pr-tip"><b>This time:</b> ${f[2]}</p>`:''}
<div class="pr-big">${mmss(t.min*60)}</div>${btn('run','Start')}</div>
${r.length?`<h2 class="pr-h2">My tries</h2><div class="felt pr-box pr-tries">${r.slice(-5).map((x,i)=>`<div><b>${mmss(x.total)}</b><span><i style="width:${Math.min(100,x.total/(t.min*60*1.5)*100)}%"></i><u></u></span></div>`).join('')}<p class="pr-sm">The line = ${t.min} min</p></div>`:''}`},

run(){const t=T,i=S.i,p=t.parts[i],ph=phrases(p),hide=S.mode=='peek'&&!S.peek;return `<div class="pr-run"><div class="pr-clock"><b id="pr-c">0:00</b><span id="pr-m">of ${mmss(t.min*60)}</span></div>
<div class="pr-track">${bar(t.parts,i)}<i id="pr-mk"></i></div>
<button type="button" class="pr-card pr-bigc" style="--c:${col(i)}" data-pr="${hide?'peek':'none'}" ${hide?'':'tabindex="-1"'}><div class="pr-ct"><b>${i+1}</b><span>${esc(p.n)}</span></div>${hide?'<p>tap to peek</p>':`<ul>${(ph.length?ph:WORDS(p.x).length?[p.x]:['(empty card)']).map(l=>`<li>${esc(l)}</li>`).join('')}</ul>`}</button>
<p class="pr-pace" id="pr-p" role="status"></p>
<div class="pr-acts">${btn('pause',S.paused?'keep going':'pause','ghost')}${btn('step',i<t.parts.length-1?'Next card':'Finish')}</div><button type="button" class="pr-quit" data-pr="quit">stop</button></div>`},

res(){const t=T,r=t.runs[t.runs.length-1],w=secs(t),off=r.total-t.min*60,ok=Math.abs(off)<=t.min*6,mx=Math.max(...w,...r.secs);return `<div class="felt pr-box pr-start"><p class="pr-q">${ok?'Right on time!':off>0?`${mmss(off)} too long`:`${mmss(-off)} short`}</p><div class="pr-big">${mmss(r.total)}</div>
<div class="pr-res">${t.parts.map((p,i)=>`<div><span>${i+1}. ${esc(p.n)}</span><div><i style="--c:${col(i)};width:${(r.secs[i]||0)/mx*100}%"></i><u style="left:${w[i]/mx*100}%"></u></div><em>${mmss(r.secs[i]||0)}</em></div>`).join('')}</div><p class="pr-sm">Line = ur plan. ${ok?'':off>0?'Cut words from the longest one.':'Add an example to the shortest one.'}</p></div>
<div class="felt pr-box"><p class="pr-q">Pick 1 thing to do better next time</p><div class="pr-look">${LOOK.map(l=>`<button type="button" class="pr-min" data-pr="fix" data-k="${l[0]}" aria-pressed="${r.fix==l[0]}">${l[1]}</button>`).join('')}</div><p class="pr-tip" ${r.fix?'':'hidden'}>${r.fix?LOOK.find(l=>l[0]==r.fix)[2]:''}</p></div>
<div class="pr-acts">${btn('nav','all done','ghost','data-v="go"')}${btn('run','Go again')}</div>`},

nerves(){const L=[['⭐','Say “I’m excited”','Out loud. In a study, people who said it gave better speeches than people who said “I’m calm”.'],['🎙','Practise out loud','Alone. Then for 1 friend. Then standing up.'],['🔑','Know ur first line','Learn just that 1 by heart. The rest is on ur cards.'],['👀','Pick 3 friendly faces','Left, middle, right. Look at them.'],['📋','Lost ur place?','Stop. Breathe. Look at ur card. Go on.'],['💬','Still too scary?','Ask ur teacher early: a small group, or going first? Talk to someone u trust if it gets really bad.']];
return `<h1 class="pr-h">Nervous?</h1><div class="felt pr-box pr-br" style="--z:var(--z-blue)"><div class="pr-ball ${S.br?'on':''}"><b id="pr-bt">${S.br?'in':'breathe'}</b></div>${btn('breathe',S.br?'stop':'Breathe with me')}</div>
<div class="pr-tips">${L.map(l=>`<div class="felt pr-t">${ico(l[0])}<span><b>${l[1]}</b><small>${l[2]}</small></span></div>`).join('')}</div>`}};

const liveCard=()=>{const p=T.parts[S.i],ph=phrases(p),n=(p.key||[]).length;return card(S.i+1,p.n,ph.length?ph:['…'],S.i)+`<p class="pr-sm ${n>10?'pr-warn':''}">${n>10?`${n} words. Try 10 or less, so u look up more.`:n?`${n} ${n==1?'word':'words'}. Nice + short.`:'Ur card shows up here.'}</p>`};
const slide=(p,i)=>{const s=p.s||{k:'word',v:''},v=esc(s.v);return `<div class="pr-sl pr-${s.k}" style="--c:${col(i)}">${s.k=='none'?'<span>no slide</span>':s.k=='pic'?`<svg viewBox="0 0 64 48" aria-hidden="true"><rect x="3" y="3" width="58" height="42" rx="7"/><circle cx="20" cy="17" r="5"/><path d="M6 40l17-15 11 10 9-8 15 13"/></svg><span>${v||'picture'}</span>`:`<span>${s.k=='quote'&&v&&!/^["“]/.test(s.v)?`“${v}”`:v||'…'}</span>`}</div>`};
const liveSlide=()=>{const p=T.parts[S.i],s=p.s||{k:'word',v:''},n=WORDS(s.v).length,m={word:5,quote:15}[s.k];return slide(p,S.i)+`<p class="pr-sm ${m&&n>m?'pr-warn':''}">${m&&n>m?`${n} words. Try ${m} or less. They can’t read + listen.`:s.k=='none'?'Then they look at u. That’s good too.':'They see this. U say the rest.'}</p>`};

const draw=(top)=>{if(!root)return;const h=S.scr=='talk'?V.talk():V[S.scr]();root.innerHTML=`<div class="pr">${h}</div>`;if(S.scr=='run')tick();
 if(top){const r=root.getBoundingClientRect();if(r.top<0||(frameElement&&frameElement.getBoundingClientRect().top+r.top<0))root.scrollIntoView({block:'start'});const e=root.querySelector('h1');if(e){e.tabIndex=-1;e.focus({preventScroll:true})}}};
const to=(scr,o={})=>{halt();S={...S,scr,all:0,edit:0,del:0,cut:null,br:0,peek:0,...o};draw(1)};

/* ---- practise clock: real time, so a sleeping tab can't make it wrong ---- */
const now=()=>S.base+(S.paused?0:performance.now()-S.t0)/1000;
const tick=()=>{const c=root&&root.querySelector('#pr-c');if(!c)return;const n=now(),w=secs(T),end=w.slice(0,S.i+1).reduce((a,b)=>a+b,0),start=end-w[S.i],tot=T.min*60;c.textContent=mmss(n);
 const m=root.querySelector('#pr-mk');m.style.left=Math.min(100,n/tot*100)+'%';
 const t=n>tot*1.02&&S.i<T.parts.length-1?'time’s up, jump to the end':n>end+Math.max(5,w[S.i]*.15)?'next card soon':n<start-Math.max(8,w[S.i]*.4)&&n>5?'slow down, u have time':'',p=root.querySelector('#pr-p');if(p.textContent!=t)p.textContent=t};
const halt=()=>{clearInterval(tm);tm=0;if(lock){lock.release().catch(()=>{});lock=0}};
const run=()=>{to('run',{i:0,base:0,t0:performance.now(),paused:0,secs:[],last:0,mode:S.mode||'full'});tm=setInterval(tick,250);if(navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>{if(tm)lock=l;else l.release()}).catch(()=>{})};
const step=()=>{const n=now();S.secs[S.i]=n-S.last;S.last=n;S.peek=0;if(S.i<T.parts.length-1){S.i++;draw();const b=root.querySelector('[data-pr=step]');b&&b.focus({preventScroll:true});return}
 T.runs=[...(T.runs||[]),{at:Date.now(),total:n,secs:S.secs.map(x=>Math.round(x*10)/10)}].slice(-20);save();to('res')};
const breathe=()=>{let i=0;const f=()=>{const b=root&&root.querySelector('#pr-bt');if(!b||!S.br)return halt();b.textContent=i%10<4?'in':'out';i++};f();tm=setInterval(f,1000)};

/* ---- printing: 4 cards on a page, or the slide plan ---- */
const print=sl=>{let by=0;const at=secs(T).map(s=>by+=s),css=`@page{size:letter;margin:12mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font:600 19px/1.35 Nunito,Arial,sans-serif;color:#22243A}main{display:grid;grid-template-columns:1fr 1fr;gap:9mm}section{break-inside:avoid;border:2px dashed #b9b4cc;border-radius:14px;padding:6mm;min-height:${sl?72:112}mm;overflow-wrap:anywhere}h2{margin:0 0 4mm;font-size:19px;background:var(--c);border-radius:9px;padding:2mm 4mm;display:flex;gap:3mm}h2 em{margin-left:auto;font-style:normal}ul{margin:0;padding-left:6mm;font-size:23px}li{margin-bottom:2mm}p{font-size:24px;text-align:center;margin:8mm 0 0}footer{margin-top:5mm;text-align:center;font-size:14px;color:#55597a}`;
 const K={word:'',quote:'quote',pic:'picture of',none:'no slide'},h=`<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>${esc(T.t||'my talk')} ${sl?'slide plan':'cue cards'}</title><style>${css}</style><main>${T.parts.map((p,i)=>`<section style="--c:${col(i)}"><h2><span>${i+1}</span>${esc(p.n)}${sl?'':`<em>by ${mmss(at[i])}</em>`}</h2>${sl?`<p>${K[(p.s||{}).k||'word']?`<small>${K[p.s.k]}</small><br>`:''}${p.s&&p.s.k!='none'?esc(p.s.v):''}</p>`:`<ul>${phrases(p).map(l=>`<li>${esc(l)}</li>`).join('')}</ul>`}</section>`).join('')}</main><footer>klumvo.com/study</footer></html>`;
 const w=window.open('','_blank');if(w){w.document.write(h);w.document.close();setTimeout(()=>{w.focus();w.print()},300);return}
 const f=document.createElement('iframe');f.style.cssText='position:absolute;width:0;height:0;border:0';f.srcdoc=h;f.onload=()=>{f.contentWindow.focus();f.contentWindow.print();setTimeout(()=>f.remove(),60000)};document.body.append(f)};

const A={
kind:b=>to('kind',{k:b.dataset.k,ex:0,min:5,t:''}),nerves:()=>to('nerves'),
open:b=>{T=E().get('present:'+b.dataset.id,null);if(!T)return draw();const n=steps(T).indexOf(false);to('talk',{v:NAV[n<0?3:n][0],i:0})},
ex:()=>{S.ex=!S.ex;draw()},
min:b=>{const m=+b.dataset.m;if(S.scr=='kind'){S.min=m;root.querySelectorAll('.pr-min').forEach(x=>x.setAttribute('aria-pressed',x==b))}else{T.min=m;save();draw()}},
make:()=>{const o=KINDS[S.k],own=S.k=='own'&&root.querySelector('#pr-parts').value.split('\n').map(s=>s.trim().slice(0,40)).filter(Boolean).slice(0,9);
 if(own&&own.length<2){root.querySelector('.pr-err').textContent='Type at least 2 parts first.';root.querySelector('#pr-parts').focus();return}
 T={id:'t-'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),k:S.k,t:S.t.trim(),min:S.min,runs:[],parts:own?own.map(n=>mk(n)):o.p.map(p=>({n:p[0],q:p[1],h:p[2],w:p[3],x:'',key:[]}))};save();to('talk',{v:'plan',i:0})},
nav:b=>to('talk',{v:b.dataset.v,i:S.scr=='talk'&&S.v!='go'&&!S.all?S.i:0}),
part:b=>{S.i=+b.dataset.i;draw();const c=root.querySelector('[aria-current=step]');c&&c.focus({preventScroll:true})},
next:()=>{if(S.i<T.parts.length-1){S.i++;draw(1);const x=root.querySelector('#pr-x,#pr-s');x&&x.focus({preventScroll:true});return}if(S.v=='plan')to('talk',{v:'cards',i:0});else{S.all=1;draw(1)}},
all:()=>{S.all=1;draw(1)},
word:b=>{const p=T.parts[S.i],j=+b.dataset.i,k=new Set(p.key||[]);k.has(j)?k.delete(j):k.add(j);p.key=[...k].sort((a,b)=>a-b);save();b.setAttribute('aria-pressed',k.has(j));root.querySelector('.pr-live').innerHTML=liveCard()},
sk:b=>{const p=T.parts[S.i];p.s={k:b.dataset.k,v:p.s?p.s.v:''};save();draw();const x=root.querySelector('#pr-s');x&&x.focus({preventScroll:true})},
pick:()=>{const id=T.id,i=S.i;fwQuotes.pick(q=>{if(!q||!T||T.id!=id)return;T.parts[i].s={k:'quote',v:q.q};save();if(S.scr=='talk'&&S.v=='slides')draw()})},
print:()=>print(0),printS:()=>print(1),
edit:()=>{S.edit=1;draw(1)},edited:()=>{S.edit=0;S.del=0;S.i=Math.min(S.i,T.parts.length-1);draw(1)},
up:b=>{const i=+b.dataset.i;[T.parts[i-1],T.parts[i]]=[T.parts[i],T.parts[i-1]];S.cut=null;save();draw()},
cut:b=>{const i=+b.dataset.i;if(S.cut!==i&&WORDS(T.parts[i].x).length){S.cut=i;return draw()}T.parts.splice(i,1);S.cut=null;save();draw()},
add:()=>{T.parts.splice(-1,0,mk('New part'));save();draw();const x=root.querySelectorAll('[data-name]');const e=x[x.length-2];e.focus();e.select()},
del:()=>{if(!S.del){S.del=1;return draw()}E().set('present:'+T.id,null);T=null;to('home');const l=talks();if(l[0])prog(l[0]);else E().done&&E().done('present',0,4)},
mode:b=>{S.mode=b.dataset.k;draw()},run,step,
peek:()=>{S.peek=1;draw()},
pause:()=>{if(S.paused){S.t0=performance.now();S.paused=0}else{S.base=now();S.paused=1}draw()},
quit:()=>to('talk',{v:'go'}),
fix:b=>{T.runs[T.runs.length-1].fix=b.dataset.k;save();draw()},
breathe:()=>{halt();S.br=!S.br;draw();if(S.br)breathe()}};
const mk=n=>({n,q:'What will u say here?',h:'type ur idea',w:1,x:'',key:[]});

const click=e=>{const b=e.target.closest('[data-pr]');if(b&&root.contains(b)&&A[b.dataset.pr])A[b.dataset.pr](b)};
const input=e=>{const x=e.target;if(x.id=='pr-t')S.t=x.value;else if(x.id=='pr-x'){rekey(T.parts[S.i],x.value);save()}
 else if(x.id=='pr-s'){const p=T.parts[S.i];p.s={k:p.s?p.s.k:'word',v:x.value};save();root.querySelector('.pr-live').innerHTML=liveSlide()}
 else if(x.dataset.name){T.parts[+x.dataset.name].n=x.value.trim()||'Part '+(+x.dataset.name+1);save()}};
const key=e=>{if(!S||S.scr!='run'||e.target.closest('input,textarea'))return;if(e.key=='ArrowRight'||(e.key==' '&&!e.target.closest('[data-pr=pause],[data-pr=quit],[data-pr=peek]'))){e.preventDefault();if(!e.repeat&&!S.paused)step()}};

window.fwPresent={
open(el,o={}){this.close();root=el;back=o.back;S={scr:'home'};T=null;root.addEventListener('click',click);root.addEventListener('input',input);document.addEventListener('keydown',key);
 E().back=()=>{if(S.scr=='home')return false;if(S.scr=='run'||S.scr=='res')to('talk',{v:'go'});else if(S.edit||S.all){S.edit=S.all=0;draw(1)}else to('home');return true};draw()},
close(){halt();if(!root)return;root.removeEventListener('click',click);root.removeEventListener('input',input);document.removeEventListener('keydown',key);root.innerHTML='';root=null;if(E())E().back=null}};
})();
