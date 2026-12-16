'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const esc = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">${shapes[key]}</svg>`;
$$('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i));

const state={city:0, saved:[], requests:[], messages:[], user:'',provider:''};
try {Object.assign(state,JSON.parse(localStorage.getItem('skilllink-home-1')||'{}'))} catch {}
function persist(){
 try{localStorage.setItem('skilllink-home-1',JSON.stringify(state))}catch{announce('Saved for this visit only')}
}
const page=$('#actionPage'), query=$('.query input'), menu=$('#suggestions'), track=$('#people'), rail=$('#categories');
let category=-1,term='',expanded=false;
function announce(text){$('#updates').textContent=text}
function openPanel(title,html){
 menu.hidden=true;
 $('#home').hidden=true;page.hidden=false;
 $('#page-title').textContent=title;
 $('#panel').innerHTML=html;
 window.scrollTo({top:0,behavior:'instant'});
 $('#page-title').focus({preventScroll:true});
}
function goHome(){
 $('#home').hidden=false;page.hidden=true;
 $('#panel').replaceChildren();
 if(location.search)history.replaceState(null,'','index.html');
}
function row(action,symbol,label,key=''){
 return `<button type="button" data-action="${action}" data-key="${key}">${icon(symbol)}${esc(label)}${icon('ChevronRight')}</button>`;
}
function note(symbol,title,info=''){
 return `<div class="note">${icon(symbol)}<div><b>${title}</b>${info?'<p>'+info+'</p>':''}</div></div>`;
}
const demo='<small>Static preview. Use sample details only. Entries stay in this browser.</small>';
function toolbar(){
 $('#city').textContent=cities[state.city]+', TX';
 $('.actions [data-action=saved]').hidden=!state.saved.length;
 $('.signUp').hidden=!!state.user;$('#user').textContent=state.user?'Account':'Log in';
 $('#user').dataset.action=state.user?'menu':'login';
}
function pickCity(){
 openPanel('Where do you need help?',`<p>Choose a service area in the Austin region.</p>
 <label>Search radius <output id="miles">${state.radius??10}</output> mi<input type="range" min="0" max="100" value="${state.radius??10}" id="radius"></label>
 <div class="sheet">${cities.map((name,id)=>`<button data-action="city" data-key="${id}" class="${id===state.city?'selected':''}">${icon('MapPin')}${name}, TX${id===state.city?icon('Check'):''}</button>`).join('')}</div>`);
}

document.addEventListener('input',e=>{if(e.target.id==='radius')$('#miles').textContent=e.target.value});
// Each tile is positioned within a locally bundled contact sheet.
const xy=[[0,0],[26.4,0],[49.6,0],[74.2,0],[99.5,0],[.4,100],[25.45,100],[49.35,100],[74.45,100],[100,100]];
function item(i){return `<span class="object" style="--xy:${xy[i][0]}% ${xy[i][1]}%"></span>`}
function photo(i){
 return `<span class="photo" style="--pos:${[.45,50,99.55][i%3]}% ${[.3,33.43,66.56,99.7][Math.floor(i/3)]}%"></span>`;
}
rail.innerHTML=categories.map((c,i)=>`<button class="category" data-action="category" data-key="${i}">${item(i)}${c}</button>`).join('');
function arrows(){
 for(const [el,prev,next] of [[track,'.controls [data-action=prev]','.controls [data-action=next]'],[rail,'.rail .left','.rail .right']]){
  const atStart=el.scrollLeft<=2,atEnd=el.scrollLeft+el.clientWidth>=el.scrollWidth-2;
  if(el===rail){$(prev).hidden=atStart;$(next).hidden=atEnd}
  else{$(prev).disabled=atStart;$(next).disabled=atEnd}
 }
}
track.onscroll=rail.onscroll=arrows;
new ResizeObserver(arrows).observe(rail);
function slide(el,direction){
 const jump=el===track?el.children[1].offsetLeft-el.children[0].offsetLeft:el.clientWidth*.76;
 el.scrollBy({left:jump*direction});
}
function matches(text){
 const keys=text.toLowerCase().split(/[^a-z0-9]+/).filter(k=>k&&!['a','repair','repairs','fix','near','me','services','service','my','the','mobile'].includes(k));
 return listings.filter(p=>near(p.location,state.city,state.radius??10)&&keys.every(k=>
   [p.name,p.title,p.post.fields.taxonomy.map(t=>categories[serviceTerms.indexOf(t)]).join(' '),p.keywords,p.description].join(' ').toLowerCase().includes(k)));
}
function rating(p){
 return `<span class="rating">${icon('Star')}${p.score.toFixed(1)}</span>`;
}
function card(p){
 return `<article class="card">
 <a class="card-link" href="${serviceURL(p.post)}">
 <span class="photo actual" style="${attachmentStyle(p.post.fields._thumbnail_id)}"></span><span class="row"><strong>${esc(p.title)}</strong>${rating(p)}</span>
 <span class="by">${esc(p.name)} · ${esc(p.experience)} of experience</span>
 <span class="by">${esc(p.location.address)} · ${categories[p.category]}</span>
 <span class="terms">${p.rate} · ${p.parts?'Can supply parts':'Customer supplies parts'}</span></a>
 <button class="heart" aria-label="Save ${esc(p.name)}" aria-pressed="${state.saved.includes(p.id)}" data-action="save" data-key="${p.id}">${icon('Heart')}</button>
 </article>`;
}
function render(){
 const all=expanded||term!==''||category!==-1;
 const picked=$$('#moreTerms input:checked').map(el=>+el.value);
 if(category>=0)picked.push(serviceTerms[category]);
 const list=matches(term).filter(p=>!picked.length||picked.some(t=>p.post.fields.taxonomy.includes(t)));
 $('#moreTerms').hidden=!all;
 const sort=$('#sort').value;
 if(sort==='rating')list.sort((a,b)=>b.score-a.score);
 if(sort==='experience')list.sort((a,b)=>b.years-a.years);
 let prefix=term?'Results for “'+term+'”':category>=0?categories[category]+' providers':all?'All providers':'Featured pros';
 $('#heading').textContent=prefix+' in '+cities[state.city];
 $('.controls').hidden=all;
 $('.tools').hidden=!all;
 $$('.category').forEach((button,i)=>button.setAttribute('aria-pressed',i===category));
 track.classList.toggle('strip',!all);
 bindMap($('#geo'),all?list.map(l=>({title:l.title,address:l.location.address,href:serviceURL(l.post)})):[]);
 track.innerHTML=list.map(card).join('')||`<div class="empty"><h3>No matching providers here yet</h3><p>Tell local technicians what you need and invite them to make an offer.</p><button class="blue" data-action="post">Post a request</button></div>`;
 track.scrollLeft=0;
 requestAnimationFrame(arrows);
}
function browse(cat=-1,text='',all=true){
 goHome();
 menu.hidden=true;
 query.blur();
 $$('#moreTerms input').forEach(x=>x.checked=false);category=cat;term=text.trim();expanded=all;query.value=term;
 $('#sort').value='default';
 render();
 $('#directory').scrollIntoView();
}
$('#sort').onchange=render;
$('#moreTerms').innerHTML='<summary>Include more categories</summary><div>'+categories.map((c,i)=>'<label><input type="checkbox" value="'+serviceTerms[i]+'"> '+esc(c)+'</label>').join('')+'</div>';
$('#moreTerms').onchange=render;
function suggest(){
 const value=query.value.trim();
 const found=matches(value).slice(0,4);
 menu.innerHTML='<small>'+(value?'Matching providers':'Popular searches')+'</small>'+
 found.map(p=>row('match','Search',p.title,p.id)).join('')+row('post','Plus','Post a request instead');
 menu.hidden=false;
}
query.oninput=query.onclick=query.onfocus=suggest;
$('#finder').onsubmit=e=>{e.preventDefault();browse(-1,query.value)};
$('#finder').onkeydown=e=>{
 if(e.key==='Escape'){query.focus();menu.hidden=true;return}
 if(!['ArrowUp','ArrowDown'].includes(e.key))return;
 e.preventDefault();
 if(menu.hidden)suggest();
 const controls=[query,...menu.querySelectorAll('button')],index=controls.indexOf(document.activeElement);
 controls[(index+(e.key==='ArrowUp'?-1:1)+controls.length)%controls.length].focus();
};
for(const event of ['pointerdown','focusin'])document.addEventListener(event,e=>{if(!menu.contains(e.target)&&query!==e.target)menu.hidden=true});

function saveProvider(b,id){
 const wasSaved=state.saved.includes(id);
 state.saved=wasSaved?state.saved.filter(i=>i!==id):[...state.saved,id];
 persist();toolbar();
 b.setAttribute('aria-pressed',!wasSaved);
 announce(wasSaved?'Removed from saved providers':'Provider saved');
}
function how(key){
 const direct=key==='direct';
 $$('.switch button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.key===key));
 const steps=direct?[
 ['Choose a technician','Check experience, reviews, and whether the provider can supply parts.'],
 ['Agree on the work','Message the provider about the job. Review their custom order and pay the agreed amount.'],
 ['Review the repair','Your technician comes to you and submits proof of service. Confirm completion or report a problem.']
 ]:[
 ['Tell providers what you need','Post the problem, location, budget and whether you have the parts.'],
 ['Compare offers','Ask questions, compare the scope of work and pay for the offer you choose.'],
 ['Confirm completion','Review proof of service after the visit. Confirm the work or open a dispute before the review period ends.']
 ];
 $('#steps').innerHTML=steps.map(([a,b])=>`<li><h3>${a}</h3><p>${b}</p></li>`).join('');
 $('#start').textContent=direct?'Find a provider':'Post a request';
 $('#start').dataset.action=direct?'find':'post';
 $('#example').innerHTML=direct?
 `${photo(0)}<h3>Mobile auto mechanic</h3><p>Marcus Reed · Austin, TX</p>${note('MessagesSquare','You','Can you replace both front control arms? I already have the parts.')}${note('FileCheck2','Custom order from Marcus','Install both control arms · $180 labor')}`:
 `${photo(10)}<h3>Replace front brake pads</h3><p>Request in Austin · Budget $250</p>${note('Check','Offer from Ryan · $220','Includes parts and labor')}${note('Check','Offer from Marcus · $165','Labor only, customer supplies pads')}`;
}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-action]');if(!button)return;
 const action=button.dataset.action,key=button.dataset.key,id=Number(key);
 if(Object.hasOwn(routes,action)){route(action);return}
 switch(action){
 case 'close':goHome();break;
 case 'logout':state.user='';persist();toolbar();goHome();break;
 case 'place':pickCity();break;
 case 'city':state.radius=Number($('#radius').value);state.city=id;persist();toolbar();goHome();render();break;
 case 'match':query.value=listings[id].title;browse(-1,query.value);break;
 case 'category':if(category===id)browse(-1,'',false);else browse(id);break;
 case 'more':browse();break;
 case 'clear':browse(-1,'',false);break;
 case 'find':browse(-1,'',false);break;
 case 'prev':case 'next':slide(track,action==='prev'?-1:1);break;
 case 'backCat':case 'nextCat':slide(rail,action==='backCat'?-1:1);break;
 case 'route':how(key);break;
 case 'guide':goHome();$('#guide').scrollIntoView();break;
 case 'save':saveProvider(button,id);break;
 }
});
toolbar();render();how('direct');

document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]')&&!page.hidden)goHome()});
const params=new URLSearchParams(location.search);
const routes={menu:'menu',provider:'welcome',post:'post',activity:'requests',messages:'messages',login:'login',saved:'saved'};
function route(action){
 const to=new URLSearchParams({view:routes[action]});
 if(action==='post'){if(query.value)to.set('title',query.value);if(category>=0)to.set('cat',category)}
 if(params.get('review'))to.set('review',params.get('review'));
 location.assign('app.html?'+to);
}
const incoming=params.get('action');
if(Object.hasOwn(routes,incoming))location.replace('app.html?view='+routes[incoming]+(params.has('review')?'&review='+encodeURIComponent(params.get('review')):''));
else if(incoming==='all')browse();
else if(serviceTerms.includes(Number(params.get('category'))))browse(serviceTerms.indexOf(Number(params.get('category'))));
