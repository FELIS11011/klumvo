/* Grade 10 Science, unit 4: Light + optics. from-zero lessons + their machines, topic cards + marking words, equation boxes, refresher, process flowcharts, paper set.
   lessons: see lessons/LESSON GUIDE.md. decks, form, ref, flow, paper: see unit-more.js. made by build.js from "grade 10 science features (Dec 26)/lesson source" */
(()=>{
const {V,T,INK,slider}=PRO.kit;
const RD='#d9574c',BL='#4f86c9',GN='#3f8f5c',VI='#8a5bc0',YE='#e0a92e',GY='#7a8197';
const ray=(a,b,c=RD,o='',w=4)=>{const x=a[0]+(b[0]-a[0])*.55,y=a[1]+(b[1]-a[1])*.55,t=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI,l=Math.hypot(b[0]-a[0],b[1]-a[1]);return `<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${o}/>`+(l>34&&!/dash/.test(o)?`<path d="M-8 -7L7 0L-8 7Z" fill="${c}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${t.toFixed(1)})"/>`:'')};
const DASH='stroke-dasharray="7 7" opacity=".75"';
const arrow=(x,y0,y1,c,o='')=>{const u=y1<y0?-1:1,h=Math.min(12,Math.abs(y1-y0)*.45);return `<g ${o}><path d="M${x} ${y0}V${y1-u*h}" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M${x-10} ${y1-u*h}L${x} ${y1}L${x+10} ${y1-u*h}Z" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/></g>`};
const chips=(L,on,at='p')=>`<div class="mt-row" style="margin-top:14px">${L.map(([k,t])=>`<button class="ka-tool chip${k==on?' sel':''}" data-${at}="${k}" aria-pressed="${k==on}">${t}</button>`).join('')}</div>`;
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const two=(el,t)=>el.querySelector('.sim-l').insertAdjacentHTML('beforeend',`<span>${t}</span>`);
const at=(C,v)=>{let i=0;while(i<C.length-2&&v>C[i+1][0])i++;const[a,b]=[C[i],C[i+1]];return mix(a[1],b[1],Math.max(0,Math.min(1,(v-a[0])/(b[0]-a[0]))))};
const KEY=`<br><span class="dt" style="--c:${GN}"></span>object <span class="dt" style="--c:${VI}"></span>image`;
PRO.sims({
 /* flat mirror: i = r */
 sciMirror(el,done){el.innerHTML=V(360,232,'')+'<p class="sim-t"></p>'+slider('small angle',5,80,40);two(el,'big angle');const r=el.querySelector('input'),hit={};
 const go=()=>{const A=+r.value,a=A*Math.PI/180,cx=180,cy=196,L=176,R=58,p=(s,q)=>[cx+s*q*Math.sin(a),cy-q*Math.cos(a)],arc=s=>{const e=p(s,R);return `<path d="M${cx} ${cy}V${cy-R}A${R} ${R} 0 0 ${s>0?1:0} ${e[0].toFixed(1)} ${e[1].toFixed(1)}Z" fill="${s<0?'#bfe8dc':'#e2d6f5'}"/>`},lab=s=>A<26?T(cx+s*(96*Math.sin(a)+32),cy-92,A+'°'):T(cx+s*92*Math.sin(a/2),cy-92*Math.cos(a/2),A+'°');
  el.querySelector('.simv').innerHTML=arc(-1)+arc(1)+`<rect x="30" y="${cy}" width="300" height="9" rx="3" fill="#9cc4e4" stroke="#5f88ad" stroke-width="2"/>${Array.from({length:14},(_,i)=>`<path d="M${46+i*21} ${cy+11}l-10 12" stroke="${GY}" stroke-width="2.5"/>`).join('')}<path d="M${cx} ${cy}V20" stroke="${INK}" stroke-width="3" stroke-dasharray="8 7"/>${ray(p(-1,L),[cx,cy],RD,'',6)}${ray([cx,cy],p(1,L),RD,'',6)}${lab(-1)}${lab(1)}${T(cx+44,18,'normal','font-size="20"')}`;
  if(A<20)hit.s=1;if(A>65)hit.b=1;el.querySelector('.sim-t').innerHTML=`<b>i = ${A}° and r = ${A}°.</b> Always the same.<br>From the mirror itself it is ${90-A}°. Do not use that one.`;if(hit.s&&hit.b)done()};r.oninput=go;go()},
 /* curved mirror: move the object */
 sciCmirror(el,done){let cc=1;const f=46,hit={},mx=262,cy=112,h=34;
 const all=()=>{el.innerHTML=V(380,224,'')+'<p class="sim-t"></p>'+slider('far',0,100,0)+chips([['1','concave'],['0','convex']],cc?'1':'0','k');two(el,'close');const r=el.querySelector('input');r.oninput=go;go()};
 const go=()=>{const r=el.querySelector('input'),v=r.value/100,o=220-200*v,F=cc?f:-f,ox=mx-o,same=Math.abs(o-F)<3,di=same?1e6:1/(1/F-1/o),M=-di/o,ix=mx-di,iy=cy-h*M,R=2*f;let s=`<path d="M8 ${cy}H372" stroke="${INK}" stroke-width="2.5" stroke-dasharray="9 7"/>`;
  const k=cc?1:-1,b=k*24;s+=`<path d="M${mx-b} ${cy-92}Q${mx+b} ${cy} ${mx-b} ${cy+92}" fill="none" stroke="#5f88ad" stroke-width="8" stroke-linecap="round"/>`;const pts=cc?[['F',mx-f],['C',mx-R]]:[['F',mx+f],['C',mx+R]];pts.forEach(p=>{s+=`<circle cx="${p[1]}" cy="${cy}" r="5.5" fill="${INK}"/>${T(p[1],cy+28,p[0],'font-size="20"')}`});
  const tip=[ox,cy-h],far=(p,q,d)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]);return[q[0]+(q[0]-p[0])/L*d,q[1]+(q[1]-p[1])/L*d]},real=di>0&&!same;
  const h1=[mx,cy-h];s+=ray(tip,h1);let e1;if(cc){e1=real&&di<320?[ix,iy]:far(h1,[mx-f,cy],140);s+=ray(h1,far(h1,[mx-f,cy],real?Math.max(20,Math.hypot(di-f,iy-cy)+16):150))}else{s+=ray(h1,far([mx+f,cy],h1,110))+ray(h1,[mx+f,cy],RD,DASH,3)}
  const fy=cy-h*M;if(Math.abs(fy-cy)<96&&!same){const h2=[mx,fy];s+=ray(tip,h2,BL)+ray(h2,[real?Math.min(ix-16,mx-90):20,fy],BL);if(!real)s+=ray(h2,[ix,iy],BL,DASH,3)+ray([mx,cy-h],[ix,iy],RD,DASH,3)}
  s+=arrow(ox,cy,cy-h,GN);const vis=ix>4&&ix<376&&Math.abs(iy-cy)<108;if(vis&&!same)s+=arrow(ix,cy,iy,VI,di<0?'opacity=".6"':'');
  el.querySelector('.simv').innerHTML=s;const z=!cc?'x':same?'at':o>R+4?'past':o>R-4?'C':o>f?'mid':'in';hit[z]=1;
  el.querySelector('.sim-t').innerHTML={x:'<b>Convex:</b> smaller, upright, virtual. Every time.',past:'<b>Past C:</b> smaller, upside down, real.',C:'<b>At C:</b> same size, upside down, real.',mid:'<b>Between C and F:</b> bigger, upside down, real.'+(vis?'':' It is too far left to fit here.'),at:'<b>At F:</b> the rays never meet. No image.',in:'<b>Closer than F:</b> bigger, upright, virtual. It is behind the mirror.'+(vis?'':' It is too big to fit here.')}[z]+KEY;if(hit.past&&hit.mid&&hit.in)done()};
 el.onclick=e=>{const b=e.target.closest('[data-k]');if(b){cc=b.dataset.k=='1';all()}};all()},
 /* light at a flat surface. arg in = the light starts inside the water */
 sciRefract(el,done){const inn=el.dataset.arg=='in',N={water:1.33,glass:1.5,diamond:2.42},hit={};let m='water',A=inn?20:45;
 const all=()=>{el.innerHTML=V(360,262,'')+'<p class="sim-t"></p>'+slider('straight',0,85,A)+'<div class="ch"></div>';two(el,'slanted');const r=el.querySelector('input');r.oninput=go;el.querySelector('.ch').innerHTML=chips(Object.keys(N).map(k=>[k,k]),m,'k');go()};
 const go=()=>{A=+el.querySelector('input').value;const n=N[m],a=A*Math.PI/180,cx=180,cy=130,L=104,q=inn?Math.sin(a)*n:Math.sin(a)/n,c=Math.round(Math.asin(1/n)*180/Math.PI),tir=inn&&A>c,b=tir?0:inn&&A==c?Math.PI/2:Math.asin(q),col={water:'#a9dcf3',glass:'#cfe6ea',diamond:'#d9d4f2'}[m],B=Math.round(b*180/Math.PI);
  let s=`<rect y="${cy}" width="360" height="132" fill="${col}"/><path d="M0 ${cy}H360" stroke="#3f86b5" stroke-width="3"/><path d="M${cx} 12V250" stroke="${INK}" stroke-width="2.5" stroke-dasharray="8 7"/>${T(12,24,'air','text-anchor="start" font-size="20"')}${T(12,252,`${m}, n = ${N[m].toFixed(2)}`,'text-anchor="start" font-size="20"')}`;
  const d=inn?1:-1,src=[cx-L*Math.sin(a),cy+d*L*Math.cos(a)],ref=[cx+L*Math.sin(a),cy+d*L*Math.cos(a)],out=[cx+L*Math.sin(b),cy-d*L*Math.cos(b)];
  s+=ray(src,[cx,cy],RD,'',6);if(!tir)s+=ray([cx,cy],out,RD,'',6);s+=ray([cx,cy],ref,RD,tir?'':'opacity=".35"',tir?6:3);
  const t=(x,y,g)=>T(x,y,g);const lx=(q,g)=>g<36?62*Math.tan(q)+34:Math.min(66,34+g*.3);if(A>2)s+=t(cx-lx(a,A),cy+d*62+(A<36?8:-d*0+20*d+8),A+'°');if(!tir&&A>2)s+=t(cx+lx(b,B),cy-d*62+(B<36?8:-20*d+8),B+'°');el.querySelector('.simv').innerHTML=s;
  hit[m]=1;if(tir)hit.tir=1;el.querySelector('.sim-t').innerHTML=A<3?'<b>Along the normal:</b> no bend, but the speed still changes.':inn?(tir?`<b>Total internal reflection!</b> ${A}° is past the critical angle of ${c}°. No light gets out.`:A==c?`<b>${c}° is the critical angle.</b> The light lies flat on the surface.`:A>c-3?`<b>Almost there.</b> The critical angle is ${c}°.`:`Going out it speeds up, so it bends <b>away</b> from the normal: ${A}° → ${B}°.`):`Going in it slows down, so it bends <b>toward</b> the normal: ${A}° → ${B}°.`;if(inn?hit.tir:Object.keys(hit).length>2)done()};
 el.onclick=e=>{const b=e.target.closest('[data-k]');if(b){m=b.dataset.k;all()}};all()},
 /* lens: move the object */
 sciLens(el,done){let cv=1;const f=44,hit={},mx=196,cy=112,h=32;
 const all=()=>{el.innerHTML=V(392,224,'')+'<p class="sim-t"></p>'+slider('far',0,100,0)+chips([['1','converging'],['0','diverging']],cv?'1':'0','k');two(el,'close');const r=el.querySelector('input');r.oninput=go;go()};
 const go=()=>{const v=el.querySelector('input').value/100,o=182-164*v,F=cv?f:-f,ox=mx-o,same=Math.abs(o-F)<2.5,di=same?1e6:1/(1/F-1/o),M=-di/o,ix=mx+di,iy=cy-h*M,real=di>0&&!same;let s=`<path d="M8 ${cy}H384" stroke="${INK}" stroke-width="2.5" stroke-dasharray="9 7"/>`;
  s+=cv?`<path d="M${mx} ${cy-88}Q${mx+30} ${cy} ${mx} ${cy+88}Q${mx-30} ${cy} ${mx} ${cy-88}Z" fill="#cfe9fa" stroke="#5f93b8" stroke-width="3" opacity=".9"/>`:`<path d="M${mx-15} ${cy-88}H${mx+15}Q${mx-7} ${cy} ${mx+15} ${cy+88}H${mx-15}Q${mx+7} ${cy} ${mx-15} ${cy-88}Z" fill="#cfe9fa" stroke="#5f93b8" stroke-width="3" opacity=".9"/>`;
  for(const[k,t]of[[-2,'2F'],[-1,'F'],[1,'F'],[2,'2F']])s+=`<circle cx="${mx+k*f}" cy="${cy}" r="5" fill="${INK}"/>${T(mx+k*f,cy+28,t,'font-size="19"')}`;
  const tip=[ox,cy-h],h1=[mx,cy-h],far=(p,q,d)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]);return[q[0]+(q[0]-p[0])/L*d,q[1]+(q[1]-p[1])/L*d]};s+=ray(tip,h1);
  if(cv)s+=ray(h1,far(h1,[mx+f,cy],real?Math.min(170,Math.hypot(di-f,iy-cy)+16):120));else s+=ray(h1,far([mx-f,cy],h1,150))+ray(h1,[mx-f,cy],RD,DASH,3);
  s+=ray(tip,far(tip,[mx,cy],real?Math.min(190,Math.hypot(di,iy-cy)+16):150),BL);if(!real&&!same&&cv)s+=ray(tip,[ix,iy],BL,DASH,3)+ray(h1,[ix,iy],RD,DASH,3);
  s+=arrow(ox,cy,cy-h,GN);const vis=ix>4&&ix<388&&Math.abs(iy-cy)<110;if(vis&&!same)s+=arrow(ix,cy,iy,VI,di<0?'opacity=".6"':'');el.querySelector('.simv').innerHTML=s;
  const R=2*f,z=!cv?'x':same?'at':o>R+4?'past':o>R-4?'C':o>f?'mid':'in';hit[z]=1;
  el.querySelector('.sim-t').innerHTML={x:'<b>Diverging:</b> smaller, upright, virtual. Every time.',past:'<b>Past 2F:</b> smaller, upside down, real. Like a camera.',C:'<b>At 2F:</b> same size, upside down, real.',mid:'<b>Between 2F and F:</b> bigger, upside down, real. Like a projector.'+(vis?'':' It is too far right to fit here.'),at:'<b>At F:</b> the rays never meet. No image.',in:'<b>Closer than F:</b> bigger, upright, virtual. Like a magnifying glass.'+(vis?'':' It is too big to fit here.')}[z]+KEY;if(hit.past&&hit.mid&&hit.in)done()};
 el.onclick=e=>{const b=e.target.closest('[data-k]');if(b){cv=b.dataset.k=='1';all()}};all()}});
const A={no:4,
lessons:{
D1:{t:'What light is',sum:['Light is energy that travels as a wave','Shorter wave = more energy','Hot light: incandescent. The rest is cold light'],steps:[
 {t:'mc',g:1,q:'Guess: how long does sunlight take to get to Earth?',a:'about 8 minutes',w:['no time at all','about 8 hours']},
 {t:'see',h:'What is light?',b:'Light is <b>energy</b> that travels as a <b>wave</b>. It can cross empty space.<br>Its speed there is <b>c = 3.00 × 10⁸ m/s</b>. Nothing is faster.<br>It travels in straight lines.'},
 {t:'see',h:'A big family',b:'The light you can see is a tiny part of the <b>electromagnetic spectrum</b>. All of these waves go at the same speed in space.<br>Long waves carry less energy. Short waves carry more.',p:'em-spectrum'},
 {t:'order',q:'Put the waves in order, longest to shortest',o:['radio','microwave','infrared','visible light','ultraviolet','X-ray','gamma'],y:'Shorter wave = more energy.'},
 {t:'tap',q:'Tap the waves that show your bones',p:'em-spectrum',a:'X-rays',y:'X-rays go through skin, but bone stops them.'},
 {t:'match',q:'What is each kind of wave used for?',m:[['Microwaves','heating food'],['Infrared','TV remotes'],['Ultraviolet','killing germs'],['X-rays','looking at bones'],['Gamma rays','killing cancer cells']],y:'X-rays and gamma rays carry the most energy.'},
 {t:'mc',q:'Why can ultraviolet burn your skin, but radio waves cannot?',a:'ultraviolet waves carry more energy',w:['ultraviolet waves are faster','radio waves are hotter'],y:'Its waves are shorter. Shorter = more energy.'},
 {t:'see',h:'Light that needs power',b:'Incandescent: it glows because it is <b>hot</b>, like an old bulb.<br>Fluorescent: <b>UV light</b> hits a coating that glows.<br>LED: current in a tiny <b>chip</b>.<br>Electric discharge: current through a <b>gas</b>, like a neon sign.',p:'light-sources',hi:['Incandescent','Fluorescent','LED','Electric discharge']},
 {t:'see',h:'Light with no plug',b:'<b>Luminescence</b>: light without heat.<br><b>Chemiluminescent</b>: from a chemical reaction, like a glow stick.<br><b>Bioluminescent</b>: a reaction in a living thing, like a firefly.<br><b>Phosphorescent</b>: stores light and glows later.<br><b>Triboluminescent</b>: from crushing or rubbing crystals.',p:'light-sources',hi:['Chemiluminescent','Bioluminescent','Phosphorescent','Triboluminescent']},
 {t:'match',q:'What kind of light does each one make?',m:[['Candle','incandescent'],['Firefly','bioluminescent'],['Glow stick','chemiluminescent'],['Neon sign','electric discharge'],['Glow-in-the-dark star','phosphorescent']],y:'bio = living, chemi = chemical, phospho = glows later.'},
 {t:'mc',q:'Why does an LED use less power than an old bulb?',a:'it wastes less energy as heat',w:['it is smaller, so its light is faster','it does not use current'],y:'An old bulb has to get very hot before it glows.'},
 {t:'sort',q:'How much light gets through?',b:['transparent','translucent','opaque'],m:[['a clear window',0],['frosted glass',1],['a wooden door',2],['wax paper',1],['a brick',2]],y:'Transparent: clear. Translucent: blurry. Opaque: none.'},
 {t:'type',q:'The speed of light is 3.00 × 10 to what power, in m/s?',a:'8|eight',y:'c = 3.00 × 10⁸ m/s.',ok:['8','eight','8.0'],no:['3','10','6','9']}]},
D2:{t:'Reflection + flat mirrors',sum:['Angle in = angle out','Measure from the normal, not the mirror','Flat mirror: same size, upright, virtual'],steps:[
 {t:'mc',g:1,q:'Guess: you stand 1 m from a mirror. How far away does the you in the mirror look?',a:'2 m',w:['1 m','0 m'],y:'It looks 1 m behind the glass. 1 + 1 = 2 m.'},
 {t:'see',h:'Meet the normal',b:'The <b>normal</b> is a line at 90° to the mirror. Every angle is measured from the normal, never from the mirror.',p:'reflection-parts',hi:['Normal','Angle of incidence','Angle of reflection']},
 {t:'sim',s:'sciMirror',h:'Move the light',b:'Watch both angles.'},
 {t:'mc',q:'The angle of incidence is 40°. What is the angle of reflection?',a:'40°',w:['50°','80°'],y:'The law of reflection: i = r.'},
 {t:'mc',q:'Light hits at 35° to the mirror itself. What is the angle of reflection?',a:'55°',w:['35°','125°'],y:'From the normal it is 90 − 35 = 55°. Then r = i.'},
 {t:'tap',q:'Tap the ray that comes in',p:'reflection-parts',a:'Incident ray',y:'Incident means coming in.'},
 {t:'see',h:'Smooth or rough',b:'A smooth mirror sends all the light one way, so you see a picture. This is <b>specular</b> reflection.<br>Paper is rough up close, so the light goes everywhere. This is <b>diffuse</b> reflection.',svg:PRO.fig(360,214,'<text x="88" y="28" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="20" fill="#2b2f55" >smooth</text><text x="272" y="28" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="20" fill="#2b2f55" >rough</text><rect x="12" y="140" width="152" height="14" rx="4" fill="#9fc3de" stroke="#2b2f55" stroke-width="3"/><path d="M11.2 74.3L64.0 137.0" stroke="#e0a92e" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-8 -7L7 0L-8 7Z" fill="#e0a92e" transform="translate(40.2 108.8) rotate(49.9)"/><path d="M64.0 137.0L109.1 83.5" stroke="#d9574c" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-8 -7L7 0L-8 7Z" fill="#d9574c" transform="translate(88.8 107.6) rotate(-49.9)"/><path d="M35.2 74.3L88.0 137.0" stroke="#e0a92e" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-8 -7L7 0L-8 7Z" fill="#e0a92e" transform="translate(64.2 108.8) rotate(49.9)"/><path d="M88.0 137.0L133.1 83.5" stroke="#d9574c" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-8 -7L7 0L-8 7Z" fill="#d9574c" transform="translate(112.8 107.6) rotate(-49.9)"/><path d="M59.2 74.3L112.0 137.0" stroke="#e0a92e" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-8 -7L7 0L-8 7Z" fill="#e0a92e" transform="translate(88.2 108.8) rotate(49.9)"/><path d="M112.0 137.0L157.1 83.5" stroke="#d9574c" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-8 -7L7 0L-8 7Z" fill="#d9574c" transform="translate(136.8 107.6) rotate(-49.9)"/><path d="M194 158V146L204 148L232 134.5L244 145L270 139.7L280 136L308 138.8L322 147L336 139L348 144V158Z" fill="#efe3cb" stroke="#2b2f55" stroke-width="3" stroke-linejoin="round"/><path d="M165.2 76.3L218.0 139.0" stroke="#e0a92e" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-8 -7L7 0L-8 7Z" fill="#e0a92e" transform="translate(194.2 110.8) rotate(49.9)"/><path d="M218.0 139.0L204.1 70.4" stroke="#d9574c" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-8 -7L7 0L-8 7Z" fill="#d9574c" transform="translate(210.4 101.3) rotate(-101.5)"/><path d="M204.2 77.3L257.0 140.0" stroke="#e0a92e" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-8 -7L7 0L-8 7Z" fill="#e0a92e" transform="translate(233.2 111.8) rotate(49.9)"/><path d="M257.0 140.0L277.7 73.1" stroke="#d9574c" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-8 -7L7 0L-8 7Z" fill="#d9574c" transform="translate(268.4 103.2) rotate(-72.8)"/><path d="M241.2 72.3L294.0 135.0" stroke="#e0a92e" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-8 -7L7 0L-8 7Z" fill="#e0a92e" transform="translate(270.2 106.8) rotate(49.9)"/><path d="M294.0 135.0L348.8 91.5" stroke="#d9574c" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-8 -7L7 0L-8 7Z" fill="#d9574c" transform="translate(324.2 111.1) rotate(-38.4)"/><text x="88" y="190" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="20" fill="#2b2f55" >all go 1 way</text><text x="272" y="190" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="600" font-size="20" fill="#2b2f55" >go every way</text>','A smooth mirror sends every ray the same way. A rough page sends every ray a different way')},
 {t:'sort',q:'Is the reflection specular or diffuse?',b:['specular','diffuse'],m:[['a calm lake',0],['paper',1],['a phone screen that is off',0],['a wool sweater',1]],y:'Smooth = specular. Rough = diffuse.'},
 {t:'see',h:'Where is the image?',b:'Light bounces into your eye. Your brain thinks it came in a straight line. So you see the candle <b>behind</b> the mirror.<br>No light is really there. That is a <b>virtual image</b>.',p:'flat-mirror-image',hi:['Real ray','Virtual ray','Virtual image']},
 {t:'see',h:'SALT',b:'Describe any image with 4 things:<br><b>S</b>ize · <b>A</b>ttitude (upright or upside down) · <b>L</b>ocation · <b>T</b>ype (real or virtual)<br>Flat mirror: same size, upright, same distance behind the mirror, virtual.'},
 {t:'sort',q:'Is the image real or virtual?',b:['real','virtual'],m:[['you can show it on a screen',0],['it looks like it is behind the mirror',1],['light really meets there',0],['light only seems to come from there',1]],y:'Real: light meets there. Virtual: it only looks that way.'},
 {t:'mc',q:'Why is AMBULANCE written backwards on the front?',a:'it looks right in a car mirror',w:['it is a mistake','it glows better at night'],y:'In a flat mirror, left and right look swapped.'},
 {t:'num',q:'A tree is 5 m in front of a flat mirror. How many metres behind the mirror is its image?',a:5,y:'Same distance behind as in front.',ok:['5','5 m','5.0','5 metres'],no:['10','2.5','0','25']}]},
D3:{t:'Curved mirrors',sum:['Concave curves in, like a cave','Concave: the image depends on where you stand','Convex: always smaller, upright, virtual'],steps:[
 {t:'mc',g:1,q:'Guess: hold a shiny spoon far away and look into the bowl. What do you see?',a:'you, upside down',w:['you, right side up','nothing']},
 {t:'see',h:'In or out?',b:'A <b>concave</b> mirror curves in, like a cave. It brings light together. Another name is converging.<br>A <b>convex</b> mirror bulges out. It spreads light out. Another name is diverging.',p:'curved-mirror-parts',hi:['Concave mirror','Convex mirror']},
 {t:'see',h:'4 things to know',b:'<b>Focus (focal point), F</b>: where light that comes in straight meets.<br><b>Centre of curvature, C</b>: twice as far as F.<br><b>Vertex</b>: the middle of the mirror.<br><b>Focal length, f</b>: from the vertex to F.',p:'curved-mirror-parts',hi:['Focus','Centre of curvature','Vertex','Focal length']},
 {t:'tap',q:'Tap the point where the rays really meet',p:'curved-mirror-parts',a:'Focus',y:'With a convex mirror they only seem to meet, behind the mirror.'},
 {t:'mc',q:'F is 20 cm from the mirror. Where is C?',a:'40 cm from the mirror',w:['10 cm from the mirror','20 cm from the mirror'],y:'C is twice as far as F.'},
 {t:'see',h:'Draw 2 rays',b:'Start at the tip of the object.<br>1. Go straight in. Bounce back through <b>F</b>.<br>2. Go in through <b>F</b>. Bounce back straight.<br>The image is where they meet.'},
 {t:'sim',s:'sciCmirror',h:'Move the object',b:'Start far away. Slide it past C, then past F. Then try the convex mirror.'},
 {t:'match',q:'What does a concave mirror show with the object at each spot?',m:[['past C','smaller, upside down'],['at C','same size, upside down'],['between C and F','bigger, upside down'],['at F','no image'],['closer than F','bigger, upright']],y:'Far away: small and upside down. Closer than F: big and upright.'},
 {t:'mc',q:'A makeup mirror makes your face look bigger. Where is your face?',a:'closer than F',w:['past C','at C'],y:'Closer than F you get a bigger, upright, virtual image.'},
 {t:'see',h:'Convex is easy',b:'The image is always <b>smaller, upright and virtual</b>.<br>It shows a wide view, so stores and cars use it. Things look small, so your brain thinks they are farther away than they are.'},
 {t:'sort',q:'Is it a concave or a convex mirror?',b:['concave','convex'],m:[['makeup mirror',0],['store security mirror',1],['big telescope',0],['passenger side mirror on a car',1],['solar oven',0]],y:'Concave gathers light or makes things big. Convex shows a wide view.'},
 {t:'see',h:'Mirror math',b:'1/f = 1/d<sub>o</sub> + 1/d<sub>i</sub> and M = −d<sub>i</sub> ÷ d<sub>o</sub><br>d<sub>o</sub> = distance to the object. d<sub>i</sub> = distance to the image.<br>Concave: f is +. Convex: f is −.<br>d<sub>i</sub> is +: real, in front. d<sub>i</sub> is −: virtual, behind the mirror.'},
 {t:'num',q:'Concave mirror, f = 10 cm, object at 15 cm. 1/10 − 1/15 = 1/30. How many cm is dᵢ?',a:30,y:'Flip 1/30 and you get 30 cm. It is +, so the image is real.',hint:'You have 1/dᵢ. Now flip it.',ok:['30','30 cm','30.0'],no:['6','25','5','0.033']}]},
D4:{t:'Refraction',sum:['Light bends because its speed changes','Slower: toward the normal. Faster: away','n = c ÷ v'],steps:[
 {t:'mc',g:1,q:'Guess: why does a straw look broken in a glass of water?',a:'light bends when it leaves the water',w:['water pushes the straw','the glass is dirty']},
 {t:'see',h:'A change of speed',b:'Light is <b>slower</b> in water and glass. At an angle, one side slows down first, so the light <b>turns</b>. This is <b>refraction</b>.<br>Slower: bends <b>toward</b> the normal. Faster: bends <b>away</b>.',p:'refraction-parts',hi:['Incident ray','Normal','Refracted ray']},
 {t:'tap',q:'Tap the angle in the water',p:'refraction-parts',a:'Angle of refraction',y:'It is smaller than the angle in air, because water slows light down.'},
 {t:'sort',q:'Which way does the light bend?',b:['toward the normal','away from the normal'],m:[['air to water',0],['water to air',1],['air to glass',0],['diamond to air',1]],y:'Slows down: toward. Speeds up: away.'},
 {t:'sim',s:'sciRefract',h:'Shine it in',b:'Change the angle and the material.'},
 {t:'mc',q:'Light goes in straight along the normal. What happens?',a:'it slows down but does not bend',w:['it bends a lot','it stops'],y:'Both sides slow down at the same time, so it does not turn.'},
 {t:'see',h:'A number for slow',b:'The <b>index of refraction</b>, n, tells you how much a material slows light: <b>n = c ÷ v</b><br>air 1.00 · water 1.33 · glass 1.50 · diamond 2.42<br>Bigger n = slower light = more bending.'},
 {t:'order',q:'Put the materials in order, fastest light to slowest',o:['air','water','glass','diamond'],y:'Bigger n = slower light.'},
 {t:'mc',q:'Light goes 2.00 × 10⁸ m/s in some glass. What is n?',a:'1.50',w:['0.67','6.00'],y:'3.00 × 10⁸ ÷ 2.00 × 10⁸ = 1.50. n is never less than 1.'},
 {t:'num',q:'Diamond has n = 2.42. Find v = 3.00 × 10⁸ ÷ 2.42. Fill in: ___ × 10⁸ m/s',a:1.24,y:'3.00 ÷ 2.42 = 1.24.',hint:'Light is slower in diamond, so the number is smaller than 3.00.',ok:['1.24','1.240','1.2397'],no:['7.26','0.81','2.42','124']},
 {t:'see',h:'Some goes in, some bounces',b:'At a window most of the light goes through, and a little reflects. This is <b>partial reflection and refraction</b>.<br>That is why you can see yourself in a window at night.',p:'refraction-parts',hi:['Weak reflected ray','Refracted ray']},
 {t:'see',h:'Less deep than it is',b:'Light from a fish bends as it leaves the water. Your brain draws a straight line back. So the fish looks higher than it really is.<br>This is called <b>apparent depth</b>.',p:'apparent-depth',hi:['Real fish','Virtual image']},
 {t:'mc',q:'You want to touch the fish with a stick. Where do you aim?',a:'below where it looks',w:['right at it','above where it looks'],y:'The real fish is deeper than its image.'}]},
D5:{t:'Total internal reflection + nature',sum:['Slow to fast + a big angle = trapped light','Rainbow: bend, bounce, bend','Mirage: hot air bends light from the sky'],steps:[
 {t:'mc',g:1,q:'Guess: how does most of the internet cross the ocean?',a:'as light in glass cables',w:['by satellite','as radio waves']},
 {t:'see',h:'Trapped',b:'Light goes from water to air and bends away.<br>At the <b>critical angle</b> it lies flat on the surface.<br>Past that angle, no light gets out. It all bounces back inside: <b>total internal reflection</b>.',p:'total-internal-reflection',hi:['Refracted ray','Critical angle','Total internal reflection']},
 {t:'see',h:'You need both',b:'1. Light goes from <b>slow to fast</b>, like glass to air.<br>2. The angle is <b>bigger than the critical angle</b>.'},
 {t:'sort',q:'Can total internal reflection happen here?',b:['yes, if the angle is big','never'],m:[['glass to air',0],['air to glass',1],['water to air',0],['air to water',1]],y:'Light must go from slow to fast.'},
 {t:'sim',s:'sciRefract',arg:'in',h:'Find the critical angle',b:'The light is under the water. Slide until nothing gets out.'},
 {t:'mc',q:'The critical angle of glass is about 42°. Light inside the glass hits the side at 50°. What happens?',a:'it all reflects back inside',w:['it all gets out','it goes along the surface'],y:'50° is past 42°, so no light gets out.'},
 {t:'match',q:'What does trapped light do in each one?',m:[['Optical fibre','carries the internet'],['Endoscope','shows inside the body'],['Diamond','sparkles'],['Bike reflector','sends light back to the car'],['Binoculars','prisms turn the light around']],y:'All 5 use total internal reflection.'},
 {t:'see',h:'Rainbow',b:'Sunlight goes into a drop and bends. It reflects off the back. It bends again on the way out.<br>Each colour bends a little differently, so white light spreads into colours. That is <b>dispersion</b>.',p:'rainbow-drop',hi:['First refraction','Reflection inside','Second refraction']},
 {t:'tap',q:'Tap the colour that bends the most',p:'rainbow-drop',a:'Violet light',y:'Violet slows down the most. Red bends the least.'},
 {t:'order',q:'How does a raindrop make a rainbow? Put the steps in order',o:['light goes in and bends','the colours spread apart','light reflects off the back','light comes out and bends again'],y:'Bend, reflect, bend.'},
 {t:'see',h:'Mirage',b:'Light goes a bit <b>faster</b> in the hot, thin air near a road. So light from the sky curves up into your eyes.<br>You see sky on the road. It looks like water.',p:'mirage',hi:['Light from the sky','Hot air','Fake puddle']},
 {t:'match',q:'What makes each trick of light?',m:[['Mirage','hot air near the ground'],['Rainbow','drops spread the colours'],['Pool looks less deep','light bends as it leaves water'],['Shimmering above a fire','hot and cool air mix']],y:'Light bends a little each time its speed changes.'},
 {t:'type',q:'White light spreads into colours. What is this called?',a:'dispersion|dispers*',y:'Each colour bends a different amount.',ok:['dispersion','dispersed','a dispersion'],no:['diffusion','refraction','reflection','rainbow']}]},
D6:{t:'Lenses',sum:['Thick middle: converging. Thin middle: diverging','1/f = 1/dₒ + 1/dᵢ and M = −dᵢ ÷ dₒ','Near-sighted: diverging. Far-sighted: converging'],steps:[
 {t:'mc',g:1,q:'Guess: how can you tell which glasses are for reading?',a:'the lens is thicker in the middle',w:['the lens is darker','the lens is flat']},
 {t:'see',h:'Thick or thin in the middle',b:'<b>Converging</b> lens: thick in the middle. It brings light together at the <b>focal point, F</b>.<br><b>Diverging</b> lens: thin in the middle. It spreads light out.',p:'lens-shapes'},
 {t:'tap',q:'Tap the point the light only seems to come from',p:'lens-shapes',a:'Virtual focus',y:'A diverging lens spreads light, so the rays never meet there.'},
 {t:'see',h:'Draw 2 rays',b:'Start at the tip of the object.<br>1. Go straight in. Then go through <b>F</b> on the other side.<br>2. Go through the middle of the lens. No bend.<br>The image is where they meet.',p:'lens-parts',hi:['Object','Focus','Optical centre','Real image']},
 {t:'sim',s:'sciLens',h:'Move the object',b:'Slide it closer. Watch the image flip.'},
 {t:'match',q:'What does a converging lens show with the object at each spot?',m:[['past 2F','smaller, upside down'],['at 2F','same size, upside down'],['between 2F and F','bigger, upside down'],['closer than F','bigger, upright']],y:'It is the same pattern as a concave mirror.'},
 {t:'match',q:'Where does the object sit for each tool?',m:[['Camera or eye','past 2F'],['Projector','between 2F and F'],['Magnifying glass','closer than F']],y:'Camera: small and real. Projector: big and real. Magnifying glass: big and virtual.'},
 {t:'see',h:'Lens math',b:'1/f = 1/d<sub>o</sub> + 1/d<sub>i</sub> and M = −d<sub>i</sub> ÷ d<sub>o</sub><br>f = 10 cm and d<sub>o</sub> = 30 cm:<br>1/d<sub>i</sub> = 1/10 − 1/30 = 2/30, so d<sub>i</sub> = <b>15 cm</b><br>M = −15 ÷ 30 = <b>−0.5</b><br>Real, upside down, half the size.'},
 {t:'num',q:'A converging lens has f = 10 cm. The object is 20 cm away. How many cm is dᵢ?',a:20,y:'1/10 − 1/20 = 1/20. Flip it: 20 cm. That is at 2F, so it is the same size.',hint:'1/10 − 1/20 = 1/20. Now flip it.',ok:['20','20 cm','20.0'],no:['10','0.05','30','15']},
 {t:'match',q:'What does each sign tell you?',m:[['dᵢ is positive','real image'],['dᵢ is negative','virtual image'],['M is negative','upside down'],['M is positive','upright']],y:'dᵢ tells you real or virtual. M tells you which way up.'},
 {t:'see',h:'Your eye',b:'The <b>cornea</b> and <b>lens</b> bend light so it meets on the <b>retina</b>. The image there is upside down. Your brain turns it around.',p:'eye-parts',hi:['Cornea','Lens','Retina','Upside-down image']},
 {t:'see',h:'Glasses',b:'<b>Near-sighted</b>: light meets too early. A <b>diverging</b> lens fixes it.<br><b>Far-sighted</b>: light would meet too late. A <b>converging</b> lens fixes it.<br>Laser surgery does the same job by changing the shape of the cornea.',p:'eye-fixes',hi:['Near-sighted','Far-sighted','Diverging lens','Converging lens']},
 {t:'sort',q:'Which lens fixes each eye problem?',b:['diverging','converging'],m:[['far things look blurry',0],['close things look blurry',1],['light meets before the retina',0],['light would meet behind the retina',1]],y:'Near-sighted: diverging. Far-sighted: converging.'}]}},
decks:[
{id:'D1',name:'What light is',trick:'Radio, micro, infrared, visible, UV, X-ray, gamma: longer → shorter, weaker → stronger',keys:['c = 3.00 × 10⁸ m/s in space','Shorter wave = more energy','Light travels in straight lines'],qs:[
 ['Light','What is light, and how fast does it go in space?','Light is energy that travels as a wave. It goes 3.00 × 10⁸ m/s',[],'c for the speed of light'],
 ['Order','Put the electromagnetic spectrum in order, from the longest wave to the shortest.','Radio, microwave, infrared, visible, ultraviolet, X-ray, gamma',[],'Raging Martians Invaded Venus Using X-ray Guns'],
 ['Energy','Which one carries the most energy?','gamma rays',['The shortest waves'],'Short and strong',['radio waves','visible light','infrared']],
 ['Uses','Give one use for microwaves, one for infrared and one for X-rays.','Microwaves heat food, infrared is used in TV remotes, and X-rays show bones',[],'Food, remote, bones'],
 ['Source','What kind of light does a firefly make?','bioluminescent',['A chemical reaction in a living thing'],'bio = life',['incandescent','fluorescent','phosphorescent']],
 ['Compare','How is fluorescent light different from phosphorescent light?','Fluorescent light stops when the UV stops. Phosphorescent light keeps glowing for a while',[],'Tube light or glow-in-the-dark star'],
 ['See through','What do transparent, translucent and opaque mean?','Transparent lets light through clearly. Translucent lets light through but it is blurry. Opaque lets no light through',[],'Clear, blurry, blocked'],
 ['Bulbs','Why does an incandescent bulb waste so much energy?','It has to get very hot to glow, so most of its energy turns into heat',['LEDs stay much cooler'],'A tiny heater that also glows']]},
{id:'D2',name:'Reflection + flat mirrors',trick:'i = r, measured from the normal',keys:['SALT: size, attitude, location, type','Real image: shows on a screen. Virtual: does not','Flat mirror: same size, upright, same distance behind, virtual'],qs:[
 ['Law','What is the law of reflection?','The angle of incidence equals the angle of reflection. Both are measured from the normal',[],'i = r'],
 ['Math','Light hits a mirror at 25° to the mirror. What is the angle of reflection?','65°',['90 − 25 = 65°','r = i = 65°'],'Always measure from the normal'],
 ['Normal','What is the normal?','a line at 90° to the mirror',[],'normal = perpendicular',['the ray that comes in','the ray that bounces off','the surface of the mirror']],
 ['SALT','Describe the image in a flat mirror. Use SALT.','Same size, upright, same distance behind the mirror, virtual',[],'It is you, just behind the glass'],
 ['Compare','What is the difference between a real image and a virtual image?','A real image can be shown on a screen because light really meets there. A virtual image cannot. Light only seems to come from there',[],'Movie screen or mirror'],
 ['Walk','You walk 2 m closer to a flat mirror. How much closer are you to your image?','4 m',['You move 2 m and your image moves 2 m'],'Both of you walk'],
 ['Rough','Why can you not see your face in a sheet of paper?','it is rough, so the light goes in every direction',['This is diffuse reflection'],'No order, no picture',['it takes in all the light','it is too thin','light goes through it']]]},
{id:'D3',name:'Curved mirrors',trick:'Concave = cave. C is twice as far as F',keys:['Past F: real + upside down. Closer than F: virtual + upright','Convex: always smaller, upright, virtual','1/f = 1/dₒ + 1/dᵢ works here too'],qs:[
 ['Compare','What is the difference between a concave and a convex mirror?','A concave mirror curves in and brings light together. A convex mirror bulges out and spreads light out',[],'Concave is a cave'],
 ['C and F','F is 15 cm from a mirror. Where is C?','30 cm from the mirror',[],'C = 2 × F',['7.5 cm from the mirror','15 cm from the mirror','45 cm from the mirror']],
 ['Far','An object is past C of a concave mirror. Describe the image.','Smaller, upside down and real',[],'Far away = small and flipped'],
 ['Close','An object is closer than F to a concave mirror. Describe the image.','Bigger, upright and virtual',['Like a makeup mirror'],'Up close = big and right side up'],
 ['Convex','What does a convex mirror always show?','a smaller, upright, virtual image',[],'Small and wide view',['a bigger, upright, virtual image','a smaller, upside down, real image','no image at all']],
 ['Stores','Why do stores use convex mirrors?','They show a wide view, so staff can see more of the store',[],'Wide view'],
 ['Rays','Which 2 rays do you draw for a concave mirror?','One goes in straight and bounces back through F. One goes in through F and bounces back straight',[],'Straight ↔ F'],
 ['Math','A concave mirror has f = 20 cm. The object is 60 cm away. How far away is the image?','30 cm',['1/dᵢ = 1/20 − 1/60 = 2/60 = 1/30','dᵢ = 30 cm, real'],'Do not forget to flip at the end']]},
{id:'D4',name:'Refraction',trick:'Slow down: toward the normal. Speed up: away',keys:['n = c ÷ v','air 1.00, water 1.33, glass 1.50, diamond 2.42','Along the normal: slower, but no bend'],qs:[
 ['What','What is refraction, and why does it happen?','Light bends when it goes into a new material, because its speed changes',[],'New speed, new direction'],
 ['Which way','Which way does light bend when it slows down? What about when it speeds up?','It bends toward the normal when it slows down. It bends away from the normal when it speeds up',[],'FAST: Fast Away, Slow Toward'],
 ['Find n','Light goes 2.26 × 10⁸ m/s in a liquid. Find n.','n = 1.33',['3.00 ÷ 2.26 = 1.33','It could be water'],'n = c ÷ v, no unit'],
 ['Find v','Glass has n = 1.50. How fast is light in it?','2.00 × 10⁸ m/s',['3.00 × 10⁸ ÷ 1.50'],'v = c ÷ n'],
 ['Slowest','Which one slows light down the most?','diamond',['n = 2.42'],'Biggest n = slowest',['water','glass','air']],
 ['Pool','Why does a pool look less deep than it is?','Light bends away from the normal as it leaves the water. Your brain thinks it came in a straight line, so the bottom looks higher',[],'This is apparent depth'],
 ['Straight in','Light hits glass along the normal. What happens?','it slows down but does not bend',[],'No angle, no turn',['it bends toward the normal','it bends away from the normal','it speeds up']],
 ['Both','You can see yourself in a window at night, and people outside can see you too. Why?','Some light reflects off the glass and some goes through it. This is partial reflection and refraction',[],'A little bounces, most goes through']]},
{id:'D5',name:'Total internal reflection + nature',trick:'Slow → fast, and past the critical angle',keys:['Fibre optics, endoscopes, diamonds, reflectors, binoculars','Rainbow: refract, reflect, refract','Dispersion = white light spreads into colours'],qs:[
 ['2 rules','What 2 things do you need for total internal reflection?','Light goes from a slow material to a fast one, and the angle is bigger than the critical angle',['Slow → fast is the same as bigger n → smaller n'],'Slow to fast, big angle'],
 ['Critical','What is the critical angle?','The angle where the refracted ray goes along the surface (90°). Any bigger, and all the light reflects inside',[],'The last angle where light can get out'],
 ['Air to water','Can total internal reflection happen when light goes from air into water?','no, light must go from slow to fast',['Water is slower than air'],'It has to be trapped in the slow one',['yes, at any angle','yes, if the angle is big','yes, but only for red light']],
 ['Uses','Name 3 uses of total internal reflection.','Optical fibres, bike reflectors and binoculars',['Endoscopes and diamonds too'],'Internet, bikes, birds'],
 ['Rainbow','How does a raindrop make a rainbow?','Light refracts as it goes in, reflects off the back, and refracts again as it comes out. Each colour bends a different amount, so the colours spread out',[],'Bend, bounce, bend'],
 ['Mirage','Why does a hot road look wet?','Hot air near the road bends light from the sky up to your eyes. You see sky on the road, and it looks like water',[],'You see the sky, not a puddle'],
 ['Colours','What is it called when white light spreads into colours?','dispersion',[],'dis = apart',['diffusion','reflection','absorption']]]},
{id:'D6',name:'Lenses',trick:'1/f = 1/dₒ + 1/dᵢ. Then flip',keys:['dᵢ: + is real, − is virtual','M: − is upside down, + is upright','Diverging lens: always smaller, upright, virtual, and f is −'],qs:[
 ['Compare','What is the difference between a converging and a diverging lens?','A converging lens is thick in the middle and brings light together. A diverging lens is thin in the middle and spreads light out',[],'converge = come together'],
 ['Rays','Which 2 rays do you draw for a converging lens?','One goes in straight and then through F. One goes through the middle of the lens with no bend',[],'Straight → F, and straight through the middle'],
 ['Camera','The object is past 2F of a converging lens. Describe the image.','Smaller, upside down and real',['Like a camera or your eye'],'Far away = small and flipped'],
 ['Math','f = 12 cm and dₒ = 36 cm. Find dᵢ.','18 cm',['1/dᵢ = 1/12 − 1/36 = 2/36 = 1/18'],'1/dᵢ = 1/f − 1/dₒ, then flip'],
 ['M','dₒ = 20 cm and dᵢ = 40 cm. Find M and say what the image looks like.','M = −2. The image is 2 times bigger and upside down',['M = −40 ÷ 20'],'Minus = flipped'],
 ['Sign','dᵢ = −12 cm. What does the minus sign mean?','the image is virtual',['It is on the same side as the object'],'Plus is real, minus is virtual',['the image is real','the image is upside down','you made a mistake']],
 ['Eyes','Which lens fixes near-sighted eyes? Why?','A diverging lens. It spreads the light out first, so it meets on the retina and not in front of it',[],'Near-sighted: far things are blurry'],
 ['Uses','Name 4 things that use lenses.','Camera, glasses, microscope and telescope',['Projector, magnifying glass, binoculars, your eye'],'Look around you']]}],
dr:{
'What is light, and how fast does it go in space?':'energy that travels as a wave=wave*|energy|electromagnetic|radiation; 3.00 × 10⁸ m/s=#3|300000000|300 000 000|300 million|300000',
'Put the electromagnetic spectrum in order, from the longest wave to the shortest.':'in order; radio=radio*; microwave=micro*; infrared=infrared|ir; visible=visible|light you see; ultraviolet=ultraviolet|uv; X-ray=x-ray*|xray*|x ray*; gamma=gamma*',
'Give one use for microwaves, one for infrared and one for X-rays.':'@microwaves:microwave*,infrared:infrared|ir,X-rays:x-ray*|xray*|x ray*; microwaves>heat food=food|cook*|oven*|heat*|phone*|wifi|satellite*|radar; infrared>remotes or heat cameras=remote*|heat*|night vision|camera*|thermometer*|warm*; X-rays>see bones=bone*|teeth|airport|luggage|break*|broken|dentist*',
'How is fluorescent light different from phosphorescent light?':'@fluorescent:fluor*,phosphorescent:phosph*; fluorescent>stops when the UV stops=stop*|turns off|goes out|right away|only while|only when|instant*|goes off|ends; phosphorescent>keeps glowing=keep*|later|after|store*|longer|slow*|glow in the dark|for a while|still glow*',
'What do transparent, translucent and opaque mean?':'@transparent,translucent,opaque; transparent>clear=clear*|see through|all light|most light|sharp; translucent>blurry=blur*|some light|not clear*|scatter*|fuzzy|cloudy|partly|frosted; opaque>no light through=no light|block*|none|cannot see|not let|nothing|stops',
'Why does an incandescent bulb waste so much energy?':'it has to get hot to glow=hot|high temperature|heats up|heat up|burning; most energy turns into heat=heat|warm*|thermal',
'What is the law of reflection?':'angle in is the same as angle out=equal*|same|i r|match*; measured from the normal=normal|perpendicular|90',
'Light hits a mirror at 25° to the mirror. What is the angle of reflection?':'65°=#65',
'Describe the image in a flat mirror. Use SALT.':'same size=same size|equal size|size same|not bigger or smaller|as big as; upright=upright|right side up|right way up|not upside down|not inverted|standing up; behind the mirror, same distance=behind|same distance|equal distance|as far; virtual=virtual|not real',
'What is the difference between a real image and a virtual image?':'@real,virtual; real>shows on a screen, light meets=screen*|meet*|project*|really there|cross*|converge*|actual*|paper; virtual>light only seems to come from there=seem*|behind|not on screen|no screen|cannot*|can not|not|not meet*|look like|looks like|appear*|not really|brain|does not|not there',
'You walk 2 m closer to a flat mirror. How much closer are you to your image?':'4 m=#4|four',
'What is the difference between a concave and a convex mirror?':'@concave,convex; concave>curves in, brings light together=in|inward*|cave|inside|together|converg*|focus*|meet*; convex>bulges out, spreads light=out|outward*|bulge*|spread*|diverg*|outside|apart',
'An object is past C of a concave mirror. Describe the image.':'smaller=~small|reduced|shrunk; upside down=upside down|inverted|flipped|upside-down; real=real',
'An object is closer than F to a concave mirror. Describe the image.':'bigger=~big|enlarged|magnified; upright=upright|right side up|right way up|not upside down|not inverted; virtual=virtual|not real',
'Why do stores use convex mirrors?':'they show a wide view=wide*|~more see|see more|bigger area|large* area|whole store|see everything|bigger view|field of view|big view|around corner*|every corner|~more area',
'Which 2 rays do you draw for a concave mirror?':'in straight, back through F=straight in|parallel|straight then f|through f|horizontal*|through focus|through focal; in through F, back straight=through f then|f then|focus then|then parallel|then straight|out parallel|back parallel|back straight|out straight|comes out straight|bounces straight|bounces back straight|leaves parallel|reflects parallel',
'A concave mirror has f = 20 cm. The object is 60 cm away. How far away is the image?':'30 cm=#30',
'What is refraction, and why does it happen?':'light bends=bend*|change* direction|turn*; its speed changes=speed*|~slow|~fast|velocity',
'Which way does light bend when it slows down? What about when it speeds up?':'@slows:slow*,speeds up:speed* up|fast*|speeds; slows>toward the normal=toward*|closer|to the normal; speeds up>away from the normal=away|farther|further',
'Light goes 2.26 × 10⁸ m/s in a liquid. Find n.':'1.33=#1.33',
'Glass has n = 1.50. How fast is light in it?':'2.00 × 10⁸ m/s=#2|200000000|200 000 000|200 million',
'Why does a pool look less deep than it is?':'light bends as it leaves the water=bend*|refract*; your brain thinks it came straight=straight*|brain|eyes think|virtual|seems to come|looks like it came|appear*|image|higher',
'You can see yourself in a window at night, and people outside can see you too. Why?':'some light reflects=reflect*|bounce*; some goes through=through|refract*|pass*|transmit*|out',
'What 2 things do you need for total internal reflection?':'slow to fast=slow* to fast*|slow* into fast*|slow* fast*|high* n to low*|bigger n to smaller|~high index to ~low|dense* to less dense|more dense to less|glass to air|water to air|higher index|speed* up|speeds up; angle bigger than the critical angle=critical|bigger angle|angle big*|large angle',
'What is the critical angle?':'the refracted ray goes along the surface=along|90|flat|surface|boundary|skims|just barely|last angle|limit|edge; bigger than this, all light reflects=reflect*|total internal|trapped|no light gets out|cannot get out|cannot escape|stays inside',
'Name 3 uses of total internal reflection.':'any 3; optical fibres=fibre*|fiber*|internet|cable*; endoscopes=endoscope*|inside body|surgery|medical*; diamonds=diamond*|gem*|jewel*; reflectors=reflector*|bike*|bicycle*|road sign*|retro*; binoculars=binocular*|prism*|periscope*|camera*',
'How does a raindrop make a rainbow?':'light refracts going in=refract* in|bend* in|bends|refracts|enters; it reflects off the back=reflect*|bounc*; it refracts again coming out=again|out|twice|leaves|exits|second time; each colour bends differently=colour*|color*|dispers*|violet|red|spread*|split*|separat*',
'Why does a hot road look wet?':'hot air bends the light=hot air|bend*|refract*|curve*; you see the sky=sky|virtual|image|looks like water|from above|blue',
'What is the difference between a converging and a diverging lens?':'@converging:converg*|convex,diverging:diverg*|concave; converging>thick middle, brings light together=thick*|fat*|together|meet*|focus*|bulge*; diverging>thin middle, spreads light out=thin*|spread*|apart|out',
'Which 2 rays do you draw for a converging lens?':'straight in, then through F=through f|through the f|focus|focal|parallel|straight then; through the middle, no bend=middle|centre|center|no bend|not bend*|without bend*|straight through',
'The object is past 2F of a converging lens. Describe the image.':'smaller=~small|reduced|shrunk; upside down=upside down|inverted|flipped|upside-down; real=real',
'f = 12 cm and dₒ = 36 cm. Find dᵢ.':'18 cm=#18',
'dₒ = 20 cm and dᵢ = 40 cm. Find M and say what the image looks like.':'M is −2=-2|#-2|minus 2|negative 2|minus two; bigger=~big|enlarged|2 times|twice|double*|magnified|two times; upside down=upside down|inverted|flipped|upside-down',
'Which lens fixes near-sighted eyes? Why?':'diverging lens=diverg*|concave|thin middle; it spreads the light so it meets on the retina=spread*|retina|farther back|further back|meets later|focus later|moves focus|focus* on|too early|too soon|in front',
'Name 4 things that use lenses.':'any 4; camera=camera*|phone*; glasses=glasses|contact*|spectacles|eyeglasses; microscope=microscope*; telescope=telescope*; projector=projector*; magnifying glass=magnif*; binoculars=binocular*; eye=eye|eyes'
}};
const LENS=[['1/f = 1/dₒ + 1/dᵢ','f focal length · dₒ to the object · dᵢ to the image'],['M = hᵢ ÷ hₒ = −dᵢ ÷ dₒ','h height · M magnification']];
const B={no:4,
form:{D3:LENS,D4:[['n = c ÷ v','n index of refraction · v speed in the material'],['c = 3.00 × 10⁸ m/s','the speed of light in space']],D6:LENS},
ref:[
['Words that get mixed up',[
 '<b>Reflection</b>: light bounces. <b>Refraction</b>: light bends because its speed changes',
 '<b>Real</b> image: light meets there, it shows on a screen. <b>Virtual</b>: it only looks like it comes from there',
 '<b>Concave</b>: curves in, like a cave. <b>Convex</b>: bulges out',
 '<b>Converging</b>: brings light together. <b>Diverging</b>: spreads it out',
 'A concave <b>mirror</b> converges. A concave <b>lens</b> (thin in the middle) diverges',
 '<b>Transparent</b>: clear. <b>Translucent</b>: blurry. <b>Opaque</b>: no light gets through',
 '<b>Incandescent</b>: light from heat. <b>Luminescent</b>: light without heat']],
['Angles',[
 'Every angle is measured from the <b>normal</b>, the line at 90° to the surface',
 'If they give you the angle to the mirror: 90° − that angle',
 'Slower: the ray bends <b>toward</b> the normal. Faster: <b>away</b> from it',
 'Along the normal: no bend at all']],
['Concave mirror',[
 'Object past C: smaller, upside down, real',
 'Object at C: same size, upside down, real',
 'Object between C and F: bigger, upside down, real',
 'Object at F: no image',
 'Object closer than F: bigger, upright, virtual']],
['Converging lens',[
 'Object past 2F: smaller, upside down, real (camera, eye)',
 'Object at 2F: same size, upside down, real',
 'Object between 2F and F: bigger, upside down, real (projector)',
 'Object at F: no image',
 'Object closer than F: bigger, upright, virtual (magnifying glass)']],
['The easy ones',[
 'Flat mirror: same size, upright, same distance behind, virtual',
 'Convex mirror: always smaller, upright, virtual',
 'Diverging lens: always smaller, upright, virtual']],
['Math plan',[
 '1. Write what you know, with signs: f, dₒ, dᵢ, hₒ',
 '2. Write the equation: 1/dᵢ = 1/f − 1/dₒ',
 '3. Put the numbers in and find 1/dᵢ',
 '4. <b>Flip</b> it to get dᵢ',
 '5. M = −dᵢ ÷ dₒ. Then hᵢ = M × hₒ',
 '6. End with a sentence: size, attitude, location, type']],
['Light in real life',[
 'Glow stick: chemiluminescent. Firefly: bioluminescent. Neon sign: electric discharge',
 'Rainbow: bend, reflect, bend. Dispersion spreads the colours',
 'Mirage: hot air near the road bends light from the sky up to your eyes',
 'Pool looks less deep: apparent depth',
 'Fibre cable: total internal reflection carries the internet',
 'Near-sighted: diverging lens. Far-sighted: converging lens']],
['Easy marks people lose',[
 'You found 1/dᵢ and stopped. You still have to flip it',
 'A convex mirror and a diverging lens have a <b>minus</b> f',
 'Use the same unit for every distance',
 'Put arrows on rays. Use dashed lines for light that is not really there',
 'M has no unit',
 'A flat mirror image is the same distance <b>behind the mirror</b>, so it is 2 times that far from you']]],
flow:[
['How you see a book',['A lamp gives off light','Light hits the book','It reflects into your eye','The cornea and lens bend it','It meets on the retina','Your brain turns it right side up'],'The image on the retina is upside down'],
['Image in a flat mirror',['Light leaves the object','It hits the mirror','It bounces off at the same angle','It goes into your eye','Your brain follows it straight back','You see it behind the mirror'],'No light is behind the mirror, so it is virtual'],
['Rays for a concave mirror',['Start at the tip','Ray 1: straight in, back through F','Ray 2: in through F, back straight','They cross','The tip of the image is there'],'No crossing in front? Follow the rays back behind the mirror with dashed lines'],
['Rays for a converging lens',['Start at the tip','Ray 1: straight in, then through F','Ray 2: through the middle, no bend','They cross','The tip of the image is there'],'No crossing? Follow them back with dashed lines. The image is virtual'],
['Light goes into water',['Light hits the water at an angle','One side slows down first','The ray turns toward the normal','It goes on in a straight line'],'Going out it is the other way: faster, and away from the normal'],
['Total internal reflection',['Light is in glass or water','It hits the surface with air','The angle is past the critical angle','It cannot get out','All of it reflects inside'],'It does not work from air into water'],
['Rainbow',['Sunlight goes into a drop','It bends and spreads into colours','It reflects off the back','It bends again on the way out','Each drop sends 1 colour to your eye'],'The Sun is behind you when you see it'],
['Mirage',['The Sun heats the road','The air near it gets hot and thin','Light goes a bit faster there','Light from the sky curves up','Your brain follows it straight back','You see sky on the road'],'It looks like water'],
['Lens and mirror math',['List f, dₒ, hₒ with signs','1/dᵢ = 1/f − 1/dₒ','Flip it','M = −dᵢ ÷ dₒ','hᵢ = M × hₒ','Say what the image is like'],'+ dᵢ is real. − dᵢ is virtual'],
['Fix near-sighted eyes',['The eye is a bit too long','Light meets before the retina','Far things look blurry','A diverging lens spreads the light','Now it meets on the retina'],'Far-sighted is the other way: use a converging lens']],
paper:[
{t:'Tricky angle',q:'A ray hits a flat mirror. The angle between the ray and the <b>mirror</b> is 35°.<br><b>a)</b> What is the angle of incidence?<br><b>b)</b> What is the angle of reflection?<br><b>c)</b> What is the angle between the ray that goes in and the ray that comes out?<br>Draw it with the normal.',
 s:['The normal is at 90° to the mirror','90° − 35° = 55°','The law of reflection: both angles are the same','55° + 55° = 110°'],
 a:'a) 55° &nbsp; b) 55° &nbsp; c) 110°',n:'Always measure from the normal',p:'reflection-parts'},
{t:'Flat mirror',q:'A candle stands 30 cm in front of a flat mirror.<br><b>a)</b> Draw 2 rays from the tip of the flame to an eye. Show where the image is.<br><b>b)</b> Describe the image with SALT.<br><b>c)</b> The candle moves 10 cm closer. How far is it from its image now?',
 s:['Draw each ray to the mirror and bounce it off at the same angle','Follow both rays back behind the mirror with dashed lines. They cross at the image','Now the candle is 30 − 10 = 20 cm away. The image is 20 cm behind','20 + 20 = 40 cm'],
 a:'b) Same size, upright, 30 cm behind the mirror, virtual &nbsp; c) 40 cm',p:'flat-mirror-image'},
{t:'Concave mirror',q:'A concave mirror has a focal length of 10 cm. A 4.0 cm tall toy stands 30 cm away.<br><b>a)</b> Draw a ray diagram.<br><b>b)</b> Find dᵢ, M and hᵢ.<br><b>c)</b> Describe the image with SALT.',
 s:['1/dᵢ = 1/f − 1/dₒ = 1/10 − 1/30 = 3/30 − 1/30 = 2/30','dᵢ = 30 ÷ 2 = 15 cm','M = −dᵢ ÷ dₒ = −15 ÷ 30 = −0.50','hᵢ = M × hₒ = −0.50 × 4.0 = −2.0 cm'],
 a:'b) dᵢ = 15 cm, M = −0.50, hᵢ = −2.0 cm &nbsp; c) Smaller, upside down, between F and C, real',n:'The object is past C (20 cm), so your drawing must show a smaller image'},
{t:'Store mirror',q:'A convex mirror in a store has f = −20 cm. A cat that is 25 cm tall sits 30 cm away.<br><b>a)</b> Find dᵢ.<br><b>b)</b> Find M and the height of the image.<br><b>c)</b> Why does a store use this kind of mirror?',
 s:['1/dᵢ = 1/f − 1/dₒ = −1/20 − 1/30','Same bottom number: −3/60 − 2/60 = −5/60','dᵢ = −60 ÷ 5 = −12 cm','M = −(−12) ÷ 30 = +0.40','hᵢ = 0.40 × 25 = 10 cm'],
 a:'a) −12 cm, so it is behind the mirror and virtual &nbsp; b) M = 0.40, 10 cm tall and upright &nbsp; c) It makes things smaller, so you can see more of the store'},
{t:'How slow is it?',q:'<b>a)</b> Light goes 2.00 × 10⁸ m/s in a clear plastic. Find n.<br><b>b)</b> Diamond has n = 2.42. How fast does light go in it?<br><b>c)</b> Light goes from the plastic into the diamond at an angle. Which way does it bend? Why?',
 s:['n = c ÷ v = 3.00 × 10⁸ ÷ 2.00 × 10⁸ = 1.50','v = c ÷ n = 3.00 × 10⁸ ÷ 2.42 = 1.24 × 10⁸ m/s','Diamond is slower than the plastic, so the light slows down'],
 a:'a) 1.50 &nbsp; b) 1.24 × 10⁸ m/s &nbsp; c) Toward the normal, because it slows down',n:'n has no unit'},
{t:'Through a window',q:'A ray in air hits a thick flat piece of glass at 40° from the normal. It goes through and comes out the other side into air.<br><b>a)</b> Draw the path. Add both normals.<br><b>b)</b> Is the angle inside the glass bigger or smaller than 40°?<br><b>c)</b> What is the angle when it comes out?',
 s:['Going in: the light slows down, so it bends toward the normal','Inside: a straight line, at a smaller angle','Coming out: it speeds up, so it bends away from the normal by the same amount'],
 a:'b) Smaller (about 25°) &nbsp; c) 40° again. The ray comes out parallel to the way it went in, but moved over a little',p:'refraction-parts'},
{t:'Trapped light',q:'The critical angle for glass and air is 42°. A ray inside the glass hits the edge. What happens at each angle?<br><b>a)</b> 30°<br><b>b)</b> 42°<br><b>c)</b> 60°<br><b>d)</b> Name 2 things that use what happens in c).',
 s:['Under 42°: most of the light goes out and bends away from the normal. A little reflects','At 42°: the bent ray goes along the surface, at 90°','Over 42°: no light gets out'],
 a:'a) It goes out into the air &nbsp; b) It goes along the surface &nbsp; c) Total internal reflection, all of it stays in &nbsp; d) Optical fibres and binoculars (bike reflectors and diamonds too)',p:'total-internal-reflection'},
{t:'Converging lens',q:'A converging lens has f = 15 cm. An 8.0 cm tall candle stands 45 cm away.<br><b>a)</b> Draw a ray diagram.<br><b>b)</b> Find dᵢ, M and hᵢ.<br><b>c)</b> Where would you put a screen to see the image?',
 s:['1/dᵢ = 1/f − 1/dₒ = 1/15 − 1/45 = 3/45 − 1/45 = 2/45','dᵢ = 45 ÷ 2 = 22.5 cm','M = −22.5 ÷ 45 = −0.50','hᵢ = −0.50 × 8.0 = −4.0 cm'],
 a:'b) dᵢ = 22.5 cm, M = −0.50, hᵢ = −4.0 cm &nbsp; c) 22.5 cm from the lens, on the other side',n:'The image is upside down, so M and hᵢ are negative',p:'lens-parts'},
{t:'Magnifying glass',q:'You hold a converging lens with f = 12 cm over a bug that is 8.0 cm from it.<br><b>a)</b> Find dᵢ and M.<br><b>b)</b> Can you show this image on a screen? Why?<br><b>c)</b> The bug is 0.50 cm long. How long does it look?',
 s:['1/dᵢ = 1/12 − 1/8 = 2/24 − 3/24 = −1/24','dᵢ = −24 cm','M = −(−24) ÷ 8.0 = +3.0','hᵢ = 3.0 × 0.50 = 1.5 cm'],
 a:'a) dᵢ = −24 cm, M = 3.0 &nbsp; b) No. dᵢ is negative, so it is virtual &nbsp; c) 1.5 cm long',n:'It only works when the object is closer than F'},
{t:'Blurry eyes',q:'A student can read a book but cannot read the board.<br><b>a)</b> Is this near-sighted or far-sighted?<br><b>b)</b> Where does the light meet in the eye?<br><b>c)</b> Which lens fixes it? Draw the eye with and without it.',
 s:['Near things are clear, so it is near-sighted','The eye is a bit too long, or bends light too much','A diverging lens spreads the light out a little before it goes into the eye'],
 a:'a) Near-sighted &nbsp; b) In front of the retina &nbsp; c) A diverging lens. Now the light meets on the retina',p:'eye-fixes'},
{t:'Pick a light bulb',q:'Compare an incandescent bulb, a fluorescent tube and an LED. For each one say how it makes light, one good point and one problem. Which one would you buy?',
 s:['Incandescent: a thin wire gets so hot that it glows. Cheap to buy, but most of the energy turns into heat','Fluorescent: electricity makes UV light, and a coating turns it into light you can see. Uses less energy, but has a little mercury in it, so Canada is phasing it out','LED: current goes through a tiny chip. Uses the least energy and lasts for years, but costs more to buy'],
 a:'LED. It saves the most energy and money over time',p:'light-sources'}]};
PRO.unit('sci-snc2d|4',{sets:['sci-snc2d-u4'],px:{},rub:{},bl:{},pics:1,lessons:A.lessons,decks:A.decks,dr:A.dr,form:B.form,ref:B.ref,flow:B.flow,paper:B.paper});
})();
