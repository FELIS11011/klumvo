/* math unit 1, polynomial functions: from-zero lessons */
(()=>{const {mg,mt:{br,pl,co},snap}=PRO,pw=n=>n==1?'x':'x^'+n;
mg.pow={x:[-3,3,1],y:[-6,6,1,2],v:{a:1,n:2},fn:[(x,v)=>v.a*x**v.n],eq:v=>`y=${co(v.a)}${pw(v.n)}`,
 sl:[['n','exponent $n$',1,6,1],['a','number in front $a$',-3,3,1]],fix:(v,k)=>{if(!v.a)v.a=k=='a'?-1:1},
 go:[['Make both ends go up, with $n$ bigger than 2',v=>v.n%2==0&&v.n>2&&v.a>0],['Make both ends go down',v=>v.n%2==0&&v.a<0],['Make it start top left, end bottom right',v=>v.n%2&&v.a<0]],end:'Even $n$: ends match. Odd $n$: ends are opposite. Negative $a$ flips it.'};
mg.zer={x:[-5,5,1],y:[-6,6,1,2],v:{p:-3,q:1,r:3},fn:[(x,v)=>.2*(x-v.p)*(x-v.q)*(x-v.r)],
 dr:['p','q','r'].map(k=>({at:v=>[v[k],0],to:(v,x)=>{v[k]=snap(x,1,-4,4)}})),
 eq:v=>{const L=[v.p,v.q,v.r].sort((a,b)=>a-b),o=[];for(const z of L){const l=o[o.length-1];if(l&&l[0]==z)l[1]++;else o.push([z,1])}return 'y=0.2'+o.map(([z,n])=>br(z)+(n>1?'^'+n:'')).join('')},
 go:[['Drag 2 dots onto the same spot. Keep the third away',v=>new Set([v.p,v.q,v.r]).size==2],['Now put all 3 on the same spot',v=>new Set([v.p,v.q,v.r]).size==1]],end:'1 dot crosses. 2 dots bounce. 3 dots cross, but flat.'};
mg.tra={x:[-6,6,1],y:[-6,8,1,2],v:{a:1,d:0,c:0},fn:[{f:x=>x**3,c:'g',d:1},{f:(x,v)=>v.a*(x-v.d)**3+v.c,c:0}],dr:[{at:v=>[v.d,v.c],to:(v,x,y)=>{v.d=snap(x,1,-4,4);v.c=snap(y,1,-4,6)}}],
 sl:[['a','stretch $a$',-3,3,.5]],fix:v=>{if(!v.a)v.a=.5},eq:v=>`y=${co(v.a)}${br(v.d)}^3${pl(v.c)}`,
 go:[['Drag the dot: right 2, up 3',v=>v.d==2&&v.c==3],['Now left 3, down 1',v=>v.d==-3&&v.c==-1],['Flip it upside down',v=>v.a<0]],end:'Look at the bracket: left 3 is written $(x+3)$.'};
mg.sec={x:[-1,7,1],y:[-2,12,1,2],v:{a:1,b:3},fn:[x=>-x*x+6*x+1],li:v=>{const f=x=>-x*x+6*x+1,m=(f(v.b)-f(v.a))/(v.b-v.a);return[[m,f(v.a)-m*v.a,1]]},
 dr:['a','b'].map(k=>({at:v=>[v[k],-v[k]*v[k]+6*v[k]+1],to:(v,x)=>{const z=snap(x,1,0,6);if(z!=v[k=='a'?'b':'a'])v[k]=z}})),key:[[0,'the graph'],[1,'the secant']],
 t:v=>{const f=x=>-x*x+6*x+1,r=v.b-v.a,u=f(v.b)-f(v.a);return `slope $=\\frac{${u}}{${r}}=${+(u/r).toFixed(2)}$`},
 go:[['Make the slope 0',v=>v.a+v.b==6],['Make the slope negative',v=>v.a+v.b>6]],end:'Up = positive. Down = negative. Same height = 0.'};
mg.tan={x:[-1,4,1],y:[-1,9,1,2],v:{h:2},fn:[x=>x*x],li:v=>[[2+v.h,-(1+v.h),1]],pt:v=>[[1,1],[1+v.h,(1+v.h)**2]],key:[[0,'$y=x^2$'],[1,'line through both dots']],
 sl:[['h','gap between the dots, $h$',.01,2,.01]],t:v=>`slope $=${+(2+v.h).toFixed(2)}$`,go:[['Slide the dots together. What does the slope get close to?',v=>v.h<=.05]],end:'The gap is almost 0. The slope is almost 2. That is the rate at $x=1$.'};
PRO.math(1,{
'1.1':{t:'Power functions + ends',sum:['Degree = highest exponent','Even: ends match. Odd: ends are opposite','Negative in front flips it'],steps:[
 {t:'mc',g:1,q:'Guess: for a huge $x$, which part of $2x^3+50x+900$ is the biggest?',a:'$2x^3$',w:['$50x$','$900$']},
 {t:'see',h:'One term, one power',b:'A <b>power function</b> is $y=ax^n$. The exponent $n$ is 0, 1, 2, 3...<br>Add a few together = a <b>polynomial</b>.'},
 {t:'sort',q:'Is it a polynomial?',b:['yes','no'],m:[['$4x^3-x$',0],['$\\sqrt{x}$',1],['$2^x$',1],['$7$',0],['$\\frac{1}{x}$',1],['$x^2-5x+6$',0]],y:'The exponents must be 0, 1, 2, 3... and $x$ is never in the exponent.'},
 {t:'see',h:'2 words to know',b:'In $4x-2x^5+7$:<br><b>Degree</b> = highest exponent = 5.<br><b>Leading coefficient</b> = the number on that term = $-2$.'},
 {t:'num',q:'Find both for $6x^2-3x^4+1$',f:'degree@4;;leading coefficient@-3',hint:'Find the highest exponent first. It is not always written first.',y:'The highest power is $-3x^4$.'},
 {t:'sim',s:'mg',arg:'pow',h:'Bend the ends',b:'Move the sliders. Watch both ends.'},
 {t:'sort',q:'Do both ends go the same way?',b:['same way','opposite ways'],m:[['$y=x^4$',0],['$y=x^3$',1],['$y=-2x^6$',0],['$y=-x^5$',1],['$y=5x$',1]],y:'Even degree = same way. Odd degree = opposite.'},
 {t:'see',h:'Say it with quadrants',b:'Read left to right. Top right is Q1, then go around backwards: Q2, Q3, Q4.<br>This one goes from <b>Q3 to Q1</b>.',gr:{x:[-3,3,1],y:[-6,6,1,2],fn:[x=>x**3],svg:(v,S)=>[['Q1',2.2,4.8],['Q2',-2.8,4.8],['Q3',-2.8,-5.4],['Q4',2.2,-5.4]].map(([t,x,y])=>`<text x="${S.X(x)}" y="${S.Y(y)}" font-family="Fredoka" font-size="24" font-weight="600" fill="#7a5ca8">${t}</text>`).join(''),alt:'y = x cubed goes from quadrant 3 to quadrant 1'}},
 {t:'match',q:'Match the ends',m:[['$y=x^3$','Q3 to Q1'],['$y=-x^3$','Q2 to Q4'],['$y=x^2$','Q2 to Q1'],['$y=-x^2$','Q3 to Q4']],y:'Odd degree: opposite ends. Even degree: matching ends.'},
 {t:'mc',q:'$y=4x-2x^5+7$ goes from...',a:'Q2 to Q4',w:['Q3 to Q1','Q3 to Q4'],y:'Look at $-2x^5$. Odd and negative.'}]},
'1.2':{t:'Bumps + finite differences',sum:['Degree $n$: at most $n$ zeros and $n-1$ bumps','$n$th differences the same = degree $n$','$a$ = that number $\\div\\,n!$'],steps:[
 {t:'mc',g:1,q:'Guess: how many times can a degree 4 graph hit the $x$-axis?',a:'4 at most',w:['always 4','as many as it wants']},
 {t:'see',h:'Bumps have a limit',b:'A <b>turning point</b> is a top or a bottom.<br>Degree $n$: at most <b>$n$ zeros</b> and <b>$n-1$ turning points</b>.',gr:{x:[-3,3,1],y:[-6,6,1,2],fn:[x=>x**4-5*x*x+3],pt:[[0,3],[-1.58,-3.25],[1.58,-3.25]],alt:'a degree 4 graph with 3 turning points'}},
 {t:'num',q:'What is the most turning points a degree 7 polynomial can have?',f:'@6',hint:'It is always 1 less than the degree.',y:'$7-1=6$.'},
 {t:'mc',q:'Which one <b>must</b> hit the $x$-axis?',a:'degree 5',w:['degree 4','degree 6'],y:'Odd: the ends are opposite, so it has to cross. Even can float above.'},
 {t:'see',h:'Local or absolute?',b:'<b>Local</b> max: the top of its own hill.<br><b>Absolute</b> max: the top of everything.<br>Odd degree never has an absolute one. The ends go on forever.'},
 {t:'see',h:'Find the degree from a table',b:'$x$ goes up by 1. Subtract neighbours. Do it again until they are all the same.',wk:['$y$: 1, −1, 9, 43, 113','1st: −2, 10, 34, 70','2nd: 12, 24, 36','3rd: <b>12, 12</b>. The 3rd are the same, so <b>degree 3</b>']},
 {t:'num',q:'$y$ goes 0, 3, 12, 27, 48. What is the degree?',f:'@2',hint:'1st differences: 3, 9, 15, 21. Now subtract those.',y:'2nd differences are 6, 6, 6. So degree 2.'},
 {t:'see',h:'Now find $a$',b:'Same number $=a\\times n!$<br>$n!$ means multiply down to 1. So $3!=3\\times2\\times1=6$.',wk:['The 3rd differences are 12','$12=a\\times3!=6a$','$a=2$']},
 {t:'num',q:'Finish this one: the 2nd differences are all 6',wk:['$6=a\\times2!$','$6=2a$'],f:'a =@3',hint:'Divide both sides by 2.',y:'$a=6\\div2=3$.'},
 {t:'num',q:'All u: the 4th differences are all 48. Find $a$.',f:'a =@2',hint:'$4!=4\\times3\\times2\\times1=24$',y:'$48\\div24=2$. Divide by 24, not by 4.'}]},
'1.3':{t:'Graph from factors',sum:['Each bracket gives a zero, sign flipped','Once crosses, twice bounces, 3 times is a flat cross','Use a point to find $a$'],steps:[
 {t:'mc',g:1,q:'Guess: where does $y=(x-2)(x+5)$ hit the $x$-axis?',a:'at 2 and −5',w:['at −2 and 5','at 2 and 5']},
 {t:'see',h:'Each bracket is a zero',b:'Make the bracket 0.<br>$x-2=0$ gives $x=2$.<br>$x+5=0$ gives $x=-5$.'},
 {t:'num',q:'Find the zeros of $y=x(x-4)(x+1)$',f:'x =@s:0,4,-1',hint:'There are 3. A plain $x$ counts too.',y:'$x=0$, $x-4=0$, $x+1=0$.'},
 {t:'sim',s:'mg',arg:'zer',h:'Drag the zeros',b:'Put dots on top of each other. Watch the equation.'},
 {t:'sort',q:'What happens at $x=3$?',b:['crosses','bounces'],m:[['$(x-3)$',0],['$(x-3)^2$',1],['$(x-3)^3$',0],['$(x-3)^4$',1]],y:'Odd exponent crosses. Even exponent bounces.'},
 {t:'order',q:'Sketch it, first to last',o:['Find the zeros','Find the $y$-intercept','Work out the ends','Draw it, cross or bounce'],y:'Zeros first. Then the graph has no choice.'},
 {t:'num',q:'Find the $y$-intercept of $y=(x+2)^2(x-3)$',f:'y =@-12',hint:'Put in $x=0$.',y:'$(2)^2(-3)=-12$.'},
 {t:'see',h:'Go backwards: find the equation',b:'Zeros $-1$ and $4$, and it bounces at 4. It goes through $(2,24)$.',wk:['$y=a(x+1)(x-4)^2$','$24=a(3)(-2)^2=12a$','$a=2$, so $y=2(x+1)(x-4)^2$']},
 {t:'num',q:'Finish it: zeros $-2$ and $1$, bounces at 1, through $(0,6)$',wk:['$y=a(x+2)(x-1)^2$','$6=a(2)(-1)^2$'],f:'a =@3',hint:'$(2)(1)=2$, so $6=2a$.',y:'$6=2a$, so $a=3$.'},
 {t:'num',q:'All u: zeros $0$, $3$ and $-2$, through $(1,-12)$',f:'y =@f:2x(x-3)(x+2)',hint:'Start with $y=ax(x-3)(x+2)$. Put in $x=1$.',y:'$-12=a(1)(-2)(3)=-6a$, so $a=2$.'}]},
'1.3b':{t:'Even + odd functions',sum:['Even: $f(-x)=f(x)$, mirror in the $y$-axis','Odd: $f(-x)=-f(x)$, half turn','Look at every exponent'],steps:[
 {t:'mc',g:1,q:'Guess: which graph looks the same in a mirror on the $y$-axis?',a:'$y=x^2$',w:['$y=x^3$','$y=x$']},
 {t:'see',h:'Even = mirror',b:'Same height at $x$ and $-x$.<br>$f(-x)=f(x)$',gr:{x:[-3,3,1],y:[-4,6,1,2],fn:[x=>x**4-3*x*x+1],pt:[[-1.8,1.78],[1.8,1.78]],alt:'an even function, same height on both sides'}},
 {t:'see',h:'Odd = half turn',b:'Opposite height at $x$ and $-x$.<br>$f(-x)=-f(x)$',gr:{x:[-3,3,1],y:[-6,6,1,2],fn:[x=>x**3-5*x],pt:[[-1,4],[1,-4]],alt:'an odd function, opposite height on both sides'}},
 {t:'num',q:'$f$ is even and $f(3)=7$. Find $f(-3)$.',f:'f(−3) =@7',hint:'Even means the same height on both sides.',y:'$f(-3)=f(3)=7$.',no:['-7']},
 {t:'see',h:'The fast check',b:'Every exponent even = <b>even</b>. Every exponent odd = <b>odd</b>. A mix = <b>neither</b>.<br>A plain number counts as even.'},
 {t:'sort',q:'Even, odd or neither?',b:['even','odd','neither'],m:[['$x^4-3x^2+1$',0],['$x^3-5x$',1],['$x^2+x$',2],['$x^5+2$',2],['$7x^6$',0]],y:'$x^2+x$ has an even <b>degree</b>, but it is not an even <b>function</b>.'},
 {t:'num',q:'$f$ is odd and $f(2)=9$. Find $f(-2)$.',f:'f(−2) =@-9',hint:'Odd means the height flips sign.',y:'$f(-2)=-f(2)=-9$.'},
 {t:'order',q:'Prove $f(x)=x^5-4x$ is odd',o:['$f(-x)=(-x)^5-4(-x)$','$=-x^5+4x$','$=-(x^5-4x)$','$=-f(x)$, so it is odd'],y:'Put $(-x)$ in every spot. Then take out the minus.'}]},
'1.4':{t:'Move + stretch graphs',sum:['Inside the bracket: left and right, and it feels backwards','Outside: up and down','$x\\div k+d$ and $y\\times a+c$'],steps:[
 {t:'mc',g:1,q:'Guess: $y=(x-3)^2$ moves the parabola...',a:'right 3',w:['left 3','down 3']},
 {t:'sim',s:'mg',arg:'tra',h:'Drag the graph',b:'Grey = $y=x^3$. Drag the dot.'},
 {t:'see',h:'4 letters, 4 jobs',b:'$y=a[k(x-d)]^n+c$<br><b>a</b>: taller or shorter. Negative flips it upside down.<br><b>k</b>: squish sideways.<br><b>d</b>: left or right. <b>c</b>: up or down.'},
 {t:'match',q:'What does each part of $y=2(x+5)^3-1$ do?',m:[['$2$','stretch up by 2'],['$+5$','left 5'],['$-1$','down 1']],y:'$x+5$ is $x-(-5)$, so it goes left.'},
 {t:'see',h:'k is the backwards one',b:'$k=2$ makes it <b>narrower</b>. Every $x$ gets divided by 2.<br>$k=\\frac{1}{3}$ makes it 3 times <b>wider</b>.'},
 {t:'mc',q:'$y=(4x)^3$ is...',a:'squished sideways by $\\frac{1}{4}$',w:['stretched sideways by 4','moved right 4'],y:'Divide each $x$ by 4.'},
 {t:'num',q:'Trap! In $y=(2x-6)^4$, how far right does it move?',f:'right@3',hint:'Take 2 out of the bracket first: $2(x-?)$.',y:'$2x-6=2(x-3)$, so 3. Not 6.'},
 {t:'see',h:'Move one point',b:'$(3,27)$ is on $y=x^3$. Where does it go on $y=2[3(x+1)]^3-4$?',wk:['$x$: $3\\div3-1=0$','$y$: $2\\times27-4=50$','New point $(0,50)$']},
 {t:'num',q:'Finish it: $(2,16)$ on $y=x^4$ goes to $y=3(x-5)^4+1$',wk:['$x$: $2+5=7$','$y$: $3\\times16+1=?$'],f:'y =@49',hint:'$3\\times16=48$',y:'$48+1=49$.'},
 {t:'num',q:'All u: $(2,8)$ on $y=x^3$. Where on $y=-[2(x+4)]^3+3$?',f:'new point@p:-3,-5',hint:'$x$: divide by 2, then subtract 4. $y$: flip the sign, then add 3.',y:'$2\\div2-4=-3$ and $-8+3=-5$.'}]},
'1.5':{t:'Average rate of change',sum:['Change in $y$ over change in $x$','It is the slope of the secant','Always give units'],steps:[
 {t:'mc',g:1,q:'Guess: u drive 100 km in 2 hours. Average speed?',a:'50 km/h',w:['100 km/h','200 km/h']},
 {t:'see',h:'That was a rate of change',b:'How much $y$ changed, divided by how much $x$ changed.<br>$\\frac{f(b)-f(a)}{b-a}$'},
 {t:'sim',s:'mg',arg:'sec',h:'Drag the 2 dots',b:'The line through 2 points is a <b>secant</b>. Its slope is the average rate.'},
 {t:'sort',q:'What sign is the average rate?',b:['positive','negative','zero'],m:[['a plant gets taller',0],['a tank drains',1],['a ball lands back in ur hand',2],['tea cools down',1]],y:'Up is positive, down is negative, back to the start is 0.'},
 {t:'see',h:'Watch me do one',b:'A ball: $h(t)=-5t^2+20t+1$ metres. From 0 s to 2 s.',wk:['$h(0)=1$','$h(2)=-20+40+1=21$','$\\frac{21-1}{2-0}=10$ m/s']},
 {t:'num',q:'Finish it: the same ball, from 1 s to 2 s',wk:['$h(1)=16$ and $h(2)=21$','$\\frac{21-16}{2-1}=?$'],f:'rate@5#m/s',hint:'Top: 5. Bottom: 1.',y:'5 m/s. It is slowing down near the top.'},
 {t:'num',q:'All u: $f(x)=x^3-x$, from $x=1$ to $x=3$',f:'rate@12',hint:'$f(3)=27-3=24$ and $f(1)=0$.',y:'$\\frac{24-0}{3-1}=12$. Divide by 2, not by 3.'},
 {t:'mc',q:'$y$ is in dollars and $x$ is in weeks. The units of the rate are...',a:'dollars per week',w:['weeks per dollar','just dollars'],y:'Units of $y$ per unit of $x$.'}]},
'1.6':{t:'Rate at one moment',sum:['Use a super tiny gap, like 0.001','It is the slope of the tangent','At a top or bottom it is 0'],steps:[
 {t:'mc',g:1,q:'Guess: ur speedometer says 63 km/h. That is ur speed...',a:'right now',w:['over the whole trip','in the last hour']},
 {t:'sim',s:'mg',arg:'tan',h:'Close the gap',b:'Bring the dots together. The secant turns into a <b>tangent</b>.'},
 {t:'sort',q:'Average or at one moment?',b:['average','one moment'],m:[['speed from 2 s to 5 s',0],['speed at exactly 3 s',1],['slope of a secant',0],['slope of a tangent',1]],y:'2 points = average. 1 point = one moment.'},
 {t:'see',h:'Do it with numbers',b:'Find the rate of $f(x)=2x^2$ at $x=3$. Use a gap of 0.001.',wk:['$f(3)=18$','$f(3.001)=18.012002$','$\\frac{18.012002-18}{0.001}=12.002$','So about <b>12</b>']},
 {t:'num',q:'Finish it: $f(x)=x^2$ at $x=5$',wk:['$f(5)=25$','$f(5.001)=25.010001$','$\\frac{0.010001}{0.001}=?$'],f:'about@10!.02',hint:'Divide by 0.001 = move the decimal 3 spots right.',y:'10.001, so about 10.'},
 {t:'num',q:'All u: $f(x)=x^3-2x$ at $x=2$',f:'about@10!.02',hint:'$f(2)=4$ and $f(2.001)=4.010006$.',y:'$0.010006\\div0.001=10.006$, so about 10.'},
 {t:'mc',q:'A ball is at the very top of its path. Its rate is...',a:'0',w:['the biggest','negative'],y:'The tangent is flat there.'},
 {t:'mc',q:'$f(x)=x^3$ and $f(3.001)=27.027009$. What if u round it to 27.03 first?',a:'the rate comes out wrong',w:['nothing changes','it gets more exact'],y:'$\\frac{0.03}{0.001}=30$, but the real rate is 27. Round at the end.'}]}
});
})();
