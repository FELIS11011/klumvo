/* English (ENG4U): the course page, the shared save, and the parts every English tool uses.
   each tool is its own file with open(el,{back,arg}) + close(). it is only fetched when someone opens it. */
(()=>{const KEY='eng-eng4u',SK='fwllisLab:eng';
/* apply.py turns a tool on when its files are there */
const ON=['shape','samples','build','read','quotes','present'];
const TOOLS=[{id:'shape',t:'Essay structure',s:'see it, order it, fill it in',g:'fwShape',c:'pink'},{id:'samples',t:'Sample essays',s:'see how one is put together',g:'fwSamples',c:'blue'},{id:'build',t:'Essay builder',s:'write urs, one box at a time',g:'fwBuild',c:'butter'},
 {id:'read',t:'Read with me',s:'the book in tiny bits',g:'fwRead',c:'lav'},{id:'quotes',t:'Quote bank',s:'save quotes, get quizzed',g:'fwQuotes',c:'green'},{id:'present',t:'Presentations',s:'plan it, make cue cards, practise',g:'fwPresent',c:'peach'}];
const live=()=>TOOLS.filter(x=>ON.includes(x.id));
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);

/* ---- shared save. one key per thing: {v:value, at:time}. the newest one wins, v null = deleted ---- */
let D={};const rd=()=>{try{D=JSON.parse(localStorage.getItem(SK))||{}}catch(e){D={}}};rd();
const wr=()=>{try{localStorage.setItem(SK,JSON.stringify(D));return true}catch(e){return false}};
const get=(k,d)=>D[k]&&D[k].v!=null?D[k].v:d;
const set=(k,v)=>{D[k]={v:v===undefined?null:v,at:Date.now()};const ok=wr();if(E.sync)E.sync();return ok};
const keys=p=>Object.keys(D).filter(k=>k.startsWith(p)&&D[k].v!=null);
const merge=d=>{let ch=false;for(const k in d||{})if(d[k]&&typeof d[k].at=='number'&&(!D[k]||d[k].at>D[k].at)){D[k]=d[k];ch=true}if(ch)wr();return ch};
/* start over: everything is marked as deleted, so another device doesn't bring it back */
const reset=()=>{for(const k in D)D[k]={v:null,at:Date.now()};wr()};
const done=(id,d,t)=>{const o=get('done:'+id);if(!o||o.d!==d||o.t!==t)set('done:'+id,{d,t})};
const pct=id=>{const o=get('done:'+id);return o&&o.t?Math.min(100,Math.round(o.d/o.t*100)):0};

/* ---- the parts of an essay. c = colour, j = its job, s = how to start it, a = other names that count ---- */
const R={
 book:{n:'Book + author',c:'butter',j:'names the book + who wrote it',s:'In [book], [author] writes about...',a:['book','author','title','the book','book and author','title and author','hook','context'],ask:['What is the book called?','Who wrote it?','What is it about, in a few words?']},
 main:{n:'Main idea',c:'pink',j:'answers the question in 1 sentence',s:'[author] shows that ... by ...',a:['thesis','main idea','the main idea','thesis statement','main point','argument'],ask:['What is ur answer to the question?','What is the book trying to show?','What 3 things prove it?']},
 point:{n:'Point',c:'blue',j:'1 small idea that helps the main idea',s:'First, ...',a:['point','topic sentence','a point','idea','claim'],ask:['What is 1 reason ur main idea is true?','Can u say it in under 15 words?']},
 proof:{n:'Proof',c:'lav',j:'a short quote from the book',s:'When ..., [name] says, “...”',a:['proof','quote','evidence','a quote','example','quotation'],ask:['Which line made u think this?','Who says it, and when?','Can u use only the best 5 to 10 words?']},
 why:{n:'Why',c:'green',j:'explains how the quote proves the point',s:'This shows that...',a:['why','explain','explanation','analysis','explain it','reason'],ask:['Which word in the quote matters most?','What does that word make u picture or feel?','So what does it prove?']},
 link:{n:'Link',c:'peach',j:'ties it back to the main idea',s:'So, ...',a:['link','connect','connection','link back','closing sentence','conclude','tie back'],ask:['How does this help ur main idea?','What should the reader remember from this part?']},
 again:{n:'Main idea again',c:'pink',j:'same main idea, new words',s:'In the end, ...',a:['main idea again','thesis again','main idea','thesis','restate thesis','restate','restated thesis','repeat main idea'],ask:['How would u tell ur main idea to a friend?','Which words can u swap?']},
 matter:{n:'Why it matters',c:'butter',j:'what readers can take from it',s:'[author] reminds us that...',a:['why it matters','so what','it matters','lesson','the lesson','message','takeaway'],ask:['Why should anyone care about this today?','What does it say about real people?']},
 both:{n:'Both books',c:'butter',j:'names both books + what they share',s:'[book] and [book2] are both about...',a:['both books','both','two books','the books','books','authors'],ask:['What are the 2 books?','What is 1 thing they share?']},
 idea:{n:'Shared idea',c:'peach',j:'the 1 thing u compare here',s:'In both books, ...',a:['shared idea','idea','shared','point','topic','same idea','common idea','topic sentence'],ask:['What will u compare here?','Is it in both books?']},
 one:{n:'Book 1',c:'blue',j:'proof from the first book',s:'In [book], ...',a:['book 1','book one','first book','book a','1','proof from book 1'],ask:['Where do u see it in the first book?','Which short quote shows it?']},
 two:{n:'Book 2',c:'lav',j:'proof from the second book',s:'In [book2], ...',a:['book 2','book two','second book','book b','2','proof from book 2'],ask:['Where do u see it in the second book?','Which short quote shows it?']},
 same:{n:'Same or different',c:'green',j:'says what the 2 quotes show together',s:'The difference is that...',a:['same or different','compare','comparison','same','different','difference','similar or different','same different'],ask:['What is the same?','What is different?','Why does that matter?']},
 happened:{n:'What happened',c:'blue',j:'a real moment, kept short',s:'Last week, I...',a:['what happened','happened','moment','the moment','event','experience','story'],ask:['What happened? 2 sentences is enough','Who was there?','How did it feel?']},
 teach:{n:'What the Church teaches',c:'lav',j:'the teaching that fits the moment',s:'The Church teaches that...',a:['what the church teaches','church teaching','the church teaches','teaching','church','teachings','catholic teaching'],ask:['Which teaching from class fits?','Is there a Bible line u learned?']},
 think:{n:'What I think',c:'pink',j:'ur own honest view',s:'I think...',a:['what i think','i think','my opinion','opinion','my view','thoughts','my thoughts','what you think'],ask:['Do u see the moment differently now?','What was hard about it?']},
 because:{n:'Why',c:'green',j:'ur reason + what u will do next',s:'This matters to me because...',a:['why','because','reason','my reason'],ask:['Why do u think that?','What will u do next time?']}};
const body=(n,s)=>({n,s,b:['point','proof','why','link']}),cmp=(n,s)=>({n,s,b:['idea','one','two','same']}),intro=x=>({n:'Intro',s:'start',b:[x,'main']}),end={n:'Ending',s:'finish',b:['again','matter']};
const K={para:{n:'One paragraph',s:'4 pieces',P:[{n:'Paragraph',s:'',b:['point','proof','why','link']}]},
 one:{n:'Essay on 1 book',s:'intro, 3 bodies, ending',P:[intro('book'),body('Body 1','ur 1st reason'),body('Body 2','ur 2nd reason'),body('Body 3','ur strongest reason, last'),end]},
 two:{n:'Compare 2 books',s:'1 shared idea per paragraph',st:{main:'Both books show that ..., but ...',matter:'Side by side, the books suggest that...'},P:[intro('both'),cmp('Body 1','shared idea 1'),cmp('Body 2','shared idea 2'),cmp('Body 3','the biggest one, last'),end]},
 reflect:{n:'Religion reflection',s:'4 pieces',P:[{n:'Reflection',s:'',b:['happened','teach','think','because']}]}};
/* how to start a part. comparing 2 books needs its own for some */
const startOf=(k,r)=>(K[k].st||{})[r]||R[r].s;
const KO=['para','one','two','reflect'];
/* a mini picture of a structure */
const mini=k=>`<span class="en-mini" aria-hidden="true">${K[k].P.map(p=>`<span>${p.b.map(r=>`<i class="c-${R[r].c}"></i>`).join('')}</span>`).join('')}</span>`;

/* ---- typed answers: small typos are fine ---- */
const nm=s=>String(s).toLowerCase().replace(/[’`]/g,"'").replace(/&|\+/g,' and ').replace(/[^a-z0-9' ]+/g,' ').replace(/^\s*(the|a|an)\s+/,'').replace(/\s+/g,' ').trim();
const lev=(a,b)=>{for(let i=0;i<a.length-1&&a.length==b.length;i++)if(a!=b&&a.slice(0,i)+a[i+1]+a[i]+a.slice(i+2)==b)return 1;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!=b[j-1]));p=q}return p[b.length]};
const hit=(v,A)=>{v=nm(v);return !!v&&A.some(a=>{a=nm(a);return v==a||(a.length>=4&&lev(v,a)<=(a.length>=8?2:1))})};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const mix=a=>{let b=shuf(a);for(let i=0;i<8&&a.length>1&&b.every((x,i)=>x===a[i]);i++)b=shuf(a);return b};

/* ---- small screens shared by the tools. they draw into el and call fin(misses) ---- */
const view=(el,h)=>{el.innerHTML=h;const t=el.querySelector('[data-top]');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}};
const goTop=()=>{scrollTo(0,0);try{parent!==window&&parent.scrollTo(0,0)}catch(_){}};
/* put things in order: tap what comes next. L = [{t,c}] in the right order. same text = same thing */
const order=(el,{h,L,fin})=>{const M=mix(L.map((x,i)=>i));let n=0,miss=0;const used=new Set();
 view(el,`<h2 data-top>${h}</h2><p class="en-s">tap what comes next</p><ol class="en-ord">${L.map((x,i)=>`<li><b>${i+1}</b><span></span></li>`).join('')}</ol><div class="en-ch">${M.map(i=>`<button class="ka-tool" data-i="${i}">${L[i].t}</button>`).join('')}</div><p class="en-say" role="status"></p>`);
 const S=[...el.querySelectorAll('.en-ord li')],say=el.querySelector('.en-say');S[0].classList.add('nx');
 el.querySelectorAll('.en-ch button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(L[i].t!==L[n].t){miss++;b.classList.remove('shk');void b.offsetWidth;b.classList.add('shk');say.textContent=L[n].h?'Not yet. Next one '+L[n].h:'Not yet. What comes before that?';return}
  used.add(i);S[n].classList.remove('nx');S[n].className='ok'+(L[n].c?' c-'+L[n].c:'');S[n].querySelector('span').innerHTML=L[n].t;b.remove();say.textContent='';n++;
  if(n<L.length){S[n].classList.add('nx');const f=el.querySelector('.en-ch button');f&&f.focus({preventScroll:true})}else{const g=document.createElement('div');g.className='en-go';g.innerHTML=`<p class="en-yes">${miss?'Got it':'Got it, no misses'}</p><button class="ka-btn">Next</button>`;el.querySelector('.en-ch').replaceWith(g);g.lastChild.focus({preventScroll:true});g.lastChild.onclick=()=>fin(miss)}})};
/* type it from memory. L = [{q,a:[...],show,c,sub}] */
const type=(el,{h,L,fin,lead=()=>''})=>{let n=0,miss=0,tr=0;const one=()=>{const x=L[n];tr=0;
  view(el,`<h2 data-top>${h}</h2>${lead(n)}<div class="en-q"><p class="en-n">${n+1} of ${L.length}</p><p class="en-qt">${x.q}</p>${x.sub?`<p class="en-s">${x.sub}</p>`:''}<form><input class="en-in" aria-label="type ur answer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="type it"><div class="en-r"><button class="ka-btn">Check</button><button class="ka-tool" type="button" data-hint>Hint</button></div></form><p class="en-say" role="status"></p></div>`);
  const f=el.querySelector('form'),i=f.querySelector('input'),say=el.querySelector('.en-say');i.focus({preventScroll:true});let ht=0,bad=0;
  const end=ok=>{if(!ok||bad)miss++;i.disabled=true;i.value=x.show;i.classList.remove('no');if(ok)i.classList.add('yes');f.querySelector('.en-r').innerHTML=`<button class="ka-btn" type="button">${n+1<L.length?'Next':'Done'}</button>`;say.innerHTML=ok?(x.y||'Yes'):`It's <b>${esc(x.show)}</b>`;const b=f.querySelector('button');b.focus({preventScroll:true});b.onclick=()=>{n++;n<L.length?one():fin(miss)}};
  f.onsubmit=e=>{e.preventDefault();if(i.disabled)return;if(!i.value.trim()){say.textContent='Type a guess, or tap Hint';return}if(hit(i.value,x.a))return end(true);bad=1;tr++;i.classList.add('no');if(tr>1)return end(false);say.textContent='Not quite. 1 more try';i.select()};
  i.oninput=()=>i.classList.remove('no');
  f.querySelector('[data-hint]').onclick=e=>{ht++;if(ht==1){say.textContent='It starts with “'+x.show.slice(0,x.show.length>5?2:1)+'”';e.target.textContent='Show me';i.focus({preventScroll:true})}else end(false)}};one()};
/* end of a quiz */
const fine=(el,{h,p,B})=>{view(el,`<div class="en-end"><h2 data-top>${h}</h2>${p?`<p class="en-s">${p}</p>`:''}<div class="en-r">${B.map((b,i)=>`<button class="${i?'ka-tool':'ka-btn'}" data-i="${i}">${b[0]}</button>`).join('')}</div></div>`);el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>B[+b.dataset.i][1]())};

/* ---- files ---- */
const got={};const css=f=>{if(document.querySelector(`link[href="${f}"]`))return;const l=document.createElement('link');l.rel='stylesheet';l.href=f;document.head.append(l)};
const load=id=>{if(!ON.includes(id))return Promise.reject(new Error('off'));if(id=='shape'||id=='samples'||id=='build')css('english/eng.css');else css('english/'+id+'.css');return got[id]=got[id]||new Promise((ok,no)=>{const s=document.createElement('script');s.src='english/'+id+'.js';s.onload=()=>ok(window[TOOLS.find(x=>x.id==id).g]);s.onerror=()=>{delete got[id];s.remove();no(new Error('load'))};document.head.append(s)})};

/* ---- the course page + opening a tool ---- */
let cur=null,tok=0;
const shut=()=>{tok++;if(cur){const c=cur;cur=null;try{c.close&&c.close()}catch(e){console.error(e)}}E.back=null};
const page=bar=>{shut();const L=live(),all=Math.round(L.reduce((a,x)=>a+pct(x.id),0)/L.length);
 return `<div class="ka en-p"><div class="ka-left"><aside class="ka-side felt"><b class="ka-st">12 English</b><small>ENG4U</small><a class="ka-sl on" href="#" data-eng=""><b>Overview</b></a>${L.map(x=>`<a class="ka-sl" href="#" data-eng="${x.id}"><b>${x.t}</b></a>`).join('')}</aside></div>
 <div class="ka-main"><section class="ka-head felt f-xe" id="ka-top"><img class="ka-mascot" src="ic/eng.webp" alt=""><div class="ka-ht"><h1>12 English</h1><span class="ka-code">ENG4U</span></div><div class="ka-race"><p class="en-bk">Hamlet + The Great Gatsby</p></div></section>
 ${L.map(x=>`<button class="ka-unit ka-card felt en-c z-${x.c}" data-eng="${x.id}"><span class="ka-uh"><span class="ka-ut"><b>${x.t}</b><small>${x.s}</small></span>${bar(pct(x.id))}</span></button>`).join('')}</div></div>`};
const screen=()=>'<div class="mt en" id="en"><p class="mt-s">loading...</p></div>';
const mount=async(id,arg)=>{shut();const me=++tok,el=document.getElementById('en');if(!el)return;try{/* the talk planner can use saved quotes */if(id=='present'&&ON.includes('quotes'))await load('quotes').catch(()=>{});const T=await load(id);if(me!=tok||!el.isConnected)return;cur=T;el.innerHTML='';T.open(el,{back:()=>E.nav&&E.nav(''),arg})}catch(e){if(e.message!='load'&&e.message!='off')console.error(e);if(me==tok&&el.isConnected)el.innerHTML='<section class="grp k en-g"><p class="mt-s">couldn\'t open it. check ur wifi and go back</p></section>'}};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-eng]');if(t){e.preventDefault();E.nav&&E.nav(t.dataset.eng);return}
 /* the back button: a tool can use it for its own pages first */
 const h=e.target.closest&&e.target.closest('.homeb');if(h&&cur&&E.back&&E.back()){e.preventDefault();e.stopImmediatePropagation();goTop()}},true);

const E=window.fwEng={KEY,get,set,keys,done,pct,merge,reset,dump:()=>D,page,screen,mount,shut,load,has:id=>ON.includes(id),go:(id,arg)=>E.nav&&E.nav(id,arg),nav:null,sync:null,back:null,
 course:()=>({key:KEY,name:'English',code:'ENG4U',grade:12,group:'English',type:'University',of:live().length,units:live().map((x,i)=>({no:i+1,title:x.t,sets:[]}))}),
 upct:no=>pct((live()[no-1]||{}).id),count:()=>live().length+' tools',
 esc,R,K,KO,startOf,mini,order,type,fine,view,goTop,shuf,hit,nm}
})();
