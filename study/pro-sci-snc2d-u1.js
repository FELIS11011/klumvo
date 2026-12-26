/* Grade 10 Science, unit 1: Tissues, organs + systems. from-zero lessons + their machines, topic cards + marking words, equation boxes, refresher, process flowcharts, paper set.
   lessons: see lessons/LESSON GUIDE.md. decks, form, ref, flow, paper: see unit-more.js. made by build.js from "grade 10 science features (Dec 26)/lesson source" */
(()=>{
const {V,T,INK,slider}=PRO.kit;
const RD='#d9574c',BL='#4f86c9',GN='#3f8f5c',VI='#8a5bc0',YE='#e0a92e',GY='#7a8197';
const ray=(a,b,c=RD,o='',w=4)=>{const x=a[0]+(b[0]-a[0])*.55,y=a[1]+(b[1]-a[1])*.55,t=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI,l=Math.hypot(b[0]-a[0],b[1]-a[1]);return `<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${o}/>`+(l>34&&!/dash/.test(o)?`<path d="M-8 -7L7 0L-8 7Z" fill="${c}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${t.toFixed(1)})"/>`:'')};
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const two=(el,t)=>el.querySelector('.sim-l').insertAdjacentHTML('beforeend',`<span>${t}</span>`);
const at=(C,v)=>{let i=0;while(i<C.length-2&&v>C[i+1][0])i++;const[a,b]=[C[i],C[i+1]];return mix(a[1],b[1],Math.max(0,Math.min(1,(v-a[0])/(b[0]-a[0]))))};
PRO.sims({
 /* drag a cell through the cell cycle */
 sciMitosis(el,done){const N=[['Interphase','The cell grows and copies its DNA.'],['Prophase','Chromosomes show up. The nucleus breaks down.'],['Metaphase','They line up in the middle.'],['Anaphase','The copies are pulled apart.'],['Telophase','A new nucleus forms at each end.'],['Cytokinesis','The cell splits. Now there are 2.']],seen={};
 el.innerHTML=V(360,230,'')+'<p class="sim-t"></p>'+slider('start',0,600,0,1);two(el,'end');const r=el.querySelector('input'),C=['#d9574c','#4f86c9','#d9574c','#4f86c9'],H=[[158,92,20],[205,98,-35],[162,136,70],[204,140,15]];
 const half=(x,y,s,c,a=0)=>`<path d="M${s*9} -13Q${-s*7} 0 ${s*9} 13" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})"/>`;
 const cross=(x,y,c,a,o=1)=>`<g opacity="${o}">${half(x-3,y,-1,c,a)}${half(x+3,y,1,c,a)}</g>`;
 const fuzz=(x,o)=>`<g opacity="${o}" fill="none" stroke-width="4" stroke-linecap="round">${C.map((c,i)=>`<path stroke="${c}" d="M${x-26+i*4} ${98+i*9}q8 -14 16 0t16 0t14 -4"/>`).join('')}</g>`;
 const go=()=>{const t=Math.min(5.999,r.value/100),s=Math.floor(t),f=t-s,p=s<4?0:s==4?f*.55:Math.min(1,.55+f*.6),lo=s<3?0:s==3?f:1,A=96+34*lo,B=78;let d='';
  for(let i=0;i<=72;i++){const q=i/72*2*Math.PI,x=A*Math.cos(q),y=B*Math.sin(q)*(1-p*Math.exp(-((x/30)**2)));d+=(i?'L':'M')+(180+x*(1+.1*p)).toFixed(1)+' '+(115+y).toFixed(1)}
  let g=`<path d="${d}Z" fill="#fdf0dc" stroke="#c98a55" stroke-width="4" stroke-linejoin="round"/>`;
  const nuc=(x,o,w=44)=>`<circle cx="${x}" cy="115" r="${w}" fill="#e5dcf6" stroke="#8a5bc0" stroke-width="3" opacity="${o}"/>`;
  if(s==0)g+=nuc(180,1)+fuzz(180,1);
  else if(s==1)g+=nuc(180,Math.max(0,1-f*1.3))+fuzz(180,Math.max(0,1-f*3))+H.map((h,i)=>cross(h[0],h[1],C[i],h[2],Math.min(1,f*3))).join('');
  else{const sp=s==2?Math.min(1,f*2):s==3?1:s==4?1-Math.min(1,f*3):0;if(sp)g+=`<g opacity="${sp*.7}" fill="none" stroke="#9aa0b8" stroke-width="2">${[0,1,2,3].map(i=>`<path d="M${88-14*lo} 115Q135 ${64+i*34} 180 ${64+i*34}T${272+14*lo} 115"/>`).join('')}</g>`;
   const q=Math.min(1,s==2?f*2:1);H.forEach((h,i)=>{const y=h[1]+(64+i*34-h[1])*q,x=h[0]+(180-h[0])*q;if(s==2)g+=cross(x,y,C[i],h[2]*(1-q));
    else{const e=s==3?f:1,k=s==3?0:Math.min(1,s==4?f*1.5:1),yy=(64+i*34)+(97+i*12-(64+i*34))*Math.max(e*.6,k),o=s<4?1:s==4?1-Math.max(0,f-.6)*2.5:0;if(o>0)g+=`<g opacity="${o}">${half(180-74*e,yy,1,C[i])}${half(180+74*e,yy,-1,C[i])}</g>`}});
   if(s>=4){const o=s==4?Math.min(1,f*1.4):1,z=s==4?Math.max(0,f-.6)*2.5:1;g=g.replace('Z" fill="#fdf0dc" stroke="#c98a55" stroke-width="4" stroke-linejoin="round"/>',m=>m+nuc(180-74-8*p,o*.95,32)+nuc(180+74+8*p,o*.95,32));if(z>0)g+=`<g transform="translate(-${(74+8*p).toFixed(1)} 0)"><g transform="translate(180 115) scale(.72) translate(-180 -115)">${fuzz(180,z)}</g></g><g transform="translate(${(74+8*p).toFixed(1)} 0)"><g transform="translate(180 115) scale(.72) translate(-180 -115)">${fuzz(180,z)}</g></g>`}}
  el.querySelector('.simv').innerHTML=g+`<g>${N.map((n,i)=>`<circle cx="${130+i*20}" cy="215" r="6" fill="${i==s?INK:'#d5d8e6'}"/>`).join('')}</g>`;
  seen[s]=1;el.querySelector('.sim-t').innerHTML=`<b>${N[s][0]}.</b> ${N[s][1]}`;if(Object.keys(seen).length==6)done()};r.oninput=go;go()},
 /* water in, stoma opens */
 sciStoma(el,done){el.innerHTML=V(360,240,'')+'<p class="sim-t"></p>'+slider('dry',0,100,12);two(el,'wet');const r=el.querySelector('input'),hit={};
 const go=()=>{const k=r.value/100,o=4+34*k,w=34+10*k,g=(s)=>{const X=x=>180+s*x;return `<path d="M${X(2)} 42C${X(o+6)} 70 ${X(o)} 150 ${X(2)} 186C${X(26)} 214 ${X(o+w+26)} 176 ${X(o+w+20)} 114C${X(o+w+26)} 52 ${X(26)} 14 ${X(2)} 42Z" fill="${mix('#c9d8a0','#8cc070',k)}" stroke="#4c7a3a" stroke-width="4" stroke-linejoin="round"/>${[[.35,74],[.75,100],[.7,134],[.35,158]].map(([a,y])=>`<ellipse cx="${X(o*.8+10+w*a)}" cy="${y}" rx="7" ry="5" fill="#3f7a35"/>`).join('')}`};
  const op=Math.max(0,(k-.25)/.75);el.querySelector('.simv').innerHTML=`<path d="M180 46C${180-o} 74 ${180-o} 152 180 182C${180+o} 152 ${180+o} 74 180 46Z" fill="#3b4a35"/>${g(-1)}${g(1)}<g opacity="${op.toFixed(2)}">${ray([60,40],[166,104],GN,'',5)}${ray([194,124],[300,190],BL,'',5)}${T(58,28,'CO₂ in','fill="#2f7a4a"')}${T(284,222,'O₂ + water out','fill="#33689f"')}</g>`;
  if(k>.85)hit.w=1;if(k<.1)hit.d=1;el.querySelector('.sim-t').innerHTML=k>.6?'<b>Open.</b> Full guard cells bend apart. CO₂ gets in for photosynthesis, but water gets out.':k<.25?'<b>Shut.</b> Soft guard cells close the hole. The plant saves water, but no CO₂ gets in.':'half open';if(hit.w&&hit.d)done()};r.oninput=go;go()}});
const A={no:1,
lessons:{
A1:{t:'Cell cycle + mitosis',sum:['Interphase: grow and copy the DNA','The order is IPMATC','1 cell makes 2 cells with the same DNA'],steps:[
 {t:'mc',g:1,q:'Guess: what does a cell do for most of its life?',a:'it grows and does its job',w:['it splits','it does nothing']},
 {t:'see',h:'Why cells split',b:'Your body makes new cells to <b>grow</b>, to <b>heal</b> and to <b>replace</b> old ones. Skin cells last only a few weeks.'},
 {t:'see',h:'Why cells stay small',b:'Food gets in and waste gets out by <b>diffusion</b>: things spread from a lot (high <b>concentration</b>) to a little. That is only fast over tiny distances.'},
 {t:'mc',q:'A cell gets too big. What goes wrong?',a:'food and waste move too slowly',w:['its DNA gets longer','it gets too warm'],y:'The outside of the cell cannot keep up with all the stuff inside.'},
 {t:'see',h:'Interphase comes first',b:'The cell grows, does its job and <b>copies its DNA</b>. This is the longest part of the cell cycle.',p:'mitosis-stages',hi:['Interphase']},
 {t:'sim',s:'sciMitosis',h:'Drag through the stages',b:'Go slowly. Watch what the chromosomes do.'},
 {t:'see',h:'4 stages of mitosis',b:'<b>P</b>rophase: chromosomes show up, the nucleus breaks down.<br><b>M</b>etaphase: they line up in the middle.<br><b>A</b>naphase: the copies are pulled apart.<br><b>T</b>elophase: 2 new nuclei form.',p:'mitosis-stages',hi:['Prophase','Metaphase','Anaphase','Telophase']},
 {t:'tap',q:'Tap the stage where the chromosomes are lined up in the middle',p:'mitosis-stages',a:'Metaphase',y:'M for metaphase, M for middle.'},
 {t:'order',q:'Put the whole cell cycle in order',o:['interphase','prophase','metaphase','anaphase','telophase','cytokinesis'],y:'IPMATC.'},
 {t:'match',q:'What happens in each stage of the cell cycle?',m:[['Interphase','DNA is copied'],['Prophase','chromosomes show up'],['Anaphase','copies are pulled apart'],['Telophase','2 new nuclei form'],['Cytokinesis','the rest of the cell splits']],y:'Copy, show up, pull apart, 2 nuclei, split.'},
 {t:'sort',q:'How do animal and plant cells finish splitting?',b:['animal cell','plant cell'],m:[['pinches in the middle',0],['builds a cell plate',1],['the membrane is pulled in',0],['grows a new cell wall',1]],y:'A stiff cell wall cannot pinch in. So a plant cell builds a new wall between the 2 halves.'},
 {t:'mc',q:'A skin cell has 46 chromosomes. How many are in each daughter cell?',a:'46',w:['23','92'],y:'The DNA is copied first, then shared out. Both new cells get a full set.'},
 {t:'see',h:'How long does a stage take?',b:'Look at many cells and count. More cells in a stage = a longer stage.',wk:['80 of 100 cells are in interphase. The cycle is 20 h','80 ÷ 100 = 0.80','0.80 × 20 h = <b>16 h</b>']},
 {t:'num',q:'10 of 100 cells are in mitosis. The full cycle takes 20 h. How many hours does mitosis take?',a:2,y:'10 ÷ 100 × 20 h = 2 h.',hint:'Cells in mitosis ÷ all cells × cycle time.',ok:['2','2 h','2.0','2 hours'],no:['10','200','0.1','18']}]},
A2:{t:'Cancer',sum:['A change in the DNA breaks the stop signal','Benign stays. Malignant spreads','Found early = easier to treat'],steps:[
 {t:'mc',g:1,q:'Guess: what is wrong with a cancer cell?',a:'it does not stop dividing',w:['it has no nucleus','it is full of germs']},
 {t:'see',h:'Cells follow signals',b:'A healthy cell divides only when it is told to. It stops when it bumps into its neighbours.<br>A <b>mutation</b> is a change in the DNA. Some mutations break the stop signal.',svg:PRO.fig(360,232,'<text x="86" y="26" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="20" fill="#2b2f55" >healthy</text><text x="270" y="26" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="20" fill="#2b2f55" >cancer</text><path d="M12 190H162M190 190H350" stroke="#a98f6d" stroke-width="8" stroke-linecap="round"/><g transform="translate(30 166) rotate(0)"><rect x="-17" y="-20" width="34" height="40" rx="9" fill="#d5ead2" stroke="#4c8a4a" stroke-width="3"/><circle r="7" fill="#4c8a4a"/></g><g transform="translate(67 166) rotate(0)"><rect x="-17" y="-20" width="34" height="40" rx="9" fill="#d5ead2" stroke="#4c8a4a" stroke-width="3"/><circle r="7" fill="#4c8a4a"/></g><g transform="translate(104 166) rotate(0)"><rect x="-17" y="-20" width="34" height="40" rx="9" fill="#d5ead2" stroke="#4c8a4a" stroke-width="3"/><circle r="7" fill="#4c8a4a"/></g><g transform="translate(141 166) rotate(0)"><rect x="-17" y="-20" width="34" height="40" rx="9" fill="#d5ead2" stroke="#4c8a4a" stroke-width="3"/><circle r="7" fill="#4c8a4a"/></g><g transform="translate(208 166) rotate(0)"><rect x="-17" y="-20" width="34" height="40" rx="9" fill="#d5ead2" stroke="#4c8a4a" stroke-width="3"/><circle r="7" fill="#4c8a4a"/></g><g transform="translate(336 166) rotate(0)"><rect x="-15" y="-20" width="30" height="40" rx="9" fill="#d5ead2" stroke="#4c8a4a" stroke-width="3"/><circle r="7" fill="#4c8a4a"/></g><g transform="translate(241 168) rotate(8)"><rect x="-17" y="-17" width="34" height="34" rx="15" fill="#f6c9c4" stroke="#c2503f" stroke-width="3"/><circle r="9" fill="#c2503f"/></g><g transform="translate(273 166) rotate(-10)"><rect x="-18" y="-19" width="36" height="38" rx="16" fill="#f6c9c4" stroke="#c2503f" stroke-width="3"/><circle r="9" fill="#c2503f"/></g><g transform="translate(306 168) rotate(12)"><rect x="-16" y="-17" width="32" height="34" rx="15" fill="#f6c9c4" stroke="#c2503f" stroke-width="3"/><circle r="9" fill="#c2503f"/></g><g transform="translate(226 136) rotate(-16)"><rect x="-17" y="-16" width="34" height="32" rx="15" fill="#f6c9c4" stroke="#c2503f" stroke-width="3"/><circle r="9" fill="#c2503f"/></g><g transform="translate(257 134) rotate(14)"><rect x="-17" y="-17" width="34" height="34" rx="16" fill="#f6c9c4" stroke="#c2503f" stroke-width="3"/><circle r="9" fill="#c2503f"/></g><g transform="translate(289 132) rotate(-8)"><rect x="-18" y="-17" width="36" height="34" rx="16" fill="#f6c9c4" stroke="#c2503f" stroke-width="3"/><circle r="9" fill="#c2503f"/></g><g transform="translate(318 138) rotate(20)"><rect x="-15" y="-16" width="30" height="32" rx="14" fill="#f6c9c4" stroke="#c2503f" stroke-width="3"/><circle r="9" fill="#c2503f"/></g><g transform="translate(243 103) rotate(10)"><rect x="-17" y="-17" width="34" height="34" rx="16" fill="#f6c9c4" stroke="#c2503f" stroke-width="3"/><circle r="9" fill="#c2503f"/></g><g transform="translate(274 99) rotate(-14)"><rect x="-18" y="-17" width="36" height="34" rx="16" fill="#f6c9c4" stroke="#c2503f" stroke-width="3"/><circle r="9" fill="#c2503f"/></g><g transform="translate(304 105) rotate(16)"><rect x="-16" y="-16" width="32" height="32" rx="15" fill="#f6c9c4" stroke="#c2503f" stroke-width="3"/><circle r="9" fill="#c2503f"/></g><g transform="translate(262 68) rotate(-8)"><rect x="-16" y="-16" width="32" height="32" rx="15" fill="#f6c9c4" stroke="#c2503f" stroke-width="3"/><circle r="9" fill="#c2503f"/></g><g transform="translate(291 70) rotate(12)"><rect x="-16" y="-16" width="32" height="32" rx="15" fill="#f6c9c4" stroke="#c2503f" stroke-width="3"/><circle r="9" fill="#c2503f"/></g><text x="86" y="220" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="20" fill="#2b2f55" >1 neat layer</text><text x="270" y="220" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="20" fill="#2b2f55" >they pile up</text>','Healthy cells stop in one neat layer. Cancer cells keep dividing and pile up')},
 {t:'order',q:'How does cancer start?',o:['the DNA gets damaged','the damage is not fixed','the cell divides again and again','a lump grows'],y:'The lump is called a tumour.'},
 {t:'see',h:'2 kinds of tumour',b:'<b>Benign</b>: stays in one place. It is not cancer.<br><b>Malignant</b>: grows into the tissue around it. This is cancer.<br><b>Metastasis</b>: cancer cells break off, travel in the blood and start growing somewhere new.'},
 {t:'sort',q:'Is the tumour benign or malignant?',b:['benign','malignant'],m:[['stays in one place',0],['grows into the tissue around it',1],['can spread to the lungs',1],['is not cancer',0]],y:'A malignant tumour grows into other tissue and can spread. That is cancer.'},
 {t:'type',q:'Cancer cells travel from the skin to the liver. What is this called?',a:'metastasis|metastas*|metastatic',y:'The cancer moved to a new place.',ok:['metastasis','metastisis','it metastasized','a metastasis'],no:['mitosis','malignant','mutation','benign']},
 {t:'see',h:'What raises the risk',b:'A <b>carcinogen</b> is anything that can cause cancer: tobacco smoke, UV light, some chemicals, and some viruses like HPV.<br>Some people are also born with DNA that raises their risk.'},
 {t:'sort',q:'Does it raise or lower the risk of cancer?',b:['raises it','lowers it'],m:[['smoking',0],['sunscreen',1],['tanning beds',0],['HPV vaccine',1]],y:'Smoke and UV light damage DNA. Sunscreen and the vaccine protect you.'},
 {t:'match',q:'Which check finds which cancer?',m:[['HPV test','cervix'],['Mammogram','breast'],['Looking at moles','skin']],y:'This is called screening. It looks for cancer before you feel sick. In Ontario the HPV test took the place of the Pap test.'},
 {t:'mc',q:'Which slide looks like cancer?',a:'many cells dividing, with odd shapes and big nuclei',w:['neat cells that all look the same','only a few cells dividing'],y:'Healthy tissue looks tidy. Only a few cells divide at a time.'},
 {t:'see',h:'3 ways to treat it',b:'<b>Surgery</b>: cut the tumour out.<br><b>Radiation</b>: kill the cells in one spot with energy.<br><b>Chemotherapy</b>: medicine in the blood that kills cells that divide fast.'},
 {t:'mc',q:'The cancer is now in 5 places. Which treatment can reach all of them?',a:'chemotherapy',w:['surgery','a mammogram'],y:'The medicine goes everywhere the blood goes.'},
 {t:'mc',q:'Why can hair fall out during chemotherapy?',a:'hair cells divide fast too',w:['the cancer is in the hair','the medicine is very hot'],y:'Chemo hits every cell that divides fast, healthy or not.'}]},
A3:{t:'Stem cells + special cells',sum:['Shape fits the job','A stem cell can turn into other cells','Plants keep their stem cells in meristems'],steps:[
 {t:'mc',g:1,q:'Guess: your nerve cells and your skin cells have...',a:'the same DNA',w:['different DNA','no DNA at all'],y:'Each kind of cell just uses different parts of it.'},
 {t:'see',h:'What is inside',b:'Both cells have a <b>nucleus</b> (holds the DNA), a <b>cell membrane</b> (lets things in and out) and <b>mitochondria</b> (get energy out of sugar).<br>Only plant cells have a <b>cell wall</b>, <b>chloroplasts</b> and a <b>large vacuole</b>.',p:'plant-animal-cell',hi:['Cell wall','Chloroplast','Large vacuole']},
 {t:'tap',q:'Tap the part that uses sunlight to make sugar',p:'plant-animal-cell',a:'Chloroplast',y:'It is green because of chlorophyll.'},
 {t:'see',h:'One start, many cells',b:'A <b>stem cell</b> has no special job yet. When it gets a signal, it changes into one kind of cell. This change is called <b>differentiation</b>.',p:'stem-to-special',hi:['Stem cell','Meristem cell']},
 {t:'match',q:'How does the shape of each cell help it?',m:[['Red blood cell','flat, with room for oxygen'],['Nerve cell','long, sends signals far'],['Muscle cell','can get shorter'],['Root hair cell','long bump that takes in water'],['Guard cells','open and close a tiny hole']],y:'Shape fits the job.'},
 {t:'mc',q:'A muscle cell needs lots of energy. What is it packed with?',a:'mitochondria',w:['chloroplasts','cell walls'],y:'Mitochondria get energy out of sugar.'},
 {t:'mc',q:'Why does a root hair cell have no chloroplasts?',a:'there is no light under the ground',w:['it is an animal cell','it would be too heavy'],y:'No light, no photosynthesis. The parts fit the job too.'},
 {t:'see',h:'2 kinds of stem cell in people',b:'<b>Embryonic</b>: from a very young embryo. It can become almost any cell.<br><b>Adult</b>: found in places like bone marrow. It can become only a few kinds.'},
 {t:'sort',q:'Is it an embryonic or an adult stem cell?',b:['embryonic','adult'],m:[['can become almost any cell',0],['found in bone marrow',1],['makes new blood cells',1],['from a very young embryo',0]],y:'Embryonic: almost any cell. Adult: only a few kinds.'},
 {t:'see',h:'Plants never run out',b:'Plants keep stem cells in <b>meristems</b> (meristematic tissue): root tips, shoot tips and buds.<br>So a plant can grow its whole life, and a cut stem in water can grow new roots.'},
 {t:'type',q:'What is plant tissue made of stem cells called?',a:'meristem|meristem*',y:'It sits in root tips, shoot tips and buds.',ok:['meristem','meristems','meristematic tissue','maristem'],no:['mesophyll','xylem','epidermis','stem']},
 {t:'mc',q:'A salamander loses a leg and grows a new one. What is this called?',a:'regeneration',w:['metastasis','transpiration'],y:'Cells near the cut divide, then turn into skin, muscle and bone again.'}]},
A4:{t:'Tissues',sum:['A tissue = similar cells doing one job','Animals: epithelial, connective, muscle, nervous','Plants: epidermal, ground, vascular'],steps:[
 {t:'mc',g:1,q:'Guess: how many main kinds of tissue build your whole body?',a:'4',w:['40','400']},
 {t:'see',h:'4 animal tissues',b:'<b>Epithelial</b> covers and lines.<br><b>Connective</b> supports and joins.<br><b>Muscle</b> gets shorter to move things.<br><b>Nervous</b> sends signals.',p:'animal-tissues'},
 {t:'tap',q:'Tap the tissue that covers and lines',p:'animal-tissues',a:'Epithelial tissue',y:'Its cells sit close together, like tiles.'},
 {t:'match',q:'Match each body part to its main tissue',m:[['top layer of skin','epithelial'],['blood','connective'],['wall of the heart','muscle'],['brain','nervous']],y:'Blood is connective. It links every part of the body.'},
 {t:'see',h:'3 plant tissues',b:'<b>Epidermal</b>: the outer skin.<br><b>Ground</b>: the filling. It makes and stores food. In a leaf it is called <b>mesophyll</b>.<br><b>Vascular</b>: the tubes, xylem and phloem.',p:'leaf-cross-section',hi:['Upper epidermis','Palisade mesophyll','Spongy mesophyll','Xylem','Phloem']},
 {t:'tap',q:'Tap the layer that does most of the photosynthesis',p:'leaf-cross-section',a:'Palisade mesophyll',y:'It is near the top, where the light is, and packed with chloroplasts.'},
 {t:'sort',q:'Which tube does the job, xylem or phloem?',b:['xylem','phloem'],m:[['carries water up',0],['carries sugar',1],['carries minerals from the soil',0],['carries food from the leaves',1]],y:'Phloem sounds like food.'},
 {t:'see',h:'Tiny doors',b:'A <b>stoma</b> (or stomate) is a tiny hole in the leaf. 2 <b>guard cells</b> open and close it.<br>Carbon dioxide goes in. Oxygen and water vapour go out.',p:'leaf-cross-section',hi:['Guard cell','Stoma']},
 {t:'sim',s:'sciStoma',h:'Open and close the door',b:'Slide the water. Watch the guard cells.'},
 {t:'mc',q:'It is hot and dry. What do the guard cells do?',a:'close the stoma to save water',w:['open the stoma wide','make more chloroplasts'],y:'With little water they go soft, and the hole shuts.'},
 {t:'order',q:'Put the levels of the body in order, small to big',o:['cell','tissue','organ','organ system','organism'],y:'Cells build tissues. Tissues build organs. Organs build systems.'},
 {t:'type',q:'What do we call a group of similar cells that do the same job?',a:'tissue|tissues',y:'Many tissues together make an organ.',ok:['tissue','tissues','a tissue','tisue'],no:['organ','cell','organ system','organism']}]},
A5:{t:'Organs + systems',sum:['Thin walls + big surface = fast swaps','Right heart to the lungs, left heart to the body','Systems only work as a team'],steps:[
 {t:'mc',g:1,q:'Guess: how big are all the tiny air sacs in your lungs if you spread them flat?',a:'like the floor of a small apartment',w:['like a door','like a soccer field'],y:'About 70 square metres, folded into your chest.'},
 {t:'see',h:'Food in',b:'Your <b>digestive</b> system breaks food into tiny bits. In the <b>small intestine</b> they pass into the blood through little bumps called <b>villi</b>. This is <b>absorption</b>. The <b>large intestine</b> takes back water.',p:'digestive-system',hi:['Mouth','Stomach','Small intestine','Large intestine']},
 {t:'order',q:'Follow the food through your body',o:['mouth','esophagus','stomach','small intestine','large intestine','rectum'],y:'The small intestine takes in the food. The large one takes back water.'},
 {t:'tap',q:'Tap where most nutrients pass into the blood',p:'digestive-system',a:'Small intestine',y:'Its villi give it a huge surface.'},
 {t:'see',h:'Air in',b:'Air goes down the <b>trachea</b>, into a <b>bronchus</b>, then into tiny sacs called <b>alveoli</b>.<br>When the <b>diaphragm</b> pulls down, your lungs fill up.',p:'respiratory-system',hi:['Trachea','Bronchus','Alveoli','Diaphragm']},
 {t:'see',h:'The swap',b:'An alveolus and a <b>capillary</b> touch. Both walls are super thin.<br>By <b>diffusion</b>, oxygen goes into the blood and carbon dioxide goes out. Each one moves from a high concentration to a low one.',p:'gas-exchange',hi:['Oxygen','Carbon dioxide','Capillary']},
 {t:'mc',q:'What do alveoli and villi have in common?',a:'thin walls and a huge surface',w:['thick walls and strong muscles','they both make oxygen'],y:'That is how a lot can pass through fast.'},
 {t:'see',h:'The pump',b:'The <b>right</b> side of the heart sends blood to the lungs. The <b>left</b> side sends it to the body.<br><b>Arteries</b> carry blood away from the heart. <b>Veins</b> bring it back.',p:'blood-loop',hi:['Right ventricle','Left ventricle','Lungs','Body cells']},
 {t:'order',q:'Follow the blood from the lungs',o:['lungs','left side of the heart','artery to the body','body cells','vein to the heart','right side of the heart'],y:'The left side pumps to the body. The right side pumps to the lungs.'},
 {t:'sort',q:'Which body system is each part in?',b:['digestive','respiratory','circulatory'],m:[['stomach',0],['trachea',1],['heart',2],['capillary',2],['diaphragm',1],['small intestine',0]],y:'The diaphragm is a muscle, but it helps you breathe.'},
 {t:'see',h:'Plants have 2 systems',b:'The <b>root system</b> takes in water and holds the plant. The <b>shoot system</b> (stem, leaves, flowers) makes food.<br>Water leaves through the stomata. That pulls more water up the xylem.',p:'plant-systems',hi:['Shoot system','Root system']},
 {t:'mc',q:'You start to run. What happens?',a:'your breathing and heart speed up',w:['your stomach works harder','your heart slows down'],y:'Muscles need more oxygen and make more carbon dioxide. 4 systems work together.'},
 {t:'type',q:'What are the tiny air sacs in the lungs called?',a:'alveoli|alveolus',y:'1 alveolus, many alveoli. Oxygen goes into the blood there.',ok:['alveoli','alveolus','the alveoli','aveoli'],no:['bronchi','villi','trachea','capillaries']}]},
A6:{t:'Medicine + society',sum:['X-ray: bone. MRI: soft tissue. Ultrasound: babies','A transplant can be rejected','Good answers show both sides'],steps:[
 {t:'mc',g:1,q:'Guess: which one uses sound to see inside you?',a:'ultrasound',w:['MRI','X-ray']},
 {t:'see',h:'See inside without cutting',b:'X-ray: a quick picture of <b>bone</b>.<br>CT scan: many X-rays make a <b>3D</b> picture.<br>Ultrasound: <b>sound</b> waves bounce back.<br>MRI: a strong <b>magnet</b> shows soft tissue.<br>Endoscope: a tiny <b>camera</b> on a tube.'},
 {t:'match',q:'Which tool would a doctor pick for each patient?',m:[['Broken arm','X-ray'],['Baby before it is born','ultrasound'],['Torn tissue in the knee','MRI'],['Bleeding after a crash','CT scan'],['Sore inside the stomach','endoscope']],y:'Bone: X-ray. Baby: sound. Soft tissue: magnet. Fast 3D: CT.'},
 {t:'sort',q:'Does it use radiation that can harm DNA?',b:['yes','no'],m:[['X-ray',0],['CT scan',0],['MRI',1],['ultrasound',1]],y:'One X-ray is a tiny risk. Doctors still take as few as they can.'},
 {t:'mc',q:'Someone has metal in their body. Which scan could be dangerous?',a:'MRI',w:['ultrasound','X-ray'],y:'The magnet is strong enough to pull on some metals.'},
 {t:'see',h:'A new organ',b:'A <b>transplant</b> swaps a broken organ for a healthy one.<br>The immune system may attack it like a germ. This is <b>rejection</b>. So the person takes drugs that calm the immune system.'},
 {t:'mc',q:'What is the downside of drugs that stop organ rejection?',a:'it is harder to fight off germs',w:['the new organ grows too big','the blood turns thick'],y:'They calm the whole immune system, not just the part that attacks the organ.'},
 {t:'see',h:'Healthy crowds',b:'<b>Public health</b> stops sickness before it starts: vaccines, clean water, no-smoking laws and cancer screening.'},
 {t:'sort',q:'Is it public health or care for one person?',b:['public health','one person'],m:[['testing the city water',0],['setting a broken leg',1],['a flu shot clinic',0],['heart surgery',1]],y:'Public health keeps a whole crowd well.'},
 {t:'see',h:'Questions with 2 sides',b:'Embryonic stem cells could treat many diseases. But an embryo is destroyed to get them.<br>To answer a question like this: <b>say your side, give 2 reasons, then give one point from the other side</b>.'},
 {t:'sort',q:'Is it a point for or against embryonic stem cells?',b:['for','against'],m:[['they can become almost any cell',0],['an embryo is destroyed',1],['they could treat many diseases',0],['adult stem cells can do part of the job',1]],y:'A fair answer gives both sides.'},
 {t:'type',q:'The body attacks a new organ. What is this called?',a:'rejection|reject*|organ rejection',y:'The immune system thinks the new organ is a stranger.',ok:['rejection','organ rejection','rejected','a rejection'],no:['infection','immunity','transplant','allergy']}]}},
decks:[
{id:'A1',name:'Cell cycle + mitosis',trick:'IPMATC: Interphase, Prophase, Metaphase, Anaphase, Telophase, Cytokinesis',keys:['DNA is copied in <b>interphase</b>, before mitosis','Mitosis splits the nucleus. Cytokinesis splits the rest','Time in a stage = cells in that stage ÷ all cells × cycle time'],qs:[
 ['Order','Name the 6 stages of the cell cycle in order.','Interphase, prophase, metaphase, anaphase, telophase, cytokinesis',['IPMATC'],'I Pet My Animal Then Cuddle'],
 ['Stages','In which stage are the chromosomes lined up in the middle?','metaphase',[],'M for metaphase, M for middle',['prophase','anaphase','telophase']],
 ['Interphase','What 3 things does a cell do in interphase?','It grows, does its job and copies its DNA',['Interphase is the longest part of the cycle'],'DNA is copied here, not in mitosis'],
 ['Splitting','What does mitosis split, and what does cytokinesis split?','Mitosis splits the nucleus. Cytokinesis splits the rest of the cell (the cytoplasm)',[],'cyto = cell'],
 ['Plants','How does a plant cell finish splitting?','it builds a cell plate that becomes a new wall',['An animal cell pinches in'],'A stiff wall cannot pinch',['it pinches in the middle','it bursts open','it grows a second nucleus only']],
 ['Why','Give 3 reasons your body makes new cells.','To grow, to heal and to replace old cells',[],'grow, heal, replace'],
 ['Size','Why do cells stay small instead of growing huge?','Food and waste move by diffusion. In a big cell that is too slow because there is not enough surface',[],'Small cell = lots of surface for its size'],
 ['Math','60 of 80 cells are in interphase. The cycle takes 24 h. How many hours is interphase?','18 h',['60 ÷ 80 = 0.75','0.75 × 24 h = 18 h'],'part ÷ whole × total time']]},
{id:'A2',name:'Cancer',trick:'Benign stays. Malignant moves in. Metastasis travels',keys:['Mutation = a change in the DNA','Carcinogens: tobacco smoke, UV, some chemicals, HPV','Treat: surgery, radiation, chemotherapy'],qs:[
 ['What it is','What is cancer?','Cells that divide out of control because a mutation broke the signals that tell them to stop',[],'Too much mitosis, no brakes'],
 ['Tumours','What is the difference between a benign and a malignant tumour?','Benign stays in one place and is not cancer. Malignant grows into the tissue around it and can spread',[],'M for malignant, M for moves'],
 ['Spread','What is it called when cancer cells break off and grow in a new place?','metastasis',[],'meta = change, stasis = place',['mitosis','mutation','differentiation']],
 ['Risk','Name 3 things that raise the risk of cancer.','Tobacco smoke, UV light and some viruses like HPV',['Some chemicals and some genes too'],'They all can damage DNA'],
 ['Screening','What does a mammogram check for?','breast cancer',['HPV test: cervix (it took the place of the Pap test)','Checking moles: skin'],'Screening finds cancer before you feel sick',['lung cancer','skin cancer','a broken bone']],
 ['Treatment','Name the 3 main ways to treat cancer and say how each one works.','Surgery cuts the tumour out. Radiation kills the cells with energy. Chemotherapy uses drugs that kill cells that divide fast',[],'Cut it, zap it, drug it'],
 ['Chemo','Why does chemotherapy make hair fall out?','Hair cells divide fast too, and chemo kills all cells that divide fast',[],'Chemo cannot tell healthy from cancer']]},
{id:'A3',name:'Stem cells + special cells',trick:'Shape fits the job. Stem cells have no job yet',keys:['Differentiation = turning into a special cell','Embryonic: almost any cell. Adult: a few kinds','Plant stem cells live in meristems: root tips, shoot tips, buds'],qs:[
 ['Stem cells','What is a stem cell?','A cell with no special job yet. It can turn into other kinds of cells',[],'A blank cell'],
 ['Change','What is it called when a stem cell turns into a special cell?','differentiation',[],'It becomes different',['regeneration','metastasis','diffusion']],
 ['2 kinds','How are embryonic and adult stem cells different?','Embryonic stem cells can become almost any cell. Adult stem cells can become only a few kinds',['Adult ones are in bone marrow, for example'],'Younger cell = more choices'],
 ['Red blood cell','How does the shape of a red blood cell help it do its job?','It is small and flat with no nucleus, so there is more room for oxygen and it fits in tiny vessels',[],'Room + easy to squeeze'],
 ['Root hair','How does the shape of a root hair cell help?','It is long and thin, so it has more surface to take in water',[],'More surface = more water in'],
 ['DNA','Your skin cells and nerve cells have the same DNA. Why are they so different?','Each kind of cell uses different parts of the DNA',[],'Same book, different pages',['Each kind of cell has its own DNA','Nerve cells lose half of their DNA','Skin cells have no nucleus']],
 ['Plants','Name 2 places in a plant where you find meristem.','Root tips and shoot tips (and buds)',[],'Where a plant grows longer'],
 ['Parts','Which 3 parts does a plant cell have that an animal cell does not?','Cell wall, chloroplasts and a large vacuole',[],'Wall, green, big water bag']]},
{id:'A4',name:'Tissues',trick:'Animals: epithelial, connective, muscle, nervous. Plants: epidermal, ground, vascular',keys:['Epithelial covers, connective joins, muscle moves, nervous signals','Xylem: water up. Phloem: food (sugar) everywhere','Guard cells open and close a stoma'],qs:[
 ['Animal','Name the 4 kinds of animal tissue and the job of each one.','Epithelial covers and lines. Connective supports and joins. Muscle makes movement. Nervous sends signals',[],'Cover, connect, move, message'],
 ['Blood','Which kind of tissue is blood?','connective',['It links every part of the body'],'Blood connects everything',['epithelial','muscle','nervous']],
 ['Plant','Name the 3 kinds of plant tissue.','Epidermal, ground and vascular',[],'Skin, filling, tubes'],
 ['Tubes','What do xylem and phloem carry?','Xylem carries water and minerals up from the roots. Phloem carries sugar from the leaves to every part',[],'Phloem sounds like food'],
 ['Leaf','Which layer of a leaf does most of the photosynthesis?','palisade mesophyll',[],'Near the top, full of chloroplasts',['upper epidermis','spongy mesophyll','phloem']],
 ['Stoma','What goes in and out through a stoma?','Carbon dioxide goes in. Oxygen and water vapour go out',[],'In for photosynthesis, out with the rest'],
 ['Guard cells','It is a very dry day. What do guard cells do, and why?','They close the stoma so the plant does not lose too much water',[],'Dry = doors shut']]},
{id:'A5',name:'Organs + systems',trick:'cell → tissue → organ → system → organism',keys:['Alveoli: oxygen into blood. Villi: food into blood','Arteries go away from the heart, veins go back','Diffusion goes from high concentration to low'],qs:[
 ['Levels','Put the 5 levels of the body in order, from small to big.','Cell, tissue, organ, organ system, organism',[],'Each one is built from the one before'],
 ['Swap','Why are alveoli so good at letting oxygen into the blood?','They have thin walls and a huge surface, right beside tiny blood vessels',['Villi work the same way for food'],'Thin + huge = fast'],
 ['Digestion','Where do most nutrients pass into the blood?','small intestine',['Through the villi. This is called absorption'],'Small in width, but about 6 m long',['stomach','large intestine','esophagus']],
 ['Diffusion','Why does oxygen move from the alveoli into the blood?','There is more oxygen in the air sac than in the blood. By diffusion it moves from high concentration to low',[],'From a lot to a little'],
 ['Heart','Where does the right side of the heart send blood, and where does the left side send it?','Right side: to the lungs. Left side: to the body',[],'Left has the thicker wall: it pushes farther'],
 ['Running','You start to run. How do 3 systems work together?','The nervous system tells the others to speed up. The respiratory system breathes faster for more oxygen. The circulatory system pumps faster to carry it to the muscles',[],'Tell, breathe, pump'],
 ['Vessels','Which blood vessels carry blood away from the heart?','arteries',['Veins bring it back. Capillaries are the tiny ones between'],'A for artery, A for away',['veins','capillaries','villi']],
 ['Plant','What are the 2 systems of a plant, and what does each one do?','The root system takes in water and holds the plant. The shoot system makes food',[],'Roots drink, shoots cook']]},
{id:'A6',name:'Medicine + society',trick:'X-ray: bone. CT: 3D. Ultrasound: sound. MRI: magnet. Endoscope: camera',keys:['X-ray and CT use radiation that can harm DNA','Rejection = the immune system attacks the new organ','Two-sided question: your side, 2 reasons, 1 point from the other side'],qs:[
 ['Scans','Which picture tool is best for a baby before it is born?','ultrasound',['It uses sound, not radiation'],'Sound is safe',['X-ray','CT scan','endoscope']],
 ['MRI','How does an MRI make a picture, and what is it best for?','It uses a strong magnet and radio waves. It is best for the brain and soft tissue',[],'M for magnet'],
 ['Risk','Why do doctors try not to take too many X-rays and CT scans?','They use radiation that can damage DNA and raise the risk of cancer',[],'Radiation → DNA damage'],
 ['Transplant','What is organ rejection, and how do doctors stop it?','The immune system attacks the new organ. The person takes drugs that calm the immune system',[],'The body sees a stranger'],
 ['Public health','Give 3 examples of public health.','Vaccines, clean water and no-smoking laws',['Cancer screening counts too'],'It helps everyone at once'],
 ['2 sides','Give one point for and one point against using embryonic stem cells.','For: they can become almost any cell and could treat many diseases. Against: an embryo is destroyed',[],'Always show both sides'],
 ['CT','What is a CT scan?','many X-rays put together into a 3D picture',[],'C for computer',['one flat picture of bone','sound waves that bounce back','a tiny camera on a tube']]]}],
dr:{
'Name the 6 stages of the cell cycle in order.':'in order; interphase=interphase; prophase=prophase; metaphase=metaphase; anaphase=anaphase; telophase=telophase; cytokinesis=cytokinesis',
'What 3 things does a cell do in interphase?':'grows=grow*|get bigger|gets bigger; does its job=job*|normal work|works|function*; copies its DNA=copy dna|copies dna|copying dna|copied dna|replicat* dna|dna replicat*|duplicat* dna|double* dna|makes dna',
'What does mitosis split, and what does cytokinesis split?':'@mitosis,cytokinesis; mitosis>the nucleus=nucleus|nuclei|nuclear|chromosomes; cytokinesis>the rest of the cell=cytoplasm|rest|whole cell|cell itself|cell body|cell in two|cell in 2',
'Give 3 reasons your body makes new cells.':'to grow=grow*|get bigger|development; to heal=heal*|repair*|fix*|cuts|wound*; to replace old cells=replac*|old cells|dead cells|worn out|dying cells',
'Why do cells stay small instead of growing huge?':'things move by diffusion=diffus*|food in|nutrients in|waste out|get in and out|move in and out; too slow in a big cell=surface|not enough surface|~less surface|~slow|not fast enough|cannot keep up|take too long|too far|longer distance',
'60 of 80 cells are in interphase. The cycle takes 24 h. How many hours is interphase?':'18 h=#18',
'What is cancer?':'cells divide out of control=out of control|uncontrol*|too fast|non stop|nonstop|keep dividing|do not stop|without stopping|again and again|too much; from a change in the DNA=mutation*|mutat*|dna change*|change dna|changes dna|damaged dna|dna damage*|broken signal*|broke signal*|stop signal*|signals',
'What is the difference between a benign and a malignant tumour?':'@benign,malignant:malignant|cancerous; benign>stays in one place=stay*|one place|not spread*|never spread*|no spread*|not cancer*|harmless|does not grow into|same place|~stay; malignant>spreads=spread*|grows into|around it|invade*|travel*|moves|other parts|is cancer',
'Name 3 things that raise the risk of cancer.':'any 3; smoking=smok*|tobacco|cigarette*|vap*; UV light=uv|sun|sunlight|tanning|ultraviolet; viruses=virus*|hpv; chemicals=chemical*|asbestos|alcohol|drinking|pollution; genes=gene*|inherit*|family|dna from; radiation=radiation|x-ray*|xray*|radon',
'Name the 3 main ways to treat cancer and say how each one works.':'@surgery:surgery|surgeries|operation,radiation:radiation|radiotherapy,chemo:chemo|chemotherapy; surgery>cuts it out=cut*|remov*|take* out; radiation>kills it with energy=energy|beam*|ray*|x-ray*|zap*|burn*|kill*; chemo>drugs that kill fast cells=drug*|medicine*|chemical*|fast|quick*',
'Why does chemotherapy make hair fall out?':'hair cells divide fast=~fast|divid*|fast growing|rapid*|quick*; chemo kills all fast cells=kill*|attack*|hit*|target*|destroy*|harm*|damage*',
'What is a stem cell?':'no special job yet=no job|no special*|not special*|unspecial*|blank|undifferentiat*|no specific|does not have a job|no role|basic; can turn into other cells=turn into|become|differentiat*|change into|can be any|develop into|make other|any cell|any kind',
'How are embryonic and adult stem cells different?':'@embryonic:embryo*,adult:adult|bone marrow|tissue; embryonic>almost any cell=any|all kinds|all types|every|anything|everything|most; adult>only a few kinds=few|limited|some|only certain|less|fewer|not many|blood cells|specific',
'How does the shape of a red blood cell help it do its job?':'any 2; more room for oxygen=oxygen|room|space|o2; fits in tiny vessels=fit*|squeez*|vessel*|capillar*|narrow|tiny|bend*|flexib*; no nucleus=no nucleus|without nucleus|lacks nucleus; more surface=surface',
'How does the shape of a root hair cell help?':'long and thin=long|thin|bump|hair like|sticks out|extend*|extension|narrow|finger; more surface for water=surface|more water|absorb*|take in|takes in|soak*|touch* more',
'Name 2 places in a plant where you find meristem.':'any 2; root tips=root*; shoot tips=shoot*|stem tip*|top; buds=bud*',
'Which 3 parts does a plant cell have that an animal cell does not?':'cell wall=wall*; chloroplasts=chloroplast*; large vacuole=vacuole*',
'Name the 4 kinds of animal tissue and the job of each one.':'@epithelial:epitheli*,connective:connective,muscle:muscle*|muscular,nervous:nervous|nerve*; epithelial>covers and lines=cover*|lin*|protect*|skin|outside|surface; connective>supports and joins=support*|join*|connect* things|hold*|carr*|together|attach*|bind*; muscle>movement=mov*|contract*|shorten*; nervous>sends signals=signal*|message*|send*|communicat*|impulse*|information',
'Name the 3 kinds of plant tissue.':'epidermal=epiderm*|dermal; ground=ground; vascular=vascular|xylem|phloem',
'What do xylem and phloem carry?':'@xylem,phloem; xylem>water and minerals=water|mineral*; phloem>sugar=sugar*|food|glucose|sap|nutrients',
'What goes in and out through a stoma?':'carbon dioxide in=carbon dioxide|co2; oxygen out=oxygen|o2; water vapour out=water|vapour|vapor|moisture',
'It is a very dry day. What do guard cells do, and why?':'close the stoma=close*|shut*|closing|seal*; save water=water|moisture|transpir*|~less evaporat*',
'Put the 5 levels of the body in order, from small to big.':'in order; cell=cell*; tissue=tissue*; organ=organ|organs; organ system=system*; organism=organism*|whole body|living thing|person|human',
'Why are alveoli so good at letting oxygen into the blood?':'thin walls=thin|one cell thick|1 cell thick; big surface=surface|huge area|large area|big area|many of them|millions|so many; beside blood vessels=capillar*|vessels|close to blood|touch*|next to blood|beside blood|near blood',
'Why does oxygen move from the alveoli into the blood?':'more oxygen in the air sac=more oxygen|high* concentration|higher in|~more in alveol*|~less in blood|low* concentration|less oxygen; diffusion=diffus*|high to low|from high|spreads out|moves down',
'Where does the right side of the heart send blood, and where does the left side send it?':'@right,left; right>lungs=lung*|get oxygen|pick up oxygen; left>body=body|cells|organs|muscles|everywhere|aorta',
'You start to run. How do 3 systems work together?':'any 3; nervous: tells them to speed up=nervous|brain|nerve*; respiratory: breathe faster=respiratory|breath*|lungs|oxygen; circulatory: heart pumps faster=circulatory|heart|blood|pump*; muscles move the body=muscl*|musculoskeletal|bones',
'What are the 2 systems of a plant, and what does each one do?':'@root:root*,shoot:shoot*|leaves|stem; root>takes in water=water|absorb*|anchor*|hold*|mineral*|nutrient*|support*; shoot>makes food=food|photosynth*|sugar*|glucose|sunlight',
'How does an MRI make a picture, and what is it best for?':'a strong magnet=magnet*; radio waves=radio*; soft tissue=soft|brain|muscle*|ligament*|organ*|spine|nerve*',
'Why do doctors try not to take too many X-rays and CT scans?':'they use radiation=radiat*|ionizing|high energy; it can damage DNA=dna|cancer|mutat*|harm* cells|damage* cells|tumour*|tumor*',
'What is organ rejection, and how do doctors stop it?':'the immune system attacks it=attack*|immune fight*|fights|foreign|stranger|does not recognize|invader; drugs calm the immune system=drug*|medicine*|medication*|immunosuppress*|suppress*|calm*|weaken*|pills',
'Give 3 examples of public health.':'any 3; vaccines=vaccin*|shots|flu shot*|immuniz*; clean water=water; no-smoking laws=no smok*|anti smok*|smok* law*|smok* rule*|ban smok*|stop smok*|tobacco law*|vap*; cancer screening=screen*|mammogram*|pap|testing; washing hands=wash*|hygiene|sanit*|handwash*; safe food=food|inspect*; education=ads|teach*|educat*|campaign*; seat belts=seat*|helmet*|law*|masks|mask',
'Give one point for and one point against using embryonic stem cells.':'for: they can treat many diseases=treat*|cure*|heal*|disease*|any cell|any kind|save lives|replace damaged|research|help people|help sick; against: an embryo is destroyed=destroy*|kill*|ends life|a life|unethical|wrong|not right|dies|die|cannot agree|consent'
}};
const B={no:1,
form:{A1:[['time in a stage = (cells in the stage ÷ all cells) × cycle time','count the cells first']]},
ref:[
['Words that get mixed up',[
 '<b>Mitosis</b> splits the nucleus. <b>Cytokinesis</b> splits the rest of the cell',
 '<b>Mutation</b>: the DNA changes. <b>Differentiation</b>: a stem cell gets a job',
 '<b>Benign</b> stays in one place. <b>Malignant</b> is cancer. <b>Metastasis</b>: the cancer moves somewhere new',
 '<b>Xylem</b>: water up. <b>Phloem</b>: sugar to every part',
 '<b>Arteries</b>: away from the heart. <b>Veins</b>: back to the heart',
 '<b>Alveoli</b>: air swap in the lungs. <b>Villi</b>: food into the blood in the small intestine',
 '<b>Digestion</b>: food breaks into tiny bits. <b>Absorption</b>: the bits pass into the blood']],
['What each stage looks like',[
 '<b>Interphase</b>: a round nucleus. You cannot see single chromosomes',
 '<b>Prophase</b>: thick X shapes show up. The nucleus breaks down',
 '<b>Metaphase</b>: the X shapes sit in 1 line across the middle',
 '<b>Anaphase</b>: V shapes move to the 2 ends',
 '<b>Telophase</b>: 2 groups, and a new nucleus around each one',
 '<b>Cytokinesis</b>: an animal cell pinches in. A plant cell builds a cell plate']],
['Numbers to know',[
 'A human body cell has <b>46</b> chromosomes. After mitosis each new cell still has 46',
 '<b>4</b> animal tissues: epithelial, connective, muscle, nervous',
 '<b>3</b> plant tissues: epidermal, ground, vascular',
 '<b>5</b> levels: cell, tissue, organ, organ system, organism',
 'Time in a stage = cells in the stage ÷ all cells × cycle time']],
['1 organ, many tissues',[
 '<b>Heart</b>: muscle tissue pumps. Nervous tissue speeds it up or slows it down. Epithelial tissue lines the inside. Connective tissue holds it together',
 '<b>Stomach</b>: epithelial tissue makes acid and mucus. Muscle tissue mixes the food. Connective tissue carries blood to it. Nervous tissue tells you it is full',
 '<b>Leaf</b>: epidermal tissue covers it. Ground tissue (mesophyll) makes food. Vascular tissue brings water and takes sugar away']],
['Systems help each other',[
 'Lungs + blood: the lungs load oxygen, the blood carries it to every cell',
 'Gut + blood: the small intestine loads sugar, the blood carries it to every cell',
 'Nerves + muscles + bones: a nerve signals, a muscle pulls, a bone moves',
 'Roots + shoots: roots send up water, leaves send down sugar']],
['Picture tools',[
 'X-ray: bones and teeth, very fast',
 'CT scan: many X-rays make a 3D picture',
 'Ultrasound: sound waves, safe for a baby',
 'MRI: magnet and radio waves, best for soft tissue like the brain',
 'Endoscope: a tiny camera that goes inside',
 'X-ray and CT use radiation that can harm DNA. Ultrasound and MRI do not']],
['Plan a long answer',[
 '<b>Compare</b>: 1 thing that is the same, then 2 things that are different',
 '<b>Explain cancer</b>: the DNA changes → the cell ignores stop signals → a tumour grows → it can spread',
 '<b>Shape fits job</b>: name the shape, name the job, say how one helps the other',
 '<b>Two sides</b>: your side, 2 reasons, 1 point from the other side, 1 last line']],
['Easy marks people lose',[
 'DNA is copied in <b>interphase</b>, not in prophase',
 'Blood is a <b>connective</b> tissue',
 'Do not say oxygen goes in because the body needs it. Say it moves from a high concentration to a low one',
 'Plants use oxygen too, day and night. They make sugar only in light',
 'A red blood cell has no nucleus, so it cannot divide. New ones come from stem cells in bone marrow']]],
flow:[
['Cell cycle',['Interphase: grow, copy the DNA','Prophase','Metaphase','Anaphase','Telophase','Cytokinesis'],'1 cell makes 2 cells with the same DNA'],
['How cancer starts',['DNA is damaged','The stop signal breaks','The cell keeps dividing','A tumour grows','Cells break off and travel','A new tumour grows somewhere else'],'The last 2 steps are metastasis'],
['Stem cell to special cell',['Stem cell','It gets a signal','It uses only some of its DNA','Its shape changes','It does 1 job'],'This is differentiation'],
['Oxygen: from air to cell',['Nose or mouth','Trachea','Bronchus','Alveolus','Capillary in the lung','Left side of the heart','Artery','Body cell'],'Carbon dioxide goes the other way'],
['Food: from mouth to blood',['Mouth','Esophagus','Stomach','Small intestine','Villi','Blood'],'What is left goes to the large intestine. Water is taken back there'],
['Blood loop',['Right side of the heart','Lungs','Left side of the heart','Arteries','Body cells','Veins','Right side of the heart'],'Blood goes through the heart 2 times in each loop'],
['Water in a plant',['Soil','Root hair','Xylem in the root','Xylem in the stem','Leaf','Stoma','Air'],'Water leaving the leaf pulls more water up'],
['Hot, dry day',['The plant loses water','Guard cells go limp','The stoma closes','Less water gets out','Less CO₂ gets in','Photosynthesis slows down'],'It saves water, but it makes less food'],
['You start to run',['Muscles work harder','The brain sends signals','You breathe faster','The heart pumps faster','More oxygen and sugar reach the muscles','The muscles keep going'],'Nervous, respiratory, circulatory and muscle systems']],
paper:[
{t:'Count cells',q:'A student looks at 200 cells from an onion root tip. 164 are in interphase, 20 in prophase, 8 in metaphase, 2 in anaphase and 6 in telophase. The cell cycle takes 20 h.<br><b>a)</b> What percent of the cells are in mitosis?<br><b>b)</b> How many hours does mitosis take?<br><b>c)</b> Which stage of mitosis is the shortest? How do you know?',
 s:['Mitosis is prophase + metaphase + anaphase + telophase: 20 + 8 + 2 + 6 = 36 cells','36 ÷ 200 × 100% = 18%','18% of 20 h: 0.18 × 20 h = 3.6 h','The fewest cells are in anaphase, so cells spend the least time there'],
 a:'a) 18% &nbsp; b) 3.6 h &nbsp; c) anaphase, because only 2 cells were in it',n:'Interphase is not part of mitosis'},
{t:'Draw mitosis',q:'A cell has <b>4 chromosomes</b>. Draw it in prophase, metaphase, anaphase and telophase. Write one line under each drawing to say what is happening.',
 s:['Prophase: 4 X shapes in the cell, the nucleus is breaking down','Metaphase: all 4 X shapes in one line across the middle','Anaphase: 4 V shapes go up and 4 go down','Telophase: 2 groups of 4, with a new nucleus around each'],
 a:'Each new nucleus has 4 chromosomes, the same as the start',n:'Check your drawing: the number of chromosomes never changes from start to end',p:'mitosis-stages'},
{t:'Two tumours',q:'Patient A has a benign tumour. Patient B has a malignant tumour of the same size.<br><b>a)</b> Give 2 ways the tumours are different.<br><b>b)</b> Surgery cuts out both tumours. Why might patient B still need chemotherapy?',
 s:['Benign stays in one place. Malignant grows into the tissue around it','Benign does not spread. Malignant can break off and travel in the blood','A few cancer cells may already be somewhere else, too small to see','Chemotherapy goes everywhere in the blood, so it can reach them'],
 a:'a) Only B grows into other tissue, and only B can spread. b) Chemo kills cells that have already left the tumour'},
{t:'Smoking data',q:'A study (made-up numbers) followed 4 groups of 10 000 people for 20 years.<br>Never smoked: 18 got lung cancer<br>1 to 10 a day: 96<br>11 to 20 a day: 210<br>More than 20 a day: 380<br><b>a)</b> How many times more lung cancer did the last group have than the first group?<br><b>b)</b> What is the pattern?<br><b>c)</b> Some people who never smoked got lung cancer too. Does that prove smoking is safe?',
 s:['380 ÷ 18 = 21.1','The more people smoked, the more of them got cancer','Smoking raises the risk. It is not the only cause. Other causes are chemicals, radon gas, dirty air and the DNA people are born with'],
 a:'a) About 21 times &nbsp; b) More cigarettes, more cancer &nbsp; c) No. It only shows that there are other causes too'},
{t:'Small cells win',q:'Picture 2 cells shaped like cubes. One has sides of 2 µm. The other has sides of 4 µm.<br><b>a)</b> Find the surface area and the volume of each one.<br><b>b)</b> Find surface area ÷ volume for each one.<br><b>c)</b> Which cell can feed itself faster? Why?',
 s:['Surface area of a cube = 6 × side × side','Small: 6 × 2 × 2 = 24 µm². Big: 6 × 4 × 4 = 96 µm²','Volume = side × side × side','Small: 8 µm³. Big: 64 µm³','Small: 24 ÷ 8 = 3. Big: 96 ÷ 64 = 1.5'],
 a:'The small cell. It has 2 times more surface for each bit of volume, so food gets in by diffusion fast enough',n:'This is why a cell divides when it gets big'},
{t:'Stem cells',q:'Compare embryonic and adult stem cells. Say where each one comes from, what it can become, and one good thing or one problem.',
 s:['Where: embryonic cells come from a very young embryo. Adult cells come from places like bone marrow','What: embryonic cells can become almost any cell. Adult cells can become only a few kinds','Embryonic: could treat many diseases, but the embryo is destroyed','Adult: no embryo is needed. If they are your own cells, your body will not attack them. They are harder to find and do less'],
 a:'Embryonic = almost any cell, but people argue about using them. Adult = only a few kinds, but easier to accept'},
{t:'Draw a leaf',q:'Draw a leaf cut open from the side. Label the epidermis, palisade mesophyll, spongy mesophyll, xylem, phloem, guard cells and a stoma. Beside each label write its job in 5 words or less.',
 s:['Epidermis: covers and protects','Palisade mesophyll: does most of the photosynthesis','Spongy mesophyll: has air spaces for gases','Xylem: brings water','Phloem: takes sugar away','Guard cells: open and close the stoma','Stoma: lets gases in and out'],
 a:'Palisade is on top, near the light. The stomata are mostly on the bottom',n:'Most stomata are on the bottom because it is cooler there, so less water is lost',p:'leaf-cross-section'},
{t:'Run up the stairs',q:'You run up 4 flights of stairs. Explain how <b>4</b> organ systems work together so your legs do not stop.',
 s:['Nervous system: the brain tells the muscles, lungs and heart to work harder','Respiratory system: you breathe faster, so more oxygen gets into the blood','Circulatory system: the heart pumps faster and carries oxygen and sugar to the legs, and takes carbon dioxide away','Muscular system: muscles use the oxygen and sugar to get shorter and pull on the bones','You could also use the digestive system (the sugar came from food) or the skeletal system (bones move)'],
 a:'1 mark for each system with its job, and 1 mark for saying how they link',n:'Use words like so and because to join the systems'},
{t:'Which picture tool?',q:'Pick the best tool for each patient and say why: X-ray, ultrasound, MRI or endoscope.<br><b>a)</b> A hockey player may have a broken wrist<br><b>b)</b> A pregnant patient wants to check on the baby<br><b>c)</b> A runner tore something soft inside a knee<br><b>d)</b> A patient may have an ulcer in the stomach',
 s:['Broken bone: X-ray is fast and bone shows up well','Baby: ultrasound uses sound, so there is no radiation','Soft tissue: MRI shows it clearly','Inside of the stomach: an endoscope lets the doctor see it'],
 a:'a) X-ray &nbsp; b) ultrasound &nbsp; c) MRI &nbsp; d) endoscope'},
{t:'Take a side',q:'Some places have a rule: everyone is an organ donor unless they say no. Should Ontario do this? Give your side, 2 reasons, and 1 point from the other side.',
 s:['Pick yes or no in the first line','Reasons for yes: more organs, shorter waiting lists, most people never get around to signing up','Reasons for no: people should choose for themselves, some have religious reasons, some may not know the rule','End with one line that says why your side is still stronger'],
 a:'There is no one right side. The marks are for clear reasons and for being fair to the other side'}]};
PRO.unit('sci-snc2d|1',{sets:['sci-snc2d-u1'],px:{},rub:{},bl:{},pics:1,lessons:A.lessons,decks:A.decks,dr:A.dr,form:B.form,ref:B.ref,flow:B.flow,paper:B.paper});
})();
