/* math unit 5, trig functions: from-zero lessons */
(()=>{const {mg,mt:{br,pl,co},snap,piL}=PRO,PI=Math.PI,sin=Math.sin,cos=Math.cos;
mg.wav={x:[0,2*PI,PI/2,1],y:[-5,5,1,2],pi:1,v:{a:1,c:0,k:1},fn:[{f:x=>sin(x),c:'g',d:1},{f:(x,v)=>v.a*sin(v.k*x)+v.c,c:0}],eq:v=>`y=${co(v.a)}\\sin${v.k==1?' x':'('+v.k+'x)'}${pl(v.c)}`,
 sl:[['a','taller, $a$',1,4,1],['k','faster, $k$',1,4,1],['c','up or down, $c$',-1,1,1]],go:[['Make the wave 3 tall from the middle',v=>v.a==3],['Fit 2 full waves in',v=>v.k==2],['Lift the middle up to 1',v=>v.c==1]],end:'2 waves in $2\\pi$, so each wave is $\\pi$ wide. Period $=\\frac{2\\pi}{k}$.'};
mg.csc={x:[0,2*PI,PI/2,1],y:[-4,4,1,1],pi:1,v:{i:2},fn:[{f:x=>sin(x),c:'g',d:1},{f:x=>1/sin(x),c:0}],va:[0,PI,2*PI],dr:[{at:v=>[v.i*PI/12,sin(v.i*PI/12)],to:(v,x)=>{v.i=snap(x/PI*12,1,1,23);if(v.i==12)v.i=11}}],pt:v=>[[v.i*PI/12,1/sin(v.i*PI/12)]],key:[[0,'csc, 1 over sin']],
 t:v=>`sin $=${sin(v.i*PI/12).toFixed(2)}$, csc $=${(1/sin(v.i*PI/12)).toFixed(2)}$`,go:[['Drag to where the 2 graphs touch',v=>v.i==6||v.i==18],['Now go right beside a wall',v=>[1,11,13,23].includes(v.i)]],end:'sin near 0 makes csc huge. sin = 0 makes a wall.'};
mg.teq={x:[0,2*PI,PI/2,1],y:[-1.6,1.6,.5,1],pi:1,v:{k:.5},fn:[x=>sin(x)],li:v=>[[0,v.k,1]],dr:[{at:v=>[PI*1.5,v.k],to:(v,x,y)=>{v.k=snap(y,.25,-1.5,1.5)}}],key:[[0,'$\\sin x$'],[1,'the line']],pt:v=>Math.abs(v.k)>1?[]:(a=>[[a<0?PI-a:a,v.k],[a<0?2*PI+a:PI-a,v.k]])(Math.asin(v.k)),
 t:v=>`$\\sin x=${v.k}$`,go:[['Move the line so it hits the wave only 1 time',v=>Math.abs(v.k)==1],['Move it so it never hits',v=>Math.abs(v.k)>1],['Get 2 hits, with a <b>negative</b> number',v=>v.k<0&&v.k>-1]],end:'Usually 2 answers. Past 1 or $-1$: none.'};
const hh=t=>-10*cos(PI*t/20)+12,hs=t=>10*PI/20*sin(PI*t/20);
mg.whl={x:[0,40,5,2],y:[0,26,2,3],v:{t:5},fn:[hh],li:v=>[[hs(v.t),hh(v.t)-hs(v.t)*v.t,1]],dr:[{at:v=>[v.t,hh(v.t)],to:(v,x)=>{v.t=snap(x,1,0,40)}}],key:[[0,'height'],[1,'tangent']],t:v=>`$${v.t}$ s: $${hh(v.t).toFixed(1)}$ m high, going $${(+hs(v.t).toFixed(2))||0}$ m/s`,
 go:[['Find the top of the ride',v=>v.t==20],['Find where u go up the fastest',v=>v.t==10]],end:'Top: rate 0. Middle: fastest.'};
PRO.math(5,{
'5.1':{t:'Sin, cos + tan graphs',sum:['Period = 1 full wave: $2\\pi$, and $\\pi$ for tan','Amplitude = middle to top','sin starts at 0, cos starts at 1'],steps:[
 {t:'mc',g:1,q:'Guess: u go around a Ferris wheel. Ur height over time looks like...',a:'a wave',w:['a straight line','a zigzag']},
 {t:'see',h:'Sin and cos are waves',b:'Same shape. <b>sin</b> starts at 0. <b>cos</b> starts at the top, 1.',gr:{x:[0,2*PI,PI/2,1],y:[-1.6,1.6,1,1],pi:1,fn:[x=>sin(x),{f:x=>cos(x),c:1,d:1}],key:[[0,'sin'],[1,'cos (dashed)']],alt:'one wave of sin and cos'}},
 {t:'see',h:'2 words',b:'<b>Period</b>: how wide 1 full wave is. Here $2\\pi$.<br><b>Amplitude</b>: from the middle to the top. Here 1.'},
 {t:'num',q:'A wave has max 9 and min 1. What is the amplitude?',f:'amplitude@4',hint:'Half of the total height.',y:'$\\frac{9-1}{2}=4$.',no:['8']},
 {t:'num',q:'A wave has max 9 and min 1. The middle line is $y=$...',f:'y =@5',hint:'The average of 9 and 1.',y:'$\\frac{9+1}{2}=5$. It is called the <b>axis</b>.'},
 {t:'sort',q:'Is it 0 for sin or for cos?',b:['sin = 0','cos = 0'],m:[['$x=0$',0],['$x=\\frac{\\pi}{2}$',1],['$x=\\pi$',0],['$x=\\frac{3\\pi}{2}$',1]],y:'sin is the height on the circle. cos is across.'},
 {t:'see',h:'tan is different',b:'$\\tan x=\\frac{\\sin x}{\\cos x}$, so there is a <b>wall</b> where cos is 0.<br>Period $\\pi$. No amplitude.',gr:{x:[0,2*PI,PI/2,1],y:[-5,5,1,2],pi:1,fn:[x=>Math.tan(x)],va:[PI/2,1.5*PI],alt:'tan x with walls at pi over 2 and 3 pi over 2'}},
 {t:'num',q:'Where are the walls of $\\tan x$ from $0$ to $2\\pi$?',f:'x =@s:pi/2,3*pi/2',hint:'Where is $\\cos x=0$? There are 2.',y:'$\\frac{\\pi}{2}$ and $\\frac{3\\pi}{2}$.'},
 {t:'match',q:'Put it together',m:[['sin at $x=0$','0'],['cos at $x=0$','1'],['period of sin','$2\\pi$'],['period of tan','$\\pi$']],y:'tan repeats twice as often.'}]},
'5.2':{t:'Csc, sec + cot graphs',sum:['Original 0 = a wall','Original 1 or −1 = they touch','csc and sec never go between −1 and 1'],steps:[
 {t:'mc',g:1,q:'Guess: $\\csc x=\\frac{1}{\\sin x}$. What happens where $\\sin x=0$?',a:'a wall',w:['it is 0','it is 1']},
 {t:'sim',s:'mg',arg:'csc',h:'Ride along sin',b:'Grey dashes = sin. The black dot is on csc.'},
 {t:'num',q:'$\\sin x=\\frac{1}{4}$. What is $\\csc x$?',f:'csc x =@4',hint:'Flip it.',y:'1 over $\\frac{1}{4}$ is 4.'},
 {t:'sort',q:'Can $\\csc x$ be this number?',b:['yes','no'],m:[['$2$',0],['$0.5$',1],['$-1$',0],['$0$',1],['$-7$',0]],y:'sin is never bigger than 1, so csc is never between −1 and 1.'},
 {t:'match',q:'Where are the walls?',m:[['$\\csc x$','where $\\sin x=0$'],['$\\sec x$','where $\\cos x=0$'],['$\\cot x$','where $\\tan x=0$']],y:'A wall is where the original is 0.'},
 {t:'num',q:'Find the walls of $\\sec x$ from $0$ to $2\\pi$',f:'x =@s:pi/2,3*pi/2',hint:'Where is cos 0?',y:'$\\frac{\\pi}{2}$ and $\\frac{3\\pi}{2}$, the same as tan.'},
 {t:'mc',q:'Careful! $\\sin^{-1}(0.5)$ on ur calculator gives...',a:'an angle',w:['csc of 0.5','2'],y:'$\\sin^{-1}$ goes backwards to an angle. csc is 1 over sin.'},
 {t:'num',q:'All u: exact value of $\\csc\\frac{\\pi}{6}$',f:'exact value@2!x',hint:'$\\sin\\frac{\\pi}{6}=\\frac{1}{2}$',y:'Flip $\\frac{1}{2}$ to get 2.'}]},
'5.3':{t:'Build a wave',sum:['$a$ = amplitude, $c$ = middle line','Period $=\\frac{2\\pi}{k}$','Starts at the bottom? Use $-\\cos$'],steps:[
 {t:'mc',g:1,q:'Guess: $y=3\\sin x$ is...',a:'3 times taller',w:['3 times faster','moved up 3']},
 {t:'sim',s:'mg',arg:'wav',h:'Shape the wave',b:'Grey dashes = plain sin.'},
 {t:'match',q:'What does each part of $y=4\\sin[2(x-1)]+5$ do?',m:[['$4$','amplitude'],['$2$','sets the period'],['$1$','shift right'],['$5$','middle line']],y:'$y=a\\sin[k(x-d)]+c$'},
 {t:'num',q:'Period of $y=\\sin(4x)$? Exact, in radians.',f:'period@pi/2!x',hint:'$\\frac{2\\pi}{4}$',y:'$\\frac{2\\pi}{4}=\\frac{\\pi}{2}$.'},
 {t:'num',q:'Max and min of $y=3\\sin x+1$',f:'max@4;;min@-2',hint:'Start at the middle, 1. Go up 3, then down 3.',y:'$1+3=4$ and $1-3=-2$.'},
 {t:'num',q:'Trap! How far right does $y=\\sin(2x-\\frac{\\pi}{2})$ move?',f:'right@pi/4!x',hint:'Take out the 2: $2(x-?)$',y:'$2(x-\\frac{\\pi}{4})$, so $\\frac{\\pi}{4}$.'},
 {t:'see',h:'Watch me build one',b:'Ferris wheel: bottom 2 m, top 22 m, 40 s per turn. U start at the bottom.',wk:['$a=\\frac{22-2}{2}=10$','$c=\\frac{22+2}{2}=12$','$k=\\frac{2\\pi}{40}=\\frac{\\pi}{20}$','$h=-10\\cos(\\frac{\\pi}{20}t)+12$']},
 {t:'mc',q:'Why $-\\cos$ for that wheel?',a:'it starts at the bottom',w:['it goes backwards','heights are negative'],y:'cos starts at the top. $-\\cos$ starts at the bottom.'},
 {t:'num',q:'Finish it: bottom 1 m, top 9 m, 12 s per turn, start at the bottom',wk:['$h=-a\\cos(kt)+c$','$k=\\frac{2\\pi}{12}=\\frac{\\pi}{6}$'],f:'a =@4;;c =@5',hint:'$a$: half of $9-1$. $c$: the average.',y:'$h=-4\\cos(\\frac{\\pi}{6}t)+5$'},
 {t:'num',q:'All u: a tide is 7 m high at $t=0$, its max. The min is 1 m. The period is 12 h.',f:'h(t) =@f:3cos(pi/6*t)+4',hint:'Starts at the top, so use plain cos.',y:'$a=3$, $c=4$, $k=\\frac{\\pi}{6}$.'}]},
'5.4':{t:'Solve trig equations',sum:['Get sin, cos or tan alone','Find the sharp angle, then use CAST','Factor. Never divide by sin or cos'],steps:[
 {t:'mc',g:1,q:'Guess: from 0 to $2\\pi$, how many times is $\\sin x=0.5$?',a:'2',w:['1','4']},
 {t:'sim',s:'mg',arg:'teq',h:'Count the hits',b:'Drag the line. Each hit is an answer.'},
 {t:'match',q:'Sharp angle $\\alpha$. Write the real angle in each quadrant.',m:[['Q1','$\\alpha$'],['Q2','$\\pi-\\alpha$'],['Q3','$\\pi+\\alpha$'],['Q4','$2\\pi-\\alpha$']],y:'All measured from the $x$-axis.'},
 {t:'see',h:'Watch me do one',b:'$2\\cos x+1=0$, from 0 to $2\\pi$',wk:['$\\cos x=-\\frac{1}{2}$','Sharp angle: $\\frac{\\pi}{3}$','cos is negative in Q2 and Q3','$x=\\frac{2\\pi}{3}$ and $\\frac{4\\pi}{3}$']},
 {t:'num',q:'Finish it: $2\\sin x-1=0$, from 0 to $2\\pi$',wk:['$\\sin x=\\frac{1}{2}$','Sharp angle: $\\frac{\\pi}{6}$','sin is positive in Q1 and Q2'],f:'x =@s:pi/6,5*pi/6',hint:'Q2 is $\\pi-\\frac{\\pi}{6}$.',y:'$\\frac{\\pi}{6}$ and $\\frac{5\\pi}{6}$.'},
 {t:'num',q:'All u: $\\tan x=-1$, from 0 to $2\\pi$',f:'x =@s:3*pi/4,7*pi/4',hint:'Sharp angle $\\frac{\\pi}{4}$. tan is negative in Q2 and Q4.',y:'$\\pi-\\frac{\\pi}{4}$ and $2\\pi-\\frac{\\pi}{4}$.'},
 {t:'see',h:'Looks like a quadratic? It is',b:'$2\\sin^2x-\\sin x-1=0$',wk:['Say $u=\\sin x$: $2u^2-u-1=0$','$(2u+1)(u-1)=0$','$\\sin x=-\\frac{1}{2}$ or $\\sin x=1$','$x=\\frac{7\\pi}{6},\\frac{11\\pi}{6},\\frac{\\pi}{2}$']},
 {t:'num',q:'All u: $2\\cos^2x-\\cos x=0$, from 0 to $2\\pi$',f:'x =@s:pi/2,3*pi/2,pi/3,5*pi/3',hint:'Factor out $\\cos x$. There are 4 answers.',y:'$\\cos x(2\\cos x-1)=0$, so $\\cos x=0$ or $\\frac{1}{2}$.'},
 {t:'mc',q:'$\\sin2x=\\cos x$. What is the first move?',a:'use $\\sin2x=2\\sin x\\cos x$',w:['divide by $\\cos x$','divide by 2'],y:'Then move it all to one side and factor. Dividing loses answers.'},
 {t:'num',q:'Finish it: $\\sin2x=\\cos x$, from 0 to $2\\pi$',wk:['$2\\sin x\\cos x-\\cos x=0$','$\\cos x(2\\sin x-1)=0$'],f:'x =@s:pi/2,3*pi/2,pi/6,5*pi/6',hint:'$\\cos x=0$ gives 2 answers. $\\sin x=\\frac{1}{2}$ gives 2 more.',y:'$\\frac{\\pi}{2}$, $\\frac{3\\pi}{2}$, $\\frac{\\pi}{6}$, $\\frac{5\\pi}{6}$.'}]},
'5.5':{t:'Rates on a wave',sum:['Rate is 0 at the top and bottom','Fastest at the middle line','Tiny gap 0.001 for one moment'],steps:[
 {t:'mc',g:1,q:'Guess: on a swing, where are u the fastest?',a:'in the middle',w:['at the ends','the same everywhere']},
 {t:'sim',s:'mg',arg:'whl',h:'Ride the wheel',b:'Drag through 1 turn. Orange = how steep it is right now.'},
 {t:'sort',q:'On a wave, how fast is it changing?',b:['rate 0','fastest'],m:[['at a max',0],['at the middle line',1],['at a min',0]],y:'Flat at the top and bottom. Steep in the middle.'},
 {t:'num',q:'Finish it: average rate of $y=\\sin x$ from $0$ to $\\frac{\\pi}{2}$',wk:['$\\sin0=0$ and $\\sin\\frac{\\pi}{2}=1$','$\\frac{1-0}{\\pi/2}=?$'],f:'rate@2/pi!.01',hint:'1 divided by $\\frac{\\pi}{2}$.',y:'$\\frac{2}{\\pi}\\approx0.64$.'},
 {t:'num',q:'$h(0)=2$ m and $h(20)=22$ m. Average rate from 0 s to 20 s?',f:'rate@1#m/s',hint:'$\\frac{22-2}{20-0}$',y:'1 m/s.'},
 {t:'num',q:'All u: estimate the rate of $y=\\sin x$ at $x=0$. Use radians and a gap of 0.001.',f:'about@1!.01',hint:'$\\frac{\\sin0.001-\\sin0}{0.001}$',y:'$\\frac{0.000999...}{0.001}\\approx1$.'},
 {t:'mc',q:'Ur calculator says the rate of $\\sin x$ at 0 is 0.017. What went wrong?',a:'it is in degrees',w:['the gap is too small','nothing'],y:'Switch to RAD.'},
 {t:'mc',q:'Which one is a good job for a sine wave?',a:'hours of daylight over a year',w:['money in a savings account','a cooling cup of tea'],y:'It repeats. The others do not.'}]}
});
})();
