/* math unit 6, exponential + log functions: from-zero lessons */
(()=>{const {mg,mt:{br,pl,co},snap}=PRO,lg=Math.log10,l2=Math.log2;
mg.exp={x:[-4,4,1],y:[-1,9,1,2],v:{b:2},fn:[(x,v)=>v.b**x],ha:[0],pt:[[0,1]],sl:[['b','base $b$',.25,4,.25]],eq:v=>`y=${v.b==Math.round(v.b)?v.b:'('+v.b+')'}^x`,
 go:[['Make it grow faster than $2^x$',v=>v.b>2],['Now make it shrink',v=>v.b<1]],t:v=>v.b==1?'flat: 1 to any power is 1':'',end:'Bigger than 1 grows. Between 0 and 1 shrinks. Always through $(0,1)$.'};
mg.inv={x:[-4,9,1],y:[-4,9,1,2],v:{t:0},fn:[{f:x=>2**x,c:0},{f:x=>x>0?l2(x):NaN,c:1}],li:[[1,0]],key:[[0,'$2^x$'],[1,'$\\log_2x$']],dr:[{at:v=>[v.t,2**v.t],to:(v,x,y)=>{v.t=snap(y>1.5?l2(y):x,1,-2,3)}}],pt:v=>[[2**v.t,v.t]],
 t:v=>{const p=v.t<0?'\\frac{1}{'+2**-v.t+'}':2**v.t;return `$(${v.t},${p})$ and $(${p},${v.t})$`},go:[['Drag the dot to $(3,8)$',v=>v.t==3],['Now drag it to $(0,1)$',v=>v.t==0]],end:'The log graph has the same points, with $x$ and $y$ swapped.'};
mg.lgt={x:[-5,10,1,3],y:[-4,4,1,1],v:{d:0,c:0},fn:[{f:x=>x>0?lg(x):NaN,c:'g',d:1},{f:(x,v)=>x>v.d?lg(x-v.d)+v.c:NaN,c:0}],va:v=>[v.d],dr:[{at:v=>[v.d+1,v.c],to:(v,x,y)=>{v.d=snap(x-1,1,-4,5);v.c=snap(y,1,-3,3)}}],eq:v=>`y=\\log ${v.d?br(v.d):'x'}${pl(v.c)}`,
 go:[['Move the wall to $x=-3$',v=>v.d==-3],['Now right 2, up 1 from the grey one',v=>v.d==2&&v.c==1]],end:'The wall moves with $d$. Only $x$ right of the wall works.'};
mg.db={x:[0,4,1,1],y:[0,1100,100,2],v:{n:1},fn:[x=>10**x],pt:v=>[[v.n,Math.min(10**v.n,1100)]],sl:[['n','steps up',0,3,1]],t:v=>`${v.n} step${v.n==1?'':'s'} up = $10^${v.n}=${10**v.n}$ times`,go:[['Go 2 steps up the scale',v=>v.n==2],['Now 3 steps',v=>v.n==3]],end:'3 steps is 1000 times, not 30 times.'};
PRO.math(6,{
'6.1':{t:'Exponentials + their inverse',sum:['$y=b^x$ always goes through $(0,1)$','$b>1$ grows, $0<b<1$ shrinks','The inverse swaps $x$ and $y$'],steps:[
 {t:'mc',g:1,q:'Guess: fold a paper 5 times. How many layers?',a:'32',w:['10','5']},
 {t:'see',h:'That was $2^x$',b:'Every fold <b>doubles</b> it: 2, 4, 8, 16, 32.<br>$x$ is in the <b>exponent</b>, so it is an <b>exponential</b> function.'},
 {t:'sim',s:'mg',arg:'exp',h:'Change the base',b:'Black dot = $(0,1)$. Does it ever move?'},
 {t:'sort',q:'Growth or decay?',b:['growth','decay'],m:[['$y=3^x$',0],['$y=(\\frac{1}{2})^x$',1],['$y=1.05^x$',0],['$y=0.9^x$',1]],y:'Look at the base. Bigger than 1 grows.'},
 {t:'num',q:'Find $2^{-3}$ as a fraction',f:'@1/8',hint:'A negative exponent means 1 over.',y:'$\\frac{1}{2^3}=\\frac{1}{8}$.',no:['-8','-6']},
 {t:'mc',q:'Can $2^x$ ever be 0 or negative?',a:'no, never',w:['yes, if $x$ is negative','yes, at $x=0$'],y:'It gets close to 0. So the HA is $y=0$.'},
 {t:'sim',s:'mg',arg:'inv',h:'Meet its mirror twin',b:'The <b>inverse</b> undoes $2^x$. Blue is $2^x$, orange is its inverse.'},
 {t:'num',q:'$(5,32)$ is on $y=2^x$. Which point is on the inverse?',f:'point@p:32,5',hint:'Swap $x$ and $y$.',y:'$(32,5)$'},
 {t:'match',q:'$y=2^x$ and its inverse',m:[['$2^x$ goes through','$(0,1)$'],['the inverse goes through','$(1,0)$'],['$2^x$ has the asymptote','$y=0$'],['the inverse has the asymptote','$x=0$']],y:'Everything swaps.'}]},
'6.2':{t:'What is a log?',sum:['A log <b>is</b> an exponent','$\\log_bx=y$ means $b^y=x$','No base written = base 10'],steps:[
 {t:'mc',g:1,q:'Guess: 2 to what power makes 8?',a:'3',w:['4','6']},
 {t:'see',h:'U just did a log',b:'$\\log_28$ asks: <b>2 to what power makes 8?</b><br>$2^3=8$, so $\\log_28=3$.'},
 {t:'num',q:'Find $\\log_525$',f:'@2',hint:'5 to what power makes 25?',y:'$5^2=25$.',no:['5','20']},
 {t:'match',q:'Match the log to its answer',m:[['$\\log_381$','4'],['$\\log_232$','5'],['$\\log_71$','0'],['$\\log_99$','1']],y:'Ask: base to what power?'},
 {t:'see',h:'Switch forms',b:'$\\log_bx=y$ and $b^y=x$ say the same thing.<br>The small number is the <b>base</b> in both.'},
 {t:'match',q:'Match the same fact',m:[['$\\log_5125=3$','$5^3=125$'],['$\\log_31=0$','$3^0=1$'],['$\\log1000=3$','$10^3=1000$']],y:'No small number means base 10.'},
 {t:'num',q:'Find $\\log_3\\frac{1}{9}$',f:'@-2',hint:'$9=3^2$. A fraction means a negative exponent.',y:'$3^{-2}=\\frac{1}{9}$.'},
 {t:'sort',q:'Can u take this log?',b:['yes','no'],m:[['$\\log5$',0],['$\\log0$',1],['$\\log(-4)$',1],['$\\log0.01$',0]],y:'The inside must be positive. The <b>answer</b> can be negative.'},
 {t:'num',q:'Finish it: $\\log_432$',wk:['$4^y=32$','$2^{2y}=2^5$','$2y=5$'],f:'y =@5/2',hint:'Divide by 2.',y:'$\\frac{5}{2}$'},
 {t:'num',q:'All u: $\\log_{27}9$',f:'@2/3',hint:'Use base 3: $3^{3y}=3^2$.',y:'$3y=2$, so $\\frac{2}{3}$.'}]},
'6.3':{t:'Move log graphs',sum:['Same letters, same jobs: $a,k,d,c$','The wall is at $x=d$','The inside must be more than 0'],steps:[
 {t:'mc',g:1,q:'Guess: $y=\\log(x-4)$ moves the log graph...',a:'right 4',w:['left 4','down 4']},
 {t:'see',h:'Start with 2 easy points',b:'$\\log1=0$ gives $(1,0)$.<br>$\\log10=1$ gives $(10,1)$.<br>Wall at $x=0$.',gr:{x:[-1,12,1,3],y:[-2,2,1,1],fn:[x=>x>0?lg(x):NaN],va:[0],pt:[[1,0],[10,1]],alt:'y = log x through (1,0) and (10,1)'}},
 {t:'sim',s:'mg',arg:'lgt',h:'Drag the log graph',b:'Grey dashes = $y=\\log x$. Watch the wall.'},
 {t:'num',q:'Where is the wall of $y=2\\log(x+7)-1$?',f:'x =@s:-7',hint:'$x+7=0$',y:'$x=-7$. The 2 and −1 do not move it sideways.',no:['7']},
 {t:'num',q:'What is the domain of $y=\\log(x-5)$?',f:'domain@i:x>5',hint:'The inside must be more than 0.',y:'$x-5>0$, so $x>5$.'},
 {t:'num',q:'Domain of $y=\\log(6-2x)$',f:'domain@i:x<3',hint:'$6-2x>0$. Careful when u divide by a negative.',y:'$-2x>-6$, so $x<3$.'},
 {t:'see',h:'Watch me move a point',b:'$(10,1)$ on $\\log x$. Where on $y=2\\log(x+3)-1$?',wk:['$x$: $10-3=7$','$y$: $2(1)-1=1$','$(7,1)$']},
 {t:'num',q:'All u: $(10,1)$ on $\\log x$. Where on $y=-3\\log(x-2)+5$?',f:'new point@p:12,2',hint:'$x$: add 2. $y$: times −3, then add 5.',y:'$10+2=12$ and $-3+5=2$.'}]},
'6.4':{t:'Power law + change of base',sum:['$\\log x^n=n\\log x$','$\\log_bm=\\frac{\\log m}{\\log b}$','Stuck in an exponent? Log both sides'],steps:[
 {t:'mc',g:1,q:'Guess: $\\log100=2$. What is $\\log100^3$?',a:'6',w:['8','5']},
 {t:'see',h:'The exponent jumps out',b:'$100^3$ is $100\\times100\\times100$, so the log is $2+2+2$.<br><b>Power law:</b> $\\log x^n=n\\log x$'},
 {t:'num',q:'Find $\\log_28^5$',f:'@15',hint:'$5\\times\\log_28$',y:'$5\\times3=15$.'},
 {t:'num',q:'Find $\\log_7\\sqrt[3]{49}$',f:'@2/3',hint:'A cube root is the power $\\frac{1}{3}$.',y:'$\\frac{1}{3}\\times2=\\frac{2}{3}$.'},
 {t:'see',h:'Any base on ur calculator',b:'<b>Change of base:</b><br>$\\log_bm=\\frac{\\log m}{\\log b}$<br>The base goes on the bottom.'},
 {t:'mc',q:'$\\log_320$ is...',a:'$\\frac{\\log20}{\\log3}$',w:['$\\frac{\\log3}{\\log20}$','$\\log\\frac{20}{3}$'],y:'Base = bottom. And it is 2 logs, not 1.'},
 {t:'num',q:'Find $\\log_320$ to 2 decimals',f:'about@2.73!.004',hint:'$\\log20\\div\\log3$',y:'About 2.73. Check: $3^{2.73}\\approx20$.'},
 {t:'see',h:'Watch me find an exponent',b:'&#36;500 grows 6% a year. When is it &#36;800?',wk:['$800=500(1.06)^t$','$1.6=1.06^t$','$\\log1.6=t\\log1.06$','$t=\\frac{\\log1.6}{\\log1.06}\\approx8.07$ years']},
 {t:'num',q:'Finish it: $2^t=50$, to 2 decimals',wk:['$t\\log2=\\log50$','$t=\\frac{\\log50}{\\log2}$'],f:'t ≈@5.64!.003',hint:'Type log 50 ÷ log 2.',y:'About 5.64.'},
 {t:'num',q:'All u: &#36;200 grows 5% a year. How many years until &#36;300? 1 decimal.',f:'years@8.31!.01',hint:'$1.5=1.05^t$',y:'$\\frac{\\log1.5}{\\log1.05}\\approx8.3$.'}]},
'6.5':{t:'Log scales',sum:['1 step up = 10 times more','pH $=-\\log[\\text{H}^+]$, lower = more acid','Sound: 10 dB = 10 times more intense'],steps:[
 {t:'mc',g:1,q:'Guess: a magnitude 7 earthquake is how many times more intense than a 5?',a:'100',w:['2','20']},
 {t:'sim',s:'mg',arg:'db',h:'Climb the scale',b:'Each step means times 10.'},
 {t:'num',q:'Magnitude 6.5 and magnitude 3.5. How many times more intense?',f:'times@1000',hint:'3 steps apart: $10^3$.',y:'$10^{6.5-3.5}=1000$.',no:['3','30']},
 {t:'see',h:'pH measures acid',b:'pH $=-\\log[\\text{H}^+]$<br>Lower pH = <b>more</b> acid. 7 is neutral.'},
 {t:'sort',q:'Acid, neutral or basic?',b:['acid','neutral','basic'],m:[['pH 2',0],['pH 7',1],['pH 11',2],['pH 5.5',0]],y:'Under 7 is acid. Over 7 is basic.'},
 {t:'num',q:'$[\\text{H}^+]=10^{-4}$ mol/L. Find the pH.',f:'pH@4',hint:'$-\\log10^{-4}$',y:'$-(-4)=4$.'},
 {t:'num',q:'pH is 3. Find $[\\text{H}^+]$ in mol/L.',f:'[H⁺] =@0.001',hint:'Go backwards: $10^{-\\text{pH}}$',y:'$10^{-3}=0.001$.'},
 {t:'see',h:'Sound is in tens',b:'$\\beta_2-\\beta_1=10\\log\\frac{I_2}{I_1}$',wk:['85 dB and 60 dB','$25=10\\log\\frac{I_2}{I_1}$','$2.5=\\log\\frac{I_2}{I_1}$','$10^{2.5}\\approx316$ times']},
 {t:'num',q:'Finish it: 90 dB and 70 dB. How many times more intense?',wk:['$20=10\\log\\frac{I_2}{I_1}$','$2=\\log\\frac{I_2}{I_1}$'],f:'times@100',hint:'$10^2$',y:'100 times.'},
 {t:'num',q:'All u: a sound is 1000 times more intense than a 40 dB sound. How loud is it?',f:'dB@70',hint:'$10\\log1000=30$',y:'$40+30=70$ dB.'}]}
});
})();
