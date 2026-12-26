/* study hub: marking by keywords, typed blanks, matching with lines, type-or-draw answers, labelling, from-zero lessons.
   content lives in pro-<subject>-u<n>.js as PRO.unit('kin|2', {...}). the page connects through PRO.fw (set in index.html) */
(()=>{
const P=window.PRO={U:{},sets:{},fw:null,unit(k,o){P.U[k]=o;for(const d of o.sets)P.sets[d]=o}};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const plain=s=>String(s).replace(/<[^>]+>/g,'');
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
P.esc=esc;
/* short form in the unit files -> the shape the practice page uses */
P.q=q=>isN(q)?{type:'la',q:q.q,a:numF(q).map(p=>(p.l?p.l+' ':'')+'<b>'+faNice(p)+'</b>').join('<br>')+(q.y?'<br>'+q.y:''),f:numF(q),self:1}:q.t=='say'?{type:'la',q:q.q,a:q.a,r:q.r}:q.t=='type'?{type:'blank',q:q.q,a:q.a,why:q.y}:q.t=='mc'?{type:'mc',q:q.q,a:q.a,wrong:q.w,why:q.y}:q.t=='num'?{type:'num',q:q.q,a:q.a,unit:q.u,tol:q.tol==null?.02:q.tol,why:q.y}:q.t=='order'?{type:'order',q:q.q,steps:q.o,why:q.y}:{type:'match',q:q.q,m:q.m,why:q.y};

/* ---------- marking ---------- */
const SUB='₀₁₂₃₄₅₆₇₈₉';
const NUMW={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twelve:12,fifteen:15,twenty:20,thirty:30};
const norm=s=>plain(s).replace(/↑/g,' up ').replace(/↓/g,' down ').replace(/(\d)(?=(?:s|secs?|seconds?|mins?|minutes?|h|hrs?|hours?|m|ml|l|bpm|days?|weeks?|months?|atp|pairs?|bones?|degrees|deg)\b)/gi,'$1 ').toLowerCase().replace(/[₀-₉]/g,c=>SUB.indexOf(c)).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/(\d)\s*[x×*÷/=]\s*(?=[\d.])/g,'$1 ').replace(/fiber/g,'fibre').replace(/[’'`]/g,'').replace(/\(?\b([a-d])\)/g,' $1) ').replace(/[^a-z0-9.%)\s]/g,' ').replace(/\.(?!\d)/g,' ').replace(/([a-z])\.(?=\d)/g,'$1 ').replace(/\)/g,m=>m);
const toks=s=>norm(s).split(/\s+/).map(t=>/^[a-d]\)$/.test(t)?t:t.replace(/[)%]/g,'')).filter(Boolean);
const one=w=>w.length>3&&w.endsWith('s')&&!/(ss|us|is|ps)$/.test(w)?w.slice(0,-1):w;
const VOC=new Set();P.vocab=t=>toks(t).forEach(w=>w.length>4&&!/\d/.test(w)&&VOC.add(one(w)));
/* edit distance that also counts swapped neighbours as one slip */
const dist=(a,b)=>{if(Math.abs(a.length-b.length)>3)return 9;const d=[...Array(a.length+1)].map((_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}return d[a.length][b.length]};
const slack=n=>n<5?0:n<8?1:n<12?2:3;
/* 2 = right, 1 = close but could be a different word, 0 = no. key ending in * matches the start of a word */
const word=(w,k)=>{if(k[0]=='#'){const x=NUMW[w]||parseFloat(w),t=parseFloat(k.slice(1));return(NUMW[w]||/^\d*\.?\d+$/.test(w))&&Math.abs(x-t)<=Math.max(Math.abs(t)*.02,.0005)?2:0}
 const star=k.endsWith('*');if(star)k=k.slice(0,-1);w=one(w);if(!star)k=one(k);
 if(w===k||star&&w.startsWith(k))return 2;if(w.length<4||/\d/.test(w+k)||VOC.has(w))return 0;
 const v=star&&w.length>k.length?w.slice(0,k.length):w,d=star?Math.min(dist(v,k),dist(w.slice(0,k.length+1),k)):dist(w,k);if(d>slack(k.length))return 0;
 let c=2;for(const o of VOC)if(o!==k&&!(star&&o.startsWith(k))){const e=dist(w,o);if(e<d)return 0;if(e==d)c=1}return c};
/* rubric text, one per question: "any 3; @tendon,ligament; tendon>muscle to bone=muscle bone; stretches=stretch*|elastic*"
   ";" next point · "|" another way to say it · "a/b" either word · "word*" any ending · "!word" must not be there · "#5" a number · a "<" at the end = in this order
   "@a,b" + "a>..." = the point only counts when it's said about a, so swapped answers don't pass */
P.parse=r=>{const o={need:0,sub:[],p:[]};for(let s of r.split(';')){s=s.trim();if(!s)continue;let m;if(m=s.match(/^any (\d+)$/)){o.need=+m[1];continue}
 if(s[0]=='@'){o.sub=s.slice(1).split(',').map(x=>{const[n,a]=x.split(':');return{n:n.trim(),a:(a||n).split('|').map(y=>toksK(y))}});continue}
 let sc=null;if(m=s.match(/^([^=>|]+)>(.*)$/)){sc=m[1].trim();s=m[2]}const i=s.indexOf('=');const lab=(i<0?s.split('|')[0]:s.slice(0,i)).trim().replace(/\*/g,''),alts=(i<0?s:s.slice(i+1)).split('|').map(toksK);o.p.push({n:lab,sc,a:alts})}
 o.need=o.need||o.p.length;return o};
const key1=w=>w[0]=='#'?w:w.endsWith('*')?norm(w.slice(0,-1)).trim()+'*':(toks(w)[0]||'');
const toksK=s=>s.trim().split(/\s+/).map(w=>w=='<'?w:w[0]=='!'?'!'+key1(w.slice(1)):/^[^#].*\/./.test(w)?w.split('/').map(key1):key1(w)).filter(k=>k.length);
const fit=(w,k)=>Array.isArray(k)?Math.max(...k.map(x=>word(w,x))):word(w,k);
const NEG=new Set('not no never isnt doesnt dont cant cannot wont arent without none non zero neither nor'.split(' ')),neg=k=>[].concat(k).some(x=>NEG.has(x));
/* one wording against the words in O (indexes into T): [2 right, 1 unsure or spelling, 0 no; which words] */
const hitAlt=(T,alt,O)=>{const A=alt.filter(k=>k!='<'&&k[0]!='!'),ord=alt.includes('<');O=O||T.map((_,i)=>i);if(!A.length)return[0,[]];
 for(const k of alt)if(k[0]=='!'&&O.some(i=>word(T[i],k.slice(1))==2))return[0,[]];
 let m=2,from=-1;const at=[];for(const k of A){let b=0,x=-1;for(const i of O){if(at.includes(i)||ord&&i<from)continue;const r=fit(T[i],k);if(r>b){b=r;x=i}if(b==2)break}m=Math.min(m,b);if(!m)return[0,[]];at.push(x);from=x}
 if(m==2&&!A.some(neg))for(const i of at){const q=O.indexOf(i);for(const j of[q-1,q-2])if(j>=0&&O[j]>=i-2&&NEG.has(T[O[j]])&&!at.includes(O[j]))m=1}
 return[m,at]};
/* who is each word about? works on parts of the sentence, so "a is x, b is y", "x is a, y is b" and "a and b are x and y" all read right */
const FILL=new Set('is are it its the a an and or of to in on at for with that this than then means mean when while but where by as be both they them you your ur u so like just called thats which what has have does do vs versus will can would idk dunno know sure think guess remember forgot im ive really maybe something stuff thing things'.split(' '));
const about=(raw,R)=>{const T=[],cl=[];const parts=raw.replace(/\((?=[^)]*\))/g,' ').split(/(?<!\d)[,.;:\n·•](?!\d)|[;\n·•]|,\s|\.\s|\b(?:but|while|whereas|vs|then)\b|(?=\band\b)|(?=\b[a-d]\))/i);
 for(const s of parts){const t=toks(s);if(t.length)cl.push(t)}
 const subs=t=>{const o=[];t.forEach((_,i)=>{for(const s of R.sub)for(const a of s.a)if(a.every((k,j)=>t[i+j]&&fit(t[i+j],k)==2)){if(!o.length||o[o.length-1].n!=s.n||o[o.length-1].i!=i)o.push({i,n:s.n,l:a.length});return}});return o};
 /* "and" only starts a new part when both sides name someone, or the next part does */
 const C=[];for(const t of cl){const p=C[C.length-1];if(p&&t[0]=='and'&&!(subs(t).length&&subs(p).length))p.push(...t);else C.push(t.slice())}
 const own=[],ci=cl.flatMap((t,c)=>t.map(()=>c)),inh=[];let W=C.map(t=>({t,s:subs(t)}));const names=new Set(W.flatMap(x=>x.s.map(y=>y.n)));
 const bare=x=>x.t.every((w,i)=>FILL.has(w)||x.s.some(y=>i>=y.i&&i<y.i+y.l));
 /* names first, then the answers in the same order */
 let respect=null;if(names.size>1){const seen=[];let ok=true,done=false;for(const x of W)x.t.forEach((w,i)=>{const y=x.s.find(y=>y.i==i),in_=x.s.some(y=>i>=y.i&&i<y.i+y.l);if(y){if(done)ok=false;else if(!seen.includes(y.n))seen.push(y.n)}else if(!in_&&!FILL.has(w)){if(seen.length<2)ok=false;done=true}});if(ok&&done&&seen.length==names.size&&W.slice(-1)[0].s.length!=names.size-seen.length-1)respect=seen}
 /* "helps the agonist", "line = the plate fused": naming someone else in passing doesn't change who it's about */
 const turn=x=>{const o=[x.s[0]];x.s.slice(1).forEach((z,q)=>{const p=o[o.length-1];if(z.n==p.n)return;const mid=x.t.slice(p.i+p.l,z.i),nx=x.s.find(y=>y.i>z.i),aft=x.t.slice(z.i+z.l,nx?nx.i:undefined),nw=x.t[z.i+z.l];
  if(!aft.some(w=>!FILL.has(w))||mid.every(w=>FILL.has(w))&&!mid.includes('and')||x.t.slice(Math.max(p.i+p.l,z.i-3),z.i).some(w=>/^(the|a|an)$/.test(w))&&!/^(is|are|has|goes|means|does|do)$/.test(nw))return;o.push(z)});return o};
 const fwd=W.length&&!W[0].s.length;let last=null;
 W.forEach((x,c)=>{let o;const n=[...new Set(x.s.map(y=>y.n))];if(!n.length){let nx=null;for(let j=c+1;j<W.length&&!nx;j++)if(W[j].s.length)nx=W[j].s[0].n;o=x.t.map(()=>fwd?nx||last:last||nx)}
  else if(n.length==1)o=x.t.map(()=>n[0]);else{const pre=x.t.slice(0,x.s[0].i).some(w=>!FILL.has(w));o=x.t.map((_,i)=>{if(pre){const y=x.s.find(y=>y.i+y.l>i);return(y||x.s[x.s.length-1]).n}let y=x.s[0];for(const z of turn(x))if(z.i<=i)y=z;return y.n})}
  if(n.length)last=x.s[x.s.length-1].n;x.t.forEach((w,i)=>{T.push(w);own.push(o[i]);inh.push(!n.length)})});
 return{T,own,ci,cn:cl.length,inh,names,respect}};
P.mark=(text,rub)=>{const R=typeof rub=='string'?P.parse(rub):rub,B=about(plain(text).replace(/\bi (?:do ?n[o'’]?t|can ?n[o'’]?t|dont|cant)(?: really| even)? (?:know|remember|think|get it|recall)\b/gi,' '),R),{T,own}=B;
 const best=(p,O)=>{let b=[0,[]];for(const a of p.a){const h=hitAlt(T,a,O);if(h[0]>b[0])b=h}return b},all=T.map((_,i)=>i),scope=n=>B.names.has(n)?all.filter(i=>own[i]==n):all.filter(i=>B.inh[i]);
 const useOwn=R.sub.length&&B.names.size&&!B.respect;
 let hs=R.p.map(p=>best(p,p.sc&&useOwn?scope(p.sc):null));
 /* nobody named: the points have to come in the order of the question (or in the order the names were listed) */
 if(R.sub.length>1&&!B.names.size&&B.cn==R.sub.length){hs=R.p.map(p=>best(p,p.sc?all.filter(i=>B.ci[i]==R.sub.findIndex(s=>s.n==p.sc)):null))}
 else if(R.sub.length&&!useOwn){const seq=B.respect||R.sub.map(s=>s.n);let from=-1,flip=false;for(const n of seq){let end=from;R.p.forEach((p,i)=>{if(p.sc!=n)return;const h=best(p,all.filter(x=>x>from));if(!h[0]&&hs[i][0])flip=true;hs[i]=h[0]?h:[hs[i][0]?1:0,[]];if(h[0])end=Math.max(end,...h[1])});from=end}if(flip&&R.sub.length==2)hs=hs.map((h,i)=>R.p[i].sc&&h[0]==2?[1,h[1]]:h)}
 /* "both are ..." says the same thing about everyone, so it can't be one of a pair */
 if(R.sub.length>1&&/^\W*(?:they(?:'?re| are)? )?(?:both|all)\b(?! or)/i.test(plain(text)))hs=hs.map((h,i)=>R.p[i].sc&&h[0]==2?[1,h[1]]:h);
 const used=new Set(hs.flatMap(h=>h[0]==2?h[1]:[])),inSub=i=>R.sub.some(s=>s.a.some(a=>a.some(k=>fit(T[i],k)==2)));
 const spare=O=>O.filter(i=>!used.has(i)&&!FILL.has(T[i])&&!NEG.has(T[i])&&!inSub(i));
 /* not found: is it clearly something else, or just worded in a way i don't know? */
 const sure=hs.map((h,i)=>{if(h[0])return h[0];const p=R.p[i];if(p.a.every(a=>a.some(k=>k[0]=='#')))return 0;const O=p.sc&&useOwn?scope(p.sc):all,x=spare(O);if(!x.length)return 0;
  if(p.sc&&useOwn&&R.p.some(q=>q.sc&&q.sc!=p.sc&&best(q,O)[0]==2&&!R.p.some(z=>z.sc==p.sc&&best(z,O)[0]==2)))return 0;
  const near=p.a.concat(toksK(p.n)).flat(3).filter(k=>k!='<'&&k[0]!='!'&&k[0]!='#'&&!FILL.has(k)&&!neg(k));if(x.some(j=>near.some(k=>word(T[j],k)==2)))return 1;
  return x.some(j=>T[j].length>2&&!/\d/.test(T[j])&&!VOC.has(one(T[j])))?1:0});
 const hit=sure.map(h=>h==2);return{hit,close:sure.map(h=>h==1),got:Math.min(R.need,hit.filter(Boolean).length),need:R.need,p:R.p}};
/* one typed word or phrase against "answer|other name" */
P.blank=(v,a)=>{if(!toks(v).length)return 0;let b=0;for(const x of a.split('|')){const k=toksK(x),r=hitAlt(toks(v),k)[0];b=Math.max(b,r)}
 const extra=toks(v).length-Math.max(...a.split('|').map(x=>toksK(x).length));return extra>4?0:b};
/* no scheme written: build one from the model answer */
const STOP=new Set('the and for with that this from into its are was has have than then when what which your you not but all any can one two get gets like more most very they them their there about also each same both only just such between during while where make makes made does will around over under after before being because'.split(' '));
const cont=s=>toks(s.replace(/\([^)]*\)/g,'')).filter(w=>/^\d/.test(w)||w.length>2&&!STOP.has(w));
P.auto=a=>{a=plain(a).replace(/&nbsp;/g,' ');let S=a.split(/ · |; | → |\. (?=[A-Z])/).map(x=>x.trim()).filter(Boolean);if(S.length==1)S=a.split(/, /).map(x=>x.trim()).filter(Boolean);
 const eq=S.filter(x=>/ = /.test(x)).length>1&&!/\d\s*[×÷+−]/.test(a);const sub=[],p=[];for(const s of S){let sc=null,b=s;if(eq&&/ = /.test(s)){const[l,...r]=s.split(' = ');sc=l;b=r.join(' ');const c=cont(l);if(c.length)sub.push({n:l,a:[c.map(w=>w)]});else sc=null}
  const c=cont(b);if(!c.length)continue;const w=c.map(x=>/^\d/.test(x)?'#'+x.replace(/[^\d.]/g,''):x.length>6?x.slice(0,Math.max(5,Math.ceil(x.length*.7)))+'*':x);p.push({n:s,sc,a:[],w,min:Math.max(1,Math.ceil(w.length*.5))})}
 return{need:p.length,sub,p,auto:1}};
/* backup when a question has no scheme yet: each point needs half of its own words */
const mark0=P.mark;P.mark=(t,r)=>{if(typeof r=='string'||!r.auto)return mark0(t,r);const pick=(L,n)=>n<=1?L.map(x=>[x]):L.flatMap((x,i)=>pick(L.slice(i+1),n-1).map(y=>[x,...y])),W=r.p.map(p=>({...p,a:pick(p.w.slice(0,7),Math.min(p.min,3))}));return mark0(t,{...r,p:W})};

/* ---------- type or draw an answer ---------- */
const LA={};/* key -> {mode,text,ink,h,res} */
const PEN=['#2b2f55','#c24f62','#2f7fb5'];
const ic={undo:'M9 7 4 12l5 5M4 12h10a6 6 0 0 1 0 12h-2',er:'M4 17 14 7l6 6-9 9H8zM11 10l6 6'};
/* q: {q,a,r (scheme),m (marks)} */
P.la=(key,q)=>{const s0=LA[key];if(s0&&s0.wake){delete s0.wake;if(s0.res){const R=q.r?P.parse(q.r):P.auto(q.a);if(s0.mode=='t'&&s0.text&&!s0.tap&&!s0.fin)s0.res=P.mark(s0.text,q.r||P.auto(q.a));else if(s0.res.hit.length==R.p.length)s0.res={...s0.res,need:R.need,p:R.p};else s0.res=null}}const s=LA[key]||(LA[key]={mode:q.f?'f':q.draw?'d':'t',fv:[],fr:[],text:'',ink:[],h:320,pen:0,res:null});s.q=q;if(s.mode=='f'&&!q.f)s.mode='t';return `<div class="la" data-la="${esc(key)}">${laIn(key)}</div>`};
/* hand the answers over for saving, and take them back. drawings are rounded so they stay small */
P.keepOut=pre=>{const o={la:{},mw:{}},has=k=>pre.some(x=>k.startsWith(x));for(const k in LA)if(has(k)){const{q,old,res,wake,fl,ink,...s}=LA[k];o.la[k]={...s,ink:ink.map(t=>({c:t.c,p:t.p.map(a=>[+a[0].toFixed(4),Math.round(a[1]*10)/10,Math.round(a[2]*10)/10])})),res:res&&{hit:res.hit,close:res.close}}}
 for(const k in MW)if(has(k)){const{q,...s}=MW[k];o.mw[k]=s}return JSON.parse(JSON.stringify(o))};
P.keepIn=o=>{for(const k in o.la||{})LA[k]={...o.la[k],wake:1};for(const k in o.mw||{})MW[k]=o.mw[k]};
P.laState=k=>LA[k];P.laHand=k=>{const s=LA[k];if(!s||s.res||s.fin)return;const q=s.q;if(s.mode=='f'){q.f.forEach((p,i)=>s.fr[i]=(s.fv[i]||'').trim()?FA.check(p,s.fv[i],q.q):null);s.fin=q.f.every((p,i)=>s.fr[i]&&s.fr[i].ok)?'ok':'no'}else if(q.r){laMark(s);if(s.mode=='d')s.res={...s.res,hit:s.res.p.map(()=>false),close:s.res.p.map(()=>false)}}else if(q.f&&s.mode=='t'){const v=s.text.trim()?FA.free(q.f,s.text,q.q):false;s.tm=1;s.fin=v?'ok':'no'}else s.fin='no'};
/* what they answered, in words, for the mistake book */
P.laSay=k=>{const s=LA[k];if(!s)return '';const f=(s.fv||[]).filter(v=>v&&v.trim()).join(', '),t=(s.text||'').trim().slice(0,400);return s.mode=='d'&&s.ink.length?'ur drawing':esc(s.mode=='f'?f||t:t||f)};P.mwGet=k=>MW[k];P.laReset=pre=>{for(const k in LA)if(k.startsWith(pre))delete LA[k]};
/* final answer only: work it out on paper, type what u got (reading + marking lives in ans.js) */
const KEYS={m:['√','π','^','±','≤','≥','∞','∪'],p:['×10^','°','²','μ']};
const faBox=(key,s)=>{const F=s.q.f,all=s.fin,sd=s.q.d||P.fw.st.d||'',math=key.includes('math')||sd.startsWith('math')||F.some(p=>'fsi'.includes(p.k)||p.o=='x'),sym=math?KEYS.m:F.some(p=>p.u)&&/^phys/.test(sd)?KEYS.p:null;
 return `<div class="fa"><p class="fa-t">Do it on paper, then type what u got.</p>${F.map((p,i)=>{const r=s.fr[i],ok=r&&r.ok;return `<label class="fa-l"><span>${p.l||(F.length>1?'':'final answer')}</span><span class="mt-n"><input type="text" class="fa-i${r?ok?' yes':r.unread?'':' no':''}" data-fi="${i}" value="${esc(s.fv[i]||'')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${p.u?'number + unit':p.k=='s'?'like 2, −3':p.k=='i'?'like x > 2':p.k=='p'?'like (2, 5)':'ur answer'}"${ok||all?' disabled':''}></span><small role="status">${r?ok?r.t||'yep':r.t||'':''}</small></label>`}).join('')}${sym&&!all?`<div class="fa-k" role="group" aria-label="symbols">${sym.map(c=>`<button class="la-ib" data-fk="${c}">${c}</button>`).join('')}</div>`:''}
 ${all?'':`<div class="mt-row la-go"><button class="ka-btn" data-fc="1">Check it</button><button class="ka-btn ghost" data-fs="1">Show the steps</button></div>`}<p class="mt-hint la-h" role="status"></p>${all?faSteps(s):''}</div>`};
/* the right answer of one box, written nicely */
const faNice=p=>{let v=String(p.v);if(p.k=='w'){v=v.split('|')[0];return esc(/pi\//.test(v)?v.replace(/pi(?![a-z])/g,'π'):v)}if(p.k=='f')v=v.split('|')[0];if(p.k=='p')v='('+v.replace(/^\(|\)$/g,'')+')';
 v=esc(v.replace(/\s*\*\s*/g,'*').replace(/<=/g,'≤').replace(/>=/g,'≥').replace(/!=/g,'≠').replace(/(?<![a-z])sqrt\(([\w.]+)\)/g,'√$1').replace(/(?<![a-z])sqrt(?=[\w(])/g,'√').replace(/(?<![a-z])pi(?![a-z])/g,'π').replace(/\binf(inity)?\b/g,'∞').replace(/-/g,'−').replace(/^([^a-z]*\d)e(−?\d+)$/,'$1×10^$2').replace(/,(?=\S)/g,', '));
 /* +(11)x and +(−6) read badly, 1/3x too */
 v=v.replace(/\+\(([\d.]+)\)(?!\^)/g,'+$1').replace(/\+\(−([\d.]+)\)(?!\^)/g,'−$1');if(p.k=='f')v=v.replace(/(^|[+−(])1(?=[a-zπ])/g,'$1').replace(/(^|[+−(=]\s*)(\d+\/\d+)\*?(?=[a-zπ√])/g,'$1($2)');
 /* a power is one bracket, one number or one letter */
 v=v.replace(/\^(?:\(((?:[^()]|\((?:[^()]|\([^()]*\))*\))*)\)|(−?(?:\d+(?:\.\d+)?|[a-zπ])))/g,(_,a,b)=>'<sup>'+(a??b).replace(/\*(?=[\d.])/g,'·').replace(/\*/g,'')+'</sup>');
 /* 5*4 needs a sign between, 5*x does not */
 v=v.replace(/\*(?=10<sup>)/g,' × ').replace(/\*(?=[\d.])/g,' · ').replace(/([a-zπ])\*(?=(?:sin|cos|tan|sec|csc|cot|log|ln)\b)/g,'$1 ').replace(/\*/g,'');
 return v+(p.u?' '+esc(p.u):'')};
const faSteps=s=>{const q=s.q,no=(s.mode=='f'||s.tm)&&s.fin=='no'&&!!q.f;return `<div class="la-r fa-r">${s.fin=='ok'?`<p class="la-s"><b>${q.f&&q.f.length>1?'All right':'Right'}</b></p>`:no?`<p class="la-s"><b>${s.tm||s.fr.some(r=>r)?'Not quite':'Answer'}</b></p>`:''}${no?`<p class="fa-c">${q.f.map((p,i)=>`<span>${p.l?`<small>${p.l}</small> `:''}<b>${faNice(p)}</b></span>`).join('')}</p><p class="fa-h">Steps</p>`:`<p class="fa-h">${s.mode=='f'?'Compare with ur paper':'Compare with urs'}</p>`}<div>${P.fw.mfix(String(q.a))}</div>${no&&(s.tm||(s.fv||[]).some(v=>v&&v.trim()))?`<div class="mk mk-x" data-fa="1">${flagIn({s:s.flag})}</div>`:''}${s.fin=='self'?'<div class="mt-row"><button class="ka-btn" data-fg="ok">got it</button><button class="ka-btn ghost" data-fg="no">missed it</button></div>':''}</div>`};
const faDone=(el,s,how)=>{s.fin=how;if(how!='self'&&s.q.r&&!s.res){const R=P.parse(s.q.r);s.res={hit:R.p.map(()=>how=='ok'),close:R.p.map(()=>false),need:R.need,p:R.p};const f=P.fw.onMark;if(f)f(el.dataset.la,laScore(s),el);s.res=null;s.fw=1}
 if(s.q.self&&how!='self'&&P.fw.onMark)P.fw.onMark(el.dataset.la,laScore(s),el);if(how!='self'&&P.fw.onFinal)P.fw.onFinal(el.dataset.la,how=='ok')};
const faGo=el=>{const s=LA[el.dataset.la];el.querySelectorAll('.fa-i').forEach(i=>s.fv[+i.dataset.fi]=i.value);if(!s.fv.some(v=>v&&v.trim())){el.querySelector('.la-h').textContent='type ur answer first';return}
 s.q.f.forEach((p,i)=>{if(!(s.fr[i]&&s.fr[i].ok))s.fr[i]=(s.fv[i]||'').trim()?FA.check(p,s.fv[i],s.q.q):null});const ok=s.q.f.every((p,i)=>s.fr[i]&&s.fr[i].ok);
 /* couldn't be read at all: that is a typing thing, not a miss */
 if(s.fr.some(r=>r&&r.unread)){el=again(el);const n=el.querySelector('.fa-i:not(:disabled)');if(n)n.focus({preventScroll:true});return}
 /* one check, then it is right or missed, with the answer and the steps */
 faDone(el,s,ok?'ok':'no');again(el)};
/* typed as normal text: mark it. only ask them to compare when it can't be read */
const faText=(el,s)=>{const v=s.q.f?FA.free(s.q.f,s.text,s.q.q):null;s.tm=v==null?0:1;faDone(el,s,v==null?'self':v?'ok':'no')};
const laMark=s=>{s.tap=0;s.res=P.mark(s.text,s.q.r||P.auto(s.q.a));s.hit0=s.res.hit.slice();s.flag=''};
/* the page may have been drawn again, so find the box by its key */
const again=el=>{const k=el.dataset.la,n=el.isConnected?el:document.querySelector(`.la[data-la="${CSS.escape(k)}"]`);if(n){n.innerHTML=laIn(k);wire(n)}return n||el};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-fc],[data-fs],[data-fg],[data-fk]');if(!b)return;const el=b.closest('.la');if(!el)return;const s=LA[el.dataset.la],D=b.dataset;
 if(D.fk){let i=el.querySelector('.fa-i:focus')||el.querySelector(`.fa-i[data-fi="${s.fl||0}"]`);if(!i||i.disabled)i=el.querySelector('.fa-i:not(:disabled)');if(!i)return;const a=i.selectionStart,z=i.selectionEnd;i.setRangeText(D.fk,a,z,'end');i.focus({preventScroll:true});s.fv[+i.dataset.fi]=i.value}
 else if(D.fc)faGo(el);else if(D.fs){el.querySelectorAll('.fa-i').forEach(i=>s.fv[+i.dataset.fi]=i.value);faDone(el,s,'no');again(el)}else{s.fin=null;faDone(el,s,D.fg);again(el)}});
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('[data-fk]'))e.preventDefault()});
document.addEventListener('focusin',e=>{if(e.target.classList&&e.target.classList.contains('fa-i')){const s=LA[e.target.closest('.la').dataset.la];if(s)s.fl=+e.target.dataset.fi;if(innerWidth<=700)keysTo(e.target)}});
const keysTo=i=>{const k=i.closest('.fa').querySelector('.fa-k'),l=i.closest('.fa-l');if(!k||!l||l.nextElementSibling===k)return;const y=i.getBoundingClientRect().top;l.after(k);const d=i.getBoundingClientRect().top-y;if(d)try{(parent!==window?parent:window).scrollBy({top:d*scale(),behavior:'instant'})}catch(_){}};
document.addEventListener('input',e=>{if(e.target.classList&&e.target.classList.contains('fa-i')){const s=LA[e.target.closest('.la').dataset.la];if(s)s.fv[+e.target.dataset.fi]=e.target.value;e.target.classList.remove('no')}});
document.addEventListener('keydown',e=>{const i=e.target;if(e.key!='Enter'||e.isComposing||!i.classList||!i.classList.contains('fa-i'))return;e.preventDefault();const el=i.closest('.la'),L=[...el.querySelectorAll('.fa-i:not(:disabled)')],n=L.find(x=>!x.value.trim());if(n)n.focus();else faGo(el)});
const FLIP='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 9c5-6 16-7 21-1M26.500 2.500V8.500H20.500"/><rect x="8" y="13.500" width="16" height="14" rx="3.500" fill="#fff"/><path d="M12.500 20.500h7"/></svg>';
/* the flip button shows the answer any time, before or after typing. not marked yet = they say if they had it */
const laFlip=s=>`<div class="la-r la-fp"><div class="la-an">${P.fw.mfix(String(s.q.a))}</div>${s.res?'':'<div class="mt-row"><button class="ka-btn" data-fz="1">got it</button><button class="ka-btn ghost" data-fz="0">missed it</button></div>'}</div>`;
const laIn=key=>{const s=LA[key],q=s.q,R=s.res,self=(q.f||q.self)&&!q.r;
 const box=s.mode=='t'?`<textarea class="la-t" rows="3" aria-label="ur answer" placeholder="type ur answer"${R?' readonly':''}>${esc(s.text)}</textarea>`
 :`<div class="la-d"><div class="la-tools">${PEN.map((c,i)=>`<button class="la-pen${s.pen==i?' on':''}" data-lp="${i}" aria-label="${['navy','red','blue'][i]} pen" style="--c:${c}"></button>`).join('')}<button class="la-ib${s.pen=='e'?' on':''}" data-lp="e">eraser</button><button class="la-ib" data-lu="1">undo</button><button class="la-ib" data-lc="1">clear</button><button class="la-ib" data-lh="1">more room</button><button class="la-ib${finger=='1'?' on':''}" data-lf="1" aria-pressed="${finger=='1'}"${finger==null?' hidden':''}>draw with finger</button></div><canvas class="la-c" style="height:${s.h}px" aria-label="drawing space"></canvas>${MAC?`<button class="la-nd" data-ln="1">not drawing?</button><p class="la-in" hidden></p>`:''}</div>`;
 const lock=R||s.fin?' disabled':'';return `<div class="la-tabs" role="group" aria-label="how to answer">${q.f?`<button class="la-tab${s.mode=='f'?' on':''}" ${lock} data-lm="f" aria-pressed="${s.mode=='f'}">Final answer</button>`:''}<button class="la-tab${s.mode=='t'?' on':''}" ${lock} data-lm="t" aria-pressed="${s.mode=='t'}">Type</button><button class="la-tab${s.mode=='d'?' on':''}" ${lock} data-lm="d" aria-pressed="${s.mode=='d'}">Draw</button><button class="la-fl${s.flip||s.fin?' on':''}" data-fl="1" aria-label="${s.flip||s.fin?'hide the answer':'show the answer'}" aria-pressed="${!!(s.flip||s.fin)}">${FLIP}</button></div>${s.mode=='f'?faBox(key,s):box+(self?(s.fin?faSteps(s):'<div class="mt-row la-go"><button class="ka-btn" data-lk="1">'+'Check it'+'</button></div><p class="mt-hint la-h" role="status"></p>'):`
 ${R?'':'<div class="mt-row la-go"><button class="ka-btn" data-lk="1">Mark it</button></div>'}<p class="mt-hint la-h" role="status"></p>${s.flip?laFlip(s):''}${R?laRes(s):''}`)}`};
const laRes=s=>MARKER.view(s.res,{text:s.text,m:s.q.m,model:s.flip?'':P.fw.mfix(String(s.q.a)),drawn:s.mode=='d',flag:s.flag});
/* "marked wrong?" is one tap: it sends the answer with no name, and the mark goes up. nothing to type */
const FL={};P.flagBox=(k,row)=>{const f=FL[k]=FL[k]||{};if(row)f.row=row;return `<div class="mk mk-x" data-fk0="${esc(k)}">${flagIn(f)}</div>`};
const flagIn=f=>f.s?'':'<p class="mk-f"><button type="button" data-mf="1">Marked wrong?</button><small>one tap sends it, no name</small></p>';
/* the little pop-up. it sits on the outer page when there is one, so it is always on screen */
const sent=()=>{const t='sent, ty <img src="PAW" alt="">';try{if(parent!==window&&parent.fwFloat){parent.fwFloat.pop(t.replace('PAW','m/paw.webp'));return}}catch(_){}let e=document.querySelector('.fwpop');if(!e){e=document.createElement('div');e.className='fwpop';e.setAttribute('role','status');document.body.append(e)}e.innerHTML=t.replace('PAW','../m/paw.webp');e.classList.add('in');clearTimeout(sent.t);sent.t=setTimeout(()=>e.classList.remove('in'),2000)};
P.flagReset=()=>{for(const k in FL)delete FL[k]};
/* a plain right or wrong answer, in the same shape as a typed one */
P.sent=()=>sent();P.faNice=p=>faNice(p);P.flat=(q,right,said,ok)=>MARKER.row('flag',q,said,{p:[{n:right}],hit:[!!ok],close:[false],need:1},[!ok],P.fw.code());
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-mf]');if(!b)return;const x=b.closest('.mk-x'),el=b.closest('.la'),s=el&&LA[el.dataset.la];
 if(x&&x.dataset.fa){if(!s||s.flag)return;const q=s.q,k=el.dataset.la;s.flag='off';P.fw.flag(P.flat({...q,subject:P.sjOf(q.d||P.fw.st.d)},q.f.map(p=>(p.l?p.l+': ':'')+p.v+(p.u?' '+p.u:'')).join('; '),s.tm?s.text:s.fv.filter(Boolean).join('; '),0));x.innerHTML='<p class="mt-v y">counted as right</p>';const m=q.m||1;if(P.fw.onMark)P.fw.onMark(k,[m,m],el);s.fg=1;sent();return}
 if(x){const f=FL[x.dataset.fk0];if(!f||f.s)return;P.fw.flag(f.row);f.s='sent';x.innerHTML='';if(P.fw.onFlag)P.fw.onFlag(x,f);sent();return}
 if(!s||!s.res||s.flag)return;const was=s.hit0||s.res.hit.slice();
 /* no idea was fixed by hand: trust them and count it */
 if(s.res.hit.every((h,i)=>h==was[i]))s.res.hit=s.res.hit.map(()=>true);s.hit0=was;
 P.fw.flag(MARKER.row('flag',{...s.q,subject:P.sjOf(s.q.d||P.fw.st.d)},s.mode=='d'?'(drawn)':s.text,{...s.res,hit:was},s.res.hit,P.fw.code()));s.flag='off';laDraw(el);sent()});
const laScore=s=>{if(!s.res&&s.q&&s.q.self&&(s.fin=='ok'||s.fin=='no'))return[s.fin=='ok'?s.q.m||1:0,s.q.m||1];if(!s.res)return null;const m=s.q.m||s.res.need;return[Math.round(Math.min(s.res.need,s.res.hit.filter(Boolean).length)/s.res.need*m*2)/2,m]};P.laScore=k=>LA[k]?LA[k].fg?[1,1]:laScore(LA[k]):null;
const laDraw=el=>{const k=el.dataset.la,s=LA[k];el.innerHTML=laIn(k);wire(el);const f=P.fw&&P.fw.onMark;if(s.res&&f)f(k,laScore(s),el)};
const paint=(c,s)=>{const w=c.clientWidth,h=s.h,r=Math.min(3,devicePixelRatio||1);if(!w)return;if(c.width!=Math.round(w*r)||c.height!=Math.round(h*r)){c.width=Math.round(w*r);c.height=Math.round(h*r)}const g=c.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);g.lineCap=g.lineJoin='round';
 for(const k of s.ink)seg(g,k,w,1)};
const seg=(g,k,w,from)=>{g.globalCompositeOperation=k.c=='e'?'destination-out':'source-over';g.strokeStyle=k.c=='e'?'#000':PEN[k.c];const p=k.p;for(let i=Math.max(1,from);i<p.length||i==1;i++){const a=p[i-1],b=p[i]||a;g.lineWidth=k.c=='e'?30:2+3.6*(b[2]||.4);g.beginPath();g.moveTo(a[0]*w,a[1]);g.lineTo(b[0]*w+.01,b[1]);g.stroke();if(i>=p.length)break}};
/* Drawing goes by the input that arrives, never by the device. Touch Macs are the odd one: a quick finger drag reaches the page
   as SCROLLING, and only hold-then-move becomes a mouse drag. So the box also draws from scroll steps when they come from a finger. */
const scale=()=>{try{return frameElement?frameElement.getBoundingClientRect().width/innerWidth||1:1}catch(_){return 1}};
let penAt=0;const MAC=/Mac/.test(navigator.platform||navigator.userAgent),LAST={x:null,y:null},SEEN={touch:0,pen:0,mouse:0,scroll:0,last:''};
let finger=null;try{finger=localStorage.getItem('fwFinger')}catch(_){}const setFinger=v=>{finger=v;try{localStorage.setItem('fwFinger',v)}catch(_){}};
{const mv=e=>{if(e.pointerType!='touch'){LAST.x=e.screenX;LAST.y=e.screenY}};addEventListener('pointermove',mv,true);addEventListener('pointerdown',mv,true);try{if(parent!==window){parent.addEventListener('pointermove',mv,true);parent.addEventListener('pointerdown',mv,true)}}catch(_){}}
const wire=root=>{root.querySelectorAll('.la-c').forEach(c=>{const s=LA[c.closest('.la').dataset.la];requestAnimationFrame(()=>paint(c,s));let k=null,id=null;
 const pt=(x,y,w)=>{const r=c.getBoundingClientRect();return[(x-r.left)/r.width,(y-r.top)*s.h/r.height,w]},at=e=>pt(e.clientX,e.clientY,e.pointerType=='pen'?e.pressure||.4:.4);
 const saw=(t,n)=>{SEEN[t]++;SEEN.last=n||t;const o=c.closest('.la-d').querySelector('.la-in');if(o&&!o.hidden)o.textContent=`box feels: finger ${SEEN.touch}, pencil ${SEEN.pen}, mouse ${SEEN.mouse}, scroll ${SEEN.scroll}. last: ${SEEN.last}`};
 /* hold + drag draws. on a trackpad or mouse a plain click also starts a line: move, then click again to stop */
 let free=false,x0=0,y0=0,far=0,held=false;const say=t=>{const h=c.closest('.la').querySelector('.la-h');if(h)h.textContent=t};
 const end=()=>{id=null;k=null;if(free){free=false;c.classList.remove('free');say('')}};
 const add=e=>{const n=k.p.length,l=e.getCoalescedEvents?e.getCoalescedEvents():[];(l.length?l:[e]).forEach(v=>k.p.push(at(v)));seg(c.getContext('2d'),k,c.clientWidth,n)};
 const go=(p)=>{k={c:s.pen,p:[p]};s.ink.push(k);paint(c,s)};
 c.onpointerdown=e=>{saw(SEEN[e.pointerType]==null?'mouse':e.pointerType,e.pointerType+' down');wEnd();if(e.pointerType=='pen')penAt=Date.now();
  if(free){e.preventDefault();if(e.pointerType=='mouse'){add(e);end();return}end()}
  /* a hand resting on the glass while the pencil is writing is not a line */
  if(e.pointerType=='touch'&&Date.now()-penAt<900)return;if(id!==null){if(e.pointerType=='touch')return;end()}
  e.preventDefault();id=e.pointerId;x0=e.clientX;y0=e.clientY;far=0;held=!!(e.buttons&3);try{c.setPointerCapture(id)}catch(_){}go(at(e))};
 c.onpointermove=e=>{if(e.pointerType=='pen')penAt=Date.now();if(e.pointerId!==id||!k)return;if(e.pointerType=='mouse'&&!free&&held&&!(e.buttons&3)){end();return}far=Math.max(far,Math.hypot(e.clientX-x0,e.clientY-y0));add(e)};
 c.onpointerup=e=>{if(e.pointerId!==id||free)return;if(e.pointerType=='mouse'&&far<5&&e.button==0&&finger!='1'){free=true;c.classList.add('free');say('Drawing. Click again to stop.');return}end()};
 c.onpointercancel=e=>{if(e.pointerId===id){SEEN.last='cancelled';end()}};c.onpointerleave=e=>{if(free&&e.pointerId===id)end()};c.ondragstart=c.oncontextmenu=e=>e.preventDefault();
 /* some browsers scroll anyway unless the first touch is stopped here */
 for(const t of['touchstart','touchmove'])c.addEventListener(t,e=>{if(e.cancelable&&e.touches.length<2)e.preventDefault()},{passive:false});
 /* finger sent as scrolling */
 let W=null;const wEnd=()=>{if(W){clearTimeout(W.t);W=null;k=null}};
 const glide=()=>{const D=W.d,n=D.length;if(n<7)return false;const L=D.slice(-7);if(L[0][2]<3)return false;for(let i=1;i<7;i++){const a=L[i-1],b=L[i];if(b[2]>a[2]*1.001||b[2]<a[2]*.6)return false;if((a[0]*b[0]+a[1]*b[1])<.985*a[2]*b[2])return false}return L[6][2]<L[0][2]*.93};
 c.addEventListener('wheel',e=>{if(e.ctrlKey||!MAC||e.deltaMode)return;const now=e.timeStamp;saw('scroll','scroll '+Math.round(e.deltaX)+','+Math.round(e.deltaY)+' at '+Math.round(e.clientX)+','+Math.round(e.clientY));
  if(!W){const jump=LAST.x!=null&&Math.hypot(e.screenX-LAST.x,e.screenY-LAST.y)>14;if(finger==null&&jump)setFinger('1');const b=c.closest('.la-d').querySelector('[data-lf]');if(b){b.hidden=false;b.classList.toggle('on',finger=='1');b.setAttribute('aria-pressed',finger=='1')}
   if(finger!='1')return;if(id!==null)end();W={x:e.clientX,y:e.clientY,ex:e.clientX,ey:e.clientY,d:[],off:false};go(pt(W.x,W.y,.4))}
  e.preventDefault();clearTimeout(W.t);W.t=setTimeout(wEnd,140);const f=scale(),dx=-e.deltaX/f,dy=-e.deltaY/f,m=Math.hypot(dx,dy);if(!m)return;
  /* after a flick the Mac keeps sending smaller and smaller steps: that part is not the finger */
  if(W.off){const l=W.d[W.d.length-1];if(m>l[2]*1.6&&m>4||(dx*l[0]+dy*l[1])<.5*m*l[2]&&m>2){W=null;return}W.d.push([dx,dy,m]);return}
  W.d.push([dx,dy,m]);if(Math.hypot(e.clientX-W.ex,e.clientY-W.ey)>.5){W.x=e.clientX;W.y=e.clientY;W.ex=e.clientX;W.ey=e.clientY}else{W.x+=dx;W.y+=dy}
  if(!k)return;if(glide()){W.off=true;k.p.length=Math.max(2,k.p.length-6);k=null;paint(c,s);return}k.p.push(pt(W.x,W.y,.4));seg(c.getContext('2d'),k,c.clientWidth,k.p.length-1)},{passive:false})});
 root.querySelectorAll('.la-t').forEach(t=>grow(t));root.querySelectorAll('.mw').forEach(mwLines);root.querySelectorAll('[data-sim]').forEach(simOn)};
const grow=t=>{t.style.height='auto';t.style.height=Math.max(96,t.scrollHeight+4)+'px'};
P.wire=()=>{const a=document.getElementById('app');if(a)wire(a)};
addEventListener('resize',()=>{document.querySelectorAll('.la-c').forEach(c=>paint(c,LA[c.closest('.la').dataset.la]));document.querySelectorAll('.mw').forEach(mwLines)});
document.addEventListener('input',e=>{const t=e.target;if(t.classList&&t.classList.contains('la-t')){LA[t.closest('.la').dataset.la].text=t.value;grow(t)}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.la button');if(!b)return;const el=b.closest('.la'),s=LA[el.dataset.la],D=b.dataset,c=el.querySelector('.la-c');
 if(D.fl){hintDone('flip');if((s.q.f||s.q.self)&&!s.q.r){if(!s.fin){el.querySelectorAll('.fa-i').forEach(i=>s.fv[+i.dataset.fi]=i.value);if(s.mode=='f'&&s.fv.some(v=>v&&v.trim())){s.q.f.forEach((p,i)=>{if(!(s.fr[i]&&s.fr[i].ok))s.fr[i]=(s.fv[i]||'').trim()?FA.check(p,s.fv[i],s.q.q):null});faDone(el,s,s.q.f.every((p,i)=>s.fr[i]&&s.fr[i].ok)?'ok':'no')}else if(s.mode=='t'&&toks(s.text).length)faText(el,s);else{if(s.mode=='f')s.mode='t';faDone(el,s,'self')}}else if(s.fin=='self')s.fin=null}else{if(!s.flip&&!s.res&&s.mode=='t'&&toks(s.text).length)laMark(s);s.flip=!s.flip}laDraw(el);const n=el.querySelector('.la-fp,.fa-r');if(n)n.classList.add('flin');const z=el.querySelector('.la-fl');if(z)z.focus({preventScroll:true})}
 else if(D.fz!=null){const R=s.q.r?P.parse(s.q.r):P.auto(s.q.a),y=D.fz=='1';s.res={hit:R.p.map(()=>y),close:R.p.map(()=>false),need:R.need,p:R.p};s.tap=1;laDraw(el)}
 else if(D.lm){s.mode=D.lm;s.res=null;laDraw(el)}else if(D.lp!=null){s.pen=D.lp=='e'?'e':+D.lp;el.querySelectorAll('[data-lp]').forEach(x=>x.classList.toggle('on',x===b))}
 else if(D.lu){s.ink.pop();paint(c,s)}else if(D.ln){el.querySelector('.la-in').hidden=false;b.hidden=true;const f=el.querySelector('[data-lf]');f.hidden=false;if(finger!='1'){setFinger('1');f.classList.add('on');f.setAttribute('aria-pressed',true)}el.querySelector('.la-in').textContent='Finger drawing is on now. Try again in the box. Still nothing? Send a screenshot of this line.'}else if(D.lf){setFinger(finger=='1'?'0':'1');b.classList.toggle('on',finger=='1');b.setAttribute('aria-pressed',finger=='1')}else if(D.lc){s.old=s.ink;s.ink=[];paint(c,s)}else if(D.lh){s.h+=220;c.style.height=s.h+'px';paint(c,s)}
 else if(D.lk){const h=el.querySelector('.la-h');if(s.mode=='t'){if(toks(s.text).length<1){h.textContent='type something first, even a guess counts';return}if((s.q.f||s.q.self)&&!s.q.r){faText(el,s);laDraw(el);return}laMark(s)}
  else{if(!s.ink.length){h.textContent='draw something first, even a guess counts';return}if((s.q.f||s.q.self)&&!s.q.r){faDone(el,s,'self');laDraw(el);return}const R=s.q.r?P.parse(s.q.r):P.auto(s.q.a);s.res={hit:R.p.map(()=>false),close:R.p.map(()=>false),need:R.need,p:R.p}}laDraw(el)}
 else if(D.lt!=null){const i=+D.lt;s.hit0=s.hit0||s.res.hit.slice();s.res.hit[i]=!s.res.hit[i];s.res.close[i]=false;s.tap=1;laDraw(el);const n=el.querySelector(`[data-lt="${i}"]`);if(n)n.focus({preventScroll:true})}});

/* ---------- first time hints: one small arrow with 2 or 3 words. gone after any tap, never shown again ---------- */
const HINT=[['save','.pwk','saves by itself'],['flip','.la-fl','flip it'],['lab','.dgty.tp .tb','tap a box'],['zoom','.dgty:not(.tp) .zbt','zoom here'],['paw','.paws .paw:last-child:not(.cur)','jump to any one']];let hintNow=null;
const hintSeen=()=>P.fw.hints();const hintDone=id=>{const h=hintSeen();if(!h[id]){h[id]=1;P.fw.hints(h)}if(hintNow&&hintNow.id==id){hintNow.el.remove();hintNow=null}};
P.hint=()=>{if(hintNow&&hintNow.el.isConnected)return;hintNow=null;const seen=hintSeen(),day=P.hintAt||0;if(Date.now()-day<8000&&P.hintLast)return;
 for(const[id,sel,txt]of HINT){if(seen[id])continue;const t=document.querySelector(sel);if(!t||!t.offsetWidth)continue;if(id=='flip'){const x=t.closest('.la').querySelector('.la-t');if(x&&x.value)continue}const r=t.getBoundingClientRect(),b=document.getElementById('app'),z=b.getBoundingClientRect(),k=z.width/b.offsetWidth||1,left=r.left-z.left>z.width/2;
  const e=document.createElement('div');e.className='hnt'+(left?' l':'');e.setAttribute('role','note');e.innerHTML=`<b>${txt}</b><svg viewBox="0 0 60 44" aria-hidden="true"><path d="M6 36C22 38 40 32 50 12"/><path d="M38 15 51 8l4 14"/></svg>`;b.append(e);if(id=='save'&&innerWidth<=700){/* phones: sit in the row, so it never covers words */e.classList.add('in');t.append(e);hintNow={id,el:e};return}
  if(id=='flip'&&innerWidth<=700){e.classList.add('side','up');e.querySelector('svg').innerHTML='<path d="M4 14C20 6 36 8 47 28"/><path d="M34 22 48 31l6-15"/>';e.style.cssText='left:0;top:0;animation:none';const g=e.getBoundingClientRect();e.style.left=r.right-g.width-g.left-6+'px';e.style.top=r.top-g.height-g.top-1+'px';hintNow={id,el:e};return}
  /* the page can be zoomed, so measure how far one px really goes */e.style.cssText='left:0;top:0;animation:none';const m0=e.getBoundingClientRect();e.style.cssText='left:100px;top:0;animation:none';const u=(e.getBoundingClientRect().left-m0.left)/100||1;
  const x=r.left+r.width/2;e.style.cssText=`left:${(left?x-m0.width-m0.left+4:x-m0.left-4)/u}px;top:${(r.bottom-m0.top+4)/u}px`;/* keep it on the page */const e1=e.getBoundingClientRect(),lim=Math.min(z.right,document.documentElement.clientWidth)-6,o=Math.max(0,e1.right-lim)||Math.min(0,e1.left-Math.max(z.left,0)-2);if(o)e.style.left=parseFloat(e.style.left)-o/u+'px';if(id=='zoom'){/* next to the buttons, never on top of a box to type in */e.classList.add('side');e.querySelector('svg').innerHTML='<path d="M4 24C20 30 36 30 52 22"/><path d="M40 14 53 21l-9 12"/>';const g=e.getBoundingClientRect();e.style.left=parseFloat(e.style.left)+(r.left-6-g.right)/u+'px';e.style.top=parseFloat(e.style.top)+(r.top+r.height/2-g.top-g.height/2)/u+'px'}hintNow={id,el:e};return}};
document.addEventListener('pointerdown',()=>{if(hintNow){const id=hintNow.id;P.hintAt=Date.now();P.hintLast=id;hintDone(id)}},true);

/* ---------- typed blanks ---------- */
/* keep = where the typed word is remembered until it's checked */
P.bl=(key,a,cls,keep)=>`<span class="bl"><input class="bl-i ${cls||''}" data-bl="${esc(key)}" data-ans="${esc(a)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="ur answer"${keep?` data-keep="${esc(keep)}~" value="${esc((LA[keep+'~']||{}).text||'')}"`:''} size="${Math.min(18,Math.max(8,a.split('|')[0].length+2))}"><button class="ka-mini bl-b" data-blc="1">check</button><span class="bl-m" role="status"></span></span>`;
P.sjOf=d=>String(d||'').split(/[|#]/)[0].replace(/-u\d+\w*$/,'');
const blFlag=(w,v,q)=>{const i=w.querySelector('input');if(!v||!v.trim()||w.querySelector('.mk-x'))return;const box=w.closest('li,.mt-q,.x-b,p,.grp')||w,tx=box.cloneNode(true);tx.querySelectorAll('.bl').forEach(b=>b.replaceWith('____'));const t=document.createElement('span');t.className='bl-f';const k='bl:'+i.dataset.bl+':'+i.dataset.ans;t.innerHTML=P.flagBox(k,P.flat({q:tx.textContent.trim().slice(0,400),subject:P.sjOf(P.fw.st.d||P.fw.st.k),m:1},i.dataset.ans.split('|')[0],v,0));FL[k].bl=i.dataset.bl;/* the full stop stays with the word, before the button */const n=w.nextSibling,c=n&&n.nodeType==3&&n.data.match(/^\s*[.,;:!?)]+/);if(c){n.data=n.data.slice(c[0].length);w.append(c[0].trim())}w.append(t.firstChild)};
P.blShow=(w,v,ok)=>{if(!ok)blFlag(w,v);const i=w.querySelector('input'),m=w.querySelector('.bl-m');i.value=v;i.disabled=true;i.classList.add(ok?'yes':'no');w.querySelector('button').hidden=true;m.innerHTML=ok?'yep':`it's <b>${esc(i.dataset.ans.split('|')[0])}</b>`};
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.keep;if(k)LA[k]={mode:'t',fv:[],fr:[],text:e.target.value,ink:[],h:0,pen:0,res:null}});
const blGo=w=>{const i=w.querySelector('input'),m=w.querySelector('.bl-m');if(i.disabled)return;const r=P.blank(i.value,i.dataset.ans);if(!i.value.trim()){m.textContent='type it first';return}
 if(r==1&&!i.dataset.near){i.dataset.near=1;m.textContent='so close, check the spelling';return}
 const ok=r==2;i.disabled=true;i.classList.add(ok?'yes':'no');w.querySelector('button').hidden=true;m.innerHTML=ok?'yep':`it's <b>${esc(i.dataset.ans.split('|')[0])}</b>`;if(!ok)blFlag(w,i.value);if(P.fw.onBlank)P.fw.onBlank(i.dataset.bl,ok,w)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-blc]');if(b)blGo(b.closest('.bl'))});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.classList&&e.target.classList.contains('bl-i')){e.preventDefault();blGo(e.target.closest('.bl'))}});

/* ---------- matching: join the pairs with thread ---------- */
const MW={},THR=['#6f78b8','#c98a55','#8f79c0','#4f93b8','#c0697a','#b89a3a','#5f7f9f','#a86a9c','#7d8a55','#9a6a5a'];
P.mw=(key,pairs)=>{const s=MW[key]||(MW[key]={p:{},o:shuf(pairs.map((_,i)=>i)),done:0,sel:null});s.q=pairs;return `<div class="mw" data-mw="${esc(key)}">${mwIn(s)}</div>`};
P.mwReset=pre=>{for(const k in MW)if(k.startsWith(pre))delete MW[k]};
const mwIn=s=>{const N=s.q.length,full=Object.keys(s.p).length==N,col=(x,sd,i,t)=>{const j=sd=='l'?s.p[i]:+Object.keys(s.p).find(k=>s.p[k]==i),on=j!=null&&!isNaN(j),good=s.done&&sd=='l'&&s.q[s.p[i]][1]===s.q[i][1],l=sd=='l'?i:j;
  return `<button class="mw-i ${sd}${on?' on':''}${s.sel==sd+i?' sel':''}${s.done&&sd=='l'?good?' yes':' no':''}" data-${sd}="${i}"${on?` style="--t:${THR[l%THR.length]}"`:''}${s.done?' disabled':''}><span>${t}${s.done&&sd=='l'&&!good?`<small>${s.q[i][1]}</small>`:''}</span><i class="kn"></i></button>`};
 const ok=s.q.filter((q,i)=>s.p[i]!=null&&s.q[s.p[i]][1]===q[1]).length;
 return `<div class="mw-g"><svg class="mw-s" aria-hidden="true"></svg><div class="mw-c">${s.q.map((q,i)=>col(q,'l',i,q[0])).join('')}</div><div class="mw-c r">${s.o.map(i=>col(0,'r',i,s.q[i][1])).join('')}</div></div>
 <div class="mt-row">${s.done?`<p class="mt-v ${ok==N?'y':'n'}" role="status">${s.fg?'counted as right':`${ok} of ${N} right`}</p>${ok<N&&!s.fg?`<div class="mk mk-x" data-fm="1">${flagIn({})}</div>`:''}`:`<button class="ka-btn" data-mwk="1"${full?'':' disabled'}>${full?'Check':`${Object.keys(s.p).length} of ${N} joined`}</button>`}</div>`};
const mwDraw=el=>{el.innerHTML=mwIn(MW[el.dataset.mw]);mwLines(el);if(innerWidth<=700)requestAnimationFrame(()=>mwLines(el))};
function mwLines(el,live){const s=MW[el.dataset.mw],g=el.querySelector('.mw-g'),v=el.querySelector('svg');if(!g||!g.clientWidth)return;if(innerWidth<=700&&!live){g.classList.remove('tight');if(g.scrollWidth>g.clientWidth+1)g.classList.add('tight')}const R=g.getBoundingClientRect(),z=g.clientWidth/R.width;v.setAttribute('viewBox',`0 0 ${g.clientWidth} ${g.clientHeight}`);
 const at=n=>{const r=n.querySelector('.kn').getBoundingClientRect();return[(r.left+r.width/2-R.left)*z,(r.top+r.height/2-R.top)*z]};
 const ln=(a,b,c,bad)=>{const m=(a[0]+b[0])/2,d=`M${a[0]} ${a[1]}C${m} ${a[1]} ${m} ${b[1]} ${b[0]} ${b[1]}`;return `<path d="${d}" stroke="rgba(60,50,90,.22)" stroke-width="7" transform="translate(0 2)"/><path d="${d}" stroke="${bad?'#c0697a':c}" stroke-width="5.5" stroke-dasharray="${bad?'3 11':'13 6'}"/>`};
 let h='';for(const l in s.p){const a=el.querySelector(`[data-l="${l}"]`),b=el.querySelector(`[data-r="${s.p[l]}"]`);if(a&&b)h+=ln(at(a),at(b),THR[l%THR.length],s.done&&s.q[s.p[l]][1]!==s.q[l][1])}
 if(live)h+=ln(at(live.n),[(live.x-R.left)*z,(live.y-R.top)*z],'#8c94c4');v.innerHTML=h}
const join=(s,a,b)=>{if(a[0]==b[0])return false;const l=+(a[0]=='l'?a:b).slice(1),r=+(a[0]=='r'?a:b).slice(1);for(const k in s.p)if(s.p[k]==r)delete s.p[k];s.p[l]=r;return true};
const idOf=n=>n.dataset.l!=null?'l'+n.dataset.l:'r'+n.dataset.r;
let drag=null;
document.addEventListener('pointerdown',e=>{const n=e.target.closest&&e.target.closest('.mw-i');if(!n||n.disabled||e.button>0)return;drag={n,el:n.closest('.mw'),x0:e.clientX,y0:e.clientY,id:e.pointerId,mv:0};if(n.hasPointerCapture&&n.hasPointerCapture(e.pointerId))n.releasePointerCapture(e.pointerId)});
document.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;if(!drag.mv&&Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<8)return;drag.mv=1;drag.el.classList.add('drag');mwLines(drag.el,{n:drag.n,x:e.clientX,y:e.clientY})});
const drop=e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;d.el.classList.remove('drag');const s=MW[d.el.dataset.mw];if(!s||!d.el.isConnected)return;
 if(d.mv){const t=e.type=='pointerup'&&document.elementFromPoint(e.clientX,e.clientY),n=t&&t.closest&&t.closest('.mw-i');if(n&&n.closest('.mw')===d.el&&join(s,idOf(d.n),idOf(n)))s.sel=null;d.el.dataset.skip=Date.now();mwDraw(d.el)}};
document.addEventListener('pointerup',drop);document.addEventListener('pointercancel',drop);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.mw button');if(!b)return;const el=b.closest('.mw'),s=MW[el.dataset.mw];
 if(b.dataset.mf){if(s.fg)return;const miss=s.q.map((q,i)=>i).filter(i=>s.q[s.p[i]][1]!==s.q[i][1]);s.fg=1;P.fw.flag(MARKER.row('flag',{q:'Match: '+s.q.map(q=>q[0]).join(', '),subject:P.sjOf(P.fw.st.d||P.fw.st.k),m:s.q.length},miss.map(i=>s.q[i][0]+' = '+s.q[s.p[i]][1]).join('; '),{p:miss.map(i=>({n:s.q[i][0]+' = '+s.q[i][1]})),hit:miss.map(()=>false),close:miss.map(()=>false),need:miss.length},miss.map(()=>true),P.fw.code()));mwDraw(el);if(P.fw.onMatchFlag)P.fw.onMatchFlag(el.dataset.mw,miss,el);sent();return}
 if(b.dataset.mwk){s.done=1;mwDraw(el);const f=P.fw.onMatch;if(f)f(el.dataset.mw,s.q.map((q,i)=>s.q[s.p[i]][1]===q[1]),el);return}
 if(Date.now()-(+el.dataset.skip||0)<250)return;const id=idOf(b);if(s.done)return;if(s.sel&&s.sel!=id&&join(s,s.sel,id))s.sel=null;else s.sel=s.sel==id?null:id;mwDraw(el);const k=el.querySelector(id[0]=='l'?`[data-l="${id.slice(1)}"]`:`[data-r="${id.slice(1)}"]`);if(k)k.focus({preventScroll:true})});

/* ---------- labelling ---------- */
const OPT=new Set('bone muscle valve process cavity joint tendon body of the and major first'.split(' ').slice(0,6)),ALT={'bicuspid (mitral) valve':'mitral','cancellous (spongy) bone':'spongy|trabecular','diaphysis (shaft)':'shaft','body (shaft)':'shaft|body|diaphysis','thin filament (actin)':'actin|thin filament','thick filament (myosin)':'myosin|thick filament','muscle bundle (fascicle)':'fascicle|bundle','acetylcholine (ach)':'ach','acl':'anterior cruciate','pcl':'posterior cruciate','lcl (lateral collateral ligament)':'lateral collateral','mcl (medial collateral ligament)':'medial collateral','sa node':'sinoatrial|pacemaker','av node':'atrioventricular','bundle of his (av bundle)':'his|av bundle','frontal plane':'coronal','glenoid cavity':'glenoid','calcaneus':'heel bone|heel','calcaneus (heel)':'heel','phalanges':'phalanx','patellar ligament':'patellar tendon','bicipital groove':'intertubercular','true ribs (1–7)':'true','axial skeleton':'axial','appendicular skeleton':'appendicular','sternocleidomastoid':'scm','pericardium (outer)':'outer pericardium|pericardium','pericardium (inner)':'inner pericardium|pericardium','joint cavity (filled with synovial fluid)':'joint cavity|synovial cavity|synovial fluid','anterior superior iliac spine':'asis','anterior inferior iliac spine':'aiis','posterior superior iliac spine':'psis','posterior inferior iliac spine':'piis','anterior talofibular ligament':'atfl','clavicle':'collarbone','scapula':'shoulder blade','patella':'kneecap','larynx':'voice box','trachea':'windpipe'};
P.lab=(d,i)=>{const t=d.sp[i][5],main=x=>x.replace(/\s*\([^)]*\)/g,'').replace(/\+/g,' ').trim(),ms=d.sp.map(p=>p[5]),same=ms.some(x=>x!==t&&main(x).toLowerCase()===main(t).toLowerCase());
 const out=[same?t.replace(/[()]/g,''):main(t)];const c=toks(main(t)).filter(w=>!OPT.has(w));
 if(!same&&c.length&&!ms.some(x=>x!==t&&(y=>c.every(w=>y.includes(w)))(toks(x))))out.push(c.join(' '));const a=ALT[t.toLowerCase()];if(a)out.push(a);return out.join('|')};
/* right name, and not the full name of a different part in the same picture */
P.labOk=(d,i,v)=>{const T=toks(v).join(' '),t=d.sp[i][5];if(d.sp.some(p=>p[5]!==t&&toks(p[5]).join(' ')===T&&toks(t).join(' ')!==T)&&!P.lab(d,i).split('|').some(a=>toks(a).join(' ')===T))return 0;return P.blank(v,P.lab(d,i))};
/* compare what was typed: capitals, spaces, hyphens and accents do not matter. long names may have a slip or two, unless it is closer to another label */
const sq=t=>norm(t).replace(/&amp;|[&+]/g,' and ').split(/[^a-z0-9]+/).filter(w=>w&&w!='and'&&w!='the').join('');
const names=p=>[p[5],...(p[6]||[])].map(sq);
P.labHit=(d,i,v)=>{const t=sq(v);if(!t)return 0;const p=d.sp[i],A=names(p);if(A.includes(t))return 1;const O=d.sp.filter(q=>q[5]!==p[5]).flatMap(names);if(O.includes(t)||p[7])return 0;
 let b=9;for(const a of A){const n=a.length,e=dist(t,a);if(e<=(n>=10?2:n>=6?1:0))b=Math.min(b,e)}if(b<9)return O.some(o=>dist(t,o)<=b)?0:1;
 return P.labOk(d,i,v)==2?1:0};
/* Label it. first every diagram as a numbered picture, then one diagram with two ways to do it: type it, or tap to show.
   the boxes on the picture are the text boxes. one real input moves from box to box, so the iPad keyboard stays open */
/* where the boxes sit, in % of the whole frame. m = room added around the picture, s = box size, b = box corner + its line, f = text size */
const labG=d=>d._g||(d._g=(()=>{const[l,t,r,b]=d.m,W=d.w+l+r,H=d.h+t+b;return{l,t,W,H,w:d.s[0]/W*100,h:d.s[1]/H*100,at:d.b.map(q=>[(q[0]+l)/W*100,(q[1]+t)/H*100])}})());
/* biggest size, up to the size all boxes share, that lets the words fit in the box */
const labFs=(d,t)=>{for(let k=1;k>.45;k-=.06){const f=d.f*k,n=Math.floor((d.s[0]-f*.9)/(f*.56));let L=1,c=0,ok=1;for(const w of String(t).replace(/-/g,'- ').split(/\s+/)){if(w.length>n)ok=0;if(c&&c+1+w.length>n){L++;c=w.length}else c+=(c?1:0)+w.length}if(ok&&L*f*1.14+f*.3<=d.s[1])return f/labG(d).W*100}return d.f*.45/labG(d).W*100};
const nm=t=>esc(String(t).replace(/&amp;/g,'&'));
const labBox=(d,p,k,st)=>{const g=labG(d),tap=st.mode=='tap',v=(st.v||{})[k]||'',r=!tap&&st.res?st.res[k]:null;let c='',t='',say='empty';
 if(tap){if((st.o||{})[k]){c=' has';t=p[5];say=p[5]}else say='tap to show'}
 else if(r==null){if(v){c=' has';t=v;say=v}}
 else if(r){c=' yes';t=p[5];say='right, '+p[5]}
 else{const pk=(st.pk||{})[k];c=' no'+(pk?' pk':'');t=pk?(v?'“'+v+'”':'left empty'):p[5];say=pk?'u typed '+(v||'nothing'):'wrong, it is '+p[5]}
 t=t.replace(/&amp;/g,'&');return `<button type="button" class="tb${c}" data-tb="${k}" aria-label="number ${p[4]}, ${esc(say.replace(/&amp;/g,'&'))}" style="left:${g.at[k][0].toFixed(2)}%;top:${g.at[k][1].toFixed(2)}%;width:${g.w.toFixed(2)}%;height:${g.h.toFixed(2)}%">${t?`<span style="font-size:${labFs(d,t).toFixed(3)}cqw">${esc(t)}</span>`:`<i>${p[4]}</i>`}</button>`};
const labPic=(d,alt)=>{const g=labG(d);return `<span class="dgv" style="inset:auto;left:${g.l/g.W*100}%;top:${g.t/g.H*100}%;width:${d.w/g.W*100}%;height:${d.h/g.H*100}%"><img src="dg/${d.id}.webp" alt="${alt}"></span>
 <svg class="tbl" preserveAspectRatio="none" viewBox="${-g.l} ${-g.t} ${g.W} ${g.H}" aria-hidden="true">${d.sp.map((p,i)=>`<rect x="${p[0]*d.w/100-5}" y="${p[1]*d.h/100-5}" width="${p[2]*d.w/100+10}" height="${p[3]*d.h/100+10}" fill="#${(d.c||[])[i]||'fff'}"/>`).join('')}${d.b.map(q=>{let s='';for(let z=2;z<q.length;z+=4)s+=`M${q[z]} ${q[z+1]}L${q[z+2]} ${q[z+3]}`;return s?`<path d="${s}" fill="none" stroke="#3a3f66" stroke-width="${(d.f/9).toFixed(1)}" stroke-linecap="round"/>`:''}).join('')}</svg>`};
P.labState=d=>{const p=P.fw.prog['lab|'+d.id]||{};return p.pf?'ok':p.prac?'miss':''};
/* every diagram of the unit, in order, numbered */
P.labPick=L=>{const F=P.fw,G=[...new Set(L.map(x=>x.g))],pdf=[...new Set(L.map(x=>x.pdf))];
 return F.top()+`<div class="mt sp3 dgp"><div class="mt-h"><div><h1>Label it</h1></div></div>${G.map(g=>`${g?`<h2 class="lab-g">${g}</h2>`:''}<div class="dgs">${L.map((x,n)=>x.g!=g?'':F.dgCard(x,n,'labo')).join('')}</div>`).join('')}
 <div class="mt-row mt-foot">${pdf.map(p=>{const f=/-flow$/.test(p),D=pdf.filter(x=>!/-flow$/.test(x)),w=f?'flowcharts':'diagrams'+(D.length>1?' '+(D.indexOf(p)+1):'');return `<a class="ka-btn ghost" download="${F.unitT()} ${w}.pdf" href="dg/${p}.pdf">Print${pdf.length>1?' '+w:''}</a>`}).join('')}</div></div>`};
P.labScr=()=>{const F=P.fw,st=F.st,L=F.dg();if(!L)return F.top()+'<div class="mt sp3"><p class="mt-s" id="dgload">loading…</p></div>';
 const ix=L.findIndex(x=>x.id==(st.id||st.want));if(ix<0)return P.labPick(L);const d=L[ix];st.id=d.id;
 if(!st.mode){let m;try{m=localStorage.getItem('fwLab')}catch(_){}st.mode=m=='tap'?'tap':'type'}
 if(!st.v){const w=!st.fresh&&P.wakeLab&&P.wakeLab(st.id,d.sp);st.v={};if(w)Object.assign(st,w)}
 const N=d.sp.length,tap=st.mode=='tap',R=!tap&&st.res,ok=R?Object.values(R).filter(Boolean).length:0,g=labG(d),nx=L[(ix+1)%L.length],all=tap&&d.sp.every((_,i)=>(st.o||{})[i]);
 return F.top()+`<div class="mt sp3 dgp lab1"><div class="mt-h"><div><h1><i class="lab-n">${ix+1}</i>${F.dgTitle(d)}</h1></div>
 <div class="la-tabs lab-m" role="group" aria-label="how to do it"><button class="la-tab${tap?'':' on'}" data-labm="type" aria-pressed="${!tap}">Type it</button><button class="la-tab${tap?' on':''}" data-labm="tap" aria-pressed="${tap}">Tap to show</button></div></div>
 <div class="dgw dgty${tap?' tp':''}"><div class="dgi" data-fs="${(d.f/g.W).toFixed(4)}" style="aspect-ratio:${g.W}/${g.H}">${labPic(d,F.dgTitle(d)+', numbers only')}${d.sp.map((p,k)=>labBox(d,p,k,st)).join('')}${R||tap?'':'<textarea id="labi" class="tbi" rows="1" enterkeyhint="next" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" hidden></textarea>'}</div></div>
 <div class="lab-r"><p class="lab-h" role="status">${R?`<b>${ok} of ${N} right</b>${ok<N?'<span>tap a pink one to see what u typed</span>':''}`:''}</p>${R&&ok<N&&d.sp.some((p,i)=>!R[i]&&(st.v||{})[i])?'<div class="mk mk-x">'+(st.fg?'':flagIn({}).replace('data-mf','data-lbf'))+'</div>':''}<div class="mt-row">${tap?`<button class="ka-btn ghost" data-laball="${all?0:1}">${all?'Hide all':'Show all'}</button>`:R?`${ok<N?'<button class="ka-btn" data-labfix="1">Fix my misses</button>':'<button class="ka-btn ghost" data-labr="1">Do it again</button>'}`:'<button class="ka-btn" data-labck="1">Check</button>'}</div></div>
 <div class="mt-row mt-foot lab-f2"><button class="ka-btn ghost" data-labo="">All diagrams</button>${L.length>1?`<button class="ka-btn ghost" data-labo="${nx.id}">Next: ${F.dgTitle(nx)}</button>`:''}</div></div>`};
const labD=()=>{const F=P.fw;return F.st.screen=='lab'&&F.dg()&&F.dg().find(x=>x.id==F.st.id)};
/* keep the box in the part of the screen the keyboard does not cover */
const labSee=el=>{try{let W=window,top=0,k=1;if(parent!==window){W=parent;const f=frameElement.getBoundingClientRect();top=f.top;k=f.width/innerWidth}const vv=W.visualViewport,H=vv?vv.height:W.innerHeight,o=vv?vv.offsetTop:0,r=el.getBoundingClientRect(),y=top+(r.top+r.height/2)*k;if(y<o+90||y>o+H-80)W.scrollBy({top:y-o-H*.45,behavior:'smooth'})}catch(_){el.scrollIntoView({block:'center'})}};
const labK=()=>{try{return frameElement.getBoundingClientRect().width/innerWidth||1}catch(_){return 1}};
const labFit=(d,k)=>{const i=document.getElementById('labi');if(!i)return;const g=labG(d),w=i.parentNode.offsetWidth,f=Math.max(labFs(d,i.value||'x')*w/100,Math.min(16/labK(),d.f/g.W*w));
 i.style.cssText=`left:${g.at[k][0]}%;top:${g.at[k][1]}%;width:${g.w}%;height:${g.h}%;font-size:${f.toFixed(1)}px!important;padding-top:0!important`;const h=i.offsetHeight;i.style.height='0px';const c=i.scrollHeight;i.style.height=g.h+'%';i.style.setProperty('padding-top',Math.max(0,(h-c)/2)+'px','important')};
const labSave=()=>{const d=labD(),st=P.fw.st,i=document.getElementById('labi');if(!d||!i||i.hidden||st.cur==null)return;const v=i.value.replace(/\s+/g,' ').trim(),k=st.cur;if(v)st.v[k]=v;else delete st.v[k];const b=document.querySelector(`[data-tb="${k}"]`);if(b){const t=document.createElement('div');t.innerHTML=labBox(d,d.sp[k],k,st);b.replaceWith(t.firstChild)}};
const labTo=k=>{const d=labD(),st=P.fw.st,i=document.getElementById('labi');if(!d||!i)return;labSave();st.cur=k;const p=d.sp[k],g=labG(d),z=i.closest('.zf');
 i.hidden=false;i.value=st.v[k]||'';i.setAttribute('aria-label','name of number '+p[4]);i.placeholder=p[4];
 if(z&&z.zTo)z.zTo(g.at[k][0]+g.w/2,g.at[k][1]+g.h/2,17/labK()/(d.f/g.W));labFit(d,k);i.focus({preventScroll:true});const n=i.value.length;try{i.setSelectionRange(n,n)}catch(_){}requestAnimationFrame(()=>{labFit(d,k);labSee(i)});setTimeout(()=>{if(document.activeElement===i)labSee(i)},420)};
const labNext=(k,s)=>{const d=labD(),st=P.fw.st,N=d.sp.length;for(let n=1;n<=N;n++){const j=(k+s*n+N*n)%N;if(!st.v[j]&&j!=k)return j}return null};
const labCheck=()=>{const F=P.fw,st=F.st,d=labD();if(!d)return;labSave();if(!Object.keys(st.v).length){document.querySelector('.lab-h').textContent='type at least one name first';return}
 st.res={};d.sp.forEach((_,k)=>st.res[k]=!!P.labHit(d,k,st.v[k]||''));st.cur=null;const ok=Object.values(st.res).filter(Boolean).length;
 if(st.first==null){st.first=ok;const p=F.prog['lab|'+d.id]||{};F.setP('lab|'+d.id,{prac:true,n:(p.n||0)+1,mark:ok+'/'+d.sp.length})}
 const z=document.querySelector('.dgty.zf');if(z&&z.zFit)z.zFit();F.keep();const r=document.querySelector('.lab-r');if(r)labSee(r)};
/* a tap on another box must not close the keyboard first */
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('[data-tb]')&&document.getElementById('labi'))e.preventDefault()});
document.addEventListener('input',e=>{if(e.target.id=='labi')labFit(labD(),P.fw.st.cur)});
document.addEventListener('keydown',e=>{if(e.target.id!='labi')return;const st=P.fw.st;if(e.key=='Escape'){labSave();e.target.blur();const z=e.target.closest('.zf');if(z&&z.zFit)z.zFit();e.target.hidden=true;st.cur=null;return}
 if(e.key!='Enter'&&e.key!='Tab'||e.isComposing)return;e.preventDefault();labSave();const j=labNext(st.cur,e.shiftKey?-1:1);if(j==null){if(st.v[st.cur])labCheck();return}labTo(j)});
document.addEventListener('focusout',e=>{if(e.target.id=='labi')labSave()});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lbf],[data-labo],[data-labm],[data-laball],[data-labr],[data-labck],[data-labfix],[data-tb]');if(!b)return;const F=P.fw,st=F.st,D=b.dataset;
 if('labo' in D){if(st.screen=='lab')labSave();F.st=D.labo?{screen:'lab',id:D.labo,from:st.screen=='unit'?1:st.from}:{screen:'lab'};F.render();F.toTop();return}if(st.screen!='lab')return;const d=labD();if(!d)return;
 if(D.labm){if(D.labm==st.mode)return;labSave();st.cur=null;st.mode=D.labm;try{localStorage.setItem('fwLab',D.labm)}catch(_){}F.keep();return}
 const seen=()=>{if(d.sp.every((_,i)=>st.o[i]))F.setP('dg|'+d.id,{prac:true})};
 if(D.laball){st.o={};if(+D.laball)d.sp.forEach((_,i)=>st.o[i]=1);seen();F.keep();return}
 if(D.tb!=null){const k=+D.tb;if(st.mode=='tap'){st.o=st.o||{};if(st.o[k])delete st.o[k];else st.o[k]=1;seen();F.keep();return}
  if(!st.res)return labTo(k);if(st.res[k])return;st.pk=st.pk||{};st.pk[k]=!st.pk[k];F.keep();return}
 /* labels: everything they typed that was marked wrong is sent, and counts */
 if(D.lbf){if(st.fg)return;st.fg=1;const L=d.sp.map((p,i)=>i).filter(i=>!st.res[i]&&(st.v||{})[i]);F.flag(MARKER.row('flag',{q:'Label: '+F.dgTitle(d),id:d.id,subject:(st.s||'')||(F.unitS?F.unitS():''),m:L.length},L.map(i=>d.sp[i][4]+' '+st.v[i]).join('; '),{p:L.map(i=>({n:d.sp[i][4]+' '+d.sp[i][5]})),hit:L.map(()=>false),close:L.map(()=>false),need:L.length},L.map(()=>true),F.code()));L.forEach(i=>st.res[i]=true);const ok=Object.values(st.res).filter(Boolean).length;F.setP('lab|'+d.id,{prac:true,mark:ok+'/'+d.sp.length});F.keep();sent();return}
 if(D.labck)return labCheck();
 if(D.labfix){for(const k in st.res)if(!st.res[k])delete st.v[k];st.res=null;st.pk={};F.keep();return}
 if(D.labr){F.st={screen:'lab',id:st.id,from:st.from,fresh:1};F.render();F.toTop()}});

/* ---------- lessons from zero ---------- */
const pic=(id,hi,tap)=>{const F=P.fw,L=F.dg();if(!L)return '<p class="mt-hint">loading the picture…</p>';const d=L.find(x=>x.id==id);if(!d)return '';const H=(hi||[]).map(x=>x.toLowerCase());
 return `<div class="dgw ls-p" style="max-width:${Math.min(720,Math.round(d.w/d.h*520))}px"><div class="dgi" style="aspect-ratio:${d.w}/${d.h}"><span class="dgv${tap?'':' lsa'}"><img src="dg/${d.id}.webp" alt="${F.dgTitle(d)}"></span>${d.sp.map((p,i)=>{const h=H.includes(p[5].toLowerCase());return tap?`<button class="dgb${tap.o&&h?' open on':''}${tap.bad==i?' bad':''}" data-lst="${i}" aria-label="number ${p[4]}" style="left:${p[0]}%;top:${p[1]}%;width:${p[2]}%;height:${p[3]}%;${tap.o&&h?`background:url(dg/${d.id}.webp) ${p[0]/(100-p[2])*100}% ${(50+p[1]/2)/(100-p[3]/2)*100}%/${1e4/p[2]}% ${2e4/p[3]}% no-repeat #fff`:''}"><span>${p[4]}</span></button>`:h?`<i class="ls-hi" style="left:${p[0]}%;top:${p[1]}%;width:${p[2]}%;height:${p[3]}%"></i>`:''}).join('')}</div></div>`};
const ASK={label:1,tap:1,sort:1,match:1,order:1,mc:1,type:1,num:1,fa:1};
/* a typed number, formula, set or interval. f = the same short text the tests use, or a + u + tol for one number.
   an answer that can't be read doesn't count. with a hint, the first miss shows it and allows one more try (still counted as a miss) */
const isN=x=>x.t=='num'||x.t=='fa',numF=x=>FA.list(x.f||`@${x.a}${x.u?'#'+x.u:''}`,String(x.k||(P.fw.st||{}).k||'').replace('|','-'),x.tol);
const numIn=(x,s)=>{const F=numF(x),v=s.v||[],r=s.r||[],sy=x.keys||(F.some(p=>'fsi'.includes(p.k)||p.o=='x')?KEYS.m.filter(c=>F.some(p=>p.k=='i')||!'≤≥∞∪'.includes(c)):F.some(p=>p.u)&&/^phys/.test(x.k||P.fw.st.k)?KEYS.p:[]);
 return `<div class="ls-nu">${F.map((p,i)=>`<label class="ls-nl"><span>${p.l||''}</span><input type="text" class="ls-ni${r[i]?r[i].ok?' yes':r[i].unread?'':' no':''}" data-lsi="${i}" value="${esc(v[i]||'')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${esc(plain(p.l||'ur answer'))}" placeholder="${p.u?'number + unit':p.k=='s'?'like 2, −3':p.k=='i'?'like x > 2':p.k=='p'?'like (2, 5)':'ur answer'}"${s.done||r[i]&&r[i].ok?' disabled':''}><small role="status">${r[i]&&(r[i].t||(r[i].ok?'yep':''))||''}</small></label>`).join('')}
 ${s.done?s.ok?'':`<p class="ls-na">${F.map((p,i)=>r[i]&&r[i].ok?'':`<span>${p.l||''} <b>${faNice(p)}</b></span>`).join(' ')}</p>`:`${sy.length?`<div class="ls-nk" role="group" aria-label="symbols">${sy.map(c=>`<button type="button" data-lsk="${c}">${c}</button>`).join('')}</div>`:''}<div class="mt-row"><button class="ka-btn" data-lsc="1">Check</button></div>`}</div>`};
const numGo=()=>{const st=P.fw.st,x=st.L[st.j],s=st.s;if(s.done)return;s.v=s.v||[];document.querySelectorAll('.ls-ni').forEach(i=>s.v[+i.dataset.lsi]=i.value);if(!s.v.some(v=>v&&v.trim())){s.hint='type ur answer first';P.fw.keep();return}
 const F=numF(x);s.hint='';s.r=F.map((p,i)=>s.r&&s.r[i]&&s.r[i].ok?s.r[i]:(s.v[i]||'').trim()?FA.check(p,s.v[i],x.q):null);
 if(s.r.every(r=>r&&r.ok))lsEnd(!s.err);else if(!s.r.some(r=>r&&r.unread)){if(!s.err&&x.hint){s.err=1;s.hint='<b>Hint:</b> '+x.hint}else lsEnd(false)}
 P.fw.keep();const n=document.querySelector('.ls-ni:not(:disabled)');if(n&&!s.done)n.focus({preventScroll:true})};
document.addEventListener('input',e=>{const i=e.target;if(i.classList&&i.classList.contains('ls-ni')){const s=P.fw.st.s;(s.v=s.v||[])[+i.dataset.lsi]=i.value;i.classList.remove('no')}});
document.addEventListener('focusin',e=>{if(e.target.classList&&e.target.classList.contains('ls-ni'))numIn.at=+e.target.dataset.lsi});
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('[data-lsk]'))e.preventDefault()});
document.addEventListener('keydown',e=>{const i=e.target;if(e.key!='Enter'||e.isComposing||!i.classList||!i.classList.contains('ls-ni'))return;e.preventDefault();const n=[...document.querySelectorAll('.ls-ni:not(:disabled)')].find(x=>!x.value.trim());if(n)n.focus();else numGo()});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lsc],[data-lsk]');if(!b)return;if(b.dataset.lsc){numGo();return}
 const L=[...document.querySelectorAll('.ls-ni:not(:disabled)')],i=L.find(x=>x===document.activeElement)||L.find(x=>+x.dataset.lsi==numIn.at)||L[0];if(!i)return;i.setRangeText(b.dataset.lsk,i.selectionStart,i.selectionEnd,'end');i.focus({preventScroll:true});i.dispatchEvent(new Event('input',{bubbles:true}))});
P.lesson=k=>{const u=P.U[k.split('|')[0]+'|'+P.fw.unitNo(k)];return u&&u.lessons&&u.lessons[k.split('|')[1]]};
/* a lesson can be one part of a topic: {of:'K1'}. base = the topic it belongs to, or null */
P.base=k=>{const [s,id]=k.split('|'),L=P.lesson(k),b=L&&L.of||id;return P.fw.topic(s,b)?s+'|'+b:null};
/* the lesson to open for a topic: itself, or its first part that isn't done */
P.lesOf=k=>{if(P.lesson(k))return k;const [s,id]=k.split('|'),u=P.U[s+'|'+P.fw.unitNo(k)],I=u&&u.lessons?Object.keys(u.lessons).filter(i=>u.lessons[i].of==id):[];return I.length?s+'|'+(I.find(i=>!(P.fw.prog[s+'|'+i]||{}).les)||I[0]):null};
/* every part done = the topic is learned */
P.lesDone=k=>{const [s,id]=k.split('|'),u=P.U[s+'|'+P.fw.unitNo(k)],o=u.lessons[id].of;if(o&&o!=id&&Object.keys(u.lessons).every(i=>u.lessons[i].of!=o||(P.fw.prog[s+'|'+i]||{}).les))P.fw.setP(s+'|'+o,{learn:true})};
P.drill=(k,q)=>{const u=P.U[k.split('|')[0]+'|'+P.fw.unitNo(k)];return u&&u.dr&&u.dr[q]};
/* today's review: every question from a lesson comes back after about 1, 3 and 7 days. a miss starts over */
const GAP=[1,3,7],CAP=10,day=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)},hsh=t=>{let h=5381;for(const c of t)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
const revQ=x=>x.t!='tap'&&x.t!='label'&&!x.g&&ASK[x.t],qcStep=q=>({t:q[0],q:q[1],a:q[2],w:q[3]||undefined,y:q[4]});
const revPool=k=>{const [s,id]=k.split('|'),T=P.lesson(k),u=P.U[s+'|'+P.fw.unitNo(k)];return T?[...T.steps.filter(revQ),...((u.qc||{})[id]||[]).map(qcStep)]:[]};
P.rev=(k,q,ok,review)=>{const K='rev|'+k,h=hsh(q),o=P.fw.prog[K]||{},c=o[h],D=day();if(!c&&review)return;if(c&&ok&&!review)return;
 const g=ok&&c?c[0]+1:0;P.fw.setP(K,{[h]:[g,g<GAP.length?D+GAP[g]:0,ok?0:1]})};
P.stepBy=(k,f)=>{const u=P.U[k.split('|')[0]+'|'+P.fw.unitNo(k)];return revPool(k).find(x=>f(x.q))||null};
P.revDue=()=>{const pr=P.fw.prog,D=day(),t=pr.revday||{},left=Math.max(0,CAP-(t.d==D?t.n:0));let L=[],next=0,all=0;
 for(const K in pr){if(!K.startsWith('rev|'))continue;const k=K.slice(4),pool=revPool(k);for(const h in pr[K]){const c=pr[K][h];if(!Array.isArray(c)||!c[1])continue;const x=pool.find(y=>hsh(y.q)==h);if(!x)continue;all++;if(c[1]<=D)L.push({...x,k,tp:P.lesson(k).t,r:c});else if(!next||c[1]<next)next=c[1]}}
 const n=L.length;L=shuf(L).sort((a,b)=>b.r[2]-a.r[2]||a.r[1]-b.r[1]).slice(0,left);
 /* mix the topics: never the same one twice in a row if there is a choice */
 const M=[];while(L.length){const i=L.findIndex(x=>!M.length||x.k!=M[M.length-1].k);M.push(L.splice(Math.max(0,i),1)[0])}
 return {L:M,all,next:n>M.length?1:next?next-D:0}};
P.revCard=()=>{const r=P.revDue();if(!r.all)return '';const n=r.L.length;return n?`<section class="rv felt"><div><h2>Today: ${n} to review</h2><p>${r.L.some(x=>x.r[2])?'the ones u missed come first':'a quick look back, mixed topics'}</p></div><button class="ka-btn" data-rev="1">Start</button></section>`:`<p class="rv-n">all caught up. next review ${r.next<=1?'tomorrow':'in '+r.next+' days'}</p>`};
P.startRev=()=>{const L=P.revDue().L;if(!L.length)return;P.mwReset('ls');P.fw.leave();P.fw.st={screen:'les',k:'rev',L,j:0,s:{},ok:0,n:0,run:Date.now()};P.fw.render();P.fw.toTop()};
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-rev]'))P.startRev()});
P.finMiss=()=>lsEnd(false);
P.start=(k,fresh)=>{if(P.finK(k))return P.finGo(k,fresh);const S=P.lesson(k).steps.map((x,i)=>({...x,i}));const w=!fresh&&P.wakeLes&&P.wakeLes(k,S);if(w){P.fw.st={screen:'les',k,...w};P.fw.render();P.fw.toTop();return}P.mwReset('ls');P.fw.st={screen:'les',k,L:S,j:0,s:{},ok:0,n:0,run:Date.now()};P.fw.render();P.fw.toTop()};
P.lesScr=()=>{const F=P.fw,st=F.st,T=st.k=='rev'?{t:'Today'}:P.finK(st.k)?P.finT(st):P.lesson(st.k),N=st.L.length,x=st.L[st.j],s=st.s,H=c=>F.top()+`<div class="mt sp2 ls"><div class="mt-h"><div><h1>${T.t}</h1></div></div>${F.bar(st.j/N*100)}${c}</div>`;
 if(!x&&st.k=='rev')return H(`<section class="grp"><div class="form ls-f"><h2>done for today!</h2><p>${st.ok} of ${st.n} right first try.${st.ok<st.n?' The missed ones come back tomorrow.':''}</p><div class="mt-row"><button class="ka-btn" data-a="home">Back to study hub</button></div></div></section>`);
 if(!x&&P.finK(st.k))return H(P.finEnd(st));
 if(!x){const nx=P.nextLes(st.k);return H(`<section class="grp"><div class="form ls-f"><h2>u learned it!</h2><p>${st.n?`${st.ok} of ${st.n} right first try.`:''}</p><ul class="ls-k">${T.sum.map(y=>`<li>${y}</li>`).join('')}</ul><div class="mt-row">${P.base(st.k)?`<button class="ka-btn" data-a="prac" data-k="${P.base(st.k)}">Practice it${F.PAD}</button>`:''}${nx?`<button class="ka-btn ghost" data-les="${nx}">Next: ${P.lesson(nx).t}</button>`:''}<button class="ka-btn ghost" data-les="${st.k}">Do it again</button></div></div></section>`)}
 let b='',ready=!ASK[x.t]||s.done;
 if(x.t=='see')b=(x.p?pic(x.p,x.hi):'')+(x.svg||'');
 if(x.t=='sim'){b=`<div class="sim" data-sim="${x.s}" data-arg="${esc(x.arg||'')}"></div>`;ready=s.done}
 if(x.t=='label'){s.c=s.c||0;b=(s.done?'':`<p class="ls-c"><b>${x.a[s.c]}</b></p>`)+pic(x.p,x.a.slice(0,s.c),{o:s.c,bad:s.bad})}
 if(x.t=='tap')b=pic(x.p,[x.a],{o:s.done,bad:s.bad});
 if(x.t=='mc'){s.o=s.o||shuf([x.a,...x.w]);b=`<div class="mt-o">${s.o.map((o,i)=>`<button class="opt${s.done?o===x.a?' yes':s.pick===i?' no':'':''}" data-lsm="${i}"${s.done?' disabled':''}>${o}</button>`).join('')}</div>`}
 if(x.t=='type')b=s.done?`<div class="ls-ty"><span class="bl">${s.tv?`<input class="bl-i ${s.ok?'yes':'no'}" disabled aria-label="ur answer" value="${esc(s.tv)}">`:''}<span class="bl-m">${s.ok?'yep':`it's <b>${esc(x.a.split('|')[0].replace(/^#|\*$/g,''))}</b>`}</span></span></div>`:`<div class="ls-ty">${P.bl('ls',x.a)}</div>`;
 if(isN(x))b=numIn(x,s);
 if(x.t=='match')b=P.mw('ls'+st.run+'.'+st.j,x.m);
 if(x.t=='order'){s.o=s.o||shuf(x.o.map((_,i)=>i));s.tp=s.tp||[];b=`<div class="ls-or">${x.o.map((_,i)=>s.tp[i]!=null?`<span class="ls-st"><i>${i+1}</i>${x.o[s.tp[i]]}</span>`:'').join('')}</div><div class="mt-o">${s.o.filter(i=>!s.tp.includes(i)).map(i=>`<button class="opt${s.bad===i?' no':''}" data-lso="${i}">${x.o[i]}</button>`).join('')}</div>`}
 if(x.t=='sort'){s.o=s.o||shuf(x.m.map((_,i)=>i));s.c=s.c||0;const c=x.m[s.o[s.c]];b=`${s.done?'':`<p class="ls-c"><b>${c[0]}</b></p>`}<div class="ls-bins" style="--n:${x.b.length}">${x.b.map((n,i)=>`<div class="ls-bin"><button class="ka-btn ghost${s.shake==i?' snk':''}" data-lsb="${i}"${s.done?' disabled':''}>${n}</button><ul>${s.o.slice(0,s.done?x.m.length:s.c).filter(k=>x.m[k][1]==i).map(k=>`<li${(s.w||{})[k]?' class="w"':''}>${x.m[k][0]}</li>`).join('')}</ul></div>`).join('')}</div>`}
 if(!/see|tap|label/.test(x.t)&&(x.p||x.svg))b=(x.p?pic(x.p,x.hi):'')+(x.svg||'')+b;
 if(x.wk)b=`<ol class="ls-wk">${x.wk.map(w=>`<li><span>${w}</span></li>`).join('')}</ol>`+b;
 const f=s.done&&x.g?`<p class="mt-v y" role="status">${s.ok?'good guess!':`it's ${x.a}. now see why`}</p>`:s.done&&ASK[x.t]?`<p class="mt-v ${s.ok?'y':'n'}" role="status">${s.ok?'yep, right':'not quite'}</p>${x.y?`<p class="ls-y">${x.y}</p>`:''}${P.finY(st,x,s)}${s.ok||x.again||P.finC(st.k)?'':'<p class="mt-hint">this one comes back at the end</p>'}`:s.hint?`<p class="mt-hint" role="status">${s.hint}</p>`:'';
 const tx=(x.h||x.q||'')+'. '+(x.b||'')+(x.wk?'. '+x.wk.join('. '):'');
 return H(`<section class="grp"><div class="form ls-f" data-step="${x.t}">${x.g?'<p class="ls-g">just a guess, no score</p>':x.tp?`<p class="ls-g">${x.tp}</p>`:P.finP(st,x)}<h2><span>${x.h||x.q}</span></h2>${x.t!='sort'&&x.b?`<p class="ls-b">${x.b}</p>`:''}${b}${f}<div class="mt-row ls-n">${st.j?'<button class="ka-btn ghost" data-lsx="-1">Back</button>':''}<button class="ka-btn" data-lsx="1"${ready?'':' hidden'}>Next</button>${P.finN(st,x,s)}</div></div></section>`)};
P.nextLes=k=>{const u=P.U[k.split('|')[0]+'|'+P.fw.unitNo(k)],I=Object.keys(u.lessons),i=I.indexOf(k.split('|')[1]);return I[i+1]?k.split('|')[0]+'|'+I[i+1]:null};
const lsEnd=ok=>{const st=P.fw.st,x=st.L[st.j];st.s.done=1;st.s.ok=ok;if(x.g)return;if(P.finC(st.k)){st.n++;if(ok)st.ok++;return}if(revQ(x)&&P.fw.lesBook)P.fw.lesBook(x.k||st.k,x,ok,st.s);if(!x.again){if(st.k=='rev'){P.rev(x.k,x.q,ok,1);const D=day(),t=P.fw.prog.revday||{};P.fw.setP('revday',{d:D,n:(t.d==D?t.n:0)+1})}else if(revQ(x))P.rev(x.k||st.k,x.q,ok);st.n++;if(ok)st.ok++;else st.L.push({...x,again:1})}};
P.lsDone=()=>{const st=P.fw.st;if(st.s.done)return;st.s.done=1;const b=document.querySelector('.ls-n [data-lsx="1"]');if(b)b.hidden=false};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-les],[data-lsx],[data-lsm],[data-lso],[data-lsb],[data-lst],[data-lab]');if(!b)return;const F=P.fw,st=F.st,D=b.dataset;
 if(D.les){P.start(D.les);return}if(D.lab){F.st={screen:'lab'};F.render();F.toTop();return}if(st.screen!='les')return;const x=st.L[st.j],s=st.s;
 if(D.lsx){const n=+D.lsx;st.keep=st.keep||{};st.keep[st.j]=st.s;st.j+=n;st.s=st.keep[st.j]||{};if(!st.L[st.j]&&P.finK(st.k))P.finDone(st);else if(!st.L[st.j]&&st.k!='rev'){F.setP(st.k,{learn:true,les:st.ok+'/'+st.n});P.lesDone(st.k)}F.render();F.toLes();return}
 if(s.done)return;
 if(D.lsm!=null){s.pick=+D.lsm;lsEnd(s.o[s.pick]===x.a)}
 else if(D.lso!=null){const i=+D.lso;if(x.o[i]===x.o[s.tp.length]){s.tp.push(i);s.bad=null;s.hint='';if(s.tp.length==x.o.length)lsEnd(!s.err)}else{s.bad=i;s.err=1;s.hint='not that one yet'}}
 else if(D.lsb!=null){const k=s.o[s.c],i=+D.lsb;if(x.m[k][1]==i){s.hint='';s.shake=null;s.c++;if(s.c>=x.m.length)lsEnd(!s.w)}else{s.w=s.w||{};s.w[k]=1;s.shake=i;s.hint=x.m[k][2]||'try the other one'}}
 else if(D.lst!=null){const d=F.dg().find(q=>q.id==x.p),i=+D.lst;if(x.t=='label'){if(d.sp[i][5].toLowerCase()===x.a[s.c].toLowerCase()){s.c++;s.bad=null;s.hint='';if(s.c>=x.a.length)lsEnd(!s.err)}else if(!x.a.slice(0,s.c).some(n=>n.toLowerCase()===d.sp[i][5].toLowerCase())){s.err=1;s.bad=i;s.hint=`that's ${esc(d.sp[i][5].toLowerCase())}, not it`}}else if(d.sp[i][5].toLowerCase()===x.a.toLowerCase())lsEnd(!s.err);else{s.err=1;s.bad=i;s.hint=`that's ${esc(d.sp[i][5].toLowerCase())}, not it`}}
 F.keep()});
P.lsBlank=ok=>{const i=document.querySelector('.ls-ty .bl-i');if(i)P.fw.st.s.tv=i.value;lsEnd(ok);P.fw.keep()};P.lsMatch=r=>{lsEnd(r.every(Boolean));P.fw.keep();setTimeout(()=>document.querySelectorAll('.mw').forEach(e=>mwLines(e)),60)};

/* ---------- little machines to play with ---------- */
const V=(w,h,c)=>`<svg viewBox="0 0 ${w} ${h}" class="simv" role="img">${c}</svg>`,INK='#2b2f55',SKN='#efcdb4',
T=(x,y,t,o='')=>`<text x="${x}" y="${y}" ${o.includes('anchor')?'':'text-anchor="middle"'} font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="22" fill="${INK}" ${o}>${t}</text>`;
const slider=(lab,min,max,v,step=1,id='s')=>`<label class="sim-l"><span>${lab}</span><input type="range" data-r="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
const SIM={
 /* a person who moves in each plane. no face on purpose */
 planes(el,done){const seen={};let m='s';const I={s:['Sagittal plane','splits left and right','nodding, a biceps curl'],f:['Frontal plane','splits front and back','jumping jacks'],t:['Transverse plane','splits top and bottom','shaking ur head no']};
  const man=(a,l,hd)=>`<g stroke="${INK}" stroke-width="3"><g stroke="${SKN}" stroke-width="22" stroke-linecap="round" fill="none"><path d="M178 132L${178-70*Math.sin(a)} ${132+70*Math.cos(a)}"/><path d="M242 132L${242+70*Math.sin(a)} ${132+70*Math.cos(a)}"/></g><g stroke="#7f88bd" stroke-width="28" stroke-linecap="round" fill="none"><path d="M196 226L${196-92*Math.sin(l)} ${226+92*Math.cos(l)}"/><path d="M224 226L${224+92*Math.sin(l)} ${226+92*Math.cos(l)}"/></g><rect x="176" y="112" width="68" height="120" rx="28" fill="#eccf86" stroke="none"/>${hd}</g>`;
  const draw=t=>{const w=Math.sin(t/420),h=`<circle cx="${m=='s'?210:210+(m=='t'?0:0)}" cy="${76+(m=='s'?6*w:0)}" r="34" fill="${SKN}" stroke="none"/><path d="M176 70a34 34 0 0 1 68 0q-34-18-68 0" fill="#6a5647" stroke="none" transform="${m=='t'?`translate(${8*w} 0)`:m=='s'?`translate(0 ${8*w})`:''}"/>`;const a=m=='f'?1.25+1.1*w:.16,l=m=='f'?.24+.2*w:.05;
   const pl=m=='s'?'<path d="M200 14L220 14L220 344L200 344Z" fill="#c98a55" opacity=".5"/>':m=='f'?'<rect x="96" y="22" width="228" height="316" rx="16" fill="#8f79c0" opacity=".26"/>':'<ellipse cx="210" cy="176" rx="130" ry="26" fill="#4f93b8" opacity=".5"/>';
   el.querySelector('.simv').innerHTML=(m=='f'?pl:'')+man(a,l,h)+(m=='f'?'':pl)};
  const b=()=>`<div class="mt-row">${Object.keys(I).map(k=>`<button class="ka-tool chip${m==k?' sel':''}" data-p="${k}" aria-pressed="${m==k}">${I[k][0]}</button>`).join('')}</div>`;
  const all=()=>{el.innerHTML=V(420,350,'')+`<p class="sim-t"><b>${I[m][0]}</b> ${I[m][1]}. Like ${I[m][2]}.</p>`+b();seen[m]=1;if(Object.keys(seen).length==3)done()};all();
  el.onclick=e=>{const k=e.target.closest('[data-p]');if(k){m=k.dataset.p;all();if(calm())draw(600)}};loop(el,draw)},
 /* bend an elbow. arg: move | force */
 elbow(el,done){const arg=el.dataset.arg,hit={};el.innerHTML=V(460,300,'')+'<p class="sim-t"></p>'+slider('straight','30','175','170')+'';el.querySelector('.sim-l').insertAdjacentHTML('beforeend','<span>bent</span>');const r=el.querySelector('input');r.style.direction='rtl';let last=170;
  const go=()=>{const A=+r.value,t=(180-A)*Math.PI/180,ex=250,ey=210,hx=ex+140*Math.cos(t),hy=ey-140*Math.sin(t),F=Math.max(.18,Math.exp(-(((A-105)/42)**2))),up=A<last;last=A;const bul=(180-A)/150;
   el.querySelector('.simv').innerHTML=`<path d="M90 210L250 210" stroke="${SKN}" stroke-width="46" stroke-linecap="round"/><path d="M250 210L${hx} ${hy}" stroke="${SKN}" stroke-width="38" stroke-linecap="round"/><ellipse cx="170" cy="${196-8*bul}" rx="${62-14*bul}" ry="${13+15*bul}" fill="#c0697a"/><ellipse cx="170" cy="${226}" rx="${48+12*bul}" ry="${17-6*bul}" fill="#6f9fc4"/><circle cx="${hx}" cy="${hy}" r="25" fill="#7f88bd"/><circle cx="250" cy="210" r="7" fill="${INK}"/>${T(170,162-8*bul,'biceps')}${T(166,276,'triceps')}${T(300,250,A+'°')}${arg=='force'?`<rect x="400" y="40" width="34" height="220" rx="17" fill="#fff" stroke="#c9cbe0" stroke-width="3"/><rect x="404" y="${256-212*F}" width="26" height="${212*F}" rx="13" fill="${F>.9?'#6fae83':'#d9b04f'}"/>${T(417,28,'force')}`:''}`;
   const p=el.querySelector('.sim-t');if(arg=='force'){p.innerHTML=F>.9?'<b>Strongest here!</b> About 90° to 120°.':A>125?'Too straight. Actin and myosin barely overlap.':'Too bent. The filaments crowd each other.';if(F>.9)done()}
   else{if(A<70)hit.f=1;if(A>155&&hit.f)hit.e=1;p.innerHTML=A>155?(hit.e?'<b>Extension:</b> the angle got bigger. The triceps did it.':'Slide to bend it.'):A<70?'<b>Flexion:</b> the angle got smaller. The biceps did it. Now straighten it.':'keep going';if(hit.e)done()}};
  r.oninput=go;go()},
 sarcomere(el,done){el.innerHTML=V(520,230,'')+'<p class="sim-t"></p>'+slider('relaxed',0,100,0);el.querySelector('.sim-l').insertAdjacentHTML('beforeend','<span>contracted</span>');const r=el.querySelector('input');
  const go=()=>{const k=r.value/100,z=210-70*k,L=150;let s='';for(const y of[60,100,140])s+=`<path d="M${260-z} ${y}h${L}M${260+z} ${y}h-${L}" stroke="#4f93b8" stroke-width="9" stroke-linecap="round"/>`;for(const y of[80,120])s+=`<path d="M170 ${y}h180" stroke="#c0697a" stroke-width="15" stroke-linecap="round"/>`+[190,215,305,330].map(x=>`<path d="M${x} ${y}l${(x<260?-1:1)*(7-14*k)} -13M${x} ${y}l${(x<260?-1:1)*(7-14*k)} 13" stroke="#c0697a" stroke-width="5" stroke-linecap="round"/>`).join('');
   s+=`<path d="M${260-z} 36V164M${260+z} 36V164" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>${T(260-z,24,'Z line')}${T(260+z,24,'Z line')}<path d="M${262-z} 186H${258+z}" stroke="${INK}" stroke-width="3"/>${T(260,214,'sarcomere '+(k>.9?'is shorter':''))}`;el.querySelector('.simv').innerHTML=s;
   el.querySelector('.sim-t').innerHTML=k>.9?'<b>Shorter sarcomere, same length filaments.</b> They only slid past each other.':'<span class="dt" style="--c:#4f93b8"></span>actin <span class="dt" style="--c:#c0697a"></span>myosin';if(k>.9)done()};r.oninput=go;go()},
 atp(el,done){let b=0;const draw=()=>{const P=[210,280,b?410:350];el.innerHTML=V(520,190,`<path d="M110 95H${b?280:350}" stroke="${INK}" stroke-width="6"/><rect x="40" y="58" width="120" height="74" rx="30" fill="#8f79c0"/><text x="100" y="103" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="24" fill="#fff">adenosine</text>${P.map((x,i)=>`<g ${i==2&&!b?'data-br="1" style="cursor:pointer" tabindex="0" role="button" aria-label="last phosphate"':''}><circle cx="${x+10}" cy="95" r="31" fill="${i==2?'#d9a93f':'#7f88bd'}"/><text x="${x+10}" y="103" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="24" fill="${i==2?INK:'#fff'}">P</text></g>`).join('')}${b?`<g stroke="#d9a93f" stroke-width="7" stroke-linecap="round"><path d="M352 40l-8-22M372 60l12-20M340 150l-10 20M368 134l14 18"/></g>${T(352,186,'energy!')}`:''}`)+`<p class="sim-t">${b?'<b>ATP → ADP + P + energy.</b> Now it has 2 phosphates.':'Tap the last phosphate to break it off.'}</p>`;const g=el.querySelector('[data-br]');if(g)g.onclick=g.onkeydown=e=>{if(e.type=='keydown'&&e.key!='Enter'&&e.key!=' ')return;b=1;draw();done()}};draw()},
 energy(el,done){const S=[3,10,20,40,90,170,240,400,900,1800],hit={};el.innerHTML='<div class="en"></div><p class="sim-t"></p>'+slider('short + hard',0,9,0);el.querySelector('.sim-l').insertAdjacentHTML('beforeend','<span>long + easy</span>');const r=el.querySelector('input');
  const go=()=>{const s=S[r.value],a=s<=10?90-s*2:s<=20?35:s<=40?18:s<=170?8:3,ae=s<=10?3:s<=20?10:s<=40?18:s<=90?32:s<=170?46:s<=240?66:88,g=100-a-ae,w=s<13?0:s<180?1:2;const N=[['ATP-PC',a,'#d9b04f'],['Glycolysis',g,'#c0697a'],['Aerobic',ae,'#4f93b8']];hit[w]=1;
   el.querySelector('.en').innerHTML=`<p class="sim-big">${s<60?s+' s':s<180?(s/60).toFixed(1)+' min':Math.round(s/60)+' min'}</p>`+N.map((n,i)=>`<div class="en-r${i==w?' on':''}"><b>${n[0]}</b><span><i style="width:${n[1]}%;background:${n[2]}"></i></span></div>`).join('');
   el.querySelector('.sim-t').innerHTML=['<b>ATP-PC leads.</b> Stored fuel, no oxygen. Like a high jump.','<b>Glycolysis leads.</b> Breaks down glucose, no oxygen, makes lactic acid. Like a 400 m.','<b>Aerobic leads.</b> Uses oxygen, lasts for hours. Like a marathon.'][w]+(Object.keys(hit).length<3?'<br>Find all 3 leaders.':'');if(Object.keys(hit).length==3)done()};r.oninput=go;go()},
 heart(el,done){const O=['body','right atrium','right ventricle','lungs','left atrium','left ventricle','body'],B={'lungs':[260,40,200,56,'#bcd3e4'],'right atrium':[150,136,150,76,'#8fa9cf'],'right ventricle':[150,232,150,92,'#7f9ac6'],'left atrium':[370,136,150,76,'#dd9aa2'],'left ventricle':[370,232,150,92,'#d0808b'],'body':[260,348,240,56,'#ecd9a4']};let i=0,msg='Blood starts in the body. Tap where it goes first.';
  const draw=()=>{const p=B[O[i]],low=i<3,cur=O[i];el.innerHTML=V(520,390,Object.keys(B).map(k=>{const b=B[k];return `<g data-h="${k}" tabindex="0" role="button" aria-label="${k}" style="cursor:pointer"><rect x="${b[0]-b[2]/2}" y="${b[1]-b[3]/2+ (0)}" width="${b[2]}" height="${b[3]}" rx="26" fill="${b[4]}" stroke="${cur==k?INK:'#fff'}" stroke-width="${cur==k?5:3}"/>${T(b[0],b[1]+(b[3]>80?-14:7),k)}</g>`}).join('')+`<circle cx="${p[0]+(p[3]>80?0:p[2]/2-20)}" cy="${p[1]+(p[3]>80?22:0)}" r="13" fill="${low?'#4a63a8':'#c23f52'}" stroke="#fff" stroke-width="4"/>`)+`<p class="sim-t">${msg}</p>`};
  const go=k=>{if(i>=6)return;if(k===O[i+1]){i++;msg=['','Low-oxygen blood fills the <b>right atrium</b>. Next?','The <b>right ventricle</b> pumps it out. Where to?','It picks up oxygen in the <b>lungs</b>. Next?','Now it is oxygen-rich, in the <b>left atrium</b>. Next?','The <b>left ventricle</b> has the thickest wall. It pumps to...','<b>All the way around!</b> Right side to the lungs, left side to the body.'][i];if(i==6)done()}else msg=k===O[i]?"it's already there":`not the ${k} yet`;draw()};
  draw();el.onclick=e=>{const g=e.target.closest('[data-h]');if(g)go(g.dataset.h)};el.onkeydown=e=>{const g=e.target.closest('[data-h]');if(g&&(e.key=='Enter'||e.key==' ')){e.preventDefault();go(g.dataset.h)}}},
 output(el,done){el.innerHTML='<div class="en"></div><p class="sim-t"></p>'+slider('heart rate',50,190,60,5,'h')+slider('stroke volume',60,140,70,5,'s');const h=el.querySelector('[data-r=h]'),s=el.querySelector('[data-r=s]');
  const go=()=>{const q=h.value*s.value/1000;el.querySelector('.en').innerHTML=`<p class="sim-eq"><b>${h.value}</b> beats × <b>${(s.value/1000).toFixed(3)}</b> L = <b class="q">${q.toFixed(1)} L/min</b></p>`;const ok=Math.abs(q-12)<.35;el.querySelector('.sim-t').innerHTML=ok?'<b>12 L/min!</b> There are lots of ways to get there. A fit heart does it with fewer beats.':'Make it pump <b>12 L/min</b>.';if(ok)done()};h.oninput=s.oninput=go;go()},
 breath(el,done){const hit={};let last=0;el.innerHTML=V(420,330,'')+'<p class="sim-t"></p>'+slider('breathe out',0,100,0);el.querySelector('.sim-l').insertAdjacentHTML('beforeend','<span>breathe in</span>');const r=el.querySelector('input');
  const go=()=>{const k=r.value/100,d=k-last;last=k;const w=92+26*k,y=226+34*k;if(k>.95)hit.i=1;if(k<.05&&hit.i)hit.o=1;const inn=d>0||k>.95;
   el.querySelector('.simv').innerHTML=`<path d="M210 20V96" stroke="#a9b6cc" stroke-width="20" stroke-linecap="round"/><path d="M${198-w} ${y-6}Q${190-w} 90 176 88Q200 96 200 ${y-14}Q${200-w/2} ${y-30-18*k} ${198-w} ${y-6}Z" fill="#dd9aa2"/><path d="M${222+w} ${y-6}Q${230+w} 90 244 88Q220 96 220 ${y-14}Q${220+w/2} ${y-30-18*k} ${222+w} ${y-6}Z" fill="#dd9aa2"/><path d="M${196-w} ${y+18}Q210 ${y-52+66*k} ${224+w} ${y+18}" stroke="#8f79c0" stroke-width="15" fill="none" stroke-linecap="round"/>${T(210,y+58>322?322:y+58,'diaphragm')}<path d="${inn?'M262 24v44m-14-14l14 14 14-14':'M262 68V24m-14 14l14-14 14 14'}" stroke="#4f93b8" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${T(316,54,inn?'air in':'air out')}`;
   el.querySelector('.sim-t').innerHTML=k>.95?'<b>Diaphragm contracts and drops.</b> Bigger chest, lower pressure, air flows in. Now breathe out.':k<.05?(hit.o?'<b>It relaxes and rises.</b> Smaller chest, higher pressure, air flows out.':'Slide to breathe in.'):'watch the diaphragm';if(hit.o)done()};r.oninput=go;go()},
 reflex(el,done){const S=[['receptor','feels the heat',70,232],['sensory nerve','carries it in',165,120],['interneuron','in the spinal cord, passes it on',310,70],['motor nerve','carries the order out',235,206],['effector','the muscle pulls ur hand away',120,292]];let i=0;
  const draw=()=>{el.innerHTML=V(440,340,`<path d="M70 232Q100 120 300 74" stroke="${i>1?'#4f93b8':'#d5d8e6'}" stroke-width="9" fill="none"/><path d="M318 84Q290 214 120 292" stroke="${i>3?'#c0697a':'#d5d8e6'}" stroke-width="9" fill="none"/><rect x="274" y="26" width="92" height="92" rx="40" fill="#eccf86"/>${T(320,150,'spinal cord','font-size="19"')}${S.map((s,k)=>`<circle cx="${s[2]}" cy="${s[3]}" r="${k==i-1?25:20}" fill="${k<i?['#d9a93f','#4f93b8','#8f79c0','#c0697a','#6fae83'][k]:'#fff'}" stroke="${INK}" stroke-width="3"/><text x="${s[2]}" y="${s[3]+8}" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="22" fill="${k<i?'#fff':INK}">${k+1}</text>`).join('')}`)+`<p class="sim-t">${i?`<b>${S[i-1][0]}</b>: ${S[i-1][1]}`:'U touch a hot pan. Send the signal.'}</p>${i<5?`<div class="mt-row"><button class="ka-btn" data-go="1">${i?'Next part':'Ouch!'}</button></div>`:''}`;const b=el.querySelector('[data-go]');if(b)b.onclick=()=>{i++;draw();if(i==5)done()}};draw()}
};
/* unit files add their own: PRO.sims({name(el,done){...}}). kit = the drawing helpers, fig = a still picture for {t:'see',svg:PRO.fig(w,h,'...','what it shows')} */
P.sim=SIM;P.sims=o=>Object.assign(SIM,o);P.kit={V,T,slider,INK,SKN,loop:(el,f)=>loop(el,f),calm:()=>calm()};P.fig=(w,h,c,l)=>`<div class="sim"><svg viewBox="0 0 ${w} ${h}" class="simv" role="img"${l?` aria-label="${esc(l)}"`:''}>${c}</svg></div>`;
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const loop=(el,f)=>{if(calm()){f(600);return}const t=n=>{if(!el.isConnected)return;f(n);requestAnimationFrame(t)};requestAnimationFrame(t)};
function simOn(el){if(el.dataset.on)return;el.dataset.on=1;const f=SIM[el.dataset.sim];if(f)f(el,()=>P.lsDone())}
})();
