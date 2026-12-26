/* phones + tablets only (iPad: only what doesn't fit), sheets: graphs phone.js can't fit get a second go (words beside a picture go under it, small letters grow), long formulas break into lines. nothing in the content changes, laptops skip this file */
(()=>{const PH=matchMedia('(max-width:700px)').matches,PAD=!PH&&matchMedia('(pointer:coarse) and (max-width:1400px)').matches;if(!PH&&!PAD)return;
const OK=()=>1,BOX='.mt.sp2 .mt-b',NS='http://www.w3.org/2000/svg',SKIP=/^(style|defs|clipPath|title|desc|marker|linearGradient)$/;
const FIT=11.4,LOW=9;
/* pictures that need a hand. key = how the words in it start. one:1 = never split, x = cut there, y = cut there first, redo = even if phone.js could, has = only if these words are in it too, no = leave phone.js's version */
const HINT={"4ˣand2ˣ+1":{x:[345]},'1row0':{one:1},row01:{one:1},'fission:':{x:[355]},'1/2=3/6':{one:1},'1st2nd3/5':{one:1},shirtbottom:{one:1},'y=sinx':{x:[230,460],has:'y=tanx'},'y=cscx':{x:[230,460],has:'y=cotx'},'Rational:':{y:[255],x:[[460]]},powerplant:{x:[359],row:1},dLxslits:{x:[430]},'v(tangent)':{x:[338],redo:1},synthesis:{no:1},'1.10V':{no:1},periodictable:{no:1},'A·elbow':{no:1}};
const words=s=>[...s.querySelectorAll('text')].map(t=>t.textContent).join('').replace(/\s+/g,'');
const hint=s=>{const w=words(s);for(const k in HINT)if(w.startsWith(k)&&(!HINT[k].has||w.includes(HINT[k].has)))return HINT[k];return{}};
const fsz=t=>parseFloat(getComputedStyle(t).fontSize);
const low=s=>{const T=[...s.querySelectorAll('text')].map(fsz).filter(Boolean).sort((a,b)=>a-b);return T[Math.floor(T.length*.15)]||0};
const mapbox=(m,b)=>{const p=[[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]].map(([x,y])=>new DOMPoint(x,y).matrixTransform(m)),X=p.map(q=>q.x),Y=p.map(q=>q.y);return[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]};
const cut=(a,c)=>c?[Math.max(a[0],c[0]),Math.max(a[1],c[1]),Math.min(a[2],c[2]),Math.min(a[3],c[3])]:a;
/* every drawn thing with its box */
const leaves=svg=>{const inv=svg.getScreenCTM().inverse(),vb=svg.viewBox.baseVal,all=[vb.x,vb.y,vb.x+vb.width,vb.y+vb.height],L=[];let n=0;
 const walk=(e,clip)=>{for(const c of e.children){if(SKIP.test(c.tagName))continue;let k=clip;const id=(c.getAttribute('clip-path')||'').match(/#([^)"']+)/);if(id){const r=svg.querySelector('[id="'+id[1]+'"] rect');if(r)k=cut(mapbox(inv.multiply(c.getScreenCTM()),{x:r.x.baseVal.value,y:r.y.baseVal.value,width:r.width.baseVal.value,height:r.height.baseVal.value}),clip)}
  if(/^(g|a|svg)$/.test(c.tagName)){walk(c,k);continue}c.dataset.i=n++;let b;try{b=c.getBBox()}catch(_){continue}if(!b.width&&!b.height)continue;const tx=c.tagName=='text',sw=tx?0:(parseFloat(getComputedStyle(c).strokeWidth)||0)/2;let q=mapbox(inv.multiply(c.getScreenCTM()),b);q=cut(cut([q[0]-sw,q[1]-sw,q[2]+sw,q[3]+sw],k),tx?null:all);
  if(q[2]<q[0]||q[3]<q[1])continue;if(c.tagName=='rect'&&q[2]-q[0]>vb.width*.95&&q[3]-q[1]>vb.height*.9)continue;const M=c.getScreenCTM();L.push({b:q,i:c.dataset.i,tx,up:tx&&Math.abs(M.b)>Math.abs(M.a),s:c.textContent.trim()})}};walk(svg,null);return L};
const grp=l=>({l,b:[Math.min(...l.map(q=>q.b[0])),Math.min(...l.map(q=>q.b[1])),Math.max(...l.map(q=>q.b[2])),Math.max(...l.map(q=>q.b[3]))]}),wid=g=>g.b[2]-g.b[0];
/* loose lines of words, like the note beside a picture. not the letters of a tree or a row of labels */
const note=(g,fs)=>g.l.every(q=>q.tx&&!q.up)&&g.l.map(q=>q.s).join('').length>18&&(()=>{const Y=g.l.map(q=>(q.b[1]+q.b[3])/2).sort((a,b)=>a-b),X=g.l.map(q=>q.b[0]),flush=Math.max(...X)-Math.min(...X)<3;return Y.every((y,i)=>!i||y-Y[i-1]<fs*(flush?3.3:1.95))})();
const split=(L,fs)=>{const G=[];for(const q of [...L].sort((a,b)=>a.b[0]-b.b[0])){const g=G[G.length-1];if(g&&q.b[0]<=g.b[2]+6){g.l.push(q);g.b=grp(g.l).b}else G.push(grp([q]))}
 const real=g=>note(g,fs)||wid(g)>=80&&(g.l.filter(q=>!q.tx).length>=2||g.l.some(q=>!q.tx&&q.b[3]-q.b[1]>60));
 for(let i;G.length>1&&(i=G.findIndex(g=>!real(g)))>=0;){const a=i?G[i].b[0]-G[i-1].b[2]:1e9,b=i<G.length-1?G[i+1].b[0]-G[i].b[2]:1e9,j=i<G.length-1&&G[i].l.every(q=>q.up)?i:a<=b?i-1:i;G.splice(j,2,grp([...G[j].l,...G[j+1].l]))}return G};
const by=(L,X,ax)=>{const R=[];for(const q of L){const c=(q.b[ax]+q.b[ax+2])/2,i=X.filter(x=>c>x).length;(R[i]=R[i]||[]).push(q)}return R.filter(Boolean).map(grp)};
const fig=(svg,src,many)=>{const A=(svg.closest('figure')||svg.parentElement).clientWidth;const old=svg.cloneNode(true);
 /* back to how it was drawn */
 svg.replaceChildren(...[...src.childNodes].map(n=>n.cloneNode(true)));svg.setAttribute('viewBox',src.getAttribute('viewBox'));
 const fs=low(svg),L=leaves(svg),h=hint(svg);if(!L.length||!fs)return false;
 let G=h.one?[grp(L)]:h.y?by(L,h.y,1).flatMap((g,i)=>h.x&&h.x[i]?by(g.l,h.x[i],0):h.x?[g]:split(g.l,fs)):h.x?by(L,h.x,0):split(L,fs);
 const pad=4,want=A*fs/FIT,w=g=>wid(g)+pad*2,all=grp(L);if(w(all)<=want*(many?-1:G.some(g=>note(g,fs))?.85:1.12)&&!h.x&&!h.y)G=[all];
 const rows=[];let r;for(const g of G){if(r&&!h.x&&!h.y&&r.w+w(g)+10<=want*1.08||r&&h.pair&&r.g.length<h.pair){r.g.push(g);r.w+=w(g)+10}else rows.push(r={g:[g],w:w(g)})}
 let W=Math.max(want*.86,...rows.map(r=>r.w)),y=0;const kids=[...svg.childNodes],keep=kids.filter(n=>SKIP.test(n.nodeName)),draw=kids.filter(n=>!keep.includes(n)),add=[];
 const many2=r=>rows.length>1&&r.g.length==1&&note(r.g[0],fs);const near=svg.closest('figure'),say=[near,near&&near.nextElementSibling,near&&near.previousElementSibling].map(e=>e&&!/^H\d/.test(e.tagName)?e==near?[...e.querySelectorAll('figcaption')].map(x=>x.textContent).join(' '):e.textContent:'').join(' '),pics=G.filter(g=>!note(g,fs)),tag=rows.length>1&&pics.length==G.length&&(!G.every(g=>g.l.some(q=>q.tx&&/[a-z]{4}/i.test(q.s)))||/\bLeft: /.test(say))&&(/\bleft\b/i.test(say)&&/\bright\b/i.test(say)||/\b(Left|Right): |[Gg]oes (left|right)|\b[Oo]n the (left|right)\b/.test(say))?({2:['left','right'],3:['left','middle','right']})[G.length]:null;let ti=0;
 for(const r of rows){const t=Math.min(...r.g.map(g=>g.b[1]))-pad,b=Math.max(...r.g.map(g=>g.b[3]))+pad;let x=(W-r.w)/2;const up=tag?fs*1.6:0;
  const bk=many2(r)?Math.max(1,Math.min(1.9,FIT*1.08*W/(fs*A),W/w(r.g[0]))):1;if(bk>1)x=(W-r.w*bk)/2;for(const g of r.g){if(tag){const l=document.createElementNS(NS,'text');l.setAttribute('x',x+w(g)/2);l.setAttribute('y',y+fs);l.setAttribute('style',`font:700 ${fs}px Nunito,sans-serif;fill:#6258a6;text-anchor:middle`);l.textContent=tag[ti++];add.push(l)}
   const s=document.createElementNS(NS,'svg');for(const[k,v]of Object.entries({x,y:y+up,width:w(g)*bk,height:(b-t)*bk,viewBox:[g.b[0]-pad,t,w(g),b-t].join(' '),overflow:'visible'}))s.setAttribute(k,v);if(bk>1)s.dataset.nt='';const mine=new Set(g.l.map(q=>q.i));
   for(const n of draw){const c=n.cloneNode(true);if(c.nodeType!=1)continue;if(c.dataset.i!=null&&!mine.has(c.dataset.i))continue;c.querySelectorAll('[data-i]').forEach(e=>mine.has(e.dataset.i)||e.remove());s.append(c)}add.push(s);x+=w(g)+10}y+=(b-t)*bk+12+up}
 draw.forEach(n=>n.remove());svg.append(...add);let V=[0,0,W,y-12];svg.setAttribute('viewBox',V.join(' '));svg.removeAttribute('width');svg.removeAttribute('height');
 /* letters still small: make only the letters bigger, as long as none of them touch */
 let k=1;const eff=()=>fs*k*A/V[2];if(eff()<FIT-.4&&!h.nogrow){const inv=svg.getScreenCTM().inverse(),T=[...svg.querySelectorAll('text')].filter(t=>!t.closest('[data-nt]')),ob=[...svg.querySelectorAll('ellipse,circle,rect')].map(e=>mapbox(inv.multiply(e.getScreenCTM()),e.getBBox())).filter(b=>b[2]-b[0]>12&&b[3]-b[1]>12),B=T.map(t=>mapbox(inv.multiply(t.getScreenCTM()),t.getBBox())),bx=[...svg.querySelectorAll('rect')].map(e=>mapbox(inv.multiply(e.getScreenCTM()),e.getBBox()));
  const an=T.map(t=>getComputedStyle(t).textAnchor),turn=T.map(t=>{const m=t.getScreenCTM();return Math.abs(m.b)>Math.abs(m.a)});
  const at=(i,k)=>{const b=B[i],w=(b[2]-b[0])*(k-1),h=(b[3]-b[1])*(k-1),f={start:0,middle:.5,end:1}[an[i]]??.5;return turn[i]?[b[0]-w/2,b[1]-h/2,b[2]+w/2,b[3]+h/2]:[b[0]-w*f,b[1]-h/2,b[2]+w*(1-f),b[3]+h/2]};
  const hit=(a,b)=>{const x=Math.min(a[2],b[2])-Math.max(a[0],b[0]),y=Math.min(a[3],b[3])-Math.max(a[1],b[1]);return x>-3&&y>(a[3]-a[1])*.2};
  const home=B.map(b=>bx.filter(r=>r[0]<=b[0]+1&&r[2]>=b[2]-1&&r[1]<=b[1]+4&&r[3]>=b[3]-4).sort((a,b)=>(a[2]-a[0])-(b[2]-b[0]))[0]);
  const try_=k=>{const N=B.map((_,i)=>at(i,k));for(let i=0;i<N.length;i++){if(home[i]&&(N[i][0]<home[i][0]+1||N[i][2]>home[i][2]-1))return;if(ob.some(o=>hit(N[i],o)&&!hit(B[i],o)))return;for(let j=0;j<i;j++)if(hit(N[i],N[j])&&!hit(B[i],B[j]))return}
   const x0=Math.min(0,...N.map(b=>b[0]-2)),y0=Math.min(0,...N.map(b=>b[1])),x1=Math.max(W,...N.map(b=>b[2]+2)),y1=Math.max(V[3],...N.map(b=>b[3]));return[x0,y0,x1-x0,y1-y0]};
  let best=null;for(let q=1.04;q<=2.1;q+=.04){const v=try_(q);if(!v)break;const e=fs*q*A/v[2];if(!best||e>best.e)best={q,v,e};if(e>=FIT)break}
  if(best){k=best.q;V=best.v;svg.setAttribute('viewBox',V.join(' '));T.forEach((t,i)=>{const b=t.getBBox(),f={start:0,middle:.5,end:1}[an[i]]??.5,cx=b.x+b.width*(turn[i]?.5:f),cy=b.y+b.height/2;const own=t.getAttribute('transform')||'';t.setAttribute('transform',`${own} translate(${cx} ${cy}) scale(${k.toFixed(3)}) translate(${-cx} ${-cy})`)})}}
 const e=eff();if(e<10.9&&!many&&G.length==1&&!h.one&&split(L,fs).length>1)return fig(svg,src,1);svg.dataset.ph='mp'+rows.length;svg.dataset.fs=fs*k/V[2];svg.dataset.e=e.toFixed(1);delete svg.dataset.pw;if(e<(rows.length>1?7.6:LOW))svg.dataset.pw=Math.round(A*Math.min(2.2,10.5/e));
 return true};
/* long formulas: every part on its own line, then a new line at = if one part is still too long */
const kids=m=>{let r=m.querySelector('semantics')||m;for(;;){const c=[...r.children].filter(x=>x.tagName!='annotation');if(c.length==1&&/^(mrow|mstyle)$/.test(c[0].tagName))r=c[0];else return[r,c]}};
const ML='http://www.w3.org/1998/Math/MathML';
const room=p=>{const c=getComputedStyle(p);return p.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)};
const blk=e=>{let p=e.parentElement;while(p&&p.clientWidth<60)p=p.parentElement;return p||document.body};
const math=(sp,max)=>{const m=sp.querySelector('math');const card=sp.closest('.ptc');if(!m||sp.dataset.mpl||sp.closest('table')&&!card&&!max)return;const small=sp.classList.contains('big')||(card||PAD)&&(m.querySelector('mrow')||m).getBoundingClientRect().width>(PAD&&!sp.closest('.pv,td,th')?room(blk(sp)):sp.closest('.pv,td,th').clientWidth)+1||max?.7:parseFloat(sp.style.fontSize)||1;if(small>=.93)return;sp.dataset.mpl=1;
 const p=blk(sp),W=max||room(p),old=sp.style.fontSize,[,c]=kids(m),wide=(l,g=0)=>l.querySelector('mstyle').getBoundingClientRect().width>W+1-g;
 const make=a=>{const d=document.createElementNS(ML,'math'),q=document.createElementNS(ML,'mrow'),s=document.createElementNS(ML,'mstyle');d.setAttribute('class','mpl');s.setAttribute('displaystyle','true');s.setAttribute('scriptlevel','0');s.append(...a.map(x=>x.cloneNode(true)));q.append(s);d.append(q);return d};
 const S=[[]];for(const n of c){if(n.tagName=='mspace'&&parseFloat(n.getAttribute('width'))>=1||n.tagName=='mtext'&&/^\s{2,}$/.test(n.textContent))S.push([]);else if(S[S.length-1].length||n.tagName!='mtext'||n.textContent.trim())S[S.length-1].push(n)}
 const src=m.cloneNode(true);sp.style.fontSize='';sp.classList.remove('big');sp.classList.add('mpw');const P=S.filter(x=>x.length).map(make);m.replaceWith(...P);
 for(const l of P){if(!wide(l))continue;const c=[...l.querySelector('mstyle').children];
  /* first at = , then at + − × too (never inside brackets), last after a comma */
  let dp=0;const D=c.map(n=>{const t=n.textContent.trim();if(n.tagName=='mo'&&/^[)\]]$/.test(t))dp--;const d=dp;if(n.tagName=='mo'&&/^[(\[]$/.test(t))dp++;return d}),at=(t,after)=>c.map((n,i)=>i&&i<c.length-1&&n.tagName=='mo'&&t.test(n.textContent.trim())&&(after||D[i]==0)?i+(after?1:0):0).filter(Boolean);
  let first=null;for(const I of[at(/^[=≈→⇒]$/),at(/^[=≈→⇒+−×-]$/),at(/^,$/,1)]){if(!I.length)continue;const Q=[];let a=0;for(const i of[...I,c.length]){Q.push(c.slice(a,i));a=i}
   const out=[];let cur=null,el=null;for(const q of Q){if(cur){const n=make([...cur,...q]);l.before(n);if(!wide(n,out.length>1?16:0)){el.remove();out[out.length-1]=el=n;cur=[...cur,...q];continue}n.remove()}el=make(q);l.before(el);out.push(el);cur=q}
   if(out.length>1&&!out.some((o,i)=>wide(o,i?16:0))){l.remove();out.slice(1).forEach(o=>o.classList.add('mpc'));break}if(!first&&out.length>1)first=out.map(o=>o.cloneNode(true));out.forEach(o=>o.remove())}
  if(first&&l.isConnected){l.replaceWith(...first);first.slice(1).forEach(o=>o.classList.add('mpc'))}}
 const w=Math.max(...[...sp.querySelectorAll('.mpl')].map(e=>e.querySelector('mstyle').getBoundingClientRect().width+(e.matches('.mpc')?16:0)));
 if(w>W+1){if(sp.querySelectorAll('.mpl').length<2){sp.replaceChildren(src);sp.classList.remove('mpw');sp.style.fontSize=Math.max(.68,W/w*.98)+'em'}else sp.style.fontSize=Math.max(.68,W/w*.98)+'em'}};
/* formula tables phone.js leaves alone (2 columns, or no plain header) and that still slide: every row becomes a card, same look as phone.js */
const table=t=>{const b=t.parentElement,R=[...t.rows];if(b.scrollWidth<=b.clientWidth+1||t.matches('.ptc')||R.length<2||b.matches('.ptw'))return;const H=[...R[0].cells];if(H.length>3||!H.every(c=>c.tagName=='TH')||t.querySelector('[colspan]:not([colspan="1"]),[rowspan]:not([rowspan="1"])')||R.some(r=>r.cells.length!=H.length))return;
 const name=H.length==2&&!H[0].querySelector('.katex,math')&&[...R].slice(1).every(r=>!r.cells[0].querySelector('.katex,math'));t.dataset.fit='';t.classList.add('ptc');R.slice(1).forEach(r=>[...r.cells].forEach((c,i)=>{if(name)return;const s=document.createElement('span');s.className='ph';s.innerHTML=H[i].innerHTML;const v=document.createElement('span');v.className='pv';v.append(...c.childNodes);c.append(s,v)}))};
const seen=new WeakMap();
const keepSrc=()=>{if(OK())document.querySelectorAll(BOX+' figure svg:not([data-ph]):not(svg svg)').forEach(s=>s.viewBox&&s.viewBox.baseVal&&s.viewBox.baseVal.width&&seen.set(s,s.cloneNode(true)))};
/* tablets + phones sideways: tighter table, then formulas in it on two lines */
const slim=t=>{const b=t.parentElement,over=()=>b.scrollWidth>b.clientWidth+1;if(!over())return;t.classList.add('mpt');if(!over())return;const K=[...t.querySelectorAll('.katex')].map(k=>[k,(k.querySelector('mrow')||k).getBoundingClientRect().width]).sort((a,b)=>b[1]-a[1]);for(const[k,w]of K){if(!over())break;if(w>150)math(k,w*.7)}};
const pad=()=>{document.querySelectorAll('.mt.sp2 .mt-b figure svg:not([data-mp]):not(svg svg)').forEach(s=>{s.dataset.mp='';const A=(s.closest('figure')||s.parentElement).clientWidth,v=s.viewBox&&s.viewBox.baseVal;if(!A||!v||!v.width||low(s)*A/v.width>=10)return;const o=s.cloneNode(true);try{fig(s,o);delete s.dataset.pw}catch(e){s.replaceChildren(...o.childNodes);s.setAttribute('viewBox',o.getAttribute('viewBox'))}});
 document.querySelectorAll(BOX+' .katex:not([data-mpl])').forEach(m=>{if(!m.closest('table'))try{math(m)}catch(e){}});document.querySelectorAll(BOX+' table:not([data-mp])').forEach(t=>{if(!t.offsetWidth)return;t.dataset.mp='';slim(t)})};
const go=()=>{if(PAD)return pad();document.querySelectorAll(BOX+' figure svg[data-ph]:not([data-mp]):not(svg svg)').forEach(s=>{s.dataset.mp='';const o=seen.get(s),A=(s.closest('figure')||s.parentElement).clientWidth;if(!o||!A)return;const h=hint(o);if(h.no||!s.dataset.pw&&!h.one&&!h.redo&&low(s)*A/s.viewBox.baseVal.width>=10.6)return;const was=s.cloneNode(true);try{fig(s,o)}catch(e){console.log('phone-math',e.message);s.replaceChildren(...was.childNodes);s.setAttribute('viewBox',was.getAttribute('viewBox'));Object.assign(s.dataset,was.dataset)}});
 document.querySelectorAll(BOX+' table[data-ph]:not([data-mp])').forEach(t=>{if(!t.offsetWidth)return;t.dataset.mp='';table(t)});
 /* the page's own sizer can't see that the letters were made bigger */
 document.querySelectorAll(BOX+' .mt-sv.wide>svg[data-e]:not([data-pw])').forEach(s=>{s.style.width='';s.parentElement.classList.remove('wide')});
 document.querySelectorAll(BOX+' .katex[style*=font-size]:not([data-mpl]),'+BOX+' .katex.big:not([data-mpl]),'+BOX+' .ptc .katex:not([data-mpl])').forEach(m=>{try{math(m)}catch(e){console.log('phone-math',e.message)}});
 document.querySelectorAll(BOX+' p>span[style*=nowrap]').forEach(e=>{if(e.offsetWidth>e.parentElement.clientWidth)e.style.whiteSpace='normal'})};
/* the math font can land after a formula was measured: shrink the ones that no longer fit */
document.fonts.addEventListener('loadingdone',()=>document.querySelectorAll(BOX+' .katex[data-mpl]').forEach(sp=>{if(!sp.offsetWidth||sp.closest('table')&&!sp.closest('.ptc'))return;const W=room(blk(sp)),w=Math.max(...[...sp.querySelectorAll('math')].map(m=>(m.querySelector('mstyle,mrow')||m).getBoundingClientRect().width+(m.matches('.mpc')?16:0)));if(w>W+1)sp.style.fontSize=Math.max(.6,(parseFloat(sp.style.fontSize)||1)*W/w*.98)+'em'}));
new MutationObserver(()=>{keepSrc();queueMicrotask(go)}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['style']})})();
