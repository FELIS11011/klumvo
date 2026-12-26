/* smallest text allowed anywhere: 18px on a computer, 16px on a phone (as seen on screen) */
(()=>{const SKIP='.fx,.dg,.dgi,svg,sub,sup,script,style,.dev,.tw-tip,mjx-container,.katex';
const FZ=()=>{try{return (window.frameElement&&window.frameElement.currentCSSZoom)||1}catch(e){return 1}};
const fix=root=>{const Z=FZ();const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const seen=new Set();let n;while(n=w.nextNode()){if(!n.data.trim())continue;const e=n.parentElement;if(e&&!seen.has(e)&&!e.closest(SKIP))seen.add(e)}
root.querySelectorAll&&root.querySelectorAll('input,textarea,button').forEach(e=>e.closest(SKIP)||seen.add(e));
const min=innerWidth*Z<560?16:18;const todo=[];
seen.forEach(e=>{const z=(e.currentCSSZoom||1)*Z,fs=parseFloat(getComputedStyle(e).fontSize);if(fs&&fs*z<min-.2)todo.push([e,(min/z).toFixed(1)+'px'])});
todo.forEach(([e,s])=>e.style.setProperty('font-size',s,'important'))};
let q=0;const go=()=>{q=0;document.body&&fix(document.body)};
const mo=new MutationObserver(()=>{if(!q){q=1;queueMicrotask(go)}});
const start=()=>{go();mo.observe(document.body,{childList:true,subtree:true})};
document.body?start():addEventListener('DOMContentLoaded',start);addEventListener('load',go)})();
