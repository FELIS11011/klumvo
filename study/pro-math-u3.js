/* math unit 3, rational functions: from-zero lessons */
(()=>{const {mg,mt:{br,pl,co},snap}=PRO;
mg.rec={x:[-6,6,1],y:[-6,6,1,2],v:{c:0},fn:[(x,v)=>1/(x-v.c)],va:v=>[v.c],ha:[0],dr:[{at:v=>[v.c,3],to:(v,x)=>{v.c=snap(x,1,-4,4)}}],eq:v=>`y=\\frac{1}{x${pl(-v.c)}}`,
 go:[['Drag the wall to $x=2$',v=>v.c==2],['Now make the bottom $x+3$',v=>v.c==-3]],end:'The wall sits where the bottom is 0.'};
mg.rq={x:[-5,5,1],y:[-5,5,1,2],v:{r:1},fn:[{f:(x,v)=>x*x-v.r*v.r,c:'g',d:1},{f:(x,v)=>1/(x*x-v.r*v.r),c:0}],va:v=>v.r?[-v.r,v.r]:[0],ha:[0],sl:[['r','zeros of the parabola $\\pm r$',0,3,1]],eq:v=>`y=\\frac{1}{x^2${pl(-v.r*v.r)}}`,
 go:[['Make the walls at $-2$ and $2$',v=>v.r==2],['Make only 1 wall',v=>v.r==0]],end:'Each zero of the grey parabola turns into a wall.'};
mg.lin={x:[-7,7,1],y:[-6,8,1,2],v:{a:1,d:0},fn:[(x,v)=>(v.a*x+1)/(x-v.d)],va:v=>[v.d],ha:v=>[v.a],dr:[{at:v=>[v.d,v.a],to:(v,x,y)=>{v.d=snap(x,1,-3,3);v.a=snap(y,1,-3,5)}}],eq:v=>`y=\\frac{${v.a?co(v.a)+'x+1':'1'}}{x${pl(-v.d)}}`,
 go:[['Drag the crossing to $(1,2)$',v=>v.d==1&&v.a==2],['Now to $(-2,-3)$',v=>v.d==-2&&v.a==-3]],end:'The number on top of $x$ sets the flat line. The bottom sets the wall.'};
mg.med={x:[0,12,1,2],y:[0,4,1,1],v:{t:1},fn:[x=>12*x/(x*x+4)],ha:[0],dr:[{at:v=>[v.t,12*v.t/(v.t*v.t+4)],to:(v,x)=>{v.t=snap(x,.5,0,12)}}],t:v=>`at $${v.t}$ h: $${+(12*v.t/(v.t*v.t+4)).toFixed(2)}$ mg/L`,
 go:[['Find the time with the most medicine',v=>v.t==2],['Now go to 12 hours',v=>v.t==12]],end:'It gets close to 0. That is the flat line, $y=0$.'};
PRO.math(3,{
'3.1':{t:'1 over a line',sum:['The bottom can never be 0','Bottom = 0 gives the wall, the VA','1 over something huge is about 0'],steps:[
 {t:'mc',g:1,q:'Guess: what is $1\\div0$?',a:'impossible',w:['0','1']},
 {t:'see',h:'So the graph gets a wall',b:'$y=\\frac{1}{x-2}$ breaks when $x-2=0$.<br>At $x=2$ there is a <b>vertical asymptote</b>, a VA. The graph gets close but never touches.',gr:{x:[-3,7,1],y:[-5,5,1,2],fn:[x=>1/(x-2)],va:[2],ha:[0],alt:'1 over x minus 2, with a wall at x = 2'}},
 {t:'sim',s:'mg',arg:'rec',h:'Move the wall',b:'Drag the dot sideways. Watch the bottom of the fraction.'},
 {t:'num',q:'Find the VA of $y=\\frac{4}{3x+6}$',f:'x =@s:-2',hint:'Solve $3x+6=0$.',y:'$3x=-6$, so $x=-2$.'},
 {t:'mc',q:'$x$ gets huge. What does $\\frac{1}{x-2}$ get close to?',a:'0',w:['1','infinity'],y:'So $y=0$ is the <b>horizontal asymptote</b>, the HA.'},
 {t:'see',h:'Which side goes up?',b:'$x\\to2^+$ means coming from the <b>right</b>, like 2.01.<br>$x\\to2^-$ means coming from the <b>left</b>, like 1.99.',wk:['Right: $\\frac{1}{2.01-2}=100$, so $y\\to\\infty$','Left: $\\frac{1}{1.99-2}=-100$, so $y\\to-\\infty$']},
 {t:'sort',q:'For $y=\\frac{1}{x+1}$, does $y$ go up or down?',b:['$y\\to\\infty$','$y\\to-\\infty$'],m:[['$x\\to-1^+$',0],['$x\\to-1^-$',1]],y:'Try $-0.99$ and $-1.01$.'},
 {t:'num',q:'All u: $y=\\frac{1}{2x-5}$',f:'VA x =@5/2;;y-intercept@-1/5',hint:'VA: bottom = 0. $y$-intercept: put in $x=0$.',y:'$2x=5$, so $x=\\frac{5}{2}$. And $\\frac{1}{-5}$.'},
 {t:'mc',q:'The domain of $y=\\frac{1}{x-7}$ is...',a:'every number but 7',w:['every number but 0','only $x>7$'],y:'Only the bottom causes trouble.'}]},
'3.2':{t:'1 over a parabola',sum:['Zeros of the bottom turn into walls','Bottom of the parabola turns into a top','It sits halfway between the walls'],steps:[
 {t:'mc',g:1,q:'Guess: how many walls does $y=\\frac{1}{(x-1)(x-5)}$ have?',a:'2',w:['1','0']},
 {t:'sim',s:'mg',arg:'rq',h:'Parabola to walls',b:'Grey = the bottom. Blue = 1 over it.'},
 {t:'num',q:'Find the walls of $y=\\frac{1}{x^2-x-6}$',f:'x =@s:3,-2',hint:'Factor the bottom: $(x-3)(x+2)$.',y:'$x=3$ and $x=-2$.'},
 {t:'sort',q:'How many walls?',b:['2','1','0'],m:[['$\\frac{1}{x^2-9}$',0],['$\\frac{1}{(x-4)^2}$',1],['$\\frac{1}{x^2+1}$',2]],y:'$x^2+1$ is never 0, so no wall.'},
 {t:'see',h:'Flip the heights',b:'Tall turns short. Short turns tall. The sign stays.<br>Height $-4$ turns into $-\\frac{1}{4}$.<br>Height 1 stays 1.'},
 {t:'see',h:'Find the top in the middle',b:'$y=\\frac{1}{(x-1)(x-5)}$',wk:['Halfway between 1 and 5: $x=3$','$\\frac{1}{(2)(-2)}=-\\frac{1}{4}$','Top at $(3,-\\frac{1}{4})$']},
 {t:'num',q:'Finish it: the top of $y=\\frac{1}{x(x-6)}$',wk:['Halfway between 0 and 6: $x=3$','$\\frac{1}{(3)(-3)}=?$'],f:'y =@-1/9',hint:'Multiply the bottom first.',y:'$(3)(-3)=-9$, so $-\\frac{1}{9}$.'},
 {t:'num',q:'All u: where is the top of $y=\\frac{1}{(x+1)(x-3)}$ between its walls?',f:'point@p:1,-1/4',hint:'Halfway between −1 and 3 is 1.',y:'$\\frac{1}{(2)(-2)}=-\\frac{1}{4}$ at $x=1$.'},
 {t:'mc',q:'The parabola is going <b>down</b> there. 1 over it is going...',a:'up',w:['down','flat'],y:'Smaller bottom, bigger answer.'}]},
'3.3':{t:'Line over a line',sum:['VA: bottom = 0','HA: divide the numbers on the $x$s','Zero: top = 0'],steps:[
 {t:'mc',g:1,q:'Guess: $x$ is a million. $\\frac{2x+3}{x-1}$ is about...',a:'2',w:['3','a million']},
 {t:'see',h:'Huge x: only the xs matter',b:'$\\frac{2x+3}{x-1}\\approx\\frac{2x}{x}=2$<br>So the HA is $y=2$.'},
 {t:'sim',s:'mg',arg:'lin',h:'Drag the crossing',b:'It is where the wall and the flat line meet.'},
 {t:'num',q:'Find the HA of $y=\\frac{6x-3}{2x+8}$',f:'y =@3',hint:'$6\\div2$',y:'$\\frac{6}{2}=3$.'},
 {t:'match',q:'How do u find each one?',m:[['VA','bottom = 0'],['$x$-intercept','top = 0'],['$y$-intercept','put in $x=0$'],['HA','divide the numbers on the $x$s']],y:'Bottom = wall. Top = zero.'},
 {t:'num',q:'Finish it: $y=\\frac{2x+3}{x-1}$',wk:['VA: $x=1$','HA: $y=2$','$y$-intercept: $\\frac{3}{-1}=-3$'],f:'x-intercept@-3/2',hint:'Top = 0: $2x+3=0$.',y:'$2x=-3$, so $x=-\\frac{3}{2}$.'},
 {t:'num',q:'All u: $y=\\frac{4x-8}{x+3}$',f:'VA x =@-3;;HA y =@4;;x-intercept@2;;y-intercept@-8/3',hint:'Bottom = 0. Then $4\\div1$. Then top = 0. Then $x=0$.',y:'$-3$, $4$, $2$ and $-\\frac{8}{3}$.'},
 {t:'see',h:'Holes',b:'If a factor <b>cancels</b>, u get a hole, not a wall.<br>$\\frac{(x-3)(x+3)}{(x-3)(x+2)}=\\frac{x+3}{x+2}$, hole at $x=3$.',gr:{x:[-6,6,1],y:[-4,6,1,2],fn:[x=>(x+3)/(x+2)],va:[-2],ha:[1],pt:[[3,1.2,'hole',1]],alt:'a graph with a hole at x = 3 and a wall at x = -2'}},
 {t:'num',q:'$\\frac{(x-3)(x+3)}{(x-3)(x+2)}$ has a hole at $x=3$. How high is it?',f:'y =@6/5',hint:'Put $x=3$ into $\\frac{x+3}{x+2}$.',y:'$\\frac{6}{5}$, so the hole is at $(3,\\frac{6}{5})$.'},
 {t:'sort',q:'Wall or hole for $\\frac{(x-1)(x+4)}{(x-1)(x-6)}$?',b:['wall','hole'],m:[['$x=1$',1],['$x=6$',0]],y:'$(x-1)$ cancels, so hole. $(x-6)$ stays, so wall.'}]},
'3.3b':{t:'Which asymptote?',sum:['Top smaller: $y=0$','Same size: divide the front numbers','Top 1 bigger: slanted line, so divide'],steps:[
 {t:'mc',g:1,q:'Guess: $\\frac{x^2+1}{x}$ for a huge $x$ is about...',a:'$x$',w:['0','1']},
 {t:'see',h:'Compare the degrees',b:'Top <b>smaller</b>: HA is $y=0$.<br><b>Same</b>: divide the front numbers.<br>Top <b>1 bigger</b>: a slanted line, called <b>oblique</b>.'},
 {t:'sort',q:'What kind does it have?',b:['$y=0$','other flat line','slanted'],m:[['$\\frac{3x}{x^2+1}$',0],['$\\frac{5x-1}{2x+3}$',1],['$\\frac{x^2+4}{x-1}$',2],['$\\frac{7}{x+2}$',0]],y:'Compare the highest exponent on top and on the bottom.'},
 {t:'see',h:'Find the slanted line',b:'Divide. Ignore the remainder.',wk:['$\\frac{x^2-x-2}{x-1}$','$=x-\\frac{2}{x-1}$','The line is $y=x$'],gr:{x:[-5,6,1],y:[-6,6,1,2],fn:[x=>(x*x-x-2)/(x-1)],va:[1],li:[[1,0]],alt:'a graph hugging the slanted line y = x'}},
 {t:'num',q:'All u: the slanted line of $y=\\frac{x^2+3x+5}{x+1}$',f:'y =@f:x+2',hint:'Synthetic with −1: 1, 3, 5.',y:'1, 2, then remainder 3. So $y=x+2$.'},
 {t:'num',q:'Find the flat line of $y=\\frac{9x^2+1}{3x^2-5}$',f:'y =@3',hint:'Same degree. Divide the front numbers.',y:'$9\\div3=3$.'},
 {t:'num',q:'Finish it: the slanted line of $y=\\frac{x^2+4}{x-1}$',wk:['Coefficients 1, 0, 4. Use 1','Bring down 1, then $0+1=1$','$Q=x+1$, remainder 5'],f:'y =@f:x+1',hint:'Ignore the remainder. The line is $Q$.',y:'The remainder part shrinks to 0.'},
 {t:'mc',q:'Can a graph cross its <b>horizontal</b> asymptote?',a:'yes, sometimes',w:['never','always'],y:'It is only about far away. A <b>wall</b> can never be crossed.'}]},
'3.4':{t:'Equations + inequalities',sum:['Write what $x$ can not be','Equation: multiply by the LCD','Inequality: one fraction, then test'],steps:[
 {t:'mc',g:1,q:'Guess: u solve a fraction equation and get $x=2$, but 2 makes a bottom 0. Is it an answer?',a:'no, throw it out',w:['yes','half']},
 {t:'see',h:'Watch me do one',b:'$\\frac{x}{x-2}-\\frac{3}{x}=\\frac{4}{x(x-2)}$',wk:['$x$ can not be 0 or 2','Multiply by $x(x-2)$: $x^2-3(x-2)=4$','$x^2-3x+2=0$','$x=1$ or $x=2$. But 2 is not allowed','$x=1$']},
 {t:'num',q:'Finish it: $\\frac{6}{x+1}=2$',wk:['$x$ can not be −1','$6=2(x+1)$'],f:'x =@s:2',hint:'Divide by 2: $3=x+1$.',y:'$3=x+1$, so $x=2$. It is allowed.'},
 {t:'num',q:'All u: solve $\\frac{x}{x-2}=\\frac{6}{x-1}$',f:'x =@s:3,4',hint:'Multiply both ways: $x(x-1)=6(x-2)$.',y:'$x^2-7x+12=0$, so $(x-3)(x-4)=0$. Both are allowed.'},
 {t:'mc',q:'Why not multiply $\\frac{x+4}{x-1}\\le2$ by $(x-1)$?',a:'u do not know its sign',w:['it is too slow','it makes a hole'],y:'If $x-1$ is negative, the sign flips.'},
 {t:'see',h:'Do this instead',b:'$\\frac{x+4}{x-1}\\le2$',wk:['Get 0: $\\frac{x+4}{x-1}-2\\le0$','One fraction: $\\frac{6-x}{x-1}\\le0$','Mark 6 (top) and 1 (bottom)','Test: 0 gives −, 2 gives +, 7 gives −','$x<1$ or $x\\ge6$']},
 {t:'mc',q:'Why is it $x<1$ and not $x\\le1$?',a:'1 makes the bottom 0',w:['1 gives +','it is a mistake'],y:'Never include a zero of the bottom.'},
 {t:'num',q:'All u: solve $\\frac{x-2}{x+3}>0$',f:'answer@i:x<-3 or x>2',hint:'Mark 2 and −3. Test −4, 0 and 3.',y:'Signs: +, −, +.'}]},
'3.5':{t:'Real life + long run',sum:['The HA = what happens in the long run','Only use times that make sense','Rate = change in $y$ over change in $x$'],steps:[
 {t:'mc',g:1,q:'Guess: u take medicine once. After a week, how much is left in ur blood?',a:'almost none',w:['all of it','more']},
 {t:'sim',s:'mg',arg:'med',h:'Medicine in the blood',b:'$C(t)=\\frac{12t}{t^2+4}$. Drag through time.'},
 {t:'num',q:'How much is there at $t=1$?',f:'C(1) =@2.4#mg/L',hint:'$\\frac{12(1)}{1+4}$',y:'$\\frac{12}{5}=2.4$ mg/L.'},
 {t:'num',q:'Finish it: the average rate from 0 h to 2 h',wk:['$C(0)=0$ and $C(2)=3$','$\\frac{3-0}{2-0}=?$'],f:'rate@1.5',hint:'3 divided by 2.',y:'1.5 mg/L per hour.'},
 {t:'mc',q:'In $C(t)$, $t$ is hours since u took it. Which $t$ makes no sense?',a:'$t=-2$',w:['$t=0$','$t=0.5$'],y:'Time starts at 0, so $t\\ge0$.'},
 {t:'num',q:'All u: a fish tank has $P(t)=\\frac{60t+20}{t+1}$ fish. How many in the long run?',f:'fish@60',hint:'It is the HA. Divide the numbers on the $t$s.',y:'$\\frac{60}{1}=60$.'},
 {t:'num',q:'$P(t)=\\frac{60t+20}{t+1}$ fish. How many at the start?',f:'fish@20',hint:'Start means $t=0$.',y:'$\\frac{20}{1}=20$.'},
 {t:'mc',q:'A model has the HA $y=60$. What does 60 mean?',a:'it settles close to 60',w:['it starts at 60','it stops at 60 hours'],y:'The HA is the long run.'}]}
});
})();
