/* bio unit 1: from-zero lessons + their little machines. built from src/head.js + src/u1.js by build.sh */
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
 /* join sugars, water comes out. add water, they split */
 bioBond(el,done){let n=0,split=0,made=0;const X=[70,175,280,385];const go=k=>{if(k=='j'&&n<3){n++;made++}if(k=='w'&&n>0){n--;split=1}draw();if(split&&made>2)done()};
  const draw=()=>{let s='';X.forEach((x,i)=>{if(i&&i<=n)s+=`<path d="M${X[i-1]+34} 90H${x-34}" stroke="${C.r}" stroke-width="9"/>`;s+=`<path d="M${x-38} 90l19-33h38l19 33l-19 33h-38z" fill="${C.s}" stroke="${INK}" stroke-width="3"/>${T(x,97,'sugar','style="font-size:19px"')}`});
   for(let i=0;i<n;i++)s+=dot(X[i]+52,185,25,C.b,'H₂O');
   box(el,V(455,225,s),n==0?(split?'<b>Hydrolysis:</b> adding water splits the bond. All apart again.':'4 single sugars. Join them.'):split&&n<3?'<b>Hydrolysis:</b> one water in, one bond broken.':n==3?'<b>3 bonds, 3 waters out.</b> That is dehydration. Now add water.':`<b>Dehydration:</b> ${n} bond${n>1?'s':''}, ${n} water${n>1?'s':''} out.`,btn('j','Join one')+btn('w','Add water'))};taps(el,go);draw()},
 /* 4 levels of protein shape */
 bioFold(el,done){let m=0;const seen={},N=['Primary','Secondary','Tertiary','Quaternary'],D=['The order of amino acids. Held by <b>peptide bonds</b>.','Helix or pleated sheet. <b>Hydrogen bonds</b> in the backbone.','One whole chain folds up. <b>R groups</b> hold it.','2 or more chains together. Hemoglobin has 4.'];
  const bead=[C.b,C.r,C.y,C.g,C.p,C.b,C.y,C.r],blob=(x,y,c)=>`<path d="M${x-50} ${y}q-6-46 34-44q22-26 48 0q34 8 20 42q10 34-26 38q-28 22-50 0q-30-4-26-36z" fill="${c}" opacity=".9"/><path d="M${x-28} ${y+4}q16-34 30-4t30-8q8 26-22 24t-30 8" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;
  const P=[()=>`<path d="M50 120H400" stroke="${INK}" stroke-width="5"/>`+bead.map((c,i)=>dot(55+i*49,120,20,c)).join(''),
   ()=>curve(x=>110+34*Math.sin((x-40)/11),40,205,120,C.r,10)+T(122,190,'helix')+`<path d="M255 150l28-70l28 70l28-70l28 70l28-70" fill="none" stroke="${C.b}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>`+T(325,190,'pleated sheet'),
   ()=>`<g transform="translate(-28 -14) scale(1.15)">${blob(225,115,C.p)}</g>`,()=>blob(170,75,C.r)+blob(290,75,C.b)+blob(170,160,C.b)+blob(290,160,C.r)];
  const draw=()=>{seen[m]=1;box(el,V(450,230,P[m]()),`<b>${N[m]}.</b> ${D[m]}`,N.map((n,i)=>btn(i,n,i==m)).join(''));if(Object.keys(seen).length==4)done()};taps(el,k=>{m=+k;draw()});draw()},
 /* a cell in weak, equal and strong salt water */
 bioTonicity(el,done){const hit={};slide(el,460,270,'pure water','very salty',0,100,50,5,v=>{const z=v<35?0:v>65?2:1;hit[z]=1;const k=(50-v)/50,R=62+24*k,p=1+.12*k;let s=`<rect x="0" y="0" width="460" height="270" rx="24" fill="${C.l}" opacity=".45"/>`;
   for(let i=0;i<v/4;i++)s+=`<circle cx="${(i*83+20)%450}" cy="${(i*47+14)%232}" r="5" fill="${C.r}"/>`;
   s+=`<circle cx="125" cy="115" r="${R}" fill="${C.k}" stroke="${INK}" stroke-width="4"/><rect x="250" y="35" width="170" height="160" rx="16" fill="#cfe3c6" stroke="${C.g}" stroke-width="11"/><rect x="${335-76*Math.min(1,p)}" y="${115-71*Math.min(1,p)}" width="${152*Math.min(1,p)}" height="${142*Math.min(1,p)}" rx="22" fill="#9ccb9c" stroke="${INK}" stroke-width="3"/>`;
   if(z!=1)s+=`<path d="${z==0?'M20 115h34m-12-11l12 11l-12 11':'M54 115h-34m12-11l-12 11l12 11'}" fill="none" stroke="${C.b}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
   s+=T(125,254,'animal cell')+T(335,254,'plant cell');if(Object.keys(hit).length==3)setTimeout(done);
   return[s,['<b>Hypotonic:</b> water goes in. The animal cell can burst. The plant wall holds.','<b>Isotonic:</b> water in = water out. Slide both ways.','<b>Hypertonic:</b> water goes out. Both cells shrink inside.'][z]]})},
 /* sodium potassium pump, one tap at a time */
 bioPump(el,done){let i=0;const S=['<b>Outside</b> is on top. Start the pump.','<b>3 Na⁺</b> from inside get in the pump.','<b>ATP</b> gives a phosphate. The pump flips open.','<b>3 Na⁺ go out.</b>','<b>2 K⁺</b> from outside get in.','The phosphate falls off. <b>2 K⁺ go in.</b> Ready to start again.'];
  const draw=()=>{const up=i>=2&&i<5,na=[[170,215],[225,215],[280,215]],a=i==0?na:i<=1?[[200,165],[230,135],[260,165]]:i==2?[[200,90],[230,120],[260,90]]:[[150,35],[230,30],[310,35]],k=i<4?[[60,40],[400,40]]:i==4?[[212,95],[248,95]]:[[190,222],[270,222]];
   let s=`<rect x="0" y="80" width="460" height="100" fill="${C.s}" opacity=".7"/>${T(60,137,'membrane','style="font-size:20px"')}`+`<path d="${up?'M165 70L190 190H270L295 70L262 70L238 140H222L198 70Z':'M165 190L190 70H270L295 190L262 190L238 100H222L198 190Z'}" fill="${C.p}"/>`;
   s+=a.map(p=>dot(p[0],p[1],19,C.b,'Na⁺')).join('')+k.map(p=>dot(p[0],p[1],19,C.g,'K⁺')).join('');if(i==2||i==3||i==4)s+=dot(310,160,18,C.y,'P',INK);if(i==1)s+=`<rect x="330" y="195" width="74" height="40" rx="18" fill="${C.y}"/>${T(367,223,'ATP')}`;
   box(el,V(460,250,s),S[i],btn('n',i==5?'Again':'Next'));if(i==5)done()};taps(el,()=>{i=i==5?0:i+1;draw()});draw()},
 /* temperature and an enzyme */
 bioEnzheat(el,done){const hit={},f=t=>t<=37?Math.exp(-(((t-37)/17)**2)):Math.exp(-(((t-37)/7)**2));slide(el,460,270,'0 °C','70 °C',0,70,5,1,t=>{const r=f(t),z=t<30?0:t<=41?1:t<52?3:2;hit[z]=1;if(hit[1]&&hit[2])setTimeout(done);const X=v=>50+v*3.1,s=axes(50,215,280,30)+curve(x=>215-170*f((x-50)/3.1),50,267,80,C.n,6)+dot(X(t),215-170*r,12,C.r)+T(165,250,'temperature')+T(108,30,'speed');
   const e=t<52?`<path d="M305 95q0-40 60-40t60 40v55q0 40-60 40t-60-40l0-10h40v-30h-40z" fill="${C.p}"/><rect x="296" y="112" width="42" height="26" rx="5" fill="${C.y}"/>`:`<path d="M305 100q10-50 40-20t50-20q50 20 25 60t-20 60q-40 20-60-10t-40 0q-20-30 5-70z" fill="${C.p}" opacity=".7"/><rect x="290" y="190" width="42" height="26" rx="5" fill="${C.y}"/>`;
   return[s+e+T(365,250,t+' °C'),['<b>Slow.</b> Cold molecules bump into each other less.','<b>Fastest near 37 °C</b> for human enzymes. Now go hotter.','<b>Denatured.</b> The active site lost its shape, so the substrate can\'t fit.','<b>Too warm.</b> The enzyme starts to lose its shape.'][z]]})},
 /* what each inhibitor does to the curve */
 bioInhibit(el,done){let m='n';const seen={},I={n:['No inhibitor',1,40,'The speed levels off at <b>Vmax</b>. Every active site is busy.'],c:['Competitive',1,130,'Blocks the active site. <b>Lots of substrate beats it</b>, so it reaches the same Vmax.'],a:['Non-competitive',.5,40,'Changes the enzyme\'s shape. <b>More substrate doesn\'t help.</b> Vmax is lower.']};
  const f=(k,x)=>225-185*I[k][1]*(x-55)/((x-55)+I[k][2]);const draw=()=>{seen[m]=1;box(el,V(460,275,axes(55,225,440,25)+(m!='n'?curve(x=>f('n',x),55,435,60,C.n,6):'')+curve(x=>f(m,x),55,435,60,{n:C.b,c:C.y,a:C.r}[m],8)+T(250,260,'more substrate →')+T(110,28,'speed')),I[m][3],Object.keys(I).map(k=>btn(k,I[k][0],k==m)).join(''));if(Object.keys(seen).length==3)done()};taps(el,k=>{m=k;draw()});draw()}
});
PRO.unit('bio|1',ready({sets:['bio-u1a','bio-u1b'],px:{},rub:{},bl:{},
lessons:{
F1:{t:'Chemistry of life',sum:['Covalent = share electrons, ionic = move them','Hydrogen bonds make water sticky','Dehydration joins, hydrolysis splits'],steps:[
 {t:'mc',g:1,q:'Guess: which 4 elements make up most of u?',a:'C, H, O and N',w:['Fe, Ca, Na and K','C, He, O and Ne']},
 {t:'see',h:'2 ways atoms bond',b:'<b>Ionic</b>: electrons <b>move</b> to another atom.<br><b>Covalent</b>: atoms <b>share</b> electrons.'},
 {t:'see',h:'Sharing isn\'t always fair',b:'Water is <b>polar</b>. Oxygen pulls harder, so it is a bit negative.',svg:FIG(400,210,`<path d="M200 90L120 150M200 90L280 150" stroke="${INK}" stroke-width="10"/>`+dot(200,85,48,C.r,'O')+dot(112,155,32,C.b,'H')+dot(288,155,32,C.b,'H')+T(275,62,'δ−')+T(60,190,'δ+')+T(340,190,'δ+'),'A water molecule. O is slightly negative, both H are slightly positive')},
 {t:'sort',q:'What happens to the electrons?',b:['moved','shared equally','shared unequally'],m:[['NaCl',0],['O₂',1],['O-H in water',2],['C-H',1]],y:'Ionic, nonpolar covalent, polar covalent.'},
 {t:'see',h:'Hydrogen bonds',b:'The + side of one water sticks to the − side of the next. One is weak. Millions are strong.'},
 {t:'mc',q:'A hydrogen bond needs an H that is attached to...',a:'O, N or F',w:['only C','any metal'],y:'Those 3 pull electrons hard, so the H is a bit positive.'},
 {t:'match',q:'Why does water do it? Join each one',m:[['Climbs up a plant stem','it sticks to itself and to the walls'],['Takes long to heat up','hydrogen bonds must break first'],['Ice floats','the molecules spread out in a lattice'],['Dissolves salt','it surrounds each ion']],y:'Hydrogen bonds are behind all four.'},
 {t:'sort',q:'Does it mix with water?',b:['hydrophilic','hydrophobic'],m:[['salt',0],['oil',1],['sugar',0],['fat',1]],y:'Philic = loves. Phobic = fears.'},
 {t:'sim',s:'bioBond',h:'Join and split',b:'Join all 4. Then add water.'},
 {t:'sort',q:'Which reaction is it?',b:['dehydration','hydrolysis'],m:[['water comes out',0],['digesting starch',1],['building a protein',0],['water goes in',1]],y:'Hydro + lysis = water + split.'},
 {t:'see',h:'LEO says GER',b:'<b>L</b>ose <b>E</b>lectrons = <b>O</b>xidized.<br><b>G</b>ain <b>E</b>lectrons = <b>R</b>educed.'},
 {t:'type',q:'Glucose loses electrons in respiration. So glucose gets...',a:'oxidized|oxidised|oxidiz*|oxidis*',y:'Lose electrons = oxidized.',ok:['oxidized','oxidised','Oxidized','oxydized'],no:['reduced','reducing','hydrolyzed']},
 {t:'mc',q:'pH drops from 7 to 5. How much more H⁺ is there?',a:'100 times',w:['2 times','20 times'],y:'Each step is 10 times. 10 × 10 = 100.'}]},
F2:{t:'Carbon, functional groups + carbs',sum:['Carbon makes 4 bonds','6 groups give a molecule its behaviour','α-glucose = food, β-glucose = fibre'],steps:[
 {t:'mc',g:1,q:'Guess: how many bonds can one carbon make?',a:'4',w:['2','6']},
 {t:'see',h:'Why carbon is so good',b:'4 bonds, and it bonds to itself. So it can make chains, branches and rings.'},
 {t:'see',h:'Functional groups change how it acts',b:'<b>OH</b> hydroxyl, <b>C=O</b> carbonyl<br><b>COOH</b> carboxyl, <b>NH₂</b> amino<br><b>PO₄</b> phosphate, <b>SH</b> sulfhydryl'},
 {t:'match',q:'Name each functional group',m:[['OH','hydroxyl'],['COOH','carboxyl'],['NH₂','amino'],['PO₄','phosphate'],['SH','sulfhydryl']],y:'Hydroxyl has OH. Carboxyl has COOH.'},
 {t:'sort',q:'Carboxyl or amino: acid or base?',b:['acid','base'],m:[['carboxyl',0],['amino',1],['gives away H⁺',0],['picks up H⁺',1]],y:'Carboxyl lets go of H⁺, so it is an acid. Amino grabs it.'},
 {t:'mc',q:'Same formula, different shape. These are...',a:'isomers',w:['polymers','isotopes'],y:'Glucose and fructose are both C₆H₁₂O₆.'},
 {t:'see',h:'Sugars, small to big',b:'<b>Mono</b> = 1 sugar. <b>Di</b> = 2. <b>Poly</b> = many. They join with <b>glycosidic bonds</b>.'},
 {t:'match',q:'What is each double sugar made of?',m:[['Maltose','glucose + glucose'],['Sucrose','glucose + fructose'],['Lactose','glucose + galactose']],y:'Glucose is in all three.'},
 {t:'type',q:'The bond between two sugars is called a...',a:'glycosidic|glycosidic bond|glycosidic linkage',y:'Glyco = sugar.',ok:['glycosidic','glycosidic bond','glycosydic','a glycosidic bond'],no:['peptide','ester','hydrogen']},
 {t:'see',h:'One tiny flip',b:'In <b>α-glucose</b> the OH on carbon 1 points <b>down</b>. In <b>β-glucose</b> it points <b>up</b>. We can only digest chains made of α.'},
 {t:'match',q:'Where is each big sugar found?',m:[['Starch','stored energy in plants'],['Glycogen','stored energy in ur liver'],['Cellulose','plant cell walls'],['Chitin','crab shells']],y:'Plants store starch. Animals store glycogen.'},
 {t:'mc',q:'Why can\'t u digest cellulose?',a:'it is made of β-glucose',w:['it is a lipid','it has no glucose'],y:'We have no enzyme for β bonds. It passes through as fibre.'},
 {t:'sort',q:'Is it made of α or β glucose?',b:['α','β'],m:[['starch',0],['cellulose',1],['glycogen',0],['fibre in celery',1]],y:'Food chains are α. Fibre is β.'}]},
F3:{t:'Lipids',sum:['Fat = glycerol + 3 fatty acids','Double bond = kink = liquid','Phospholipid: head loves water, tails don\'t'],steps:[
 {t:'mc',g:1,q:'Guess: which has more energy per gram?',a:'fat',w:['sugar','protein']},
 {t:'see',h:'Lipids hate water',b:'Lots of C-H bonds, so they are <b>nonpolar</b>.<br>Fat has about 9 Cal per gram. Carbs and protein have about 4.'},
 {t:'see',h:'Build a fat',b:'<b>1 glycerol + 3 fatty acids</b> = a triglyceride.',svg:FIG(420,220,`<rect x="40" y="30" width="62" height="160" rx="22" fill="${C.p}"/>`+[55,110,165].map(y=>`<path d="M102 ${y}l24-12l24 24l24-24l24 24l24-24l24 24l24-24l24 24l24-24l24 24l24-12" fill="none" stroke="${C.y}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`).join('')+T(72,212,'glycerol')+T(265,212,'3 fatty acids'),'Glycerol joined to three fatty acid chains')},
 {t:'mc',q:'3 fatty acids join glycerol. How many waters come out?',a:'3',w:['1','6'],y:'One water for each ester bond.'},
 {t:'type',q:'The bond between glycerol and a fatty acid is an ___ bond.',a:'ester|ester bond|ester linkage',y:'Peptide is for proteins. Glycosidic is for sugars.',ok:['ester','ester bond','esters'],no:['peptide','glycosidic','hydrogen']},
 {t:'see',h:'Straight or bent',b:'<b>Saturated</b>: all single bonds, straight, packs tight.<br><b>Unsaturated</b>: a double bond makes a kink.',svg:FIG(420,170,`<path d="M30 45l30-18l30 36l30-36l30 36l30-36l30 36l30-36l30 36l30-36l30 18" fill="none" stroke="${C.y}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><path d="M30 105l30-14l30 30l30-30l30 18" fill="none" stroke="${C.g}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><path d="M150 109l36 6M152 123l32 5" stroke="${C.r}" stroke-width="8" stroke-linecap="round"/><path d="M186 117l12 34l38-10l14 24" fill="none" stroke="${C.g}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>`+T(365,75,'straight')+T(320,150,'kink'),'A straight saturated chain and a bent unsaturated chain')},
 {t:'sort',q:'Saturated or unsaturated fat?',b:['saturated','unsaturated'],m:[['butter',0],['olive oil',1],['has a C=C',1],['straight chains',0],['liquid at room temperature',1]],y:'A kink stops the chains from packing, so it stays liquid.'},
 {t:'mc',q:'Trans fats are unsaturated fats that...',a:'had hydrogen added',w:['had water added','lost their glycerol'],y:'They pack like saturated fat and are linked to heart disease.'},
 {t:'see',h:'Phospholipid',b:'Glycerol + <b>2</b> fatty acids + a <b>phosphate</b>. The head loves water. The tails run from it.'},
 {t:'sort',q:'Phospholipid: head or tails?',b:['head','tails'],m:[['phosphate',0],['fatty acids',1],['hydrophilic',0],['hydrophobic',1]],y:'The phosphate has a charge, so water likes it.'},
 {t:'match',q:'What kind of lipid?',m:[['4 joined carbon rings','steroid'],['Coat on a leaf','wax'],['Makes cell membranes','phospholipid'],['Stores energy','triglyceride']],y:'Steroids are the odd ones: rings, no fatty acids.'},
 {t:'type',q:'Cholesterol, estrogen and testosterone are all...',a:'steroid|steroids',y:'All have 4 joined carbon rings.',ok:['steroids','steroid','steroids'],no:['waxes','proteins','triglycerides']}]},
F4:{t:'Proteins + nucleic acids',sum:['Amino acids join with peptide bonds','4 levels: order, helix or sheet, fold, team','A-T has 2 H bonds, G-C has 3'],steps:[
 {t:'mc',g:1,q:'Guess: how many different amino acids make all ur proteins?',a:'20',w:['4','100']},
 {t:'see',h:'One amino acid',b:'Same every time, except the <b>R group</b>.',svg:FIG(420,230,`<path d="M120 115H300M210 115V45M210 115V185" stroke="${INK}" stroke-width="8"/>`+dot(210,115,30,INK,'C')+`<rect x="42" y="88" width="104" height="54" rx="24" fill="${C.b}"/><rect x="274" y="88" width="112" height="54" rx="24" fill="${C.r}"/><rect x="152" y="172" width="116" height="50" rx="24" fill="${C.y}"/>`+T(94,122,'amino','style="fill:#fff"')+T(330,122,'carboxyl','style="fill:#fff"')+T(210,204,'R group')+dot(210,36,26,C.n,'H',INK),'Centre carbon with an amino group, a carboxyl group, an H and an R group')},
 {t:'mc',q:'Which part makes each amino acid different?',a:'the R group',w:['the amino group','the carboxyl group'],y:'R groups can be charged, polar or oily.'},
 {t:'type',q:'The bond between two amino acids is called a...',a:'peptide|peptide bond',y:'A dehydration reaction makes it.',ok:['peptide','peptide bond','peptid','peptide bonds'],no:['ester','glycosidic','hydrogen']},
 {t:'sim',s:'bioFold',h:'4 levels of shape',b:'Tap all 4.'},
 {t:'order',q:'Build a protein, level 1 to 4',o:['Amino acids in a row','Helix or pleated sheet','The whole chain folds up','Several chains join'],y:'Primary, secondary, tertiary, quaternary.'},
 {t:'match',q:'What holds each protein level?',m:[['Primary','peptide bonds'],['Secondary','hydrogen bonds in the backbone'],['Tertiary','bonds between R groups']],y:'Peptide bonds are the strongest, so heat leaves them alone.'},
 {t:'mc',q:'U fry an egg. What happens to its protein?',a:'it unfolds',w:['it turns into fat','it breaks into amino acids'],y:'It is denatured. The peptide bonds stay.'},
 {t:'see',h:'Nucleotides build DNA + RNA',b:'<b>Phosphate + sugar + base.</b>'},
 {t:'sort',q:'Is it in DNA or RNA?',b:['DNA','RNA'],m:[['has U',1],['has T',0],['ribose',1],['deoxyribose',0],['usually 1 strand',1]],y:'RNA has U where DNA has T.'},
 {t:'sort',q:'1 ring or 2 rings?',b:['purine, 2 rings','pyrimidine, 1 ring'],m:[['A',0],['G',0],['C',1],['T',1],['U',1]],y:'<b>Pu</b>re <b>A</b>s <b>G</b>old: purines are A and G.'},
 {t:'type',q:'How many hydrogen bonds hold G and C together?',a:'#3',y:'A-T has 2. G-C has 3, so it is harder to pull apart.',ok:['3','three','3 bonds'],no:['2','1','two']}]},
F5:{t:'Cell parts',sum:['Prokaryotes have no nucleus','Ribosome builds, Golgi ships','Mitochondria and chloroplasts have own DNA'],steps:[
 {t:'mc',g:1,q:'Guess: which cell part makes most of ur ATP?',a:'mitochondria',w:['nucleus','ribosome']},
 {t:'sort',q:'Prokaryote or eukaryote?',b:['prokaryote','eukaryote'],m:[['bacteria',0],['ur skin cell',1],['no nucleus',0],['a mushroom',1],['has mitochondria',1]],y:'Both have ribosomes, DNA and a membrane.'},
 {t:'see',h:'Inside an animal cell',b:'Find these 5 first.',p:'animal-cell',hi:['Nucleus','Mitochondria','Ribosomes','Golgi body','Lysosome']},
 {t:'match',q:'What does each cell part do?',m:[['Nucleus','holds the DNA'],['Ribosome','builds proteins'],['Golgi body','packs and ships'],['Lysosome','digests old parts'],['Mitochondria','makes ATP']],y:'Build it, pack it, power it, clean it up.'},
 {t:'label',q:'Find each part of an animal cell',p:'animal-cell',a:['Nucleus','Mitochondria','Golgi body','Cell membrane','Nucleolus'],y:'The nucleolus is the dark spot inside the nucleus.'},
 {t:'sort',q:'Rough ER or smooth ER?',b:['rough','smooth'],m:[['has ribosomes',0],['makes lipids',1],['makes proteins',0],['breaks down toxins',1]],y:'Rough looks rough because of its ribosomes.'},
 {t:'order',q:'A protein leaves the cell. What order?',o:['Ribosome on the rough ER builds it','A vesicle carries it to the Golgi','The Golgi changes and packs it','A vesicle joins the cell membrane','The protein is outside'],y:'The last step is exocytosis.'},
 {t:'see',h:'Mitochondrion, up close',b:'Folds = <b>cristae</b>. Fluid in the middle = <b>matrix</b>.',p:'mitochondrion',hi:['Cristae','Matrix']},
 {t:'label',q:'Find each part of the mitochondrion',p:'mitochondrion',a:['Outer membrane','Matrix','Cristae','Intermembrane space'],y:'The space between the 2 membranes fills with H⁺ later.'},
 {t:'label',q:'Now a chloroplast',p:'chloroplast',a:['Granum','Stroma','Thylakoid'],y:'Granum = a stack of thylakoids. Stroma = the fluid.'},
 {t:'match',q:'3 kinds of cell skeleton',m:[['Actin filaments','thin, change the membrane\'s shape'],['Microtubules','hollow, make cilia and flagella'],['Intermediate filaments','strong, hold organelles in place']],y:'Together they are the cytoskeleton.'},
 {t:'type',q:'The dark spot in the nucleus that makes ribosomes is the...',a:'nucleolus|nucleoli',y:'It has no membrane.',ok:['nucleolus','nucleoli','the nucleolus','nucleolis'],no:['ribosome','lysosome','chromosome']}]},
F6:{t:'Membrane + transport',sum:['Tails hide inside, heads face water','Passive: high to low, no ATP','Active: low to high, needs ATP'],steps:[
 {t:'mc',g:1,q:'Guess: which one slips straight through a cell membrane?',a:'oxygen',w:['glucose','sodium ions']},
 {t:'see',h:'A wall of fat',b:'2 layers of phospholipids. <b>Heads</b> face the water. <b>Tails</b> hide in the middle.',p:'cell-membrane',hi:['Phospholipids (bilayer)','Integral protein','Cholesterol']},
 {t:'label',q:'Find each part of the membrane',p:'cell-membrane',a:['Cholesterol','Integral protein','Peripheral protein','Glycoprotein'],y:'Integral goes through. Peripheral sits on the surface.'},
 {t:'match',q:'What does each membrane part do?',m:[['Phospholipids','main barrier'],['Cholesterol','keeps fluidity steady'],['Integral proteins','channels and pumps'],['Glycoproteins','cell ID']],y:'Cholesterol stops it from being too stiff or too loose.'},
 {t:'see',h:'Passive = free',b:'Things move from <b>high to low</b> concentration. No ATP.',p:'membrane-transport',hi:['Simple diffusion','Facilitated diffusion']},
 {t:'sort',q:'How does it cross?',b:['simple diffusion','facilitated diffusion','osmosis'],m:[['O₂',0],['glucose',1],['water',2],['CO₂',0],['Na⁺ through a channel',1]],y:'Small and nonpolar slips through. Ions and glucose need a protein.'},
 {t:'sim',s:'bioTonicity',h:'Change the water',b:'Slide both ways. Watch the 2 cells.'},
 {t:'type',q:'A solution has more solute than the cell. It is...',a:'hypertonic|hyper tonic|hyper',y:'Hyper = more. Water leaves the cell.',ok:['hypertonic','hyper tonic','hypertonic solution'],no:['hypotonic','isotonic','hypo']},
 {t:'mc',q:'U put a red blood cell in pure water. What happens?',a:'it swells and bursts',w:['it shrinks','nothing'],y:'Pure water is hypotonic. Water goes in.'},
 {t:'sim',s:'bioPump',h:'Active = costs ATP',b:'Run the sodium-potassium pump.'},
 {t:'type',q:'Sodium-potassium pump: how many Na⁺ go out for each ATP?',a:'#3',y:'3 Na⁺ out, 2 K⁺ in.',ok:['3','three','3 Na+'],no:['2','1','two']},
 {t:'match',q:'Big things need vesicles',m:[['Phagocytosis','eats big solids'],['Pinocytosis','drinks fluid'],['Receptor-mediated','takes one exact molecule'],['Exocytosis','sends things out']],y:'Endo = into the cell. Exo = out.'},
 {t:'sort',q:'Does it need ATP?',b:['no, passive','yes, active'],m:[['osmosis',0],['Na⁺/K⁺ pump',1],['facilitated diffusion',0],['endocytosis',1],['low to high',1]],y:'Uphill or vesicles = ATP.'}]},
F7:{t:'Enzymes',sum:['Enzymes lower activation energy','Competitive blocks the active site','Hot denatures, cold only slows'],steps:[
 {t:'mc',g:1,q:'Guess: after an enzyme does its job, it is...',a:'ready to go again',w:['used up','turned into product']},
 {t:'see',h:'A smaller hill to climb',b:'Every reaction needs a push, the <b>activation energy</b>. Enzymes make it smaller.',svg:FIG(440,240,axes(45,205,420,25)+curve(x=>150-110*Math.exp(-(((x-200)/45)**2))+(x>200?40*(1-Math.exp(-(((x-200)/60)**2))):0),50,410,80,C.r,7)+curve(x=>150-55*Math.exp(-(((x-200)/45)**2))+(x>200?40*(1-Math.exp(-(((x-200)/60)**2))):0),50,410,80,C.g,7)+T(330,60,'no enzyme')+T(330,120,'with enzyme')+T(235,234,'time →'),'The energy hill is lower with an enzyme. Start and end are the same')},
 {t:'mc',q:'What does an enzyme NOT change?',a:'the energy released (ΔG)',w:['the activation energy','the speed'],y:'Start and end stay the same. Only the hill is lower.'},
 {t:'see',h:'The perfect fit',b:'The <b>substrate</b> goes in the <b>active site</b>. The site hugs it: <b>induced fit</b>.',p:'enzyme-substrate',hi:['Substrate','Active site','Products']},
 {t:'label',q:'Find each part of the reaction',p:'enzyme-substrate',a:['Active site','Substrate','Enzyme','Products'],y:'The active site is where the substrate fits.'},
 {t:'order',q:'One enzyme cycle',o:['Substrate enters the active site','The enzyme hugs it','Bonds break or form','Products leave','The enzyme is ready again'],y:'Enzymes are never used up.'},
 {t:'sort',q:'Cofactor or coenzyme?',b:['cofactor','coenzyme'],m:[['zinc',0],['a vitamin',1],['iron',0],['NAD⁺',1]],y:'Cofactor = inorganic. Coenzyme = organic.'},
 {t:'sim',s:'bioEnzheat',h:'Heat it up',b:'Find the fastest temperature. Then break it.'},
 {t:'type',q:'Too hot, so the enzyme loses its shape. It is...',a:'denatured|denature|denatur*',y:'Its active site no longer fits the substrate.',ok:['denatured','denature','denatured enzyme'],no:['digested','saturated','frozen']},
 {t:'see',h:'2 ways to block it',b:'<b>Competitive</b>: sits in the active site.<br><b>Non-competitive</b>: sits somewhere else and changes the shape.',p:'enzyme-inhibitors',hi:['Competitive inhibitor','Non-competitive inhibitor','Allosteric site']},
 {t:'sim',s:'bioInhibit',h:'Add an inhibitor',b:'Tap all 3.'},
 {t:'sort',q:'Competitive or non-competitive?',b:['competitive','non-competitive'],m:[['blocks the active site',0],['uses the allosteric site',1],['more substrate beats it',0],['changes the enzyme\'s shape',1]],y:'Compete = fight for the same spot.'},
 {t:'mc',q:'Low Km means the enzyme holds its substrate...',a:'well',w:['badly','for only a second'],y:'Km = how much substrate gets it to half of Vmax. Less needed = better grip.'},
 {t:'type',q:'The last product shuts off an early enzyme. This is ___ inhibition.',a:'feedback|feedback inhibition|negative feedback',y:'The cell stops before it wastes material.',ok:['feedback','feedback inhibition','feedbak'],no:['competitive','non-competitive','allosteric']}]}
}}));
})();
