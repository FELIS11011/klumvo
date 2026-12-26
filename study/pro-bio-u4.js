/* bio unit 4: from-zero lessons + their little machines. built from src/head.js + src/u4.js by build.sh */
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
PRO.sims({
 /* body temperature. slide it, watch the skin and the sweat */
 bioTemp(el,done){const hit={};slide(el,460,265,'35 °C','39 °C',35,39,37,.1,v=>{const z=v<36.7?'c':v>37.3?'h':'n';hit[z]=1;if(hit.c&&hit.h)setTimeout(done);const w=z=='h'?34:z=='c'?9:20;let s=`<rect x="20" y="70" width="270" height="150" rx="26" fill="#efcdb4"/><path d="M20 130Q90 96 155 130T290 130" fill="none" stroke="${C.r}" stroke-width="${w}"/>`+T(155,206,'blood vessel');
   if(z=='h')s+=[70,150,230].map(x=>`<path d="M${x} 34q16 20 0 30q-16-10 0-30z" fill="${C.b}"/>`).join('')+T(155,254,'sweat');if(z=='c')s+=`<path d="M${40} 50l16-14l16 14l16-14l16 14l16-14l16 14l16-14l16 14l16-14l16 14l16-14l16 14" fill="none" stroke="${C.b}" stroke-width="6" stroke-linejoin="round"/>`+T(155,254,'shivering');
   const h=(v-34.6)/4.8;s+=`<rect x="362" y="30" width="34" height="170" rx="17" fill="#fff" stroke="#c9cbe0" stroke-width="4"/><rect x="368" y="${194-158*h}" width="22" height="${158*h}" rx="11" fill="${z=='h'?C.r:z=='c'?C.b:C.g}"/>`+T(380,240,v.toFixed(1)+' °C');
   return[s,z=='h'?'<b>Too hot.</b> Vessels get <b>wider</b> (vasodilation) and u sweat. Heat leaves.':z=='c'?'<b>Too cold.</b> Vessels get <b>narrower</b> (vasoconstriction) and u shiver. Heat stays.':'<b>At the set point.</b> Nothing to fix. Slide both ways.']})},
 /* negative and positive feedback, tap by tap */
 bioLoops(el,done){const D={n:[80,62,51,44,41,40],p:[12,18,28,44,68,98]};let m='n',i=0;const fin={},at={n:0,p:0};const draw=()=>{at[m]=i;const Y=v=>190-v*1.6,X=k=>70+k*68;let s=axes(50,200,440,20);if(m=='n')s+=`<path d="M52 ${Y(40)}H435" stroke="${C.g}" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>`+T(370,Y(40)+30,'set point');
   s+=`<path d="${D[m].slice(0,i+1).map((v,k)=>(k?'L':'M')+X(k)+' '+Y(v)).join('')}" fill="none" stroke="${m=='n'?C.b:C.r}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`+dot(X(i),Y(D[m][i]),13,m=='n'?C.b:C.r,'');if(i==5){fin[m]=1;if(fin.n&&fin.p)done()}
   box(el,V(460,225,s),m=='n'?(i==5?'<b>Negative feedback:</b> the change got cancelled.':i?'Each response makes the change smaller.':'Something went up. Let the body respond.'):(i==5?'<b>Positive feedback:</b> it grew until an outside event, like birth, stops it.':i?'Each response makes it bigger.':'A small push. Let the body respond.'),btn('r','Respond')+btn(m=='n'?'p':'n',m=='n'?'Try positive':'Try negative'))};
  taps(el,k=>{if(k=='r'){if(i<5)i++}else{m=k;i=at[k]}draw()});draw()},
 /* what is in the blood and what is in the tube */
 bioNephron(el,done){let i=0;const N=['blood cells','big protein','glucose','water','salt','urea','H⁺'],K=[C.r,'#b5525f',C.y,C.b,C.n,C.p,C.g],P=[[0,0,0,0,0,0,0],[0,0,1,1,1,1,0],[0,0,0,.3,.3,.6,0],[0,0,0,.3,.3,.6,1],[0,0,0,.1,.2,.6,1]],S=['Everything starts in the blood.','<b>Filtration.</b> Small things get pushed into the tube. Cells and big proteins are too big.','<b>Reabsorption.</b> All the glucose and most of the water go back.','<b>Secretion.</b> Extra H⁺ gets pumped into the tube.','<b>Collecting duct.</b> A bit more water goes back. The rest is urine.'];
  const draw=()=>{let s=`<rect x="8" y="34" width="190" height="258" rx="24" fill="${C.k}" opacity=".45"/><rect x="262" y="34" width="190" height="258" rx="24" fill="${C.s}" opacity=".6"/>`+T(103,24,'blood')+T(357,24,i==4?'urine':'tube');N.forEach((n,k)=>{const p=P[i][k],y=58+k*34;const c=(x,o)=>`<g opacity="${o}">${dot(x,y,11,K[k],'')}</g>`+T(x+84,y+7,n,'style="font-size:20px"');if(p<1)s+=c(30,1);if(p>0)s+=c(284,p<1?.55:1)});
   box(el,V(460,300,s),S[i],btn('n',i==4?'Again':['Filter','Take back','Kick out','Save water'][i]));if(i==4)done()};taps(el,()=>{i=(i+1)%5;draw()});draw()},
 /* adh and the collecting duct */
 bioAdh(el,done){const hit={};slide(el,460,270,'no water','lots of water',0,100,50,5,v=>{const a=1-v/100,z=v<30?'d':v>70?'w':'';if(z)hit[z]=1;if(hit.d&&hit.w)setTimeout(done);const n=Math.round(a*5);let s=T(75,40,'ADH')+bar(118,22,150,24,a,C.p)+`<rect x="60" y="80" width="100" height="165" rx="14" fill="${C.s}"/>`+T(110,268,'duct','style="font-size:20px"');
   for(let k=0;k<n;k++)s+=`<path d="M150 ${98+k*30}h70m-13-10l13 10l-13 10" fill="none" stroke="${C.b}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;s+=T(250,130,n?'':'')+(n?T(275,105+n*13,'water back','style="font-size:20px"'):T(258,170,'no water back','style="font-size:20px"'));const h=24+108*(1-a);s+=`<path d="M350 110h92l-9 130h-74z" fill="#fff" stroke="#c9cbe0" stroke-width="4"/><path d="M${359-0.0692*h+0} ${238-h}h${74+.138*h}l${-.069*h} ${h}h-74z" fill="${a>.6?'#d99a2b':a>.3?'#e8c456':'#f5e9a8'}"/>`+T(396,268,'urine','style="font-size:20px"');
   return[s,z=='d'?'<b>Thirsty.</b> Lots of ADH. Water goes back. Little, dark urine.':z=='w'?'<b>Drank a lot.</b> Almost no ADH. Lots of pale urine.':'Somewhere in the middle. Slide both ways.']})}
});
PRO.unit('bio|4',ready({sets:['bio-u4'],px:{},rub:{},bl:{},
lessons:{
H1:{of:'1',t:'What it is',sum:['Homeostasis = steady inside, changing outside','Values wobble around a set point','37 °C, pH 7.35 to 7.45'],steps:[
 {t:'mc',g:1,q:'Guess: it is −20 °C outside. Ur insides are about...',a:'37 °C',w:['20 °C','0 °C']},
 {t:'see',h:'Homeostasis',b:'Keeping the <b>inside</b> steady while the <b>outside</b> changes.<br>Homeo = same. Stasis = standing still.'},
 {t:'mc',q:'Which one is homeostasis?',a:'u sweat when u get hot',w:['u grow taller','u learn a song'],y:'Sweating brings ur temperature back to normal.'},
 {t:'see',h:'It is never perfectly still',b:'Values go a bit up and a bit down around a <b>set point</b>. That is a <b>dynamic equilibrium</b>.',svg:FIG(460,170,`<path d="M20 85H440" stroke="${C.g}" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>`+curve(x=>85-26*Math.sin(x/22)*(.7+.3*Math.sin(x/61)),20,440,120,C.b,7)+T(230,155,'set point = dashed line'),'A line that wobbles up and down around the set point')},
 {t:'match',q:'What is the normal value?',m:[['Body temperature','37 °C'],['Blood pH','7.35 to 7.45'],['Systolic blood pressure','120 mmHg'],['Blood glucose','0.1%']],y:'These are the 4 from class.'},
 {t:'sort',q:'Is this body value normal?',b:['normal','not normal'],m:[['temperature 37.1 °C',0],['temperature 40 °C',1],['blood pH 7.4',0],['blood pH 7.0',1]],y:'Small wobbles are fine. Big changes are dangerous.'},
 {t:'mc',q:'Why does a small change in blood pH matter so much?',a:'enzymes lose their shape',w:['bones melt','blood turns blue'],y:'Enzymes only work near their best pH.'},
 {t:'type',q:'Homeostasis: the normal value ur body aims for is the set...',a:'point|set point',ok:['point','set point','Point'],no:['value','limit','goal'],y:'Like the number u pick on a thermostat.'}]},
H2:{of:'2',t:'Control loop',sum:['Sensor feels, integrator decides, effector acts','Integrator compares to the set point','Effectors are muscles or glands'],steps:[
 {t:'mc',g:1,q:'Guess: in ur house, what decides when the heat turns on?',a:'the thermostat',w:['the window','the couch']},
 {t:'see',h:'3 parts, every time',b:'<b>Sensor</b>: feels the change.<br><b>Integrator</b>: compares it to the set point.<br><b>Effector</b>: does something about it.',p:'flow-control-loop'},
 {t:'match',q:'Heating a house: which part is which?',m:[['Thermometer','sensor'],['Thermostat','integrator'],['Heater','effector']],y:'Feel, decide, act.'},
 {t:'order',q:'Put the control loop in order',o:['Something changes','The sensor feels it','The integrator compares it','The effector acts','Back to the set point'],y:'S, I, E.'},
 {t:'sort',q:'Sensor, integrator or effector?',b:['sensor','integrator','effector'],m:[['temperature receptor in skin',0],['brain',1],['sweat gland',2],['shivering muscle',2],['ear',0]],y:'Effectors are muscles or glands.'},
 {t:'mc',q:'U step into the cold and shiver. What is the effector?',a:'ur muscles',w:['ur skin sensors','ur brain'],y:'The effector is the part that does the action.'},
 {t:'mc',q:'What does the integrator compare the signal to?',a:'the set point',w:['the weather','yesterday'],y:'If it is off, it sends an order.'},
 {t:'type',q:'Control loop: the part that detects the change is the...',a:'sensor|receptor|senser',ok:['sensor','receptor','senser'],no:['effector','integrator','stimulus'],y:'Sensor and receptor mean the same thing here.'}]},
H3:{of:'3',t:'Feedback',sum:['Negative cancels the change','Positive makes it bigger','Birth = positive feedback with oxytocin'],steps:[
 {t:'mc',g:1,q:'Guess: which kind of feedback does ur body use most?',a:'negative',w:['positive','neither']},
 {t:'sim',s:'bioLoops',h:'Try both kinds',b:'Tap Respond until each one is finished.'},
 {t:'sort',q:'Negative or positive feedback?',b:['negative','positive'],m:[['cancels the change',0],['makes the change bigger',1],['most body systems',0],['rare',1]],y:'Negative doesn\'t mean bad. It means the opposite direction.'},
 {t:'see',h:'Birth is a snowball',b:'The baby pushes on the <b>cervix</b>. The brain releases <b>oxytocin</b>. Contractions get stronger. The baby pushes harder.',p:'flow-birth'},
 {t:'order',q:'The birth loop',o:['Baby pushes on the cervix','Nerves tell the brain','The pituitary releases oxytocin','The uterus contracts harder'],y:'Then the baby pushes even more, and it goes around again.'},
 {t:'mc',q:'What stops the birth loop?',a:'the baby is born',w:['the set point is reached','the brain gets tired'],y:'Positive feedback needs an outside event to end it.'},
 {t:'sort',q:'Which feedback is the example?',b:['negative','positive'],m:[['sweating when hot',0],['oxytocin in birth',1],['shivering when cold',0],['ADH when thirsty',0]],y:'Birth is the big positive one from class.'},
 {t:'type',q:'The hormone that makes birth contractions stronger is...',a:'oxytocin',ok:['oxytocin','oxytosin','Oxytocin'],no:['insulin','ADH','estrogen'],y:'The pituitary gland releases it.'}]},
H4:{of:'4',t:'Body temperature',sum:['The hypothalamus is the thermostat','Hot: vessels widen + sweat','Cold: vessels narrow + shiver'],steps:[
 {t:'mc',g:1,q:'Guess: why does sweating cool u down?',a:'it takes heat when it dries',w:['sweat is cold','it blocks the sun']},
 {t:'see',h:'Ur thermostat is in ur brain',b:'The <b>hypothalamus</b> gets news from <b>thermoreceptors</b>, compares it to 37 °C, then sends orders.'},
 {t:'sim',s:'bioTemp',h:'Go too hot, then too cold',b:'Watch the blood vessel.'},
 {t:'sort',q:'Is this for too hot or too cold?',b:['too hot','too cold'],m:[['vasodilation',0],['vasoconstriction',1],['sweating',0],['shivering',1]],y:'Dilate = wide, heat escapes. Constrict = tight, heat stays.'},
 {t:'mc',q:'Why does ur face go red when u run?',a:'skin vessels got wider',w:['skin vessels got narrower','ur blood gets redder'],y:'More warm blood near the skin lets heat out.'},
 {t:'order',q:'U get too hot. What happens?',o:['Thermoreceptors feel it','The hypothalamus compares to 37 °C','Vessels widen and u sweat','Heat leaves','The hypothalamus stops the response'],y:'It shuts itself off. That is negative feedback.'},
 {t:'see',h:'2 kinds of animals',b:'<b>Endotherm</b>: makes its own heat, like u.<br><b>Ectotherm</b>: gets heat from outside, like a lizard on a rock.'},
 {t:'sort',q:'Endotherm or ectotherm?',b:['endotherm','ectotherm'],m:[['dog',0],['snake',1],['bird',0],['fish',1],['frog',1]],y:'Endo = inside heat. Ecto = outside heat.'},
 {t:'mc',q:'A mouse eats a lot more for its size than a lizard. Why?',a:'it makes its own heat',w:['it is always scared','lizards can\'t digest'],y:'Endotherms burn food to stay warm.'},
 {t:'type',q:'Which brain part controls body temperature?',a:'hypothalamus|hypothalmus',ok:['hypothalamus','the hypothalamus','hypothalmus'],no:['cerebellum','pituitary','medulla'],y:'It handles thirst too.'}]},
HE:{of:'E',t:'Excretory system basics',sum:['Kidney, ureter, bladder, urethra','Liver makes urea, kidneys remove it','1 million nephrons in each kidney'],steps:[
 {t:'mc',g:1,q:'Guess: how much of ur blood\'s water do kidneys take back?',a:'about 99%',w:['about 10%','about 50%']},
 {t:'see',h:'The path of urine',b:'2 <b>kidneys</b>, 2 <b>ureters</b>, 1 <b>bladder</b>, 1 <b>urethra</b>.',p:'urinary-system',hi:['Kidney','Ureter','Bladder','Urethra']},
 {t:'order',q:'Where does urine go?',o:['Kidney','Ureter','Bladder','Urethra'],y:'Ure<b>t</b>ers come in <b>t</b>wo.'},
 {t:'label',q:'Find each part of the urinary system',p:'urinary-system',a:['Ureter','Urethra','Renal artery','Renal vein'],y:'Artery brings blood in. Vein takes filtered blood out.'},
 {t:'see',h:'Kidneys do 4 jobs',b:'Remove <b>waste</b>. Balance <b>water + salt</b>. Keep <b>pH</b> steady. Make <b>hormones</b>.'},
 {t:'match',q:'Kidney job: what does it help?',m:[['EPO','makes more red blood cells'],['Calcitriol','absorbs more calcium'],['Removing H⁺','keeps blood pH steady'],['Balancing water','keeps blood pressure steady']],y:'Calcitriol is active vitamin D.'},
 {t:'order',q:'From protein to urine',o:['Protein becomes amino acids','The liver takes off the amino group','That makes toxic ammonia','The liver turns it into urea','Kidneys remove the urea'],y:'Taking off the amino group = deamination.'},
 {t:'mc',q:'Which organ makes urea?',a:'the liver',w:['the kidney','the bladder'],y:'Kidneys only remove it.'},
 {t:'sort',q:'Where does the waste come from?',b:['protein','nucleic acids'],m:[['urea',0],['ammonia',0],['uric acid',1]],y:'Uric acid comes from old DNA and RNA.'},
 {t:'label',q:'Find each part inside a kidney',p:'kidney',a:['Renal cortex','Renal medulla','Renal pelvis','Ureter'],y:'Cortex = outside. Medulla = middle.'},
 {t:'type',q:'The tiny filter tube in a kidney is called a...',a:'nephron|nephrons|nefron',ok:['nephron','nephrons','nefron'],no:['neuron','ureter','glomerulus'],y:'About 1 million in each kidney.'}]},
H5:{of:'5',t:'Urine formation',sum:['Filter, take back, kick out','All glucose goes back in the proximal tubule','Loop down: water out. Loop up: salt out'],steps:[
 {t:'mc',g:1,q:'Guess: should there be sugar in healthy urine?',a:'no',w:['yes, a lot','only at night']},
 {t:'see',h:'One long tube',b:'Blood gets filtered at the top. The tube fixes the mix on the way down.',p:'nephron',hi:["Bowman's capsule",'Proximal tubule','Loop of Henle','Distal tubule','Collecting duct']},
 {t:'order',q:'Travel through a nephron',o:['Glomerulus','Bowman\'s capsule','Proximal tubule','Loop of Henle','Distal tubule','Collecting duct'],y:'Proximal = near the start. Distal = far.'},
 {t:'sim',s:'bioNephron',h:'Make some urine',b:'Tap through all 4 steps.'},
 {t:'sort',q:'Can it get filtered into the tube?',b:['yes','no, too big'],m:[['water',0],['red blood cells',1],['glucose',0],['big proteins',1],['urea',0]],y:'Only small things fit through.'},
 {t:'sort',q:'Which way does it move?',b:['blood to tube','tube to blood'],m:[['filtration',0],['reabsorption',1],['secretion',0]],y:'Re-absorb = take back.'},
 {t:'mc',q:'Where does all the glucose get taken back?',a:'the proximal tubule',w:['the collecting duct','the bladder'],y:'It does most of the reabsorbing.'},
 {t:'see',h:'The loop of Henle',b:'<b>Down</b>: water leaves.<br><b>Up</b>: salt leaves, water can\'t.<br>This makes the medulla salty, so it can pull out more water.'},
 {t:'sort',q:'Loop of Henle: going down or going up?',b:['down','up'],m:[['water leaves',0],['salt leaves',1],['osmosis',0],['water can\'t get out',1]],y:'Descending = water. Ascending = salt.'},
 {t:'mc',q:'A desert mouse has a very long loop of Henle. Its urine is...',a:'very concentrated',w:['very watery','full of glucose'],y:'Longer loop, saltier medulla, more water saved.'},
 {t:'label',q:'Follow the blood around a nephron',p:'nephron-blood',a:['Afferent arteriole','Glomerulus','Efferent arteriole','Peritubular capillaries'],y:'<b>A</b>fferent <b>a</b>rrives. <b>E</b>fferent <b>e</b>xits.'},
 {t:'type',q:'Filtrate is 180 L a day and urine is 1.8 L. What % is urine?',a:'#1',ok:['1','1%','one'],no:['99','10','100'],y:'1.8 ÷ 180 = 0.01 = 1%. The other 99% goes back.'},
 {t:'type',q:'Moving extra H⁺ from blood into the tube is called...',a:'secretion|secrete*|secreting',ok:['secretion','secreting','tubular secretion'],no:['filtration','reabsorption','digestion'],y:'It happens mostly in the distal tubule, and it uses ATP.'}]},
H6:{of:'6',t:'Water balance (ADH)',sum:['Thirsty: ADH on, keep water','Drank a lot: ADH off, pee it out','ADH opens the collecting duct to water'],steps:[
 {t:'mc',g:1,q:'Guess: dark yellow pee means u need...',a:'more water',w:['less water','more salt']},
 {t:'see',h:'Blood too concentrated?',b:'<b>Osmoreceptors</b> in the hypothalamus notice. The <b>posterior pituitary</b> releases <b>ADH</b>.<br>Anti-diuretic = anti-pee.'},
 {t:'sim',s:'bioAdh',h:'Drink more, drink less',b:'Watch the ADH and the cup.'},
 {t:'sort',q:'Lots of ADH or no ADH?',b:['lots of ADH','no ADH'],m:[['dark urine',0],['lots of pale urine',1],['u are dehydrated',0],['u drank 2 L',1]],y:'ADH keeps water in ur body.'},
 {t:'order',q:'U forgot to drink all day. What happens?',o:['Blood gets too concentrated','Osmoreceptors notice','The pituitary releases ADH','The collecting duct lets water back','Blood goes back to normal'],y:'Then ADH stops. Negative feedback again.'},
 {t:'mc',q:'Where is ADH made?',a:'the hypothalamus',w:['the kidney','the posterior pituitary'],y:'Tricky: made in the hypothalamus, released by the posterior pituitary.'},
 {t:'mc',q:'Alcohol blocks ADH. So a person drinking alcohol...',a:'pees more and dries out',w:['pees less','keeps more water'],y:'No ADH means water stays in the urine.'},
 {t:'mc',q:'Why does drinking ocean water make u more thirsty?',a:'water follows the extra salt out',w:['it has no water in it','it stops ur kidneys'],y:'Kidneys send out the salt, and water goes with it.'},
 {t:'mc',q:'Someone makes lots of watery urine, with no sugar in it. What could it be?',a:'diabetes insipidus',w:['diabetes mellitus','dehydration'],y:'Not enough ADH. In diabetes mellitus there is sugar in the urine.'},
 {t:'type',q:'The hormone that makes u keep water is... (3 letters)',a:'adh|antidiuretic|anti diuretic|vasopressin',ok:['ADH','antidiuretic hormone','adh'],no:['EPO','ATP','DNA'],y:'Antidiuretic hormone.'}]},
H7:{of:'6',t:'Blood pressure + pH',sum:['Low pressure: renin starts RAAS','Aldosterone keeps salt, water follows','Buffers, then lungs, then kidneys fix pH'],steps:[
 {t:'mc',g:1,q:'Guess: u lose a lot of blood. Ur blood pressure goes...',a:'down',w:['up','nowhere']},
 {t:'see',h:'RAAS brings pressure up',b:'The kidney releases <b>renin</b>. That leads to <b>angiotensin II</b>, which squeezes vessels and calls <b>aldosterone</b>.'},
 {t:'order',q:'RAAS, first to last',o:['Blood pressure drops','The kidney releases renin','Angiotensin I is made','ACE turns it into angiotensin II','Pressure goes back up'],y:'Renin, angiotensin, aldosterone.'},
 {t:'sort',q:'Does angiotensin II do this?',b:['yes','no'],m:[['narrows blood vessels',0],['calls aldosterone',0],['makes u thirsty',0],['makes u pee more',1]],y:'Everything it does brings pressure up.'},
 {t:'see',h:'Aldosterone keeps salt',b:'It comes from the <b>adrenal cortex</b>. Kidneys take back <b>Na⁺</b>, and water follows by osmosis.'},
 {t:'sort',q:'ADH or aldosterone?',b:['ADH','aldosterone'],m:[['keeps only water',0],['keeps salt, water follows',1],['from the pituitary',0],['from the adrenal cortex',1]],y:'Both leave u with more water in ur blood.'},
 {t:'mc',q:'A blood pressure pill blocks ACE. What happens?',a:'less angiotensin II, lower pressure',w:['more aldosterone, higher pressure','the kidney stops filtering'],y:'ACE makes angiotensin II. No ACE, no squeeze.'},
 {t:'see',h:'3 ways to fix blood pH',b:'<b>Buffers</b>: right away.<br><b>Lungs</b>: breathe out CO₂, in minutes.<br><b>Kidneys</b>: remove H⁺, in hours to days.'},
 {t:'order',q:'Fixing blood pH, fastest to slowest',o:['Buffers in the blood','Lungs breathe out CO₂','Kidneys remove H⁺'],y:'Slow but strong: only kidneys send H⁺ out in urine.'},
 {t:'mc',q:'Blood is too acidic. What do the kidneys do?',a:'dump H⁺, keep HCO₃⁻',w:['keep H⁺, dump HCO₃⁻','stop making urine'],y:'More H⁺ = more acidic, so get rid of it.'},
 {t:'type',q:'Which hormone makes kidneys take back Na⁺?',a:'aldosterone|aldosteron*',ok:['aldosterone','aldosteron','Aldosterone'],no:['ADH','renin','EPO'],y:'Salt first, then water follows.'}]}
}}));
})();
