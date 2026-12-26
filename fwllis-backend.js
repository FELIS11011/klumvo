/* fwllis backend: login, saving, reports, uploads, passes. Load supabase.js first, then this, in <head>, before the page's own scripts.
   What people may see is decided by the database, not here. Nothing in this file is secret. */
(function(){
'use strict';
var VERSION='2026-12-26g';                 /* date of the privacy + rules pages. set by the package script from AV in index.html */
var ASK_FROM='2026-12-26g';                /* people who agreed to this version or a later one are NOT asked again.
   raise it ONLY when what we collect or do with it really changes. a wording fix changes VERSION, never this */
function agreed(v){return !!v&&v>=ASK_FROM}
var URL_='https://xcdwbsxovjyoooqqemmy.supabase.co', KEY='sb_publishable_yPaNIcGe-pakXOuGumL2QQ__lQi2bB5';

/* uploads open through a private link that works for a few minutes */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="/_blob/"]');if(!a)return;e.preventDefault();window.fw.openUpload(decodeURIComponent(a.getAttribute('href').slice(7)))},true);

/* the hub sits in a frame: use the outer page's login instead of starting a second one */
try{if(parent!==window&&parent.fw&&parent.claude){window.fw=parent.fw;window.claude=parent.claude;return}}catch(_){}
if(!window.supabase){console.error('fwllis: supabase.js is missing');return}

/* ---- two people on one computer: each account keeps its own copy of the work saved on this device ---- */
var LAB='fwllisLab:',WHO='fw-last-user';
function keysOf(p){var k=[];for(var i=0;i<localStorage.length;i++){var n=localStorage.key(i);if(n.indexOf(p)===0)k.push(n)}return k}
function move(from,to){keysOf(from).forEach(function(k){var v=localStorage.getItem(k);localStorage.removeItem(k);try{localStorage.setItem(to+k.slice(from.length),v)}catch(e){localStorage.setItem(k,v);throw e}})}
function deviceFor(uid){try{var last=localStorage.getItem(WHO);if(last===uid)return;if(last)move(LAB,'fwu:'+last+':');move('fwu:'+uid+':',LAB);localStorage.setItem(WHO,uid)}catch(e){console.warn('fwllis: device copy not switched')}}
try{var tk=JSON.parse(localStorage.getItem('sb-xcdwbsxovjyoooqqemmy-auth-token')||'null');if(tk&&tk.user&&tk.user.id)deviceFor(tk.user.id)}catch(_){}

/* ---- what went wrong with a login, in words people understand ---- */
function words(e){
  var c=String((e&&(e.code||e.error_code))||''),m=String((e&&e.message)||e||'');
  if(c==='user_banned'||/banned/i.test(m))return 'This account is closed. Email us if you think that is a mistake.';
  if(c==='invalid_credentials')return 'Wrong email or password. Used Google before? Use Google.';
  if(c==='user_already_exists'||c==='email_exists')return 'That email already has an account. Log in, or use Google.';
  if(c==='weak_password')return 'Use 8 or more characters, with letters and numbers.';
  if(c==='signup_disabled'||c==='email_provider_disabled')return "Email accounts aren't open right now. Use Google instead.";
  if(c==='otp_expired'||/expired|invalid or has/i.test(m))return 'That link is too old or was already used. Get a new one.';
  if(/code verifier|flow_state|bad_code_verifier/i.test(c+' '+m))return 'Open the link in the same browser you asked for it in, or get a new one.';
  if(c==='email_address_not_authorized')return "Email links aren't working right now. Use Google instead.";
  if(c==='over_email_send_rate_limit'||c==='over_request_rate_limit'||(e&&e.status===429))return 'Too many tries. Wait a few minutes, or use Google.';
  if(c==='validation_failed'||c==='email_address_invalid'||/invalid.*email|validate email/i.test(m))return 'Check the email address.';
  if(c==='access_denied'||/access_denied|denied/i.test(m))return 'Login was cancelled. Try again.';
  if(/fetch|network|load failed/i.test(m))return "Can't reach the login. Check your wifi.";
  return "Login didn't work. Try again.";
}
/* the login sends errors back in the address bar: read them before supabase.js cleans up */
var loginError='',link=null;
(function(){var q=new URLSearchParams(location.search),h=new URLSearchParams(/(^|&)(error|error_code)=/.test(location.hash.slice(1))?location.hash.slice(1):'');
  var c=h.get('error_code')||h.get('error')||q.get('error_code')||(q.get('error_description')&&q.get('error'));
  if(c){loginError=words({code:c,message:h.get('error_description')||q.get('error_description')||''});clean()}
  if(q.get('token_hash')){link={token_hash:q.get('token_hash'),type:'email'};clean()}})();
function clean(){var u=new URL(location.href);['error','error_code','error_description','sb','token_hash','type'].forEach(function(k){u.searchParams.delete(k)});if(/(^#|&)(error|error_code)=/.test(u.hash))u.hash='';history.replaceState(history.state,'',u.pathname+u.search+u.hash)}

var hadCode=/[?&]code=/.test(location.search);
var sb=window.supabase.createClient(URL_,KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
function bad(r){if(r.error)throw r.error;return r.data}
function fail(code,e){var x=new Error(code);x.code=code;x.cause=e;return x}

/* ---- who is here ---- */
var me=null,subs=[];
function tell(){subs.slice().forEach(function(f){try{f(me)}catch(e){console.error(e)}})}
/* the login kept on this device. it is only removed when the server says it is over, never because of bad wifi */
function kept(){try{var k=JSON.parse(localStorage.getItem('sb-xcdwbsxovjyoooqqemmy-auth-token')||'null');return k&&k.user&&k.refresh_token?k.user:null}catch(_){return null}}
function offlineMe(id){return{id:id,offline:true,owner:false,passes:[],asked:[],status:'ok',agreed_version:VERSION}}
async function loadMe(){
  var s=(await sb.auth.getSession()).data.session,k;
  if(!s){k=kept();if(k)deviceFor(k.id);me=k?offlineMe(k.id):null;return me}
  deviceFor(s.user.id);
  var r=await sb.rpc('my_account'),no=function(){return r.status===401||r.status===403||(!r.error&&!r.data)};
  if(no()){ /* an old pass or a wrong clock: get a new pass once before believing it */
    var f=await sb.auth.refreshSession();
    if(!f.error)r=await sb.rpc('my_account');
    else{k=kept();me=k?offlineMe(k.id):null;return me}
    if(no()&&r.status!==401){await sb.auth.signOut({scope:'local'});me=null;return me} /* the account was deleted */
  }
  if(r.error||!r.data){me=offlineMe(s.user.id);return me}
  me=r.data;
  var a=null;try{a=JSON.parse(localStorage.getItem('fw-agree')||'null');localStorage.removeItem('fw-agree')}catch(_){}
  if(a&&a.version===VERSION&&Date.now()-a.at<36e5&&!agreed(me.agreed_version))try{await agree(a)}catch(e){console.warn('fwllis: agreement not saved, will ask again')}
  return me;
}
async function agree(o){
  var row={agreed_version:VERSION};if(o&&typeof o.improve==='boolean')row.improve_ok=o.improve;
  var d=bad(await sb.from('profiles').update(row).eq('id',me.id).select('agreed_version,agreed_at,improve_ok').single());
  Object.assign(me,d);return me;
}
/* ---- Google's own button: Google talks to this site directly, so its screen names this site and not the database ---- */
var GID='316005661592-5djb3enge75kha7n8tcgulgg1f5qq4k7.apps.googleusercontent.com',gsi=null,gNow=null;   /* public, not a secret */
function loadGoogle(){return gsi=gsi||new Promise(function(ok,no){
  var s=document.createElement('script'),t=setTimeout(function(){no(new Error('slow'))},8000);
  s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=function(){clearTimeout(t);window.google&&google.accounts?ok(google.accounts.id):no(new Error('blocked'))};
  s.onerror=function(){clearTimeout(t);no(new Error('blocked'))};document.head.appendChild(s)}).catch(function(e){gsi=null;throw e})}
async function sha(t){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t))),function(b){return('0'+b.toString(16)).slice(-2)}).join('')}
/* logged in without leaving the page: load it again so everything starts as this person */
function comeIn(){if(/^#(login|signup)?$/.test(location.hash))history.replaceState(history.state,'',location.pathname+location.search);location.reload()}
async function googleButton(el,o){
  o=o||{};
  try{
    var g=await loadGoogle(),nonce=Array.from(crypto.getRandomValues(new Uint8Array(16)),function(b){return('0'+b.toString(16)).slice(-2)}).join('');
    gNow={el:el,o:o};
    g.initialize({client_id:GID,nonce:await sha(nonce),ux_mode:'popup',auto_select:false,callback:async function(a){
      var now=gNow,r=await sb.auth.signInWithIdToken({provider:'google',token:a.credential,nonce:nonce}).catch(function(e){return{error:e}});
      if(!r.error)return comeIn();
      if(now.o.onError)now.o.onError(words(r.error));
      googleButton(now.el,now.o)}});                        /* a try uses up the one-time number, so make a new button */
    el.textContent='';
    g.renderButton(el,{type:'standard',theme:'outline',size:'large',shape:'pill',logo_alignment:'center',text:o.text||'continue_with',width:Math.max(200,Math.min(400,Math.round(o.width||el.clientWidth||300))),
      click_listener:function(){keepAgree(o.agree?{agree:o.agree()}:null)}});
    return true;
  }catch(e){console.warn('fwllis: Google button not loaded, use fw.login()');return false}
}
/* ---- email + password. the password goes straight to the login server and is never kept here ---- */
function mailOf(m){return String(m||'').trim().toLowerCase()}
function out(r,next){return r.error?{error:words(r.error),next:''}:{error:'',next:next||''}}
function okMail(m){return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(mailOf(m))}
var MAILS=['gmail.com','hotmail.com','hotmail.ca','outlook.com','live.com','live.ca','yahoo.com','yahoo.ca','icloud.com','me.com','msn.com','rogers.com','bell.net','sympatico.ca','proton.me','mail.com','ymail.com','email.com','gmx.com','aol.com'];
/* how many slips apart two words are. two swapped letters count as one */
function slips(a,b){var d=[],i,j;for(i=0;i<=a.length;i++){d[i]=[i];for(j=1;j<=b.length;j++)d[i][j]=i?Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1),i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]?d[i-2][j-2]+1:99):j}return d[a.length][b.length]}
function mailTip(m){m=mailOf(m);var at=m.lastIndexOf('@');if(at<1)return'';var who=m.slice(0,at),d=m.slice(at+1).replace(/,/g,'.').replace(/\.+$/,'');
  if(MAILS.indexOf(d)>=0)return d===m.slice(at+1)?'':who+'@'+d;
  var best='',n=3;MAILS.forEach(function(x){var k=slips(d,x);if(k<n&&k<=(x.length>8?2:1)){n=k;best=x}});return best?who+'@'+best:''}
var started=(async function(){
  try{
    if(link){var r=await sb.auth.verifyOtp(link);if(r.error)loginError=words(r.error)}
    else{var i=await sb.auth.initialize();if(i&&i.error&&!loginError)loginError=words(i.error)}
    await loadMe();
    if(hadCode&&!me&&!loginError)loginError="Login didn't finish. Try again.";
  }catch(e){if(!loginError)loginError=words(e)}
  return me;
})();
/* slow wifi: someone who is logged in on this device gets in after 5 seconds, the account follows when it answers */
var ready=!kept()||hadCode||link?started:Promise.race([started,new Promise(function(ok){setTimeout(function(){if(!me){var k=kept();if(k){me=offlineMe(k.id);loginError='';started.then(function(){loginError='';tell()})}}ok(me)},5000)})]);
function wake(){if(me&&me.offline)loadMe().then(function(){if(!me||!me.offline)tell()}).catch(function(){})}
addEventListener('online',wake);document.addEventListener('visibilitychange',function(){if(!document.hidden)wake()});
sb.auth.onAuthStateChange(function(ev,s){
  if(ev==='TOKEN_REFRESHED')setTimeout(wake,0);
  /* logged out or switched account in another tab */
  if(ev==='SIGNED_OUT'&&me){me=null;setTimeout(tell,0)}
  else if(ev==='SIGNED_IN'&&s&&me&&s.user.id!==me.id)setTimeout(function(){location.reload()},0);
});
function back(){try{sessionStorage.setItem('fw-hash',/^#(login|signup)?$/.test(location.hash)?'':location.hash)}catch(_){}return location.origin+location.pathname}
if(hadCode)try{var hs=sessionStorage.getItem('fw-hash');sessionStorage.removeItem('fw-hash');if(hs)history.replaceState(history.state,'',location.pathname+location.search+hs)}catch(_){}
function keepAgree(o){try{if(o&&o.agree)localStorage.setItem('fw-agree',JSON.stringify({version:VERSION,improve:!!o.agree.improve,at:Date.now()}));else localStorage.removeItem('fw-agree')}catch(_){}}
async function need(){await ready;if(!me)throw fail('not_logged_in');return me}

var fw=window.fw={
  version:VERSION,
  ready:ready,                                             /* resolves to me() or null */
  me:function(){return me},                                /* {id,name,owner,proven,passes,asked,agreed_version,agreed_at,improve_ok,status,reason,offline} */
  refresh:async function(){await loadMe();tell();return me},
  onChange:function(f){subs.push(f)},
  loginError:function(){return loginError},                /* '' or one sentence to show on the login page */
  needsAgree:function(){return !!me&&!me.offline&&!agreed(me.agreed_version)},
  /* agree: {improve:true/false} when the first box was ticked on the sign-up page. leave out on the login page */
  login:async function(o){keepAgree(o);var r=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:back()}});return r.error?words(r.error):''},
  emailLink:async function(mail,o){keepAgree(o);var r=await sb.auth.signInWithOtp({email:String(mail).trim(),options:{emailRedirectTo:back()}});return r.error?words(r.error):''},
  /* puts Google's button in el. gives false when it can't load (ad blocker, school filter): show your own button with fw.login() then.
     o: {width, text:'continue_with'|'signup_with'|'signin_with', agree:function(){return {improve:true/false}} on the sign-up page only, onError:function(sentence){}} */
  googleButton:googleButton,
  /* a likely typo in the address: gives the fixed address to offer ("did you mean ...?"), or '' */
  mailTip:mailTip,
  /* all of these give {error:'' or one sentence, next:'' or 'code'}. 'code' = ask for the 8 numbers from the email */
  signUp:async function(mail,pass,o){if(!okMail(mail))return{error:'Check the email address.',next:''};keepAgree(o);
    var r=await sb.auth.signUp({email:mailOf(mail),password:pass});
    if(!r.error&&!r.data.session)return{error:"Email accounts aren't open right now. Use Google instead.",next:''};
    if(!r.error)comeIn();return out(r)},
  logIn:async function(mail,pass){keepAgree();var r=await sb.auth.signInWithPassword({email:mailOf(mail),password:pass});if(!r.error)comeIn();return out(r)},
  /* forgot password: forgot(mail), then resetCode(mail,numbers), then newPassword(pass).
     the same first two steps prove an address for someone who asks for a pass (ask() gives the error code 'prove_email'), then call refresh() */
  forgot:async function(mail){return out(await sb.auth.resetPasswordForEmail(mailOf(mail)),'code')},
  resetCode:async function(mail,c){var r=await sb.auth.verifyOtp({email:mailOf(mail),token:String(c||'').replace(/\D/g,''),type:'recovery'});
    if(r.error)return{error:r.error.code==='otp_expired'||r.error.status===403?'That code is wrong or too old. Check it, or get a new one.':words(r.error),next:''};
    await sb.rpc('prove_email');return{error:'',next:''}},
  newPassword:async function(pass){var r=await sb.auth.updateUser({password:pass});if(r.error&&r.error.code!=='same_password')return out(r);
    await sb.auth.signOut({scope:'others'});comeIn();return{error:'',next:''}},
  logout:async function(){await sb.auth.signOut({scope:'local'});me=null;location.reload()},
  agree:async function(o){await need();return agree(o)},
  setImprove:async function(on){await need();Object.assign(me,bad(await sb.from('profiles').update({improve_ok:!!on}).eq('id',me.id).select('improve_ok').single()));return me.improve_ok},
  shareAnswer:async function(row){if(!me||!me.improve_ok)return false;return !(await sb.from('shared_answers').insert({data:row})).error},
  /* a locked address, like link('github'). '' when this person may not have it */
  link:async function(name){await need();var d=bad(await sb.from('links').select('url').eq('name',String(name)).maybeSingle());return d?d.url:''},
  /* asking for a pass */
  ask:async function(pass){await need();var r=await sb.from('access_requests').insert({pass:pass});if(r.error&&r.error.code==='23502')throw fail('prove_email',r.error);if(r.error&&r.error.code!=='23505')throw r.error;if(me.asked.indexOf(pass)<0)me.asked.push(pass);return true},
  /* owner only from here. for everyone else the database answers with nothing or an error */
  requests:async function(){return bad(await sb.from('access_requests').select('id,name,email,pass,created_at').eq('status','waiting').order('created_at'))},
  answer:async function(id,yes){return bad(await sb.rpc('answer_request_all',{request_id:id,yes:!!yes}))},
  myUsers:async function(){return bad(await sb.rpc('my_users_3'))},      /* {today,people:[{email,joined,last,secs,status}],days,weeks,use}. the database refuses everyone but the owner */
  /* everything people sent: marks + feedback, uploads, answers shared for the marking, blocked codes. a code is random, it isn't a name */
  inbox:async function(){var r=await Promise.all([
      sb.from('reports').select('id,kind,code,data,improve_ok,created_at,done').order('created_at',{ascending:false}).limit(1000),
      sb.from('uploads').select('id,code,path,name,type,size,subject,created_at,done').order('created_at',{ascending:false}).limit(1000),
      sb.from('shared_answers').select('id,data,created_at').order('created_at',{ascending:false}).limit(100),
      sb.from('blocked_codes').select('code,added_at').order('added_at',{ascending:false})]).then(function(L){return L.map(bad)});
    return{reports:r[0],uploads:r[1],shared:r[2],blocked:r[3]}},
  setDone:async function(what,id,yes){bad(await sb.rpc('set_done',{what:what,row_id:String(id),yes:!!yes}));return true},
  removeSent:async function(what,id){bad(await sb.from(what==='upload'?'uploads':'reports').delete().eq('id',id));return true},
  setBlocked:async function(code,on){bad(on?await sb.from('blocked_codes').upsert({code:code},{ignoreDuplicates:true}):await sb.from('blocked_codes').delete().eq('code',code));return true},
  setPaused:async function(mail,on){return bad(await sb.rpc('set_paused',{mail:mail,yes:!!on}))},   /* paused = can log in, nothing opens */
  people:async function(){return bad(await sb.from('access').select('email,name,passes').order('created_at'))},
  setPasses:async function(mail,name,passes){var row={email:String(mail).trim().toLowerCase(),passes:passes};if(name)row.name=name;bad(await sb.from('access').upsert(row));return true},
  removePerson:async function(mail){bad(await sb.from('access').delete().eq('email',String(mail).trim().toLowerCase()));return true},
  openUpload:async function(path){var w=window.open('','_blank');if(w)w.opener=null;var r=await sb.storage.from('uploads').createSignedUrl(path,300);if(r.error){if(w)w.close();throw r.error}if(w)w.location.replace(r.data.signedUrl);else location.href=r.data.signedUrl},
  ownerFile:async function(name){return bad(await sb.storage.from('private').download(name))},   /* a Blob */
  ownerUrl:async function(name,secs){return bad(await sb.storage.from('private').createSignedUrl(name,secs||3600)).signedUrl}
};

/* ---- time on the site. only for people who are logged in and agreed to this version, only while the page is on screen and used in the last 3 minutes.
   the server decides who it is and how much really counts. lessons are added up for everyone together, never saved per person.
   English and Religion send only the course, because a title there can be someone's own words ---- */
var clock={seen:0,tick:Date.now(),at:null,secs:0,all:0,opened:false,stay:0},tok='',courses=null,hooked=null;
sb.auth.onAuthStateChange(function(ev,s){tok=s&&s.access_token||''});
function used(){clock.seen=Date.now()}
function listen(w){['pointerdown','pointermove','keydown','wheel','touchstart','scroll'].forEach(function(n){w.addEventListener(n,used,{passive:true,capture:true})})}
function place(){
  var no={c:'',i:'',l:''};
  try{
    var f=document.querySelector('.studyf'),w=f&&f.contentWindow;if(!w)return no;
    if(hooked!==w.document){hooked=w.document;listen(w)}
    var h=w.fwHub;if(!h||!h.sub||!h.where)return no;
    var c=h.sub();if(!courses&&h.subs)courses=h.subs().map(function(x){return x[0]});
    if(!c||!courses||courses.indexOf(c)<0)return no;
    var p=h.where().split(', '),s=p[0],id=p[1]||'';if(/^(eng|rel)/.test(c))return{c:c,i:'',l:''};
    if(/^(les|learn|play)$/.test(s)&&/^[\w-]+\|[\w-]+$/.test(id))return{c:c,i:id,l:s==='play'?'':p.slice(2).join(', ').replace(/, (question|card) \d+$/,'')};
    if(s==='mat'&&/^[a-z0-9-]+-u\d+[a-z]?(#\d)?$/.test(id)&&/^\w+$/.test(p[2]||''))return{c:c,i:id+'/'+p[2],l:p.slice(3).join(', ').replace(/, (question|card) \d+$/,'')};
    return{c:c,i:'',l:''};
  }catch(_){return no}
}
/* also added up for everyone together: phone or computer, the language, which page */
function device(){return !matchMedia('(pointer:coarse)').matches?'computer':Math.min(screen.width,screen.height)<600?'phone':'tablet'}
function lang(){try{return localStorage.getItem('klumvo-lang')==='zh'?'zh':'en'}catch(_){return 'en'}}
function counts(){return !!me&&!me.offline&&!me.owner&&me.status==='ok'&&agreed(me.agreed_version)}
function send(last){
  var a=clock.at,n=Math.floor(clock.secs),stay=clock.stay===1;
  if(!a||!tok||!counts()||(n<1&&!clock.opened&&!stay))return;
  var open=clock.opened;clock.secs-=n;clock.opened=false;if(stay)clock.stay=2;
  try{fetch(URL_+'/rest/v1/rpc/count_use',{method:'POST',keepalive:!!last,headers:{apikey:KEY,authorization:'Bearer '+tok,'content-type':'application/json'},
    body:JSON.stringify({p:{secs:n,course:a.c,item:a.i,label:/[\u3400-\u9fff]/.test(a.l)?'':a.l,opened:open,stayed:stay,device:device(),lang:lang(),page:document.documentElement.dataset.page||''}})}).catch(function(){})}catch(_){}
}
function tick(){
  var now=Date.now(),gone=Math.min(10,(now-clock.tick)/1000);clock.tick=now;
  if(!counts()){clock.secs=0;return}
  var p=place(),a=clock.at;
  if(!a||a.c!==p.c||a.i!==p.i){                              /* moved to another lesson. under 3 seconds = only passing through */
    if(a&&clock.all>=3)send();
    clock.at=p;clock.all=0;clock.opened=!!p.i;clock.stay=0}
  else if(p.l)a.l=p.l;
  if(document.visibilityState!=='visible'||now-clock.seen>18e4)return;
  clock.secs+=gone;clock.all+=gone;
  if(clock.at.i&&clock.all>=60&&!clock.stay){clock.stay=1;send()}
  else if(clock.secs>=60)send();
}
listen(window);used();setInterval(tick,5000);
document.addEventListener('visibilitychange',function(){tick();if(document.visibilityState==='hidden'&&clock.all>=3)send(true)});
window.addEventListener('pagehide',function(){if(clock.all>=3)send(true)});

/* ---- the same door the draft uses: claude.use('db' | 'user' | 'assets' | 'downloads') ---- */
function snap(d){return{exists:d!=null,data:function(){return d==null?undefined:d},metadata:{}}}
function J(o){return{j:JSON.stringify(o)}}
function day(t){return String(t).slice(0,10)}
async function saveRow(table,row){var r=await sb.from(table).insert(row);if(r.error&&r.error.code!=='23505')throw fail(r.status===429?'rate_limited':'unavailable',r.error)}
function doc(path){
  var p=path.split('/'),kind=p[0],id=p[p.length-1];
  if(kind==='data'){var app='hub:'+id;return{
    get:async function(){var d=bad(await sb.from('progress').select('data').eq('user_id',me.id).eq('app',app).maybeSingle());return snap(d&&d.data)},
    set:async function(o){bad(await sb.from('progress').upsert({user_id:me.id,app:app,data:o}))},
    delete:async function(){bad(await sb.from('progress').delete().eq('user_id',me.id).eq('app',app))}}}
  if(kind==='flags'&&id==='_blocked')return{
    get:async function(){var L=bad(await sb.from('blocked_codes').select('code'));return snap(L.length?J(L.map(function(x){return x.code})):null)},
    set:async function(o){var want=JSON.parse(o.j).filter(Boolean),have=bad(await sb.from('blocked_codes').select('code')).map(function(x){return x.code});
      var add=want.filter(function(c){return have.indexOf(c)<0}),del=have.filter(function(c){return want.indexOf(c)<0});
      if(add.length)bad(await sb.from('blocked_codes').insert(add.map(function(c){return{code:c}})));if(del.length)bad(await sb.from('blocked_codes').delete().in('code',del))}};
  if(kind==='flags')return{
    set:async function(o){await saveRow('reports',{id:id,data:JSON.parse(o.j)})},
    delete:async function(){bad(await sb.from('reports').delete().eq('id',id))}};
  if(kind==='uploads')return{
    set:async function(o){var u=JSON.parse(o.j);await saveRow('uploads',{id:id,path:u.file,name:u.name,subject:u.subject})},
    delete:async function(){bad(await sb.from('uploads').delete().eq('id',id))}};
  throw fail('unknown_path');
}
function collection(kind){return{get:async function(){
  if(!me||!me.owner)throw fail('not_allowed');
  var docs=[];
  if(kind==='flags'){
    bad(await sb.from('reports').select('id,kind,code,data,improve_ok,created_at').order('created_at',{ascending:false}).limit(1000)).forEach(function(r){docs.push({id:r.id,data:function(){return J(Object.assign({},r.data,{kind:r.kind==='feedback'?'feedback':(r.data.kind||'flag'),from:r.code||'',improve_ok:r.improve_ok,date:day(r.created_at)}))}})});
    var b=await doc('flags/_blocked').get();if(b.exists)docs.push({id:'_blocked',data:b.data});
  }else if(kind==='uploads')bad(await sb.from('uploads').select('*').order('created_at',{ascending:false}).limit(1000)).forEach(function(u){docs.push({id:u.id,data:function(){return J({v:1,kind:'upload',file:u.path,name:u.name,type:u.type,size:u.size,subject:u.subject,date:day(u.created_at),from:u.code||''})}})});
  else throw fail('unknown_path');
  return{docs:docs}}}}
var EXT={'application/pdf':'pdf','image/png':'png','image/jpeg':'jpg','image/webp':'webp','image/gif':'gif','text/plain':'txt'};
var doors={
  db:{doc:doc,collection:collection},
  user:{id:async function(){return me&&me.id}},
  assets:{
    upload:async function(blob,o){
      var type=(o&&o.type)||blob.type;if(!EXT[type])throw fail('bad_type');
      var path=me.code+'/'+Array.from(crypto.getRandomValues(new Uint8Array(12)),function(b){return('0'+b.toString(16)).slice(-2)}).join('')+'.'+EXT[type];
      var r=await sb.storage.from('uploads').upload(path,blob,{contentType:type});
      if(r.error){var s=String(r.error.statusCode||r.error.status||''),m=r.error.message||'';
        throw fail(s==='413'||/exceeded the maximum/i.test(m)?'too_large':s==='429'?'rate_limited':s==='403'||/row-level/i.test(m)?'quota_or_state':'unavailable',r.error)}
      return{id:path,sizeBytes:blob.size}},
    /* removing the row makes the server remove the file. files that never got a row are cleared after a day */
    delete:async function(path){if(me&&me.owner)bad(await sb.from('uploads').delete().eq('path',path))}},
  downloads:{save:async function(o){var l=document.createElement('a');l.href=URL.createObjectURL(o.data instanceof Blob?o.data:new Blob([o.data]));l.download=o.filename;l.click();setTimeout(function(){URL.revokeObjectURL(l.href)},6e4)}}
};
window.claude=window.claude||{};
window.claude.use=async function(name){
  if(name==='downloads')return doors.downloads;
  await ready;if(!me||me.offline&&name!=='user'||me.status!=='ok')return null;
  return doors[name]||null;
};
})();
