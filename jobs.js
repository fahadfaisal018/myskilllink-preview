'use strict';
const catOf=r=>requestTerms.indexOf(r.fields.taxonomy[0]);
const requestLine=r=>line(url('request',r.ID),art(r.fields.gallery[0]||1100+catOf(r)),r.fields.title,[r.fields.location.address,categories[catOf(r)],who(r.post_author),r.fields.offers.length+' offers'].join(' · '),'<b>'+money(r.fields.number)+'</b>'+badge(r.fields.switcher&&!r.fields.assigned?'urgent':stateOf(r)));
const reqSummary=r=>box('Job details',`<p class="bodycopy">${esc(r.fields.description)}</p>`+(r.fields.gallery.length===1?art(r.fields.gallery[0],'bigpic'):gallery(r.fields.gallery))+pairs([['Category',r.fields.taxonomy.map(key=>categories[requestTerms.indexOf(key)]).join(', ')],['Location',r.fields.location.address],['Distance',milesFromCity(r.fields.location)],['Budget',money(r.fields.number)],['Customer has parts',r.fields.select||'Unspecified'],['Urgent',r.fields.switcher?'Yes':'No']]));
const myRequests=()=>db.requests.filter(r=>r.post_author===C);
const myServices=()=>services.filter(p=>p.post_author===P);
pages.browse=()=>{
 const q=params.get('q')||'',cat=params.get('cat')??'',city=params.get('city')??'',urgent=params.has('urgent');
 const filters=params.getAll('other').map(Number);
 if(cat!=='')filters.push(+cat);
 const radius=Number(params.get('radius')??10),budget=params.get('budget')||'';
 const rows=db.requests.filter(r=>!r.fields.assigned&&(!budget||r.fields.number<=+budget)&&(!filters.length||filters.some(n=>r.fields.taxonomy.includes(requestTerms[n])))&&(!city||near(r.fields.location,+city,radius))&&(!urgent||r.fields.switcher)&&[r.fields.title,r.fields.description,categories[catOf(r)]].join(' ').toLowerCase().includes(q.trim().toLowerCase()));
 show('Browse requests',`<form class="searchbar" action="app.html"><input type="hidden" name="view" value="browse"><input type="hidden" name="role" value="provider">
 ${field('q','Search jobs',q,'search','placeholder="What can you fix?"')}${select('cat','Category',[['','All categories'],...categories.map((x,i)=>[i,x])],cat,'')}${select('city','Area',[['','All locations'],...cities.map((x,i)=>[i,x])],city,'')}${check('urgent','Urgent',urgent)}<button class="blue">Search</button>
 <details class="moreFilters" ${budget||params.has('other')?'open':''}><summary>Budget, distance & more categories</summary>
 ${duo(field('budget','Maximum budget ($)',budget,'number','min="0" max="1000" step="1" placeholder="Any"'),field('radius','Distance from area (mi)',radius,'number','min="0" max="100" step="1"'))}
 <fieldset><legend>Also match these categories</legend><div class="cols">${categories.map((v,i)=>check('other',v,params.getAll('other').includes(String(i))).replace('type="checkbox"','value="'+i+'" type="checkbox"')).join('')}</div></fieldset></details></form>`+
 `<div class="row"><h2>${rows.length} open ${rows.length===1?'job':'jobs'}</h2>${link('browse','Clear filters','','inline')}</div>`+
 '<div id="geo"></div>'+list(rows,requestLine,'No matching jobs. Try another area.',link('browse','All requests')),link('listing','New listing',0,'blue','Plus'));
 if(typeof document.createElement==='function')bindMap($('#geo'),rows.map(r=>({title:r.fields.title,address:r.fields.location.address,href:url('request',r.ID)})));
};
pages.requests=()=>show('My requests',filtered([['All',()=>true],['Posted',x=>!x.fields.assigned],['Assigned',x=>stateOf(x)==='assigned'],['Completed',x=>stateOf(x)==='completed']],myRequests(),requestLine),link('post','Post a request',0,'blue','Plus'));
pages.request=()=>{
 const r=reqBy(id);if(!r)return missing();
 const f=r.fields,offers=f.offers.map(jobBy),mine=offers.find(o=>o.post_author===P&&stateOf(o)!=='cancelled'),selected=jobBy(f['accepted-offer'][0]);
 let tools=authorLine(r.post_author)+'<small>'+esc(average(reviewsFor(personBy(r.post_author)))||'0')+' · '+reviewsFor(personBy(r.post_author)).length+' reviews</small>'+link('customer','View customer profile',r.post_author,'inline');
 if(pro){
  tools+=mine?link('job','View your offer',mine.ID,'blue'):!f.assigned?link('offer','Submit offer',id,'blue','Send'):hint('This job has been assigned.');
  tools+=link('chat','Message customer',r.post_author,'soft','MessageCircle');
 }else if(r.post_author===C){
  tools+=link('stats','Request statistics',id,'inline')+link('promote','Promote request',id,'inline');tools+=selected?link('job','View selected offer',selected.ID,'blue'):link('post','Edit request',id,'soft','Pencil');
 }else tools+=hint('You’re viewing another customer’s public request.');
 const compare=!pro&&r.post_author===C?box('Offers received',list(offers,jobLine,'No offers yet. You can preview this request as a provider.')):'';
 show(f.title,split(compare+reqSummary(r)+copyLink('Share request'),box('',stack(tools,swap('request',pro?'Preview as customer':'Preview as provider',id,pro?'customer':'provider')))),badge(stateOf(r)),back(pro?'browse':'requests',pro?'Browse requests':'My requests'));
};
pages.post=()=>{
 const r=reqBy(id);
 if(id&&(!r||r.fields.assigned||r.post_author!==C))return restricted();
 const f=db.drafts['request'+id]||r?.fields||{};
 const chosen=f.taxonomy||[requestTerms[params.get('cat')??-1]];
 show(id?'Edit request':'Post a request',split(box('',form(
 field('title','Job title',f.title??params.get('title'),'text','required maxlength="100" placeholder="Replace front brake pads"')+
 field('number','Budget ($)',f.number,'number','required min="0" max="100000" step=".01"')+
 '<fieldset><legend>Categories</legend><div class="cols">'+requestLabels.map((v,i)=>check('cat'+i,v,chosen.includes(requestTerms[i]))).join('')+'</div></fieldset>'+
 duo(place(f.location),select('parts','Do you have parts?',[['','Not sure yet'],['Yes','Yes'],['No','No']],f.select,''))+
 area('description','Describe the work',f.description,'placeholder="Include the make, model and what went wrong."')+
 gallery(f.gallery)+upload('gallery','Photos (up to 10)')+check('urgent','I need help urgently',f.switcher),'Review request')),
 box('What happens next?',stack('<p>Local providers can ask questions and send you offers. Compare their prices, parts and scope before you choose.</p>',hint('Posting a request doesn’t charge you.')))), '',back('requests','My requests'));
 bind(async(d,data)=>{
  const taxonomy=requestTerms.filter((t,i)=>d['cat'+i]);if(!taxonomy.length)throw Error('Choose at least one category.');
  db.drafts['request'+id]={...f,title:d.title,number:+d.number,select:d.parts,gallery:await attachments(data,'gallery',f.gallery),description:d.description,taxonomy,location:locations[d.location],switcher:!!d.urgent,status:['posted'],assigned:false,offers:f.offers||[],'accepted-offer':[]};
  commit('reviewRequest',id);
 });
};
pages.reviewRequest=()=>{
 const f=db.drafts['request'+id];
 if(!f)return pages.requests();
 show('Review your request',split(reqSummary({fields:f}),box(f.title,stack(hint('Your description and photos will be visible to providers.'),act('post',id?'Save changes':'Post request'),link('post','Edit request',id)))));
 handlers.post=()=>{
  const r=reqBy(id)||doc('cartruckrequests',nextId(),C,f);
  if(r.fields.assigned)return restricted();
  r.fields=f;if(!id)db.requests.unshift(r);
  delete db.drafts['request'+id];notify('provider','New work request · '+f.title,'request',r.ID);commit('request',r.ID);
 };
};
pages.listings=()=>show('My listings',list(myServices(),s=>line(serviceURL(s),art(s.fields._thumbnail_id),s.fields.title,s.fields.location.address,badge('published'))+`<div class="bar">${link('listing','Edit listing',s.ID,'inline','Pencil')}${link('stats','Statistics',s.ID,'inline')}${link('promote','Promote',s.ID,'inline')}${link('qr','Share QR',s.ID,'inline','Share')}</div>`)+(db.drafts.listing0||home.provider?.fields?link('listing','Continue draft'):'')+link('plan','View membership plan'),link('listing','New listing',0,'blue','Plus'));
pages.listing=()=>{
 const original=byId(services,id);
 if(id&&original?.post_author!==P)return restricted();
 const f=db.drafts['listing'+id]||original?.fields||home.provider?.fields||{};
 const step=Number(params.get('step'))||1;
 const fields=[
 field('title','Service title',f.title,'text','required maxlength="100"')+'<fieldset><legend>Service categories</legend><div class="cols">'+categories.map((v,i)=>check('cat'+i,v,f.taxonomy?.includes(serviceTerms[i]))).join('')+'</div></fieldset>'+place(f.location)+duo(select('parts','Parts provided?',[['Yes','Yes'],['No','No']],f.select),select('rate','Rate',[['Hourly Rate','Hourly Rate'],['Flat Rate','Flat Rate']],f['select-2'])),
 area('description','Service details',f.description,'required')+field('text','Experience',f.text,'text','required maxlength="140" placeholder="8 years"'),
 gallery(f._thumbnail_id?[f._thumbnail_id]:[])+upload('cover','Featured image (up to 2 MB)','image/*',false)+gallery(f.gallery)+upload('gallery','Gallery (up to 10 photos)')+hint('Leave existing photos unchanged or choose new files. An example photo is used for an empty listing.','Images')
 ];
 if(step>1&&!db.drafts['listing'+id])return pages.listings();
 show(id?'Edit listing':'New listing',split(box(['General','Service details','Photos'][step-1],form(fields[step-1],step===3?(id?'Save changes':'Publish listing'):'Continue',step>1?a(url(view,id,role,{step:step-1}),'Previous step','inline'):'')),box('Step '+step+' of 3','<progress max="3" value="'+step+'"></progress><p>Your listing leads to a conversation. Agree on a price in an offer or custom order.</p>')),'',back('listings','My listings'));
 bind(async(d,data)=>{
  if(step===1){
   const taxonomy=serviceTerms.filter((x,i)=>d['cat'+i]);if(!taxonomy.length)throw Error('Choose a category.');
   Object.assign(f,{title:d.title,taxonomy,location:locations[d.location],select:d.parts,'select-2':d.rate});
  }else if(step===2)Object.assign(f,{description:d.description,text:d.text});
  else{
   const cover=(await attachments(data,'cover',[],1))[0]||f._thumbnail_id||900+serviceTerms.indexOf(f.taxonomy[0]);
   const images=await attachments(data,'gallery',f.gallery);
   Object.assign(f,{_thumbnail_id:cover,gallery:images.length?images:[cover]});
   const post=doc('cartruckservices',id||nextId(),P,f);
   db.services=[...db.services.filter(s=>s.ID!==post.ID),post];
   delete db.drafts['listing'+id];if(!id)home.provider='';
   if(save())location.assign(serviceURL(post));return;
  }
  db.drafts['listing'+id]=f;commit(view,id,role,{step:step+1});
 });
};
function quoteForm(custom){
 const r=custom?null:reqBy(id);
 if(!pro||(!custom&&(!r||r.fields.assigned||r.fields.offers.some(n=>jobBy(n).post_author===P&&stateOf(jobBy(n))!=='cancelled'))))return restricted();
 if(!db.connected)return show('Connect payouts',hint('Set up your payout account before sending a price.')+link('stripe','Connect Stripe'));
 const f=r?.fields;
 show(custom?'New custom order':'Submit offer',split(box('',form(
 (custom?select('profile','Send to',db.customers.map(p=>[p.ID,p.fields['voxel:name']]),id||450):hint('For '+who(r.post_author)+' · '+f.title,'ClipboardList'))+
 field('title',custom?'Order title':'Offer title',f?.title)+amountInput('price','Price ($)')+
 (custom?'':place(f.location))+area('description',custom?'Order requirements':'Offer details','','placeholder="Describe the work, parts and what is included."'),custom?'Send custom order':'Send offer')),
 r?reqSummary(r):box('Direct orders','<p>Agree on the details with the customer first. They can review this order and pay from their account.</p>')),'',custom?back('custom','Custom orders'):back('request','Request details',id));
 bind(d=>{
  const fields={title:d.title,description:d.description,product:priceField(d.price,custom),status:['submitted'],...custom?{profile:[+d.profile],proof:[]}:{request:[id],receiver:[400+r.post_author],location:locations[d.location]}};
  const job=doc(custom?'customautomobile':'automobileoffers',nextId(),P,fields);
  db.jobs.unshift(job);if(r)f.offers.push(job.ID);
  notify('customer','New '+(custom?'custom order':'offer')+' · '+d.title,'job',job.ID);
  commit('job',job.ID);
 });
}
pages.offer=()=>quoteForm(false);
pages.quote=()=>quoteForm(true);

pages.qr=()=>{
 const s=byId(myServices(),id);if(!s||!pro)return restricted();
 const addr=new URL(serviceURL(s),location.href).href;
 const code=qrcode(0,'M');code.addData(addr);code.make();
 show('Share your listing',simple(box(s.fields.title,'<div class="qr">'+code.createSvgTag(5,20)+'</div>'+a(addr,addr,'inline')+hint('The code links to the current site. Localhost addresses work only on this device.'))),'',back('listings','My listings'));
};

