/* Essay structure: see it, put it in order, fill it in from memory */
(()=>{const E=window.fwEng,{R,K,KO,esc}=E;let el,k='',tab='see';
const ok=(k,t)=>E.get('shape:'+k,{})[t];
const mark=(k,t)=>{E.set('shape:'+k,{...E.get('shape:'+k,{}),[t]:1});E.done('shape',KO.reduce((a,k)=>a+(ok(k,'order')?1:0)+(ok(k,'fill')?1:0),0),KO.length*2)};
const NOTE='<p class="en-note">Common shapes. If ur teacher has their own, use theirs.</p>';
const list=()=>{k='';E.view(el,`<div class="mt-h"><h1 data-top>Essay structure</h1></div><p class="en-s">pick one</p><div class="en-kinds">${KO.map((x,i)=>`<button class="felt en-kind z-${['blue','butter','lav','peach'][i]}" data-k="${x}">${E.mini(x)}<span><b>${K[x].n}</b><small>${ok(x,'order')&&ok(x,'fill')?'done':ok(x,'order')||ok(x,'fill')?'half done':K[x].s}</small></span></button>`).join('')}</div>${NOTE}`);
 el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{k=b.dataset.k;tab='see';kind();E.goTop()})};
const part=(p,i,big)=>`<div class="en-part"><p class="en-pn">${p.n}${p.s?`<small>${p.s}</small>`:''}</p>${big?p.b.map(r=>`<button class="en-b c-${R[r].c}" aria-expanded="false" data-r="${r}"><b>${R[r].n}</b><span>${R[r].j}</span><em>start with: <q>${E.startOf(k,r).replace(/\[(\w+)\]/g,(m,x)=>({book:'the book',author:'the author',name:'who',book2:'the other book'})[x])}</q></em></button>`).join(''):`<div class="en-same">${p.b.map(r=>`<i class="c-${R[r].c}">${R[r].n}</i>`).join('')}</div>`}</div>`;
const kind=()=>{const T=[['see','See it'],['order','Order it'],['fill','Fill it in']];
 el.innerHTML=`<div class="mt-h"><h1>${K[k].n}</h1></div><div class="en-tabs" role="group" aria-label="steps">${T.map(([t,n],i)=>`<button class="ka-tool${t==tab?' sel':''}" data-t="${t}" aria-pressed="${t==tab}"><i>${ok(k,t)?'<svg viewBox="0 0 24 24" aria-label="done"><path d="M5 12.5l4.500 4.500L19 7.500"/></svg>':i+1}</i>${n}</button>`).join('')}</div><section class="grp k en-g"></section>`;
 el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;kind()});const g=el.querySelector('.en-g');({see,order,fill})[tab](g)};
const see=g=>{const P=K[k].P;E.view(g,`<h2 data-top>${P.length>1?'The whole essay':'The 4 pieces'}</h2><p class="en-s">tap a piece to see how to start it</p><div class="en-sk">${P.map((p,i)=>part(p,i,P.length<2||i<2||i==4)).join('')}</div><div class="en-r"><button class="ka-btn">Order it</button><button class="ka-tool">See it in a sample</button></div>`);
 g.querySelectorAll('.en-b').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!='true'));
 const[a,b]=g.querySelectorAll('.en-r button');a.onclick=()=>{tab='order';kind();E.goTop()};b.onclick=()=>E.go('samples','k:'+k)};
const piece=r=>({t:R[r].n,c:R[r].c,h:R[r].j});
const order=g=>{const P=K[k].P;let miss=0;const Q=P.length<2?[['Put the 4 pieces in order',P[0].b.map(piece)]]:[['First, the big parts',P.map(p=>({t:p.n,h:'is '+(p.s=='start'?'how u start':p.s=='finish'?'how u finish':p.s)}))],['Inside the intro',P[0].b.map(piece)],['Inside a body paragraph',P[1].b.map(piece)],['Inside the ending',P[4].b.map(piece)]];let n=0;
 const go=()=>E.order(g,{h:(Q.length>1?`<small class="en-n">${n+1} of ${Q.length}</small> `:'')+Q[n][0],L:Q[n][1],fin:m=>{miss+=m;n++;if(n<Q.length)return go();mark(k,'order');tab='order';E.fine(g,{h:'U know the order',p:miss?miss+(miss==1?' miss':' misses'):'no misses',B:[['Fill it in',()=>{tab='fill';kind();E.goTop()}],['Do it again',()=>{kind()}]]})}});go()};
const fill=g=>{const P=K[k].P,L=[];const add=(p,w)=>p.b.forEach((r,i)=>L.push({r,w,i,b:p.b}));if(P.length<2)add(P[0],'');else{add(P[0],'Intro');add(P[1],'Body paragraph');add(P[4],'Ending')}
 /* two pieces next to each other can be mixed up by a loose answer, so a name that belongs to its neighbour never counts */
 E.type(g,{h:'Which piece is this?',L:L.map(x=>({q:`It ${/^(book|main|why|link|both|same)$/.test(x.r)?'':'is '}${R[x.r].j}`,a:[R[x.r].n,...R[x.r].a],show:R[x.r].n,y:`Yes, <b>${R[x.r].n}</b>`})),
  lead:n=>{const x=L[n];return `<div class="en-row">${x.w?`<small>${x.w}</small>`:''}${x.b.map((r,i)=>`<i class="${i<x.i?'c-'+R[r].c:i==x.i?'nx':''}">${i<x.i?R[r].n:i==x.i?'?':''}</i>`).join('')}</div>`},
  fin:m=>{mark(k,'fill');E.fine(g,{h:'Filled in from memory',p:m?`${L.length-m} of ${L.length} first try`:`all ${L.length} first try`,B:[['Use it in the builder',()=>E.go('build','k:'+k)],['See it in a sample',()=>E.go('samples','k:'+k)],['Do it again',()=>kind()]]})}})};
window.fwShape={open(e,o){el=e;E.back=()=>{if(k){list();return true}return false};if(o.arg&&K[o.arg]){k=o.arg;tab='see';kind()}else list()},close(){el=null;k=''}}
})();
