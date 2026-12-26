/* math unit 8, combining functions: from-zero lessons */
(()=>{const {mg,snap}=PRO,PI=Math.PI,sin=Math.sin,cos=Math.cos,bar=(S,x,a,b,c)=>`<path d="M${S.X(x)} ${S.Y(a)}V${S.Y(b)}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
mg.add={x:[0,10,1,2],y:[-2,7,1,2],v:{x:0},fn:[{f:x=>x/2,c:1},{f:x=>sin(x),c:2},{f:x=>x/2+sin(x),c:0}],key:[[1,'$f$, a line'],[2,'$g$, a wave'],[0,'$f+g$']],svg:(v,S)=>bar(S,v.x,0,v.x/2,'#d0702a')+bar(S,v.x,v.x/2,v.x/2+sin(v.x),'#0a9088'),dr:[{at:v=>[v.x,v.x/2+sin(v.x)],to:(v,x)=>{v.x=snap(x,.5,0,10);const n=[PI,2*PI,3*PI].find(p=>Math.abs(x-p)<.3);if(n)v.x=n}}],
 t:v=>`$${(v.x/2).toFixed(1)}+${sin(v.x)<-.04?'('+sin(v.x).toFixed(1)+')':Math.abs(sin(v.x)).toFixed(1)}=${(v.x/2+sin(v.x)).toFixed(1)}$`,go:[['Find where the wave adds to the line',v=>sin(v.x)>.5],['Find where $f+g$ is exactly on the line',v=>v.x>0&&Math.abs(sin(v.x))<1e-9]],end:'Where $g=0$, the sum is just $f$.'};
mg.env={x:[-12,12,2,2],y:[-12,12,2,2],v:{x:3},fn:[{f:x=>x,c:'g',d:1},{f:x=>-x,c:'g',d:1},{f:x=>x*cos(x),c:0}],dr:[{at:v=>[v.x,v.x*cos(v.x)],to:(v,x)=>{v.x=snap(x,.5,-11,11);const n=[0,PI,2*PI,-PI,-2*PI,3*PI,-3*PI].find(p=>Math.abs(x-p)<.35);if(n!=null)v.x=n}}],eq:()=>'y=x\\cos x',t:v=>`$${v.x.toFixed(1)}\\times${cos(v.x)<0?'('+cos(v.x).toFixed(1)+')':cos(v.x).toFixed(1)}=${((v.x*cos(v.x)).toFixed(1)).replace('-0.0','0.0')}$`,
 go:[['Find where it touches a dashed line, away from 0',v=>v.x&&Math.abs(Math.abs(cos(v.x))-1)<1e-9]],end:'cos stays between −1 and 1, so the wave stays between $-x$ and $x$.'};
mg.cmp={x:[-3,5,1],y:[-1,6,1,1],v:{x:0},fn:[{f:x=>x>=-2?Math.sqrt(x+2):NaN,c:0},{f:x=>x,c:1}],key:[[0,'$\\sqrt{x+2}$'],[1,'$x$']],dr:[{at:v=>[v.x,Math.sqrt(v.x+2)],to:(v,x)=>{v.x=snap(x,.5,-2,4.5)}}],t:v=>{const a=Math.sqrt(v.x+2);return `at $x=${v.x}$: $${a.toFixed(1)}$ ${Math.abs(a-v.x)<1e-9?'= same as':a>v.x?'is more than':'is less than'} $${v.x}$`},
 go:[['Find where they cross',v=>v.x==2],['Go to where the root is <b>lower</b>',v=>v.x>2]],end:'The root is higher from $-2$ up to 2. So $\\sqrt{x+2}>x$ when $-2\\le x<2$.'};
const dd=t=>10*.9**t*cos(PI*t);
mg.dmp={x:[0,12,1,2],y:[-11,11,2,2],v:{t:0},fn:[{f:t=>10*.9**t,c:'g',d:1},{f:t=>-10*.9**t,c:'g',d:1},{f:dd,c:0}],dr:[{at:v=>[v.t,dd(v.t)],to:(v,x)=>{v.t=snap(x,.5,0,12)}}],t:v=>`$${v.t}$ s: $${(+dd(v.t).toFixed(1))||0}$ cm`,go:[['Find the next time it is back on the same side',v=>v.t==2],['Find a swing that is less than 5 cm high',v=>v.t>6.5&&v.t%1==0]],end:'The wave repeats every 2 s. The grey dashes shrink.'};
PRO.math(8,{
'8.1':{t:'Add + subtract functions',sum:['Add the heights at each $x$','Domain = where both work','Profit = revenue − cost'],steps:[
 {t:'mc',g:1,q:'Guess: $f(2)=5$ and $g(2)=3$. What is $(f+g)(2)$?',a:'8',w:['15','4']},
 {t:'sim',s:'mg',arg:'add',h:'Stack the heights',b:'Orange plus green = blue. Drag the dot.'},
 {t:'num',q:'$f(x)=x^2$ and $g(x)=3x-1$. Find $(f+g)(2)$.',f:'@9',hint:'$f(2)=4$ and $g(2)=5$.',y:'$4+5=9$.'},
 {t:'num',q:'$f(x)=x^2$ and $g(x)=3x-1$. Find $(f-g)(x)$.',f:'@f:x^2-3x+1',hint:'Put $g$ in a bracket. Flip both signs.',y:'$x^2-(3x-1)=x^2-3x+1$.',no:['x^2-3x-1']},
 {t:'see',h:'Both have to work',b:'The <b>domain</b> of $f+g$ is where both exist. It is the overlap.',wk:['$\\sqrt{x+2}$ needs $x\\ge-2$','$\\log(5-x)$ needs $x<5$','Both: $-2\\le x<5$']},
 {t:'num',q:'Finish it: the domain of $\\sqrt{x-1}+\\log(8-x)$',wk:['$\\sqrt{x-1}$ needs $x\\ge1$','$\\log(8-x)$ needs $x<8$'],f:'domain@i:1<=x<8',hint:'Put them together.',y:'$1\\le x<8$'},
 {t:'mc',q:'A shop makes $R(x)$ and spends $C(x)$. Break-even is where...',a:'$R(x)=C(x)$',w:['$R(x)=0$','$C(x)=0$'],y:'Profit $=R-C=0$.'},
 {t:'num',q:'All u: $R(x)=12x$ and $C(x)=5x+140$. How many sales to break even?',f:'sales@20',hint:'$12x=5x+140$',y:'$7x=140$, so $x=20$.'}]},
'8.2':{t:'Multiply + divide functions',sum:['Multiply the heights at each $x$','Dividing: the bottom can not be 0','Even × odd = odd'],steps:[
 {t:'mc',g:1,q:'Guess: $f(3)=0$. What is $f(3)\\times g(3)$?',a:'0',w:['$g(3)$','1']},
 {t:'sim',s:'mg',arg:'env',h:'A line times a wave',b:'Grey dashes: $y=x$ and $y=-x$.'},
 {t:'num',q:'$f(x)=x+2$ and $g(x)=x-5$. Find $(fg)(1)$.',f:'@-12',hint:'$3\\times(-4)$',y:'$f(1)=3$, $g(1)=-4$.'},
 {t:'num',q:'Where is $y=(x-4)\\cdot2^x$ equal to 0?',f:'x =@s:4',hint:'$2^x$ is never 0.',y:'Only $x-4=0$.'},
 {t:'sort',q:'Even or odd?',b:['even','odd'],m:[['even × even',0],['odd × odd',0],['even × odd',1]],y:'Like signs: odd acts like −, even acts like +.'},
 {t:'mc',q:'$y=x\\sin x$ is...',a:'even',w:['odd','neither'],y:'$x$ is odd and $\\sin x$ is odd. Odd × odd = even.'},
 {t:'num',q:'$y=\\frac{\\sqrt{x}}{x-3}$. What is the domain?',f:'domain@i:x>=0,x!=3',hint:'The root needs $x\\ge0$. The bottom can not be 0.',y:'$x\\ge0$, but not 3.',ok:['x>=0 and x≠3','[0,3)∪(3,∞)']},
 {t:'num',q:'All u: $f(x)=x^2-9$ and $g(x)=x-3$. Simplify $(\\frac{f}{g})(x)$. Which $x$ is still not allowed?',f:'simplified@f:x+3;;x can not be@3',hint:'Factor the top, then cancel.',y:'$x+3$, but the hole at 3 stays.'}]},
'8.3':{t:'Function inside a function',sum:['$f(g(x))$: do $g$ first','Order matters','$f(f^{-1}(x))=x$'],steps:[
 {t:'mc',g:1,q:'Guess: socks then shoes, or shoes then socks. Same thing?',a:'no, order matters',w:['yes','only in winter']},
 {t:'sim',s:'mathBoxes',h:'Send a number through',b:'What comes out of box 1 goes into box 2.'},
 {t:'see',h:'How to read it',b:'$f(g(x))$ is also written $(f\\circ g)(x)$.<br>Work from the <b>inside out</b>. $g$ goes first.'},
 {t:'num',q:'$f(x)=2x$ and $g(x)=x+5$. Find $f(g(1))$.',f:'@12',hint:'$g(1)=6$. Now put 6 into $f$.',y:'$2\\times6=12$.',no:['7']},
 {t:'num',q:'$f(x)=2x$ and $g(x)=x+5$. Find $g(f(1))$.',f:'@7',hint:'$f(1)=2$. Now put 2 into $g$.',y:'$2+5=7$. A different answer.',no:['12']},
 {t:'num',q:'Finish it: $f(x)=x^2$ and $g(x)=x+3$. Find $f(g(x))$ expanded.',wk:['Put $x+3$ where the $x$ is: $(x+3)^2$'],f:'@f:x^2+6x+9',hint:'$(x+3)(x+3)$',y:'$x^2+6x+9$',no:['x^2+9','x^2+3']},
 {t:'num',q:'All u: $f(x)=\\sqrt{x}$ and $g(x)=x-7$. What is the domain of $f(g(x))$?',f:'domain@i:x>=7',hint:'$\\sqrt{x-7}$ needs $x-7\\ge0$.',y:'$x\\ge7$'},
 {t:'mc',q:'$f^{-1}$ undoes $f$. So $f(f^{-1}(9))$ is...',a:'9',w:['1','81'],y:'Do it, undo it: back where u started.'},
 {t:'match',q:'Break it into $f(g(x))$. What is the inside, $g(x)$?',m:[['$\\sin(3x)$','$3x$'],['$(x-1)^4$','$x-1$'],['$2^{x^2}$','$x^2$']],y:'The inside is what u do first.'}]},
'8.4':{t:'Which function wins?',sum:['$f>g$: where $f$ is on top','Or find where $f-g>0$','No algebra works? Use a graph'],steps:[
 {t:'mc',g:1,q:'Guess: $f(x)>g(x)$ asks where the $f$ graph is...',a:'above $g$',w:['to the right of $g$','going up']},
 {t:'sim',s:'mg',arg:'cmp',h:'Who is on top?',b:'$y=\\sqrt{x+2}$ against $y=x$.'},
 {t:'order',q:'Solve $f(x)>g(x)$, first to last',o:['Find where $f(x)=g(x)$','Mark those $x$ and any domain ends','Test 1 number in each part','Write the parts where $f$ is bigger'],y:'Same idea as polynomial inequalities.'},
 {t:'num',q:'Finish it: where do $y=x^2$ and $y=x+6$ cross?',wk:['$x^2=x+6$','$x^2-x-6=0$'],f:'x =@s:3,-2',hint:'$(x-3)(x+2)=0$',y:'$x=3$ and $x=-2$.'},
 {t:'num',q:'All u: solve $x+6>x^2$',f:'answer@i:-2<x<3',hint:'They cross at −2 and 3. Test 0.',y:'At 0: $6>0$. True, so the middle.'},
 {t:'mc',q:'$f(x)-g(x)$ is above the $x$-axis. So...',a:'$f$ is bigger',w:['$g$ is bigger','they are equal'],y:'$f-g>0$ means $f>g$.'},
 {t:'mc',q:'How do u solve $\\cos x=x$?',a:'graph it, or guess and check',w:['take $\\cos^{-1}$ of both sides','factor it'],y:'$x$ is inside and outside, so algebra can not get it alone.'},
 {t:'num',q:'Try numbers in RAD: where is $\\cos x=x$? 1 decimal.',f:'x ≈@0.739!.055',hint:'Try 0.7: $\\cos0.7\\approx0.76$. Try 0.8: $\\cos0.8\\approx0.70$.',y:'About 0.7. More exact: 0.739.'}]},
'8.5':{t:'Mix functions for real life',sum:['Climbs and waves: line + wave','Wave that shrinks: decay × wave','One thing depends on another: composite'],steps:[
 {t:'mc',g:1,q:'Guess: a swing slowly stops. Its swings get...',a:'smaller',w:['bigger','faster']},
 {t:'sim',s:'mg',arg:'dmp',h:'A swing slowing down',b:'$d(t)=10(0.9)^t\\cos(\\pi t)$ cm. Drag through time.'},
 {t:'match',q:'In $10(0.9)^t\\cos(\\pi t)$, what does each part do?',m:[['$10$','start size'],['$(0.9)^t$','shrinks it'],['$\\cos(\\pi t)$','goes back and forth']],y:'Decay × wave.'},
 {t:'num',q:'How big is the swing at $t=6$? Use $10(0.9)^6$, 1 decimal.',f:'about@5.31#cm!.012',hint:'$0.9^6\\approx0.531$',y:'About 5.3 cm.'},
 {t:'match',q:'Pick the mix',m:[['sales grow, but jump every summer','line + wave'],['a bouncing spring that dies down','decay × wave'],['cost depends on people, people depend on time','composite']],y:'Ask: added on, shrinking, or a chain?'},
 {t:'num',q:'Finish it: cost $C(p)=4p+10$, people $p(t)=3t+2$. Find $C(p(t))$.',wk:['$C(p(t))=4(3t+2)+10$'],f:'@f:12t+18',hint:'$12t+8+10$',y:'$12t+18$'},
 {t:'num',q:'$C(p(t))=12t+18$ dollars. What is the cost at $t=5$?',f:'dollars@78',hint:'$12\\times5+18$',y:'$60+18=78$.'},
 {t:'num',q:'All u: $S(t)=5t+20\\sin(\\frac{\\pi}{6}t)$. Find $S(3)$.',f:'S(3) =@35',hint:'$\\sin\\frac{\\pi}{2}=1$',y:'$15+20=35$.'}]}
});
})();
