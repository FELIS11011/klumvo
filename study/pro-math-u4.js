/* math unit 4, trigonometry: from-zero lessons */
(()=>{const {mg,snap,piL}=PRO,PI=Math.PI,INK='#2b2f55';
const near=(t,L,e)=>L.find(a=>Math.abs(a-t)<e),turn=(x,y)=>{const t=Math.atan2(y,x);return t<0?t+2*PI:t};
const circ=(v,S,c,tri)=>{const r=S.X(1)-S.X(0),x=S.X(Math.cos(v.t)),y=S.Y(Math.sin(v.t)),o=S.X(0),q=S.Y(0),big=v.t>PI?1:0;return `<circle cx="${o}" cy="${q}" r="${r}" fill="none" stroke="#c9cbe0" stroke-width="4"/>${v.t>.01?`<path d="M${S.X(1)} ${q}A${r} ${r} 0 ${big} 0 ${x} ${y}" fill="none" stroke="#d0702a" stroke-width="8" stroke-linecap="round"/>`:''}<path d="M${S.X(1)} ${q}L${o} ${q}L${x} ${y}" fill="none" stroke="${INK}" stroke-width="4"/>${tri?`<path d="M${x} ${y}V${q}" stroke="#0a9088" stroke-width="6"/><path d="M${o} ${q}H${x}" stroke="#3f55b8" stroke-width="6"/>`:''}`};
const SQ={x:[-1.42,1.42,.5,9],y:[-1.29,1.29,.5,9]};
mg.rad={...SQ,v:{t:.4},svg:(v,S)=>circ(v,S),dr:[{at:v=>[Math.cos(v.t),Math.sin(v.t)],to:(v,x,y)=>{const t=turn(x,y);v.t=near(t,[1,PI/2,PI,3*PI/2],.09)||t}}],
 t:v=>`arc = ${v.t.toFixed(2)} radiuses = ${Math.round(v.t*180/PI)}°`,go:[['Drag until the orange arc is as long as 1 radius',v=>v.t==1],['Now go exactly half way around',v=>v.t==PI]],end:'Half way is $\\pi$ radians, about 3.14 radiuses.'};
const SP=[0,1/6,1/4,1/3,1/2,2/3,3/4,5/6,1,7/6,5/4,4/3,3/2,5/3,7/4,11/6].map(a=>a*PI),EX=z=>{const a=Math.abs(z),s=z<-1e-9?'-':'';return a<1e-9?'0':Math.abs(a-1)<1e-9?s+'1':Math.abs(a-.5)<1e-9?s+'\\frac{1}{2}':a<.75?s+'\\frac{\\sqrt{2}}{2}':s+'\\frac{\\sqrt{3}}{2}'};
mg.uc={...SQ,v:{t:PI/6},svg:(v,S)=>circ(v,S,0,1),key:[[0,'cos = across'],[2,'sin = up']],dr:[{at:v=>[Math.cos(v.t),Math.sin(v.t)],to:(v,x,y)=>{const t=turn(x,y);v.t=SP.reduce((a,b)=>Math.min(Math.abs(b-t),2*PI-Math.abs(b-t))<Math.min(Math.abs(a-t),2*PI-Math.abs(a-t))?b:a)}}],
 t:v=>`${piL(v.t)} (${Math.round(v.t*180/PI)}°): $\\cos=${EX(Math.cos(v.t))}$, $\\sin=${EX(Math.sin(v.t))}$`,go:[['Find where sin is 1',v=>Math.abs(Math.sin(v.t)-1)<1e-9],['Find an angle where cos is $-\\frac{1}{2}$',v=>Math.abs(Math.cos(v.t)+.5)<1e-9],['Find where both are negative',v=>Math.cos(v.t)<-.1&&Math.sin(v.t)<-.1]],end:'Each point on the circle is (cos, sin).'};
mg.cof={x:[0,2*PI,PI/2,1],y:[-1.6,1.6,1,1],pi:1,v:{d:0},fn:[{f:x=>Math.cos(x),c:'g',d:1},{f:(x,v)=>Math.sin(x+v.d*PI/12),c:0}],key:[[0,'sin, moving']],sl:[['d','slide sin to the left',0,12,1,z=>piL(z*PI/12)]],go:[['Slide sin until it covers the grey cos',v=>v.d==6]],end:'$\\sin(x+\\frac{\\pi}{2})=\\cos x$'};
PRO.math(4,{
'4.1':{t:'Radians',sum:['$\\pi$ radians = 180°','Degrees to radians: times $\\frac{\\pi}{180}$','Arc $=r\\theta$, only in radians'],steps:[
 {t:'mc',g:1,q:'Guess: how many radiuses fit around half a circle?',a:'a bit more than 3',w:['exactly 2','exactly 4']},
 {t:'sim',s:'mg',arg:'rad',h:'Bend the radius around',b:'Drag the dot around the circle.'},
 {t:'see',h:'So 1 radian is...',b:'the angle when the arc is <b>as long as the radius</b>.<br>Half a circle = $\\pi$ radians = 180°.'},
 {t:'match',q:'Match degrees to radians',m:[['180°','$\\pi$'],['90°','$\\frac{\\pi}{2}$'],['60°','$\\frac{\\pi}{3}$'],['30°','$\\frac{\\pi}{6}$']],y:'Cut 180° into 2, 3 or 6 equal parts.'},
 {t:'see',h:'Watch me do one',b:'Turn 150° into radians.',wk:['$150\\times\\frac{\\pi}{180}$','$\\frac{150}{180}=\\frac{5}{6}$','$\\frac{5\\pi}{6}$']},
 {t:'num',q:'Finish it: 135° in radians',wk:['$135\\times\\frac{\\pi}{180}$','$\\frac{135}{180}=\\frac{3}{4}$'],f:'@3*pi/4!x',hint:'Put the $\\pi$ back on $\\frac{3}{4}$.',y:'$\\frac{3\\pi}{4}$'},
 {t:'num',q:'All u: $\\frac{7\\pi}{6}$ in degrees',f:'degrees@210',hint:'Swap $\\pi$ for 180.',y:'$\\frac{7\\times180}{6}=210$.'},
 {t:'see',h:'Arc length',b:'$a=r\\theta$<br>Radius 4 cm and angle 2 radians: arc $=4\\times2=8$ cm.'},
 {t:'num',q:'Radius 6 cm, angle $\\frac{\\pi}{3}$. How long is the arc?',f:'arc@2*pi#cm',hint:'$6\\times\\frac{\\pi}{3}$',y:'$2\\pi$ cm, about 6.28 cm.'},
 {t:'see',h:'How fast it spins',b:'<b>Angular velocity</b> $\\omega=\\frac{\\theta}{t}$. One full turn is $2\\pi$ radians.',wk:['90 turns in 60 s','$\\omega=\\frac{90\\times2\\pi}{60}=3\\pi$ rad/s']},
 {t:'num',q:'All u: a fan turns 30 times in 10 s. Find $\\omega$.',f:'ω =@6*pi#rad/s',hint:'$\\frac{30\\times2\\pi}{10}$',y:'$6\\pi$ rad/s, about 18.85.'}]},
'4.2':{t:'Special angles',sum:['On the unit circle a point is (cos, sin)','Size from the triangle, sign from CAST','csc, sec, cot = flip sin, cos, tan'],steps:[
 {t:'mc',g:1,q:'Guess: on a circle with radius 1, sin of the angle is how far u are...',a:'up',w:['across','around']},
 {t:'sim',s:'mg',arg:'uc',h:'Walk around the unit circle',b:'Radius 1. Drag the dot.'},
 {t:'see',h:'2 triangles to know',b:'$\\frac{\\pi}{6}$: sin $\\frac{1}{2}$, cos $\\frac{\\sqrt{3}}{2}$.<br>$\\frac{\\pi}{4}$: both $\\frac{\\sqrt{2}}{2}$.<br>$\\frac{\\pi}{3}$: sin $\\frac{\\sqrt{3}}{2}$, cos $\\frac{1}{2}$.'},
 {t:'match',q:'Match each one',m:[['$\\sin\\frac{\\pi}{6}$','$\\frac{1}{2}$'],['$\\cos\\frac{\\pi}{6}$','$\\frac{\\sqrt{3}}{2}$'],['$\\sin\\frac{\\pi}{4}$','$\\frac{\\sqrt{2}}{2}$'],['$\\tan\\frac{\\pi}{4}$','$1$']],y:'Smaller angle, smaller height.'},
 {t:'see',h:'Which are positive? CAST',b:'Q1: <b>A</b>ll. Q2: <b>S</b>in. Q3: <b>T</b>an. Q4: <b>C</b>os.<br>Sin is up. Cos is across. Tan is sin over cos.'},
 {t:'sort',q:'Positive or negative?',b:['+','−'],m:[['$\\sin\\frac{5\\pi}{6}$',0],['$\\cos\\frac{5\\pi}{6}$',1],['$\\tan\\frac{5\\pi}{4}$',0],['$\\cos\\frac{5\\pi}{3}$',0],['$\\sin\\frac{4\\pi}{3}$',1]],y:'Q2, Q2, Q3, Q4, Q3. Use CAST.'},
 {t:'see',h:'Watch me do one',b:'Exact value of $\\cos\\frac{5\\pi}{6}$',wk:['It is in Q2','Distance to $\\pi$: $\\frac{\\pi}{6}$','cos is negative in Q2','$-\\cos\\frac{\\pi}{6}=-\\frac{\\sqrt{3}}{2}$']},
 {t:'num',q:'Finish it: $\\sin\\frac{7\\pi}{6}$',wk:['It is in Q3','Past $\\pi$ by $\\frac{\\pi}{6}$','sin is negative in Q3'],f:'exact value@-1/2!x',hint:'$\\sin\\frac{\\pi}{6}=\\frac{1}{2}$, then fix the sign.',y:'$-\\frac{1}{2}$'},
 {t:'num',q:'All u: exact value of $\\tan\\frac{2\\pi}{3}$',f:'exact value@-sqrt(3)!x',hint:'Q2, and $\\frac{\\pi}{3}$ away from $\\pi$. $\\tan\\frac{\\pi}{3}=\\sqrt{3}$.',y:'tan is negative in Q2, so $-\\sqrt{3}$.'},
 {t:'match',q:'Flip it. What is it 1 over?',m:[['csc','sin'],['sec','cos'],['cot','tan']],y:'Each pair has exactly one "co" in it.'},
 {t:'num',q:'Find $\\sec\\frac{\\pi}{3}$',f:'exact value@2!x',hint:'$\\cos\\frac{\\pi}{3}=\\frac{1}{2}$. Flip it.',y:'1 over $\\frac{1}{2}$ is 2.'}]},
'4.3':{t:'Same value, other angle',sum:['$\\sin(\\frac{\\pi}{2}-x)=\\cos x$','Add or take from $\\frac{\\pi}{2}$: sin and cos swap','Then check the sign'],steps:[
 {t:'mc',g:1,q:'Guess: $\\sin30°=0.5$. Which cos is also 0.5?',a:'$\\cos60°$',w:['$\\cos30°$','$\\cos90°$']},
 {t:'see',h:'The 2 sharp corners share',b:'In a right triangle they add to 90°, or $\\frac{\\pi}{2}$.<br>The sin of one = the cos of the other.<br>$\\sin(\\frac{\\pi}{2}-x)=\\cos x$'},
 {t:'num',q:'$\\sin\\frac{\\pi}{5}=\\cos(\\,?\\,)$. Give the Q1 angle.',f:'angle@3*pi/10!x',hint:'$\\frac{\\pi}{2}-\\frac{\\pi}{5}$. Use 10 on the bottom.',y:'$\\frac{5\\pi}{10}-\\frac{2\\pi}{10}=\\frac{3\\pi}{10}$.'},
 {t:'sim',s:'mg',arg:'cof',h:'Slide sin onto cos',b:'Grey dashes = cos.'},
 {t:'see',h:'Past $\\frac{\\pi}{2}$ is Q2',b:'$\\sin(\\frac{\\pi}{2}+x)=\\cos x$<br>$\\cos(\\frac{\\pi}{2}+x)=-\\sin x$<br>In Q2, sin is + and cos is −.'},
 {t:'match',q:'Match the twins',m:[['$\\cos(\\frac{\\pi}{2}-x)$','$\\sin x$'],['$\\cos(\\frac{\\pi}{2}+x)$','$-\\sin x$'],['$\\sin(\\frac{\\pi}{2}+x)$','$\\cos x$'],['$\\tan(\\frac{\\pi}{2}-x)$','$\\cot x$']],y:'Swap to the co-partner. Then CAST for the sign.'},
 {t:'num',q:'Finish it: $\\sin\\frac{\\pi}{7}\\approx0.4339$. Find $\\cos\\frac{9\\pi}{14}$.',wk:['$\\frac{9\\pi}{14}=\\frac{\\pi}{2}+\\frac{\\pi}{7}$','$\\cos(\\frac{\\pi}{2}+\\frac{\\pi}{7})=-\\sin\\frac{\\pi}{7}$'],f:'about@-0.4339!.002',hint:'Same number, with a minus.',y:'$-0.4339$. Cos is negative in Q2.'},
 {t:'num',q:'All u: $\\cos\\frac{\\pi}{9}\\approx0.9397$. Find $\\sin\\frac{11\\pi}{18}$.',f:'about@0.9397!.002',hint:'$\\frac{11\\pi}{18}=\\frac{\\pi}{2}+\\frac{\\pi}{9}$',y:'$\\sin(\\frac{\\pi}{2}+x)=\\cos x$, so it is the same.'}]},
'4.4':{t:'Compound + double angles',sum:['sin mixes and keeps the sign','cos does not mix and flips the sign','$\\sin2x=2\\sin x\\cos x$'],steps:[
 {t:'mc',g:1,q:'Guess: is $\\sin(30°+60°)$ the same as $\\sin30°+\\sin60°$?',a:'no',w:['yes','only in radians'],},
 {t:'see',h:'Check it',b:'$\\sin90°=1$. But $\\sin30°+\\sin60°\\approx1.37$.<br>U can not split sin like that. U need a formula.'},
 {t:'see',h:'The formulas',b:'$\\sin(a+b)$<br>$=\\sin a\\cos b+\\cos a\\sin b$<br>$\\cos(a+b)$<br>$=\\cos a\\cos b-\\sin a\\sin b$<br>sin <b>mixes, keeps</b> the sign. cos <b>does not mix, flips</b> it.'},
 {t:'mc',q:'$\\cos a\\cos b+\\sin a\\sin b$ is...',a:'$\\cos(a-b)$',w:['$\\cos(a+b)$','$\\sin(a+b)$'],y:'Not mixed = cos. cos flips the sign, so + means minus.'},
 {t:'num',q:'Squish it, then solve: $\\sin20°\\cos10°+\\cos20°\\sin10°$',f:'@1/2!x',hint:'It is $\\sin(20°+10°)$.',y:'$\\sin30°=\\frac{1}{2}$.'},
 {t:'mc',q:'U want the exact value of $\\sin75°$. Split 75 into...',a:'45 + 30',w:['70 + 5','50 + 25'],y:'Only use angles u know exactly.'},
 {t:'num',q:'Finish it: exact value of $\\sin75°$',wk:['$\\sin45°\\cos30°+\\cos45°\\sin30°$','$\\frac{\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{3}}{2}+\\frac{\\sqrt{2}}{2}\\cdot\\frac{1}{2}$'],f:'exact value@(sqrt(6)+sqrt(2))/4!x',hint:'$\\frac{\\sqrt{6}}{4}+\\frac{\\sqrt{2}}{4}$',y:'$\\frac{\\sqrt{6}+\\sqrt{2}}{4}\\approx0.966$'},
 {t:'see',h:'Double angles',b:'Same formula with $b=a$.<br>$\\sin2x=2\\sin x\\cos x$<br>$\\cos2x=\\cos^2x-\\sin^2x$<br>$=2\\cos^2x-1=1-2\\sin^2x$'},
 {t:'num',q:'Finish it: $\\sin x=\\frac{3}{5}$ in Q2. Find $\\sin2x$.',wk:['3-4-5 triangle, Q2: $\\cos x=-\\frac{4}{5}$','$\\sin2x=2\\cdot\\frac{3}{5}\\cdot(-\\frac{4}{5})$'],f:'sin 2x =@-24/25',hint:'$2\\times3\\times4=24$ and $5\\times5=25$. Check the sign.',y:'$-\\frac{24}{25}$'},
 {t:'num',q:'All u: $\\sin x=\\frac{5}{13}$ in Q1. Find $\\cos2x$.',f:'cos 2x =@119/169',hint:'Use $1-2\\sin^2x$, because u know sin.',y:'$1-2\\cdot\\frac{25}{169}=\\frac{119}{169}$.'}]},
'4.5':{t:'Prove identities',sum:['Work on one side only','Turn it all into sin and cos','$\\sin^2x+\\cos^2x=1$'],steps:[
 {t:'mc',g:1,q:'Guess: $2(x+3)=2x+6$ is true for...',a:'every $x$',w:['one $x$','no $x$']},
 {t:'see',h:'That is an identity',b:'True for <b>every</b> $x$ where both sides work.<br>Ur job: turn one side into the other.<br>LS = left side. RS = right side.'},
 {t:'see',h:'Ur main tool',b:'$\\sin^2x+\\cos^2x=1$<br>Move it around:<br>$1-\\cos^2x=\\sin^2x$<br>$1-\\sin^2x=\\cos^2x$'},
 {t:'match',q:'Swap it for...',m:[['$1-\\sin^2x$','$\\cos^2x$'],['$\\tan x$','$\\frac{\\sin x}{\\cos x}$'],['$\\sec x$','$\\frac{1}{\\cos x}$'],['$1+\\tan^2x$','$\\sec^2x$']],y:'These 4 do most proofs.'},
 {t:'order',q:'The game plan, first to last',o:['Pick the messier side','Change to sin and cos','Add, factor or cancel','Write LS = RS'],y:'Messy to simple is easier than simple to messy.'},
 {t:'mc',q:'Which move is <b>not</b> allowed in a proof?',a:'move a term across the =',w:['factor one side','use $\\sin^2x+\\cos^2x=1$'],y:'U are still proving they are equal, so u can not use it yet.'},
 {t:'order',q:'Prove $\\tan x\\cos x=\\sin x$',o:['LS $=\\tan x\\cos x$','$=\\frac{\\sin x}{\\cos x}\\cdot\\cos x$','$=\\sin x$','$=$ RS'],y:'The $\\cos x$ cancels.'},
 {t:'order',q:'Prove $\\frac{\\sin2x}{1+\\cos2x}=\\tan x$',o:['LS $=\\frac{2\\sin x\\cos x}{1+(2\\cos^2x-1)}$','$=\\frac{2\\sin x\\cos x}{2\\cos^2x}$','$=\\frac{\\sin x}{\\cos x}$','$=\\tan x=$ RS'],y:'Pick $2\\cos^2x-1$, because it kills the 1.'},
 {t:'num',q:'All u: simplify $\\frac{1-\\cos^2x}{\\sin x}$',f:'@f:sin(x)',hint:'The top is $\\sin^2x$.',y:'$\\frac{\\sin^2x}{\\sin x}=\\sin x$.'},
 {t:'mc',q:'How do u show something is <b>not</b> an identity?',a:'find one $x$ that breaks it',w:['test $x=0$ only','graph one side'],y:'One bad $x$ is enough. One good $x$ proves nothing.'}]}
});
})();
