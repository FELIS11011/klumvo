/* math unit 7, solving exponential + log equations: from-zero lessons */
(()=>{const {mg,snap}=PRO,lg=Math.log10;
mg.meet={x:[-1,5,1],y:[-2,28,2,5],v:{x:1},fn:[x=>3**x],li:[[0,20,1]],dr:[{at:v=>[v.x,3**v.x],to:(v,x,y)=>{const p=y>2?Math.log(Math.max(y,.5))/Math.log(3):x;v.x=snap(p,.01,0,3);const w=Math.log(20)/Math.log(3);if(Math.abs(v.x-w)<.03)v.x=2.73}}],key:[[0,'$3^x$'],[1,'$20$']],t:v=>`$3^{${v.x}}\\approx${+(3**v.x).toFixed(1)}$`,
 go:[['Drag the dot up to the orange line',v=>v.x==2.73]],end:'$3^x=20$ at about 2.73. Next: get that with no graph.'};
mg.half={x:[0,40,4,2],y:[0,170,20,2],v:{t:0},fn:[x=>160*.5**(x/8)],dr:[{at:v=>[v.t,160*.5**(v.t/8)],to:(v,x)=>{v.t=snap(x,1,0,40)}}],t:v=>`day $${v.t}$: $${+(160*.5**(v.t/8)).toFixed(1)}$ g`,go:[['Find when half of the 160 g is left',v=>v.t==8],['Find when half of <b>that</b> is left',v=>v.t==16]],end:'80 g at 8 days, 40 g at 16. The <b>half-life</b> is 8 days.'};
mg.ext={x:[-5,6,1],y:[-3,5,1,2],v:{x:2},fn:[x=>x>1?Math.log2(x-1)+Math.log2(x+1):NaN],li:[[0,3,1]],va:[1],dr:[{at:v=>[v.x,v.x>1?Math.log2(v.x*v.x-1):0],to:(v,x)=>{v.x=snap(x,1,-4,5)}}],key:[[0,'left side'],[1,'3']],t:v=>v.x>1?`$x=${v.x}$ works. Left side $=${+Math.log2(v.x*v.x-1).toFixed(2)}$`:`$x=${v.x}$: log of ${v.x-1<0?'a negative':'0'}. <b>No graph here</b>`,
 go:[['Drag to $x=-3$. Is there a graph?',v=>v.x==-3],['Find where the left side is 3',v=>v.x==3]],end:'Only $x=3$. The $-3$ is fake.'};
PRO.math(7,{
'7.1':{t:'Same base',sum:['Write both sides with the same base','Same base: exponents are equal','$\\frac{1}{b^n}=b^{-n}$ and $\\sqrt[n]{b}=b^{1/n}$'],steps:[
 {t:'mc',g:1,q:'Guess: $2^x=2^5$. So $x$ is...',a:'5',w:['2','10']},
 {t:'see',h:'Same base? Drop it',b:'If the bases match, the <b>exponents</b> must be equal.<br>So the game is: make the bases match.'},
 {t:'match',q:'Write each one as a power',m:[['$32$','$2^5$'],['$27$','$3^3$'],['$125$','$5^3$'],['$\\frac{1}{4}$','$2^{-2}$'],['$\\sqrt{3}$','$3^{1/2}$']],y:'1 over = negative. Root = fraction.'},
 {t:'num',q:'Solve $3^x=81$',f:'x =@s:4',hint:'$81=3^4$',y:'3, 9, 27, 81. That is 4.',no:['27']},
 {t:'num',q:'$9^{x+1}=3^{?}$ What is the exponent on 3?',f:'exponent@f:2x+2',hint:'$9=3^2$. Multiply the <b>whole</b> $x+1$ by 2.',y:'$2(x+1)=2x+2$.',no:['2x+1']},
 {t:'see',h:'Watch me do one',b:'$9^{x+1}=27^{x-2}$',wk:['$(3^2)^{x+1}=(3^3)^{x-2}$','$2x+2=3x-6$','$x=8$']},
 {t:'num',q:'Finish it: $4^{x+1}=8^x$',wk:['$2^{2(x+1)}=2^{3x}$','$2x+2=3x$'],f:'x =@s:2',hint:'Take $2x$ from both sides.',y:'$x=2$. Check: $4^3=64=8^2$.'},
 {t:'num',q:'All u: solve $5^{2x-1}=\\frac{1}{25}$',f:'x =@s:-1/2',hint:'$\\frac{1}{25}=5^{-2}$',y:'$2x-1=-2$, so $x=-\\frac{1}{2}$.'}]},
'7.2':{t:'Log both sides',sum:['Bases do not match? Log both sides','Exponents come down in front','Halving over and over: $A=A_0(\\frac{1}{2})^{t/h}$'],steps:[
 {t:'mc',g:1,q:'Guess: $3^x=20$. $x$ is between...',a:'2 and 3',w:['3 and 4','6 and 7']},
 {t:'sim',s:'mg',arg:'meet',h:'Find it on the graph',b:'20 is not a nice power of 3.'},
 {t:'see',h:'Now with no graph',b:'Log both sides. The exponent comes down.',wk:['$\\log3^x=\\log20$','$x\\log3=\\log20$','$x=\\frac{\\log20}{\\log3}\\approx2.73$']},
 {t:'num',q:'Finish it: $7^x=50$, to 2 decimals',wk:['$x\\log7=\\log50$'],f:'x ≈@2.01!.003',hint:'$\\log50\\div\\log7$',y:'About 2.01, since $7^2=49$.'},
 {t:'mc',q:'$2\\cdot3^x=10$. First move?',a:'divide by 2',w:['write $6^x=10$','log both sides right away'],y:'$2\\cdot3^x$ is not $6^x$. Get the power alone first.'},
 {t:'order',q:'Solve $5^{x+1}=2^{3x}$',o:['$(x+1)\\log5=3x\\log2$','$x\\log5+\\log5=3x\\log2$','$\\log5=x(3\\log2-\\log5)$','$x=\\frac{\\log5}{3\\log2-\\log5}$'],y:'Log, open the bracket, group the $x$s, divide. About 3.42.'},
 {t:'sim',s:'mg',arg:'half',h:'Half, then half again',b:'160 g of a radioactive sample.'},
 {t:'num',q:'All u: 80 g decays to 10 g in 12 days. Find the half-life.',f:'half-life@4#days',hint:'80, 40, 20, 10. How many halves?',y:'3 halves in 12 days, so 4 days each.',no:['3']},
 {t:'num',q:'$A=100(\\frac{1}{2})^{t/5}$. When is 30 left? 1 decimal.',f:'t ≈@8.68!.012',hint:'$0.3=(0.5)^{t/5}$. Log both sides, then times 5.',y:'$t=5\\cdot\\frac{\\log0.3}{\\log0.5}\\approx8.7$.'}]},
'7.2b':{t:'Hidden quadratics',of:'7.2',sum:['$4^x$ is $(2^x)^2$','Let $u=2^x$, then factor','$u$ must be positive'],steps:[
 {t:'mc',g:1,q:'Guess: $4^x$ is the same as...',a:'$(2^x)^2$',w:['$2\\cdot2^x$','$2^x+2$']},
 {t:'see',h:'Spot the pattern',b:'$4^x-2^x-12=0$ is a quadratic in disguise.<br>Let $u=2^x$. It turns into $u^2-u-12=0$.'},
 {t:'num',q:'$9^x-4\\cdot3^x+3=0$. Let $u=3^x$. Write the left side with $u$.',f:'left side@f:u^2-4u+3',hint:'$9^x=(3^x)^2=u^2$',y:'$u^2-4u+3$'},
 {t:'see',h:'Watch me finish mine',b:'$4^x-2^x-12=0$',wk:['$u^2-u-12=0$','$(u-4)(u+3)=0$','$2^x=4$ gives $x=2$','$2^x=-3$ is impossible']},
 {t:'mc',q:'Why is $2^x=-3$ impossible?',a:'powers of 2 are always positive',w:['3 is odd','$x$ would be a fraction'],y:'Throw out any $u$ that is 0 or negative.'},
 {t:'num',q:'Finish it: $9^x-4\\cdot3^x+3=0$',wk:['$(u-1)(u-3)=0$','$3^x=1$ or $3^x=3$'],f:'x =@s:0,1',hint:'3 to what power is 1? And 3?',y:'$x=0$ and $x=1$.'},
 {t:'see',h:'A cousin: take it out',b:'$2^{x+3}+2^x=72$',wk:['$2^{x+3}=2^x\\cdot8$','$2^x(8+1)=72$','$2^x=8$, so $x=3$']},
 {t:'num',q:'Finish it: $3^{x+1}+3^x=36$',wk:['$3^x(3+1)=36$'],f:'x =@s:2',hint:'$3^x=9$',y:'$36\\div4=9=3^2$.'},
 {t:'num',q:'All u: solve $4^x-6\\cdot2^x+8=0$',f:'x =@s:1,2',hint:'$u^2-6u+8=(u-2)(u-4)$',y:'$2^x=2$ or $2^x=4$.'}]},
'7.3':{t:'Log laws',sum:['Multiply inside = add outside','Divide inside = subtract outside','No law for $\\log(m+n)$'],steps:[
 {t:'mc',g:1,q:'Guess: $\\log10+\\log100=1+2$. That is the log of...',a:'1000',w:['110','200']},
 {t:'see',h:'Multiply turns into add',b:'$\\log(mn)=\\log m+\\log n$<br>$\\log\\frac{m}{n}=\\log m-\\log n$<br>$\\log m^n=n\\log m$'},
 {t:'num',q:'Find $\\log_24+\\log_28$',f:'@5',hint:'$\\log_2(4\\times8)$ or just $2+3$.',y:'$\\log_232=5$.',no:['32']},
 {t:'num',q:'Find $\\log_354-\\log_32$',f:'@3',hint:'Subtract means divide: $\\log_327$.',y:'$3^3=27$.'},
 {t:'sort',q:'True or false?',b:['true','false'],m:[['$\\log6=\\log2+\\log3$',0],['$\\log5=\\log2+\\log3$',1],['$\\log2^4=4\\log2$',0],['$\\frac{\\log8}{\\log2}=\\log4$',1]],y:'Add goes with multiply, so $2\\times3$. And $\\frac{\\log8}{\\log2}=3$.'},
 {t:'see',h:'Squish into 1 log',b:'$2\\log x+\\log(x+1)-\\log5$',wk:['Powers first: $\\log x^2+\\log(x+1)-\\log5$','Add = multiply: $\\log x^2(x+1)-\\log5$','Subtract = divide: $\\log\\frac{x^2(x+1)}{5}$']},
 {t:'num',q:'Finish it: $3\\log2+\\log5=\\log\\,?$',wk:['$\\log2^3+\\log5$','$\\log8+\\log5$'],f:'inside@40',hint:'Add = multiply.',y:'$8\\times5=40$.',no:['13','30']},
 {t:'num',q:'All u: $2\\log6-\\log4=\\log\\,?$',f:'inside@9',hint:'$\\log36-\\log4$',y:'$36\\div4=9$.'},
 {t:'num',q:'Simplify $\\log(x^2-9)-\\log(x-3)$ to one log. What is inside?',f:'inside@f:x+3',hint:'Factor $x^2-9$, then cancel.',y:'$\\frac{(x-3)(x+3)}{x-3}=x+3$. It needs $x>3$.'}]},
'7.4':{t:'Solve log equations',sum:['Squish to 1 log on a side','log = number? Switch forms','Always check: inside must be positive'],steps:[
 {t:'mc',g:1,q:'Guess: $\\log_2x=5$. So $x$ is...',a:'32',w:['10','25']},
 {t:'see',h:'2 kinds',b:'<b>log = number:</b> switch forms. $\\log_2x=5$ gives $x=2^5$.<br><b>log = log:</b> the insides are equal. $\\log x=\\log7$ gives $x=7$.'},
 {t:'num',q:'Solve $\\log_3(x+1)=2$',f:'x =@s:8',hint:'$x+1=3^2$',y:'$x+1=9$, so $x=8$.',no:['5','9']},
 {t:'see',h:'Watch me do one',b:'$\\log_2(x-1)+\\log_2(x+1)=3$',wk:['$\\log_2[(x-1)(x+1)]=3$','$x^2-1=2^3=8$','$x^2=9$, so $x=3$ or $-3$','Now check both!']},
 {t:'sim',s:'mg',arg:'ext',h:'Check on the graph',b:'Same equation. Are 3 and −3 both real answers?'},
 {t:'mc',q:'Why does $x=-3$ fail there?',a:'it makes a log of a negative',w:['answers can not be negative','it is not a whole number'],y:'It is an <b>extraneous root</b>. Negative $x$ is fine if the insides stay positive.'},
 {t:'num',q:'Finish it: $\\log(x+6)-\\log x=1$',wk:['$\\log\\frac{x+6}{x}=1$','$\\frac{x+6}{x}=10$','$x+6=10x$'],f:'x =@s:2/3',hint:'$6=9x$',y:'$x=\\frac{2}{3}$. Both insides are positive.'},
 {t:'num',q:'All u: solve $\\log_6x+\\log_6(x-5)=2$',f:'x =@s:9',hint:'$x(x-5)=36$. Then check both answers.',y:'$x^2-5x-36=(x-9)(x+4)$. $-4$ fails, so only 9.',no:['-4']},
 {t:'num',q:'Solve $2\\log x=\\log(3x+10)$',f:'x =@s:5',hint:'$x^2=3x+10$. Then check.',y:'$(x-5)(x+2)=0$. $-2$ fails, so 5.'}]},
'7.5':{t:'Real life models',sum:['Growth, decay, interest or log scale?','Get the power alone, then log','Monthly: divide the rate by 12, times $t$ by 12'],steps:[
 {t:'mc',g:1,q:'Guess: &#36;100 at 10% a year. After 2 years?',a:'&#36;121',w:['&#36;120','&#36;110']},
 {t:'see',h:'Money formula',b:'$A=P(1+i)^n$<br>$P$ = start. $i$ = rate <b>each time</b>. $n$ = how many times.'},
 {t:'match',q:'12% a year. What is $i$?',m:[['paid yearly','0.12'],['paid monthly','0.01'],['paid twice a year','0.06']],y:'Divide 0.12 by how many times a year.'},
 {t:'num',q:'Paid monthly for 5 years. What is $n$?',f:'n =@60',hint:'12 times each year.',y:'$12\\times5=60$.'},
 {t:'match',q:'Pick the model',m:[['doubles every 3 h','$A_0(2)^{t/3}$'],['half-life of 3 h','$A_0(\\frac{1}{2})^{t/3}$'],['grows 3% an hour','$A_0(1.03)^t$'],['loses 3% an hour','$A_0(0.97)^t$']],y:'Lose 3% = keep 97%.'},
 {t:'see',h:'Watch me do one',b:'&#36;3000 at 4.8% a year, paid monthly. When is it &#36;4500?',wk:['$i=0.048\\div12=0.004$','$4500=3000(1.004)^{12t}$','$1.5=1.004^{12t}$','$12t=\\frac{\\log1.5}{\\log1.004}\\approx101.6$','$t\\approx8.5$ years']},
 {t:'num',q:'Finish it: 50 bacteria double every 4 h. When are there 600? 1 decimal.',wk:['$600=50(2)^{t/4}$','$12=2^{t/4}$','$\\frac{t}{4}=\\frac{\\log12}{\\log2}\\approx3.585$'],f:'t ≈@14.34!.006',hint:'Times 4.',y:'About 14.3 h.'},
 {t:'num',q:'All u: a &#36;20 000 car loses 15% a year. When is it &#36;10 000? 1 decimal.',f:'years@4.265!.012',hint:'$0.5=0.85^t$',y:'$\\frac{\\log0.5}{\\log0.85}\\approx4.3$ years.'}]}
});
})();
