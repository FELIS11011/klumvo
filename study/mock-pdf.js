/* mock tests get the same top as a practice test: name, Preview, Download PDF. needs pro.js, ans.js and PRO.fe (set in index.html).
   the file is made in the browser by flip/flip-pdf.js, like the practice tests, from the questions that are on the screen, so nothing extra is stored.
   PRO.mock.head() = the top, PRO.mock.screen() = the preview, or '' when it isn't open */
(()=>{
const P=PRO,E=P.fe,G=' ghost';
/* deck name -> [course, unit, title]. the courses in courses.json use mock-<course>-<unit> */
const OLD={mock:['kin',4,'Mock test'],biomock:['bio',4,'Mock test'],physreal:['phys',4,'Real-format test'],physmock:['phys',4,'Mixed test']};
const info=()=>{const s=E.st;if(s.screen!='play'||s.k||!s.label)return null;if(Object.hasOwn(OLD,s.label))return OLD[s.label];const m=/^mock-(.+)-(\d+)$/.exec(s.label);return m&&[m[1],+m[2],'Mock test']};
const unit=([k,no])=>E.unitsOf(k).find(u=>u.no==no);
/* the deck whose preview is open */
let pv=null;
const open=()=>!!pv&&pv===E.st.deck&&!!info();
const btn=(a,t)=>`<button class="ka-btn${G}" data-mk="${a}">${t}</button>`;
const head=()=>{const i=info();if(!i)return '';const u=unit(i);return `<div class="mt-h"><div><h1>${i[2]}</h1><p>Unit ${i[1]}${u?': '+u.t:''}</p></div><div class="mt-dl">${btn('view',open()?'Back to the test':'Preview')}${btn('dl','Download PDF')}</div></div>`};

const noEmoji=h=>String(h).replace(/(?![©®™])\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*\s*/gu,'').trim();
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
/* cards with choices are multiple choice on paper, the rest get a box to write in */
const doc=async()=>{const i=info(),[k,no,title]=i,u=unit(i),M=u?u.M:[],meta=M.length?(await E.getMC(M[0][0])).meta:{},one=M.length==1;
 const T={match:[],mc:[],blank:[],extra:[],short:[],apply:[]},R=[],F=[];
 for(const c of E.st.deck){const l=DATA[c.s][c.li],[,q0,a0,n0,,w,sh]=l.qs[c.qi],q=noEmoji(q0),a=noEmoji(a0),n=(n0||[]).map(noEmoji).filter(Boolean);
  if(w&&w.length){T.mc.push({q,a:sh?noEmoji(sh):a,wrong:w.slice(0,3).map(noEmoji),why:(sh?[a,...n]:n).join(' · ')});continue}
  const f=FA.card(c.s,q0),r=P.drill(c.s+'|'+l.id,q0)||FA.rub(q0),calc=!!f||c.s=='math';
  /* a calculation: 1 mark for each step. words: as many ideas as the marker looks for on the screen */
  const m=calc?clamp(n.length,1,4):clamp((r?P.parse(r):P.auto(a0)).need||1,1,6);
  T.short.push([q,m,calc&&n.length?`${n.join('<br>')}<br><b>${a}</b>`:`<b>${a}</b>${n.length?' · '+n.join(' · '):''}`,0]);R.push(r);F.push(f||null)}
 const o={id:'mock|'+E.st.label,title,sub:one?meta.title:`Unit ${no}: ${u?u.t:''}`,course:meta.course||E.gname(k),file:`${one&&meta.file||E.gname(k)+' Unit '+no} - ${title.toLowerCase()}`,test:T,rub:{s:R,a:[]},bl:[],fin:{s:F,a:[]},nice:P.faNice,mark:P.mark,blank:P.blank,labKey:P.lab};
 return[FlipTest.build(o),o]};

const show=async()=>{const e=document.getElementById('mkpv');if(!e)return;try{await E.fxNeed();const[T,o]=await doc(),w=Math.min(860,e.clientWidth),r=await FlipPDF.view(T,o,w*Math.min(2,devicePixelRatio||1));if(!e.isConnected)return;e.innerHTML='';
  r.pages.forEach((c,i)=>{c.style.width=w+'px';c.setAttribute('role','img');c.setAttribute('aria-label','File page '+(i+1));if(i>=r.answers)c.hidden=true;if(i==r.answers){const b=document.createElement('button');b.className='ka-btn';b.dataset.mk='ans';b.textContent='Show the answers';e.append(b)}e.append(c)})}
 catch(x){console.error(x);if(e.isConnected)e.innerHTML='<p class="mt-s">couldn\'t open it. check ur wifi and go back</p>'}};
P.mock={doc,head:()=>{const h=head();return h&&`<div class="mt sp4 mkh">${h}</div>`},screen:()=>open()?`<div class="mt sp4">${head()}<div class="tpv" id="mkpv"><p class="mt-s">opening...</p></div></div>`:''};

document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-mk]');if(!b||!info())return;const a=b.dataset.mk;
 if(a=='view'){pv=open()?null:E.st.deck;E.render();E.toTop();if(pv)show()}
 else if(a=='ans'){document.querySelectorAll('#mkpv canvas').forEach(c=>c.hidden=false);b.remove()}
 else if(a=='dl'){b.disabled=true;b.textContent='Making it...';let t='Saved';try{await E.fxNeed();const[T,o]=await doc();if(await FlipPDF(T,E.clHost()?{...o,saveFile:E.fxFile}:o)===false)t='Download PDF'}catch(x){console.error(x);t="Didn't work"}b.disabled=false;b.textContent=t;setTimeout(()=>{if(b.isConnected)b.textContent='Download PDF'},2200)}});
})();
