/* Quote bank for English (ENG4U): quotes by theme or person, a quiz that comes back on later days, and your own quotes.
   Needs window.fwEng {get,set,keys,done,back}. Gives window.fwQuotes {open,close,all,load,pick}. Own quotes are only saved with fwEng.set. */
(()=>{
const HERE=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'')||'english/';
const E=()=>window.fwEng,BOOKS=['hamlet','gatsby'],B={};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let root=null,back=null,loading=null,st={tab:'hamlet',by:'theme',f:'',n:6,open:''},qz=null,form=null,sure='',view='bank',prevBack;
const load=()=>loading||(loading=Promise.all(BOOKS.map(k=>fetch(HERE+'quotes-'+k+'.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(d=>{d.quotes.forEach(q=>{q.key=k;q.book=d.book;q.author=d.author;q.cite=k==='hamlet'?q.act+'.'+q.scene:'ch. '+q.ch});B[k]=d}))).catch(e=>{loading=null;throw e}));
const mine=()=>E().keys('quotes:my-').map(k=>E().get(k,null)).filter(q=>q&&q.q&&q.id).map(q=>({...q,own:1,cite:q.where||'',themes:q.themes||[],about:q.who?[q.who]:[],easy:'',blank:autoBlank(q.q)})).sort((a,b)=>(b.at||0)-(a.at||0));
const all=()=>BOOKS.flatMap(k=>B[k]?B[k].quotes:[]).concat(mine());
/* own quotes: hide the 2 longest words */
const WORD=/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu;
function autoBlank(t){const w=[...new Set((String(t).match(WORD)||[]).filter(x=>x.length>3))];const top=w.slice().sort((a,b)=>b.length-a.length).slice(0,2);return w.filter(x=>top.includes(x))}
const inTab=(t=st.tab)=>t==='mine'?mine():(B[t]?B[t].quotes:[]).concat(mine().filter(q=>q.key===t));
const people=q=>[...new Set([q.who,...(q.about||[])])].filter(Boolean);
const shown=(s=st)=>inTab(s.tab).filter(q=>!s.f||(s.by==='theme'?q.themes.includes(s.f):people(q).includes(s.f)));
const lines=q=>esc(q.q).replace(/ \/ /g,'<br>');

/* ---------- days ---------- */
const DAY=864e5,today=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY)};
const GAP=[0,1,2,4,7,14,30],P=id=>E().get('quotes:p-'+id,null)||{l:0,due:0};
const setP=(id,l,due)=>E().set('quotes:p-'+id,{l,due,at:Date.now()});
function tell(){const a=BOOKS.flatMap(k=>B[k]?B[k].quotes:[]);E().done&&E().done('quotes',a.filter(q=>P(q.id).l>=4).length,a.length)}

/* ---------- pieces ---------- */
const X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const seg=(items,on,act)=>`<div class="qb-seg">${items.map(([v,n])=>`<button data-qb="${act}" data-v="${esc(v)}" aria-pressed="${v===on}">${esc(n)}</button>`).join('')}</div>`;
function chips(s){const L=inTab(s.tab);let it;
 if(s.by==='theme'){const T=s.tab==='mine'?BOOKS.flatMap(k=>B[k].themes):B[s.tab].themes,seen={};it=T.filter(t=>!seen[t.id]&&(seen[t.id]=1)&&L.some(q=>q.themes.includes(t.id))).map(t=>[t.id,t.name])}
 else{const c={};L.forEach(q=>people(q).forEach(p=>c[p]=(c[p]||0)+1));it=Object.keys(c).sort((a,b)=>c[b]-c[a]).map(p=>[p,p])}
 return it.length?`<div class="qb-chips" role="group" aria-label="Filter">${[['','All'],...it].map(([v,n])=>`<button data-qb="f" data-v="${esc(v)}" aria-pressed="${v===s.f}">${esc(n)}</button>`).join('')}</div>`:''}
const src=q=>[q.who,q.cite,q.own&&q.key==null?q.book:''].filter(Boolean).map(esc).join(' <i></i> ');
const tn=q=>(B[q.key]?B[q.key].themes:[]).filter(t=>q.themes.includes(t.id)).map(t=>t.name);
function row(q,o,use){return `<div class="qb-row${o?' open':''}"><button class="qb-q" data-qb="${use?'use':'open'}" data-v="${esc(q.id)}"${use?'':` aria-expanded="${!!o}"`}><span class="qb-t">${lines(q)}</span><span class="qb-s">${src(q)}${q.own?'<em>yours</em>':''}</span></button>${o?more(q):''}</div>`}
function more(q){return `<div class="qb-m">${q.easy?`<p><b>Easy words</b>${esc(q.easy)}</p>`:''}${q.shows?`<p><b>What it shows</b>${esc(q.shows)}</p>`:''}${tn(q).length?`<p><b>Themes</b>${esc(tn(q).join(', '))}</p>`:''}${q.note?`<p class="qb-n">${esc(q.note)}</p>`:''}${q.own?`<div class="qb-own"><button data-qb="edit" data-v="${esc(q.id)}">Edit</button><button data-qb="del" data-v="${esc(q.id)}">${sure===q.id?'Tap again to delete':'Delete'}</button></div>`:''}</div>`}
const list=(s,use)=>{const L=shown(s);return `<div class="qb-list">${L.slice(0,s.n).map(q=>row(q,!use&&s.open===q.id,use)).join('')||`<p class="qb-none">${s.tab==='mine'?'Quotes u add show up here. Only u can see them.':'No quotes here yet.'}</p>`}</div>${L.length>s.n?`<button class="qb-more" data-qb="more">Show more (${L.length-s.n})</button>`:''}`};
const TABS=[['hamlet','Hamlet'],['gatsby','Great Gatsby'],['mine','Mine']];

/* ---------- the bank ---------- */
function bank(){const L=shown(),d=today(),due=L.filter(q=>{const p=E().get('quotes:p-'+q.id,null);return p&&p.due<=d}).length;
 return `<h1 class="qb-h">Quote bank</h1>${seg(TABS,st.tab,'tab')}
 <div class="qb-acts"><button class="qb-btn" data-qb="quiz"${L.length?'':' disabled'}>Quiz me${due?` <small>${due} due</small>`:''}</button><button class="qb-btn soft" data-qb="add">Add a quote</button></div>
 ${inTab().length?`${seg([['theme','By theme'],['who','By person']],st.by,'by')}${chips(st)}`:''}${list(st)}`}

/* ---------- quiz ---------- */
const mix=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const low=s=>s.toLowerCase().replace(/[’‘]/g,"'");
function start(){const d=today(),L=shown().filter(q=>q.blank.length||q.who),s=L.map(q=>({q,p:E().get('quotes:p-'+q.id,null)}));
 const due=s.filter(x=>x.p&&x.p.due<=d).sort((a,b)=>a.p.due-b.p.due),fresh=s.filter(x=>!x.p),later=s.filter(x=>x.p&&x.p.due>d).sort((a,b)=>a.p.due-b.p.due);
 const pickd=due.concat(fresh,later).slice(0,5);if(!pickd.length)return;
 qz={todo:pickd.map(x=>({q:x.q,l:x.p?Math.min(x.p.l,6):0,early:!!(x.p&&x.p.due>d)})),i:0,right:0,total:pickd.length};view='quiz';ask()}
/* which question fits this quote at this level */
function kind(q,l){const pool=q.own?mine().filter(x=>x.shows):B[q.key].quotes,who=whoQ(q),sh=q.shows&&pool.filter(x=>x.id!==q.id&&x.shows!==q.shows&&!x.themes.some(t=>q.themes.includes(t))).length>1;
 const w=[q.blank.length&&'tap',who&&'who',sh&&'shows',q.blank.length&&'type',q.blank.length&&'typeall'];
 for(let k=Math.min(l,4);k>=0;k--)if(w[k])return w[k];return w.find(Boolean)}
function whoQ(q){const nar=/narrator/.test(q.to||'');const a=nar?(q.about.length===1&&q.about[0]!=='everyone'?q.about[0]:''):q.who;if(!a)return null;
 const base=q.own&&!B[q.key]?mine().map(x=>x.who):(B[q.key]||{chars:[]}).chars;
 const o=[...new Set(base)].filter(x=>x&&x!==a&&x!=='everyone'&&x!=='Denmark'&&!(q.about||[]).includes(x));return o.length>1?{a,o,t:nar?'Who is this about?':'Who said it?'}:null}
function ask(){const c=qz.todo[qz.i];if(!c){view='end';return draw()}
 const q=c.q,k=kind(q,c.l);c.k=k;c.done=null;c.hint=0;c.meet=c.l===0&&!c.again;
 if(k==='tap'){c.a=[q.blank[Math.floor(Math.random()*q.blank.length)]];const own=q.blank.map(low);let o=[...new Set((q.own&&!B[q.key]?B.hamlet:B[q.key]).quotes.filter(x=>x.id!==q.id).flatMap(x=>x.blank.map(low)))].filter(w=>!own.includes(w)&&!low(q.q).includes(w));o=mix(o).sort((x,y)=>Math.abs(x.length-c.a[0].length)-Math.abs(y.length-c.a[0].length)).slice(0,2);c.o=mix([low(c.a[0]),...o]);c.r=low(c.a[0])}
 else if(k==='type')c.a=[q.blank.slice().sort((x,y)=>y.length-x.length)[0]];
 else if(k==='typeall')c.a=q.blank.slice();
 else if(k==='who'){const w=whoQ(q);c.t=w.t;c.r=w.a;c.o=mix([w.a,...mix(w.o).slice(0,2)])}
 else{const pool=(q.own?mine().filter(x=>x.shows):B[q.key].quotes).filter(x=>x.id!==q.id&&x.shows!==q.shows&&!x.themes.some(t=>q.themes.includes(t)));c.r=q.shows;c.o=mix([q.shows,...mix(pool).slice(0,2).map(x=>x.shows)])}
 draw()}
/* spots of the hidden words, left to right, whole words only */
function spots(q,a){const S=[];for(const m of q.q.matchAll(WORD)){const i=a.findIndex((w,j)=>w===m[0]&&!S.some(s=>s.j===j));if(i>=0)S.push({at:m.index,w:m[0],j:i})}return S}
function holes(q,c){let h='',p=0;const S=spots(q,c.a),t=c.k==='tap',f=s=>esc(s).replace(/ \/ /g,'<br>');
 for(const [i,s] of S.entries()){h+=f(q.q.slice(p,s.at));h+=c.done?`<mark>${esc(s.w)}</mark>`:t?'<span class="qb-gap" aria-label="missing word"></span>':`<input class="qb-in" data-i="${i}" style="width:${Math.max(4,s.w.length+2)}ch" aria-label="missing word ${i+1}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${c.hint?esc(s.w[0]):''}" value="${esc(c.v&&c.v[i]||'')}">`;p=s.at+s.w.length}
 return h+f(q.q.slice(p))}
function far(a,b){let r=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(r[j]+1,n[j-1]+1,r[j-1]+(a[i-1]!==b[j-1]));r=n}return r[b.length]}
/* spelling slips are fine: 1 letter off from 5 letters up, 2 from 8 up */
const same=(x,w)=>{const n=s=>low(s).replace(/[^\p{L}\p{N}]/gu,'');x=n(x);w=n(w);return !!x&&far(x,w)<=(w.length>7?2:w.length>4?1:0)};
function mark(ok){const c=qz.todo[qz.i];if(c.done)return;c.done=ok?'y':'n';
 if(!c.again){if(ok){qz.right++;const l=c.early?c.l:Math.min(c.l+1,6);if(!c.early)setP(c.q.id,l,today()+GAP[l])}else{setP(c.q.id,Math.max(0,c.l-1),today()+1);qz.todo.push({q:c.q,l:c.l,again:1})}tell()}
 draw();const n=root.querySelector('[data-qb=next]');n&&n.focus({preventScroll:true});n&&n.scrollIntoView({block:'nearest'})}
function quiz(){const c=qz.todo[qz.i],q=c.q,t={tap:'Tap the missing word',type:'Type the missing word',typeall:c.a&&c.a.length>1?'Type the missing words':'Type the missing word',who:c.t,shows:'What does it show?'}[c.k];
 const bar=`<div class="qb-bar"><span>${c.again?'One more try':`${qz.i+1} of ${qz.total}`}</span><div><b style="width:${Math.min(100,100*(qz.i+(c.done?1:0))/qz.todo.length)}%"></b></div></div>`;
 if(c.meet)return bar+`<div class="qb-card"><h2>New quote</h2><p class="qb-big">${lines(q)}</p><p class="qb-s">${src(q)}</p>${q.easy||q.shows?`<p class="qb-easy">${esc(q.easy||q.shows)}</p>`:''}<button class="qb-btn" data-qb="met">Got it, quiz me</button></div>`;
 const fill=/^t/.test(c.k),typ=/^type/.test(c.k);
 return bar+`<form class="qb-card" novalidate><h2>${esc(t)}</h2><p class="qb-big">${fill?holes(q,c):lines(q)}</p>${c.k==='who'?'':`<p class="qb-s">${src(q)}</p>`}
 ${c.o?`<div class="qb-opts${c.k==='shows'?' long':''}">${c.o.map((o,i)=>`<button type="button" data-qb="opt" data-v="${i}"${c.done?' disabled':''} class="${c.done?o===c.r?'yes':i===c.got?'no':'':''}">${esc(o)}</button>`).join('')}</div>`:''}
 ${c.done?`<div class="qb-fb ${c.done}" role="status"><b>${c.done==='y'?'Yes!':c.again?'Not yet.':'Not yet, it comes back.'}</b>${q.shows&&c.k!=='shows'?` ${esc(q.shows)}`:q.easy?` ${esc(q.easy)}`:''}</div><button type="button" class="qb-btn" data-qb="next">Next</button>`
 :typ?`<div class="qb-acts"><button class="qb-btn">Check</button>${c.hint?'':'<button type="button" class="qb-btn soft" data-qb="hint">Hint</button>'}</div>`:''}</form>`}
function end(){const L=shown(),n=L.filter(q=>P(q.id).l>=4).length;return `<div class="qb-card qb-end"><h1 class="qb-h">${qz.right} of ${qz.total} right</h1><p>${qz.right<qz.total?'The missed ones come back tomorrow.':'They come back on a later day.'}</p><p class="qb-s">${n} of ${L.length} memorized</p><button class="qb-btn" data-qb="quiz">5 more</button><button class="qb-btn soft" data-qb="home">Back to quotes</button></div>`}

/* ---------- add your own ---------- */
const blankForm=()=>({key:st.tab==='mine'?'':st.tab,book:'',q:'',who:'',where:'',shows:'',themes:[]});
function add(){const f=form,k=f.key;return `<h1 class="qb-h">${f.id?'Edit quote':'Add a quote'}</h1><form class="qb-card qb-form" novalidate>
 <fieldset><legend>Book</legend>${seg([['hamlet','Hamlet'],['gatsby','Gatsby'],['','Another']],k,'fkey')}${k?'':`<input data-n="book" maxlength="80" value="${esc(f.book)}" placeholder="Book name" aria-label="Book name">`}</fieldset>
 <label>Quote<textarea data-n="q" rows="3" maxlength="500" placeholder="Copy it word for word">${esc(f.q)}</textarea></label>
 <div class="qb-two"><label>Who said it?<input data-n="who" maxlength="60" value="${esc(f.who)}"></label><label>Where?<input data-n="where" maxlength="30" value="${esc(f.where)}" placeholder="${k==='hamlet'?'3.1':'ch. 5'}"></label></div>
 <label>What does it show?<input data-n="shows" maxlength="160" value="${esc(f.shows)}"></label>
 ${k?`<fieldset><legend>Theme</legend><div class="qb-chips wrap">${B[k].themes.map(t=>`<button type="button" data-qb="ftheme" data-v="${t.id}" aria-pressed="${f.themes.includes(t.id)}">${esc(t.name)}</button>`).join('')}</div></fieldset>`:''}
 <p class="qb-err" role="alert"></p><button class="qb-btn">Save</button></form>`}
const keep=()=>{if(!form.id)E().set('quotes:draft',form.q||form.who||form.where||form.shows||form.book?form:null)};
let kt;
function save(){const f=form,q=f.q.trim().replace(/\s*\n\s*/g,' / ').replace(/\s+/g,' ');if(!q){const e=root.querySelector('.qb-err');e.textContent='Type the quote first.';root.querySelector('[data-n=q]').focus();return}
 clearTimeout(kt);const id=f.id||'my-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),v={id,q,book:f.key?B[f.key].book:f.book.trim()||'My book',who:f.who.trim(),where:f.where.trim(),shows:f.shows.trim(),themes:f.key?f.themes:[],at:f.at||Date.now(),ed:Date.now()};if(f.key)v.key=f.key;
 E().set('quotes:'+id,v);if(!f.id)E().set('quotes:draft',null);form=null;st={...st,tab:'mine',f:'',n:6,open:id};view='bank';draw(1)}

/* ---------- draw + taps ---------- */
function draw(top){if(!root)return;root.innerHTML=`<div class="qb">${({bank,quiz,end,add})[view]()}</div>`;if(top!==0&&(top||view==='quiz'&&!qz.todo[qz.i].done)){const r=root.getBoundingClientRect().top;if(r<0)root.scrollIntoView({block:'start'})}
 if(view==='quiz'){const i=root.querySelector('.qb-in');if(i&&matchMedia('(hover:hover)').matches)i.focus({preventScroll:true})}}
function refocus(b){const s=`[data-qb="${b.dataset.qb}"]`+(b.dataset.v!=null?`[data-v="${CSS.escape(b.dataset.v)}"]`:'');const n=root&&root.querySelector(s);if(n)n.focus({preventScroll:true})}
const hold=()=>{const c=root.querySelector('.qb-chips');return c?c.scrollLeft:0},put=x=>{const c=root.querySelector('.qb-chips');if(c)c.scrollLeft=x};
function tap(e){const b=e.target.closest('[data-qb]');if(!b||b.disabled||!root.contains(b))return;const a=b.dataset.qb,v=b.dataset.v;if(a!=='del'&&sure)sure='';
 if(a==='tab'){st={...st,tab:v,f:'',n:6,open:''};draw(0);refocus(b)}
 else if(a==='by'){st={...st,by:v,f:'',n:6,open:''};draw(0);refocus(b)}
 else if(a==='f'){const x=hold();st={...st,f:v,n:6,open:''};draw(0);put(x);refocus(b)}
 else if(a==='open'){const x=hold();st.open=st.open===v?'':v;draw(0);put(x);refocus(b)}
 else if(a==='more'){const x=hold(),n=st.n;st.n+=6;draw(0);put(x);const r=root.querySelectorAll('.qb-q')[n];r&&r.focus({preventScroll:true})}
 else if(a==='quiz')start();
 else if(a==='home'){view='bank';qz=null;draw(1)}
 else if(a==='met'){qz.todo[qz.i].meet=false;draw()}
 else if(a==='opt'){const c=qz.todo[qz.i];c.got=+v;mark(c.o[+v]===c.r)}
 else if(a==='hint'){const c=qz.todo[qz.i];c.hint=1;c.v=[...root.querySelectorAll('.qb-in')].map(i=>i.value);draw()}
 else if(a==='next'){qz.i++;ask()}
 else if(a==='add'){form={...blankForm(),...(E().get('quotes:draft',null)||{})};view='add';draw(1)}
 else if(a==='edit'){const q=mine().find(q=>q.id===v);if(q){form={id:q.id,key:q.key||'',book:q.key?'':q.book,q:q.q.replace(/ \/ /g,'\n'),who:q.who||'',where:q.where||'',shows:q.shows||'',themes:q.themes.slice(),at:q.at};view='add';draw(1)}}
 else if(a==='del'){if(sure!==v){sure=v;draw(0);refocus(b)}else{sure='';E().set('quotes:'+v,null);E().set('quotes:p-'+v,null);st.open='';draw(0)}}
 else if(a==='fkey'){form.key=v;form.themes=[];keep();draw(0);refocus(b)}
 else if(a==='ftheme'){form.themes=form.themes.includes(v)?form.themes.filter(t=>t!==v):form.themes.concat(v);keep();b.setAttribute('aria-pressed',form.themes.includes(v))}}
function submit(e){e.preventDefault();if(view==='add')return save();if(view!=='quiz')return;const c=qz.todo[qz.i];if(c.done||!/^type/.test(c.k))return;
 const I=[...root.querySelectorAll('.qb-in')],S=spots(c.q,c.a),empty=I.find(i=>!i.value.trim());if(empty&&I.every(i=>!i.value.trim())||empty&&document.activeElement!==empty&&!c.nudge){c.nudge=1;empty.focus();return}
 mark(I.every((x,i)=>same(x.value,S[i].w)))}
function input(e){const n=e.target.dataset.n;if(view==='add'&&n){form[n]=e.target.value;clearTimeout(kt);kt=setTimeout(()=>form&&keep(),500)}}
const goBack=()=>{if(view==='bank')return false;if(view==='add'&&form){clearTimeout(kt);keep();form=null}qz=null;view='bank';draw(1);return true};

async function open(el,o={}){if(root)close();root=el;back=o.back||null;view='bank';qz=null;form=null;el.innerHTML='<div class="qb"><p class="qb-none">Loading...</p></div>';
 el.addEventListener('click',tap);el.addEventListener('submit',submit);el.addEventListener('input',input);prevBack=E().back;E().back=goBack;
 try{await load()}catch(e){if(root===el)el.innerHTML='<div class="qb"><p class="qb-none">Quotes didn’t load. Check ur wifi and try again.</p></div>';return}
 if(root===el){draw(0);tell()}}
function close(){if(!root)return;if(form){clearTimeout(kt);keep();form=null}root.removeEventListener('click',tap);root.removeEventListener('submit',submit);root.removeEventListener('input',input);root.innerHTML='';root=null;if(E().back===goBack)E().back=null}

/* ---------- small picker for the essay builder: cb(quote) or cb(null). o.book = book title, opens on that book ---------- */
function pick(cb,o={}){const nm=low(o.book||''),bk=/hamlet/.test(nm)?'hamlet':/gatsby/.test(nm)?'gatsby':nm?'mine':st.tab;const was=document.activeElement,s={tab:bk,by:'theme',f:'',n:8};let over=false;const w=document.createElement('div');w.className='qb qb-pick';document.body.append(w);
 const oldY=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
 const fin=q=>{if(over)return;over=true;document.removeEventListener('keydown',key,true);document.documentElement.style.overflow=oldY;w.remove();if(was&&was.focus)was.focus({preventScroll:true});cb(q)};
 const key=e=>{if(e.key==='Escape'){e.stopPropagation();e.preventDefault();fin(null)}else if(e.key==='Tab'){const F=[...w.querySelectorAll('button')],a=F[0],z=F[F.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}};
 document.addEventListener('keydown',key,true);
 const paint=()=>{const c=w.querySelector('.qb-chips'),x=c?c.scrollLeft:0,l=w.querySelector('.qb-pin'),y=l?l.scrollTop:0;w.innerHTML=`<div class="qb-shade"></div><div class="qb-sheet" role="dialog" aria-modal="true" aria-label="Pick a quote"><div class="qb-top"><b>Pick a quote</b><button class="qb-x" data-qb="x" aria-label="Close">${X}</button></div><div class="qb-pin">${B.hamlet?seg(TABS,s.tab,'tab')+chips(s)+list(s,1):'<p class="qb-none">Loading...</p>'}</div></div>`;const d=w.querySelector('.qb-chips');if(d)d.scrollLeft=x;w.querySelector('.qb-pin').scrollTop=y};
 w.addEventListener('click',e=>{if(e.target.classList.contains('qb-shade'))return fin(null);const b=e.target.closest('[data-qb]');if(!b)return;const a=b.dataset.qb,v=b.dataset.v;if(a==='x')return fin(null);if(a==='use')return fin(all().find(q=>q.id===v)||null);
  if(a==='tab'){s.tab=v;s.f='';s.n=8}else if(a==='f'){s.f=v;s.n=8}else if(a==='more')s.n+=8;paint();const n=w.querySelector(`[data-qb="${a}"]`+(v!=null?`[data-v="${CSS.escape(v)}"]`:''));n&&n.focus({preventScroll:true})});
 paint();w.querySelector('.qb-x').focus();load().then(()=>over||paint(),()=>{if(!over)w.querySelector('.qb-none').textContent='Quotes didn’t load. Check ur wifi.'})}
window.fwQuotes={open,close,all,load,pick};
})();
