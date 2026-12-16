'use strict';
const $=s=>document.querySelector(s);
const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill="none">${shapes[name]}</svg>`;
const escapeHtml=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));
const params=new URLSearchParams(location.search);
const person=profiles.find(p=>slug(p)===params.get('name'))||profiles[0];
const feed=profileServices(person);
const name=person.fields['voxel:name'],first=name.split(' ')[0];
const localKey='skilllink-home-1';
function read(key,fallback){
 try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}
}
const visitor={saved:[],messages:[],...read(localKey,{})};
const write=(key,value)=>{
 try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}
};
const id=listings.find(l=>l.profile===person).id;
const put=(key,value)=>write(localKey,{...read(localKey,visitor),[key]:value});
const area=person.fields.location.address;
const category=feed[0].fields.taxonomy[0];
document.title=name+' · '+feed[0].fields.title+' | MySkillLink';
$('#category').href='index.html?category='+category;
$('#category').textContent=categories[serviceTerms.indexOf(category)];
$('#crumb').textContent=$('#person').textContent=name;
$('#town').innerHTML=icon('MapPin')+escapeHtml(area);
$('#bio').textContent=person.fields.description;
if(visitor.user){$('#user').textContent='Account';$('#user').href='app.html?view=menu'}
const sprite=attachmentStyle;
$('#face').style.cssText=sprite(person.fields['voxel:avatar']);
const photos=[...new Set(feed.flatMap(s=>[s.fields._thumbnail_id,...s.fields.gallery]).filter(Boolean))];
const gallery=$('#gallery');
const portfolio=$('.portfolio');
let active=0;
function paint(){
 gallery.innerHTML=photos.map((photo,i)=>`<button aria-label="View work photo ${i+1}" data-number="${i}"><span style="${sprite(photo)}"></span></button>`).join('');
 gallery.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>toggle(i));
}
function move(i){
 active=(i+photos.length)%photos.length;
 $('#counter').textContent=(active+1)+' / '+photos.length;
 gallery.querySelectorAll('button').forEach((b,n)=>{
   b.classList.toggle('current',n===active);
   b.setAttribute('aria-label',portfolio.classList.contains('large')?'Collapse photo':'View work photo '+(n+1));
 });
}
function toggle(i){
 if(matchMedia('(max-width:650px)').matches){move(active+1);return}
 const big=portfolio.classList.toggle('large');
 $('#expand span').textContent=big?'Back to gallery':'View photos';
 $('#expand').setAttribute('aria-expanded',big);
 move(i);
 $('#expand').focus({preventScroll:true});
 if(big)portfolio.scrollIntoView({block:'nearest'});
}
$('#expand').onclick=()=>toggle(active);
$('#prior').onclick=()=>move(active-1);
$('#next').onclick=()=>move(active+1);
portfolio.onkeydown=e=>{
 if(e.key==='ArrowLeft')move(active-1);
 if(e.key==='ArrowRight')move(active+1);
 if(e.key==='Escape'&&portfolio.classList.contains('large'))toggle(active);
};
let touchX;
portfolio.ontouchstart=e=>touchX=e.touches[0].clientX;
portfolio.ontouchend=e=>{
 const dx=e.changedTouches[0].clientX-touchX;
 if(Math.abs(dx)>50)move(active+(dx<0?1:-1));
};
paint();move(0);
function favorite(){
 const saved=visitor.saved.includes(id);
 $('#favorite').setAttribute('aria-pressed',saved);
 $('#favorite span').textContent=saved?'Saved':'Save';
}
favorite();
$('#favorite').onclick=()=>{
 visitor.saved=visitor.saved.includes(id)?visitor.saved.filter(n=>n!==id):[...visitor.saved,id];
 put('saved',visitor.saved);favorite();
};
$('#copy').onclick=async()=>{
 try{
  await navigator.clipboard.writeText(location.href.split('#')[0]);
  $('#copy span').textContent='Copied';
  setTimeout(()=>$('#copy span').textContent='Share',2000);
 }catch{
  $('#copy-error').hidden=false;
  const input=$('#copy-error input');input.value=location.href;input.select();
 }
};
const fact=(symbol,label,value)=>value?`<div>${icon(symbol)}<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div></div>`:'';
$('#services').innerHTML=feed.map(({ID,fields:f})=>`
 <article>
 <div class="section-line"><h2><a href="${serviceURL({ID})}">${escapeHtml(f.title)}</a></h2><span>${f.taxonomy.map(t=>categories[serviceTerms.indexOf(t)]).join(', ')}</span></div>
 <p>${escapeHtml(f.description)}</p>
 <dl>${fact('BriefcaseBusiness','Experience',f.text)}
 ${fact('CircleDollarSign','Rate',f['select-2'])}
 ${fact('Wrench','Parts provided',f.select)}
 ${fact('MapPin','Service location',f.location?.address)}</dl><a class="view-service" href="${serviceURL({ID})}">View service listing ${icon('ChevronRight')}</a></article>`).join('');
$('#help').textContent='Tell '+first+' what you need and discuss a custom quote before paying.';
$('#composer button span').textContent='Message '+first;
const message=$('#message');
message.insertAdjacentHTML('afterend',chatAttachment);
mountThread(visitor,person.post_author,50,50,$('#thread'),$('#composer'));
const reviewButton=$('.write');
const reviewForm=$('#review-form');
function renderReviews(){
 const reviews=reviewsFor(person);
 $('#score').innerHTML=reviews.length?icon('Star')+average(reviews)+' <u>('+reviews.length+' reviews)</u>':'No reviews yet';
 $('#comments').innerHTML=reviews.map(r=>{
  const reviewer=r.user_id===-1?'You':reviewers[r.user_id-50];
  const date=new Date(r.created_at.slice(0,10)+'T12:00:00').toLocaleDateString('en-US',{month:'long',year:'numeric'});
  return `<article><div class="review-head"><div class="initials">${reviewer[0]}</div><div><b>${reviewer}</b><small>${date}</small></div>
  <span aria-label="${r.review_score+3} out of 5">${icon('Star').repeat(r.review_score+3)}</span></div><p>${escapeHtml(r.content)}</p></article>`
 }).join('');
 const existing=reviews.find(r=>r.user_id===-1);
 reviewButton.textContent=existing?'Edit review':'Leave a review';
 reviewButton.setAttribute('aria-expanded','false');
}
renderReviews();
reviewButton.onclick=()=>{
 reviewForm.hidden=!reviewForm.hidden;
 reviewButton.setAttribute('aria-expanded',!reviewForm.hidden);
 if(reviewForm.hidden)return;
 if(!visitor.user){
  reviewForm.innerHTML='<p>Log in to leave a review.</p><a class="blue login-review" href="index.html?action=login&review='+slug(person)+'">Log in</a>';
  return;
 }
 const previous=reviewsFor(person).find(r=>r.user_id===-1);
 reviewForm.innerHTML=`<form class="stack" novalidate><label>Rating<select required><option value="">Choose a rating</option>${[5,4,3,2,1].map(v=>`<option value="${v}" ${previous?.review_score===v-3?'selected':''}>${v} out of 5</option>`).join('')}</select></label>
 <label>Your review<textarea rows="3" required maxlength="1500">${escapeHtml(previous?.content||'')}</textarea></label>
 <button class="blue">Save demo review</button><small>Only visible in this browser.</small></form>`;
 $('#review-form form').onsubmit=e=>{
  e.preventDefault();
  if(!$('#review-form select').value||!$('#review-form textarea').value.trim()){$('#review-form small').textContent='Add a rating and review.';return}
  const reviews=read('skilllink-reviews',[]).filter(r=>r.post_id!==person.ID);
  const score=Number($('#review-form select').value)-3;
  reviews.push({user_id:-1,post_id:person.ID,feed:'post_reviews',content:$('#review-form textarea').value,details:{rating:{score}},review_score:score,moderation:1,created_at:new Date().toISOString()});
  if(!write('skilllink-reviews',reviews)){$('#review-form small').textContent='Storage is unavailable.';return}
  reviewForm.hidden=true;renderReviews();
 };
};
$('.quick-message').onclick=e=>{e.preventDefault();message.focus({preventScroll:true});$('#contact').scrollIntoView({block:'center'})};
if(location.hash==='#contact')message.focus();
if(location.hash==='#review' && visitor.user){reviewButton.click();$('#reviews').scrollIntoView()}
