/* extra parts of a unit, for any course in courses.json. everything comes from that unit's PRO.unit('course|1',{...}) file:
   decks:[{id,name,trick,keys,qs}]   topic cards, same shape as the lessons in DATA. id = the id of its from-zero lesson
   pics:1                            the unit has pictures in dg/diagrams.json
   form:{topic id:[[equation,words]]}  the equation box beside the cards
   ref:[[title,[lines]]]             Key info refresher
   flow:[[title,[steps],note]]       Process flowcharts
   paper:[{t,q,s:[steps],a,n,p}]     Paper set. n = a tip, p = the id of a picture that shows the answer
   the mock test is made from the topic cards: 4 from each topic, the ones not seen for the longest come first
   the hub gives us what we need from it as fwMore.hub (set in index.html). PRO, DATA and FORM are there for every script */
const fwMore=(()=>{
let H;
const U=(k,no)=>PRO.U[k+'|'+no]||{},cut=a=>/^(mock|ref|flow|paper)-(.+)-(\d+)$/.exec(a||'');
const NM={ref:'Key info refresher',flow:'Process flowcharts',mock:'Mock test',paper:'Paper set'};
/* runs once per course, right after its units are set up */
const add=k=>{for(const r of H.UNITS[k]){const no=r[2],x=U(k,no),w=`-${k}-${no}`,T=[];
  if(x.decks){DATA[k].push(...x.decks);r[1]=x.decks.map(d=>d.id);x.decks.forEach(d=>d.qs.forEach(q=>PRO.vocab(q[1]+' '+q[2])))}
  for(const id in x.form||{})FORM[k+'|'+id]=x.form[id].map(([eq,v])=>({eq,v}));
  if(x.pics)T.push(['L','diag','Diagrams']);for(const p of ['ref','flow'])if(x[p])T.push(['L',p+w,NM[p]]);
  if(x.decks)T.push(['T','mock'+w,NM.mock]);if(x.paper)T.push(['T','paper'+w,NM.paper]);
  if(T.length)(H.UTOOL[k]=H.UTOOL[k]||{})[no]=T}};
const mock=(k,no)=>H.spread(H.shuf(U(k,no).decks.flatMap(d=>{const li=DATA[k].findIndex(l=>l.id==d.id);return H.pickFresh(DATA[k][li].qs.map((q,qi)=>({s:k,li,qi})),4)})),c=>c.li);
/* what a finished mock test is called */
const name=a=>{const m=cut(a),u=m&&H.unitOf(m[2],+m[3]);return u?u.t+' mock test':''};
const pic=id=>{const d=(H.DG?H.DG[H.st.s+'|'+H.st.no]||[]:[]).find(x=>x.id==id);if(!d){if(!H.DG)H.dgLoad();return H.DG?'':'<p class="mt-hint">loading the picture…</p>'}
 return `<div class="dgw ls-p" style="max-width:${Math.min(720,Math.round(d.w/d.h*520))}px"><div class="dgi" style="aspect-ratio:${d.w}/${d.h}"><span class="dgv lsa"><img src="dg/${id}.webp" alt="${H.dgTitle(d)}"></span></div></div>`};
/* stays on one line: -ide, a number with its unit (25.0 g), a big number with its formula (2 NaCl) */
const nb=s=>s.replace(/(^|[ >])(-[a-z]+)/g,'$1<span class="um-w">$2</span>').replace(/(\d) (?=(?:k?g|[ckm]?m|mL|L|h|s|min|J|W|ppm|m\/s)(?![\w’])|°C|[A-Z(][A-Za-z₀-₉()]*(?![a-z’]))/g,'$1\u00a0');
const box=(t,b)=>`<section class="grp k"><h2>${t}</h2><div class="form mt-b">${nb(b)}</div></section>`;
/* which answers of a paper set were opened. all of them = done */
const seen=a=>(H.prog['paper|'+a]||{}).n||[];
const count=(a,N)=>{const n=seen(a).length;return n?`${n} of ${N} answers checked`:'do each one on paper first, then check it'};
const screen=()=>{const [a,w]=cut(H.st.m)||[];if(!a){H.st={screen:'home'};return H.home()}const x=U(H.st.s,H.st.no),L=x[w]||[];
 const sub={ref:'read it once, then try the mock test',flow:'say each one out loud, then cover it and say it again',paper:count(a,L.length)}[w];
 const body=w=='ref'?L.map(([t,l])=>box(t,`<ul>${l.map(y=>`<li>${y}</li>`).join('')}</ul>`)).join('')
  :w=='flow'?L.map(([t,s,n])=>box(t,`<ol class="um-f">${s.map(y=>`<li>${y}</li>`).join('')}</ol>${n?`<p class="um-n">${n}</p>`:''}`)).join('')
  :L.map((q,i)=>box(`${i+1}. ${q.t}`,`<p>${q.q}</p><details data-um="${i}"${(H.st.o||{})[i]?' open':''}><summary>${seen(a).includes(i)?'Answer (checked)':'Check my answer'}</summary>${(H.st.o||{})[i]?sol(q):''}</details>`)).join('');
 return H.top()+`<div class="mt sp2 um"><div class="mt-h"><div><h1>${NM[w]}</h1><p class="sub">${sub}</p></div></div>${body}<div class="mt-row mt-foot">${w=='paper'||!x.decks?'':`<button class="ka-btn" data-a="mock-${H.st.s}-${H.st.no}">Mock test</button>`}<button class="ka-btn${w=='paper'||!x.decks?'':' ghost'}" data-unit="${H.st.s}|${H.st.no}">Back to the unit</button></div></div>`};
/* the parts of an answer, a) b) c), each on their own line */
const sol=q=>nb(`<ol>${q.s.map(y=>`<li>${y}</li>`).join('')}</ol><p class="um-a"><b>Answer</b><br>${q.a.replace(/\s*&nbsp;\s*(?=[a-h]\))/g,'<br>')}</p>${q.n?`<p class="um-n">${q.n}</p>`:''}`)+(q.p?pic(q.p):'');
document.addEventListener('toggle',e=>{const d=e.target;if(!d.dataset||d.dataset.um==null||H.st.screen!='more')return;const i=+d.dataset.um,a=H.st.m,q=U(H.st.s,H.st.no).paper;H.st.o=H.st.o||{};
 if(!d.open){delete H.st.o[i];return}if(H.st.o[i])return;H.st.o[i]=1;d.insertAdjacentHTML('beforeend',sol(q[i]));
 if(!seen(a).includes(i)){H.setP('paper|'+a,{n:[...seen(a),i]});if(seen(a).length>=q.length)H.setP('deck|'+a,{done:true});const s=document.querySelector('.um .sub');if(s)s.textContent=count(a,q.length)}},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button[data-a]'),m=b&&cut(b.dataset.a);if(!m||!H.lastU)return;const [a,w,k,no]=m;
 if(w=='mock'){if(!H.tryResume(a))H.start(mock(k,+no),a,['pick','chain','cat','say'])}else{H.st={screen:'more',m:a,s:k,no:+no};H.render();H.toTop()}});
const c=document.createElement('style');c.textContent=`.um .form li{margin:9px 0}.um .form ul,.um .form ol{margin:0;padding-left:24px}.um-f.um-f{list-style:none;padding:0!important;display:flex;flex-wrap:wrap;gap:12px 34px}.um-f li{position:relative;margin:0!important;padding:9px 15px;border-radius:16px;background:#ece8f8;color:#2b2f55;font-weight:700}.um-f li:not(:last-child)::after{content:"\\2192";position:absolute;left:100%;top:50%;transform:translateY(-50%);width:34px;text-align:center;color:#6258a6;font-weight:800}.um-n{margin:14px 0 0;color:#55597a;font-weight:600}.um-a{background:#e3f0e6;border-radius:16px;padding:12px 16px;margin:14px 0 0}.um details>summary{cursor:pointer;min-height:48px;display:flex;align-items:center;gap:10px;font-weight:800;color:#4b4fa0;margin-top:8px}.um summary::before{content:"+";font-size:1.5em;line-height:1;width:.8em;text-align:center}.um details[open] summary::before{content:"\\2212"}.um .dgw{margin-top:16px}.um-w{white-space:nowrap}
@media(max-width:700px){.um-f.um-f{flex-direction:column;align-items:stretch;gap:32px}.um-f li:not(:last-child)::after{content:"\\2193";left:50%;top:100%;transform:translateX(-50%);height:32px;line-height:32px}}`;document.head.append(c);
return {add,screen,name,set hub(h){H=h}}})();
