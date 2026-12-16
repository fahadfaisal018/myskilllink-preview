'use strict';
const mine=o=>staff||(pro?o.post_author===P:receiver(o)===C);
const myJobs=()=>db.jobs.filter(mine);
const jobLine=o=>{
 const t=orderFor(o),user=pro?receiver(o):o.post_author;
 return line(url('job',o.ID),face(user),o.fields.title,who(user)+(t?' · #'+t.id:''),'<b>'+money(amount(o))+'</b>'+badge(stateOf(o)));
};
function proposals(custom){
 const sort=params.get('sort')||'latest',status=params.get('status')||'';
 const jobs=myJobs().filter(o=>isQuote(o)===custom&&(!status||stateOf(o)===status));
 if(custom&&sort==='alphabetical')jobs.sort((a,b)=>b.fields.title.localeCompare(a.fields.title));
 if(custom&&sort==='random')for(let i=jobs.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[jobs[i],jobs[j]]=[jobs[j],jobs[i]]}
 const filters=searchStrip(select('status','Status',[['','Any status'],...['submitted','accepted','rejected','in-progress','awaiting-approval','completed','disputed-by-customer','disputed-by-service-provider','completed-by-admin','cancelled','cancelled-by-admin'].map(s=>[s,titleCase(s)])],status,'')+(custom?select('sort','Order by',[['latest','Latest'],['alphabetical','Alphabetical'],['random','Random']],sort):''));
 show(custom?'Custom orders':'Offers','<p>'+(pro?'Sent by you':'Received from providers')+'</p>'+filters+filtered([['All',()=>true],['Submitted',x=>stateOf(x)==='submitted'],['Accepted',x=>!!orderFor(x)&&!stateOf(x).startsWith('completed')&&!stateOf(x).startsWith('cancelled')],['Completed',x=>stateOf(x).startsWith('completed')],['Closed',x=>stateOf(x).startsWith('cancelled')||stateOf(x)==='rejected']],jobs,jobLine),pro?(custom?link('quote','New custom order',0,'blue','Plus'):link('browse','Browse requests',0,'blue')):link('post','Post a request',0,'blue'));
}
pages.offers=()=>proposals(false);
pages.custom=()=>proposals(true);
const searchStrip=fields=>'<form class="lookup" action="app.html"><input type="hidden" name="view" value="'+esc(view)+'"><input type="hidden" name="role" value="'+role+'">'+fields+'<button class="blue">Apply</button></form>';
pages.orders=()=>{
 const query=params.get('q')||'',type=params.get('type')||'';
 const rows=myJobs().filter(o=>orderFor(o)&&(!type||type===o.fields.product.product_type)&&[o.fields.title,who(o.post_author),who(receiver(o)),'#'+orderFor(o).id].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 show('Orders',searchStrip(field('q','Search orders',query,'search','placeholder="Order number or title"')+select('type','Product type',[['','All products'],['offers','Offers'],['customquote','Custom orders']],type,''))+filtered([['All',()=>true],['In progress',o=>stateOf(o)==='in-progress'],['Awaiting approval',o=>stateOf(o)==='awaiting-approval'],['Disputed',o=>stateOf(o).startsWith('disputed')],['Completed',o=>stateOf(o).startsWith('completed')],['Cancelled',o=>stateOf(o).startsWith('cancelled')]],rows,jobLine));
};
const deadline=days=>new Date(Date.now()+Number(days)*86400000).toISOString().slice(0,10);
const paymentHistory=items=>'<ol class="history">'+items.map(s=>'<li>'+icon('Check')+esc(s)+'</li>').join('')+'</ol>';
const detailsOf=o=>{
 const f=o.fields,r=reqBy(f.request?.[0]);
 return box(isQuote(o)?'Order requirements':'Offer details',`<p class="bodycopy">${esc(f.description)}</p>`+pairs([['Provider',who(o.post_author)],['Customer',who(receiver(o))],['Location',f.location?.address],['Agreed total',money(amount(o))]])+(r?link('request',r.fields.title,r.ID,'inline','ClipboardList'):''));
};
const showProof=p=>box('Proof of service','<b>'+esc(p.fields.title)+'</b><p class="bodycopy">'+esc(p.fields.description)+'</p>'+gallery(p.fields.gallery));
const actionable=o=>o&&mine(o)&&!staff&&orderFor(o)&&['held','disputed'].includes(orderFor(o).transfer)&&!stateOf(o).startsWith('cancelled');
const canBuy=o=>o&&!pro&&!staff&&mine(o)&&!orderFor(o)&&stateOf(o)==='submitted'&&!reqBy(o.fields.request?.[0])?.fields.assigned;
const participant=(u,v)=>{
 const user=personBy(u),rv=reviewsFor(user);
 return line(v==='Provider'?profileURL(user):url('customer',u),face(u),who(u),v+' · '+(average(rv)||'0')+' ('+rv.length+' reviews)');
};
const jobBack=()=>back('job','Back to order',id);
pages.job=()=>{
 const o=jobBy(id);if(!o)return missing();
 if(!mine(o))return restricted();
 const t=orderFor(o),p=proofFor(o),d=caseFor(o),other=pro?receiver(o):o.post_author;
 let actions=[];
 if(pro&&!t&&stateOf(o)==='submitted')actions.push(link('editQuote',isQuote(o)?'Edit custom order':'Edit offer',id,'soft','Pencil'));
 if(!t&&stateOf(o)==='submitted'&&!staff)actions.push(link('withdraw',isQuote(o)?'Cancel custom order':'Cancel offer',id,'textbtn'));
 if(p)actions.push(link('proofDetail','View proof',id,'inline','Images'));
 if(canBuy(o))actions.push(link('checkout','Review & pay',id,'blue','ShieldCheck'));
 if(!t&&pro&&stateOf(o)==='submitted')actions.push(hint('Waiting for the customer to review and pay.','Clock'));
 if(actionable(o)){
  if(pro&&stateOf(o)==='in-progress')actions.push(link('proof','Submit proof of service',id,'blue','Images'));
  if(!pro)actions.push(link('confirm','Confirm completion',id,'blue','Check'));
  if(!d)actions.push(link('dispute','Open a dispute',id,'soft','ShieldCheck'));
  actions.push(link('cancel','Cancel order',id,'textbtn'));
 }
 if(d)actions.push(link('case','View dispute #'+d.ID,d.ID,'soft','ShieldCheck'));
 if(t?.transfer==='held'&&stateOf(o)==='cancelled')actions.push(hint('Support will review this cancellation. The payout is on hold.'));
 if(t?.transfer==='disputed')actions.push(hint('Payout paused while support reviews the dispute.'));
 if(t?.transfer==='held'&&p&&stateOf(o)==='awaiting-approval')actions.push(hint('Proof submitted. Waiting for customer approval.'+(t.releaseBy?' Demo release date '+t.releaseBy+'.':''),'Clock'));
 if(t?.transfer==='held'&&!p&&stateOf(o)==='in-progress')actions.push(hint('Payment received. The provider transfer is on hold.'));
 if(t)actions.push(link('receipt','Payment details',id,'inline','FileCheck2'));
 if(!staff){
  actions.push(pro?link('chat','Message customer',other,'soft','MessageCircle'):a(inboxURL(other),'Message provider','soft','MessageCircle'));
  if(!pro){
   const profile=personBy(other),rating=average(reviewsFor(profile));
   actions.push(a(profileURL(profile)+'#reviews',rating?rating+' · Profile & reviews':'Profile & reviews','inline','Star'));
   if(stateOf(o).startsWith('completed'))actions.unshift(act('review','Leave a review','blue','Star'));
   handlers.review=()=>{home.user||=who(C);if(save())location.assign(profileURL(profile)+'#review')};
  }
 }
 if(staff)actions.push(link('payout','Payout details',id));
 const backView=t?'orders':isQuote(o)?'custom':'offers';
 const cross=o.post_author===P&&receiver(o)===C&&!staff?swap('job',pro?'Preview as customer':'Preview as provider',id,pro?'customer':'provider'):'';
 show(o.fields.title,split((t?box('Order #'+t.id,paymentHistory(t.events)):'')+(p?showProof(p):'')+detailsOf(o)+box('People',participant(o.post_author,'Provider')+participant(receiver(o),'Customer'))+copyLink(isQuote(o)?'Custom order link':'Offer link'),box('',stack(authorLine(other),'<strong class="amount">'+money(amount(o))+'</strong>',...actions,cross))),badge(stateOf(o)),back(staff?'payouts':backView,staff?'Payouts':t?'Orders':isQuote(o)?'Custom orders':'Offers'));
};
pages.checkout=()=>{
 const o=jobBy(id);if(!canBuy(o))return restricted();
 const r=reqBy(o.fields.request?.[0]);
 show('Review & pay',split(detailsOf(o)+box('Payment method',hint('Demo card ending in 4242. No charge will be made.','CircleDollarSign')),box('Order summary',stack(pairs([['Service',money(amount(o))],['Total (USD)',money(amount(o))]]),hint(r?'Payment assigns the job to this provider and closes other offers.':'The provider payout is held until completion.'),act('fund','Pay '+money(amount(o))+' in demo','blue','ShieldCheck')))),'',jobBack());
 handlers.fund=()=>{if(!canBuy(o))return;assign(o);commit('paid',id)};
};
pages.paid=()=>{
 const o=jobBy(id);if(!o||!mine(o)||!orderFor(o))return missing();
 show('Payment received',box('Order #'+orderFor(o).id,stack(hint('Your demo payment of '+money(amount(o))+' is on hold. The provider can now begin work.','CircleCheck'),link('job','View order',id,'blue'),link('receipt','View receipt',id))));
};
pages.receipt=()=>{
 const o=jobBy(id);if(!o||!mine(o)||!orderFor(o))return missing();
 const t=orderFor(o);
 show('Receipt #'+t.id,split(detailsOf(o),box('Payment',pairs([['Method','Demo card · 4242'],['Amount paid',money(t.total)],['Transfer',titleCase(t.transfer)],['Refund',t.refund!=null?money(t.refund):t.transfer==='refunded'?money(t.total):null]])+hint('Sample receipt. No money moved.'))),'',jobBack());
};
pages.proof=()=>{
 const o=jobBy(id);if(!pro||!actionable(o)||stateOf(o)!=='in-progress')return restricted();
 show('Submit proof of service',split(box('',form(area('description','What did you complete?')+upload('gallery','Work photos (required)')+check('sample','Use the demo work photo')+gallery([1000]),'Submit for approval')),detailsOf(o)),'',jobBack());
 bind(async(d,data)=>{
  const photos=await attachments(data,'gallery',d.sample?[1000]:[]);
  if(!photos.length)throw Error('Add at least one photo or choose the sample.');
  const proof=doc('proofofservices',nextId(),P,{title:o.fields.title+' - '+stamp().slice(0,10),description:d.description,gallery:photos,'related-order':[id]});
  db.proofs.push(proof);if(isQuote(o))o.fields.proof=[proof.ID];
  o.fields.status=['awaiting-approval'];orderFor(o).events.push('Proof submitted');orderFor(o).releaseBy=deadline(db.settings.release);
  notify('customer','Review the completed work','job',id);commit('job',id);
 });
};
function decision(cancel){
 const o=jobBy(id);if(!actionable(o)||(pro&&!cancel))return restricted();
 const proof=proofFor(o);
 const copy=cancel?(pro?'Cancelling refunds the customer in full.':'The payment will stay on hold for staff review.'):'Confirm only if the agreed work is complete. This will release the provider payout and close any dispute.';
 show(cancel?'Cancel order?':'Confirm completion?',split((proof?showProof(proof):'')+detailsOf(o),box('Order #'+orderFor(o).id,stack(hint(copy),act('decide',cancel?'Cancel this order':'Confirm & release payout',cancel?'danger':'blue'),link('job','Go back',id)))),'',jobBack());
 handlers.decide=()=>{
  if(cancel)settle(o,pro?'refunded':'held','cancelled',pro?'Provider cancelled. Customer refunded in full.':'Customer cancelled. Payment held for review.');
  else settle(o,'released','completed','Customer confirmed completion. Payout released.');
  commit('job',id);
 };
}
pages.confirm=()=>decision(false);
pages.cancel=()=>decision(true);

pages.proofDetail=()=>{
 const o=jobBy(id),p=o&&proofFor(o);if(!p||!mine(o))return restricted();
 show('Proof of service',split(showProof(p),box('Related order',stack(link('job',o.fields.title,id,'inline'),authorLine(o.post_author),pro?link('chat','Message customer',receiver(o)):a(inboxURL(o.post_author),'Message provider','soft')))),'',jobBack());
};
const editable=o=>o&&mine(o)&&!staff&&!orderFor(o)&&stateOf(o)==='submitted';
pages.editQuote=()=>{
 const o=jobBy(id);if(!pro||!editable(o))return restricted();
 const f=o.fields,custom=isQuote(o);
 show(custom?'Edit custom order':'Edit offer',split(box('',form(field('title',custom?'Order title':'Offer title',f.title)+amountInput('price','Price ($)',amount(o))+(custom?'':place(f.location))+area('description',custom?'Order requirements':'Offer details',f.description),'Save changes')),box('Sent to',authorLine(receiver(o)))),'',jobBack());
 bind(d=>{f.title=d.title;f.description=d.description;f.product=priceField(d.price,custom);if(!custom)f.location=locations[d.location];notify('customer','Updated · '+d.title,'job',id);commit('job',id)});
};
pages.withdraw=()=>{
 const o=jobBy(id);if(!editable(o))return restricted();
 show(isQuote(o)?'Cancel custom order?':'Cancel offer?',split(detailsOf(o),box('No payment received',stack(hint('This proposal will no longer be available for payment.'),act('withdraw','Confirm cancellation','danger'),link('job','Keep proposal',id)))),'',jobBack());
 handlers.withdraw=()=>{o.fields.status=['cancelled'];notify(pro?'customer':'provider','Cancelled · '+o.fields.title,'job',id);commit('job',id)};
};

