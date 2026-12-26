/* zoom on every picture: − and + sit together at the top right of the frame and never move. pinch works too */
(()=>{const mem={};
const frame=(box,inner,key)=>{box.classList.add('zf');const bar=document.createElement('div');bar.className='zb';bar.innerHTML='<button type="button" class="zbt" data-zd="-1" aria-label="zoom out">\u2212</button><button type="button" class="zbt" data-zd="1" aria-label="zoom in">+</button>';
 const v=document.createElement('div');v.className='zv';inner.before(bar,v);v.append(inner);inner.classList.add('zi');
 /* z 1 = the whole picture fits on the screen. − goes down to a quarter of that, + goes up to 4 times the full width */
 const S=mem[key]||(mem[key]={z:1});let W=0,H=0,max=4;const LO=.25;
 const r0=inner.getBoundingClientRect(),vb=inner.viewBox&&inner.viewBox.baseVal,asp=vb&&vb.width?vb.height/vb.width:(r0.height/r0.width||.7);
 const sc=()=>{const r=v.getBoundingClientRect().width;return v.offsetWidth?r/v.offsetWidth:1};
 const fk=()=>{try{return parent!==window&&frameElement.getBoundingClientRect().width/innerWidth||1}catch(e){return 1}};
 const tall=()=>{let h=innerHeight,k=1;try{if(parent!==window){h=parent.innerHeight;k=frameElement.getBoundingClientRect().width/innerWidth||1}}catch(e){h=Math.min(h,screen.availHeight*.8)}return Math.max(260,h/k/sc()*.7)};
 const fit=()=>{const full=Math.min(v.clientWidth||r0.width,box.classList.contains('zfig')?1e4:box.classList.contains('dgty')?1250:900),fs=+inner.dataset.fs;/* labels must be readable, so the picture may be taller than the screen */W=Math.min(full,Math.max(tall()/asp,fs?16/fs/sc()/fk():0));H=W*asp;max=4*full/W;v.style.height=Math.ceil(H)+'px'};
 const put=(z,cx,cy)=>{if(cx==null){cx=v.clientWidth/2;cy=v.clientHeight/2}z=Math.min(max,Math.max(LO,z));if(Math.abs(z-1)<.04)z=1;
  const ow=inner.offsetWidth||W,fx=(v.scrollLeft+cx-inner.offsetLeft)/ow,fy=(v.scrollTop+cy-inner.offsetTop)/ow,w=W*z;
  inner.style.width=w+'px';S.z=z;box.classList.toggle('zoomd',z>1);box.style.setProperty('--dz',Math.min(1,w/620).toFixed(3));
  v.scrollLeft=fx*w+inner.offsetLeft-cx;v.scrollTop=fy*w+inner.offsetTop-cy;S.x=v.scrollLeft;S.y=v.scrollTop;
  bar.children[0].disabled=z<=LO+.001;bar.children[1].disabled=z>=max-.001};
 const x0=S.x,y0=S.y,z0=S.z;fit();put(z0);
 /* zoom so the picture is at least w wide (never smaller than now) and bring the point x,y (in % of the picture) to the middle */
 box.zTo=(x,y,w)=>{put(Math.max(S.z,w/W));v.scrollLeft=inner.offsetLeft+inner.offsetWidth*x/100-v.clientWidth/2;v.scrollTop=inner.offsetTop+inner.offsetHeight*y/100-v.clientHeight/2;S.x=v.scrollLeft;S.y=v.scrollTop};box.zFit=()=>put(1);
 if(z0>1){v.scrollLeft=x0;v.scrollTop=y0;S.x=x0;S.y=y0;const b=v.querySelector('.dgb.on');if(b&&b.dataset.dgn!=null&&S.n!==b.dataset.dgn)v.scrollTo({left:inner.offsetLeft+b.offsetLeft+b.offsetWidth/2-v.clientWidth/2,top:inner.offsetTop+b.offsetTop+b.offsetHeight/2-v.clientHeight/2,behavior:'smooth'})}
 const b=v.querySelector('.dgb.on');S.n=b&&b.dataset.dgn;
 v.addEventListener('scroll',()=>{S.x=v.scrollLeft;S.y=v.scrollTop},{passive:true});
 let lw=v.clientWidth;if(window.ResizeObserver)new ResizeObserver(()=>{if(v.clientWidth&&Math.abs(v.clientWidth-lw)>2){lw=v.clientWidth;fit();put(S.z)}}).observe(v);
 bar.addEventListener('click',e=>{const t=e.target.closest('.zbt');if(!t)return;e.preventDefault();e.stopPropagation();put(+t.dataset.zd>0?S.z*1.4:S.z/1.4)});
 let P=null;const D=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
 v.addEventListener('touchstart',e=>{if(e.touches.length==2){e.preventDefault();P={d:D(e.touches),z:S.z}}},{passive:false});
 v.addEventListener('touchmove',e=>{if(!P||e.touches.length!=2)return;e.preventDefault();const r=v.getBoundingClientRect(),k=sc(),t=e.touches;put(P.z*D(t)/P.d,((t[0].clientX+t[1].clientX)/2-r.left)/k,((t[0].clientY+t[1].clientY)/2-r.top)/k)},{passive:false});
 v.addEventListener('touchend',e=>{if(e.touches.length<2)P=null});v.addEventListener('gesturestart',e=>e.preventDefault());
 v.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();const r=v.getBoundingClientRect(),k=sc();put(S.z*Math.exp(-e.deltaY/200),(e.clientX-r.left)/k,(e.clientY-r.top)/k)},{passive:false});
 let G=null;v.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&S.z>1&&!e.target.closest('button,input,textarea'))G=[e.clientX,e.clientY,v.scrollLeft,v.scrollTop]});
 addEventListener('pointermove',e=>{if(G&&v.isConnected){v.scrollLeft=G[2]-(e.clientX-G[0]);v.scrollTop=G[3]-(e.clientY-G[1])}});addEventListener('pointerup',()=>G=null)};
const go=window.dgZoom=()=>{document.querySelectorAll('.dgw:not(.zf)').forEach(w=>{const i=w.querySelector('.dgi');if(i){const m=i.querySelector('img');frame(w,i,(w.className.includes('ls-p')?'l':'d')+(m?m.getAttribute('src'):''))}});
 document.querySelectorAll('#app figure svg,#app figure img:not(.fzi),main figure svg,main figure img:not(.fzi)').forEach(s=>{if(s.closest('.zf,.dgw,summary,button'))return;const r=s.getBoundingClientRect();if(r.width<170||r.height<36)return;const w=document.createElement('div');w.className='zfig';s.before(w);w.append(s);const n=s.getAttribute('src')||(s.outerHTML.length+s.outerHTML.slice(-160));frame(w,s,n)})};
let q=0;new MutationObserver(()=>{if(!q){q=1;queueMicrotask(()=>{q=0;go()})}}).observe(document.documentElement,{childList:true,subtree:true});
addEventListener('toggle',go,true);addEventListener('click',()=>setTimeout(go,40));addEventListener('load',go,true)})();
/* phones: a table that is only a few px too wide gets 16px text and tighter gaps, so no letters hide at the side. very wide ones still slide */
(()=>{if(!matchMedia('(max-width:700px)').matches)return;let q=0;
const over=t=>{const p=t.parentElement,r=p.getBoundingClientRect(),s=getComputedStyle(p);return Math.max(0,...[...t.rows].map(x=>x.lastElementChild?x.lastElementChild.getBoundingClientRect().right:0))-r.right+parseFloat(s.paddingRight)};
const fit=()=>{for(const t of document.querySelectorAll('table:not([data-fit])')){if(!t.offsetWidth||!t.rows.length||t.closest('.katex,math'))continue;t.dataset.fit='';if(over(t)<=1)continue;t.dataset.fit='16';if(over(t)>1)t.dataset.fit=''}};
new MutationObserver(()=>{if(!q){q=1;requestAnimationFrame(()=>{q=0;fit()})}}).observe(document.documentElement,{childList:true,subtree:true})})();
