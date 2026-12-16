'use strict';
const $=s=>document.querySelector(s);
const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill="none">${shapes[name]}</svg>`;
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));
const params=new URLSearchParams(location.search);
const key='skilllink-home-1';
function read(){
 try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}
}
const session=read();
const chat=!!$('.chat');
const listingId=chat?params.get('listing'):params.get('id')??services[0]?.ID;
const post=services.find(s=>s.ID===Number(listingId));
const authorId=chat?Number(/^u(\d+)$/.exec(params.get('chat'))?.[1]):post?.post_author;
const profile=profiles.find(p=>p.post_author===authorId);
const author=demoAuthors.find(a=>a.ID===authorId);
if(session.user){$('#user').textContent='Account';$('#user').href='app.html?view=menu'}
if(!profile || !author || (listingId!=null&&post?.post_author!==authorId)){
 $('#main').innerHTML='<section class="empty"><h1>We couldn’t find this '+(chat?'conversation':'listing')+'</h1><a class="plain" href="index.html#directory">Browse services</a></section>';
}else{
 $('#identity').href=profileURL(profile);
 $('.portrait').style.cssText=attachmentStyle(profile.fields['voxel:avatar']);
 $('#author').textContent=author.username;
 if(chat)conversation();else listing();
}
function listing(){
 const f=post.fields;
 document.title=f.title+' by '+author.username+' | MySkillLink';
 $('h1').textContent=$('#current').textContent=f.title;
 $('#category').textContent=f.taxonomy.map(t=>categories[serviceTerms.indexOf(t)]).join(', ');
 $('#category').href='index.html?category='+f.taxonomy[0];
 if(f.location){
  $('#location').textContent=f.location.address;
  const center=locations[session.city]||locations[0];
  const rad=Math.PI/180;
  const a=Math.sin((center.latitude-f.location.latitude)*rad/2)**2+
   Math.cos(center.latitude*rad)*Math.cos(f.location.latitude*rad)*Math.sin((center.longitude-f.location.longitude)*rad/2)**2;
  const miles=7918*Math.asin(Math.sqrt(a));
  $('#distance').textContent=miles<1?'Under 1 mile away':miles.toFixed(1)+' miles away';
  $('#distance').title='Approximate distance from '+center.address+' center';
 }else $('.address').hidden=true;
 const reviews=reviewsFor(profile);
 $('#rating').href=profileURL(profile)+'#reviews';
 $('#rating').innerHTML=icon('Star')+'<strong>'+(average(reviews)||'0')+'</strong><span>'+reviews.length+' '+(reviews.length===1?'review':'reviews')+'</span>';
 $('#profile').href=profileURL(profile);
 $('#request').href=inboxURL(post.post_author,post);
 const facts=[['Wrench','Parts provided',f.select],['CircleDollarSign','Rate',f['select-2']],['BriefcaseBusiness','Experience',f.text]];
 for(const [symbol,label,value] of facts){
  if(!value)continue;
  const line=document.createElement('div');
  line.innerHTML='<dt>'+icon(symbol)+label+'</dt><dd></dd>';
  line.querySelector('dd').textContent=value;
  $('dl').append(line);
 }
 const text=$('#description'),toggle=$('#toggle');
 text.textContent=f.description;
 function overflow(){
  toggle.hidden=!text.classList.contains('full')&&text.scrollHeight<=text.clientHeight+1;
 }
 new ResizeObserver(overflow).observe(text);
 toggle.onclick=()=>{
  const open=text.classList.toggle('full');
  toggle.setAttribute('aria-expanded',open);
  toggle.textContent=open?'Show less':'Show more';
 };
 $('#share').onclick=async()=>{
  const url=location.href.split('#')[0];
  try{
   await navigator.clipboard.writeText(url);
   $('#share span').textContent='Link copied';
   setTimeout(()=>$('#share span').textContent='Share',2200);
  }catch{
   $('#copy').hidden=false;
   $('#copy input').value=url;
   $('#copy input').select();
  }
 };
 const photos=f.gallery.filter(id=>assets[id]);
 if(!photos.length&&assets[f._thumbnail_id])photos.push(f._thumbnail_id);
 gallery(photos);
}
function gallery(ids){
 const media=$('#media'),thumbs=$('#thumbs');
 if(!ids.length){media.hidden=true;return}
 let current=0;
 function show(n,scroll=false){
  current=(n+ids.length)%ids.length;
  $('#shot').style.cssText=attachmentStyle(ids[current]);
  if(scroll&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   $('#shot').animate([{opacity:.65,transform:'scale(1.015)'},{opacity:1,transform:'scale(1)'}],{duration:230,easing:'ease-out'});
  }
  $('#shot').setAttribute('aria-label',post.fields.title+' photo '+(current+1));
  $('#count').textContent=(current+1)+' / '+ids.length;
  [...thumbs.children].forEach((el,i)=>el.setAttribute('aria-pressed',i===current));
  if(scroll){
   const el=thumbs.children[current];
   thumbs.scrollTo({left:el.offsetLeft-(thumbs.clientWidth-el.clientWidth)/2});
  }
 }
 ids.forEach((id,i)=>{
  const b=document.createElement('button');
  b.setAttribute('aria-label','Show photo '+(i+1));
  b.innerHTML='<span style="'+attachmentStyle(id)+'"></span>';
  b.onclick=()=>show(i,true);
  thumbs.append(b);
 });
 if(ids.length<2)media.classList.add('single');
 $('#prev').onclick=()=>show(current-1,true);
 $('#next').onclick=()=>show(current+1,true);
 media.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1),true);
   if(thumbs.contains(document.activeElement))thumbs.children[current].focus({preventScroll:true});
  }
 };
 const stage=$('.stage');
 let start;
 stage.ontouchstart=e=>{start=e.touches[0]};
 stage.ontouchend=e=>{
  if(!start)return;
  const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>Math.max(40,Math.abs(dy)))show(current+(dx<0?1:-1),true);
 };
 show(0);
}
function conversation(){
 document.title='Messages with '+author.username+' | MySkillLink';
 if(post){
  $('#back').href=$('#context').href=serviceURL(post);
  $('#back span').textContent='Back to listing';
  $('#context').hidden=false;
  $('#context').innerHTML='<span class="mini" style="'+attachmentStyle(post.fields._thumbnail_id)+'"></span><strong></strong>'+icon('ChevronRight');
  $('#context strong').textContent=post.fields.title;
 }
 const h={messages:[],...session};
 $('#message').insertAdjacentHTML('afterend',chatAttachment);
 mountThread(h,authorId,50,50,$('#thread'),$('#send'));
}
