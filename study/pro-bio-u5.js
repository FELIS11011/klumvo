/* bio unit 5: from-zero lessons + their little machines. built from src/head.js + src/u5.js by build.sh */
(()=>{
const {V,T,slider,INK}=PRO.kit,FIG=PRO.fig;
/* long words may break at a sensible spot on narrow phones, never in the middle of a sound */
const shy=t=>String(t).replace(/(de)(hydration)|(photo)(synthesis|phosphorylation)|(phosphory)(lation)|(respi)(ration)|(mito)(chondri(?:on|a))|(hydro)(philic|phobic)|(competi)(tive)|(quater)(nary)|(secon)(dary)|(unsatu)(rated)|(satu)(rated)|(pro|eu)(karyote)|(pyrimi)(dine)|(co)(enzyme|factor)|(invest)(ment)|(ender|exer)(gonic)|(tempera)(ture)|(tran)(scription)|(trans)(lation)|(endo)(cytosis)|(repli)(cation)|(paras)(itism)|(immi|emi)(gration)|(indepen)(dent)|(depen)(dent)|(filtra)(tion)|(reabsorp)(tion)|(deoxy)(ribose)|(chromo)(some)|(ascen|descen)(ding)|(concen)(trated)|(expo)(nential)|(phospho)(diester)|(frame)(shift)|(aldos)(terone)|(vaso)(dilation|constriction)|(commen)(salism)|(mutu)(alism)|(endo|ecto)(therm)|(preda)(tion)|(para)(sitism)|(compe)(tition)|(intra|inter)(specific)|(funda)(mental)/gi,(...a)=>{const g=a.slice(1,-2).filter(Boolean);return g[0]+'&shy;'+g[1]});
const ready=o=>{for(const k in o.lessons)for(const x of o.lessons[k].steps){if(x.t=='sort'){x.b=x.b.map(shy);x.m=x.m.map(m=>[shy(m[0]),...m.slice(1)])}if(x.t=='mc'){x.a=shy(x.a);x.w=x.w.map(shy)}}return o};
/* picture + text + buttons. keeps the keyboard spot when it draws again */
const btn=(id,t,on)=>`<button class="ka-tool chip${on?' sel':''}" style="width:100%;min-width:0;padding:11px 2px!important;font-size:18px!important;--w:18px" data-p="${id}"${on==null?'':` aria-pressed="${!!on}"`}>${shy(t)}</button>`;
const box=(el,svg,t,b)=>{const a=document.activeElement,k=a&&el.contains(a)&&a.dataset.p;el.innerHTML=svg+`<p class="sim-t" role="status">${t}</p>`+(b?`<div class="mt-row" style="display:grid;grid-template-columns:repeat(${b.split('</button>').length>2?2:1},minmax(0,1fr));gap:10px;max-width:${b.split('</button>').length>2?420:220}px;margin:0 auto">${b}</div>`:'');if(k){const n=[...el.querySelectorAll('[data-p]')].find(x=>x.dataset.p==k)||el.querySelector('button[data-p]');if(n)n.focus({preventScroll:true})}};
const taps=(el,f)=>{el.onclick=e=>{const b=e.target.closest('[data-p]');if(b)f(b.dataset.p)}};
/* picture + text + one slider */
const slide=(el,w,h,a,b,min,max,v,step,f)=>{el.innerHTML=V(w,h,'')+'<p class="sim-t" role="status"></p>'+slider(a,min,max,v,step);el.querySelector('.sim-l').insertAdjacentHTML('beforeend',`<span>${b}</span>`);const r=el.querySelector('input');r.setAttribute('aria-label',a+' to '+b);const go=()=>{const[s,t]=f(+r.value);el.querySelector('.simv').innerHTML=s;el.querySelector('.sim-t').innerHTML=t};r.oninput=go;go()};
const C={b:'#4f93b8',r:'#c0697a',p:'#8f79c0',y:'#d9b04f',g:'#6fae83',s:'#eccf86',k:'#dd9aa2',n:'#d5d8e6',l:'#bcd3e4'};
const dot=(x,y,r,c,t,f='#fff')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>${t?T(x,y+7,t,`style="fill:${f}"`):''}`;
const bar=(x,y,w,h,f,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w,h)/2}" fill="#e6e8f2"/><rect x="${x}" y="${y}" width="${Math.max(h,w*Math.min(1,Math.max(0,f)))}" height="${h}" rx="${h/2}" fill="${c}"/>`;
const curve=(f,x0,x1,n,c,w=5)=>{let d='';for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;d+=(i?'L':'M')+x.toFixed(1)+' '+f(x).toFixed(1)}return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`};
const axes=(x,y,x1,y1)=>`<path d="M${x} ${y1}V${y}H${x1}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
const rnd=(i,s)=>{const x=Math.sin(i*127.1+s*311.7)*43758.5453;return x-Math.floor(x)};
PRO.sims({
 /* 3 ways to spread out */
 bioSpread(el,done){let m='c';const seen={},I={c:['Clumped','Food is in patches, or groups are safer. <b>Wolves, fish.</b> The most common.'],u:['Uniform','They fight for space, so they keep apart. <b>Penguins on nests.</b>'],r:['Random','Nobody cares where the others are. <b>Dandelions.</b>']};
  const draw=()=>{seen[m]=1;const P=m=='u'?[...Array(24)].map((_,i)=>[62+(i%6)*67,50+Math.floor(i/6)*42]):m=='c'?[...Array(24)].map((_,i)=>{const c=[[110,70],[330,85],[215,165]][i%3],a=i*2.4,r=8+4.6*Math.floor(i/3);return[c[0]+r*Math.cos(a),c[1]+r*.8*Math.sin(a)]}):[...Array(24)].map((_,i)=>[40+rnd(i,3)*380,32+rnd(i,8)*160]);
   box(el,V(460,225,`<rect x="12" y="12" width="436" height="200" rx="26" fill="#dcebd3"/>`+P.map(p=>dot(p[0],p[1],10,C.p,'')).join('')),`<b>${I[m][0]}.</b> ${I[m][1]}`,Object.keys(I).map(k=>btn(k,I[k][0],k==m)).join(''));if(Object.keys(seen).length==3)done()};taps(el,k=>{m=k;draw()});draw()},
 /* mark and recapture in a pond */
 bioCount(el,done){let i=0;const N=63,S=['How many fish? U can\'t see them all.','<b>Catch 15</b>, mark them, let them go. M = 15','Wait. The marked fish <b>mix back in</b>.','<b>Catch 20</b> more. 5 are marked. n = 20, m = 5','N = M × n ÷ m = 15 × 20 ÷ 5 = <b>60 fish</b>','The real number was <b>63</b>. Really close!'];
  const draw=()=>{const shown=i==5;let s=`<rect x="12" y="12" width="436" height="210" rx="60" fill="${C.l}"/>`;for(let k=0;k<N;k++){const mk=k<15,near=i==1&&mk,x=near?70+(k%5)*26:45+rnd(k,2)*370,y=near?70+Math.floor(k/5)*30:36+rnd(k,5)*160,sel=i>=3&&i<5&&(k<5||k>=48),vis=shown||i==1&&mk||i==2&&mk||sel;if(!vis)continue;s+=`<path d="M${x-13} ${y}q13-12 26 0l10-8v16l-10-8q-13 12-26 0z" fill="${mk&&i?C.r:C.b}"/>`+(sel?`<circle cx="${x+4}" cy="${y}" r="21" fill="none" stroke="${INK}" stroke-width="3"/>`:'')}
   if(i==0)s+=T(230,130,'?','style="font-size:80px"');box(el,V(460,235,s),S[i],btn('n',i==5?'Again':['Catch some','Wait','Catch again','Do the math','Show all'][i]));if(i>=4)done()};taps(el,()=>{i=(i+1)%6;draw()});draw()},
 /* j curve and s curve */
 bioGrow(el,done){const hit={};let lim=0,t=0;const K=100,f=x=>lim?K/(1+(K/4-1)*Math.exp(-.75*x)):4*Math.exp(.4*x);el.innerHTML='<div></div>'+slider('start',0,12,0,.25)+'<div class="bg"></div>';el.querySelector('.sim-l').insertAdjacentHTML('beforeend','<span>later</span>');const r=el.querySelector('input');r.setAttribute('aria-label','time');const a=el.firstChild,b=el.lastChild;
  const go=()=>{t=+r.value;if(t>=9)hit[lim]=1;if(hit[0]&&hit[1])done();const X=v=>55+v*31.5,Y=v=>205-Math.min(182,v*1.5);let s=axes(50,208,440,18)+(lim?`<path d="M52 ${Y(K)}H435" stroke="${C.r}" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>`+T(120,Y(K)-10,'K, the limit'):'');const m=lim?t:Math.min(t,8.6);if(t)s+=curve(v=>Y(f((v-55)/31.5)),55,X(m),60,lim?C.g:C.b,8);s+=dot(X(m),Y(f(m)),12,lim?C.g:C.b,'')+T(250,236,'time →');
   a.innerHTML=V(460,245,s)+`<p class="sim-t" role="status">${lim?(t<2?'<b>Slow start.</b> Few can breed.':t<7?'<b>Fastest in the middle</b>, at half of K.':'<b>Logistic, an S.</b> It levels off at the carrying capacity.'):t>=8?'<b>Exponential, a J.</b> No limits, so it explodes.':'Slide time forward.'}${hit[lim]&&!hit[1-lim]?' Now switch.':''}</p>`};
  const bt=()=>{b.innerHTML=`<div class="mt-row" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:420px;margin:0 auto">${btn('0','No limits',!lim)}${btn('1','Limited food',!!lim)}</div>`};taps(el,k=>{lim=+k;r.value=0;bt();go();const n=b.querySelector(`[data-p="${k}"]`);if(n)n.focus({preventScroll:true})});r.oninput=go;bt();go()},
 /* where does a population grow fastest */
 bioHalf(el,done){const hit={};slide(el,460,235,'0','600',10,600,20,10,N=>{const g=.4*N*(500-N)/500,z=N==250?'f':N==500?'z':N>500?'n':'';if(Math.abs(N-250)<=20)hit.f=1;if(N>=500)hit.z=1;if(hit.f&&hit.z)setTimeout(done);const X=v=>50+v*.62,Y=v=>Math.min(188,150-v*2.3);
   return[axes(50,150,435,25)+curve(x=>Y(.4*((x-50)/.62)*(500-(x-50)/.62)/500),51,418,80,C.n,6)+`<path d="M${X(500)} 30V165" stroke="${C.r}" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>`+T(X(500)-20,24,'K = 500')+dot(X(N),Y(g),13,g<0?C.r:C.g,'')+T(110,24,'growth')+T(230,222,`N = ${N}`),g<0?'<b>Above K: it shrinks.</b> Not enough food.':N>=490?'<b>At K: growth is 0.</b> Births = deaths.':Math.abs(N-250)<=20?'<b>Fastest at half of K.</b> Now slide past 500.':N<100?'<b>Slow.</b> Only a few can breed.':'Find the top of the hill.']})},
 /* predator follows prey */
 bioCycle(el,done){let mx=0;const P=t=>.5+.38*Math.sin(t),Q=t=>.42+.3*Math.sin(t-1.25);slide(el,460,240,'start','later',0,100,0,1,v=>{mx=Math.max(mx,v);if(mx>=95)setTimeout(done);const x1=52+v*3.8,t=x=>(x-52)/48,Y=k=>195-165*k,e=t(x1)%6.283;return[axes(50,200,440,20)+(v?curve(x=>Y(P(t(x))),52,x1,80,C.b,7)+curve(x=>Y(Q(t(x))),52,x1,80,C.r,7):'')+dot(x1,Y(P(t(x1))),11,C.b,'')+dot(x1,Y(Q(t(x1))),11,C.r,'')+dot(140,224,9,C.b,'')+T(180,231,'prey')+dot(262,224,9,C.r,'')+T(325,231,'predator'),v<2?'Slide to watch hares and lynx.':e<1.57?'More prey. <b>More food for predators.</b>':e<2.82?'Prey start to drop, but <b>predators still go up</b>.':e<4.71?'Few prey left. <b>Predators starve.</b>':'Few predators. <b>Prey come back.</b>']})},
 /* age pyramids */
 bioPyramid(el,done){let m='w';const seen={},I={w:['Wide base',[190,160,128,96,66,38],'Lots of kids. It will <b>grow fast</b>.'],s:['Straight',[120,120,118,112,96,60],'Same number of kids and adults. <b>Stable</b>.'],n:['Narrow base',[70,88,112,128,118,80],'Few kids. It will <b>shrink</b> and get older.']};
  const draw=()=>{seen[m]=1;let s='';I[m][1].forEach((w,k)=>{const y=196-k*34;s+=`<rect x="${238-w}" y="${y}" width="${w}" height="28" rx="9" fill="${C.b}"/><rect x="242" y="${y}" width="${w}" height="28" rx="9" fill="${C.k}"/>`});s+=T(50,218,'babies','style="font-size:20px"').replace('x="50"',`x="${m=='w'?50:80}"`)+T(80,46,'oldest','style="font-size:20px"');if(m=='w')s=s.replace(/<text x="50"[^>]*>babies<\/text>/,T(240,250,'babies at the bottom','style="font-size:20px"'));
   box(el,V(480,258,s),`<b>${I[m][0]}.</b> ${I[m][2]}`,Object.keys(I).map(k=>btn(k,I[k][0],k==m)).join(''));if(Object.keys(seen).length==3)done()};taps(el,k=>{m=k;draw()});draw()}
});
PRO.unit('bio|5',ready({sets:['bio-u5'],px:{},rub:{},bl:{},
lessons:{
D1:{t:'Counting a population',sum:['Density = number ÷ area','3 patterns: clumped, uniform, random','Mark-recapture: N = M × n ÷ m'],steps:[
 {t:'mc',g:1,q:'Guess: how do scientists count fish in a lake?',a:'catch some, mark them, catch again',w:['count every fish','drain the lake']},
 {t:'see',h:'A population',b:'All of <b>one species</b>, in <b>one place</b>, at <b>one time</b>.<br><b>Density = number ÷ area</b>'},
 {t:'type',q:'90 deer live in 30 ha. What is the density, in deer per ha?',a:'#3',ok:['3','3 per ha','three'],no:['0.33','60','2700'],y:'90 ÷ 30 = 3.'},
 {t:'see',h:'2 kinds of density',b:'<b>Crude</b>: uses all the land.<br><b>Ecological</b>: uses only the part they can live in.'},
 {t:'type',q:'40 frogs in a 20 ha park, but only 5 ha is wet. What is the ecological density per ha?',a:'#8',ok:['8','8 per ha','eight'],no:['2','200','0.125'],y:'Frogs only use the wet part: 40 ÷ 5 = 8.'},
 {t:'sim',s:'bioSpread',h:'3 ways to spread out',b:'Tap all 3.'},
 {t:'match',q:'Which spread pattern is it?',m:[['A wolf pack','clumped'],['Penguins on nests','uniform'],['Dandelions in a field','random']],y:'Clumped is the most common in nature.'},
 {t:'sim',s:'bioCount',h:'Count without seeing them all',b:'Tap through.'},
 {t:'see',h:'Watch me do a mark-recapture',b:'Mark 30. Later catch 50, and 10 have marks.',wk:['N = M × n ÷ m','30 × 50 = 1500','1500 ÷ 10 = <b>150</b>']},
 {t:'type',q:'Finish it: mark 20 birds, later catch 30, and 5 have marks. How many birds?',wk:['N = M × n ÷ m','20 × 30 = 600','600 ÷ 5 = ?'],a:'#120',ok:['120','120 birds','120.0'],no:['600','100','3000'],y:'600 ÷ 5 = 120.'},
 {t:'type',q:'All u: mark 40 turtles, later catch 60, and 12 have marks. How many turtles?',a:'#200',ok:['200','200 turtles','200.0'],no:['2400','18','100'],y:'40 × 60 = 2400. Then 2400 ÷ 12 = 200.'},
 {t:'mc',q:'Half the marks fall off before the second catch. Ur answer will be...',a:'too high',w:['too low','still right'],y:'Smaller m on the bottom makes N bigger.'}]},
D2:{t:'Life plans',sum:['Type I old, type II any age, type III young','r-selected: many babies, no care','K-selected: few babies, lots of care'],steps:[
 {t:'mc',g:1,q:'Guess: an oyster makes millions of eggs. How many grow up?',a:'almost none',w:['almost all','about half']},
 {t:'see',h:'Who makes it to old age?',b:'A <b>survivorship curve</b> shows how many are still alive at each age.',svg:FIG(460,230,axes(45,195,430,20)+curve(x=>30+155*Math.pow((x-50)/365,7),50,415,60,C.b,7)+`<path d="M50 30L415 185" stroke="${C.g}" stroke-width="7" stroke-linecap="round"/>`+curve(x=>185-155*Math.exp(-(x-50)/22),50,415,90,C.r,7)+T(330,34,'I')+T(262,108,'II')+T(120,160,'III')+T(235,224,'age →'),'Type I stays high then drops, type II is a straight line, type III drops right away')},
 {t:'match',q:'Match the survivorship curve',m:[['Type I','most live to old age'],['Type II','same risk at any age'],['Type III','most die very young']],y:'I is for people like us.'},
 {t:'sort',q:'Type I, II or III survivorship?',b:['type I','type II','type III'],m:[['humans',0],['oysters',2],['many birds',1],['elephants',0],['trees',2]],y:'Lots of babies with no care = type III.'},
 {t:'see',h:'2 life plans',b:'<b>r-selected</b>: many small babies, no care, short life.<br><b>K-selected</b>: few big babies, lots of care, long life.'},
 {t:'sort',q:'r-selected or K-selected?',b:['r-selected','K-selected'],m:[['mosquito',0],['whale',1],['dandelion',0],['bear',1],['grows up fast',0],['lots of parent care',1]],y:'r = rapid. K = care.'},
 {t:'mc',q:'A forest burns down. Who fills it first?',a:'r-selected weeds',w:['K-selected bears','K-selected oak trees'],y:'They grow fast and like places that change.'},
 {t:'mc',q:'Why do K-selected species recover slowly from hunting?',a:'they have few babies',w:['they hide too well','they move too fast'],y:'It takes years to replace each adult.'},
 {t:'type',q:'The number of offspring a female has in her life is her...',a:'fecundity',ok:['fecundity','fecundty','Fecundity'],no:['density','mortality','survivorship'],y:'High in oysters, low in whales.'}]},
D3:{t:'Population change',sum:['Change = (births + in) − (deaths + out)','cgr = change ÷ starting number','Immigration = in, emigration = exit'],steps:[
 {t:'mc',g:1,q:'Guess: how many things can change the size of a population?',a:'4',w:['2','10']},
 {t:'see',h:'In and out',b:'<b>Adds</b>: births, <b>im</b>migration.<br><b>Takes away</b>: deaths, <b>e</b>migration.<br><b>I</b>mmigration = <b>i</b>n. <b>E</b>migration = <b>e</b>xit.'},
 {t:'sort',q:'Population goes up or down?',b:['up','down'],m:[['births',0],['deaths',1],['immigration',0],['emigration',1]],y:'2 add, 2 take away.'},
 {t:'see',h:'Watch me find the change',b:'500 geese. 90 born, 40 die, 20 come in, 10 leave.',wk:['Adds: 90 + 20 = 110','Takes away: 40 + 10 = 50','ΔN = 110 − 50 = <b>+60</b>']},
 {t:'type',q:'Now cgr: 500 geese grew by 60. What is ΔN ÷ N, as a decimal?',wk:['cgr = ΔN ÷ starting N','60 ÷ 500 = ?'],a:'#0.12',ok:['0.12','.12','0.120'],no:['8.33','0.6','60'],y:'60 ÷ 500 = 0.12, or 12%.'},
 {t:'type',q:'200 rabbits. 70 born, 30 die, 5 come in, 15 leave. What is ΔN?',a:'#30',ok:['30','+30','30 rabbits'],no:['40','120','50'],y:'75 in, 45 out. 75 − 45 = 30.'},
 {t:'type',q:'All u: 200 rabbits grew by 30. What is the per capita growth rate, as a decimal?',a:'#0.15',ok:['0.15','.15','0.150'],no:['6.67','30','1.5'],y:'30 ÷ 200 = 0.15, or 15%.'},
 {t:'mc',q:'Which number goes on the bottom of cgr?',a:'the starting number',w:['the final number','the number of births'],y:'It asks: how much per one that was there?'},
 {t:'sort',q:'Open or closed population?',b:['open','closed'],m:[['geese that fly in and out',0],['fish in a sealed tank',1],['mice on a tiny far island',1],['wolves that roam',0]],y:'Closed = nobody moves in or out.'},
 {t:'type',q:'Animals leaving a population is called...',a:'emigration|emigrating|emigrate',ok:['emigration','emigrating','emigrate'],no:['death','birth','density'],y:'E for exit.'}]},
D4:{t:'Growth models',sum:['No limits = J curve','Limits = S curve, levels off at K','Fastest growth at half of K'],steps:[
 {t:'mc',g:1,q:'Guess: can any population grow forever?',a:'no',w:['yes, if it is small','yes, all of them']},
 {t:'sim',s:'bioGrow',h:'J or S?',b:'Slide time. Then switch and do it again.'},
 {t:'sort',q:'Exponential or logistic growth?',b:['exponential','logistic'],m:[['J shape',0],['S shape',1],['no limits',0],['levels off at K',1]],y:'Logistic is the real-life one.'},
 {t:'label',q:'Find each part of the growth curves',p:'growth-curves',a:['Lag phase','Fastest growth (K ÷ 2)','Carrying capacity (K)','Stationary phase'],y:'Slow, fast, then flat.'},
 {t:'type',q:'The most individuals a place can support is its carrying...',a:'capacity|carrying capacity',ok:['capacity','carrying capacity','capasity'],no:['density','limit','size'],y:'We write it as K.'},
 {t:'sim',s:'bioHalf',h:'Find the fastest growth',b:'Slide the population size.'},
 {t:'see',h:'Watch me do a logistic one',b:'r max = 0.5, K = 1000, N = 500.',wk:['growth = r max × N × (K − N) ÷ K','0.5 × 500 = 250','(1000 − 500) ÷ 1000 = 0.5','250 × 0.5 = <b>125 per year</b>']},
 {t:'type',q:'Finish it: r max = 0.2, K = 400, N = 100. Growth per year?',wk:['0.2 × 100 = 20','(400 − 100) ÷ 400 = 0.75','20 × 0.75 = ?'],a:'#15',ok:['15','15 per year','15.0'],no:['20','5','75'],y:'20 × 0.75 = 15.'},
 {t:'type',q:'All u: r max = 0.3, K = 200, N = 100. Growth per year?',a:'#15',ok:['15','15 per year','15.0'],no:['30','3','60'],y:'0.3 × 100 = 30. Half of K is left, so 30 × 0.5 = 15.'},
 {t:'see',h:'Doubling time',b:'<b>0.69 ÷ r</b><br>If r = 0.023 per year, then 0.69 ÷ 0.023 = 30 years.'},
 {t:'type',q:'r = 0.069 per day. How many days to double?',a:'#10',ok:['10','10 days','ten'],no:['0.1','100','0.047'],y:'0.69 ÷ 0.069 = 10.'},
 {t:'type',q:'200 mice grow by λ = 1.1 each year. How many after 2 years?',a:'#242',ok:['242','242 mice','242.0'],no:['220','440','202'],y:'200 × 1.1 × 1.1 = 242.'}]},
D5:{t:'What limits a population',sum:['Density-dependent: worse when crowded','Density-independent: weather and disasters','Too few is a problem too'],steps:[
 {t:'mc',g:1,q:'Guess: a flu spreads fastest in...',a:'a crowded bus',w:['an empty field','a forest']},
 {t:'see',h:'Does crowding matter?',b:'<b>Density-dependent</b>: hits harder when it is crowded.<br><b>Density-independent</b>: hits the same, crowded or not.'},
 {t:'sort',q:'Density-dependent or independent?',b:['dependent','independent'],m:[['disease',0],['frost',1],['running out of food',0],['wildfire',1],['predators',0],['flood',1]],y:'Living things and food: dependent. Weather and disasters: independent.'},
 {t:'mc',q:'Predators eat more when there is more prey. That makes predation...',a:'density-dependent',w:['density-independent','random'],y:'Its effect gets bigger as the prey get crowded.'},
 {t:'mc',q:'A cold snap kills half of every ladybug group, big or small. This is...',a:'density-independent',w:['density-dependent','carrying capacity'],y:'The same share dies at any density.'},
 {t:'match',q:'Name the population idea',m:[['Biotic potential','fastest growth with no limits'],['Environmental resistance','everything that holds it back'],['Allee effect','too few to find a mate'],['Minimum viable population','smallest size that will likely last']],y:'Potential pushes up. Resistance pushes back.'},
 {t:'mc',q:'Why is a tiny population in danger, even with lots of food?',a:'mates are hard to find',w:['food is bad for it','it grows too fast'],y:'That is the Allee effect.'},
 {t:'type',q:'Drought kills the same share of a big or small herd. Is it density-dependent or density-independent?',a:'independent|density independent',ok:['independent','density-independent','density independent'],no:['dependent','density-dependent','both'],y:'Weather does not care how crowded it is.'}]},
D6:{t:'How species affect each other',sum:['+ + mutualism, + 0 commensalism','+ − predation or parasitism, − − competition','Predators peak just after prey'],steps:[
 {t:'mc',g:1,q:'Guess: bees and flowers. Who wins?',a:'both',w:['only the bee','only the flower']},
 {t:'see',h:'Plus, minus, zero',b:'<b>+</b> it helps. <b>−</b> it hurts. <b>0</b> nothing changes.<br>Bees and flowers are <b>+ +</b>.'},
 {t:'match',q:'Match the relationship to its signs',m:[['Mutualism','+ and +'],['Commensalism','+ and 0'],['Parasitism','+ and −'],['Competition','− and −']],y:'Competition costs both sides.'},
 {t:'match',q:'What relationship is it?',m:[['Bee and flower','mutualism'],['Barnacle on a whale','commensalism'],['Tapeworm in a dog','parasitism'],['Lynx and hare','predation'],['Lions and hyenas','competition']],y:'A parasite lives on its host. A predator kills its food.'},
 {t:'sim',s:'bioCycle',h:'Hares and lynx',b:'Slide through time.'},
 {t:'order',q:'Predator and prey cycle',o:['Prey go up','Predators go up','Prey go down','Predators go down'],y:'Predators always follow a bit later.'},
 {t:'see',h:'A niche is a job',b:'Everything a species uses and does. 2 species can\'t keep the <b>exact same</b> niche. One loses, or they share it out.'},
 {t:'sort',q:'Within one species, or between two?',b:['intraspecific','interspecific'],m:[['2 robins fight for a worm',0],['a robin and a crow fight for a worm',1],['2 male deer fight for a mate',0],['oak and maple fight for light',1]],y:'Intra = inside. Inter = between.'},
 {t:'sort',q:'Fundamental or realized niche?',b:['fundamental','realized'],m:[['all it could use',0],['what it really uses',1],['with no competition',0]],y:'Competition makes the real one smaller.'},
 {t:'mc',q:'A harmless fly looks like a wasp. What is this?',a:'Batesian mimicry',w:['Müllerian mimicry','mutualism'],y:'Batesian = a bluff. Müllerian = both are really harmful.'},
 {t:'type',q:'One species is helped, the other doesn\'t notice. This is called...',a:'commensalism|commensal*',ok:['commensalism','comensalism','commensal'],no:['mutualism','parasitism','competition'],y:'+ and 0.'}]},
D7:{t:'Human populations',sum:['Death rates fell first, then birth rates','Wide pyramid base = growing fast','We use about 1.7 Earths a year'],steps:[
 {t:'mc',g:1,q:'Guess: about how many people are on Earth?',a:'8 billion',w:['1 billion','20 billion']},
 {t:'mc',q:'Why did the human population grow so fast?',a:'fewer people died',w:['people had more babies','people moved more'],y:'Better food, medicine and clean water.'},
 {t:'see',h:'4 stages countries go through',b:'<b>1</b>: many births, many deaths.<br><b>2</b>: deaths fall.<br><b>3</b>: births fall.<br><b>4</b>: few of both.',p:'flow-demographic'},
 {t:'order',q:'The demographic transition',o:['High births, high deaths','Deaths fall','Births fall','Low births, low deaths'],y:'Deaths always fall first.'},
 {t:'mc',q:'In which stage does a country grow the fastest?',a:'stage 2',w:['stage 1','stage 4'],y:'Births are still high, but deaths have dropped.'},
 {t:'sim',s:'bioPyramid',h:'Read an age pyramid',b:'Tap all 3.'},
 {t:'sort',q:'What will this country do?',b:['grow fast','stay the same','shrink'],m:[['wide base',0],['straight sides',1],['narrow base',2]],y:'Look at the bottom: those are the future parents.'},
 {t:'see',h:'Ecological footprint',b:'The land and water needed for what u use, plus ur waste.<br>Nature\'s supply is called <b>biocapacity</b>.'},
 {t:'mc',q:'Footprint is bigger than biocapacity. This is called...',a:'overshoot',w:['equilibrium','carrying capacity'],y:'Humans are at about 1.7 Earths.'},
 {t:'sort',q:'Bigger or smaller footprint?',b:['bigger','smaller'],m:[['flying a lot',0],['taking the bus',1],['throwing food out',0],['eating more plants',1]],y:'Energy, food and waste all count.'},
 {t:'type',q:'Uses 6 gha per person, but the fair share is 1.5 gha. How many times too much?',a:'#4',ok:['4','4 times','four'],no:['4.5','9','0.25'],y:'6 ÷ 1.5 = 4.'}]}
}}));
})();
