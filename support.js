'use strict';
const caseJob=d=>jobBy(d.fields.order[0]);
const closed=d=>d.fields.dispute_status.includes('closed');
const evidence=d=>db.responses.filter(r=>r.fields.dispute.includes(d.ID));
const replied=d=>evidence(d).some(e=>e.post_author!==d.post_author);
const caseStatus=d=>closed(d)?(db.decisions[d.ID]?'resolved':'closed'):replied(d)?'pending':d.fields['is-customer']?'waiting for provider':'waiting for customer';
const caseLine=d=>line(url('case',d.ID),symbol('ShieldCheck'),'#'+d.ID+'  '+d.fields.title,caseJob(d).fields.title+' · '+d.fields.date,badge(caseStatus(d)));
pages.disputes=pages.cases=()=>{
 const cases=db.disputes.filter(d=>mine(caseJob(d)));
 show(staff?'Dispute center':'Disputes',filtered([['All',()=>true],['Open',d=>!closed(d)],['Resolved',closed]],cases,caseLine),'<small>'+cases.length+' disputes</small>');
};
const evidenceFields=()=>area('description','What happened?','',view==='dispute'?'required':'')+upload('gallery','Photos')+upload('file','Video evidence (MP4)','video/mp4',false);
pages.dispute=()=>{
 const o=jobBy(id);if(!actionable(o)||caseFor(o))return restricted();
 show('Open a dispute',split(box('',form(field('title','Dispute title')+'<fieldset><legend>Priority</legend><div class="cols">'+['Low','Medium','High','Urgent'].map(k=>check(k.toLowerCase(),k,k==='Medium')).join('')+'</div></fieldset>'+(pro?'<label>Provider dispute type<select disabled><option>No options configured</option></select></label>':check('refund','Request a refund'))+field('date','Date',stamp().slice(0,10),'date','')+field('url','Order link',new URL(url('job',id),location.href).href,'url','')+evidenceFields(),'Submit dispute')),detailsOf(o)+hint('The payout will be paused while support reviews this case.')),'',jobBack());
 bind(async(d,data)=>{
  const f={title:d.title,description:d.description,order:[id],dispute_status:['open'],dispute_priority:['low','medium','high','urgent'].filter(key=>d[key]),dispute_type:d.refund?['request-refund']:[],'Provider Dispute Type':[],date:d.date||stamp().slice(0,10),gallery:await attachments(data,'gallery'),'file-2':await attachments(data,'file',[],1),'is-customer':!pro,url:d.url};
  const record=doc('disputes',nextId(),me,f);db.disputes.unshift(record);
  o.fields.status=[pro?'disputed-by-service-provider':'disputed-by-customer'];
  orderFor(o).transfer='disputed';orderFor(o).replyBy=deadline(db.settings.response);orderFor(o).events.push('Dispute opened');
  notify(pro?'customer':'provider','New dispute · '+d.title,'case',record.ID);commit('case',record.ID);
 });
};
const evidenceItem=r=>`<article class="evidence"><b>${esc(who(r.post_author))}</b>${r.post_type==='disputeresponse'?'<h3>'+esc(r.fields.title)+'</h3>':''}<p class="bodycopy">${esc(r.fields.description)}</p>${gallery([...r.fields.gallery,...(r.fields.file||r.fields['file-2'])])}</article>`;
const noteThread=(d,side)=>db.notes.filter(n=>n.case===d.ID&&n.side===side).map(n=>`<div class="bubble ${n.staff===staff?'out':''}"><small>${n.staff?'MySkillLink support':titleCase(side)}</small>${esc(n.text)}</div>`).join('');
pages.case=()=>{
 const d=byId(db.disputes,id);if(!d||!mine(caseJob(d)))return restricted();
 const o=caseJob(d),t=orderFor(o),f=d.fields;
 const side=staff&&params.get('side')==='provider'?'provider':staff?'customer':role;
 const items=[d,...evidence(d)].filter(r=>staff||r.post_author===me);
 const decision=byId(db.resolutions,db.decisions[id]);
 const thread=box(staff?'Support messages':'You & support',(staff?tabs(['customer','provider'].map(k=>[titleCase(k),url('case',id,role,{side:k})]),side==='provider'?1:0):'<p>Only you and support can see this conversation.</p>')+noteThread(d,side)+(closed(d)?'<small>This case has been closed.</small>':form(area('message','Message','','required'),'Send demo message')));
 show(f.title,split(
 '<div class="info">'+a(url('job',o.ID),o.fields.title+' · Order #'+t.id,'inline')+'<small>Dispute #'+id+' · Opened '+esc(f.date)+'</small></div>'+
 box('Updates from support',hint(decision?.fields.title||'We’re reviewing the case. The provider payout is paused.','MessageCircle'))+
 box((staff?'Evidence':'Your evidence')+' ('+items.length+')',(!staff?'<p>Only you and our support team can see what you add.</p>':'')+items.map(evidenceItem).join('')+(!closed(d)&&!staff?link('evidence','Add evidence',id,'soft','Plus'):''))+thread,
 box('Case details',pairs([['Customer',who(receiver(o))],['Provider',who(o.post_author)],['Opened by',who(d.post_author)],['Priority',f.dispute_priority.map(titleCase).join(', ')||'Unspecified'],['Order link',staff?f.url:null],['Type',f.dispute_type[0]?titleCase(f.dispute_type[0]):null],['Payment',money(t.total)],['Response due',!closed(d)&&!replied(d)?t.replyBy:null]])+link('job','Order details',o.ID)+(staff?link('payout','Review payout',o.ID,'blue'):link('messages','Open in messages',0,'inline','Inbox')))),badge(caseStatus(d)),back(staff?'cases':'disputes',staff?'Dispute center':'My disputes'));
 if(!closed(d))bind(d=>{db.notes.push({case:id,side,staff,text:d.message});if(staff)notify(side,'New message from support','case',id);commit('case',id,role,{side})});
};
pages.evidence=()=>{
 const d=byId(db.disputes,id);if(!d||closed(d)||staff||!mine(caseJob(d)))return restricted();
 show('Add evidence',box(d.fields.title,form(field('title','Response title',d.fields.title)+evidenceFields(),'Send to support')),'',back('case','Dispute #'+id,id));
 bind(async(v,data)=>{
  db.responses.push(doc('disputeresponse',nextId(),me,{title:v.title,dispute:[id],description:v.description,gallery:await attachments(data,'gallery'),file:await attachments(data,'file',[],1)}));
  if(replied(d))d.fields.dispute_status=['pending'];commit('case',id);
 });
};
const transfers=()=>db.orders.filter(t=>staff||t.provider===P);
const gross=t=>t.transfer==='refunded'?0:t.total-(t.refund||0);
const fee=t=>Math.min(gross(t),Math.round((5+.03*gross(t))*100)/100);
const payoutLine=t=>line(url('payout',t.post),symbol('CircleDollarSign'),'#'+t.id+' · '+jobBy(t.post).fields.title,who(t.customer),'<b>'+money(t.total)+'</b>'+badge(t.transfer));
const fundsSummary=()=>'<div class="totals">'+['held','released','disputed'].map(k=>'<div><small>'+titleCase(k)+'</small><b>'+money(transfers().filter(t=>t.transfer===k||(k==='released'&&t.transfer==='split')).reduce((s,t)=>s+gross(t),0))+'</b></div>').join('')+'</div>';
pages.wallet=pages.admin=pages.payouts=()=>{
 if(!staff&&!pro)return restricted();
 show(staff?(view==='admin'?'Escrow overview':'Payouts'):'Wallet',fundsSummary()+(staff?hint('Review disputed payments and failed transfers before taking action.'):hint('Gross amounts before fees. This preview uses sample transactions.'))+
 filtered([['All',()=>true],...['held','disputed','released','refunded','split','failed'].map(key=>[titleCase(key),t=>t.transfer===key])],transfers(),payoutLine),staff?link('cases','Dispute center'):link('stripe',db.connected?'Payout account':'Set up payouts',0,'blue'));
};
pages.payout=()=>{
 const o=jobBy(id),t=o&&orderFor(o);if(!t||!mine(o)||(!staff&&!pro))return restricted();
 const d=caseFor(o);
 show('Payment #'+t.id,split(detailsOf(o)+box('Activity',paymentHistory(t.events)),box('Transfer details',pairs([['Total paid',money(t.total)],['Refunded',money(t.total-gross(t))],['Demo fee',money(fee(t))],['Provider share',money(gross(t)-fee(t))]])+
 (staff&&['held','disputed','failed'].includes(t.transfer)?link('resolve',t.transfer==='failed'?'Retry payout':'Review decision',id,'blue'):'')+(d?link('case','View dispute',d.ID):'')+link('job','View order',id,'inline'))),badge(t.transfer),back(staff?'payouts':'wallet',staff?'Payouts':'Wallet'));
};
pages.resolve=()=>{
 const o=jobBy(id),t=o&&orderFor(o);if(!staff||!t||!['held','disputed','failed'].includes(t.transfer))return restricted();
 const failed=t.transfer==='failed';
 show('Review payment decision',split(box('Order #'+t.id,form((failed?hint('Retry the failed demo transfer.'):select('choice','Outcome',[['','Choose an outcome'],['release','Release payout'],['refund','Full refund'],['split','Split payment']])+field('refund','Customer share for split ($)','','number','step=".01" min="0"'))+area('reason','Support update')+check('confirm','I confirm this demo decision.'),'Apply decision')),detailsOf(o)),'',back('payout','Back to payment',id));
 bind(d=>{
  if(!d.confirm)throw Error('Confirm your decision first.');
  const split=d.choice==='split',refund=d.choice==='refund';
  if(split&&!(+d.refund>0&&+d.refund<t.total))throw Error('Enter a share between zero and the full payment.');
  t.refund=refund?t.total:split?+d.refund:0;
  const label=refund?'Customer refunded in full.':split?'Payment split. Customer refunded '+money(t.refund)+'.':'Payout released.';
  settle(o,refund?'refunded':split?'split':'released',refund?'cancelled-by-admin':'completed-by-admin',label+' '+d.reason);
  commit('payout',id);
 });
};
pages.log=()=>staff?show('Payment activity',list(db.orders.flatMap(t=>t.events.map(text=>({text,t}))),e=>line(url('payout',e.t.post),symbol('Clock'),e.text,'Order #'+e.t.id))):restricted();
pages.settings=()=>{
 if(!staff)return restricted();
 show('Escrow settings',box('Review windows',form(field('release','Automatic release (days)',db.settings.release,'number','required min="1" max="90"')+field('reminder','Reminder before release (days)',db.settings.reminder??1,'number','required min="0"')+field('stale','Stale job alert (days)',db.settings.stale??14,'number','required min="0"')+hint('Preview settings only. No timers run and no emails are sent.'),'Save preview settings'))+box('Payment rules',pairs([['Products','Offers and custom orders'],['Provider cancellation','Refund'],['Customer cancellation','Staff review'],['Connect','Required']])));
 bind(d=>{Object.assign(db.settings,d);commit('admin')});
};
