/* math lessons, shared part (not a unit): $...$ in lesson text becomes real math, and "mg" = a graph you can drag.
   PRO.math(1,{...lessons}) adds a unit. PRO.mg.name={...} adds a graph, used as {t:'sim',s:'mg',arg:'name'}. gr:{...} on any step = the same graph, still. */
(()=>{
const P=PRO,K=P.kit,INK=K.INK,C=['#3f55b8','#d0702a','#0a9088'],esc=P.esc;
/* ---------- small tex: \frac \sqrt[n] ^ _ greek \le \ge \ne \pm \infty \to \cdot \times \sin..\log \text{} \left( \right) ---------- */
const SY={pi:'π',theta:'θ',alpha:'α',beta:'β',Delta:'Δ',omega:'ω',le:'≤',ge:'≥',ne:'≠',pm:'±',infty:'∞',to:'→',cdot:'·',times:'×',div:'÷',approx:'≈',circ:'∘',in:'∈',R:'ℝ',cup:'∪',lt:'<',gt:'>',quad:' '};
const FNS=/^(sin|cos|tan|csc|sec|cot|log|ln)$/,LET=/^(pi|theta|alpha|beta|Delta|omega|infty|R)$/;
const tex=s=>{const T=s.match(/\\[a-zA-Z]+|\\[ ,;{}]|(?<=[_^])\d|\d+(?:\.\d+)?|\S/g)||[];let i=0;
 const mo=(c,a='')=>`<mo${a}>${esc(c)}</mo>`,row=L=>L.length==1?L[0]:`<mrow>${L.join('')}</mrow>`;
 const arg=()=>{const t=T[i];if(t=='{'){i++;return row(list('}'))}return one()[0]};
 const list=end=>{const o=[];let prev=0;while(i<T.length&&T[i]!=end){if(end==')'&&T[i]=='\\right')break;const [h,k]=scr(prev);if(k==3){if(prev==2)o.push('<mspace width=".17em"/>');o.push(h);const n=T[i];if(n&&n!='('&&n!='\\left'&&n!=end)o.push('<mspace width=".17em"/>');prev=1}else{o.push(h);prev=k}}i++;return o};
 /* kinds: 1 = sign or open bracket, 2 = a value, 3 = sin, cos, log... */
 const one=prev=>{const t=T[i++];if(t==null)return['',2];if(t=='{')return[row(list('}')),2];
  if(t=='\\frac'){const a=arg(),b=arg();return[`<mfrac>${a}${b}</mfrac>`,2]}
  if(t=='\\sqrt'){let n='';if(T[i]=='['){i++;while(T[i]!=']')n+=T[i++];i++}const a=arg();return[n?`<mroot>${a}<mn>${n}</mn></mroot>`:`<msqrt>${a}</msqrt>`,2]}
  if(t=='\\left'){const c=T[i++],o=list(')');/* now at \right's bracket */const e=T[i-1]=='\\right'?T[i++]:')';return[`<mrow>${mo(c)}${o.join('')}${mo(e)}</mrow>`,2]}
  if(t=='\\text'){let x='';i++;while(T[i]!='}')x+=(x&&!/^[,.]$/.test(T[i])?' ':'')+T[i++];i++;return[`<mtext>${esc(x)}</mtext>`,2]}
  if(/^\\[ ,;]$/.test(t)||t=='\\quad')return[`<mspace width="${t=='\\quad'?1:.25}em"/>`,1];
  if(t[0]=='\\'){const n=t.slice(1);if(FNS.test(n))return[`<mi>${n}</mi>`,3];if(LET.test(n))return[`<mi>${SY[n]}</mi>`,2];if(!SY[n])throw Error('tex '+t+' in '+s);return[mo(SY[n],n=='pm'&&prev!=2?' form="prefix"':''),1]}
  if(/^\d/.test(t))return[`<mn>${t}</mn>`,2];if(/^[a-zA-Z]$/.test(t))return[`<mi>${t}</mi>`,2];
  if(t=='('||t=='[')return[mo(t,' stretchy="false"'),1];if(t==')'||t==']')return[mo(t,' stretchy="false"'),2];if(t=='|')return[mo('|',' form="prefix" stretchy="false" lspace="0" rspace="0"'),prev==2?2:1];
  if(t=='-'||t=='+')return[mo(t=='-'?'−':'+',prev!=2?' form="prefix" lspace="0" rspace="0"':''),1];if(t=="'")return[mo('′'),2];if(t=='%'||t=='!'||t=='°')return[mo(t,' lspace="0" rspace="0"'),2];if(t==',')return[mo(','),1];return[mo(t),1]};
 const scr=prev=>{let [h,k]=one(prev),b='',p='';while(T[i]=='^'||T[i]=='_'){const c=T[i++],a=arg();if(c=='^')p=a;else b=a}if(b&&p)h=`<msubsup>${h}${b}${p}</msubsup>`;else if(p)h=`<msup>${h}${p}</msup>`;else if(b)h=`<msub>${h}${b}</msub>`;return[h,k]};
 /* a long line can break before = and, if it is really long, before + and − */
 return `<span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"${/frac/.test(s)?' displaystyle="true"':''}>${row(list())}</math></span>`};
const cut=x=>{const T=x.match(/\\left|\\right|\\[a-zA-Z]+|\\[ ,;{}]|(?<=[_^])\d|\d+(?:\.\d+)?|\s+|\S/g),o=[''],long=x.length>14,pl=[];let d=0,prev='';
 T.forEach((t,i)=>{if(t=='('){let n=0,k=i,e=0;do{if(T[k]=='(')e++;if(T[k]==')')e--;n+=T[k].length;k++}while(e&&k<T.length);pl.push(n)}
  const top=!d&&prev,out=pl.length-(t=='('?1:0)==0;
  if(top&&(x.length>9&&/^(=|\\approx)$/.test(t)&&out||long&&/^[+-]$/.test(t)&&(out||pl[pl.length-1]>12)&&!/^(=|\\[a-z]+|[(<>+-])$/.test(prev)||long&&out&&t=='\\div'||long&&t=='('&&out&&(prev==')'||prev=='^n')))o.push('');
  if(t=='{'||t=='\\left')d++;if(t=='}'||t=='\\right')d--;if(t==')')pl.pop();o[o.length-1]+=t;if(t.trim())prev=prev=='^'&&!d?'^n':prev==')'&&t=='^'?'^':t});return o};
const REL=/^(<span[^>]*><math[^>]*>(?:<mrow>)?)<mo( form="prefix" lspace="0" rspace="0")?>([=≈+−])<\/mo>/;
const M=P.tex=s=>String(s).replace(/\$([^$]+)\$([,.:;?!)]?)/g,(_,x,e)=>{const L=cut(x).map((c,i)=>i?tex(c).replace(REL,(_,a,b,o)=>`${a}<mo form="infix" lspace=".${/[=≈]/.test(o)?28:22}em" rspace=".${/[=≈]/.test(o)?28:22}em">${o}</mo>`):tex(c)),z=L.pop();return[...L,e?`<span style="white-space:nowrap">${z}${e}</span>`:z].join('<wbr>')});
const deep=x=>typeof x=='string'?M(x):Array.isArray(x)?x.map(deep):x;
/* ---------- a unit ---------- */
P.math=(no,lessons)=>{for(const id in lessons){const L=lessons[id];L.t=M(L.t);L.sum=deep(L.sum);L.steps=L.steps.map(x=>{const o={...x};for(const k in o)if(!['t','f','s','arg','g','gr','keys'].includes(k)&&!(k=='a'&&(x.t=='type'||x.t=='num'))&&typeof o[k]!='number')o[k]=deep(o[k]);/* order rows are flex boxes: keep words + math together */const W1=z=>/<math/.test(z)?`<span style="font:inherit;color:inherit">${z}</span>`:z;if(x.t=='order')o.o=o.o.map(W1);if(o.gr){o.svg=still(o.gr);delete o.gr}return o})}
 P.unit('math|'+no,{sets:['math-u'+no],px:{},rub:{},bl:{},lessons})};
/* ---------- graphs ---------- */
const W=360,H=330,PD=10;let uid=0;
const num=v=>String(Math.round(v*100)/100).replace('-','−');
const piL=v=>{const n=Math.round(v/Math.PI*12);if(!n)return '0';let a=n,b=12;const g=(x,y)=>y?g(y,x%y):Math.abs(x),d=g(a,b);a/=d;b/=d;return (a<0?'−':'')+(Math.abs(a)==1?'':Math.abs(a))+'π'+(b==1?'':'/'+b)};
P.piL=piL;P.numL=num;
const TX=(x,y,t,o='')=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="20" fill="${INK}" paint-order="stroke" stroke="#fbf9f2" stroke-width="5" stroke-linejoin="round" ${o}>${t}</text>`;
const sc=G=>{const [x0,x1]=G.x,[y0,y1]=G.y;return{X:x=>PD+(x-x0)/(x1-x0)*(W-2*PD),Y:y=>PD+(y1-y)/(y1-y0)*(H-2*PD),ix:p=>x0+(p-PD)/(W-2*PD)*(x1-x0),iy:p=>y1-(p-PD)/(H-2*PD)*(y1-y0)}};
const val=(f,v)=>typeof f=='function'?f(v):f||[];
const draw=(G,v,live)=>{const S=sc(G),[x0,x1,xs]=G.x,[y0,y1,ys]=G.y,id='mg'+(++uid),span=y1-y0,o=[],late=[];
 const cy=S.Y(Math.min(Math.max(0,y0),y1)),cx=S.X(Math.min(Math.max(0,x0),x1));
 const tick=(a,b,s)=>{const L=[];for(let i=Math.ceil(a/s-1e-9);i*s<=b+1e-9;i++)L.push(i*s);return L};
 o.push(`<clipPath id="${id}"><rect x="${PD}" y="${PD}" width="${W-2*PD}" height="${H-2*PD}"/></clipPath>`);
 const xt=tick(x0,x1,xs),yt=tick(y0,y1,ys);for(const t of xt)o.push(`<path d="M${S.X(t)} ${PD}V${H-PD}" stroke="#e6e4dc" stroke-width="1.5"/>`);for(const t of yt)o.push(`<path d="M${PD} ${S.Y(t)}H${W-PD}" stroke="#e6e4dc" stroke-width="1.5"/>`);
 o.push(`<path d="M${PD} ${cy}H${W-PD}M${cx} ${PD}V${H-PD}" stroke="#8d8fa8" stroke-width="2.5"/>`);
 const nx=G.x[3]||Math.ceil(xt.length/5),ny=G.y[3]||Math.ceil(yt.length/5);
 for(const t of xt)if(Math.abs(t)>1e-9&&Math.round(t/xs)%nx==0&&S.X(t)>24&&S.X(t)<W-24)late.push(TX(S.X(t),Math.min(cy+21,H-6),G.pi?piL(t):num(t),'text-anchor="middle" font-size="17" style="font-size:17px"'));
 for(const t of yt)if(Math.abs(t)>1e-9&&Math.round(t/ys)%ny==0&&S.Y(t)>22&&S.Y(t)<H-16)late.push(TX(cx+(cx>W-50?-7:7),S.Y(t)+6,num(t),`text-anchor="${cx>W-50?'end':'start'}" style="font-size:17px"`));
 for(const [a,b] of val(G.sh,v))o.push(`<rect x="${S.X(Math.max(a,x0))}" y="${PD}" width="${Math.max(0,S.X(Math.min(b,x1))-S.X(Math.max(a,x0)))}" height="${H-2*PD}" fill="#d9b04f" opacity=".28"/>`);
 const ds='stroke="#7a5ca8" stroke-width="3" stroke-dasharray="4 7" stroke-linecap="round" fill="none"',va=val(G.va,v);
 for(const a of va)if(a>=x0&&a<=x1)o.push(`<path d="M${S.X(a)} ${PD}V${H-PD}" ${ds}/>`);for(const a of val(G.ha,v))o.push(`<path d="M${PD} ${S.Y(a)}H${W-PD}" ${ds}/>`);
 for(const [m,b,c] of val(G.li,v))o.push(`<path clip-path="url(#${id})" d="M${S.X(x0)} ${S.Y(m*x0+b)}L${S.X(x1)} ${S.Y(m*x1+b)}" ${c==null?ds:`stroke="${C[c]}" stroke-width="4" fill="none"`}/>`);
 val(G.fn,v).forEach((F,k)=>{const f=F.f||F,N=300;let d='',on=0,last=null;for(let i=0;i<=N;i++){const x=x0+(x1-x0)*i/N,y=f(x,v),cut=last!=null&&(Math.abs(y-last)>span*1.5&&y*last<0||va.some(a=>a>x-(x1-x0)/N&&a<=x));const pt=(x,y)=>S.X(x).toFixed(1)+' '+S.Y(Math.min(Math.max(y,y0-span),y1+span)).toFixed(1),h=(x1-x0)/N,edge=(g,b)=>{for(let q=0;q<40;q++){const m=(g+b)/2;isFinite(f(m,v))?g=m:b=m}return g},near=(e,to)=>[1e-9,1e-6,1e-4,1e-3,.01,.03,.1,.3].map(q=>e+(to-e)*q);
    if(!isFinite(y)){if(on)near(edge(x-h,x),x-h).reverse().forEach(z=>d+='L'+pt(z,f(z,v)));on=0;last=null;continue}
    if(!on&&i&&!isFinite(f(x-h,v))){near(edge(x,x-h),x).forEach((z,q)=>d+=(q?'L':'M')+pt(z,f(z,v)));on=1}else if(cut)on=0;d+=(on?'L':'M')+S.X(x).toFixed(1)+' '+S.Y(Math.min(Math.max(y,y0-span),y1+span)).toFixed(1);on=1;last=y}
  o.push(`<path clip-path="url(#${id})" d="${d}" fill="none" stroke="${F.c==null?C[k%3]:F.c=='g'?'#9a9cb4':C[F.c]}" stroke-width="${F.c=='g'?3:4.5}" ${F.d?'stroke-dasharray="9 7"':''} stroke-linejoin="round"/>`);
  if(F.l){const q=val(F.at,v);late.push(TX(S.X(q[0]),S.Y(q[1]),F.l))}});
 if(G.svg)o.push(G.svg(v,S));o.push(...late);
 for(const [x,y,l,open,dx,dy] of val(G.pt,v)){if(x<x0-1e-9||x>x1+1e-9||y<y0-1e-9||y>y1+1e-9)continue;o.push(`<circle cx="${S.X(x)}" cy="${S.Y(y)}" r="7" fill="${open?'#fbf9f2':INK}" stroke="${INK}" stroke-width="3"/>`);if(l){const r=S.X(x)>W-110;o.push(TX(S.X(x)+(dx==null?r?-12:12:dx),S.Y(y)+(dy==null?-11:dy),l,r&&dx==null||dx<0?'text-anchor="end"':''))}}
 if(live)(G.dr||[]).forEach((D,i)=>{const [x,y]=D.at(v);o.push(`<g data-h="${i}" style="cursor:grab;touch-action:none"><circle cx="${S.X(x)}" cy="${S.Y(y)}" r="34" fill="transparent"/><circle cx="${S.X(x)}" cy="${S.Y(y)}" r="16" fill="#6b74ad" stroke="#fff" stroke-width="4"/><circle cx="${S.X(x)}" cy="${S.Y(y)}" r="5" fill="#fff"/></g>`)});
 return o.join('')};
const box=(c,l)=>`<svg viewBox="0 0 ${W} ${H}" class="simv" role="img"${l?` aria-label="${esc(l)}"`:''}>${c}</svg>`;
const key=L=>L?`<p class="sim-k">${L.map(([c,t])=>`<span><i class="dt" style="--c:${C[c]}"></i>${M(t)}</span>`).join(' ')}</p>`:'';
const still=P.still=G=>`<div class="sim">${box(draw(G,{...G.v}),G.alt||'graph')}${key(G.key)}</div>`;
P.mg={};P.draw=draw;
/* G: x,y=[from,to,step], v=start numbers, fn, sl=[[name,label,min,max,step]], dr=[{at,to}] points to drag, eq(v)=tex, t(v)=words, go=[[task, test(v)]], end=last words */
P.sims({mg(el,done){const G=P.mg[el.dataset.arg],v={...G.v};let g=0;const go=G.go||[];
 el.innerHTML=`${G.eq?'<p class="sim-e"></p>':''}${box('',G.alt||'graph u can move')}${key(G.key)}<p class="sim-t" role="status"></p>${(G.sl||[]).map(([k,l,a,b,s])=>`<label class="sim-l mg-l"><span>${M(l)}</span><b data-n="${k}"></b><input type="range" data-r="${k}" min="${a}" max="${b}" step="${s}" value="${v[k]}" aria-label="${esc(l.replace(/[$\\]/g,''))}"></label>`).join('')}${(G.bt||[]).length?`<div class="mt-row">${G.bt.map(([l],i)=>`<button class="ka-tool chip" data-b="${i}">${M(l)}</button>`).join('')}</div>`:''}`;
 const sv=el.querySelector('.simv'),t=el.querySelector('.sim-t'),e=el.querySelector('.sim-e');
 const show=()=>{sv.innerHTML=draw(G,v,1);if(e)e.innerHTML=M('$'+G.eq(v)+'$');for(const n of el.querySelectorAll('[data-n]')){const k=n.dataset.n,z=(G.sl.find(q=>q[0]==k)||[])[5];n.textContent=z?z(v[k]):num(v[k])}for(const r of el.querySelectorAll('[data-r]'))if(document.activeElement!==r)r.value=v[r.dataset.r];
  t.innerHTML=(g<go.length?`<b>${go.length>1?`${g+1} of ${go.length}: `:''}${M(go[g][0])}</b>`:`<b class="mg-ok">✓</b> ${M(typeof G.end=='function'?G.end(v):G.end||'yep!')}`)+(G.t?`<br>${M(G.t(v))}`:'')};
 const test=()=>{while(g<go.length&&go[g][1](v)){g++;if(g>=go.length)done()}show()};
 el.querySelectorAll('[data-r]').forEach(r=>{r.oninput=()=>{v[r.dataset.r]=+r.value;if(G.fix)G.fix(v,r.dataset.r);show()};r.onchange=test});
 el.onclick=q=>{const b=q.target.closest('[data-b]');if(b){G.bt[+b.dataset.b][1](v);test()}};
 const S=sc(G);let h=null;const at=q=>{const r=sv.getBoundingClientRect();return[S.ix((q.clientX-r.left)/r.width*W),S.iy((q.clientY-r.top)/r.height*H)]};
 sv.addEventListener('pointerdown',q=>{const n=q.target.closest('[data-h]');if(!n)return;q.preventDefault();h=+n.dataset.h;try{sv.setPointerCapture(q.pointerId)}catch(_){}});
 sv.addEventListener('touchmove',q=>{if(h!=null)q.preventDefault()},{passive:false});
 sv.addEventListener('pointermove',q=>{if(h==null)return;const [x,y]=at(q);G.dr[h].to(v,x,y);show()});
 const up=()=>{if(h==null)return;h=null;test()};sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up);show()}});
/* f(g(x)): pick a number, send it through 2 boxes, swap the boxes */
P.sims({mathBoxes(el,done){const F={sq:['square it',x=>x*x],ad:['add 3',x=>x+3]};let x=2,o=['ad','sq'],n=0,hit={};
 const go=()=>{const a=F[o[0]][1](x),b=F[o[1]][1](a),bx=(X,t,on)=>`<rect x="${X}" y="46" width="104" height="70" rx="20" fill="${on?'#6b74ad':'#dfe2f1'}"/><text x="${X+52}" y="88" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="20" fill="${on?'#fff':INK}">${t}</text>`,nb=(X,t)=>`<text x="${X}" y="90" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="26" fill="${INK}">${t}</text>`;
  el.innerHTML=`<svg viewBox="0 0 360 160" class="simv" role="img" aria-label="${x} goes through 2 boxes">${nb(22,num(x))}${bx(42,F[o[0]][0],n>0)}${n>0?nb(172,num(a)):nb(172,'?')}${bx(198,F[o[1]][0],n>1)}${n>1?nb(332,num(b)):nb(332,'?')}</svg><p class="sim-t" role="status">${n>1?(hit.a&&hit.b?`<b class="mg-ok">✓</b> Same number, other order: 25 or 7. Order matters.`:`<b>Out comes ${num(b)}.</b> Now swap the boxes and try again.`):n?`The first box gives ${num(a)}. That goes into the next box.`:'Send 2 through the boxes.'}</p><div class="mt-row"><button class="ka-btn" data-g="1">${n>1?'Again':'Next box'}</button><button class="ka-btn ghost" data-w="1">Swap boxes</button></div>`};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.w){o.reverse();n=0}else{n=n>1?0:n+1;if(n==2){hit[o[0]=='ad'?'a':'b']=1;if(hit.a&&hit.b)done()}}go();const q=el.querySelector(b.dataset.w?'[data-w]':'[data-g]');if(q)q.focus({preventScroll:true})};go()}});
/* bits of an equation that change: br(3) = (x-3), pl(-2) = -2, co(-1) = - */
P.mt={br:(d,x='x')=>d?`(${x}${d>0?'-':'+'}${Math.abs(d)})`:x,pl:c=>c?(c>0?'+':'-')+Math.abs(c):'',co:a=>a==1?'':a==-1?'-':String(a)};
/* snap to a step and stay between two numbers */
P.snap=(x,s,a,b)=>+Math.min(b,Math.max(a,Math.round(x/s)*s)).toFixed(4);
})();
