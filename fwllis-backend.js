/* fwllis backend: login, saving, reports, uploads, passes. Load supabase.js first, then this, in <head>, before the page's own scripts.
   What people may see is decided by the database, not here. Nothing in this file is secret. */
(function(){
'use strict';
var VERSION='2026-12-26b';                 /* date of the privacy + rules pages. new date = everyone is asked again */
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
async function loadMe(){
  var s=(await sb.auth.getSession()).data.session;
  if(!s){me=null;return me}
  deviceFor(s.user.id);
  var r=await sb.rpc('my_account');
  if(r.error||!r.data){
    if(r.status===401||r.status===403||(!r.error&&!r.data)){await sb.auth.signOut({scope:'local'});me=null;return me} /* account was deleted or logged out elsewhere */
    me={id:s.user.id,offline:true,owner:false,passes:[],asked:[],status:'ok',agreed_version:VERSION};return me}
  me=r.data;
  var a=null;try{a=JSON.parse(localStorage.getItem('fw-agree')||'null');localStorage.removeItem('fw-agree')}catch(_){}
  if(a&&a.version===VERSION&&Date.now()-a.at<36e5&&me.agreed_version!==VERSION)try{await agree(a)}catch(e){console.warn('fwllis: agreement not saved, will ask again')}
  return me;
}
async function agree(o){
  var row={agreed_version:VERSION};if(o&&typeof o.improve==='boolean')row.improve_ok=o.improve;
  var d=bad(await sb.from('profiles').update(row).eq('id',me.id).select('agreed_version,agreed_at,improve_ok').single());
  Object.assign(me,d);return me;
}
var ready=(async function(){
  try{
    if(link){var r=await sb.auth.verifyOtp(link);if(r.error)loginError=words(r.error)}
    else{var i=await sb.auth.initialize();if(i&&i.error&&!loginError)loginError=words(i.error)}
    await loadMe();
    if(hadCode&&!me&&!loginError)loginError="Login didn't finish. Try again.";
  }catch(e){if(!loginError)loginError=words(e)}
  return me;
})();
sb.auth.onAuthStateChange(function(ev,s){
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
  me:function(){return me},                                /* {id,name,owner,passes,asked,agreed_version,agreed_at,improve_ok,status,reason,offline} */
  refresh:async function(){await loadMe();tell();return me},
  onChange:function(f){subs.push(f)},
  loginError:function(){return loginError},                /* '' or one sentence to show on the login page */
  needsAgree:function(){return !!me&&!me.offline&&me.agreed_version!==VERSION},
  /* agree: {improve:true/false} when the first box was ticked on the sign-up page. leave out on the login page */
  login:async function(o){keepAgree(o);var r=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:back()}});return r.error?words(r.error):''},
  emailLink:async function(mail,o){keepAgree(o);var r=await sb.auth.signInWithOtp({email:String(mail).trim(),options:{emailRedirectTo:back()}});return r.error?words(r.error):''},
  logout:async function(){await sb.auth.signOut({scope:'local'});me=null;location.reload()},
  agree:async function(o){await need();return agree(o)},
  setImprove:async function(on){await need();Object.assign(me,bad(await sb.from('profiles').update({improve_ok:!!on}).eq('id',me.id).select('improve_ok').single()));return me.improve_ok},
  shareAnswer:async function(row){if(!me||!me.improve_ok)return false;return !(await sb.from('shared_answers').insert({data:row})).error},
  /* a locked address, like link('github'). '' when this person may not have it */
  link:async function(name){await need();var d=bad(await sb.from('links').select('url').eq('name',String(name)).maybeSingle());return d?d.url:''},
  /* asking for a pass */
  ask:async function(pass){await need();var r=await sb.from('access_requests').insert({pass:pass});if(r.error&&r.error.code!=='23505')throw r.error;if(me.asked.indexOf(pass)<0)me.asked.push(pass);return true},
  /* owner only from here. for everyone else the database answers with nothing or an error */
  requests:async function(){return bad(await sb.from('access_requests').select('id,name,email,pass,created_at').eq('status','waiting').order('created_at'))},
  answer:async function(id,yes){return bad(await sb.rpc('answer_request',{request_id:id,yes:!!yes}))},
  people:async function(){return bad(await sb.from('access').select('email,name,passes').order('created_at'))},
  setPasses:async function(mail,name,passes){var row={email:String(mail).trim().toLowerCase(),passes:passes};if(name)row.name=name;bad(await sb.from('access').upsert(row));return true},
  removePerson:async function(mail){bad(await sb.from('access').delete().eq('email',String(mail).trim().toLowerCase()));return true},
  openUpload:async function(path){var w=window.open('','_blank');if(w)w.opener=null;var r=await sb.storage.from('uploads').createSignedUrl(path,300);if(r.error){if(w)w.close();throw r.error}if(w)w.location.replace(r.data.signedUrl);else location.href=r.data.signedUrl},
  ownerFile:async function(name){return bad(await sb.storage.from('private').download(name))},   /* a Blob */
  ownerUrl:async function(name,secs){return bad(await sb.storage.from('private').createSignedUrl(name,secs||3600)).signedUrl}
};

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
