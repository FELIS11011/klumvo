/* klumvo in Chinese. the page and its data stay English underneath (answers + marking never change); in Chinese mode this swaps the words on screen.
   words live in ui.json (menus, names, legal pages) and <subject>.json (lessons). how to add more: README in the Library, fwllis-domain/chinese (Dec 26)/ */
(()=>{
const R=document.documentElement,TOP=!!document.getElementById('nav'),me=document.currentScript,BASE=me.src.replace(/zh\.js.*$/,''),KEY='klumvo-lang';
const outer=(()=>{try{return !TOP&&parent!==window&&parent.klumvoZh?parent.klumvoZh:null}catch(_){return null}})();
const read=()=>{try{return localStorage.getItem(KEY)==='zh'}catch(_){return false}};
let on=outer?outer.on():read(),D=null,SUB={},NOW='';/* SUB: subject -> {l:{lesson title:{t,b}}, t, b} */
const get=(n,bad)=>fetch(BASE+n+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).catch(()=>bad);

/* ---------- look a text up ---------- */
const norm=s=>s.replace(/[\u00ad\u200b]/g,'').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
const LET=/[A-Za-z]{2}|\bu\b/;
/* words of an element with its formulas as {m0}, {m1}... (zh-skel) */
const MATH='.katex,.pm,.pf,.pr,.pv,math,svg,mjx-container';
const skel=e=>{let s='';const G=[];let open=false;const go=n=>{if(n.nodeType==3){if(n.data){if(n.data.trim())open=false;else if(open&&!/\S/.test(n.data)){open=false}s+=n.data}return}if(n.nodeType!=1)return;if(n.matches(MATH)){if(open)G[G.length-1].push(n);else{G.push([n]);s+='{m'+(G.length-1)+'}'}open=true;return}if(n.tagName=='WBR')return;if(n.tagName=='BR'){open=false;return}n.childNodes.forEach(go)};e.childNodes.forEach(go);return{k:norm(s),G}};
/* (/zh-skel) */
const subs=()=>{const a=[];if(SUB[NOW])a.push(SUB[NOW]);for(const s in SUB)if(s!==NOW)a.push(SUB[s]);return a};
/* captions with changing numbers: patterns, only tried on short texts */
const pat=(k,html)=>{if(k.length>400)return null;for(const S of subs())for(const x of S.r||[]){if(!x[2])x[2]=new RegExp(x[0]);const m=k.match(x[2]);if(m)return (html?x[1]:x[1].replace(/<[^>]+>/g,'')).replace(/\$(\d)/g,(_,i)=>(m[i]||'').replace(/&/g,'&amp;').replace(/</g,'&lt;'))}return null};
const NUM=/^((?:\d+|[A-H])[.)] ?)(.+)$/;
const les=(k,w)=>{const o=w=='t'?'b':'t';for(const S of subs()){const v=S[w][k];if(v!=null)return v;const u=S[o][k];if(u!=null&&(w=='b'||!/\{m/.test(u)))return w=='b'?u:u.replace(/<[^>]+>/g,'')}const m=k.match(NUM);if(m){const v=les(m[2],w);if(v!=null)return m[1]+v}return null};
const any=(k,w)=>les(k,w)??pat(k,w=='b');
const find=(k,zone)=>{const a=D.t[k];if(a!=null)return a;if(!zone){const b=D.n[k];if(b!=null)return b}return null};
const tr=(s,zone,deep=0)=>{const k=norm(s);if(!k)return null;let v=any(k,'t');if(v!=null)return v;v=find(k,zone);if(v!=null)return v;
 /* an icon or arrow around the words */
 const m=k.match(/^([^A-Za-z0-9]*)([\s\S]*?)([^A-Za-z0-9.!?)%]*)$/);if(m&&(m[1]||m[3])&&m[2]){v=les(m[2],'t')??find(m[2],zone);if(v!=null)return m[1]+v+m[3]}
 for(const[re,to]of D.r){const x=k.match(re);if(!x)continue;let bad=false;const out=to.replace(/<(\d)>/g,(_,i)=>{const y=deep<2?tr(x[i],zone,deep+1):null;if(y==null&&LET.test(x[i]||''))bad=true;return y==null?x[i]:y}).replace(/\$(\d)/g,(_,i)=>x[i]||'');if(!bad)return out}
 if(deep<2&&k.includes(' · ')){const p=k.split(' · '),q=p.map(x=>LET.test(x)?tr(x,zone,deep+1):x);if(q.every(x=>x!=null))return q.join(' · ')}
 return null};

/* ---------- where ---------- */
const SKIP='script,style,svg,math,textarea,code,canvas,[contenteditable],.katex,mjx-container,.dev,[data-nozh],.zhb';
/* inside questions and lessons a lone name like "Energy" stays English until the whole lesson is translated */
const ZONE='.opt,.mt-q,.ls-f,.mw,.mt-b,.mt-a,.ex-b,.fx,.la-an',FREE='[data-les],.ex-r,.fn-r,.fn-e,.ex-h,.ex-l';
const BOX='div,p,li,button,h1,h2,h3,input,textarea,label,table,ul,ol';/* never flatten a box that holds other boxes */
const INL=/^(B|I|EM|STRONG|A|SPAN|SMALL|U|SUB|SUP)$/;
/* practice exam questions stay English, like the real exam. the explanations after handing in don't */
const exam=e=>{const b=e.closest('.ex-b');return !!b&&!e.closest('.la-an,.ex-w,.why,.ex-n')};
const rec=new Map(),blk=new Map(),at=new Map();/* node -> what it said before */
const orig=n=>{const r=rec.get(n);return r&&n.data===r.z?r.o:n.data};
const lesson=()=>{const h=document.querySelector('.ls .mt-h h1');if(!h)return null;const w=document.createTreeWalker(h,4),n=w.nextNode(),S=SUB[NOW];return n&&S&&S.l[norm(orig(n))]||null};
/* half English, half Chinese in one sentence reads worse than English: change all of it or none */
const whole=(n,z)=>{const p=n.parentElement;let c=p;if(INL.test(p.tagName)&&p.parentElement&&[...p.parentElement.childNodes].some(x=>x.nodeType==3&&LET.test(orig(x))))c=p.parentElement;
 if(![...c.childNodes].some(x=>x.nodeType==3&&LET.test(orig(x))))return true;
 for(const x of c.childNodes){if(x===n||x===p)continue;if(x.nodeType==3){if(LET.test(orig(x))&&tr(orig(x),z)==null)return false}else if(x.nodeType==1&&INL.test(x.tagName)&&!x.matches(SKIP)&&x.childElementCount==0&&LET.test(x.textContent)&&x.firstChild&&x.firstChild.nodeType==3&&tr(orig(x.firstChild),z)==null)return false}
 return true};
const text=(n,L)=>{const e=n.parentElement;if(!e||!n.data.trim())return;const r=rec.get(n);if(r&&n.data===r.z)return;if(!LET.test(n.data)||e.closest(SKIP)||exam(e))return;
 const z=!!e.closest(ZONE)&&!e.closest(FREE);let v=L&&L.t[norm(n.data)];if(v==null){v=tr(n.data,z);if(v!=null&&!whole(n,z))v=null}
 if(v==null||v===n.data)return;const o=n.data,q=o.match(/^\s*/)[0]+v+o.match(/\s*$/)[0];rec.set(n,{o,z:q});n.data=q};
/* a whole sentence with bold words or links in it: matched by its plain words. {0} = its first inner element, moved over as it is */
const block=(e,B,all)=>{const was=blk.get(e);if(was){if(e.firstChild===was.f)return true;blk.delete(e)}const nk=e.childElementCount;if(!nk||nk>40)return false;const t=e.textContent;if(t.length>6000||!LET.test(t))return false;
 /* the words sit in one inner element: that one gets changed, not the box around it */
 if(nk==1&&B[norm(t)]==null&&norm(e.firstElementChild.textContent)===norm(t))return false;
 let v=B[norm(t)],G=[];if(v==null){const s=skel(e);if(s.k.length>1600)return false;G=s.G;v=B[s.k];if(v==null&&all&&!e.querySelector(BOX)){v=any(norm(t),'b');if(v!=null)G=[];else v=s.k!==norm(t)?any(s.k,'b'):null}}if(v==null)return false;
 const o=[...e.childNodes],kid=[...e.children],d=document.createElement('template');d.innerHTML=v.replace(/\{(m?)(\d+)\}/g,'<i data-zk="$1$2"></i>');
 d.content.querySelectorAll('[data-zk]').forEach(x=>{const q=x.dataset.zk;q[0]=='m'?x.replaceWith(...(G[+q.slice(1)]||[]).map(n=>n.cloneNode(true))):x.replaceWith(kid[+q]||'')});e.replaceChildren(d.content);blk.set(e,{o,f:e.firstChild,k:kid});return true};
const attr=e=>{if(e.closest('svg,.dev'))return;for(const a of['aria-label','placeholder']){const v=e.getAttribute(a);if(!v)continue;const m=at.get(e)||{};if(m[a]&&m[a].z===v)continue;const z=tr(v);if(z!=null&&z!==v){m[a]={o:v,z};at.set(e,m);e.setAttribute(a,z)}}};
const run=root=>{if(!D||!root.isConnected)return;const L=lesson();if(root.nodeType==3){text(root,L);return}if(root.nodeType!=1)return;if(root.closest(SKIP)){if(root.matches('textarea'))attr(root);return}
 const w=document.createTreeWalker(root,5,{acceptNode:n=>n.nodeType==1&&n.matches(SKIP)?2:1}),E=[root],T=[];let n;while(n=w.nextNode())(n.nodeType==3?T:E).push(n);
 for(const e of E){if(!e.isConnected)continue;if(L&&block(e,L.b))continue;if(e.closest(SKIP)||exam(e))continue;block(e,D.b,true)}
 const inB=t=>{for(let p=t.parentElement,k=t,i=0;p&&i<5;k=p,p=p.parentElement,i++){const b=blk.get(p);if(b)return !b.k.includes(k)&&!b.k.some(x=>x.contains(t))}return false};for(const t of T)if(t.isConnected&&!inB(t))text(t,L);
 if(root.matches('[aria-label],[placeholder]'))attr(root);root.querySelectorAll('[aria-label],[placeholder]').forEach(attr);extra();if(!TOP)more()};
/* under a course name: what it is about, in one or two plain lines (Chinese only) */
const extra=()=>{if(TOP)return note();const h=document.querySelector('.ka-head:not(.ka-uhead)'),c=h&&h.querySelector('.ka-code'),t=c&&D.c[norm(c.textContent)];if(!h||!t||h.parentNode.querySelector('.zh-d'))return;const p=document.createElement('p');p.className='zh-d';p.dataset.nozh=1;p.textContent=t;h.after(p)};
const note=()=>{const h=document.querySelector('.legal h1');if(!h||h.parentNode.querySelector('.zh-n'))return;const p=document.createElement('p');p.className='zh-n';p.dataset.nozh=1;p.textContent=D.x.legal;h.after(p)};

/* ---------- the Chinese font: joins the site's own font names for Chinese characters only, so no style rule changes ---------- */
let FF=null;const font=async()=>{if(!window.FontFace)return;if(!FF){const j=await get('font',null);if(!j||FF)return;const bin=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,T=bin(j.t),B=bin(j.b),HAN='U+2E80-2FFF,U+3400-9FFF',PUN='U+3000-33FF,U+FF00-FFEF';
 FF=[];for(const[n,ws]of[['Fredoka',[400,500,600,700]],['Nunito',[400,500,600,700,800]]])for(const w of ws){const big=n=='Fredoka'||w>650;FF.push(new FontFace(n,big?T:B,{weight:''+w,unicodeRange:HAN}),new FontFace(n,B,{weight:''+w,unicodeRange:PUN}))}}
 if(on)FF.forEach(f=>document.fonts.add(f))};

/* ---------- on, off ---------- */
const tidy=()=>{for(const m of[rec,blk,at])if(m.size>1500)for(const n of m.keys())if(!n.isConnected)m.delete(n)};
const mo=new MutationObserver(M=>{if(!on||!D)return;const S=new Set();for(const m of M){if(m.type=='childList'){/* a caption with bold words that got rewritten: look at all of it, not only the new pieces */const t=m.target;if(t.nodeType==1&&t.childElementCount&&t.childElementCount<13&&!t.querySelector(BOX)&&t.matches('p,li,button,h1,h2,h3,span,.sim-t'))S.add(t);else m.addedNodes.forEach(n=>S.add(n))}else S.add(m.target)}for(const n of S)if(n.isConnected&&![...S].some(x=>x!==n&&x.nodeType==1&&x.contains(n)))run(n);tidy();mo.takeRecords()});
const subj=()=>{let s=R.dataset.subj;try{s=s||window.fwHub&&fwHub.sub()}catch(_){}return s||''};const need={};
const more=async()=>{if(!on||TOP||!D)return;const s=subj();NOW=s;/* mistake book + today mix subjects: get them all */
 const W=D.f.includes(s)?[s]:document.querySelector('.opt,.fx,.mt-q,.ls-f,.bk-h')?D.f:[];
 for(const x of W)if(!need[x]){need[x]=1;get(x,null).then(j=>{if(!j){need[x]=0;return}SUB[x]=j;if(on)go()})}};
const go=()=>{run(document.body);mo.takeRecords()};
const show=()=>R.classList.remove('zh-wait');
const start=async()=>{R.lang='zh-Hans';R.classList.add('zh');font();if(!D){R.classList.add('zh-wait');setTimeout(show,1500);D=await get('ui',null);if(!D){show();on=false;R.lang='en';R.classList.remove('zh');pill();return}D.r=D.r.map(([a,b])=>[new RegExp(a),b])}
 if(!on)return show();go();mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder']});show();more()};
const stop=()=>{mo.disconnect();if(FF)FF.forEach(f=>document.fonts.delete(f));R.lang='en';R.classList.remove('zh');document.querySelectorAll('.zh-d,.zh-n').forEach(e=>e.remove());
 for(const[e,b]of blk)if(e.firstChild===b.f){e.replaceChildren(...b.o)}blk.clear();for(const[n,r]of rec)if(n.data===r.z)n.data=r.o;rec.clear();for(const[e,m]of at)for(const a in m)if(e.getAttribute(a)===m[a].z)e.setAttribute(a,m[a].o);at.clear()};
const set=v=>{if(v===on)return;on=v;v?start():stop();pill()};

/* ---------- the small button: top bar, and on the login card ---------- */
const P=[];const pill=()=>P.forEach(b=>{b.textContent=on?'EN':'中文';b.setAttribute('aria-label',on?'Switch to English':'切换到中文');b.lang=on?'en':'zh-Hans'});
const frames=()=>document.querySelectorAll('.studyf').forEach(f=>{try{f.contentWindow.klumvoZhIn&&f.contentWindow.klumvoZhIn(on)}catch(_){}});
const flip=()=>{set(!on);try{localStorage.setItem(KEY,on?'zh':'en')}catch(_){}frames()};
const css=document.createElement('style');css.textContent=`.zhb{flex:none;min-width:52px;min-height:40px;padding:4px 12px;border:3px solid #cccfe8;border-radius:99px;background:#fffdf8;color:#4b5391;font:800 16px/1.2 Nunito,"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif;cursor:pointer;white-space:nowrap}.zhb:hover{border-color:#7079b3}.zhb:focus-visible{outline:3px solid #262a55;outline-offset:2px}
header>.zhb{order:1}header>.logo{margin-right:auto}header>nav{order:0}[data-view=me] header>nav{order:2;flex-basis:100%}.lf>.zhb{position:absolute;top:16px;left:18px;z-index:3}[data-view=prof] .zhb{display:none}
@media(max-width:700px){header>nav{order:2}header>.zhb{order:1;margin-right:52px}}
.zh-wait body{visibility:hidden}.zh h1,.zh h2,.zh h3{line-height:1.25;letter-spacing:0}.zh body{line-break:strict}.zh .lp-t,.zh .ka-sn,.zh .shc span{word-break:normal;overflow-wrap:anywhere}
.zh-d{margin:0;padding:0 10px;font-size:19px;line-height:1.7;color:#4c5078;font-weight:600}.zh-n{margin:0 0 18px;padding:12px 18px;border:3px dashed #afb4d9;border-radius:18px;background:#fffdf8;font-weight:700}`;document.head.append(css);
if(TOP){const mk=h=>{const b=document.createElement('button');b.type='button';b.className='zhb';b.onclick=flip;P.push(b);h(b)},H=document.querySelector('header'),F=document.getElementById('lf');if(H)mk(b=>H.append(b));if(F)mk(b=>F.append(b));pill();
 window.klumvoZh={on:()=>on&&R.dataset.view!=='prof'};addEventListener('storage',e=>{if(e.key===KEY){set(read());frames()}})}
else{window.klumvoZhIn=set;new MutationObserver(more).observe(R,{attributes:true,attributeFilter:['data-subj']})}
if(on&&!(TOP&&R.dataset.view==='prof'))start();
})();
