/* bio unit 3: from-zero lessons + their little machines. built from src/head.js + src/u3.js by build.sh */
(()=>{
const {V,T,slider,INK}=PRO.kit,FIG=PRO.fig;
/* long words may break at a sensible spot on narrow phones, never in the middle of a sound */
const shy=t=>String(t).replace(/(de)(hydration)|(photo)(synthesis|phosphorylation)|(phosphory)(lation)|(respi)(ration)|(mito)(chondri(?:on|a))|(hydro)(philic|phobic)|(competi)(tive)|(quater)(nary)|(secon)(dary)|(unsatu)(rated)|(satu)(rated)|(pro|eu)(karyote)|(pyrimi)(dine)|(co)(enzyme|factor)|(invest)(ment)|(ender|exer)(gonic)|(tempera)(ture)|(tran)(scription)|(trans)(lation)|(endo)(cytosis)|(repli)(cation)|(paras)(itism)|(immi|emi)(gration)|(indepen)(dent)|(depen)(dent)|(filtra)(tion)|(reabsorp)(tion)|(deoxy)(ribose)|(chromo)(some)|(ascen|descen)(ding)|(concen)(trated)|(expo)(nential)|(phospho)(diester)|(frame)(shift)|(aldos)(terone)|(vaso)(dilation|constriction)|(commen)(salism)|(mutu)(alism)|(endo|ecto)(therm)|(preda)(tion)|(para)(sitism)|(compe)(tition)|(intra|inter)(specific)|(funda)(mental)/gi,(...a)=>{const g=a.slice(1,-2).filter(Boolean);return g[0]+'&shy;'+g[1]});
const ready=o=>{for(const k in o.lessons)for(const x of o.lessons[k].steps){if(x.t=='sort'){x.b=x.b.map(shy);x.m=x.m.map(m=>[shy(m[0]),...m.slice(1)])}if(x.t=='mc'){x.a=shy(x.a);x.w=x.w.map(shy)}}return o};
/* picture + text + buttons. keeps the keyboard spot when it draws again */
const btn=(id,t,on)=>`<button class="ka-tool chip${on?' sel':''}" style="width:100%;min-width:0;padding:11px 2px!important;font-size:18px!important;--w:18px" data-p="${id}"${on==null?'':` aria-pressed="${!!on}"`}>${shy(t)}</button>`;
const box=(el,svg,t,b)=>{const a=document.activeElement,k=a&&el.contains(a)&&a.dataset.p;el.innerHTML=svg+`<p class="sim-t" role="status">${t}</p>`+(b?`<div class="mt-row" style="display:grid;grid-template-columns:repeat(${b.split('</button>').length>2?2:1},minmax(0,1fr));gap:10px;max-width:${b.split('</button>').length>2?420:220}px;margin:0 auto">${b}</div>`:'');if(k){const n=[...el.querySelectorAll('[data-p]')].find(x=>x.dataset.p==k)||el.querySelector('button[data-p]');if(n)n.focus({preventScroll:true})}};
const taps=(el,f)=>{el.onclick=e=>{const b=e.target.closest('[data-p]');if(b)f(b.dataset.p)}};
/* picture + text + one slider */
const slide=(el,w,h,a,b,min,max,v,step,f)=>{el.innerHTML=V(w,h,'')+'<p class="sim-t" role="status"></p>'+slider(a,min,max,v,step);el.querySelector('.sim-l').insertAdjacentHTML('beforeend',`<span>${b}</span>`);const r=el.querySelector('input');r.setAttribute('aria-label',a+' to '+b);const go=()=>{const[s,t]=f(+r.value);el.querySelector('.simv').innerHTML=s;el.querySelector('.sim-t').innerHTML=t};r.oninput=go;go()};
const C={b:'#4f93b8',r:'#c0697a',p:'#8f79c0',y:'#d9b04f',g:'#6fae83',s:'#eccf86',k:'#dd9aa2',n:'#d5d8e6',l:'#bcd3e4'};
const dot=(x,y,r,c,t,f='#fff')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>${t?T(x,y+7,t,`style="fill:${f}"`):''}`;
const bar=(x,y,w,h,f,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w,h)/2}" fill="#e6e8f2"/><rect x="${x}" y="${y}" width="${Math.max(h,w*Math.min(1,Math.max(0,f)))}" height="${h}" rx="${h/2}" fill="${c}"/>`;
const curve=(f,x0,x1,n,c,w=5)=>{let d='';for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;d+=(i?'L':'M')+x.toFixed(1)+' '+f(x).toFixed(1)}return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`};
const axes=(x,y,x1,y1)=>`<path d="M${x} ${y1}V${y}H${x1}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
const BC={A:C.g,T:C.r,U:C.k,G:C.y,C:C.b};
const base=(x,y,b,up)=>`<path d="${up?`M${x-19} ${y+24}v-38q19-16 38 0v38z`:`M${x-19} ${y-24}v38q19 16 38 0v-38z`}" fill="${BC[b]}"/>`+T(x,y+(up?12:4),b,`style="fill:${b=='G'||b=='U'?INK:'#fff'}"`);
PRO.sims({
 /* build the matching strand. arg = dna:TACGGA or rna:TACGGA */
 bioPair(el,done){const[k,tm]=el.dataset.arg.split(':'),R=k=='rna',M=R?{A:'U',T:'A',G:'C',C:'G'}:{A:'T',T:'A',G:'C',C:'G'};let i=0,msg=R?'Read the DNA. Build <b>mRNA</b>. No T in RNA!':'Build the other strand.';
  const draw=()=>{const w=440/tm.length,X=n=>30+w*n+w/2-6;let s=`<path d="M20 48H450" stroke="${C.p}" stroke-width="12" stroke-linecap="round"/>`+(i?`<path d="M20 192H${X(i-1)+22}" stroke="${R?C.y:C.p}" stroke-width="12" stroke-linecap="round"/>`:'');
   [...tm].forEach((b,n)=>{s+=base(X(n),78,b,0);if(n<i)s+=base(X(n),160,M[b],1);else if(n==i)s+=`<rect x="${X(n)-19}" y="138" width="38" height="46" rx="10" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="6 6"/>`});s+=T(235,28,'template DNA');
   box(el,V(470,215,s),msg,i<tm.length?(R?'AUGC':'ATGC').split('').map(b=>btn(b,b)).join(''):'')};
  taps(el,b=>{if(i>=tm.length)return;const w=tm[i];if(M[w]==b){i++;msg=i==tm.length?`<b>Done!</b> ${[...tm].map(x=>M[x]).join('')}`:`${w} pairs with ${b}.`}else msg=`${b} doesn't fit ${w}. Try again.`;draw();if(i==tm.length)done()});draw()},
 /* semi-conservative copying */
 bioCopy(el,done){let g=0;const S=['1 DNA. Both strands are <b>old</b>. Copy it.','2 DNAs. Each has <b>1 old + 1 new</b> strand.','4 DNAs. 2 still have an old strand. The other 2 are all new.'];
  const dna=(x,y,a,b)=>{let s='';for(let k=0;k<5;k++)s+=`<path d="M${x-13} ${y-36+k*18}h26" stroke="#b9bdd4" stroke-width="5"/>`;return s+`<path d="M${x-14} ${y-48}v96" stroke="${a}" stroke-width="13" stroke-linecap="round"/><path d="M${x+14} ${y-48}v96" stroke="${b}" stroke-width="13" stroke-linecap="round"/>`};
  const draw=()=>{const O=C.p,N=C.y,L=[[[O,O]],[[O,N],[N,O]],[[O,N],[N,N],[N,N],[N,O]]][g];box(el,V(460,190,L.map((d,k)=>dna(230+(k-(L.length-1)/2)*95,80,...d)).join('')+dot(150,165,10,O,'')+T(188,172,'old')+dot(262,165,10,N,'')+T(302,172,'new')),S[g],btn('n',g==2?'Again':'Copy it'));if(g==2)done()};taps(el,()=>{g=(g+1)%3;draw()});draw()},
 /* read codons */
 bioRead(el,done){const K=[['AUG','Met'],['UUU','Phe'],['GGC','Gly'],['UAA','stop']];let i=0,msg='Read 3 letters. Find them in the list. Tap the answer.';
  const draw=()=>{let s=`<path d="M20 62H440" stroke="${C.y}" stroke-width="12" stroke-linecap="round"/>`;K.forEach((c,k)=>{const x=72+k*105;s+=`<rect x="${x-46}" y="22" width="92" height="50" rx="16" fill="${k==i?C.s:'#fff'}" stroke="${k==i?INK:'#c9cbe0'}" stroke-width="4"/>`+T(x,55,c[0]);if(k<i&&k<3)s+=(k?`<path d="M${x-84} 120h58" stroke="${INK}" stroke-width="6"/>`:'')+dot(x,120,31,[C.b,C.g,C.r][k],c[1])});
   s+=[['AUG = Met','UUU = Phe'],['GGC = Gly','UAA = stop']].map((r,a)=>r.map((t,b)=>T(130+b*200,190+a*32,t)).join('')).join('');box(el,V(460,240,s),msg,i<4?['Gly','Met','stop','Phe'].map(b=>btn(b,b)).join(''):'')};
  taps(el,b=>{if(i>3)return;if(K[i][1]==b){i++;msg=i==4?'<b>Stop.</b> No amino acid is added. The protein is Met-Phe-Gly.':i==1?'<b>Met</b> starts every protein.':'Joined with a peptide bond.'}else msg=`${K[i][0]} isn't ${b}. Check the list.`;draw();if(i==4)done()});draw()},
 /* what a mutation does to the message */
 bioMutate(el,done){let m='o';const seen={},I={o:['Normal',['THE','FAT','CAT','ATE'],[],'A normal message, read 3 letters at a time.'],s:['Swap 1',['THE','FAT','CAR','ATE'],[2],'<b>Substitution:</b> only one word changes.'],d:['Lose 1',['THE','ATC','ATA','TE'],[1,2,3],'<b>Frameshift:</b> every word after it is wrong.'],t:['Lose 3',['THE','CAT','ATE'],[1],'One word is gone, but <b>the rest still reads right</b>.']};
  const draw=()=>{seen[m]=1;box(el,V(460,130,I[m][1].map((w,k)=>`<rect x="${16+k*109}" y="32" width="100" height="62" rx="20" fill="${I[m][2].includes(k)&&!(m=='t')?C.k:'#cfe3c6'}"/>`+T(66+k*109,72,w,'style="font-size:27px"')).join('')+(m=='t'?`<path d="M120.500 22v84" stroke="${C.r}" stroke-width="7" stroke-linecap="round"/>`:'')),I[m][3],Object.keys(I).map(k=>btn(k,I[k][0],k==m)).join(''));if(Object.keys(seen).length==4)done()};taps(el,k=>{m=k;draw()});draw()},
 /* lac and trp operons. arg = lac or trp */
 bioOperon(el,done){const L=el.dataset.arg=='lac',nm=L?'lactose':'tryptophan',c=L?C.y:C.g;let on=0;const seen={};
  const draw=()=>{seen[on]=1;const rep=L?!on:!!on,run=!rep;let s=`<path d="M10 150H450" stroke="${INK}" stroke-width="6"/><rect x="20" y="128" width="112" height="44" rx="12" fill="${C.b}"/>${T(76,157,'promoter','style="fill:#fff;font-size:20px"')}<rect x="138" y="128" width="104" height="44" rx="12" fill="${C.n}"/>${T(190,157,'operator','style="font-size:20px"')}<rect x="248" y="128" width="196" height="44" rx="12" fill="${run?C.g:'#c9cbd8'}"/>${T(346,157,L?'lac genes':'trp genes',`style="fill:${run?'#fff':INK}"`)}`;
   const rx=rep?190:170,ry=rep?98:44;s+=`<path d="M${rx-46} ${ry+28}v-34q0-24 46-24t46 24v34z" fill="${C.r}"/>${T(rx,ry+8,'repressor','style="fill:#fff;font-size:19px"')}`;if(on)s+=`<circle cx="${rx+48}" cy="${ry-18}" r="15" fill="${c}" stroke="#fff" stroke-width="3"/>`;
   s+=run?T(355,62,'ON','style="font-size:34px;fill:#3f7d55"')+`<path d="M262 104q22-22 44 0t44 0t44 0t44 0" fill="none" stroke="${C.y}" stroke-width="8" stroke-linecap="round"/>`+T(350,210,'mRNA gets made'):T(355,62,'OFF','style="font-size:34px;fill:#a84a5b"')+T(332,210,'polymerase is blocked');
   box(el,V(460,225,s),L?(on?'Lactose grabs the repressor. <b>It falls off</b>, so the genes that digest lactose turn on.':'No lactose. The repressor <b>sits on the operator</b>. Nothing to digest, so stay off.'):(on?'Lots of tryptophan. It grabs the repressor, which <b>sits down</b>. No need to make more.':'Not enough tryptophan. The repressor <b>can\'t hold on</b>, so the cell makes some.'),btn('n',(on?'Take away ':'Add ')+nm));if(seen[0]&&seen[1])done()};taps(el,()=>{on=1-on;draw()});draw()},
 /* run a gel */
 bioGel(el,done){const F=[[3000,C.r],[1000,C.y],[400,C.b],[150,C.g]];slide(el,460,280,'start','run it',0,100,0,2,v=>{const Y=n=>56+v/100*(195*(Math.log(4000/n)/Math.log(4000/130)));let s=`<rect x="70" y="30" width="215" height="230" rx="18" fill="${C.l}"/><rect x="118" y="40" width="118" height="14" rx="5" fill="#7f97b5"/>`+T(38,54,'−','style="font-size:34px"')+T(38,256,'+','style="font-size:34px"');
   F.forEach(f=>s+=`<rect x="122" y="${Y(f[0])}" width="110" height="13" rx="6" fill="${f[1]}"/>`+(v>60?T(362,Y(f[0])+14,f[0]+' bp'):''));if(v>95)setTimeout(done);return[s,v>95?'<b>Smallest went farthest.</b> Small pieces slip through the gel easily.':'DNA is negative, so it moves to the <b>+</b> end.']})},
 /* pcr, step by step */
 bioPcr(el,done){let i=0;const N=[['94 °C','<b>Hot:</b> the strands come apart.'],['55 °C','<b>Cooler:</b> primers stick to the ends.'],['72 °C','<b>Warm:</b> Taq polymerase builds. Doubled!']];
  const draw=()=>{const cyc=Math.floor(i/3),st=i%3,n=2**cyc,j=i?(i-1)%3:-1,sep=j==0||j==1;let s='';const pr=y=>`<path d="M${40} ${y}h200" stroke="${C.p}" stroke-width="11" stroke-linecap="round"/>`;s+=pr(sep?50:82)+pr(sep?140:108);if(j==1)s+=`<path d="M45 68h42M193 122h42" stroke="${C.r}" stroke-width="11" stroke-linecap="round"/>`;
   if(j==2)s=[40,62,112,134].map((y,k)=>`<path d="M40 ${y}h200" stroke="${k%3?C.y:C.p}" stroke-width="11" stroke-linecap="round"/>`).join('');
   s+=T(355,62,i?N[j][0]:'ready','style="font-size:32px"')+T(355,108,'cycle '+(j==2?cyc:cyc+1>3?3:cyc+1))+T(355,144,n+(n>1?' copies':' copy'));box(el,V(460,175,s),i?N[j][1]+(i==9?' <b>3 cycles = 2 × 2 × 2 = 8.</b>':''):'Start with 1 piece of DNA.',btn('n',i==9?'Again':['Heat to 94 °C','Cool to 55 °C','Warm to 72 °C'][st]));if(i==9)done()};taps(el,()=>{i=i==9?0:i+1;draw()});draw()}
});
PRO.unit('bio|3',ready({sets:['bio-u3a','bio-u3b'],px:{},rub:{},bl:{},
lessons:{
F15:{t:'DNA structure + history',sum:['Sides: sugar + phosphate. Rungs: bases','A pairs with T, G pairs with C','Strands are antiparallel'],steps:[
 {t:'mc',g:1,q:'Guess: scientists once thought genes were made of...',a:'protein',w:['sugar','fat']},
 {t:'see',h:'A twisted ladder',b:'The <b>sides</b> are sugar and phosphate. The <b>rungs</b> are pairs of bases.',p:'dna',hi:['Base pair','Phosphate group','Deoxyribose (sugar)']},
 {t:'label',q:'Find each part of DNA',p:'dna',a:['Nitrogenous base','Phosphate group','Hydrogen bonds','Deoxyribose (sugar)'],y:'Phosphate + sugar + base = 1 nucleotide.'},
 {t:'sim',s:'bioPair',arg:'dna:TACGGA',h:'Build the other half',b:'Tap the base that fits.'},
 {t:'type',q:'A DNA sample is 30% A. What percent is T?',a:'#30',ok:['30','30%','thirty'],no:['20','70','40'],y:'A = T, always. That is Chargaff\'s rule.'},
 {t:'type',q:'A DNA sample is 30% A. What percent is G?',a:'#20',ok:['20','20%','twenty'],no:['30','40','70'],y:'A + T = 60. The other 40 is split between G and C.'},
 {t:'sort',q:'Strong bond or weak bond in DNA?',b:['strong','weak'],m:[['sugar to phosphate',0],['base to base',1],['phosphodiester bond',0],['hydrogen bond',1]],y:'Weak rungs mean DNA can unzip.'},
 {t:'see',h:'One goes up, one goes down',b:'The strands are <b>antiparallel</b>. One runs 5′ to 3′. The other runs 3′ to 5′.<br>5′ end = phosphate. 3′ end = OH.'},
 {t:'mc',q:'One strand is 5′-ATG-3′. What is the other one?',a:'3′-TAC-5′',w:['5′-TAC-3′','3′-ATG-5′'],y:'Match the bases and flip the ends.'},
 {t:'match',q:'Who found what about DNA?',m:[['Griffith','something changed harmless bacteria'],['Avery','that something was DNA'],['Chargaff','A = T and G = C'],['Franklin','X-ray photo of the helix'],['Watson + Crick','the double helix model']],y:'Each one built on the last.'},
 {t:'mc',q:'Hershey and Chase: viruses put something into bacteria. What was it?',a:'DNA',w:['protein','sugar'],y:'They labelled DNA with ³²P and protein with ³⁵S. Only the ³²P went in.'},
 {t:'order',q:'DNA words, biggest to smallest',o:['Genome','Chromosome','Gene','Nucleotide'],y:'A gene is one part of a chromosome.'}]},
F16:{t:'DNA replication',sum:['Each new DNA = 1 old + 1 new strand','Polymerase III only builds 5′ to 3′','Lagging strand = Okazaki pieces, joined by ligase'],steps:[
 {t:'mc',g:1,q:'Guess: DNA gets copied. Where do the 2 old strands go?',a:'one in each copy',w:['both in one copy','they get thrown away']},
 {t:'sim',s:'bioCopy',h:'Copy it twice',b:'Watch where the old strands go.'},
 {t:'type',q:'Each new DNA keeps 1 old strand. This is called semi-...',a:'conservative|semi conservative|semiconservative',ok:['conservative','semi-conservative','semiconservative'],no:['dispersive','permeable','conductive'],y:'Semi = half. Half is saved.'},
 {t:'see',h:'The copy crew',b:'<b>Helicase</b> unzips. <b>Primase</b> adds a primer. <b>Polymerase III</b> builds. <b>Polymerase I</b> swaps primers for DNA. <b>Ligase</b> glues.',p:'replication-fork',hi:['Helicase','Primase','DNA polymerase III','DNA polymerase I','DNA ligase']},
 {t:'match',q:'Which enzyme does what in replication?',m:[['Helicase','unzips'],['Primase','makes the RNA primer'],['Polymerase III','builds new DNA'],['Polymerase I','swaps RNA for DNA'],['Ligase','glues the pieces']],y:'Ligase = links.'},
 {t:'label',q:'Find each part of the replication fork',p:'replication-fork',a:['Helicase','Leading strand','Lagging strand','Okazaki fragment'],y:'Helicase sits right where the DNA opens.'},
 {t:'see',h:'One-way builder',b:'Polymerase only adds to a <b>3′</b> end. So one strand is made in <b>one go</b>, and the other in <b>pieces</b>.'},
 {t:'sort',q:'Leading or lagging strand?',b:['leading','lagging'],m:[['made in one piece',0],['made in pieces',1],['Okazaki fragments',1],['needs many primers',1],['follows helicase',0]],y:'Lagging keeps starting over, so it lags.'},
 {t:'order',q:'Copy a DNA, first to last',o:['Helicase unzips it','Primase adds a primer','Polymerase III builds','Polymerase I swaps the primer','Ligase seals the gaps'],y:'Open, start, build, fix, glue.'},
 {t:'mc',q:'What do single-strand binding proteins do?',a:'keep the strands apart',w:['glue the strands together','cut out mistakes'],y:'Without them the strands would snap back together.'},
 {t:'mc',q:'What happens to telomeres each time a cell copies its DNA?',a:'they get a bit shorter',w:['they get a bit longer','they turn into genes'],y:'The very end can\'t be fully copied.'},
 {t:'type',q:'The short pieces of the lagging strand are called ___ fragments.',a:'okazaki',ok:['Okazaki','okazaki','okasaki'],no:['primer','ligase','telomere'],y:'Named after the scientists who found them.'}]},
F17:{t:'Transcription',sum:['DNA to mRNA, in the nucleus','Template read 3′ to 5′, mRNA built 5′ to 3′','Cap, tail, cut out introns'],steps:[
 {t:'mc',g:1,q:'Guess: DNA never leaves the nucleus. So how does its message get out?',a:'a copy is sent',w:['DNA breaks in half','the nucleus opens up']},
 {t:'see',h:'The big idea',b:'<b>DNA → mRNA → protein</b><br>Transcription makes the mRNA. Translation makes the protein.',p:'transcription-translation',hi:['Transcription','Translation','mRNA']},
 {t:'sort',q:'Transcription or translation?',b:['transcription','translation'],m:[['makes mRNA',0],['makes protein',1],['in the nucleus',0],['at a ribosome',1]],y:'Trans<b>cri</b>be = write a copy. Trans<b>la</b>te = change the language.'},
 {t:'sim',s:'bioPair',arg:'rna:TACAAACCG',h:'Be RNA polymerase',b:'Careful: RNA has <b>U</b>, not T.'},
 {t:'type',q:'Template DNA is 3′-TAC-5′. What is the mRNA, 5′ to 3′?',a:'aug',ok:['AUG','aug','Aug'],no:['ATG','UAC','GUA'],y:'T to A, A to U, C to G.'},
 {t:'sort',q:'Template strand or coding strand?',b:['template','coding'],m:[['gets read',0],['looks like the mRNA, with T',1],['antisense',0],['sense',1]],y:'The mRNA matches the coding strand because both pair with the template.'},
 {t:'order',q:'Transcription, first to last',o:['Transcription factors bind the promoter','RNA polymerase joins','mRNA is built 5′ to 3′','The terminator is reached','The DNA closes again'],y:'Start sign, copy, stop sign.'},
 {t:'label',q:'Find each part of transcription',p:'transcription-parts',a:['Promoter','RNA polymerase','Template strand','mRNA'],y:'RNA polymerase opens the DNA by itself. No primer needed.'},
 {t:'see',h:'Get the mRNA ready',b:'Add a <b>5′ cap</b>. Add a <b>poly-A tail</b>. Cut out <b>introns</b>, join <b>exons</b>.',p:'mrna-processing-parts',hi:['5’ cap','Poly-A tail','Exon','Intron']},
 {t:'sort',q:'Intron or exon?',b:['intron','exon'],m:[['cut out',0],['stays in the mRNA',1],['exits the nucleus',1],['stays in the nucleus',0]],y:'<b>In</b>trons stay <b>in</b>. <b>Ex</b>ons <b>ex</b>it.'},
 {t:'mc',q:'What does the 5′ cap do?',a:'protects it and helps the ribosome attach',w:['tells the ribosome to stop','turns mRNA back into DNA'],y:'The tail protects the other end.'},
 {t:'type',q:'What cuts out introns? The...',a:'spliceosome|spliceosomes|splicosome',ok:['spliceosome','spliceosomes','splicosome'],no:['ribosome','helicase','ligase'],y:'Splice = cut and join.'}]},
F18:{t:'Translation',sum:['3 bases = 1 codon = 1 amino acid','Start AUG. Stop UAA, UAG, UGA','A arrives, P peptide bond, E exits'],steps:[
 {t:'mc',g:1,q:'Guess: how many letters code for 1 amino acid?',a:'3',w:['1','20']},
 {t:'see',h:'tRNA is the delivery truck',b:'It carries 1 amino acid. Its <b>anticodon</b> matches a <b>codon</b> on the mRNA.',p:'trna-parts',hi:['Amino acid','Anticodon','Codon']},
 {t:'type',q:'The mRNA codon is GCA. What is the tRNA anticodon?',a:'cgu',ok:['CGU','cgu','Cgu'],no:['CGT','GCA','UGC'],y:'G-C, C-G, A-U.'},
 {t:'sim',s:'bioRead',h:'Be the ribosome',b:'Turn codons into a protein.'},
 {t:'sort',q:'Start codon or stop codon?',b:['start','stop'],m:[['AUG',0],['UAA',1],['UAG',1],['UGA',1]],y:'<b>U</b> <b>A</b>re <b>A</b>way, <b>U</b> <b>A</b>re <b>G</b>one, <b>U</b> <b>G</b>o <b>A</b>way.'},
 {t:'see',h:'3 seats in a ribosome',b:'<b>A</b>: a new tRNA <b>a</b>rrives.<br><b>P</b>: holds the growing <b>p</b>rotein.<br><b>E</b>: the empty tRNA <b>e</b>xits.',p:'ribosome-sites',hi:['A site','P site','E site']},
 {t:'order',q:'A tRNA moves through the ribosome',o:['It enters the A site','A peptide bond forms','It moves to the P site','It leaves from the E site'],y:'A, P, E. Like an ape.'},
 {t:'label',q:'Find each part of the ribosome',p:'ribosome-sites',a:['A site','Polypeptide','mRNA','Large subunit'],y:'The mRNA runs between the 2 subunits.'},
 {t:'order',q:'Translation, start to stop',o:['Small subunit binds the mRNA','Met-tRNA sits on AUG','Large subunit joins','The chain grows, codon by codon','A stop codon ends it'],y:'Initiation, elongation, termination.'},
 {t:'mc',q:'Translation: a stop codon enters the A site. What binds to it?',a:'a release factor',w:['a special tRNA','a new ribosome'],y:'No tRNA fits a stop codon.'},
 {t:'mc',q:'61 codons, but only 20 amino acids. So the genetic code is...',a:'redundant',w:['random','incomplete'],y:'Many amino acids have more than one codon.'},
 {t:'sort',q:'Making proteins: prokaryote or eukaryote?',b:['prokaryote','eukaryote'],m:[['mRNA gets a cap and tail',1],['transcription and translation at once',0],['has a nucleus in the way',1],['no splicing needed',0]],y:'No nucleus means no waiting.'},
 {t:'type',q:'An mRNA has 30 bases, start to just before stop. How many amino acids?',a:'#10',ok:['10','ten','10 amino acids'],no:['30','90','3'],y:'30 ÷ 3 = 10.'}]},
F19:{t:'Mutations',sum:['Silent: no change. Missense: 1 different. Nonsense: stop','Lose 1 or 2 bases = frameshift','Only germ-line mutations pass to kids'],steps:[
 {t:'mc',g:1,q:'Guess: are all mutations bad?',a:'no, many do nothing',w:['yes, always','yes, except in plants']},
 {t:'sim',s:'bioMutate',h:'Break the message',b:'Tap all 4.'},
 {t:'mc',q:'Which one ruins the most of a protein?',a:'losing 1 base',w:['losing 3 bases','swapping 1 base'],y:'It shifts every codon after it.'},
 {t:'see',h:'3 kinds of 1-base swap',b:'<b>Silent</b>: same amino acid.<br><b>Missense</b>: a different one.<br><b>Nonsense</b>: a stop codon, so the protein is too short.'},
 {t:'match',q:'What happened to the protein?',m:[['Silent','nothing changed'],['Missense','1 amino acid is different'],['Nonsense','it ends too early'],['Frameshift','everything after is wrong']],y:'Nonsense = no sense, it just stops.'},
 {t:'mc',q:'UAU (Tyr) turns into UAA (stop). What kind of mutation?',a:'nonsense',w:['silent','missense'],y:'A new stop codon cuts the protein short.'},
 {t:'mc',q:'CUU (Leu) turns into CUC (Leu). What kind of mutation?',a:'silent',w:['missense','nonsense'],y:'Same amino acid, so no change.'},
 {t:'sort',q:'Is it a frameshift?',b:['frameshift','not a frameshift'],m:[['lose 1 base',0],['lose 3 bases',1],['add 2 bases',0],['swap 1 base',1],['add 6 bases',1]],y:'Multiples of 3 keep the frame.'},
 {t:'match',q:'Big chromosome mutations',m:[['Deletion','a piece is lost'],['Duplication','a piece is repeated'],['Inversion','a piece is flipped'],['Translocation','a piece moves to another chromosome']],y:'Trans + location = new place.'},
 {t:'sort',q:'Can this mutation be passed to children?',b:['yes, germ-line','no, somatic'],m:[['in an egg cell',0],['in a skin cell',1],['in a sperm cell',0],['in a lung cell',1]],y:'Only sex cells make the next person.'},
 {t:'type',q:'UV light and X-rays cause mutations. They are called...',a:'mutagen|mutagens|mutagenic',ok:['mutagens','mutagen','mutagenic'],no:['antigens','mutants','enzymes'],y:'Gen = makes. A mutagen makes mutations.'}]},
F20:{t:'Gene regulation',sum:['A repressor on the operator = off','lac: lactose turns it on','trp: tryptophan turns it off'],steps:[
 {t:'mc',g:1,q:'Guess: ur eye cells and skin cells have...',a:'the same DNA',w:['different DNA','half the DNA each']},
 {t:'see',h:'Same book, different pages',b:'Each cell only uses the genes it needs. That saves energy. <b>Housekeeping genes</b> are always on.'},
 {t:'see',h:'An operon',b:'A group of genes with 1 switch.<br><b>Promoter</b>: polymerase starts here.<br><b>Operator</b>: the switch.',p:'lac-operon-off',hi:['Promoter','Operator','Repressor']},
 {t:'match',q:'What does each operon part do?',m:[['Promoter','RNA polymerase binds here'],['Operator','the repressor sits here'],['Regulatory gene','codes for the repressor']],y:'Operator = the on and off switch.'},
 {t:'sim',s:'bioOperon',arg:'lac',h:'The lac operon',b:'Add lactose. Then take it away.'},
 {t:'order',q:'Lactose shows up. What happens?',o:['Lactose binds the repressor','The repressor changes shape','It falls off the operator','RNA polymerase moves through','Lactose gets digested'],y:'Then lactose runs out and it turns off again.'},
 {t:'label',q:'Find each part of the lac operon with lactose',p:'lac-operon-on',a:['Lactose','Operator','RNA polymerase','mRNA'],y:'mRNA is being made, so it is on.'},
 {t:'sim',s:'bioOperon',arg:'trp',h:'The trp operon',b:'Now do it with tryptophan.'},
 {t:'sort',q:'lac operon or trp operon?',b:['lac','trp'],m:[['normally off',0],['normally on',1],['breaks something down',0],['builds something',1],['inducible',0],['repressible',1]],y:'Induce = turn on. Repress = turn off.'},
 {t:'mc',q:'Lots of tryptophan in the cell. The trp operon is...',a:'off',w:['on','broken'],y:'There is plenty, so don\'t waste energy making more.'},
 {t:'match',q:'How do human cells control genes?',m:[['Tightly wound DNA','can\'t be read'],['Transcription factors','help polymerase start'],['Alternative splicing','1 gene, different proteins'],['miRNA','blocks or cuts mRNA']],y:'Human cells can control a gene at every stage.'},
 {t:'type',q:'In the lac operon, what protein sits on the operator?',a:'repressor|lac repressor|repressor protein',ok:['repressor','the repressor','represser'],no:['promoter','polymerase','lactose'],y:'It blocks RNA polymerase.'}]},
BT:{t:'Biotechnology',sum:['Restriction enzymes cut, ligase glues','PCR copies DNA, a gel sorts it','Small pieces go farthest'],steps:[
 {t:'mc',g:1,q:'Guess: who makes most insulin medicine?',a:'tiny living cells',w:['cows','robots']},
 {t:'see',h:'DNA scissors',b:'A <b>restriction enzyme</b> cuts at one exact spot. <b>Sticky ends</b> have loose tails that can pair up.',svg:FIG(460,170,T(105,55,'G','style="font-size:32px"')+T(330,55,'AATTC','style="font-size:32px"')+T(135,120,'CTTAA','style="font-size:32px"')+T(395,120,'G','style="font-size:32px"')+`<path d="M122 24V74H200V130" fill="none" stroke="${C.r}" stroke-width="6" stroke-linecap="round" stroke-dasharray="4 11"/>`+T(230,160,'cut by EcoRI'),'EcoRI cuts GAATTC and leaves sticky ends')},
 {t:'type',q:'A straight piece of DNA is cut at 3 spots. How many pieces?',a:'#4',ok:['4','four','4 pieces'],no:['3','6','2'],y:'Like cutting a string 3 times.'},
 {t:'type',q:'A circular plasmid is cut at 3 spots. How many pieces?',a:'#3',ok:['3','three','3 pieces'],no:['4','6','2'],y:'The first cut only opens the ring.'},
 {t:'order',q:'Make bacteria that make insulin',o:['Cut the gene and the plasmid','Sticky ends pair up','Ligase seals them','Bacteria take in the plasmid','Bacteria make insulin'],y:'The bacteria step is called transformation.'},
 {t:'mc',q:'Why cut the gene and the plasmid with the same enzyme?',a:'so their sticky ends match',w:['to save money','so the plasmid stays round'],y:'Different ends would not pair.'},
 {t:'sim',s:'bioPcr',h:'PCR = a DNA photocopier',b:'Run 3 cycles.'},
 {t:'order',q:'One PCR cycle',o:['94 °C: strands separate','55 °C: primers stick','72 °C: Taq builds'],y:'Denature, anneal, extend.'},
 {t:'type',q:'PCR starts with 1 DNA. How many copies after 5 cycles?',a:'#32',ok:['32','32 copies','32 dna'],no:['10','5','25'],y:'2 × 2 × 2 × 2 × 2 = 32.'},
 {t:'mc',q:'Why does PCR use Taq polymerase?',a:'heat doesn\'t ruin it',w:['it needs no primers','it can cut DNA'],y:'It comes from bacteria that live in hot springs.'},
 {t:'sim',s:'bioGel',h:'Run a gel',b:'Slide to turn on the power.'},
 {t:'sort',q:'What is that biotech tool for?',b:['cuts','copies','sorts'],m:[['restriction enzyme',0],['PCR',1],['gel electrophoresis',2]],y:'Cut it, copy it, sort it.'},
 {t:'order',q:'DNA fingerprinting (RFLP)',o:['Cut the DNA','Run a gel','Move it to a membrane','Add a probe','Compare the bands'],y:'Moving it to a membrane = Southern blot.'},
 {t:'type',q:'DNA moves to the + end of a gel because DNA is...',a:'negative|negatively charged|negativ*',ok:['negative','negatively charged','negitive'],no:['positive','neutral','small'],y:'Its phosphates are negative.'}]},
HV:{t:'HIV + using biotech',sum:['HIV goes RNA to DNA, backwards','It kills helper T cells','SCID = born with it, AIDS = caught'],steps:[
 {t:'mc',g:1,q:'Guess: can u catch HIV from a handshake?',a:'no',w:['yes','only in winter']},
 {t:'see',h:'A virus that goes backwards',b:'HIV carries <b>RNA</b>. Its enzyme <b>reverse transcriptase</b> turns RNA into <b>DNA</b>. So it is a <b>retrovirus</b>.'},
 {t:'order',q:'How HIV takes over a cell',o:['It fits a receptor on a helper T cell','Its RNA enters the cell','RNA is turned into DNA','Viral DNA joins the cell\'s DNA','The cell makes new viruses'],y:'When that cell divides, it copies the virus too.'},
 {t:'type',q:'Which enzyme makes DNA from RNA? ___ transcriptase',a:'reverse|reverse transcriptase',ok:['reverse','reverse transcriptase','Reverse'],no:['forward','helicase','polymerase'],y:'Normal transcription goes DNA to RNA. This is the reverse.'},
 {t:'mc',q:'Why can\'t HIV infect ur skin cells?',a:'they don\'t have the right receptor',w:['they have no DNA','skin is too warm'],y:'It only fits helper T cells.'},
 {t:'mc',q:'Why is HIV so hard to make a vaccine for?',a:'it mutates fast',w:['it has no genes','it is too small'],y:'Its outside keeps changing, so antibodies stop recognizing it.'},
 {t:'sort',q:'SCID or AIDS?',b:['SCID','AIDS'],m:[['born with it',0],['from a virus',1],['a broken gene',0],['the virus can spread',1]],y:'Both leave a weak immune system.'},
 {t:'match',q:'What is biotech used for?',m:[['Genetic screening','find a disease gene early'],['Gene therapy','add a working gene'],['Transgenic corn','makes its own bug killer'],['Forensics','match DNA from a crime scene']],y:'Screening only looks. Therapy tries to fix.'},
 {t:'mc',q:'Growth hormone now comes from bacteria. Why is that safer than before?',a:'it used to come from dead bodies',w:['it used to be made of plastic','bacteria never mutate'],y:'The old way could spread disease.'},
 {t:'type',q:'A plant with a gene from another species is called...',a:'transgenic|genetically modified|gmo|gm',ok:['transgenic','GMO','genetically modified'],no:['mutated','cloned','hybrid'],y:'Trans = across, genic = genes.'}]}
}}));
})();
