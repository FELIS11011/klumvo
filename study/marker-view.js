/* fwllis marker, the results card. needs marker.js first.
   MARKER.view(res, {text, m, model, drawn, flag}) -> html string.   MARKER.css -> its styles (put in one <style>)
     flag: '' not flagged · 'sent' done · 'off' hide the button
   taps to listen for:  [data-lt=i] idea i was tapped   [data-mf="1"] marked wrong? (one tap sends it, nothing to type)
   MARKER.score(res, m) -> [got, out of]      MARKER.row(kind, q, answer, res, now, from) -> one line for the flag list. from = the random account code, never a name or email. it is only for blocking spam and is taken off before the line joins the data */
(M=>{
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const N=6;
M.score=(r,m)=>{m=m||r.need;return[Math.round(Math.min(r.need,r.hit.filter(Boolean).length)/r.need*m*2)/2,m]};
/* the answer with each earned part on its own little felt patch */
M.patches=(r,text)=>{const L=[];r.p.forEach((_,i)=>{if(r.hit[i]&&r.at)for(const[s,e]of r.at[i]||[])L.push([s,e,i])});L.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);let o='',k=0;for(const[s,e,i]of L){if(s<k)continue;o+=esc(text.slice(k,s))+`<mark class="mk-c${i%N}">${esc(text.slice(s,e))}</mark>`;k=e}return o+esc(text.slice(k))};
const WHY={swap:'swapped?',not:'u said not',mix:'mixed up?'};
M.view=(r,o={})=>{const[got,m]=M.score(r,o.m),ask=r.close.filter((c,i)=>c&&!r.hit[i]).length,any=r.hit.some(Boolean),f=o.flag||'';
 return `<div class="mk"><p class="mk-s"><b>${got}</b> out of ${m}</p>${!o.drawn&&any&&o.text?`<p class="mk-a">${M.patches(r,o.text)}</p>`:''}
 ${o.drawn?'<p class="mk-t">Tap what u got.</p>':ask?`<p class="mk-t">Not sure about ${ask>1?ask+'. Tap the ones':'one. Tap it if'} u said${ask>1?'':' it'}.</p>`:''}
 <ul>${r.p.map((p,i)=>{const s=r.hit[i]?'y mk-c'+i%N:r.close[i]?'u':'n';return `<li><button type="button" data-lt="${i}" class="${s}" aria-pressed="${!!r.hit[i]}"><i aria-hidden="true">${r.hit[i]?'✓':r.close[i]?'?':''}</i><span>${p.sc?`<small>${esc(p.sc)}</small> `:''}${esc(p.n)}</span>${!r.hit[i]&&r.why&&WHY[r.why[i]]?`<em>${WHY[r.why[i]]}</em>`:''}</button></li>`}).join('')}</ul>
 ${o.model?`<details${got<m||o.drawn?' open':''}><summary>Model answer</summary><div>${o.model}</div></details>`:''}
 ${f=='off'?'':f=='sent'?'<p class="mk-f" role="status">feedback sent, ty 🐾</p>':'<p class="mk-f"><button type="button" data-mf="1">Marked wrong?</button><small>one tap sends it, no name</small></p>'}</div>`};
/* one line of data. "given" is what the marker said, "fixed" is after the person's taps */
M.row=(kind,q,text,r,now,from)=>({v:1,kind,date:new Date().toISOString().slice(0,10),engine:M.version,subject:q.subject||'',question_id:q.id||'',question:String(q.q||'').replace(/<[^>]+>/g,''),ideas:r.p.map(p=>(p.sc?p.sc+': ':'')+p.n),answer:String(text).slice(0,2000),given:r.hit.map((h,i)=>h?1:r.close[i]?.5:0),fixed:now?now.map(Number):null,out_of:q.m||r.need,from:String(from||'').slice(0,40)});
M.css=`.mk{--tex:none;margin-top:14px;border-radius:22px;padding:18px;background:#fbf9f2;color:#22243A;font:600 18px/1.45 Nunito,sans-serif}
.mk p{margin:0 0 12px}.mk .mk-s{font-size:20px}.mk .mk-s b{font:600 38px/1 Fredoka,sans-serif;margin-right:2px}
.mk .mk-a{font-size:20px;line-height:1.75;white-space:pre-wrap;overflow-wrap:anywhere}
.mk mark{color:inherit;border-radius:9px;padding:3px 7px;margin:0 -1px;background-image:var(--tex);background-blend-mode:soft-light;box-shadow:inset 0 1px 1px rgba(255,255,255,.7),0 2px 3px -1px rgba(60,50,110,.28);-webkit-box-decoration-break:clone;box-decoration-break:clone}
.mk .mk-c0{background-color:#d8cff3}.mk .mk-c1{background-color:#fbe3a0}.mk .mk-c2{background-color:#cbe7d3}.mk .mk-c3{background-color:#f9d3bd}.mk .mk-c4{background-color:#c9dff6}.mk .mk-c5{background-color:#e6dcc3}
.mk .mk-t{color:#55597a}
.mk ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}.mk li{margin:0}
.mk li button{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;text-align:left;border:0;border-radius:16px;padding:10px 14px;color:inherit;font:700 18px/1.3 Nunito,sans-serif;cursor:pointer;background-image:var(--tex);background-blend-mode:soft-light}
.mk li .y{box-shadow:inset 0 1px 1px rgba(255,255,255,.7),0 3px 5px -2px rgba(60,50,110,.3)}
.mk li .n{background-color:#f6e1e5}.mk li .u{background-color:#efeef6}
.mk li span{flex:1}.mk li small{color:#55597a;font-size:15px;margin-right:4px}.mk li em{font:600 15px Nunito,sans-serif;color:#7a4452;white-space:nowrap}
.mk i{flex:none;width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:#fffefa;font:700 19px/1 Nunito,sans-serif;color:#4b4486;box-shadow:inset 0 2px 3px rgba(60,50,110,.28)}
.mk details{margin-top:14px}.mk summary{cursor:pointer;font:600 19px Fredoka,sans-serif;padding:6px 0}
.mk .mk-f{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin:14px 0 0;color:#55597a}
.mk .mk-f small{font-size:14px}.mk .mk-f button{min-height:44px;border:0;border-radius:14px;padding:8px 16px;font:600 17px Fredoka,sans-serif;color:#3d3a66;background:#e6e0f6 var(--tex);background-blend-mode:soft-light;box-shadow:inset 0 1px 1px rgba(255,255,255,.8),0 3px 5px -2px rgba(60,50,110,.35);cursor:pointer}
.mk button:focus-visible,.mk summary:focus-visible{outline:3px solid #7079b3;outline-offset:2px}`;
if(typeof module=='object'&&module.exports)module.exports=M;
})(typeof window=='object'&&window.MARKER?window.MARKER:require('./marker.js'));
