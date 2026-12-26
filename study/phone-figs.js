/* phones only: hand layouts for drawings that are still too wide after phone.js. same drawing, same words: parts are moved closer or under each other, letters keep their size.
 found by aria-label + how many words are in it, so a changed drawing falls back to phone.js. load this right before phone.js. data-mp tells phone-math.js to leave these alone
 F['label#texts']={P,T,A}
 P: [x0,y0,x1,y1, dx,dy, kx,ky, minW] everything whose middle is in the box moves by dx,dy and gets kx,ky as wide,tall (measured from x0,y0). first match wins. only 4 numbers = left out (old arrows). minW: only things at least that wide
 T: words:[dx,dy,w] nudge one label, w = go on more lines when wider than w
 A: [[x,y,x,y..],colour,1] new line in new coordinates, 1 = no arrow head */
(()=>{if(!matchMedia('(max-width:700px)').matches)return;
const K='#111',R='#b3261e',G='#2e7d4f',O='#a8741a',Y='#777',B='#2456a6';
/* boxes [x0,x1] in a row -> one column around cx */
const col=(X,y0,y1,cx,gap=28)=>({P:X.map(([a,b],i)=>[a-3,y0,b+3,y1,cx-(a+b)/2,i*(y1-y0+gap)-y0]),A:X.slice(1).map((_,i)=>[[cx,i*(y1-y0+gap)+y1-y0+2,cx,(i+1)*(y1-y0+gap)-2],K])});
/* squeeze a row to k of its width around c */
const mid=(y0,y1,c,k)=>[0,y0,700,y1,c*(1-k),0,k];
const all=(k,T)=>({P:[[0,0,700,999,0,0,k]],T});
const cyc=col([[4,126],[143,266],[281,404],[420,543],[559,682]],12,72,64),prod=col([[8,121],[144,257],[281,394],[418,531],[555,668]],20,75,64),eco=col([[18,155],[183,320],[350,486],[515,652]],20,80,175);
const F={
'input, process, output and storage#10':{P:[[0,30,200,110,90,-40],[245,0,445,195,-165,67],[540,30,690,110,-420,222]],A:[[[180,59,180,85],K],[[277,135,318,135,318,290,254,290],K]]},
'a home network#9':{P:[[0,0,225,190,-15,0],[226,50,345,140,-15,0],[395,50,495,140,-175,85],[528,0,690,190,-335,185]],A:[[[270,121,270,153],K,1],[[270,205,270,232],K,1]]},
'a fake email with 5 clues#11':{P:[[200,100,260,110,-50,55,.81,1.72],[441,18,690,46,-410,24],[441,46,690,74,-410,50],[441,74,690,102,-410,76],[441,102,690,130,-410,128],[441,158,690,186,-410,126],[0,18,441,46,-20,0],[0,46,441,74,-20,26],[0,74,441,102,-20,52],[0,102,441,130,-20,78],[0,130,441,158,-20,76],[0,158,441,186,-20,102]]},
'a flowchart with one decision#8':{P:[[205,136,250,152,-135,0],[465,136,505,152,-207,0],[40,190,255,240,-46,0,.8],[440,190,655,240,-241,0,.8],[240,0,452,290,-144,0,.8]],A:[[[112,158,78,158,78,192],K],[[248,158,282,158,282,192],K],[[78,232,78,262,128,262],K],[[282,232,282,262,232,262],K]]},
'a function takes values in and gives one back#6':{P:[[10,20,170,90,90,-31],[262,0,440,99,-165,70],[530,20,680,90,-420,170]],A:[[[180,52,180,84],K],[[180,167,180,198],K]]},
'a list with index numbers from 0#9':{P:[[380,0,690,110,-280,105],[0,0,380,110,0,0]]},
'the design cycle#11':{P:[...cyc.P,[300,110,520,130,-179,115]],A:[...cyc.A,[[128,382,160,382,160,118,130,118],K]]},
'Flowchart of if mark is at least 50 then print pass, else print try again#6':{P:[[415,20,450,45,-372,120],[415,100,450,120,-131,46],[40,30,200,100,60,-48],[242,25,418,115,-150,42],[510,0,690,48,-505,187],[510,90,690,140,-315,97]],A:[[[180,46,180,68],K],[[95,112,85,112,85,193],K],[[265,112,275,112,275,193],K]]},
'Flowchart of a loop that runs while i is less than 3#8':{P:[[330,15,480,38,-338,41],[355,40,400,60,-264,98],[285,112,320,132,0,30],[15,40,145,90,100,-45],[186,20,350,112,-88,38],[410,40,570,92,-405,135],[410,112,570,155,-215,62]],A:[[[180,42,180,60],K],[[102,104,85,104,85,178],K],[[30,178,30,80,143,80],K],[[257,104,275,104,275,178],K]]},
'List marks with 70, 85, 62, 91, 85 and index 0 to 4#20':{P:[[0,0,124,120,0,0],[552,0,690,120,-275,82],[124,0,552,120,0,0,.6]]},
'Linear search for 2 checks 7, 4, 9 and finds 2 at index 3#15':{P:[[0,0,142,120,0,0],[142,0,690,120,-4,0,.68]]},
'Function area takes 4 and 5 and returns 20#7':{P:[[50,20,145,75,245,-20],[225,0,465,115,0,60],[540,20,640,75,-243,172]],A:[[[345,52,345,72],K],[[345,169,345,190],K]]},
'Flowchart: input n, is n % 2 equal 0, show even or odd#8':{P:[[435,24,470,42,-390,167],[362,97,395,118,-83,93],[655,75,690,100,-495,234],[15,25,105,70,120,-30],[126,25,252,70,-10,30],[284,8,428,90,-176,112],[478,20,625,72,-465,202],[478,100,625,148,-275,126]],A:[[[180,37,180,57],K],[[180,99,180,120],K],[[110,160,85,160,85,229],K],[[250,160,275,160,275,229],K],[[85,271,85,321,160,321],K],[[275,271,275,321,200,321],K]]},
'Gantt chart: plan days 1 to 2, design 3 to 5, code 6 to 9, pictures 6 to 7, test 10 to 11#16':{P:[[0,0,165,190,0,0],[165,0,690,190,0,0,.5]]},
'Input devices, then CPU, RAM and SSD on the motherboard, then output devices#12':{P:[[30,55,190,130,236,-62],[236,0,460,185,0,75],[500,55,660,130,-234,210]],A:[[[346,63,346,83],K],[[346,250,346,270],K]]},
'Compiler: all code to machine code then run. Interpreter: one line, run, next line#8':{P:[[0,20,160,55,-10,-25],[165,14,320,62,-157,8],[340,14,495,62,-332,75],[515,14,670,62,-507,142],[0,85,160,120,170,-91],[165,78,320,127,23,-57],[340,78,495,127,-152,10],[515,78,670,127,-327,77]],A:[[[85,68,85,90],K],[[85,135,85,157],K],[[265,68,265,90],K],[[265,135,265,157],K],[[339,180,354,180,354,46,341,46],Y]]},
'Folder tree: School has Math and Code, Code has v1 and game.py#6':all(.67),
'a list with 5 boxes and their index numbers from 0 to 4#12':{P:[[150,88,600,125,-102,0],[0,0,112,90,0,0],[112,0,690,90,-10,0,.72]]},
'a class diagram with Pet on top and Cat and Dog under it, joined by an arrow that points up to Pet#13':{P:[[245,0,580,157,-210,0],[85,190,265,260,-85,0,.8],[415,190,595,260,-190,0,.8],[300,220,380,245,-155,0]],A:[[[130,154,130,168],K,1],[[72,196,72,168,297,168,297,196],K,1]]},
'binary search for 44 in 9 sorted numbers, first looking at index 4 and then at index 6#27':{P:[[420,170,650,192,-262,0],[0,0,62,200,0,0],[62,0,690,200,0,0,.52]],T:{'found it':[-24,0]}},
'three curves, n squared goes up very fast, n is a straight line, log n stays almost flat#5':all(.62,{'n²: slow sorts':[16,0]}),
'fact(4) calls fact(3), then fact(2), then fact(1), and the answers go back up: 1, 2, 6, 24#15':{P:[[550,40,690,70,-275,-45],[550,155,690,190,-275,24],[0,90,65,125,-17,0],[65,0,300,215,-30,0,.75],[301,0,410,215,-110,0],[410,0,550,215,-133,0]]},
'merge sort of 6 3 8 1: cut into halves until each has one item, then join them in order#25':{P:[[530,0,690,330,-318,-32],[90,0,530,330,0,0,.8]]},
'a tree of calls: fib(4) calls fib(3) and fib(2), and so on. fib(2) shows up two times#10':{P:[[350,205,600,232,-290,32],[0,0,690,240,0,0,.62]]},
'a Gantt chart: a bar for each task shows on which days it happens#14':{P:[[0,0,170,215,0,0],[170,0,690,215,-26,0,.5]]},
'a line called main with dots for commits. A branch leaves it, gets two commits and joins again at the merge#5':all(.66,{main:[-6,0]}),
'four boxes in a row: make it, ship it, use it, throw away, with what each one costs the planet#9':{P:[...eco.P,[100,95,600,120,-165,255]],A:eco.A,T:{'Repair, reuse and recycle: send it back to an earlier step':[0,0,260]}},
'Greenhouse effect: sunlight in, heat partly sent back#5':all(.7,{'2 heat sent back':[5,-3,80],'3 some heat out':[-134,0]}),
'pH scale from 0 to 10 with acid rain near 4 and normal rain near 5.6#16':all(.56,{sea:[19,0],'pure water':[-6,0]}),
'Three ways a contaminant gets into the body: breathing, eating or drinking, skin#6':{P:[[0,0,192,60,112,0],[309,0,352,200,-290,0],[465,15,690,60,-345,45],[465,95,690,150,-345,10]],A:[[[122,20,64,32],R],[[122,72,64,46],G],[[122,118,78,112],O]]},
'Food chain: water 0.0001 ppm, plankton 0.01, small fish 0.05, big fish 0.5, bird 2.5 ppm#10':{P:[[0,0,390,195,0,0],[417,0,530,195,-134,175],[556,0,690,195,-400,175]],A:[[[336,186,336,232],K],[[281,310,260,310],K]]},
'Air Quality Health Index: 1 to 3 low, 4 to 6 medium, 7 to 10 high, over 10 very high#12':{P:[[345,0,690,90,-336,76],[0,0,345,90,0,0]]},
'Cross section of a landfill with cover, garbage, drain pipe, liner, clay and gas pipe#6':all(.42),
'Waste pyramid from refuse at the top to landfill at the bottom#6':{P:[mid(0,36,330,.616),mid(36,68,330,.67),mid(68,100,330,.75),mid(100,132,330,.85),mid(132,164,330,.87),mid(164,210,330,.95)]},
'Bars: nuclear 51%, hydro 24%, gas 16%, wind 8%, solar and wood 1%#10':{P:[[0,0,166,170,0,0],[166,0,690,170,0,0,.46]]},
'House losing heat: roof 25%, walls 20%, windows 25%, floor 10%, air leaks 20%#5':{P:[[-80,-20,56,250,0,0],[56,-20,700,250,0,0,.62]]},
'energy pyramid#8':all(.56),
'photosynthesis and respiration loop#9':{P:[[280,55,410,80,-313,104],[280,125,410,165,-88,29],[0,0,268,150,0,0],[425,55,690,205,-400,140]],A:[[[95,143,95,197],G],[[195,197,195,143],R]]},
'carbon cycle#11':all(.56,{photosynthesis:[-20,0],'millions of years':[14,-4,80],burning:[8,0]}),
'succession from bare rock to forest#8':{P:[[334,75,354,105],[354,0,690,180,-336,190],[0,0,334,180,0,0]],A:[[[262,180,262,197,92,197,92,244],K]]},
'greenhouse effect#6':all(.62,{'heat sent back down':[2,-8,80],'light in':[-8,0],'greenhouse gases':[-26,0],'some heat gets out':[5,0]}),
'four atomic models#12':{P:[[320,55,380,80],[340,0,690,180,-340,190],[0,0,340,180,0,0]],A:[[[260,176,260,188,90,188,90,210],K]]},
'gold foil experiment#5':{P:[[0,0,190,40,-46,0],[0,70,130,115,0,0],[130,0,700,198,0,0,.38]],T:{'a few bend':[2,-13]}},
'the first 20 elements#52':{P:[[315,155,430,185,-300,48],[430,155,535,185,-328,48],[535,155,690,185,-345,48],[440,0,690,155,-345,0],[0,0,440,200,0,0]]},
'life cycle of a product#11':{P:[...prod.P,[200,115,500,140,-72,50]],A:[...prod.A,[[123,360,155,360,155,28,123,28],G]],T:{'recycle: skip the mining step':[-48,0,110]}},
'parts of the Sun#5':{P:[[255,55,300,70],[240,126,264,146],[310,12,690,38,-133,-8],[310,48,690,76,-133,1],[310,95,690,125,-133,0],[310,135,690,165,-133,-8],[60,0,275,214,-72,8,.75,.75]],A:[[[145,36,176,24],Y,1],[[113,58,176,60],Y,1],[[143,93,176,105],Y,1],[[88,105,176,137],Y,1]],T:{'solar flare or prominence: a huge burst or loop of hot gas':[0,0,205],'sunspot: a cooler, darker patch':[0,0,205],'core: about 15 million °C, where fusion happens':[0,0,205]}},
'planets in order (sizes and gaps not to scale)#16':{P:[[290,0,690,150,-275,150,.9],[0,0,290,150,0,0]]},
'the seasons#7':{P:[[300,60,400,130,-138,0,.48,1,400],[60,40,135,140,-30,0],[560,40,640,140,-290,0],[300,60,400,130,-161,0],[0,165,300,210,-54,0],[440,165,690,210,-272,0]],T:{'June: north tilts to the Sun':[0,0,120],'December: north tilts away':[0,0,120],'summer in Canada':[0,17],'winter in Canada':[0,17]}},
'phases of the Moon#16':{P:[[345,0,690,120,-340,124],[0,0,345,120,0,0]]},
'solar and lunar eclipse#8':{P:[[125,80,390,106,-46,0],[125,182,390,208,-46,0],[30,0,125,210,-38,0],[125,0,335,210,-38,0,.48],[425,20,524,100,-195,0,.7],[380,0,425,75,-188,0],[525,0,590,80,-236,0],[440,125,575,185,-203,0,.7],[390,105,455,180,-195,0],[565,110,620,180,-246,0]]},
'timeline of the universe#15':{P:[62,202,342,482,622].flatMap((c,i)=>[[c-12,18,c+12,42,20-c,i*66],[c-60,44,c+60,110,112-c,i*66-38]]),A:[0,1,2,3].map(i=>[[20,42+i*66,20,84+i*66],K])},
'a slice of a leaf#5':{P:[[145,0,690,170,0,0,.6]],T:{'palisade cells: most photosynthesis':[0,-6,140]}},
'the 4 types of reactions#36':{P:[0,1,2,3].flatMap(i=>[[0,4+i*38,190,42+i*38,0,i*24],[190,4+i*38,690,42+i*38,-190,24+i*24]])},
'the pH scale from 0 to 14#25':all(.53,{'battery acid':[6,16],'baking soda':[0,16],soap:[4,0]}),
'a convection current#6':all(.75,{'cool air sinks':[-7,0]}),
'the greenhouse effect#7':all(.62,{'some heat escapes to space':[0,-4,115],'heat (infrared)':[0,-8,60],'heat sent back':[4,0]}),
'ray diagram#6':all(.68),
'folders inside folders#10':all(.85),
'ray diagram#4':all(.82),
'a CRC card for a Cart class with its jobs on the left and the classes it works with on the right#7':all(.85),
'a 2 by 3 grid with row and column numbers, row 1 column 2 is coloured#12':{P:[[440,50,690,120,-50,0],[0,0,440,140,0,0]]},
'four points A, B, C, D joined by lines with numbers. The shortest way from A to D goes through C and B#10':all(.76,{'Shortest way from A to D: A, C, B, D = 2 + 1 + 5 = 8':[0,0,230]}),
'two states, locked and open. A coin goes from locked to open. A push goes from open to locked#4':{P:[[436,0,690,160,-100,0],[0,0,212,160,0,0],[212,0,436,160,0,0,.55]]},
'CO2 from 317 ppm in 1960 to 414 ppm in 2020#16':{P:[[0,0,152,230,0,0],[152,0,690,230,0,0,.62]]},
'graph of carbon dioxide in the air from 1850#11':{P:[[0,0,66,260,0,0],[66,0,690,260,0,0,.54]]},
'carbon dioxide in the air since 1960#10':{P:[[0,0,186,240,0,0],[186,0,690,240,0,0,.74]]},
'where the meters go#6':{P:[[495,80,690,125,-200,105],[0,0,172,200,0,0],[172,0,690,200,0,0,.75]]}
};
F['the ice feedback loop#5']={P:[[280,85,400,110,-173,75],[258,8,430,60,-173,0],[60,72,245,122,-68,28],[445,72,620,122,-269,28],[258,138,430,185,-173,58]],T:{'round and round':[0,-10,70]},A:[[[215,56,250,101],K],[[250,146,215,193],K],[[130,193,92,147],K],[[92,102,130,57],K]]};
/* the results go under the words they belong to */
F['Non-disjunction#5']={P:[[370,30,435,150],[436,30,690,150,-184,21],[0,0,370,166,0,0]]};
F['the electromagnetic spectrum#10']={P:[[0,0,250,22,-16,0],[440,0,690,22,-506,94],[391,0,690,92,-392,98,.9],[0,0,391,92,-16,0,.9]]};
const NS='http://www.w3.org/2000/svg',mk=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e},f1=v=>Math.round(v*10)/10;
const line=(p,c,plain)=>{const g=mk('g',{}),n=p.length;let[x,y,a,b]=[p[n-2],p[n-1],p[n-4],p[n-3]];const d=Math.hypot(x-a,y-b)||1,u=(x-a)/d,v=(y-b)/d,q=p.slice();if(!plain){q[n-2]=x-u*8;q[n-1]=y-v*8}
 g.append(mk('path',{d:'M'+q.reduce((s,z,i)=>s+(i?(i%2?' ':'L'):'')+f1(z),''),stroke:c,'stroke-width':2.2,fill:'none'}));if(!plain)g.append(mk('path',{d:`M${f1(x)} ${f1(y)}L${f1(x-u*10-v*5)} ${f1(y-v*10+u*5)}L${f1(x-u*10+v*5)} ${f1(y-v*10-u*5)}z`,fill:c}));return g};
/* move one thing. letters, circles + arrow heads keep their shape, the rest gets narrower */
const move=(e,b,p)=>{const[x0,y0,,,dx,dy,kx=1,ky=1]=p,n=e.tagName,X=x=>x0+dx+(x-x0)*kx,Yy=y=>y0+dy+(y-y0)*ky,num=a=>parseFloat(e.getAttribute(a))||0,set=(a,v)=>e.setAttribute(a,f1(v));
 const shift=(cx,cy)=>{const g=mk('g',{transform:`translate(${f1(X(cx)-cx)} ${f1(Yy(cy)-cy)})`});g.append(e);return g};
 if(n=='text')return e.getAttribute('transform')?shift(b.x+b.width/2,b.y+b.height/2):shift(num('x'),num('y'));
 if(kx==1&&ky==1)return shift(0,0);
 if(kx==ky){const g=mk('g',{transform:`translate(${f1(X(0))} ${f1(Yy(0))}) scale(${kx})`});g.append(e);return g}
 if(e.getAttribute('transform')||n=='g'||n=='circle'||(n=='ellipse'&&b.width<100)||(n!='rect'&&b.width<16&&b.height<16&&/z\s*$/i.test(e.getAttribute('d')||'z')&&n!='line'))return shift(b.x+b.width/2,b.y+b.height/2);
 if(n=='rect'){const x=num('x'),y=num('y');set('width',num('width')*kx);set('height',num('height')*ky);set('x',X(x));set('y',Yy(y));return e}
 if(n=='ellipse'){set('cx',X(num('cx')));set('cy',Yy(num('cy')));set('rx',num('rx')*kx);set('ry',num('ry')*ky);return e}
 if(n=='line'){for(const a of['x1','x2'])set(a,X(num(a)));for(const a of['y1','y2'])set(a,Yy(num(a)));return e}
 if(n=='polyline'||n=='polygon'){e.setAttribute('points',(e.getAttribute('points').match(/-?[\d.]+/g)||[]).map((v,i)=>f1(i%2?Yy(+v):X(+v))).join(' '));return e}
 const d=e.getAttribute('d')||'';if(n=='path'&&!/[a-y]/.test(d)){e.setAttribute('d',d.replace(/([A-Z])([^A-Zz]*)/g,(m,c,r)=>{const v=(r.match(/-?\d*\.?\d+(?:e-?\d+)?/g)||[]).map(Number);return c+v.map((z,i)=>{if(c=='H')return f1(X(z));if(c=='V')return f1(Yy(z));if(c=='A'){const j=i%7;return j==0?f1(z*kx):j==1?f1(z*ky):j==5?f1(X(z)):j==6?f1(Yy(z)):z}return f1(i%2?Yy(z):X(z))}).join(' ')}));return e}
 const g=mk('g',{transform:`matrix(${kx} 0 0 ${ky} ${f1(X(0))} ${f1(Yy(0))})`});g.append(e);return g};
/* a long label on more lines */
const wrap=(t,w)=>{const L=t.getComputedTextLength();if(!w||L<=w)return;const s=t.textContent,W=s.split(' '),fs=parseFloat(getComputedStyle(t).fontSize),x=t.getAttribute('x'),max=s.length/Math.ceil(L/w)+3;const o=[];let c='';for(const m of W){if(c&&(c+' '+m).length>max){o.push(c);c=m}else c=c?c+' '+m:m}o.push(c);t.textContent='';o.forEach((l,i)=>{const n=mk('tspan',i?{x,dy:f1(fs*1.15)}:{x});n.textContent=l;t.append(n)})};
const lay=(svg,S)=>{const C=svg.children,E=[...(C.length==1&&C[0].tagName=='g'&&/^translate\([^)]*\)$/.test(C[0].getAttribute('transform')||'')?C[0]:svg).children].filter(e=>!/^(style|defs|title|desc|clipPath)$/.test(e.tagName)&&(e.tagName!='text'||e.textContent.trim())),it=E.map(e=>{let b=e.getBBox();return{e,b,cx:b.x+b.width/2,cy:b.y+b.height/2}});
 const pick=it.map(o=>S.P.find(p=>o.cx>=p[0]&&o.cx<=p[2]&&o.cy>=p[1]&&o.cy<=p[3]&&(!p[8]||o.b.width>=p[8])));
 /* never lose a word: then phone.js does this picture */
 if(it.some((o,i)=>o.e.tagName=='text'&&(!pick[i]||pick[i].length<5)))return false;
 const g=mk('g',{});it.forEach((o,i)=>{const p=pick[i];if(!p||p.length<5){o.e.remove();return}const T=o.e.tagName=='text'&&S.T&&S.T[o.e.textContent];const m=move(o.e,o.b,T?[...p.slice(0,4),p[4]+T[0],p[5]+T[1],...p.slice(6)]:p);g.append(m);if(T)o.w=T[2]});E.length&&[...svg.children].forEach(e=>!/^(style|defs|title|desc|clipPath)$/.test(e.tagName)&&e.remove());svg.append(g);it.forEach(o=>o.w&&wrap(o.e,o.w));(S.A||[]).forEach(a=>g.prepend(line(...a)));
 const b=g.getBBox(),W=Math.max(340,b.width+12),fs=Math.min(...[...svg.querySelectorAll('text')].map(t=>parseFloat(getComputedStyle(t).fontSize)));svg.setAttribute('viewBox',[b.x-(W-b.width)/2,b.y-6,W,b.height+12].map(f1).join(' '));svg.removeAttribute('width');svg.removeAttribute('height');svg.dataset.fs=fs/W;svg.dataset.ph='hand';svg.dataset.mp='';return true};
const go=()=>document.querySelectorAll('.mt.sp2 .mt-b figure svg[aria-label]:not([data-ph]):not([data-pf])').forEach(s=>{s.dataset.pf='';const S=F[s.getAttribute('aria-label')+'#'+s.querySelectorAll('text').length],A=(s.closest('figure')||s.parentElement).clientWidth;if(!S||!A||A>470)return;const old=s.innerHTML,vb=s.getAttribute('viewBox');try{if(!lay(s,S)){s.innerHTML=old;s.setAttribute('viewBox',vb)}}catch(e){s.innerHTML=old;s.setAttribute('viewBox',vb);delete s.dataset.ph}});
/* code: a line that is too long goes on under itself, so the spaces at the start still show what is inside what */
const code=()=>document.querySelectorAll('.mt.sp2 .mt-b pre:not([data-pf])').forEach(p=>{if(!p.clientWidth)return;p.dataset.pf='';if(p.children.length)return;const L=p.textContent.replace(/\n$/,'').split('\n');p.textContent='';for(const l of L){const n=l.match(/^ */)[0].length,s=document.createElement('span');s.style.cssText=`display:block;padding-left:${n+2}ch;text-indent:-2ch;white-space:pre-wrap;overflow-wrap:anywhere;min-height:1lh;font-family:inherit!important`;s.textContent=l.slice(n);p.append(s)}});
new MutationObserver(()=>{go();code()}).observe(document.documentElement,{childList:true,subtree:true})})();
