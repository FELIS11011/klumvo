/* math unit 2, polynomial equations + inequalities: from-zero lessons */
(()=>{const {mg,mt:{br,pl,co},snap}=PRO;
const P2=x=>x**3-2*x*x-x+2;
mg.rem={x:[-3,4,1],y:[-10,10,1,5],v:{b:0},fn:[P2],dr:[{at:v=>[v.b,P2(v.b)],to:(v,x)=>{v.b=snap(x,1,-2,3)}}],eq:()=>'P(x)=x^3-2x^2-x+2',
 t:v=>{const r=P2(v.b);return `divide by $${br(v.b)}$: remainder $=P(${v.b})=${r}$`},go:[['Slide the dot until the remainder is 8',v=>P2(v.b)==8],['Now make the remainder 0',v=>P2(v.b)==0]],end:v=>`Remainder 0, so $${br(v.b)}$ is a factor.`};
mg.fam={x:[-4,4,1],y:[-10,10,1,5],v:{k:1},fn:[{f:x=>x*(x-2)*(x+2),c:'g',d:1},{f:(x,v)=>v.k*x*(x-2)*(x+2),c:0}],dr:[{at:v=>[1,-3*v.k],to:(v,x,y)=>{v.k=snap(-y/3,.5,-3,3)||.5}}],pt:[[-2,0],[0,0],[2,0]],eq:v=>`y=${co(v.k)}x(x-2)(x+2)`,
 go:[['Drag the dot down to $y=-6$',v=>v.k==2],['Flip the whole graph',v=>v.k<0]],end:'The zeros never move. Only $k$ changes.'};
mg.ine={x:[-4,5,1],y:[-10,10,1,5],v:{c:0},fn:[x=>x*(x-3)*(x+2)],dr:[{at:v=>[v.c,v.c*(v.c-3)*(v.c+2)],to:(v,x)=>{v.c=snap(x,.5,-2.5,3.5)}}],eq:()=>'y=x(x-3)(x+2)',sh:v=>v.c*(v.c-3)*(v.c+2)>0?(v.c<0?[[-2,0]]:[[3,5]]):[],
 t:v=>{const y=v.c*(v.c-3)*(v.c+2);return `$x=${v.c}$ is ${y>0?'<b>above</b>, so $+$':y<0?'<b>below</b>, so $-$':'<b>on</b> the axis, so 0'}`},go:[['Find a spot above the axis',v=>v.c*(v.c-3)*(v.c+2)>0],['Find a different part that is above',(v)=>v.c>3]],end:'Above in 2 parts: between $-2$ and $0$, and past $3$.'};
PRO.math(2,{
'2.1':{t:'Divide + remainders',sum:['Whole = divisor × answer + remainder','Remainder of $\\div(x-b)$ is $P(b)$','Fill missing powers with 0'],steps:[
 {t:'mc',g:1,q:'Guess: $17\\div5$ is 3 with remainder...',a:'2',w:['5','0.4']},
 {t:'see',h:'Polynomials work the same',b:'$17=5\\times3+2$<br>$P(x)=$ divisor $\\times\\,Q(x)+R$<br>$Q$ = the answer, called the quotient. $R$ = the remainder.'},
 {t:'see',h:'The fast way: synthetic',b:'$(2x^3-3x^2+4x-5)\\div(x-2)$<br>Use $b=2$ and the coefficients 2, −3, 4, −5.',wk:['Bring down <b>2</b>','$-3+2(2)=$ <b>1</b>','$4+2(1)=$ <b>6</b>','$-5+2(6)=$ <b>7</b>, the remainder','$Q=2x^2+x+6$ and $R=7$']},
 {t:'num',q:'Finish it: $(x^3+2x^2-5x+1)\\div(x-1)$',wk:['$b=1$. Coefficients 1, 2, −5, 1','Bring down <b>1</b>','$2+1(1)=$ <b>3</b>','$-5+1(3)=$ <b>−2</b>'],f:'remainder@-1',hint:'Last one: $1+1(-2)$',y:'$1-2=-1$. So $Q=x^2+3x-2$.'},
 {t:'mc',q:'To divide $x^3-4$, which coefficients do u write?',a:'1, 0, 0, −4',w:['1, −4','1, 0, −4'],y:'$x^2$ and $x$ are missing, so each gets a 0.'},
 {t:'num',q:'All u: $(x^3-4)\\div(x-2)$',f:'Q =@f:x^2+2x+4;;R =@4',hint:'Coefficients 1, 0, 0, −4. Use $b=2$.',y:'1, 2, 4, then $-4+8=4$.'},
 {t:'sim',s:'mg',arg:'rem',h:'The shortcut',b:'Only want the remainder? It is the <b>height</b> of the graph. Drag the dot.'},
 {t:'mc',q:'Dividing by $x+3$. Which number do u put in?',a:'$-3$',w:['$3$','$0$'],y:'$x+3=0$ gives $x=-3$.'},
 {t:'num',q:'Find the remainder of $(x^3-2x+5)\\div(x+2)$',f:'remainder@1',hint:'Find $P(-2)$.',y:'$-8+4+5=1$.'},
 {t:'num',q:'All u: $x^3+kx^2-3x+1$ divided by $x+2$ leaves 5',f:'k =@3/2',hint:'$P(-2)=5$ gives $-8+4k+6+1=5$.',y:'$4k-1=5$, so $k=\\frac{3}{2}$.'}]},
'2.2':{t:'Factor big polynomials',sum:['$P(b)=0$ means $(x-b)$ is a factor','Try the factors of the last number','Find one, divide, factor the rest'],steps:[
 {t:'mc',g:1,q:'Guess: $P(3)=0$. So $P(x)$ divides evenly by...',a:'$x-3$',w:['$x+3$','$3x$']},
 {t:'see',h:'Remainder 0 = factor',b:'If $P(b)=0$, then $(x-b)$ is a factor.<br>Same idea: $12\\div4$ has remainder 0, so 4 is a factor.'},
 {t:'sort',q:'Is it a factor of $x^3-7x+6$?',b:['factor','not a factor'],m:[['$x-1$',0],['$x-2$',0],['$x+1$',1],['$x+3$',0]],y:'$P(1)=0$, $P(2)=0$, $P(-3)=0$. But $P(-1)=12$.'},
 {t:'see',h:'Which numbers to try?',b:'Try the factors of the <b>last number</b>, plus and minus.<br>For $x^3-7x+6$: $\\pm1,\\pm2,\\pm3,\\pm6$.<br>If there is a number in front, also try fractions: last over front.'},
 {t:'mc',q:'$2x^3+x^2-7x-6$. Which number is worth trying?',a:'$-\\frac{3}{2}$',w:['$\\frac{2}{5}$','$4$'],y:'Top goes into 6. Bottom goes into 2.'},
 {t:'order',q:'Factor a cubic, first to last',o:['Take out a common factor','Try numbers until $P(b)=0$','Divide by $(x-b)$','Factor the quadratic that is left'],y:'One good number does most of the work.'},
 {t:'see',h:'Watch me do one',b:'$2x^3+3x^2-8x+3$',wk:['$P(1)=2+3-8+3=0$, so $(x-1)$','Divide: $2x^2+5x-3$','Factor: $(2x-1)(x+3)$','$(x-1)(2x-1)(x+3)$']},
 {t:'num',q:'Finish it: $x^3-7x+6$',wk:['$P(1)=0$, so $(x-1)$','Divide: $x^2+x-6$'],f:'all factors@f:(x-1)(x-2)(x+3)!fac',hint:'Two numbers that multiply to −6 and add to 1.',y:'3 and −2. So $(x-1)(x+3)(x-2)$.'},
 {t:'num',q:'All u: factor $x^3-4x^2+x+6$',f:'factored@f:(x+1)(x-2)(x-3)!fac',hint:'Try $-1$: $-1-4-1+6=0$.',y:'Divide by $(x+1)$: $x^2-5x+6=(x-2)(x-3)$.'},
 {t:'see',h:'Shortcuts to spot',b:'$a^2-b^2=(a-b)(a+b)$<br>$a^3-b^3=(a-b)(a^2+ab+b^2)$<br>$a^3+b^3=(a+b)(a^2-ab+b^2)$<br>Signs: <b>S</b>ame, <b>O</b>pposite, <b>A</b>lways <b>P</b>ositive.'},
 {t:'num',q:'Factor $x^3-27$',f:'factored@f:(x-3)(x^2+3x+9)!fac',hint:'$27=3^3$. SOAP: same, opposite, always positive.',y:'$(x-3)(x^2+3x+9)$. The quadratic does not factor more.'}]},
'2.3':{t:'Solve polynomial equations',sum:['Make one side 0','Factor, then each factor = 0','Never divide by $x$'],steps:[
 {t:'mc',g:1,q:'Guess: two numbers multiply to 0. So...',a:'one of them is 0',w:['they are both 0','one is negative']},
 {t:'see',h:'That is the whole trick',b:'Make one side 0. Factor. Then each factor can be 0.<br>$(x-1)(x+4)=0$ gives $x=1$ or $x=-4$.'},
 {t:'num',q:'Solve $x(x-5)(2x+3)=0$',f:'x =@s:0,5,-3/2',hint:'$2x+3=0$ gives $x=-\\frac{3}{2}$. There are 3 answers.',y:'$0$, $5$ and $-\\frac{3}{2}$.'},
 {t:'mc',q:'Someone solves $x^3=9x$ by dividing both sides by $x$. What went wrong?',a:'they lost $x=0$',w:['nothing','they lost $x=9$'],y:'Move it instead: $x^3-9x=0$.'},
 {t:'num',q:'Finish it: $x^3=9x$',wk:['$x^3-9x=0$','$x(x^2-9)=0$','$x(x-3)(x+3)=0$'],f:'x =@s:0,3,-3',hint:'3 factors, 3 answers.',y:'$x=0$, $3$ and $-3$.'},
 {t:'see',h:'When it will not factor',b:'Use the quadratic formula.<br>$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$<br>If $b^2-4ac$ is negative, that part has no real answers.'},
 {t:'sort',q:'How many real answers?',b:['2','1','none'],m:[['$x^2+4=0$',2],['$x^2-5=0$',0],['$x^2-6x+9=0$',1],['$x^2+x+1=0$',2]],y:'Check $b^2-4ac$. Positive: 2. Zero: 1. Negative: none.'},
 {t:'see',h:'Watch me do one',b:'$x^3-3x^2-2x+4=0$',wk:['$P(1)=0$, so $(x-1)$','Divide: $x^2-2x-4$. It does not factor','$x=\\frac{2\\pm\\sqrt{4+16}}{2}=1\\pm\\sqrt{5}$','$x=1$, $1+\\sqrt{5}$, $1-\\sqrt{5}$']},
 {t:'num',q:'All u: solve $x^3+x^2-10x+8=0$',f:'x =@s:1,2,-4',hint:'Try 1 first. Then divide.',y:'$(x-1)(x^2+2x-8)=(x-1)(x-2)(x+4)$.'},
 {t:'mc',q:'On a graph, the real answers are...',a:'where it hits the $x$-axis',w:['the tops and bottoms','the $y$-intercept'],y:'$P(x)=0$ means height 0.'}]},
'2.4':{t:'Families of graphs',sum:['Same zeros = same family','$y=k(x-r)(x-s)...$','One point finds $k$'],steps:[
 {t:'mc',g:1,q:'Guess: can 2 different graphs have the same zeros?',a:'yes, lots',w:['no','only 2']},
 {t:'sim',s:'mg',arg:'fam',h:'Meet the family',b:'Drag the dot. Watch the 3 zeros.'},
 {t:'sort',q:'Same family as $y=(x-1)(x+3)$?',b:['same family','not'],m:[['$5(x-1)(x+3)$',0],['$-(x-1)(x+3)$',0],['$(x+1)(x-3)$',1],['$x(x+3)$',1]],y:'Same brackets, any number in front.'},
 {t:'num',q:'Finish it: zeros $-1,2,4$ and the $y$-intercept is 24',wk:['$y=k(x+1)(x-2)(x-4)$','$24=k(1)(-2)(-4)$'],f:'k =@3',hint:'$(1)(-2)(-4)=8$',y:'$24=8k$, so $k=3$.'},
 {t:'see',h:'Zeros with roots',b:'$1\\pm\\sqrt{3}$ come as a pair. Turn them into one quadratic.',wk:['$x-1=\\pm\\sqrt{3}$','$(x-1)^2=3$','$x^2-2x-2=0$']},
 {t:'num',q:'Which quadratic has zeros $2\\pm\\sqrt{5}$? Use $k=1$.',f:'y =@f:x^2-4x-1',hint:'$(x-2)^2=5$. Now expand it.',y:'$x^2-4x+4-5=x^2-4x-1$.'},
 {t:'mc',q:'$y=k(x-1)(x+3)$. What do u need to find $k$?',a:'one more point',w:['both zeros again','the degree'],y:'Put the point in for $x$ and $y$. Then solve for $k$.'},
 {t:'num',q:'All u: zeros $2$ and $\\pm\\sqrt{5}$, $y$-intercept 30',f:'y =@f:3(x-2)(x^2-5)',hint:'$y=k(x-2)(x^2-5)$. Put in $(0,30)$.',y:'$30=k(-2)(-5)=10k$, so $k=3$.'}]},
'2.5':{t:'Inequalities',sum:['Make one side 0, factor, mark the zeros','Test one number in each part','$\\le$ and $\\ge$ include the zeros'],steps:[
 {t:'mc',g:1,q:'Guess: $P(x)>0$ is asking where the graph is...',a:'above the $x$-axis',w:['to the right','going up']},
 {t:'sim',s:'mg',arg:'ine',h:'Above or below?',b:'Drag the dot along the graph.'},
 {t:'see',h:'No graph? Test numbers',b:'The zeros cut the number line into parts. The sign can only change at a zero.<br>Test one easy number in each part.'},
 {t:'sort',q:'$(x-1)(x+2)$ is + or − at...',b:['+','−'],m:[['$x=5$',0],['$x=0$',1],['$x=-3$',0],['$x=-1$',1]],y:'At 0: $(-1)(2)=-2$, so −.'},
 {t:'num',q:'Finish it: $(x-1)(x+2)<0$',wk:['Zeros: 1 and −2','Left: +. Middle: −. Right: +','We want −, so the middle'],f:'answer@i:-2<x<1',hint:'Between −2 and 1. The ends do not count, because it says $<$.',y:'$-2<x<1$'},
 {t:'mc',q:'Now it says $(x-1)(x+2)\\le0$. What changes?',a:'−2 and 1 count too',w:['nothing','it flips'],y:'$\\le$ means "or equal to 0", so $-2\\le x\\le1$.'},
 {t:'mc',q:'$-2x>6$. So...',a:'$x<-3$',w:['$x>-3$','$x<3$'],y:'Divide by a negative = flip the sign.'},
 {t:'mc',q:'What happens to the sign at a bounce, like $(x-3)^2$?',a:'it stays the same',w:['it changes','it turns 0 forever'],y:'It touches the axis and goes back.'},
 {t:'num',q:'All u: solve $x^3-4x\\ge0$',f:'answer@i:-2<=x<=0 or x>=2',hint:'$x(x-2)(x+2)$. Zeros −2, 0, 2. Test −3, −1, 1, 3.',y:'Signs: −, +, −, +. So $-2\\le x\\le0$ or $x\\ge2$.'}]}
});
})();
