'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon=s=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${shapes[s]||shapes.ArrowRight}</svg>`;
const params=new URLSearchParams(location.search),view=params.get('view')||'screens',id=Number(params.get('id'));
const role=['customer','provider','staff'].includes(params.get('role'))?params.get('role'):'customer';
const pro=role==='provider',staff=role==='staff',me=pro?P:staff?1:C;
const pages={}, root=$('#content');
const url=(v,i='',r=role,extra={})=>'app.html?'+new URLSearchParams({view:v,role:r,...(i?{id:i}:{}),...extra});
const go=(...args)=>location.assign(url(...args));
const commit=(...args)=>{if(save())go(...args)};
const a=(href,label,cls='',symbol='')=>`<a href="${esc(href)}" class="${cls}">${symbol?icon(symbol):''}${esc(label)}</a>`;
const link=(v,label,i='',cls='soft',symbol='',r=role)=>a(url(v,i,r),label,cls,symbol);
const swap=(v,label,i,r)=>link(v,label,i,'inline','',r);
const money=n=>Number(n).toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2});
const titleCase=s=>s.replaceAll('-',' ').replace(/^./,s=>s.toUpperCase());
const badge=s=>`<span class="tag" data-kind="${esc(s)}">${esc(titleCase(s))}</span>`;
const art=(n,cls='tile')=>`<span aria-hidden="true" class="${cls}" style="${attachmentStyle(n)}"></span>`;
const face=user=>personBy(user)?.fields['voxel:avatar']?art(personBy(user).fields['voxel:avatar'],'face'):`<span class="face initials">${esc(who(user).split(' ').map(x=>x[0]).slice(0,2).join(''))}</span>`;
const authorLine=user=>`<div class="person">${face(user)}<div><b>${esc(who(user))}</b><small>${esc(personBy(user)?.fields.location.address)}</small></div></div>`;
const pairs=items=>'<dl>'+items.filter(row=>row[1]!=null).map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')+'</dl>';
const box=(title,body)=>`<section class="paper">${title?'<h2>'+esc(title)+'</h2>':''}${body}</section>`;
const milesFromCity=loc=>{
 const center=locations[home.city]||locations[0],rad=Math.PI/180;
 const a=Math.sin((center.latitude-loc.latitude)*rad/2)**2+Math.cos(center.latitude*rad)*Math.cos(loc.latitude*rad)*Math.sin((center.longitude-loc.longitude)*rad/2)**2;
 const miles=7918*Math.asin(Math.sqrt(a));
 return miles<1?'Under 1 mile away':miles.toFixed(1)+' miles away';
};
const hint=(text,symbol='ShieldCheck')=>`<div class="hint">${icon(symbol)}<span>${esc(text)}</span></div>`;
const stack=(...items)=>'<div class="pile">'+items.join('')+'</div>';
const split=(body,right)=>`<div class="split"><div class="pile">${body}</div><div class="pile pinned">${right}</div></div>`;
const act=(code,label,cls='blue',symbol='')=>`<button type="button" data-do="${esc(code)}" class="${cls}">${symbol?icon(symbol):''}${esc(label)}</button>`;
const line=(href,visual,title,sub,end='')=>`<a class="entry" href="${esc(href)}">${visual}<div class="desc"><b>${esc(title)}</b><small>${esc(sub)}</small></div><div class="end">${end}</div>${icon('ChevronRight')}</a>`;
const symbol=s=>`<span class="symbol">${icon(s)}</span>`;
const empty=(label,action='')=>`<section class="blank">${symbol('Inbox')}<p>${esc(label)}</p>${action}</section>`;
const list=(arr,f,msg='Nothing here yet.',action='')=>arr.length?'<div class="entries">'+arr.map(f).join('')+'</div>':empty(msg,action);
const back=(v,label,i)=>link(v,label,i,'back','ArrowLeft');
const tabs=(opts,selected=0)=>`<nav class="pills">${opts.map(([label,href],i)=>a(href,label,i===selected?'on':'')).join('')}</nav>`;
const filtered=(opts,arr,render)=>{const n=Number(params.get('tab'))||0;return tabs(opts.map(([k],i)=>[k,url(view,id,role,{...Object.fromEntries(params),tab:i})]),n)+list(arr.filter(opts[n]?.[1]||Boolean),render)};
function show(title,html,tools='',before=''){
 document.title=title+' | MySkillLink';
 root.innerHTML=before+`<div class="headline"><h1>${esc(title)}</h1>${tools}</div>`+html;
}
function missing(){show('This page isn’t available',empty('Choose another example or return to your account.',link('screens','All screens')))}
function restricted(){show('This page is private',empty('Open the account associated with this record.',link('screens','Choose a preview')))}
const handlers={};
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-do]');
 if(!target)return;
 const [k,...args]=target.dataset.do.split(':');
 if(k==='preview'){
  const el=target.parentElement.nextElementSibling,n=args[0];
  el.innerHTML=el.dataset.id===n?'':art(n,'bigpic');el.dataset.id=el.innerHTML?n:'';
  return;
 }
 handlers[k]?.(...args);
});
const field=(name,label,value='',type='text',extra='required')=>`<label>${esc(label)}<input name="${esc(name)}" type="${type}" value="${esc(value)}" ${extra}></label>`;
const area=(name,label,value='',extra='')=>`<label>${esc(label)}<textarea name="${name}" rows="4" ${extra.includes('maxlength')?'':'maxlength="2000"'} ${extra}>${esc(value)}</textarea></label>`;
const check=(name,label,on=false)=>`<label class="tick"><input type="checkbox" name="${name}" ${on?'checked':''}>${esc(label)}</label>`;
const select=(name,label,opts,value,extra='required')=>`<label>${esc(label)}<select name="${name}" ${extra}>${opts.map((opt,i)=>{const [v,k]=Array.isArray(opt)?opt:[i,opt];return `<option value="${esc(v)}" ${String(value)===String(v)?'selected':''}>${esc(k)}</option>`}).join('')}</select></label>`;
const duo=(...items)=>'<div class="cols">'+items.join('')+'</div>';
const form=(fields,submit,under='')=>`<form id="edit" novalidate>${fields}<p class="error" role="alert"></p><button class="blue">${esc(submit)}</button>${under}</form>`;
function bind(done){
 const f=$('#edit');
 if(typeof document.createElement==='function')draftButton(f);
 f.onsubmit=async e=>{
  e.preventDefault();const error=f.querySelector('.error');error.textContent='';
  for(const el of f.elements){
   if(!el.checkValidity()||(el.required&&typeof el.value==='string'&&!el.value.trim())){
    error.textContent=(el.labels?.[0]?.firstChild?.textContent||'This field')+' — '+(el.validationMessage||'Please enter a value.');el.focus();return;
   }
  }
  const data=new FormData(f), submit=f.querySelector('button:not([type])');submit.disabled=true;
  try{await done(Object.fromEntries(data),data);if(f.dataset.draftKey)localStorage.removeItem(f.dataset.draftKey)}catch(err){error.textContent=err.message}
  finally{submit.disabled=false}
 };
}
const amountInput=(name,label,val='')=>field(name,label,val,'number','min="0" step=".01" inputmode="decimal" required');
const place=(loc)=>select('location','Location',locations.map(l=>l.address),loc?locations.findIndex(l=>l.address===loc.address):home.city);
const upload=(name,label,accept='image/*',multi=true)=>`<label>${esc(label)}<input class="files" type="file" name="${name}" accept="${accept}" ${multi?'multiple':''}></label>`;
async function attachments(data,key,prior=[],max=10){
 const files=data.getAll(key).filter(f=>f?.size);
 if(!files.length)return prior;
 if(key==='cover'&&files.some(f=>f.size>2000000))throw Error('Choose a featured image up to 2 MB.');
 if(key==='file'&&files.some(f=>f.type!=='video/mp4'))throw Error('Select an MP4 video.');
 if(key!=='file'&&files.some(f=>!f.type.startsWith('image/')))throw Error('Choose an image for this field.');
 if(files.length>max)throw Error('Choose up to '+max+' files.');
 const ids=[];
 for(const f of files){
  if(!/^(image\/(jpeg|png|webp|gif|avif)|video\/(mp4|webm|quicktime)|application\/pdf)$/.test(f.type))throw Error('Choose a supported photo, PDF or video.');
  const num=nextId();
  await mediaStore('put',num,f);
  db.blobs[num]={name:f.name,type:f.type};ids.push(num);
 }
 return ids;
}
const gallery=ids=>ids?.length?`<div class="photos">${ids.map((n,i)=>db.blobs[n]&&!db.blobs[n].type.startsWith('image/')?`<a data-download="${n}" download="${esc(db.blobs[n].name)}">${esc(db.blobs[n].name)}</a>`:`<button type="button" aria-label="View photo ${i+1}" data-do="preview:${n}">${art(n)}</button>`).join('')}</div><div class="enlarge"></div>`:'';
const groups={
 customer:[['dashboard','Overview','UserRound'],['requests','My requests','ClipboardList'],['offers','Offers','Handshake'],['custom','Custom orders','FileCheck2'],['orders','Orders','BriefcaseBusiness'],['disputes','Disputes','ShieldCheck'],['saved','Saved providers','Heart']],
 provider:[['browse','Browse requests','Search'],['listings','My listings','Wrench'],['offers','Sent offers','Send'],['custom','Custom orders','FileCheck2'],['orders','Orders','BriefcaseBusiness'],['disputes','Disputes','ShieldCheck'],['wallet','Wallet','CircleDollarSign'],['stats','Statistics','SlidersHorizontal']],
 staff:[['admin','Overview','ClipboardList'],['payouts','Payouts','CircleDollarSign'],['cases','Dispute center','ShieldCheck'],['log','Activity','Clock'],['settings','Settings','SlidersHorizontal']]
};
const navItems=[...groups[role],...staff?[]:[['messages','Messages','MessageCircle'],['notifications','Notifications','Bell'],['account','Account','CircleUserRound']],['screens','All screens','Images']];
const copyLink=title=>'<div class="linkcopy">'+act('linkcopy',title,'soft','Share')+'<small role="status" id="copyInfo"></small></div>';
handlers.linkcopy=async()=>{
 const s=document.querySelector('#copyInfo');
 try{await navigator.clipboard.writeText(location.href);s.textContent='Link copied.'}catch{s.textContent=location.href}
};
const parentView=({post:'requests',reviewRequest:'requests',request:pro?'browse':'requests',listing:'listings',proof:'orders',confirm:'orders',cancel:'orders',receipt:'orders',case:staff?'cases':'disputes',evidence:staff?'cases':'disputes',dispute:'disputes',checkout:'orders',job:jobBy(id)?(orderFor(jobBy(id))?'orders':isQuote(jobBy(id))?'custom':'offers'):'orders',offer:'offers',quote:'custom',chat:'messages',payout:staff?'payouts':'wallet',resolve:'payouts',editProfile:'account'})[view]||view;
const navList=()=>navItems.map(([v,l,s])=>link(v,l,'',v===parentView?'active':'',s)).join('');
function shell(){
 $('#brand').innerHTML=`<a class="logo" href="index.html"><img src="assets/mark.svg" alt="">MySkill<span>Link</span></a><nav>${a('index.html?action=all','Find a provider')}${link('browse','Browse requests','','','','provider')}${link('help','Help','','')}</nav><div class="actions">${staff?'':link('messages','',0,'iconlink','MessageCircle')+link('notifications','',0,'iconlink','Bell')}${link('menu',staff?'Support':pro?'Provider':'Customer',0,'mode','Menu')}</div>`;
 [...document.querySelectorAll('.iconlink')].forEach((el,i)=>el.setAttribute('aria-label',i?'Notifications':'Messages'));
 $('#side').innerHTML=`<aside>${authorLine(me)}<nav>${navList()}</nav>${swap(pro?'dashboard':'browse',pro?'View as customer':'View as provider','',pro?'customer':'provider')}</aside>`;
 if(['screens','login','signup','forgot','verify','reset','welcome','menu','terms','restricted','missing'].includes(view))document.querySelector('.workspace').classList.add('widepage');
}


// Explicit drafts for create-post widgets. File inputs are never repopulated by scripts.
function draftButton(f){
 if(!['post','listing','quote','offer','proof','dispute','evidence','collection'].includes(view)||id&&['post','listing','collection'].includes(view))return;
 const key='msl-form:'+role+':'+view+':'+id+':'+(params.get('step')||1);
 const fields=[...f.elements].filter(el=>el.name&&!['file','password'].includes(el.type));
 const draft=localRead(key,null);
 if(draft)for(const el of fields)if(Object.hasOwn(draft,el.name)){
  if(el.type==='checkbox')el.checked=draft[el.name];else el.value=draft[el.name];
 }
 const btn=document.createElement('button'),note=document.createElement('small');
 btn.className='soft';btn.type='button';btn.textContent='Save as draft';note.setAttribute('role','status');
 if(draft)note.textContent='Restored your saved draft.';
 btn.onclick=()=>{
  const values=Object.fromEntries(fields.map(el=>[el.name,el.type==='checkbox'?el.checked:el.value]));
  try{localStorage.setItem(key,JSON.stringify(values));note.textContent='Draft saved in this browser. Reselect files when you return.'}
  catch{note.textContent='Draft storage unavailable.'}
 };
 f.append(btn,note);
 f.dataset.draftKey=key;
}

