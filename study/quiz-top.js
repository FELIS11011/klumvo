/* phones only: the row of paws slides by itself so the one u are on is in the middle */
(()=>{if(!matchMedia('(max-width:700px)').matches)return;const app=document.getElementById('app');
let was=null;const go=()=>{const r=app.querySelector('.mt .paws,.play .paws'),c=r&&r.querySelector('.cur');if(!c||c===was)return;was=c;const a=r.getBoundingClientRect(),b=c.getBoundingClientRect();r.scrollLeft+=b.left+b.width/2-a.left-a.width/2};
let t=0;new MutationObserver(()=>{cancelAnimationFrame(t);t=requestAnimationFrame(go)}).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});go()})();
/* phones only: "find each part" pictures. the number boxes are about 40 x 10, so a tap close to one counts for the nearest */
(()=>{if(!matchMedia('(max-width:700px)').matches)return;
document.addEventListener('click',e=>{if(!e.isTrusted||e.target.closest('[data-lst],button,a,input'))return;const B=[...document.querySelectorAll('.ls-f [data-lst]')].filter(b=>!b.disabled);if(!B.length)return;const v=e.target.closest('.ls-f');if(!v||!v.contains(B[0]))return;
 let best=null,m=22;for(const b of B){const r=b.getBoundingClientRect(),x=Math.max(r.left-e.clientX,0,e.clientX-r.right),y=Math.max(r.top-e.clientY,0,e.clientY-r.bottom),d=Math.hypot(x,y);if(d<m){m=d;best=b}}if(best)best.click()})})();
