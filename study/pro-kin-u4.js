/* kin unit 4: from-zero lessons + little machines. needs lessons/engine (PRO.sims, PRO.kit, PRO.fig) */
{const {V,slider,INK,SKN}=PRO.kit,F=PRO.fig,
tx=(x,y,t,s=22,f=INK,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="${s}" fill="${f}">${t}</text>`,
box=(x,y,w,h,c,r=18)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,
btn=(d,t,on)=>`<button class="ka-tool chip${on?' sel':''}" data-p="${d}" aria-pressed="${!!on}">${t}</button>`,
RED='#c0697a',BLU='#4f93b8',GRN='#6fae83',YEL='#d9b04f',GR='#c9cbe0',
line=(p,c,w=8)=>`<path d="${p}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
axes=(x,y)=>line('M60 30V220H440',GR,5)+tx(250,250,x,20)+`<text transform="translate(36 125) rotate(-90)" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="20" fill="${INK}">${y}</text>`;
PRO.sims({
/* same grams, different Calories */
kinPlate(el,done){const N=[['fat',9,YEL],['carbs',4,BLU],['protein',4,RED]];el.innerHTML='<div class="kd"></div><p class="sim-t"></p>'+N.map((n,i)=>slider(n[0],0,40,10,5,'k'+i)).join('');const R=[...el.querySelectorAll('input')];
 const go=()=>{const g=R.map(r=>+r.value),c=g.map((v,i)=>v*N[i][1]),ok=g.every(v=>v==40);el.querySelector('.kd').innerHTML=V(460,236,N.map((n,i)=>{const y=20+i*56;return tx(96,y+30,n[0],22,INK,'end')+(c[i]?box(110,y,c[i]*.66,42,n[2],10):'')+tx(120+c[i]*.66,y+30,c[i]+' Cal',22,INK,'start')}).join('')+tx(230,220,`total ${c[0]+c[1]+c[2]} Cal`,26));
  el.querySelector('.sim-t').innerHTML=ok?'<b>Same grams, but fat has over twice the Calories.</b> 9, 4 and 4 per gram.':'Slide all 3 up to <b>40 g</b>.';if(ok)done()};R.forEach(r=>r.oninput=go);go()},
/* blood sugar after a snack */
kinSugar(el,done){const S=[['candy',"M64 180C120 175 130 50 170 48C215 50 225 200 270 205C310 206 350 184 436 182",RED,'<b>High glycemic index.</b> Fast up, fast down.'],['oatmeal',"M64 180C140 178 170 118 230 114C300 112 360 160 436 172",GRN,'<b>Low glycemic index.</b> Slow, steady energy.']],hit={};let c=-1;
 const go=()=>{el.innerHTML=V(460,262,axes('time after eating','blood sugar')+S.map((s,i)=>hit[i]?line(s[1],s[2],i==c?10:6)+tx(i?372:176,i?104:34,s[0],22,s[2]):'').join(''))+`<p class="sim-t">${c<0?'Eat one. Watch the blood sugar.':S[c][3]}</p><div class="mt-row">${S.map((s,i)=>btn(i,s[0],i==c)).join('')}</div>`;if(hit[0]&&hit[1])done()};go();
 el.onclick=e=>{const b=e.target.closest('[data-p]');if(b){c=+b.dataset.p;hit[c]=1;go()}}},
/* RMR x activity factor */
kinDcn(el,done){const A=[['no exercise',1.4],['3 times a week',1.6],['4+ times a week',1.8]],hit={};let c=-1;const go=()=>{const f=c<0?1:A[c][1],h=1500*f/2700*170;el.innerHTML=V(460,250,box(90,200-1500/2700*170,90,1500/2700*170,'#b9bfe0',10)+tx(135,228,'at rest',20)+tx(135,94,'1500',24)+box(280,200-h,90,h,c<0?'#e3e5f1':GRN,10)+tx(325,228,'whole day',20)+tx(325,190-h,c<0?'?':Math.round(1500*f),24)+tx(230,150,c<0?'':'× '+f,28,RED))+`<p class="sim-t">${c<0?'This person burns 1500 Cal at rest. Tap how much they train.':`<b>1500 × ${f} = ${1500*f} Cal</b> a day.`}</p><div class="mt-row">${A.map((a,i)=>btn(i,a[0],i==c)).join('')}</div>`;if(Object.keys(hit).length==3)done()};go();
 el.onclick=e=>{const b=e.target.closest('[data-p]');if(b){c=+b.dataset.p;hit[c]=1;go()}}},
/* 8 weeks: same, a bit more, way more */
kinOver(el,done){const O=[['same every week','M64 180C140 150 200 146 436 145',BLU,'<b>Stuck.</b> Ur body got used to it. That is a plateau.'],['a bit more','M64 180C160 160 300 100 436 48',GRN,'<b>Keeps getting better.</b> This is progressive overload.'],['double it now','M64 180L150 130L190 206L436 204',RED,'<b>Hurt.</b> Too much, too soon.']],hit={};let c=-1;
 const go=()=>{el.innerHTML=V(460,262,axes('weeks','fitness')+O.map((s,i)=>hit[i]?line(s[1],s[2],i==c?10:5):'').join(''))+`<p class="sim-t">${c<0?'Pick a plan for 8 weeks of running.':O[c][3]}</p><div class="mt-row">${O.map((s,i)=>btn(i,s[0],i==c)).join('')}</div>`;if(Object.keys(hit).length==3)done()};go();
 el.onclick=e=>{const b=e.target.closest('[data-p]');if(b){c=+b.dataset.p;hit[c]=1;go()}}},
/* Karvonen, as a climb from resting to max */
kinHr(el,done){el.innerHTML='<div class="kd"></div><p class="sim-t"></p>'+slider('easy',30,95,40,5);el.querySelector('.sim-l').insertAdjacentHTML('beforeend','<span>hard</span>');const r=el.querySelector('input');
 const go=()=>{const k=+r.value,b=60+140*k/100,x=v=>50+(v-60)/140*360,ok=k==70;el.querySelector('.kd').innerHTML=V(460,210,box(50,96,360,36,'#e3e5f1',18)+box(50,96,Math.max(36,x(b)-50),36,ok?GRN:YEL,18)+tx(62,170,'60',24)+tx(62,196,'resting',20)+tx(400,170,'200',24)+tx(400,196,'max',20)+tx(x(b),80,Math.round(b)+' bpm',28)+tx(230,34,k+'% of the way up',24,RED));
  el.querySelector('.sim-t').innerHTML=ok?'<b>158 bpm.</b> 70% of the 140 between, plus the 60 u started at.':'Land on <b>70%</b>.';if(ok)done()};r.oninput=go;go()},
/* EPO chain */
kinEpo(el,done){const S=['kidney makes EPO','bone marrow wakes up','more red blood cells','more oxygen to muscles','better endurance'],O=[2,4,1,3,0];let i=0,no='';
 const go=()=>{el.innerHTML=V(460,300,S.map((s,k)=>box(60,10+k*58,340,46,k<i?['#ecd38c','#c9b6e0','#dda3a9','#a9c6dc','#a9d0b3'][k]:'#eceef6',14)+(k<i?tx(230,41+k*58,s,24):tx(230,41+k*58,k+1,24,'#777ba0'))+(k<4?line(`M230 ${58+k*58}v6`,GR,5):'')).join(''))+`<p class="sim-t">${i==5?'<b>That is why some athletes cheat with it.</b> But thicker blood is hard on the heart.':no||'Tap what happens next.'}</p><div class="mt-row">${O.filter(k=>k>=i).map(k=>btn(k,S[k])).join('')}</div>`;if(i==5)done()};go();
 el.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;if(+b.dataset.p==i){i++;no=''}else no='not yet, something comes before that';go()}}
});
const blocks=F(460,200,['complete','low in 1'].map((l,j)=>[...Array(9)].map((_,i)=>`<rect x="${40+j*220+i%5*32}" y="${50+Math.floor(i/5)*40}" width="27" height="34" rx="8" fill="${j&&i==6?'#fff':[RED,YEL,BLU,GRN,'#8f79c0'][i%5]}" ${j&&i==6?'stroke="#c0697a" stroke-width="3" stroke-dasharray="5 4"':''}/>`).join('')+tx(118+j*220,34,l,24)+tx(118+j*220,164,j?'beans, rice, nuts':'meat, eggs, milk',20)).join(''),'a complete protein has all 9 blocks, an incomplete one is low in one of them'),
artery=F(460,190,[0,1].map(j=>{const x=120+j*220;return `<circle cx="${x}" cy="84" r="66" fill="#dd9aa2"/><circle cx="${x}" cy="84" r="50" fill="${j?'#ecd38c':'#c23f52'}"/>${j?`<circle cx="${x+8}" cy="90" r="19" fill="#c23f52"/>`:''}`+tx(x,178,j?'clogged':'healthy',22)}).join(''),'a healthy open artery next to one narrowed by deposits'),
circ=F(460,220,tx(120,30,'circuit',24)+tx(340,30,'stage',24)+[[120,80,'A'],[180,166,'B'],[60,166,'C']].map(([x,y,l])=>`<circle cx="${x}" cy="${y}" r="26" fill="#a9c6dc"/>`+tx(x,y+8,l)).join('')+line('M148 96L170 134M148 176H94M70 136L92 98',RED,6)+[0,1,2].map(r=>[0,1,2].map(c=>`<circle cx="${270+c*70}" cy="${76+r*52}" r="21" fill="${['#a9c6dc','#ecd38c','#c9b6e0'][r]}"/>`+tx(270+c*70,84+r*52,'ABC'[r])).join('')).join(''),'circuit goes A, B, C and around again. Stage does all of A, then all of B, then all of C'),
year=F(460,210,line('M40 160C140 150 220 130 320 60C350 44 370 50 390 90L430 140',GRN,9)+`<circle cx="338" cy="52" r="13" fill="${RED}"/>`+tx(338,28,'big race')+tx(90,196,'build')+tx(230,196,'get sharp')+tx(400,196,'rest'),'a year of training that peaks at the big race, then rest');
PRO.unit('kin|4',{sets:['kin-u4'],px:{},rub:{},bl:{},lessons:{
'14a':{of:'14',t:'What food is made of',sum:['Macros give energy: carbs, protein, fat','4, 4 and 9 Calories per gram','Micros + water give none, but u need them'],steps:[
 {t:'mc',g:1,q:'Guess: which has the most Calories in 1 gram?',a:'fat',w:['sugar','protein']},
 {t:'see',h:'2 teams + water',b:'<b>Macronutrients</b> give energy: carbs, protein, fat.<br><b>Micronutrients</b> help reactions happen: vitamins, minerals.'},
 {t:'sort',q:'Macronutrient or micronutrient?',b:['macro','micro'],m:[['carbohydrates',0],['vitamins',1],['fat',0],['iron',1],['protein',0]],y:'Macro = big amounts and energy. Micro = tiny amounts, no energy.'},
 {t:'sim',s:'kinPlate',h:'Same grams, same energy?',b:'Slide the grams and watch the Calories.'},
 {t:'match',q:'How many Calories per gram?',m:[['Fat','9 Cal'],['Carbs or protein','4 Cal'],['Water','0 Cal']],y:'Think 4, 4, 9.'},
 {t:'type',q:'How many Calories are in 10 g of protein?',a:'#40',ok:['40','40 Cal','40 calories'],no:['90','10','2.5'],y:'10 × 4 = 40 Cal.'},
 {t:'match',q:'What is each nutrient’s main job?',m:[['Carbs','easy energy'],['Protein','build and repair'],['Fat','stored energy, keeps u warm'],['Vitamins','help reactions happen']],y:'All of them matter. No food group is “bad”.'},
 {t:'see',h:'Water does 4 jobs',b:'It carries nutrients, controls temperature, helps digestion and keeps joints slippery.'},
 {t:'mc',q:'In this course, which nutrient gives the biggest share of ur diet?',a:'carbs, about 58%',w:['fat, about 58%','protein, about 58%'],y:'Carbs 58%, fat 30%, protein 12%.'},
 {t:'sort',q:'Does it give u Calories?',b:['yes','no'],m:[['starch',0],['calcium',1],['olive oil',0],['vitamin C',1],['water',1]],y:'Only macros give energy.'},
 {t:'type',q:'Which macronutrient has 9 Calories per gram?',a:'fat|fats|lipid|lipids',ok:['fat','fats','lipids'],no:['protein','carbs','sugar'],y:'Fat stores more than twice the energy of carbs or protein.'}]},
'14b':{of:'14',t:'Protein, carbs + fats up close',sum:['Complete protein has all 9 essential amino acids','High glycemic index = fast blood sugar','LDL = lousy. HDL = healthy'],steps:[
 {t:'mc',g:1,q:'Guess: what are proteins built from?',a:'amino acids',w:['sugars','vitamins']},
 {t:'see',h:'20 blocks, 9 from food',b:'Proteins are made of <b>amino acids</b>. 9 are <b>essential</b>: ur body can’t make them, so u eat them.',svg:blocks},
 {t:'sort',q:'Complete or incomplete protein?',b:['complete','incomplete'],m:[['eggs',0],['lentils',1],['chicken',0],['peanuts',1],['cheese',0]],y:'Mix plant foods, like beans + rice, to get all 9.'},
 {t:'sort',q:'Simple or complex carb?',b:['simple','complex'],m:[['table sugar',0],['starch in potatoes',1],['fruit sugar',0],['fibre',1]],y:'Simple = 1 or 2 sugar units. Complex = long chains.'},
 {t:'sim',s:'kinSugar',h:'Candy or oatmeal?',b:'<b>Glycemic index</b> = how fast a carb raises blood sugar.'},
 {t:'sort',q:'High or low glycemic index?',b:['high','low'],m:[['sugary pop',0],['broccoli',1],['candy',0],['lentils',1]],y:'Fast sugar = high. Lots of fibre = low.'},
 {t:'see',h:'3 kinds of fat',b:'<b>Unsaturated</b>: mostly plants. <b>Saturated</b>: mostly animals. <b>Trans</b>: oils changed by adding hydrogen, the worst one.'},
 {t:'match',q:'What does each fat do to cholesterol?',m:[['Unsaturated','raises the good one, HDL'],['Saturated','raises the bad one, LDL'],['Trans','LDL up and HDL down']],y:'LDL = Lousy. HDL = Healthy.'},
 {t:'see',h:'When arteries get narrow',b:'Deposits build up and the walls get hard. This is <b>atherosclerosis</b>.',svg:artery},
 {t:'mc',q:'Which fat is best for ur heart?',a:'unsaturated, like olive oil',w:['trans, like old margarine','saturated, like butter'],y:'It raises HDL.'},
 {t:'type',q:'How many essential amino acids must come from food?',a:'#9',ok:['9','nine','9 amino acids'],no:['20','11','4'],y:'There are 20 in total, and 9 are essential.'}]},
'14c':{of:'14',t:'Vitamins, minerals + water',sum:['Fat-soluble: A, D, E, K. They stay','Water-soluble: B, C. They leave in urine','Too much water can be dangerous'],steps:[
 {t:'mc',g:1,q:'Guess: u take way too much vitamin C. Where does the extra go?',a:'out in ur pee',w:['into ur bones','into ur fat']},
 {t:'see',h:'2 kinds of vitamins',b:'<b>Fat-soluble</b>: A, D, E, K. Stored in the body.<br><b>Water-soluble</b>: B and C. Extra leaves in urine.'},
 {t:'sort',q:'Fat-soluble or water-soluble vitamin?',b:['fat','water'],m:[['A',0],['C',1],['D',0],['B12',1],['K',0]],y:'A, D, E, K stay. B and C get washed out.'},
 {t:'mc',q:'Which vitamin is easier to overdose on?',a:'vitamin A',w:['vitamin C','vitamin B1'],y:'It is stored, so it can build up and become toxic.'},
 {t:'see',h:'2 kinds of minerals',b:'<b>Major</b>: need more, like calcium, sodium and potassium.<br><b>Trace</b>: need a tiny bit, like iron, zinc and iodine.'},
 {t:'sort',q:'Major or trace mineral?',b:['major','trace'],m:[['calcium',0],['iron',1],['sodium',0],['zinc',1],['potassium',0]],y:'Trace doesn’t mean less important, just less of it.'},
 {t:'order',q:'Not enough iron. What happens?',o:['Low iron','Less hemoglobin','Less oxygen in the blood','U feel tired'],y:'This is called iron-deficiency anemia.'},
 {t:'type',q:'Tired all the time because of low iron. What is this condition called?',a:'anemia|anaemia|iron deficiency anemia',ok:['anemia','anaemia','anemea','iron deficiency anemia'],no:['asthma','diabetes','hyponatremia'],y:'Less oxygen gets carried in the blood.'},
 {t:'see',h:'Too much water',b:'Drinking far too much <b>dilutes the sodium</b> in ur blood. This is <b>hyponatremia</b>, and it is an emergency.'},
 {t:'mc',q:'Who is most at risk of hyponatremia?',a:'a slow marathoner drinking nonstop',w:['a sprinter who skips water','a swimmer eating salty chips'],y:'Lots of plain water + salt lost in sweat = low sodium.'},
 {t:'match',q:'Join each one to the word it goes with',m:[['A, D, E, K','stored'],['B, C','leaves in urine'],['Iron','anemia'],['Sodium','hyponatremia']],y:'Hypo = low. Natr = sodium.'},
 {t:'type',q:'Which 4 letters are the fat-soluble vitamins?',a:'a d e k|adek|a, d, e, k|deak|a d k e|d a k e|k a d e|k e d a',ok:['A, D, E, K','ADEK','a d e and k'],no:['B and C','A, B, C, D','b c'],y:'Say it like a word: a-dek.'}]},
'14d':{of:'14',t:'Percent of Calories',sum:['Grams × 4, 4 or 9 first','Then part ÷ total × 100','Never use grams for the percent'],steps:[
 {t:'mc',g:1,q:'Guess: a snack is 10 g fat and 10 g carbs. Where are most Calories from?',a:'the fat',w:['the carbs','half and half']},
 {t:'see',h:'Always 3 moves',b:'1. Grams to Calories.<br>2. Add them all.<br>3. Part ÷ total × 100.'},
 {t:'order',q:'Find the percent of Calories from fat',o:['Multiply grams by 4, 4 or 9','Add up all the Calories','Divide fat Calories by the total','Multiply by 100'],y:'Calories first. Percent last.'},
 {t:'see',h:'Watch me do one',b:'10 g fat, 30 g carbs, 15 g protein. What percent is fat?',wk:['10 × 9 = 90, 30 × 4 = 120, 15 × 4 = 60','90 + 120 + 60 = 270 Cal','90 ÷ 270 × 100 = <b>33%</b>']},
 {t:'type',q:'Now finish this one: 8 g fat, 50 g carbs, 7 g protein. What percent is fat?',wk:['72 + 200 + 28 = 300 Cal','72 ÷ 300 × 100 = ?'],a:'#24',ok:['24','24%','24 percent'],no:['12','0.24','72'],y:'72 ÷ 300 × 100 = 24%.'},
 {t:'type',q:'All u: 20 g fat, 25 g carbs, 30 g protein. What percent of Calories is protein?',a:'#30',ok:['30','30%','30.0'],no:['40','120','0.3'],y:'180 + 100 + 120 = 400. Then 120 ÷ 400 × 100 = 30%.'},
 {t:'mc',q:'A friend did 20 g fat ÷ 75 g total and got 27%. What went wrong?',a:'they used grams, not Calories',w:['they forgot the water','they should divide by 100'],y:'Fat has 9 per gram, so grams hide how much energy it gives.'},
 {t:'see',h:'Go backward: percent to grams',b:'2,000 Cal a day, 60% from carbs. How many grams?',wk:['2,000 × 0.60 = 1,200 Cal','1,200 ÷ 4 = <b>300 g</b>']},
 {t:'type',q:'All u: 1,800 Cal a day, 30% from fat. How many grams of fat?',a:'#60',ok:['60','60 g','60 grams'],no:['540','135','30'],y:'1,800 × 0.30 = 540 Cal. Fat has 9, so 540 ÷ 9 = 60 g.'},
 {t:'sort',q:'What number do u divide or multiply by?',b:['4','9'],m:[['protein',0],['butter fat',1],['sugar',0],['oil',1],['starch',0]],y:'All carbs and proteins are 4. All fats and oils are 9.'}]},
'14e':{of:'14',t:'How many Calories u need',sum:['RMR = energy u burn at rest','DCN = RMR × activity factor','1.4 none, 1.6 about 3 times, 1.8 four or more'],steps:[
 {t:'mc',g:1,q:'Guess: do u burn Calories while u sleep?',a:'yes, a lot',w:['no','only if u dream']},
 {t:'see',h:'Just staying alive costs energy',b:'<b>BMR</b>: at rest, strict lab rules.<br><b>RMR</b>: at rest, easier rules, so it is used more.'},
 {t:'sort',q:'Does it usually make RMR higher or lower?',b:['higher','lower'],m:[['more muscle',0],['getting older',1],['a bigger body',0],['eating far too little',1]],y:'Eat far too little and the body saves energy. That is set point theory.'},
 {t:'sim',s:'kinDcn',h:'Rest + moving',b:'<b>DCN</b> = daily caloric need. <b>DCN = RMR × activity factor.</b>'},
 {t:'match',q:'Join the training to its activity factor',m:[['No exercise','1.4'],['About 3 times a week','1.6'],['4 or more times a week','1.8']],y:'Up by 0.2 each time.'},
 {t:'see',h:'Watch me do one',b:'Male, 20 years, 180 cm, 80 kg, trains 3 times a week. RMR = 66.5 + 5H + 13.7W − 6.8A',wk:['66.5 + 900 + 1096 − 136 = 1,926.5','DCN = 1,926.5 × 1.6','= <b>3,082 Cal</b>']},
 {t:'type',q:'Now finish this one: RMR is 1,600 Cal and they train 5 times a week. What is DCN?',wk:['5 times a week → 1.8','1,600 × 1.8 = ?'],a:'#2880',ok:['2880','2,880','2880 Cal'],no:['2560','2240','8000'],y:'1,600 × 1.8 = 2,880 Cal a day.'},
 {t:'type',q:'All u: RMR is 1,400 Cal and they do no exercise. What is DCN?',a:'#1960',ok:['1960','1,960','1960 calories'],no:['1400','2240','2520'],y:'Factor 1.4. 1,400 × 1.4 = 1,960 Cal.'},
 {t:'mc',q:'In the RMR formula, what goes in for H?',a:'height in cm',w:['height in m','hours of sleep'],y:'W is mass in kg and A is age in years.'},
 {t:'sort',q:'Energy in vs energy out: what gets stored?',b:['stored','used up'],m:[['eat 2,600, burn 2,200',0],['eat 2,000, burn 2,300',1],['eat more than ur DCN',0]],y:'Storage = intake − output.'},
 {t:'see',h:'Under-fuelling hurts athletes',b:'<b>Female athlete triad</b>: low energy, periods change or stop, weak bones. It starts with not eating enough. A doctor can help.'},
 {t:'mc',q:'What is the first cause in the female athlete triad?',a:'not enough food energy',w:['too much calcium','too much rest'],y:'Fix the energy first and the rest can recover.'},
 {t:'type',q:'What do u multiply by the activity factor to get DCN?',a:'rmr|resting metabolic rate|bmr',ok:['RMR','resting metabolic rate','rmr'],no:['BMI','height','VO2'],y:'RMR × factor = DCN.'}]},
'14f':{of:'14',t:'Eating + drinking for sport',sum:['Before: high carb, low fat, 2 to 6 hours ahead','Under 90 min = water. Over 90 = sports drink','Carb loading fills up glycogen'],steps:[
 {t:'mc',g:1,q:'Guess: best food a few hours before a game?',a:'pasta',w:['a big burger','a bag of chips']},
 {t:'see',h:'Before the game',b:'<b>2 to 6 hours</b> before: high carb, low fat, some protein. Fat digests slowly.'},
 {t:'sort',q:'Good or bad right before a game?',b:['good','bad'],m:[['rice and chicken',0],['deep fried wings',1],['toast and banana',0],['a huge creamy pizza',1]],y:'Carbs are ready fast. Fat sits in ur stomach.'},
 {t:'see',h:'During: watch the clock',b:'<b>Under 90 min</b>: water.<br><b>Over 90 min</b>: sports drink. It has water, sugar and electrolytes.'},
 {t:'sort',q:'Water or sports drink?',b:['water','sports drink'],m:[['1 hour gym class',0],['3 hour bike race',1],['45 min of basketball',0],['a full marathon',1]],y:'90 minutes is the line.'},
 {t:'mc',q:'Which drink’s main thing is caffeine?',a:'an energy drink',w:['a sports drink','coconut water'],y:'Sports drinks give fuel and salt. Energy drinks give caffeine.'},
 {t:'order',q:'Eat and drink around a race, first to last',o:['High carb meal','Sips of water','Race','Fluids and easy carbs'],y:'After: refill water first, then glycogen.'},
 {t:'see',h:'Carb loading in a week',b:'Fill ur muscles with <b>glycogen</b> before a long race, so u don’t “hit the wall”.',p:'flow-carb-loading',hi:['50 to 55','70','glycogen']},
 {t:'match',q:'When does each part of carb loading happen?',m:[['A week before','carbs 50 to 55%, train normally'],['3 to 4 days before','carbs about 70%, train less'],['The day before','rest']],y:'More carbs, less training, so the glycogen stays.'},
 {t:'mc',q:'Who gets the most from carb loading?',a:'a marathon runner',w:['a 100 m sprinter','a high jumper'],y:'It only helps when stored glycogen could run out.'},
 {t:'type',q:'Carb loading fills ur muscles with which stored fuel?',a:'glycogen',ok:['glycogen','glycogin','muscle glycogen'],no:['glucagon','fat','protein'],y:'Glycogen = stored glucose.'}]},
'15a':{of:'15',t:'6 rules of training',sum:['FITT = frequency, intensity, time, type','Do a bit more, step by step','Use it or lose it'],steps:[
 {t:'mc',g:1,q:'Guess: u run the same 2 km every week for a year. What happens?',a:'u stop improving',w:['u get faster forever','u get slower']},
 {t:'sim',s:'kinOver',h:'Pick a plan',b:'Try all 3. Watch the fitness line.'},
 {t:'see',h:'FITT = the 4 knobs',b:'<b>F</b>requency: how often. <b>I</b>ntensity: how hard.<br><b>T</b>ime: how long. <b>T</b>ype: what kind.'},
 {t:'match',q:'Which part of FITT is it?',m:[['3 days a week','frequency'],['at 70% effort','intensity'],['for 30 minutes','time'],['swimming','type']],y:'How often, how hard, how long, what.'},
 {t:'see',h:'4 more rules',b:'<b>Specificity</b>: train what u want to improve.<br><b>Individual differences</b>: everyone needs their own plan.<br><b>Reversibility</b>: use it or lose it.<br><b>Diminishing returns</b>: fitter = smaller gains.'},
 {t:'match',q:'Which training rule is it?',m:[['Pitchers practise throwing','specificity'],['Summer off, legs get weaker','reversibility'],['A pro gains only 1% all year','diminishing returns'],['Add 2 push-ups every week','progressive overload']],y:'Progressive overload = a bit more than u are used to.'},
 {t:'sort',q:'Reversibility or diminishing returns?',b:['reversibility','diminishing returns'],m:[['broken arm, 6 weeks in a cast',0],['a new runner improves faster than a pro',1],['off-season on the couch',0],['close to ur limit already',1]],y:'One is about stopping. The other is about being near the top.'},
 {t:'mc',q:'A 13-year-old copies a pro’s plan. Which rule is broken?',a:'individual differences',w:['reversibility','specificity'],y:'Age, fitness and goals all change the right plan.'},
 {t:'sort',q:'Is this progressive overload?',b:['yes','no'],m:[['10 kg, then 11 kg, then 12 kg',0],['20 kg every week, all year',1],['2 km now, 20 km tomorrow',1],['1 more minute each week',0]],y:'Small steps, and always a bit more.'},
 {t:'type',q:'What does the I in FITT stand for?',a:'intensity',ok:['intensity','intensety','the intensity'],no:['individual','interval','impulse'],y:'Intensity = how hard.'}]},
'15b':{of:'15',t:'Target heart rate',sum:['Max HR is about 220 − age','Karvonen: (max − resting) × % + resting','Always add resting back at the end'],steps:[
 {t:'mc',g:1,q:'Guess: who has the higher maximum heart rate?',a:'a 15-year-old',w:['a 60-year-old','they are the same']},
 {t:'see',h:'Ur top speed',b:'<b>Max heart rate ≈ 220 − age.</b> It is an estimate, so real people can be a bit off.'},
 {t:'type',q:'About how high is a 40-year-old’s max heart rate, in bpm?',a:'#180',ok:['180','180 bpm','180 beats'],no:['220','260','140'],y:'220 − 40 = 180 bpm.'},
 {t:'sim',s:'kinHr',h:'Between resting and max',b:'Resting is 60, max is 200. Slide to choose how hard.'},
 {t:'see',h:'That is the Karvonen formula',b:'<b>Target = (max − resting) × intensity + resting</b>'},
 {t:'see',h:'Watch me do one',b:'Age 20, resting 60 bpm, intensity 70%.',wk:['Max: 220 − 20 = 200','200 − 60 = 140, then × 0.70 = 98','98 + 60 = <b>158 bpm</b>']},
 {t:'type',q:'Now finish this one: age 30, resting 70 bpm, 50%. What is the target in bpm?',wk:['220 − 30 = 190','(190 − 70) × 0.50 = 60','60 + 70 = ?'],a:'#130',ok:['130','130 bpm','130.0'],no:['60','95','190'],y:'60 + 70 = 130 bpm.'},
 {t:'type',q:'All u: age 25, resting 55 bpm, intensity 80%. What is the target in bpm?',a:'#167',ok:['167','167 bpm','167.0'],no:['112','156','195'],y:'Max 195. (195 − 55) × 0.80 = 112. Then 112 + 55 = 167 bpm.'},
 {t:'mc',q:'Someone got a Karvonen target of 84 bpm for a hard run. What did they forget?',a:'to add resting back',w:['to divide by 2','to use their mass'],y:'A hard run is way over 84. The last step is + resting.'},
 {t:'match',q:'How hard for each energy system?',m:[['Sprints (alactic)','85 to 100%'],['400 m (lactic)','75 to 85%'],['Long run (aerobic)','50 to 75%']],y:'Shorter = harder. Hard work also needs long rests.'},
 {t:'sort',q:'Long rest or short rest between sets?',b:['long rest','short rest'],m:[['max sprints',0],['easy aerobic sets',1],['heavy lifting',0]],y:'Hard efforts need time to refill.'},
 {t:'type',q:'A formula says 220 minus something. What do u subtract?',a:'age|ur age|years',ok:['age','ur age','my age'],no:['resting','mass','height'],y:'Max heart rate drops about 1 beat every year.'}]},
'15c':{of:'15',t:'Ways to train',sum:['Circuit = rotate. Stage = finish one first','Core: stability, strength, then power','Plyometrics only after a strength base'],steps:[
 {t:'mc',g:1,q:'Guess: which one is a “jump” workout?',a:'plyometrics',w:['yoga','circuit']},
 {t:'see',h:'Plan the whole year',b:'<b>Periodization</b> = plan the year to peak at the big event and not burn out. <b>Macro</b> cycle: a year. <b>Meso</b>: weeks to months.',svg:year},
 {t:'mc',q:'Why not train at 100% all year?',a:'u burn out before the big event',w:['u get too tall','the rules don’t allow it'],y:'Periodization saves ur best for the right day.'},
 {t:'see',h:'Circuit or stage?',b:'<b>Circuit</b>: change station every time. <b>Stage</b>: finish all sets of one first.',svg:circ},
 {t:'sort',q:'Circuit or stage training?',b:['circuit','stage'],m:[['squat, push-up, plank, repeat',0],['3 sets of squats, then 3 of push-ups',1],['new station every minute',0],['all ur bench sets first',1]],y:'Circuit goes around in a circle.'},
 {t:'order',q:'Build ur core in the right order',o:['Stability','Strength','Power'],y:'Hold it still, make it strong, then make it fast.'},
 {t:'order',q:'Build ur cardio in the right order',o:['Base: easy and long','Intervals: hard, rest, hard','Sport-specific work'],y:'Base first, or the hard work hurts u.'},
 {t:'match',q:'Which training method is it?',m:[['Box jumps','plyometrics'],['Ladder drills','speed, agility, quickness'],['Holding a stretch','flexibility'],['Bench press','resistance']],y:'Plyometrics = stretch, then explode.'},
 {t:'sort',q:'Static or dynamic?',b:['static','dynamic'],m:[['holding a toe touch',0],['leg swings',1],['standing on 1 foot',0],['walking on a beam',1]],y:'Static = still. Dynamic = moving.'},
 {t:'mc',q:'What must a new athlete have before doing plyometrics?',a:'a strength base',w:['new shoes','a personal coach'],y:'Landing puts big forces on muscles and joints.'},
 {t:'type',q:'Planning a year so u peak at the right time is called...',a:'periodization|periodisation|periodi*',ok:['periodization','periodisation','periodizing'],no:['plyometrics','progression','intervals'],y:'The year is split into periods.'}]},
'15d':{of:'15',t:'Heat, height + dirty air',sum:['4 ways to lose heat, sweat is one','Conduction = touch. Convection = moving air','Up high there is less oxygen'],steps:[
 {t:'mc',g:1,q:'Guess: which is more dangerous for ur core temperature?',a:'5 °C too hot',w:['5 °C too cold','they are the same']},
 {t:'see',h:'4 ways heat gets out',b:'<b>Radiation</b>, <b>conduction</b>, <b>convection</b>, <b>evaporation</b>. Find them.',p:'heat-loss',hi:['Radiation','Convection (moving air)','Evaporation (sweat)','Conduction (touching the ground)']},
 {t:'label',q:'Tap the 4 ways a body loses heat',p:'heat-loss',a:['Radiation','Evaporation (sweat)','Convection (moving air)','Conduction (touching the ground)'],y:'ConDuction = Direct touch. Convection = current.'},
 {t:'match',q:'Which kind of heat loss is it?',m:[['Sitting on a cold bench','conduction'],['Wind on ur skin','convection'],['Sweat drying','evaporation'],['Heat leaving to cooler air','radiation']],y:'Touch, wind, sweat, and just glowing heat away.'},
 {t:'mc',q:'Why is a humid day so hard for athletes?',a:'sweat can’t dry well',w:['there is no wind','the sun is closer'],y:'No drying = no cooling, so ur core heats up.'},
 {t:'see',h:'Hot is riskier than cold',b:'Ur core can survive a drop of about <b>10 °C</b>, but a rise of only about <b>5 °C</b>.'},
 {t:'see',h:'Up in the mountains',b:'Air pressure is lower, so <b>less oxygen</b> gets into ur blood. Ur body answers by making more red blood cells.'},
 {t:'order',q:'What happens when u live up high for weeks?',o:['Less oxygen in the blood','Kidneys release more EPO','More red blood cells','More oxygen gets carried'],y:'That is why athletes live high.'},
 {t:'mc',q:'“Live high, train ___.” Which word fits?',a:'low',w:['high','slow'],y:'Down low there is enough oxygen to train hard.'},
 {t:'mc',q:'Why does smog hurt runners more than people walking?',a:'they breathe much more air',w:['they sweat more','they look down'],y:'Up to 10 times more. Check the air quality index first.'},
 {t:'type',q:'Heat moves from ur hand to a cold metal bar by touching it. What is this called?',a:'conduction',ok:['conduction','conducktion','by conduction'],no:['convection','radiation','evaporation'],y:'Conduction = contact.'}]},
'15e':{of:'15',t:'Testing ur fitness',sum:['Goals, then tests, then the plan','Health fitness vs skill fitness','3 ways to measure body fat, none are perfect'],steps:[
 {t:'mc',g:1,q:'Guess: what does a beep test measure?',a:'cardio',w:['balance','strength']},
 {t:'order',q:'Build a fitness program in order',o:['Talk and set goals','Do fitness tests','Make the exercise plan'],y:'U can’t plan before u know the goal and the start.'},
 {t:'sort',q:'Health-related or skill-related fitness?',b:['health','skill'],m:[['cardio',0],['reaction time',1],['flexibility',0],['agility',1],['muscular endurance',0]],y:'Health = everyone needs it. Skill = helps in sport.'},
 {t:'match',q:'What does each fitness test measure?',m:[['Sit and reach','flexibility'],['Beep test','cardio'],['Vertical jump','power'],['Stork stand','balance'],['Ruler drop','reaction time']],y:'Look at what the body does in the test.'},
 {t:'match',q:'Skill tests: what does each measure?',m:[['Illinois test','agility'],['20-yard dash','speed'],['Wall toss','coordination']],y:'Illinois has turns around cones, so it is agility.'},
 {t:'see',h:'Body fat: 3 tools',b:'<b>Calipers</b> pinch skin folds. <b>Underwater weighing</b>: fat floats. <b>Bioelectrical impedance</b>: a tiny current, and fat slows it.'},
 {t:'sort',q:'Which body fat tool is it?',b:['calipers','underwater','impedance'],m:[['cheap, needs practice',0],['needs a tank, most accurate',1],['done in under a minute',2],['drinking water changes it',2]],y:'Underwater is about ±1.5%. The other 2 are about ±3%.'},
 {t:'see',h:'Where calipers pinch',b:'The 3-spot test uses different spots for men and women.',p:'skinfold-sites',hi:['Chest','Abdomen','Suprailiac (above hip bone)','Thigh','Triceps']},
 {t:'sort',q:'3-spot skinfold: men’s test only, women’s only, or both?',b:['men','women','both'],m:[['chest',0],['triceps',1],['abdomen',0],['above the hip bone',1],['thigh',2]],y:'Thigh is in both.'},
 {t:'mc',q:'Why use these tools and not just BMI?',a:'they try to tell fat from muscle',w:['they are free','they never make errors'],y:'BMI only knows mass and height.'},
 {t:'order',q:'The first 3 of the 5 A’s in CSEP-PATH',o:['Ask','Assess','Advise'],y:'All 5: Ask, Assess, Advise, Agree, Assist.'},
 {t:'type',q:'The sit and reach test measures ur...',a:'flexibility|flexible|range of motion',ok:['flexibility','flexability','flexibilty'],no:['strength','agility','balance'],y:'How far can u reach past ur toes?'}]},
'16a':{t:'Helpers from food',sum:['Ergogenic = makes more work','Most food supplements only help if u are low','Creatine = short bursts. Caffeine = alertness'],steps:[
 {t:'mc',g:1,q:'Guess: which of these can help performance?',a:'all of them',w:['only coffee','only better shoes']},
 {t:'see',h:'What “ergogenic” means',b:'<b>Ergo</b> = work. <b>Genic</b> = making. An <b>ergogenic aid</b> is anything meant to boost performance. Some are legal, some are banned.'},
 {t:'see',h:'4 types',b:'Food, drugs, body tricks and tech.',p:'flow-ergogenic',hi:['Nutritional','Pharmacological','Physiological','Technological']},
 {t:'match',q:'Which type of ergogenic aid is it?',m:[['Protein powder','nutritional'],['Steroids','pharmacological'],['Blood doping','physiological'],['Carbon fibre shoes','technological']],y:'Food, drug, body, tech.'},
 {t:'see',h:'Creatine + caffeine',b:'<b>Creatine</b>: more phosphocreatine for short bursts.<br><b>Caffeine</b>: more alert, less tired. Too much = shaky and bad sleep.'},
 {t:'sort',q:'Creatine or caffeine?',b:['creatine','caffeine'],m:[['repeated heavy lifts',0],['feeling awake',1],['refills ATP fast',0],['bad sleep that night',1]],y:'Creatine feeds the ATP-PC system.'},
 {t:'see',h:'Vitamins, protein, carnitine',b:'<b>Vitamins</b> help only if u are low.<br><b>Extra protein</b> doesn’t become extra muscle.<br><b>Carnitine</b> as a fat burner: research says no.'},
 {t:'sort',q:'True or myth?',b:['true','myth'],m:[['vitamins help if u are low in them',0],['more protein always = more muscle',1],['creatine helps short bursts',0],['carnitine melts fat',1]],y:'Claims on the tub are not the same as research.'},
 {t:'mc',q:'What does ur body do with way too much protein?',a:'burns it or stores it',w:['turns all of it into muscle','saves it as protein for later'],y:'Muscle needs training. Extra protein also makes u lose more water.'},
 {t:'mc',q:'Who would creatine help least?',a:'a marathon runner',w:['a weightlifter','a 60 m sprinter'],y:'It helps in bursts of about 10 seconds, not hours.'},
 {t:'type',q:'Which supplement raises ur phosphocreatine for short bursts?',a:'creatine|creatine monohydrate|creatin',ok:['creatine','creatin','creatine monohydrate'],no:['caffeine','carnitine','protein'],y:'The name is hiding in phosphoCREATINE.'}]},
'16b':{t:'Drugs, blood + tech',sum:['EPO: more red blood cells, thicker blood','Blood doping = blood back in. EPO = a drug','WADA keeps the banned list'],steps:[
 {t:'mc',g:1,q:'Guess: what would help a cyclist the most?',a:'blood that carries more oxygen',w:['bigger arms','thinner hair']},
 {t:'sim',s:'kinEpo',h:'How EPO works',b:'Ur kidneys make <b>EPO</b> naturally. Tap the chain in order.'},
 {t:'mc',q:'Why is EPO dangerous?',a:'it makes blood thicker',w:['it makes bones softer','it stops ur sweat'],y:'Thick blood is hard to pump, and can form clots.'},
 {t:'see',h:'Blood doping is not a drug',b:'<b>Blood doping</b>: take out ur blood, save it, put it back before the race. EPO is a <b>drug</b>. Both give more red blood cells.'},
 {t:'sort',q:'EPO or blood doping?',b:['EPO','blood doping'],m:[['a hormone from the kidneys',0],['blood put back in by IV',1],['tells the marrow to make cells',0],['uses a bag of saved blood',1]],y:'One is pharmacological, one is physiological.'},
 {t:'see',h:'Muscle drugs',b:'<b>Anabolic steroids</b> = lab-made testosterone. Harm the liver and heart. <b>HGH</b> = growth hormone. Can grow organs, hands and feet.'},
 {t:'match',q:'Which harm goes with which drug?',m:[['Steroids','liver damage, aggression'],['HGH','big hands, feet, organs'],['EPO','blood clots'],['Pain-maskers','the injury gets worse']],y:'Pain is a warning. Hiding it doesn’t fix it.'},
 {t:'sort',q:'Is it for muscle, oxygen, or hiding a drug?',b:['muscle','oxygen','hiding'],m:[['steroids',0],['EPO',1],['diuretics',2],['HGH',0],['blood doping',1]],y:'Diuretics water down ur pee. This is called masking.'},
 {t:'see',h:'Who makes the rules?',b:'<b>WADA</b>, the World Anti-Doping Agency, keeps the banned list. Tech gets banned too, like some full-body swimsuits after 2009.'},
 {t:'sort',q:'Allowed or banned in Olympic sport?',b:['allowed','banned'],m:[['a sports drink',0],['EPO',1],['light running shoes',0],['blood doping',1],['steroids',1]],y:'Shoes have rules too, but light ones are fine.'},
 {t:'match',q:'Why do athletes take the risk?',m:[['Wants bigger muscles','appearance'],['Hurt before finals','injury'],['Too much pressure','stress'],['“I wasn’t born fast”','genetics']],y:'The 5th reason: trying to reach their full potential.'},
 {t:'type',q:'Which hormone tells ur bone marrow to make more red blood cells?',a:'epo|erythropoietin|erythropoetin',ok:['EPO','erythropoietin','erythropoiten'],no:['HGH','insulin','testosterone'],y:'Ur kidneys make it, and it rises when u live up high.'}]}
}})}
