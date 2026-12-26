/* Grade 10 Science, unit 2: Chemical reactions. from-zero lessons + their machines, topic cards + marking words, equation boxes, refresher, process flowcharts, paper set.
   lessons: see lessons/LESSON GUIDE.md. decks, form, ref, flow, paper: see unit-more.js. made by build.js from "grade 10 science features (Dec 26)/lesson source" */
(()=>{
const {V,T,INK,slider}=PRO.kit;
const chips=(L,on,at='p')=>`<div class="mt-row" style="margin-top:14px">${L.map(([k,t])=>`<button class="ka-tool chip${k==on?' sel':''}" data-${at}="${k}" aria-pressed="${k==on}">${t}</button>`).join('')}</div>`;
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const two=(el,t)=>el.querySelector('.sim-l').insertAdjacentHTML('beforeend',`<span>${t}</span>`);
const at=(C,v)=>{let i=0;while(i<C.length-2&&v>C[i+1][0])i++;const[a,b]=[C[i],C[i+1]];return mix(a[1],b[1],Math.max(0,Math.min(1,(v-a[0])/(b[0]-a[0]))))};
PRO.sims({
 /* build an ionic formula */
 sciCross(el,done){const M=[['Na',1,'sodium'],['Mg',2,'magnesium'],['Al',3,'aluminum'],['Ca',2,'calcium']],X=[['Cl',1,'chloride'],['O',2,'oxide'],['N',3,'nitride'],['OH',1,'hydroxide',1],['SO₄',2,'sulfate',1]];let m=1,x=0,n=new Set();const sup=(c,s)=>(c>1?'²³'[c-2]:'')+s,sub=k=>k>1?'₂₃₄'[k-2]:'',gcd=(a,b)=>b?gcd(b,a%b):a;
 const draw=()=>{const a=M[m],b=X[x],g=gcd(a[1],b[1]),i=b[1]/g,j=a[1]/g;n.add(m+'|'+x);const box=(k,cnt,sym,ch,c,x0)=>{let s='';for(let q=0;q<cnt;q++){const y=34+q*46;s+=`<rect x="${x0}" y="${y}" width="112" height="38" rx="12" fill="${c}"/>${T(x0+56,y+27,sym+sup(ch,k),'style="fill:#fff"')}`}return s};
  const h=34+Math.max(i,j)*46;el.innerHTML=V(360,h+92,box('⁺',i,a[0],a[1],'#d9803f',52)+box('⁻',j,b[0],b[1],'#3f9d96',196)+T(108,24,`+${i*a[1]}`)+T(252,24,`−${j*b[1]}`)+`<text x="180" y="${h+42}" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="38" fill="${INK}">${a[0]}${sub(i)}${b[3]&&j>1?`(${b[0]})`:b[0]}${sub(j)}</text>`+T(180,h+76,`${a[2]} ${b[2]}`))+`<p class="sim-t">+${i*a[1]} and −${j*b[1]} add to <b>0</b>.${b[3]&&j>1?' 2 or more of the group, so it gets brackets.':a[1]==b[1]?' The charges match, so 1 of each is enough.':''}</p>`+chips(M.map((q,k)=>[k,q[0]+sup(q[1],'⁺')]),m,'m')+chips(X.map((q,k)=>[k,q[0]+sup(q[1],'⁻')]),x,'x');if(n.size>3)done()};
 el.onclick=e=>{const p=e.target.closest('[data-m],[data-x]');if(!p)return;if(p.dataset.m!=null)m=+p.dataset.m;else x=+p.dataset.x;draw()};draw()},
 /* tap + and - until both sides match */
 sciBalance(el,done){const L=[[[['H₂',{H:2}],['O₂',{O:2}]],[['H₂O',{H:2,O:1}]]],[[['N₂',{N:2}],['H₂',{H:2}]],[['NH₃',{N:1,H:3}]]],[[['CH₄',{C:1,H:4}],['O₂',{O:2}]],[['CO₂',{C:1,O:2}],['H₂O',{H:2,O:1}]]],[[['Al',{Al:1}],['O₂',{O:2}]],[['Al₂O₃',{Al:2,O:3}]]]];let l=0,c,won=0;
 const css='<style>.bq{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px}.bq>b{font-size:24px;padding:0 2px}.bqm{display:grid;justify-items:center;gap:4px}.bqm button{min-width:48px;min-height:48px;padding:0;font-size:24px}.bqm span{font:700 24px Fredoka,Nunito,sans-serif;white-space:nowrap}.bqm i{font-style:normal;color:#c2503f}.bqt{margin:14px auto 6px;border-collapse:collapse;font-size:18px}.bqt td,.bqt th{padding:5px 14px;text-align:center;border-bottom:2px solid #e3e5f0}.bqt .y{color:#2f7a4a;font-weight:700}.bqt .n{color:#b8443a;font-weight:700}</style>';
 const set=()=>{c=[L[l][0].map(()=>1),L[l][1].map(()=>1)]};set();
 const draw=()=>{const q=L[l],cnt=s=>{const o={};q[s].forEach((m,i)=>{for(const a in m[1])o[a]=(o[a]||0)+m[1][a]*c[s][i]});return o},A=cnt(0),B=cnt(1),ok=Object.keys(A).every(a=>A[a]==B[a]),gc=(a,b)=>b?gc(b,a%b):a,g=[...c[0],...c[1]].reduce(gc),win=ok&&g==1;
  const side=s=>q[s].map((m,i)=>`<span class="bqm"><button class="ka-tool" data-c="${s}${i}+" aria-label="one more ${m[0]}">+</button><span><i>${c[s][i]>1?c[s][i]+' ':''}</i>${m[0]}</span><button class="ka-tool" data-c="${s}${i}-" aria-label="one less ${m[0]}"${c[s][i]<2?' disabled':''}>−</button></span>`).join('<b>+</b>');
  el.innerHTML=css+`<div class="bq">${side(0)}<b>→</b>${side(1)}</div><table class="bqt"><tr><th>atom</th><th>left</th><th>right</th></tr>${Object.keys(A).map(a=>`<tr><th>${a}</th><td class="${A[a]==B[a]?'y':'n'}">${A[a]}</td><td class="${A[a]==B[a]?'y':'n'}">${B[a]}</td></tr>`).join('')}</table><p class="sim-t" role="status">${win?'<b>Balanced!</b> Same atoms on both sides.':ok?'It matches, but you can make all the numbers smaller.':'Make each row match.'}</p>${win&&l<L.length-1?'<div class="mt-row"><button class="ka-btn" data-nx="1">Another one</button></div>':''}`;if(win){won++;done()}};
 el.onclick=e=>{const b=e.target.closest('[data-c],[data-nx]');if(!b)return;if(b.dataset.nx){l++;set()}else{const k=b.dataset.c,s=+k[0],i=+k[1];c[s][i]=Math.max(1,Math.min(9,c[s][i]+(k[2]=='+'?1:-1)))}const f=b.dataset.c;draw();if(f){const n=el.querySelector(`[data-c="${f}"]`);if(n)n.focus({preventScroll:true})}};draw()},
 /* slide along the pH scale */
 sciPh(el,done){const E={0:'battery acid',1:'stomach acid',2:'lemon juice',3:'vinegar',4:'tomato juice',5:'black coffee',6:'milk',7:'pure water',8:'sea water',9:'baking soda in water',10:'milk of magnesia',11:'ammonia cleaner',12:'soapy water',13:'bleach',14:'drain cleaner'},C=[[0,'#d6453d'],[3,'#ee9340'],[5,'#f0cf52'],[7,'#86bf5a'],[9,'#3fa39a'],[11,'#4a77c4'],[14,'#7a4bb0']],hit={};
 el.innerHTML=V(360,214,'')+'<p class="sim-t"></p>'+slider('0',0,14,7);two(el,'14');const r=el.querySelector('input');
 const go=()=>{const p=+r.value,c=at(C,p),z=Math.abs(7-p),nh=p<7?6+z*4:Math.max(1,6-z),no=p>7?6+z*4:Math.max(1,6-z);let s=`<path d="M40 34V176Q40 196 60 196H200Q220 196 220 176V34" fill="none" stroke="#8b93ad" stroke-width="5" stroke-linecap="round"/><path d="M44 74H216V176Q216 192 200 192H60Q44 192 44 176Z" fill="${c}" opacity=".38"/>`;
  const dot=(n,q,col,t)=>{let o='';for(let i=0;i<n;i++){const a=(i*2.399+q),R=Math.sqrt((i+.5)/36)*1;o+=`<circle cx="${(130+R*76*Math.cos(a)).toFixed(0)}" cy="${(133+R*48*Math.sin(a)).toFixed(0)}" r="6.5" fill="${col}"/>`}return o};
  s+=dot(nh,0,'#c8372d')+dot(no,1.3,'#2f5fae');const lit=p<7?'#d9574c':p>7?'#4f86c9':'#a77bc4';
  s+=`<rect x="262" y="30" width="34" height="112" rx="6" fill="#a77bc4"/><path d="M262 86H296V136Q296 142 290 142H268Q262 142 262 136Z" fill="${lit}"/>${T(279,168,'litmus','font-size="20"')}<circle cx="246" cy="190" r="7" fill="#c8372d"/>${T(270,197,'H⁺','font-size="20"')}<circle cx="308" cy="190" r="7" fill="#2f5fae"/>${T(337,197,'OH⁻','font-size="20"')}${T(130,60,'pH '+p,'font-size="26"')}`;el.querySelector('.simv').innerHTML=s;
  const x=z?(10**z).toLocaleString('en-CA').replace(/,/g,' '):'';el.querySelector('.sim-t').innerHTML=(p==7?'<b>Neutral.</b> H⁺ and OH⁻ are even.':p<7?`<b>Acidic.</b> ${x} times more H⁺ than pure water.`:`<b>Basic.</b> ${x} times less H⁺ than pure water, so OH⁻ wins.`)+`<br>Like ${E[p]}.`;if(p<4)hit.a=1;if(p>10)hit.b=1;if(hit.a&&hit.b)done()};r.oninput=go;go()}});
const A={no:2,
lessons:{
B1:{t:'Ionic compounds',sum:['Metals lose electrons (+). Non-metals gain them (−)','The charges must add to 0','A Roman number = the charge of the metal'],steps:[
 {t:'mc',g:1,q:'Guess: what 2 things make table salt?',a:'a metal and a poison gas',w:['2 kinds of sugar','2 metals'],y:'Sodium (a metal) and chlorine (a poison gas) join and turn into something you can eat.'},
 {t:'see',h:'One gives, one takes',b:'A <b>metal</b> atom loses electrons and turns into a <b>positive ion</b>. A <b>non-metal</b> atom gains them and turns into a <b>negative ion</b>.<br>Plus and minus pull together. That is an <b>ionic compound</b>.',p:'atoms-to-ions',hi:['Positive ion','Negative ion']},
 {t:'tap',q:'Tap the one that lost an electron',p:'atoms-to-ions',a:'Positive ion',y:'Electrons are negative. Lose one and you end up positive.'},
 {t:'see',h:'Find the charge',b:'Look at the group number on the periodic table.<br>Group 1: <b>+1</b> · group 2: <b>+2</b> · group 13: <b>+3</b><br>Group 15: <b>−3</b> · group 16: <b>−2</b> · group 17: <b>−1</b><br>Group 18 stays alone, so no charge.'},
 {t:'match',q:'What charge does each atom get?',m:[['Na, group 1','+1'],['Mg, group 2','+2'],['Al, group 13','+3'],['Cl, group 17','−1'],['O, group 16','−2']],y:'Metals turn positive. Non-metals turn negative.'},
 {t:'see',h:'Criss-cross',b:'1. Write the ions: Al³⁺ and O²⁻<br>2. Swap the numbers down: <b>Al₂O₃</b><br>3. Make them as small as you can. Do not write 1.<br>Check: 2 × (+3) and 3 × (−2) add to 0.'},
 {t:'sim',s:'sciCross',h:'Build a formula',b:'Pick a metal. Pick a non-metal. Watch the charges.'},
 {t:'mc',q:'Calcium is Ca²⁺ and oxygen is O²⁻. What is the formula?',a:'CaO',w:['Ca₂O₂','CaO₂'],y:'2 and 2 shrink to 1 and 1.'},
 {t:'type',q:'Magnesium is Mg²⁺ and chlorine is Cl⁻. Type the formula.',a:'MgCl2|MgCl₂',y:'You need 2 Cl⁻ to cancel one Mg²⁺.',ok:['MgCl2','mgcl2','MgCl₂'],no:['MgCl','Mg2Cl','MgCl3']},
 {t:'see',h:'Name it',b:'Say the metal. Then the non-metal with <b>-ide</b> at the end.<br>MgCl₂ = magnesium chlor<b>ide</b><br>Al₂O₃ = aluminum ox<b>ide</b><br>Never say how many.'},
 {t:'mc',q:'What is the name of K₂S?',a:'potassium sulfide',w:['dipotassium sulfide','potassium sulfate'],y:'No prefixes when there is a metal.'},
 {t:'see',h:'Metals with 2 charges',b:'Iron, copper, lead and tin can have more than one charge. A <b>Roman number</b> tells you which one.<br>Fe₂O₃: 3 oxygens make −6, so 2 irons make +6. Each iron is +3.<br>Name: <b>iron(III) oxide</b>.'},
 {t:'mc',q:'What is the name of CuO?',a:'copper(II) oxide',w:['copper(I) oxide','copper(III) oxide'],y:'The oxygen is −2, so the copper must be +2.'}]},
B2:{t:'Polyatomic ions',sum:['A group of atoms with one charge','Brackets only for 2 or more','Do not change the name of the group'],steps:[
 {t:'mc',g:1,q:'Guess: how many atoms are in one sulfate ion, SO₄²⁻?',a:'5',w:['4','2'],y:'1 sulfur and 4 oxygens, stuck together.'},
 {t:'see',h:'A team with one charge',b:'A <b>polyatomic ion</b> is a group of atoms that stays together and has one charge. Treat it like one piece.',p:'formula-parts',hi:['Polyatomic ion','Brackets']},
 {t:'see',h:'7 to know',b:'<b>1−</b>: hydroxide OH⁻ · nitrate NO₃⁻ · hydrogen carbonate HCO₃⁻<br><b>2−</b>: carbonate CO₃²⁻ · sulfate SO₄²⁻<br><b>3−</b>: phosphate PO₄³⁻<br><b>1+</b>: ammonium NH₄⁺'},
 {t:'match',q:'Match each polyatomic ion to its name',m:[['OH⁻','hydroxide'],['NO₃⁻','nitrate'],['CO₃²⁻','carbonate'],['SO₄²⁻','sulfate'],['PO₄³⁻','phosphate']],y:'The names with -ate have oxygen in them.'},
 {t:'sort',q:'What is the charge of each polyatomic ion?',b:['1−','2−','3−'],m:[['nitrate',0],['sulfate',1],['phosphate',2],['hydroxide',0],['carbonate',1]],y:'Nitrate and hydroxide 1−. Sulfate and carbonate 2−. Phosphate 3−.'},
 {t:'mc',q:'Which polyatomic ion is positive?',a:'ammonium',w:['nitrate','hydroxide'],y:'NH₄⁺ acts like a metal. It goes first in the formula.'},
 {t:'see',h:'When do you need brackets?',b:'Calcium is Ca²⁺ and hydroxide is OH⁻. You need <b>2</b> hydroxides: <b>Ca(OH)₂</b><br>CaOH₂ is wrong. It has only 1 oxygen.<br>Just 1 group? No brackets: NaOH.'},
 {t:'mc',q:'Magnesium is Mg²⁺ and nitrate is NO₃⁻. What is the formula?',a:'Mg(NO₃)₂',w:['MgNO₃₂','Mg₂NO₃'],y:'2 nitrates cancel one Mg²⁺, so they need brackets.'},
 {t:'tap',q:'Tap the number that says there are 2 nitrate groups',p:'formula-parts',a:'Subscript',y:'It sits outside the bracket, so it counts everything inside.'},
 {t:'mc',q:'How many oxygen atoms are in one Ca(NO₃)₂?',a:'6',w:['3','5'],y:'3 in each group × 2 groups.'},
 {t:'see',h:'Name it',b:'Say the metal, then the name of the group. Do not change it.<br>Na₂SO₄ = sodium sulf<b>ate</b><br>KNO₃ = potassium nitrate (in fertilizer)<br>NaOH = sodium hydroxide (in drain cleaner)'},
 {t:'mc',q:'What is the name of (NH₄)₂CO₃?',a:'ammonium carbonate',w:['ammonia carbide','diammonium carbonate'],y:'NH₄ is ammonium. CO₃ is carbonate. Never count them in the name.'},
 {t:'type',q:'Sodium is Na⁺ and carbonate is CO₃²⁻. Type the formula.',a:'Na2CO3|Na₂CO₃',y:'2 Na⁺ cancel one CO₃²⁻. Only 1 group, so no brackets.',ok:['Na2CO3','na2co3','Na₂CO₃'],no:['NaCO3','Na(CO3)2','NaCO32']}]},
B3:{t:'Molecules + acid names',sum:['Non-metals share electrons','Prefixes tell you how many','Acids start with H'],steps:[
 {t:'mc',g:1,q:'Guess: what do the atoms in water do with their electrons?',a:'they share them',w:['they throw them away','one takes them all']},
 {t:'see',h:'Sharing',b:'A <b>molecular compound</b> is made of non-metals that <b>share</b> electrons. There are no ions, so there are no charges to balance.<br>Water, carbon dioxide and sugar are molecules.'},
 {t:'sort',q:'Is it ionic or molecular?',b:['ionic','molecular'],m:[['NaCl',0],['CO₂',1],['MgO',0],['H₂O',1],['N₂O₄',1],['CaCl₂',0]],y:'Look for a metal. Metal = ionic.'},
 {t:'see',h:'Count with prefixes',b:'1 mono · 2 di · 3 tri · 4 tetra · 5 penta · 6 hexa<br>CO₂ = carbon <b>di</b>oxide<br>N₂O₄ = <b>di</b>nitrogen <b>tetr</b>oxide<br>Do not put mono on the first element: CO = carbon <b>mon</b>oxide.'},
 {t:'match',q:'Match each molecule to its name',m:[['CO','carbon monoxide'],['CO₂','carbon dioxide'],['SO₃','sulfur trioxide'],['CCl₄','carbon tetrachloride'],['PCl₅','phosphorus pentachloride']],y:'di = 2, tri = 3, tetra = 4, penta = 5.'},
 {t:'mc',q:'What is the formula of dinitrogen trioxide?',a:'N₂O₃',w:['N₃O₂','NO₃'],y:'di = 2, tri = 3. The small number goes after its own element.'},
 {t:'see',h:'Know these by heart',b:'H₂O water · NH₃ ammonia · CH₄ methane · H₂O₂ hydrogen peroxide<br>7 elements go in pairs when they are alone: <b>H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂</b>.'},
 {t:'sort',q:'Does the element go in pairs when it is alone?',b:['yes','no'],m:[['oxygen',0],['iron',1],['chlorine',0],['nitrogen',0],['copper',1]],y:'The 7 pairs are H, N, O, F, Cl, Br and I.'},
 {t:'see',h:'Acids',b:'An <b>acid</b> makes H⁺ ions in water. Most acid formulas start with H.<br>HCl(aq) hydrochloric acid<br>H₂SO₄(aq) sulfuric acid<br>HNO₃(aq) nitric acid<br>H₂CO₃(aq) carbonic acid<br>CH₃COOH(aq) acetic acid'},
 {t:'match',q:'Where do you find each acid?',m:[['hydrochloric acid','your stomach'],['sulfuric acid','car batteries'],['carbonic acid','pop'],['acetic acid','vinegar']],y:'Some acids are in food. Some can burn your skin.'},
 {t:'mc',q:'What does (aq) mean?',a:'dissolved in water',w:['a solid','a gas'],y:'(s) solid, (l) liquid, (g) gas, (aq) in water.'},
 {t:'type',q:'What is the name of H₂SO₄(aq)?',a:'sulfuric acid|sulphuric acid',y:'Sulfate turns into sulfuric acid.',ok:['sulfuric acid','sulphuric acid','sulferic acid'],no:['sulfurous acid','hydrochloric acid','sulfate','hydrogen sulfate']}]},
B4:{t:'Conservation + balancing',sum:['Mass before = mass after','Only change the big numbers in front','Count, fix, count again'],steps:[
 {t:'mc',g:1,q:'Guess: a big log burns down to a little ash. Where did the rest go?',a:'into the air as gas',w:['it was destroyed','it turned into light'],y:'If you could catch all the gas, nothing would be missing.'},
 {t:'see',h:'Atoms only move around',b:'What you start with: <b>reactants</b>. What you end with: <b>products</b>.<br>No atom is made or lost. So the mass before = the mass after. This is the <b>law of conservation of mass</b>.',p:'equation-parts',hi:['Reactants','Yields arrow','Products']},
 {t:'mc',q:'24 g of magnesium burns and makes 40 g of magnesium oxide. How much oxygen joined in?',a:'16 g',w:['64 g','40 g'],y:'40 − 24 = 16 g.'},
 {t:'mc',q:'Baking soda and vinegar fizz in an open cup. The mass goes down. Why?',a:'gas got out of the cup',w:['some atoms were destroyed','bubbles have no mass'],y:'Do it in a closed bag and the mass stays the same.'},
 {t:'see',h:'Did something new form?',b:'Signs of a chemical change: a new colour, gas bubbles, a <b>precipitate</b> (a solid that forms from 2 liquids), heat, light or a new smell.',p:'change-signs'},
 {t:'sort',q:'Chemical or physical change?',b:['chemical','physical'],m:[['a nail rusts',0],['ice melts',1],['2 clear liquids make a yellow solid',0],['sugar dissolves in tea',1],['a candle wick burns',0]],y:'Physical = still the same stuff.'},
 {t:'tap',q:'Tap the big number that says there are 2 oxygen molecules',p:'equation-parts',a:'Coefficient',y:'Big number in front = how many. Small number = what it is made of.'},
 {t:'see',h:'Watch me balance one',wk:['Al + Cl₂ → AlCl₃','Count Cl: 2 and 3. Both fit into 6','Al + <b>3</b> Cl₂ → <b>2</b> AlCl₃','Now 2 Al on the right, so 2 on the left','<b>2</b> Al + <b>3</b> Cl₂ → <b>2</b> AlCl₃']},
 {t:'mc',q:'Why can you not turn H₂O into H₂O₂ to fix the oxygen?',a:'that is a different substance',w:['2 is too big','oxygen does not count'],y:'H₂O₂ is hydrogen peroxide. Never change the small numbers.'},
 {t:'sim',s:'sciBalance',h:'Make both sides match',b:'Tap + and − in front of each piece.'},
 {t:'type',q:'Balance H₂ + O₂ → H₂O. What number goes in front of H₂?',a:'2|two',y:'2 H₂ + O₂ → 2 H₂O.',ok:['2','two','2.0'],no:['1','3','4']},
 {t:'mc',q:'Which equation for burning methane is balanced?',a:'CH₄ + 2 O₂ → CO₂ + 2 H₂O',w:['CH₄ + O₂ → CO₂ + H₂O','CH₄ + 3 O₂ → CO₂ + 2 H₂O'],y:'1 C, 4 H and 4 O on each side.'}]},
B5:{t:'Types of reactions',sum:['Synthesis joins. Decomposition breaks up','Single: 1 swap. Double: partners swap','Burning needs oxygen and makes CO₂ and H₂O'],steps:[
 {t:'mc',g:1,q:'Guess: what does synthesis mean?',a:'putting things together',w:['breaking things apart','making things cold']},
 {t:'see',h:'Join or break',b:'<b>Synthesis</b>: small things join. A + B → AB<br><b>Decomposition</b>: 1 thing breaks up. AB → A + B',p:'reaction-types',hi:['Synthesis','Decomposition']},
 {t:'sort',q:'Synthesis or decomposition?',b:['synthesis','decomposition'],m:[['2 Mg + O₂ → 2 MgO',0],['2 H₂O₂ → 2 H₂O + O₂',1],['N₂ + 3 H₂ → 2 NH₃',0],['CaCO₃ → CaO + CO₂',1]],y:'Only 1 product = synthesis. Only 1 reactant = decomposition.'},
 {t:'see',h:'The swaps',b:'<b>Single displacement</b>: 1 element kicks another one out. A + BC → AC + B<br><b>Double displacement</b>: 2 compounds swap partners. AB + CD → AD + CB',p:'reaction-types',hi:['Single displacement','Double displacement']},
 {t:'mc',q:'Zn + 2 HCl → ZnCl₂ + H₂. What did the zinc do?',a:'it kicked out the hydrogen',w:['it broke into 2 parts','it burned'],y:'Zinc was alone. It took the place of hydrogen.'},
 {t:'sort',q:'Single or double displacement?',b:['single','double'],m:[['Zn + 2 HCl → ZnCl₂ + H₂',0],['AgNO₃ + NaCl → AgCl + NaNO₃',1],['Fe + CuSO₄ → FeSO₄ + Cu',0],['Pb(NO₃)₂ + 2 KI → PbI₂ + 2 KNO₃',1]],y:'An element all alone on the left = single.'},
 {t:'tap',q:'Tap the reaction that needs a fuel and oxygen',p:'reaction-types',a:'Combustion',y:'Combustion is burning.'},
 {t:'see',h:'Burning',b:'<b>Combustion</b>: fuel + O₂ → CO₂ + H₂O, plus heat and light.<br>With too little oxygen you also get <b>carbon monoxide</b>, CO. It is a poison gas with no smell, so homes need a CO alarm.'},
 {t:'see',h:'Rust',b:'<b>Corrosion</b>: a metal slowly reacts with things around it.<br>Iron + oxygen + water → rust.<br>Paint, oil or a coat of zinc keeps the air and water off.'},
 {t:'mc',q:'Why do people paint steel bridges?',a:'paint keeps oxygen and water off the iron',w:['paint makes steel lighter','paint turns rust back into iron'],y:'No oxygen or no water means no rust.'},
 {t:'match',q:'Match each type of reaction to its pattern',m:[['Synthesis','A + B → AB'],['Decomposition','AB → A + B'],['Single displacement','A + BC → AC + B'],['Double displacement','AB + CD → AD + CB']],y:'1 product: synthesis. 1 reactant: decomposition. An element alone: single displacement.'},
 {t:'mc',q:'Mg + 2 HCl → ? What are the products?',a:'MgCl₂ + H₂',w:['MgH₂ + Cl₂','MgHCl₂'],y:'Magnesium takes the place of hydrogen.'},
 {t:'type',q:'H₂CO₃ → H₂O + CO₂. What type of reaction is it?',a:'decomposition|decompos*',y:'This is why pop goes flat.',ok:['decomposition','decompose','a decomposition reaction','decompostion'],no:['synthesis','combustion','single displacement','double displacement']}]},
B6:{t:'Acids, bases + pH',sum:['Acid: pH under 7, makes H⁺','Base: pH over 7, makes OH⁻','Acid + base → salt + water'],steps:[
 {t:'mc',g:1,q:'Guess: how much more acidic is pH 3 than pH 5?',a:'100 times',w:['2 times','20 times']},
 {t:'see',h:'2 kinds of ions',b:'An <b>acid</b> makes <b>H⁺</b> ions in water. It tastes sour.<br>A <b>base</b> makes <b>OH⁻</b> ions in water. It tastes bitter and feels slippery.<br>In a lab, never taste or touch.',p:'ph-scale',hi:['H⁺ ions','OH⁻ ions']},
 {t:'see',h:'The pH scale',b:'It goes from 0 to 14. Under 7 is acidic. 7 is neutral. Over 7 is basic.<br>Each step is <b>10 times</b>.',p:'ph-scale',hi:['Acidic','Neutral','Basic']},
 {t:'sim',s:'sciPh',h:'Slide the pH',b:'Watch the H⁺ ions and the paper.'},
 {t:'sort',q:'Is it an acid or a base?',b:['acid','base'],m:[['lemon juice',0],['soap',1],['vinegar',0],['baking soda',1],['bleach',1],['pop',0]],y:'Sour food is acidic. Most cleaners are basic.'},
 {t:'type',q:'How many times more acidic is pH 2 than pH 4?',a:'100|100 times|one hundred',y:'2 steps: 10 × 10 = 100.',ok:['100','100 times','100x'],no:['2','20','10','200']},
 {t:'see',h:'Test it',b:'<b>Litmus paper</b>: an acid turns it red, a base turns it blue.<br><b>pH paper</b> turns many colours and gives you the number.<br>Things that change colour like this are <b>indicators</b>. Red cabbage juice works too.',p:'ph-scale',hi:['Turns red','Turns blue']},
 {t:'mc',q:'Blue litmus paper turns red. What is in the cup?',a:'an acid',w:['a base','pure water'],y:'Acid: red. Base: blue.'},
 {t:'see',h:'Neutralization',b:'Acid + base → <b>salt + water</b><br>HCl + NaOH → NaCl + H₂O<br>H from the acid and OH from the base make water. It is a double displacement.'},
 {t:'mc',q:'What salt do you get from HCl and KOH?',a:'KCl',w:['KH','ClOH'],y:'K takes the Cl. The H and OH make water.'},
 {t:'match',q:'What gets neutralized?',m:[['Antacid pill','too much stomach acid'],['Lime in a lake','acid rain'],['Toothpaste','acid from germs in your mouth']],y:'All 3 are bases, so they cancel out acid.'},
 {t:'see',h:'Stay safe',b:'Wear goggles. Add acid to water, never water to acid.<br>Never mix bleach with other cleaners. It can make a poison gas.'},
 {t:'mc',q:'How do you mix acid and water?',a:'pour the acid slowly into the water',w:['pour the water into the acid','pour both at the same time'],y:'Mixing gives off heat. With lots of water, the heat spreads out and nothing splashes.'}]}},
decks:[
{id:'B1',name:'Ionic compounds',trick:'Metal gives, non-metal takes, charges add to 0',keys:['Groups 1, 2, 13: +1, +2, +3. Groups 15, 16, 17: −3, −2, −1','Name: metal, then non-metal with -ide','Fe, Cu, Pb, Sn need a Roman number'],qs:[
 ['Ions','What happens to the electrons when a metal and a non-metal react?','The metal loses electrons and turns positive. The non-metal gains them and turns negative',[],'Metals give, non-metals take'],
 ['Charge','What charge does an atom from group 16 get?','−2',['It needs 2 more electrons to be full'],'18 − 16 = 2 to go',['+2','−6','−1']],
 ['Formula','Type the formula of aluminum oxide.','Al₂O₃',['Al³⁺ and O²⁻, criss-cross'],'Swap the numbers down'],
 ['Formula','What is the formula of calcium oxide?','CaO',['Ca²⁺ and O²⁻ are already even'],'Make the numbers as small as you can',['Ca₂O₂','CaO₂','Ca₂O']],
 ['Name','What is the name of MgCl₂?','Magnesium chloride',['Not magnesium dichloride'],'Never say how many when there is a metal'],
 ['Name','What is the name of Fe₂O₃?','iron(III) oxide',['3 × (−2) = −6, so each of the 2 irons is +3'],'Roman number = charge',['iron(II) oxide','iron oxide','diiron trioxide']],
 ['Roman','What does the II in copper(II) oxide tell you?','The charge of the copper ion is 2+',['It does not say how many atoms there are'],'Charge, not count'],
 ['Zero','Why do you need 2 Cl⁻ for every Mg²⁺?','The charges must add to 0. Two −1 charges cancel one +2 charge',[],'Plus and minus must cancel']]},
{id:'B2',name:'Polyatomic ions',trick:'A team of atoms with one charge',keys:['1−: OH, NO₃, HCO₃. 2−: CO₃, SO₄. 3−: PO₄. 1+: NH₄','Brackets only when you need 2 or more','Keep the name: sodium sulfate, not sulfide'],qs:[
 ['What it is','What is a polyatomic ion?','A group of atoms that stays together and has one charge',[],'poly = many'],
 ['Nitrate','Which one is nitrate?','NO₃⁻',[],'-ate has oxygen in it',['NH₄⁺','N³⁻','CO₃²⁻']],
 ['Formulas','Type the formulas of hydroxide, carbonate and sulfate, with charges.','OH⁻, CO₃²⁻, SO₄²⁻',[],'OH has 1, the other 2 have 2'],
 ['Brackets','When do you need brackets in a formula?','When you need 2 or more of the same polyatomic ion, like Ca(OH)₂',[],'One group? No brackets'],
 ['Formula','What is the formula of magnesium nitrate?','Mg(NO₃)₂',['Mg²⁺ needs 2 of NO₃⁻'],'2 groups = brackets',['MgNO₃','Mg₂NO₃','MgN₂O₃']],
 ['Name','What is the name of Na₂SO₄?','Sodium sulfate',['Sodium sulfide is Na₂S'],'Do not change the name of the group'],
 ['Count','How many atoms are in one Ca(OH)₂?','5',['1 Ca + 2 O + 2 H = 5'],'The 2 counts everything in the brackets'],
 ['Positive','Which polyatomic ion is positive?','ammonium',['NH₄⁺'],'It goes first, like a metal',['nitrate','phosphate','hydroxide']]]},
{id:'B3',name:'Molecules + acid names',trick:'Non-metals share. Count with mono, di, tri, tetra, penta, hexa',keys:['Pairs: H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂','HCl hydrochloric, H₂SO₄ sulfuric, HNO₃ nitric, H₂CO₃ carbonic','(s) solid, (l) liquid, (g) gas, (aq) in water'],qs:[
 ['Compare','How is a molecular compound different from an ionic compound?','A molecular compound is non-metals that share electrons. An ionic compound is a metal and a non-metal that give and take electrons',[],'Share or trade'],
 ['Name','What is the name of N₂O₄?','dinitrogen tetroxide',[],'di = 2, tetra = 4',['nitrogen oxide','dinitrogen trioxide','tetranitrogen dioxide']],
 ['Prefixes','Say the prefixes for 1 to 6.','mono, di, tri, tetra, penta, hexa',[],'Tricycle = 3, pentagon = 5, hexagon = 6'],
 ['Formula','Type the formula of carbon tetrachloride.','CCl₄',[],'tetra = 4'],
 ['Pairs','Name 5 elements that go in pairs when they are alone.','Hydrogen, nitrogen, oxygen, chlorine and iodine (fluorine and bromine too)',['H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂'],'HOFBrINCl, say hoff-brinkle'],
 ['Stomach','Which acid is in your stomach?','hydrochloric acid',['HCl'],'',['sulfuric acid','acetic acid','carbonic acid']],
 ['Acids','What are the names of HNO₃(aq) and H₂CO₃(aq)?','Nitric acid and carbonic acid',[],'nitrate → nitric, carbonate → carbonic'],
 ['States','What do (s), (l), (g) and (aq) mean?','Solid, liquid, gas, and dissolved in water',[],'aq = aqua = water']]},
{id:'B4',name:'Conservation + balancing',trick:'Mass before = mass after. Change only the big numbers',keys:['Reactants → products','Balance metals first, H and O last','Closed container = no gas gets out'],qs:[
 ['Law','What does the law of conservation of mass say?','The mass of the reactants equals the mass of the products. No atoms are made or lost',[],'Before = after'],
 ['Math','5 g of hydrogen reacts with 40 g of oxygen. How much water do you get?','45 g',['5 + 40 = 45 g'],'Add up everything that goes in'],
 ['Rules','What can you change to balance an equation?','only the big numbers in front',['Small numbers say what the substance is'],'Big = how many',['the small numbers','the elements','the arrow']],
 ['Balance','Balance this: Al + O₂ → Al₂O₃','4 Al + 3 O₂ → 2 Al₂O₃',['O: 2 and 3 both fit into 6','Then Al: 4 on each side'],'Fix oxygen first here: 3 × 2 = 2 × 3'],
 ['Signs','Give 4 signs of a chemical change.','A new colour, gas bubbles, a precipitate, and heat or light',['A new smell too'],'Something new is there'],
 ['Lost mass','A reaction in an open beaker seems to lose mass. Why, and how can you fix the test?','Gas got out. Do it in a closed container',[],'Close the lid'],
 ['Kinds','Which one is a chemical change?','bread turns brown in a toaster',['The others are still the same stuff'],'Can you get the old stuff back easily? Then it is physical',['ice melts','salt dissolves in water','paper is cut up']],
 ['Balance','Balance this: N₂ + H₂ → NH₃','N₂ + 3 H₂ → 2 NH₃',['N: 2 on the left, so 2 NH₃','H: 6 on the right, so 3 H₂'],'Nitrogen first, then hydrogen']]},
{id:'B5',name:'Types of reactions',trick:'Join, break, 1 swap, 2 swaps, burn',keys:['1 product = synthesis. 1 reactant = decomposition','Element + compound = single displacement','Fuel + O₂ → CO₂ + H₂O'],qs:[
 ['Name it','What type of reaction is 2 H₂O₂ → 2 H₂O + O₂?','Decomposition',['1 reactant breaks into 2 products'],'One thing on the left'],
 ['Name it','Pb(NO₃)₂ + 2 KI → PbI₂ + 2 KNO₃ is which type?','double displacement',['The yellow solid PbI₂ is the precipitate'],'2 compounds on each side',['single displacement','synthesis','combustion']],
 ['Compare','How can you tell single displacement from double displacement?','In single displacement an element reacts with a compound. In double displacement 2 compounds swap partners',[],'Look for an element all alone'],
 ['Burning','What does combustion need, and what does it make?','It needs a fuel and oxygen. It makes carbon dioxide and water',['It also gives off heat and light'],'Fuel + O₂ → CO₂ + H₂O'],
 ['Rust','What makes iron rust? Give 2 ways to stop it.','Oxygen and water. Paint it, oil it or cover it with zinc',[],'Keep the air and water off'],
 ['CO','Which poison gas can form when a fuel burns with too little oxygen?','carbon monoxide',['CO has no colour and no smell'],'mono = 1 oxygen',['carbon dioxide','nitrogen','helium']],
 ['Predict','Type the products: Mg + 2 HCl → ?','MgCl₂ + H₂',['Mg takes the place of H'],'Hydrogen leaves as a pair, H₂']]},
{id:'B6',name:'Acids, bases + pH',trick:'Acid: H⁺, under 7, red. Base: OH⁻, over 7, blue',keys:['1 step on the pH scale = 10 times','Acid + base → salt + water','Add acid to water, never water to acid'],qs:[
 ['Ions','What ions does an acid make in water? What ions does a base make?','An acid makes H⁺ ions. A base makes OH⁻ ions',[],'H for acid, OH for base'],
 ['Scale','Which one is the most acidic?','pH 2',[],'Lower number = more acidic',['pH 5','pH 7','pH 12']],
 ['Steps','How many times more acidic is pH 3 than pH 6?','1000 times',['3 steps: 10 × 10 × 10'],'Count the steps, one zero for each'],
 ['Litmus','What does litmus paper do in an acid? What does it do in a base?','An acid turns it red. A base turns it blue',[],'Base and blue both start with b'],
 ['Neutral','What is neutralization? Write the word equation.','An acid and a base react and cancel each other. Acid + base → salt + water',[],'The pH moves toward 7'],
 ['Products','Type the products: HCl + NaOH → ?','NaCl + H₂O',['Salt and water'],'H + OH = water'],
 ['Real life','Give 2 uses of neutralization in real life.','Antacids for too much stomach acid, and lime in lakes hurt by acid rain',['Toothpaste too'],'A weak base calms an acid'],
 ['Safety','What is the safe way to mix acid and water?','add the acid slowly to the water',[],'Acid goes into water, never the other way',['add the water to the acid','shake them in a closed jar','heat the acid first']]]}],
dr:{
'What happens to the electrons when a metal and a non-metal react?':'@metal:metal*!non,non-metal:non metal*|nonmetal*; metal>loses electrons=los*|give* away|gives|donat*|~out; non-metal>gains electrons=gain*|get|gets|tak*|receiv*|accept*',
'Type the formula of aluminum oxide.':'Al2O3=al2o3',
'What is the name of MgCl₂?':'magnesium chloride=magnesium chloride <',
'What does the II in copper(II) oxide tell you?':'!the charge is 2+=atom*|how many|number of copper|amount; the charge is 2+=2+|+2|plus 2|positive 2|two plus|2 plus|lost 2|copper charge|charge copper|charge metal|charge ion|its charge',
'Why do you need 2 Cl⁻ for every Mg²⁺?':'charges must add to 0=add* 0|add* zero|cancel*|balanc*|equal*|neutral|sum 0|total 0|no charge|zero; each Cl is only −1=-1|minus 1|minus one|negative 1|one negative|only 1 negative|1 negative|1 each|one each',
'What is a polyatomic ion?':'a group of atoms=group*|more than one atom|more than 1 atom|many atoms|several atoms|2 or more atoms|two or more atoms|atoms together|atoms joined; one charge=charge*',
'Type the formulas of hydroxide, carbonate and sulfate, with charges.':'OH⁻=oh|oh-; CO₃²⁻=co3|co32|co32-|co3 2-|co3-2; SO₄²⁻=so4|so42|so42-|so4 2-|so4-2',
'When do you need brackets in a formula?':'2 or more of the group=2 or more|two or more|more than 1|more than one|2 of|two of|multiple|several|at least 2|at least two|~more group; a polyatomic ion=polyatomic|group*|ion|ions',
'What is the name of Na₂SO₄?':'sodium sulfate=sodium sulfate <|sodium sulphate <',
'How many atoms are in one Ca(OH)₂?':'5=#5|five',
'How is a molecular compound different from an ionic compound?':'@molecular:molecul*|covalent,ionic:ionic; molecular>non-metals share electrons=shar*|2 non metals|two non metals|only non metals|just non metals|non metals only; ionic>metal and non-metal, electrons move=give*|los*|gain*|transfer*|trad*|metal and|metal with|charge*|ions|swap*',
'Say the prefixes for 1 to 6.':'in order; mono=mono; di=di; tri=tri; tetra=tetra; penta=penta; hexa=hexa',
'Type the formula of carbon tetrachloride.':'CCl4=ccl4',
'Name 5 elements that go in pairs when they are alone.':'any 5; hydrogen=hydrogen|h2; nitrogen=nitrogen|n2; oxygen=oxygen|o2; fluorine=fluorine|flourine|f2; chlorine=chlorine|cl2; bromine=bromine|br2; iodine=iodine|i2',
'What are the names of HNO₃(aq) and H₂CO₃(aq)?':'nitric acid=nitric; carbonic acid=carbonic',
'What do (s), (l), (g) and (aq) mean?':'solid=solid; liquid=liquid; gas=gas; dissolved in water=water|dissolv*|aqueous|solution',
'What does the law of conservation of mass say?':'mass stays the same=mass before|same mass !law|mass not change*|equal* mass !law|mass reactant* product*|constant|before after; no atoms made or lost=not made|created|destroy*|no atoms|atoms rearrang*|not lost|nothing is lost|none lost|atoms move',
'5 g of hydrogen reacts with 40 g of oxygen. How much water do you get?':'45 g=#45',
'Balance this: Al + O₂ → Al₂O₃':'4 Al=4 al <|4al|4 aluminum; 3 O2=3 o2 <|3o2|3 oxygen; 2 Al2O3=2 al2o3 <|2al2o3',
'Give 4 signs of a chemical change.':'any 4; new colour=colour*|color*; gas bubbles=gas|bubbl*|fizz*|foam*; precipitate=precipitat*|solid forms|solid|cloudy; heat=heat*|temperature|hot|warm*|cold*; light=light*|glow*|spark*|flame*; new smell=smell*|odour*|odor*',
'A reaction in an open beaker seems to lose mass. Why, and how can you fix the test?':'gas got out=gas*|bubbles escape*|escap* air|evaporat*; use a closed container=close*|seal*|lid|cover*|stopper|bag|balloon|trap*|cap',
'Balance this: N₂ + H₂ → NH₃':'3 H2=3 h2 <|3h2|3 hydrogen; 2 NH3=2 nh3 <|2nh3|2 ammonia',
'What type of reaction is 2 H₂O₂ → 2 H₂O + O₂?':'decomposition=decompos*',
'How can you tell single displacement from double displacement?':'@single:single|sd,double:double|dd; single>an element and a compound=element*|one swap*|1 swap*|kick*|alone|one replac*|1 replac*|by itself|replaces one|takes the place; double>2 compounds swap=2 compounds|two compounds|partner*|both swap*|switch*|trade*|swap places|2 swaps|two swaps',
'What does combustion need, and what does it make?':'fuel=fuel*|wood|gas |methane|something to burn|hydrocarbon*; oxygen=oxygen|o2|air; carbon dioxide=carbon dioxide|co2; water=water|h2o',
'What makes iron rust? Give 2 ways to stop it.':'oxygen=oxygen|air|o2; water=water|moisture|rain|wet|salt; 2 ways to cover it=paint*|oil*|grease*|zinc|galvan*|coat*|cover*|plastic|dry',
'Type the products: Mg + 2 HCl → ?':'MgCl2=mgcl2|magnesium chloride; H2=h2|hydrogen',
'What ions does an acid make in water? What ions does a base make?':'@acid,base; acid>H⁺=h+|h|hydrogen; base>OH⁻=oh-|oh|hydroxide',
'How many times more acidic is pH 3 than pH 6?':'1000 times=#1000|thousand',
'What does litmus paper do in an acid? What does it do in a base?':'@acid,base; acid>red=red|pink; base>blue=blue',
'What is neutralization? Write the word equation.':'an acid and a base react=react*|mix*|cancel*|combin*|together|acid and base|acid with base|acid and a base|ph 7|~up ph; salt=salt; water=water|h2o',
'Type the products: HCl + NaOH → ?':'NaCl=nacl|sodium chloride|salt; H2O=h2o|water',
'Give 2 uses of neutralization in real life.':'any 2; antacids=antacid*|stomach*|heartburn|tums; lime in lakes or soil=lake*|lime*|acid rain|soil*|garden*|field*; toothpaste=tooth*|teeth; spills=spill*|clean* up; bee stings=sting*|bee*'
}};
const B={no:2,
ref:[
['Which kind is it?',[
 'It has a metal or NH₄⁺: <b>ionic</b>. No prefixes in the name',
 'Only non-metals: <b>molecular</b>. Use prefixes',
 'It starts with H and has (aq): <b>acid</b>. Use its acid name',
 'The metal is Fe, Cu, Pb or Sn: you need a <b>Roman number</b>']],
['Ions to know by heart',[
 '1−: OH⁻ hydroxide · NO₃⁻ nitrate · HCO₃⁻ hydrogen carbonate',
 '2−: CO₃²⁻ carbonate · SO₄²⁻ sulfate',
 '3−: PO₄³⁻ phosphate',
 '1+: NH₄⁺ ammonium',
 'Groups 1, 2, 13: +1, +2, +3. Groups 15, 16, 17: −3, −2, −1']],
['Name it or write it',[
 'MgCl₂ → say the metal, then -ide: magnesium chloride',
 'Fe₂O₃ → work out the charge first: iron(III) oxide',
 'Na₂SO₄ → keep the name of the group: sodium sulfate',
 'N₂O₄ → count with prefixes: dinitrogen tetroxide',
 'calcium hydroxide → Ca²⁺ and OH⁻ → Ca(OH)₂']],
['Balance in 4 moves',[
 '1. Count every atom on both sides',
 '2. Fix one element with a big number in front',
 '3. Do H and O last',
 '4. Count again. Can all the big numbers be divided? Make them small',
 'If a group like SO₄ stays the same on both sides, count it as one piece']],
['Spot the type',[
 'Only 1 product: <b>synthesis</b>',
 'Only 1 reactant: <b>decomposition</b>',
 'An element + a compound: <b>single displacement</b>',
 '2 compounds swap: <b>double displacement</b>',
 'Something + O₂ makes CO₂ and H₂O: <b>combustion</b>',
 'Acid + base makes salt + water: <b>neutralization</b>, a kind of double displacement']],
['Acid or base',[
 'Acid: H⁺, under 7, sour, turns litmus red',
 'Base: OH⁻, over 7, bitter and slippery, turns litmus blue',
 'Each pH step is 10 times. 2 steps is 100 times. 3 steps is 1000 times',
 'Antacids, lime in lakes and toothpaste are all bases']],
['Did a new substance form?',[
 'A new colour, gas bubbles, a solid from 2 liquids, heat or light, a new smell',
 'One clue is not proof. Boiling water has bubbles too, but it is still water',
 'Physical change: it only looks different. Melting, cutting, dissolving']],
['Easy marks people lose',[
 'CO₂ is carbon dioxide. <b>Co</b> is cobalt. Big and small letters matter',
 'The small number after a bracket counts <b>everything</b> inside it',
 'A Roman number is the charge, not how many atoms',
 'Never change a small number to balance',
 'Oxygen, hydrogen, nitrogen and chlorine go in pairs when they are alone: O₂, not O',
 'In an open cup the mass goes down because gas gets out. No atoms are gone']]],
flow:[
['Make an ionic formula',['Write both ions','Swap the numbers down','Make them small','Put brackets if you need 2 or more of a group','Check: it adds to 0'],'Al³⁺ and SO₄²⁻ → Al₂(SO₄)₃'],
['Name an ionic compound',['Say the metal','Can it have 2 charges? Add a Roman number','Say the non-metal with -ide','Or say the name of the group'],'No prefixes here'],
['Name a molecule',['Say the first element','Prefix only if there is more than 1','Prefix for the second element','End with -ide'],'P₂O₅ → diphosphorus pentoxide'],
['Balance an equation',['Count the atoms','Fix the metal','Fix the other elements','Fix H, then O','Count again'],'Only big numbers in front'],
['Predict: single displacement',['Find the element that is alone','It takes the place of the other metal, or of hydrogen','Write the new formula with charges','Write what got kicked out','Balance'],'Mg + 2 HCl → MgCl₂ + H₂'],
['Neutralization',['The acid gives H⁺','The base gives OH⁻','H⁺ + OH⁻ make H₂O','The other 2 ions make a salt','The pH moves toward 7'],'HCl + NaOH → NaCl + H₂O'],
['Rust',['Iron','Water and oxygen touch it','Rust forms','Rust flakes off','New iron shows','It rusts too'],'Paint, oil or zinc stops the second step'],
['Acid rain',['Coal and gas burn','Acidic gases go up','They mix with water in clouds','Acid rain falls','The pH of the lake drops','Lime can bring it back up'],'Sulfur and nitrogen gases cause it'],
['Acid on your skin',['Rinse right away with lots of running water','Call your teacher while you rinse','Take off wet clothes','Keep rinsing for at least 15 minutes'],'Never put a base on your skin to fix it. The reaction gives off heat']],
paper:[
{t:'Write formulas',q:'Write the formula of each one.<br><b>a)</b> calcium chloride<br><b>b)</b> iron(III) oxide<br><b>c)</b> sodium phosphate<br><b>d)</b> ammonium sulfate<br><b>e)</b> dinitrogen pentoxide',
 s:['Ca²⁺ and Cl⁻: 2 chlorides cancel 1 calcium','Fe³⁺ and O²⁻: swap the numbers down','Na⁺ and PO₄³⁻: 3 sodiums for 1 phosphate','NH₄⁺ and SO₄²⁻: 2 ammoniums, so they need brackets','di = 2, penta = 5. No charges here'],
 a:'a) CaCl₂ &nbsp; b) Fe₂O₃ &nbsp; c) Na₃PO₄ &nbsp; d) (NH₄)₂SO₄ &nbsp; e) N₂O₅'},
{t:'Write names',q:'Write the name of each one.<br><b>a)</b> K₂O<br><b>b)</b> Cu(NO₃)₂<br><b>c)</b> PCl₃<br><b>d)</b> HNO₃(aq)<br><b>e)</b> Al(OH)₃',
 s:['Metal + non-metal: -ide, no prefix','2 nitrates make −2, so copper is +2','2 non-metals: count with prefixes','It starts with H and is in water: an acid with nitrate','Keep the name of the group'],
 a:'a) potassium oxide &nbsp; b) copper(II) nitrate &nbsp; c) phosphorus trichloride &nbsp; d) nitric acid &nbsp; e) aluminum hydroxide'},
{t:'Draw an ionic bond',q:'Sodium has 11 electrons. Chlorine has 17 electrons.<br><b>a)</b> Draw both atoms with their electrons in rings.<br><b>b)</b> Draw an arrow to show which electron moves.<br><b>c)</b> Draw the 2 ions with their charges.',
 s:['Sodium: 2, 8, 1. It has 1 electron in the last ring','Chlorine: 2, 8, 7. It has room for 1 more','The 1 electron moves from sodium to chlorine','Sodium is now 2, 8 with a charge of 1+','Chlorine is now 2, 8, 8 with a charge of 1−'],
 a:'Na⁺ and Cl⁻ pull together and make NaCl',n:'Both ions now have a full last ring',p:'atoms-to-ions'},
{t:'Balance these',q:'Balance each equation.<br><b>a)</b> Mg + O₂ → MgO<br><b>b)</b> Fe + Cl₂ → FeCl₃<br><b>c)</b> C₃H₈ + O₂ → CO₂ + H₂O<br><b>d)</b> Al + CuCl₂ → AlCl₃ + Cu<br><b>e)</b> Na₃PO₄ + CaCl₂ → Ca₃(PO₄)₂ + NaCl',
 s:['a) 2 O on the left, so 2 MgO, then 2 Mg','b) Cl: 2 and 3 both fit into 6. So 3 Cl₂ and 2 FeCl₃, then 2 Fe','c) 3 C make 3 CO₂. 8 H make 4 H₂O. Then O: 6 + 4 = 10, so 5 O₂','d) Cl: 6 again. 3 CuCl₂ and 2 AlCl₃, then 2 Al and 3 Cu','e) Ca: 3. PO₄: 2. Then Na: 6 and Cl: 6'],
 a:'a) 2 Mg + O₂ → 2 MgO<br>b) 2 Fe + 3 Cl₂ → 2 FeCl₃<br>c) C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O<br>d) 2 Al + 3 CuCl₂ → 2 AlCl₃ + 3 Cu<br>e) 2 Na₃PO₄ + 3 CaCl₂ → Ca₃(PO₄)₂ + 6 NaCl',n:'In e) count PO₄ as one piece'},
{t:'Missing mass',q:'A student mixes 25.0 g of one solution with 30.0 g of another in an open beaker. It fizzes. When it stops, the mass is 52.8 g.<br><b>a)</b> What mass of gas was made?<br><b>b)</b> Did this break the law of conservation of mass?<br><b>c)</b> How can the student show that the law works?',
 s:['Before: 25.0 + 30.0 = 55.0 g','Gas = 55.0 − 52.8 = 2.2 g','The gas left the beaker. It still has mass','Do it again in a closed bag or bottle and weigh it before and after'],
 a:'a) 2.2 g &nbsp; b) No. The gas got out, no atoms were lost &nbsp; c) Use a closed container',n:'Use a bag or a bottle that can hold the extra gas so it does not pop'},
{t:'Words to symbols',q:'Write a balanced equation and name the type.<br><b>a)</b> zinc + hydrochloric acid → zinc chloride + hydrogen<br><b>b)</b> potassium + chlorine → potassium chloride<br><b>c)</b> magnesium carbonate → magnesium oxide + carbon dioxide<br><b>d)</b> silver nitrate + sodium chloride → silver chloride + sodium nitrate<br>(silver is Ag⁺, zinc is Zn²⁺)',
 s:['Write every formula first. Then balance','Hydrogen and chlorine are pairs: H₂ and Cl₂','a) an element kicks out hydrogen','b) 2 things join','c) 1 thing breaks up','d) 2 compounds swap partners'],
 a:'a) Zn + 2 HCl → ZnCl₂ + H₂, single displacement<br>b) 2 K + Cl₂ → 2 KCl, synthesis<br>c) MgCO₃ → MgO + CO₂, decomposition<br>d) AgNO₃ + NaCl → AgCl + NaNO₃, double displacement',p:'reaction-types'},
{t:'Predict the products',q:'Finish and balance each one.<br><b>a)</b> Ca + O₂ → ?<br><b>b)</b> Mg + CuSO₄ → ?<br><b>c)</b> BaCl₂ + Na₂SO₄ → ?<br><b>d)</b> CH₄ + O₂ → ?<br>(barium is Ba²⁺)',
 s:['a) Ca²⁺ and O²⁻ make CaO','b) Magnesium takes the place of copper','c) Swap partners: Ba with SO₄, Na with Cl','d) A fuel burns: CO₂ and H₂O'],
 a:'a) 2 Ca + O₂ → 2 CaO<br>b) Mg + CuSO₄ → MgSO₄ + Cu<br>c) BaCl₂ + Na₂SO₄ → BaSO₄ + 2 NaCl<br>d) CH₄ + 2 O₂ → CO₂ + 2 H₂O'},
{t:'Sour soil',q:'A farm field has a pH of 5. The crop needs a pH of 7.<br><b>a)</b> Is the soil acidic or basic?<br><b>b)</b> How many times more acidic is it than the crop wants?<br><b>c)</b> The farmer has lime, vinegar and salt. Which one should go on the field? Why?',
 s:['Under 7 is acidic','From 5 to 7 is 2 steps: 10 × 10 = 100','A base cancels an acid. Lime is a base. Vinegar is an acid, and salt is neutral'],
 a:'a) Acidic &nbsp; b) 100 times &nbsp; c) Lime, because it is a base and neutralizes the acid',p:'ph-scale'},
{t:'Neutralize it',q:'Write a balanced equation for each one. Name the salt.<br><b>a)</b> nitric acid + potassium hydroxide<br><b>b)</b> sulfuric acid + sodium hydroxide<br><b>c)</b> hydrochloric acid + magnesium hydroxide (an antacid in your stomach)',
 s:['Acid + base → salt + water','a) 1 H and 1 OH make 1 water','b) H₂SO₄ has 2 H, so it needs 2 NaOH and makes 2 H₂O','c) Mg(OH)₂ has 2 OH, so it needs 2 HCl and makes 2 H₂O'],
 a:'a) HNO₃ + KOH → KNO₃ + H₂O, potassium nitrate<br>b) H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O, sodium sulfate<br>c) 2 HCl + Mg(OH)₂ → MgCl₂ + 2 H₂O, magnesium chloride'},
{t:'Lab accident',q:'A bottle of acid falls and breaks on the lab floor. Some splashes on your partner’s hand. Write what you do, in order, and say why for each step.',
 s:['Rinse the hand right away with lots of running water, to wash the acid off','Call the teacher while you rinse, so an adult can help','Keep rinsing for at least 15 minutes, so no acid is left','Keep everyone away from the floor, so no one slips or gets burned','The teacher puts baking soda on the spill. It is a weak base, so it neutralizes the acid','Baking soda never goes on the hand. That reaction gives off heat'],
 a:'Rinse the skin and call the teacher, keep people away, then neutralize the floor'}]};
PRO.unit('sci-snc2d|2',{sets:['sci-snc2d-u2'],px:{},rub:{},bl:{},pics:1,lessons:A.lessons,decks:A.decks,dr:A.dr,form:B.form,ref:B.ref,flow:B.flow,paper:B.paper});
})();
