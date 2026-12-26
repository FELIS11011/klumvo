/* phones only: the back button steps aside while you scroll down */
(()=>{const m=matchMedia('(max-width:700px)'),r=document.documentElement;let y=scrollY,q=0;
const f=()=>{q=0;const n=Math.max(0,scrollY);if(!m.matches){r.classList.remove('fwdn');y=n;return}
 if(n<80||n+innerHeight>r.scrollHeight-40)r.classList.remove('fwdn');else if(Math.abs(n-y)>10)r.classList.toggle('fwdn',n>y);else return;y=n};
addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(f)},{passive:true});addEventListener('hashchange',()=>{r.classList.remove('fwdn');y=0});
const fig=document.getElementById('fwfp'),end=()=>{if(fig)fig.classList.toggle('out',m.matches&&scrollY+innerHeight>r.scrollHeight-24)};addEventListener('scroll',end,{passive:true});addEventListener('resize',end);setInterval(end,400);
/* the menu slides: keep the tab you are on in view */
const nav=document.getElementById('nav');let last=null;setInterval(()=>{if(!m.matches||!nav)return;const a=nav.querySelector('[aria-current=page]');if(a&&a!==last){last=a;const b=a.getBoundingClientRect(),c=nav.getBoundingClientRect();if(b.left<c.left+8||b.right>c.right-8)nav.scrollTo({left:nav.scrollLeft+b.left-c.left-40,behavior:'smooth'})}},500)})();
