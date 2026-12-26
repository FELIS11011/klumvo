/* bio unit 2: from-zero lessons + their little machines. built from src/head.js + src/u2.js by build.sh */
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
 /* glycolysis as a bank account */
 bioGlyc(el,done){let i=0;const S=[['Start: 1 glucose, 6 carbons. The ATP bank is at 0.',0,0],['<b>Spend 2 ATP</b> to get going.',-2,0],['The 6C sugar splits into <b>2 G3P</b>, 3 carbons each.',-2,0],['Each G3P loads an NAD⁺. <b>2 NADH.</b>',-2,2],['Each side makes 2 ATP. That is <b>+4</b>.',2,2],['<b>Net: 2 ATP, 2 NADH, 2 pyruvate.</b>',2,2]];
  const row=(y,n,c,x0)=>{let s='';for(let k=0;k<n;k++)s+=(k?`<path d="M${x0+k*38-30} ${y}h22" stroke="${INK}" stroke-width="5"/>`:'')+dot(x0+k*38,y,15,c);return s};
  const draw=()=>{const[t,a,h]=S[i];const s=(i<2?row(70,6,C.y,135):row(45,3,i==5?C.r:C.y,192)+row(100,3,i==5?C.r:C.y,192))+T(230,150,i<2?'glucose':i==5?'2 pyruvate':'2 G3P')+`<rect x="60" y="170" width="150" height="54" rx="22" fill="${a<0?C.k:'#cfe3c6'}"/><rect x="250" y="170" width="150" height="54" rx="22" fill="${C.l}"/>`+T(135,205,'ATP '+(a>0?'+':a<0?'−':'')+Math.abs(a))+T(325,205,'NADH '+h);
   box(el,V(460,240,s),t,btn('n',i==5?'Again':'Next'));if(i==5)done()};taps(el,()=>{i=i==5?0:i+1;draw()});draw()},
 /* follow the 6 carbons of one glucose */
 bioTally(el,done){let i=0;const S=[['1 glucose has 6 carbons. Where do they go?',6,0,0,0,0,'cytosol'],['<b>Glycolysis.</b> Still 6 carbons, now as 2 pyruvate.',6,0,2,0,2,'cytosol'],['<b>Pyruvate oxidation.</b> 2 carbons leave as CO₂.',4,2,4,0,2,'matrix'],['<b>Krebs, 2 turns.</b> The last 4 carbons leave.',0,6,10,2,4,'matrix']];
  const draw=()=>{const[t,c,o,n,f,a,w]=S[i];let s=T(100,30,'still sugar')+T(355,30,'breathed out');for(let k=0;k<6;k++)s+=k<c?dot(50+(k%3)*50,68+(k>2?48:0),20,C.y,'C',INK):dot(305+((k-c)%3)*50,68+((k-c)>2?48:0),20,C.n,'C',INK);
   s+=`<path d="M205 90h42m-14-12l14 12l-14 12" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;[['ATP',a,'#cfe3c6'],['NADH',n,C.l],['FADH₂',f,C.k]].forEach((z,k)=>s+=`<rect x="${22+k*142}" y="160" width="132" height="54" rx="22" fill="${z[2]}"/>`+T(88+k*142,195,z[0]+' '+z[1]));
   box(el,V(460,232,s),t+(i?`<br>In the ${w}.`:''),btn('n',i==3?'Again':'Next stage'));if(i==3)done()};taps(el,()=>{i=i==3?0:i+1;draw()});draw()},
 /* electron transport chain, with and without oxygen */
 bioEtc(el,done){let h=0,atp=0,o2=1,msg='Send in some electrons first.',ran=0,off=0;
  const draw=()=>{let s=`<rect x="0" y="100" width="460" height="54" fill="${C.s}"/>`+T(108,24,'between membranes','style="font-size:20px"')+T(48,246,'matrix','style="font-size:20px"');['I','III','IV'].forEach((n,k)=>s+=`<rect x="${26+k*82}" y="86" width="62" height="82" rx="24" fill="${o2?C.p:C.n}"/>`+T(57+k*82,134,n,`style="fill:${o2?'#fff':INK}"`));
   s+=`<path d="M340 74h66v52l-16 14v22h-34v-22l-16-14z" fill="${C.g}"/><circle cx="373" cy="190" r="34" fill="${C.g}"/>`+T(373,197,'ATP','style="fill:#fff"')+T(370,28,'ATP made: '+atp,'style="font-size:20px"')+(o2?dot(222,212,24,C.r,'O₂'):T(212,218,'no O₂'));
   for(let k=0;k<h;k++)s+=dot(28+(k%9)*34,48+(k>8?28:0),12,C.b,'');
   box(el,V(460,260,s),msg,btn('e','Send electrons')+btn('h','Let H⁺ back in')+btn('o',o2?'Take away O₂':'Bring back O₂'));if(ran&&off)done()};
  taps(el,k=>{if(k=='e'){if(!o2){msg='<b>Stuck.</b> Nothing takes the electrons at the end, so the whole chain stops.';off=1}else if(h>=18)msg='Full of H⁺. Let them back in.';else{h+=6;msg='Electrons move along. Their energy <b>pumps H⁺ out</b> of the matrix.'}}
   if(k=='h'){if(h<6)msg='No H⁺ piled up. Nothing pushes the wheel.';else{h-=6;atp++;ran=1;msg='H⁺ rushes back through <b>ATP synthase</b>. It spins and makes ATP.'+(off?'':' Now take away O₂.')}}
   if(k=='o'){o2=1-o2;msg=o2?'O₂ is back. It takes the electrons and becomes <b>water</b>.':'No O₂. Now try to send electrons.'}draw()});draw()},
 /* which colours chlorophyll takes */
 bioColour(el,done){const hit={};const A=w=>Math.min(1,.95*Math.exp(-(((w-440)/28)**2))+.7*Math.exp(-(((w-468)/20)**2))+.8*Math.exp(-(((w-662)/17)**2))+.35*Math.exp(-(((w-635)/22)**2))+.06),col=w=>w<440?'#7a5bd0':w<490?'#3f6fe0':w<510?'#2fa7a0':w<570?'#4fae4f':w<590?'#e0c63a':w<625?'#e8913a':'#d9483b';
  slide(el,460,260,'400 nm','700 nm',400,700,545,5,w=>{const a=A(w),z=w<490?'b':w>=625&&w<=685?'r':w>=505&&w<575?'g':'';if(z)hit[z]=1;if(hit.b&&hit.r&&hit.g)setTimeout(done);
   return[`<path d="M20 60L190 128" stroke="${col(w)}" stroke-width="22" stroke-linecap="round"/><path d="M190 130L330 40" stroke="${col(w)}" stroke-width="${22*(1-a)}" stroke-linecap="round" opacity=".75"/><path d="M90 170Q190 90 290 170Q190 230 90 170Z" fill="${C.g}"/><path d="M100 170H280" stroke="#fff" stroke-width="4"/>`+T(70,38,'light in')+T(358,28,'bounces off','style="font-size:20px"')+bar(330,170,112,30,a,C.p)+T(386,154,'absorbed')+T(190,250,w+' nm'),
    z=='g'?'<b>Green mostly bounces off.</b> That is why leaves look green. Try both ends.':z=='b'?'<b>Blue gets absorbed.</b> Short waves carry more energy.':z=='r'?'<b>Red gets absorbed</b> too.':'Find blue, green and red.']})},
 /* turn the calvin cycle */
 bioCalvin(el,done){let n=0;const draw=()=>{const g=n/3;let s=`<circle cx="150" cy="125" r="78" fill="none" stroke="${C.g}" stroke-width="20" stroke-dasharray="${490*(n%3||(n?3:0))/3} 490" transform="rotate(-90 150 125)"/><circle cx="150" cy="125" r="78" fill="none" stroke="${C.g}" stroke-width="4"/>`+T(150,120,n+' CO₂')+T(150,148,'in');
   [['ATP used',n*3],['NADPH used',n*2],['G3P out',Math.floor(g)],['glucose',n==6?1:0]].forEach((z,k)=>s+=`<rect x="265" y="${20+k*54}" width="180" height="44" rx="18" fill="${['#cfe3c6',C.l,C.s,C.k][k]}"/>`+T(355,50+k*54,z[0]+' '+z[1]));
   box(el,V(460,250,s),n==0?'Add CO₂ one at a time.':n<3?'Keep going. No sugar yet.':n==3?'<b>3 CO₂ = 1 G3P out.</b> It cost 9 ATP and 6 NADPH.':n<6?'Halfway to a glucose.':'<b>6 CO₂ = 2 G3P = 1 glucose.</b>',btn('n',n==6?'Again':'Add 1 CO₂'));if(n==6)done()};taps(el,()=>{n=n==6?0:n+1;draw()});draw()}
});
PRO.unit('bio|2',ready({sets:['bio-u2a','bio-u2b'],px:{},rub:{},bl:{},
lessons:{
F8:{t:'Energy + ATP',sum:['Anabolic builds, catabolic breaks','Exergonic releases energy, ΔG is negative','Breaking off a phosphate from ATP pays for work'],steps:[
 {t:'mc',g:1,q:'Guess: ur body turns food into ATP and...',a:'heat',w:['light','oxygen']},
 {t:'see',h:'Build or break',b:'<b>Anabolic</b>: builds big things, uses energy.<br><b>Catabolic</b>: breaks big things, releases energy.<br>Both together = <b>metabolism</b>.'},
 {t:'sort',q:'Anabolic or catabolic?',b:['anabolic','catabolic'],m:[['amino acids become a protein',0],['glucose becomes CO₂',1],['uses energy',0],['digesting lunch',1]],y:'Ana = up, so it builds. Cata = down, so it breaks.'},
 {t:'see',h:'2 rules of energy',b:'<b>1st law</b>: energy is never made or destroyed, it only changes form.<br><b>2nd law</b>: some is always lost as heat, so disorder (<b>entropy</b>) goes up.'},
 {t:'mc',q:'Why do u have to keep eating?',a:'some energy is always lost as heat',w:['ur cells destroy energy','ATP can never be made again'],y:'That is the 2nd law.'},
 {t:'see',h:'Downhill or uphill',b:'<b>Exergonic</b>: energy comes out, ΔG is negative.<br><b>Endergonic</b>: energy goes in, ΔG is positive.',svg:FIG(460,200,`<path d="M25 45H75Q120 45 140 120T215 150" fill="none" stroke="${C.g}" stroke-width="10" stroke-linecap="round"/><path d="M250 150H300Q340 150 360 80T435 45" fill="none" stroke="${C.r}" stroke-width="10" stroke-linecap="round"/>`+T(110,190,'exergonic')+T(345,190,'endergonic'),'Exergonic goes down in energy, endergonic goes up')},
 {t:'sort',q:'Exergonic or endergonic?',b:['exergonic','endergonic'],m:[['respiration',0],['photosynthesis',1],['ΔG is negative',0],['needs energy',1]],y:'Exer = exit. The energy exits.'},
 {t:'sim',s:'atp',h:'Meet ATP',b:'Break off the last phosphate.'},
 {t:'mc',q:'Why is ATP so ready to break?',a:'its 3 phosphates push each other away',w:['it is very cold','it has no phosphates'],y:'All 3 are negative, and like charges repel.'},
 {t:'type',q:'A reaction that releases energy pays for one that needs it. This is energy...',a:'coupling|energy coupling|coupled',ok:['coupling','energy coupling','Coupling'],no:['entropy','activation','synthesis'],y:'ATP is usually the go-between.'},
 {t:'see',h:'Electron taxis',b:'<b>NAD⁺</b> and <b>FAD</b> pick up electrons. Full, they are called <b>NADH</b> and <b>FADH₂</b>.'},
 {t:'sort',q:'Is the electron carrier full or empty?',b:['empty','full'],m:[['NAD⁺',0],['NADH',1],['FAD',0],['FADH₂',1]],y:'An H in the name means it is carrying.'},
 {t:'type',q:'NAD⁺ picks up electrons. Is it oxidized or reduced?',a:'reduced|reduc*',ok:['reduced','it is reduced','reducd'],no:['oxidized','oxidised','neither'],y:'GER: Gain Electrons = Reduced.'}]},
F9:{t:'Glycolysis',sum:['Glucose becomes 2 pyruvate','In the cytosol, no oxygen needed','Spend 2 ATP, make 4, keep 2'],steps:[
 {t:'mc',g:1,q:'Guess: does the first step of using sugar need oxygen?',a:'no',w:['yes','only at night']},
 {t:'see',h:'Splitting sugar',b:'<b>Glyco</b> = sugar, <b>lysis</b> = split.<br>1 glucose (6 carbons) becomes <b>2 pyruvate</b> (3 carbons each).'},
 {t:'type',q:'How many carbons are in one pyruvate?',a:'#3',ok:['3','three','3 carbons'],no:['6','2','4'],y:'6 carbons, split in 2.'},
 {t:'sim',s:'bioGlyc',h:'Run the ATP bank',b:'Tap through. Watch the balance.'},
 {t:'mc',q:'Glycolysis makes 4 ATP. Why do we say it gives 2?',a:'it spends 2 to get started',w:['2 leak out','2 turn into NADH'],y:'4 made − 2 spent = 2 net.'},
 {t:'sort',q:'Which half of glycolysis is it?',b:['investment','payoff'],m:[['uses 2 ATP',0],['makes 4 ATP',1],['makes NADH',1],['glucose gets phosphates',0]],y:'U pay first, then u earn.'},
 {t:'mc',q:'Where in the cell does glycolysis happen?',a:'the cytosol',w:['the matrix','the nucleus'],y:'So even cells with no mitochondria can do it.'},
 {t:'see',h:'Enzyme names tell the job',b:'<b>Kinase</b>: moves a phosphate.<br><b>Isomerase</b>: rearranges.<br><b>Dehydrogenase</b>: takes electrons and H.'},
 {t:'match',q:'What does each enzyme do?',m:[['Kinase','moves a phosphate'],['Isomerase','makes an isomer'],['Mutase','moves a group inside a molecule'],['Dehydrogenase','takes away electrons and H']],y:'De + hydrogen = take the hydrogen off.'},
 {t:'order',q:'Glycolysis, first to last',o:['Glucose gets phosphates from ATP','It splits into 2 G3P','NADH is made','ATP is made','2 pyruvate are left'],y:'Spend, split, then earn.'},
 {t:'mc',q:'An enzyme moves a phosphate straight onto ADP. This is called...',a:'substrate-level phosphorylation',w:['oxidative phosphorylation','photophosphorylation'],y:'No electron chain and no oxygen needed.'},
 {t:'type',q:'Glycolysis: how many NADH from one glucose?',a:'#2',ok:['2','two','2 NADH'],no:['4','6','1'],y:'One for each G3P.'}]},
F10:{t:'Pyruvate oxidation + Krebs',sum:['Pyruvate loses CO₂ and becomes acetyl-CoA','Krebs runs in the matrix, 2 turns per glucose','All 6 carbons leave as CO₂'],steps:[
 {t:'mc',g:1,q:'Guess: the CO₂ u breathe out was once part of...',a:'ur food',w:['the air u breathed in','ur bones']},
 {t:'see',h:'Into the mitochondrion',b:'With O₂, pyruvate goes to the <b>matrix</b>. 3 things happen: CO₂ leaves, NADH is made, coenzyme A joins.',p:'flow-pyruvate-oxidation'},
 {t:'type',q:'Pyruvate loses a CO₂ and gains coenzyme A. What is it now?',a:'acetyl coa|acetyl|acetyl coenzyme a|acetylcoa',ok:['acetyl-CoA','acetyl CoA','acetyl coenzyme A'],no:['citrate','lactate','glucose'],y:'It has 2 carbons.'},
 {t:'see',h:'A cycle that starts over',b:'Acetyl-CoA (2C) joins <b>oxaloacetate</b> (4C) to make <b>citrate</b> (6C). Then 2 CO₂ leave and it is 4C again.'},
 {t:'order',q:'Krebs carbon count, start to finish',o:['2C joins 4C','6C citrate','5C, one CO₂ left','4C, another CO₂ left','oxaloacetate is back'],y:'6, 5, 4, and ready to go again.'},
 {t:'see',h:'Remember the 8 molecules',b:'<b>C</b>an <b>I</b> <b>K</b>eep <b>S</b>elling <b>S</b>ubs <b>F</b>or <b>M</b>oney, <b>O</b>K?<br>Citrate, isocitrate, α-ketoglutarate, succinyl-CoA, succinate, fumarate, malate, oxaloacetate.'},
 {t:'order',q:'Put the Krebs molecules in order',o:['Citrate','Isocitrate','α-Ketoglutarate','Succinyl-CoA','Succinate'],y:'Can I Keep Selling Subs...'},
 {t:'order',q:'The last half of Krebs, in order',o:['Succinate','Fumarate','Malate','Oxaloacetate'],y:'...Subs For Money, OK?'},
 {t:'sim',s:'bioTally',h:'Follow all 6 carbons',b:'Tap through every stage.'},
 {t:'match',q:'One turn of Krebs makes how many?',m:[['NADH','3 of them'],['CO₂','2 of them'],['FADH₂ and ATP','1 of each']],y:'Double it for one glucose.'},
 {t:'mc',q:'Why does Krebs turn twice for each glucose?',a:'glucose makes 2 acetyl-CoA',w:['the first turn always fails','it needs 2 oxygen'],y:'1 glucose, 2 pyruvate, 2 acetyl-CoA, 2 turns.'},
 {t:'type',q:'Krebs cycle: how many NADH for one whole glucose?',a:'#6',ok:['6','six','6 NADH'],no:['3','2','10'],y:'3 per turn × 2 turns.'}]},
F11:{t:'ETC + chemiosmosis',sum:['Electrons pump H⁺, H⁺ spins ATP synthase','O₂ takes the electrons and becomes water','Max 38 ATP: 4 direct + 34 from the chain'],steps:[
 {t:'mc',g:1,q:'Guess: which part of respiration makes the most ATP?',a:'the last part',w:['the first part','they all make the same']},
 {t:'see',h:'A chain in the inner membrane',b:'NADH and FADH₂ drop off electrons. Each part pulls harder than the one before.',p:'electron-transport-chain',hi:['NADH','FADH₂','Inner mitochondrial membrane','Intermembrane space']},
 {t:'sim',s:'bioEtc',h:'Run the chain',b:'Make ATP. Then take away the oxygen.'},
 {t:'order',q:'From electrons to ATP',o:['NADH drops off electrons','Electrons move down the chain','H⁺ is pumped out of the matrix','H⁺ flows back through ATP synthase','ATP is made'],y:'The last 2 steps are chemiosmosis.'},
 {t:'type',q:'Electron transport chain: what takes the electrons at the very end?',a:'oxygen|o2',ok:['oxygen','O2','O₂','oxigen'],no:['water','NAD','carbon dioxide'],y:'It is the final electron acceptor.'},
 {t:'mc',q:'What does oxygen turn into at the end of the chain?',a:'water',w:['CO₂','glucose'],y:'It takes electrons and H⁺, and becomes H₂O.'},
 {t:'label',q:'Find each part of the electron transport chain',p:'electron-transport-chain',a:['Cytochrome c','Intermembrane space','Mitochondrial matrix','ATP'],y:'H⁺ piles up in the intermembrane space.'},
 {t:'mc',q:'Why does FADH₂ make less ATP than NADH?',a:'it skips complex I',w:['it has no electrons','it is in the cytosol'],y:'It starts at complex II, so fewer H⁺ get pumped.'},
 {t:'see',h:'Watch me count the ATP',b:'Class numbers, for one glucose.',wk:['10 NADH × 3 = 30','2 FADH₂ × 2 = 4','Direct: 2 + 2 = 4','30 + 4 + 4 = <b>38 ATP</b>']},
 {t:'type',q:'Finish the count: 6 NADH and 2 FADH₂. How many ATP from the chain?',wk:['6 NADH × 3 = 18','2 FADH₂ × 2 = 4','18 + 4 = ?'],a:'#22',ok:['22','22 ATP','22.0'],no:['24','16','18'],y:'18 + 4 = 22.'},
 {t:'type',q:'All u: 4 NADH and 1 FADH₂. How many ATP from the chain?',a:'#14',ok:['14','14 ATP','14 atp'],no:['12','15','11'],y:'4 × 3 = 12, plus 1 × 2 = 2.'},
 {t:'see',h:'The main switch',b:'<b>PFK</b> is an enzyme in glycolysis.<br>Lots of ATP or citrate: slows down.<br>Lots of ADP or AMP: speeds up.'},
 {t:'sort',q:'What does it do to PFK, the switch in glycolysis?',b:['speeds it up','slows it down'],m:[['lots of ATP',1],['lots of ADP',0],['lots of citrate',1],['lots of AMP',0]],y:'Plenty of ATP? No need to make more.'}]},
F12:{t:'Anaerobic + fermentation',sum:['No O₂: the chain stops','Fermentation turns NADH back into NAD⁺','Muscles make lactate, yeast makes ethanol + CO₂'],steps:[
 {t:'mc',g:1,q:'Guess: what makes bread dough rise?',a:'a gas from yeast',w:['warm water','extra sugar']},
 {t:'see',h:'No oxygen, big problem',b:'The chain backs up. NADH can\'t unload. With no <b>NAD⁺</b>, even glycolysis would stop.'},
 {t:'mc',q:'What is the real job of fermentation?',a:'to make NAD⁺ again',w:['to make lots of ATP','to make oxygen'],y:'With NAD⁺ back, glycolysis can keep making 2 ATP.'},
 {t:'see',h:'2 kinds',b:'<b>Lactate</b>: pyruvate becomes lactate. Ur muscles.<br><b>Ethanol</b>: pyruvate loses CO₂, then becomes ethanol. Yeast.',p:'flow-no-oxygen'},
 {t:'sort',q:'Lactate or ethanol fermentation?',b:['lactate','ethanol'],m:[['ur legs in a sprint',0],['bread',1],['yogurt',0],['gives off CO₂',1],['yeast',1]],y:'Only the ethanol one releases CO₂.'},
 {t:'order',q:'Yeast with no oxygen',o:['Glucose','Pyruvate','CO₂ leaves, acetaldehyde is left','Ethanol'],y:'The last step is where NADH turns back into NAD⁺.'},
 {t:'type',q:'Fermentation: how many ATP from one glucose?',a:'#2',ok:['2','two','2 ATP'],no:['38','36','4'],y:'All 2 come from glycolysis.'},
 {t:'sort',q:'With oxygen or without?',b:['with O₂','without O₂'],m:[['36 to 38 ATP',0],['2 ATP',1],['uses mitochondria',0],['stays in the cytosol',1],['ends with CO₂ and water',0]],y:'Oxygen lets u finish burning the sugar.'},
 {t:'match',q:'Exercise words',m:[['Lactate threshold','lactate builds faster than u clear it'],['VO₂ max','the most O₂ u can use per minute'],['Oxygen debt','breathing hard after u stop']],y:'Training raises the first two.'},
 {t:'mc',q:'Some bacteria use sulfate at the end of their electron chain. This is called...',a:'anaerobic respiration',w:['fermentation','photosynthesis'],y:'It still has a chain, just not oxygen at the end.'},
 {t:'type',q:'Muscles with no oxygen turn pyruvate into...',a:'lactate|lactic acid|lactic',ok:['lactate','lactic acid','lactat'],no:['ethanol','glucose','acetyl-CoA'],y:'It goes to the liver later.'}]},
F13:{t:'Photosynthesis basics',sum:['CO₂ + water + light make glucose + O₂','Light reactions: thylakoid. Calvin: stroma','Chlorophyll takes blue and red, reflects green'],steps:[
 {t:'mc',g:1,q:'Guess: where does the oxygen from a plant come from?',a:'water',w:['CO₂','sugar']},
 {t:'see',h:'Respiration, backwards',b:'<b>6 CO₂ + 6 H₂O + light → C₆H₁₂O₆ + 6 O₂</b><br>Light energy gets stored in sugar.'},
 {t:'sort',q:'Photosynthesis: goes in or comes out?',b:['goes in','comes out'],m:[['CO₂',0],['O₂',1],['water',0],['glucose',1],['light',0]],y:'The opposite of respiration.'},
 {t:'see',h:'A leaf is a sugar factory',b:'<b>Stomata</b> let CO₂ in. <b>Xylem</b> brings water. <b>Palisade</b> cells near the top do most of the work. <b>Phloem</b> carries sugar away.'},
 {t:'match',q:'What does each leaf part do?',m:[['Cuticle','waxy, keeps water in'],['Palisade cells','packed with chloroplasts'],['Stomata','let gases in and out'],['Xylem','brings water up'],['Phloem','carries sugar away']],y:'<b>Ph</b>loem carries <b>f</b>ood.'},
 {t:'order',q:'How does a stoma open?',o:['K⁺ goes into the guard cells','Water follows by osmosis','The guard cells swell','The pore opens'],y:'Full guard cells bend apart.'},
 {t:'mc',q:'Hot, dry day. The plant closes its stomata. What is the downside?',a:'no CO₂ gets in',w:['it gets too much water','it can\'t get light'],y:'It saves water but slows photosynthesis.'},
 {t:'see',h:'2 parts, 2 places',b:'<b>Light reactions</b>: in the <b>thylakoid</b> membrane.<br><b>Calvin cycle</b>: in the <b>stroma</b>, the fluid.',p:'flow-photosynthesis'},
 {t:'sort',q:'Light reactions or Calvin cycle?',b:['light reactions','Calvin cycle'],m:[['makes O₂',0],['uses CO₂',1],['splits water',0],['makes G3P',1],['makes ATP and NADPH',0]],y:'The first makes the fuel. The second spends it.'},
 {t:'sim',s:'bioColour',h:'Shine a colour on a leaf',b:'Find blue, green and red.'},
 {t:'mc',q:'Why do leaves look green?',a:'green light bounces off',w:['they absorb green best','green has the most energy'],y:'Chlorophyll absorbs mostly blue and red.'},
 {t:'type',q:'A stack of thylakoids is called a...',a:'granum|grana',ok:['granum','grana','granam'],no:['stroma','lamella','lumen'],y:'One granum, many grana.'}]},
F14:{t:'Light reactions + Calvin cycle',sum:['PS II, then PS I, then NADPH','Water is split, O₂ comes out','3 CO₂ in = 1 G3P out'],steps:[
 {t:'mc',g:1,q:'Guess: which photosystem works first?',a:'photosystem II',w:['photosystem I','both at once']},
 {t:'see',h:'Light lifts electrons',b:'<b>PS II</b> catches light and loses an electron. Water is split to replace it, so <b>O₂</b> comes out.',p:'light-reactions',hi:['Photosystem II','H₂O','O₂']},
 {t:'order',q:'Follow the electron through the light reactions',o:['Water','Photosystem II','Cytochrome complex','Photosystem I','NADPH'],y:'It gets a light boost twice, at II and at I.'},
 {t:'label',q:'Find each part of the light reactions',p:'light-reactions',a:['Photosystem II','Cytochrome complex','Photosystem I','ATP synthase'],y:'II was discovered second, but it works first.'},
 {t:'mc',q:'Light reactions: where does H⁺ pile up?',a:'inside the thylakoid',w:['in the stroma','outside the leaf'],y:'It flows out through ATP synthase and makes ATP in the stroma.'},
 {t:'mc',q:'Photosynthesis: NADP⁺ takes the last electrons. What does it become?',a:'NADPH',w:['NADH','FADH₂','ATP'],y:'P for photosynthesis. NADH is in respiration.'},
 {t:'sort',q:'Non-cyclic or cyclic electron flow?',b:['non-cyclic','cyclic'],m:[['uses PS II and PS I',0],['only PS I',1],['makes O₂',0],['makes only ATP',1]],y:'Cyclic runs when the plant needs extra ATP.'},
 {t:'see',h:'Calvin cycle, 3 parts',b:'<b>Fixation</b>: RuBisCO joins CO₂ to RuBP.<br><b>Reduction</b>: ATP and NADPH make G3P.<br><b>Regeneration</b>: rebuild RuBP.'},
 {t:'order',q:'One round of the Calvin cycle',o:['RuBisCO joins CO₂ to RuBP','6C splits into 2 PGA','PGA becomes G3P','One G3P leaves','The rest rebuild RuBP'],y:'Fix, reduce, regenerate.'},
 {t:'sim',s:'bioCalvin',h:'Feed it CO₂',b:'Keep adding until u get a glucose.'},
 {t:'type',q:'How many CO₂ does the Calvin cycle need for 1 G3P to leave?',a:'#3',ok:['3','three','3 CO2'],no:['6','1','2'],y:'G3P has 3 carbons.'},
 {t:'mc',q:'Lights off. Why does the Calvin cycle stop soon after?',a:'it runs out of ATP and NADPH',w:['CO₂ disappears','RuBisCO only works on light'],y:'It does not use light itself, but it needs what light makes.'},
 {t:'sort',q:'Photosynthesis or respiration?',b:['photosynthesis','respiration'],m:[['NADPH',0],['NADH',1],['O₂ takes the last electrons',1],['chloroplast',0],['mitochondrion',1]],y:'Both use a chain and ATP synthase.'},
 {t:'type',q:'The enzyme that grabs CO₂ in the Calvin cycle is...',a:'rubisco|ribulose*|ru bis co',ok:['RuBisCO','rubisco','rubisko'],no:['RuBP','PFK','helicase'],y:'It joins CO₂ to RuBP.'}]}
}}));
})();
