'use strict';
const simple=body=>'<div class="simple">'+body+'</div>';
const modeButtons=()=>tabs([['Customer',url('menu',0,'customer')],['Provider',url('menu',0,'provider')],['Support',url('menu',0,'staff')]],staff?2:pro?1:0);
const authLink=()=>home.user?act('logout','Log out','soft','LogOut'):link('login','Log in or sign up',0,'blue','UserRound');
handlers.logout=()=>{home.user='';commit('login')};
pages.menu=()=>show('MySkillLink',simple(modeButtons()+'<nav class="menulist">'+navList()+'</nav>'+authLink()+link('help','Help center')),a('index.html','Home','soft'));
pages.dashboard=()=>show('Hi, '+who(me).split(' ')[0],split(
 box('Recent orders',list(myJobs().filter(orderFor).slice(0,3),jobLine)+link('orders','All orders','','inline'))+
 box(pro?'Open requests':'My requests',list((pro?db.requests.filter(r=>!r.fields.assigned):myRequests()).slice(0,3),requestLine)),
 box('Quick links',stack(link(pro?'browse':'post',pro?'Browse requests':'Post a request',0,'blue','Plus'),link('messages','Messages'),link('notifications','Notifications'),link('account','Your account')))+box('Account statistics',pairs([['Membership','Free plan'],['Published collections',(db.collections||[]).filter(x=>x.post_author===me).length],['All-time views',532],['Unique visitors',392],['Views in 30 days',184],['Unique in 30 days',126],['Country','United States'],['Browser','Chrome'],['Device','Mobile'],['Platform','Android'],['Referrer','Direct']])+'<small>Illustrative sample analytics</small>')));
pages.saved=()=>show('Saved providers',list(home.saved.map(i=>listings[i]).filter(Boolean),l=>line(profileURL(l.profile),face(l.post.post_author),l.name,l.title)+'<div class="bar">'+act('remove:'+l.id,'Remove','textbtn','Heart')+'</div>','Save providers using the heart on a listing.',a('index.html?action=all','Find a provider','blue')));
handlers.remove=i=>{home.saved=home.saved.filter(k=>k!==+i);commit('saved')};
pages.welcome=()=>show('Bring your skills to local customers',`<div class="feature">${art(900,'bigpic')}<div class="pile"><h2>Take work on your terms.</h2><p>List your services and send offers on nearby jobs. When a customer messages you directly, agree on the scope and send a custom order.</p>${link('signup','Become a provider',0,'blue','ArrowRight','provider')}${link('browse','Browse requests',0,'soft','Search','provider')}</div></div>`+paymentHistory(['Create your profile and set up payouts.','Publish a listing or submit an offer.','Start work once payment is confirmed.','Send proof of service for approval.']));
const loginFields=()=>field('email','Email or username','','text','required autocomplete="off" placeholder="demo@example.test"')+field('password','Password','','password','required autocomplete="new-password"');
const demoNotice=hint('Use invented details only. No credentials are saved or sent.','ShieldCheck');
function signedIn(){
 home.user=who(me);
 const ref=profiles.find(p=>slug(p)===params.get('review'));
 if(ref){if(save())location.assign(profileURL(ref)+'#review')}
 else commit(pro?'browse':'dashboard');
}
pages.login=()=>{
 show('Log in',simple(box('',form(demoNotice+loginFields(),'Log in to demo',link('forgot','Forgot password?',0,'inline')))+act('demo','Continue as demo '+role,'soft')+link('signup','Create an account')+swap('login',pro?'Customer login':'Provider login',0,pro?'customer':'provider')));
 const login=()=>authFlags.enabled&&!authFlags.trust?go('challenge'):signedIn();bind(login);handlers.demo=login;
};
pages.forgot=()=>{show('Reset your password',simple(box('',form(demoNotice+field('email','Email address','','email','required autocomplete="off"'),'Preview reset email'))+link('login','Back to login')));bind(()=>go('verify',0,role,{reset:1}))};
pages.account=()=>show('Account',split(box('',authorLine(me)+list([['editProfile','Personal information','UserRound'],['preferences','Notification preferences','Bell'],['feed','Newsfeed','MessagesSquare'],['collections','Collections','Bookmark'],['articles','Blog','FileCheck2'],['security','Security & privacy','ShieldCheck'],...pro?[['plan','Membership','BadgeCheck'],['stripe','Stripe Connect','CircleDollarSign'],['stats','Statistics','SlidersHorizontal']]:[],['help','Help center','MessageCircle']],([v,k,s])=>line(url(v),symbol(s),k,''))),box('Preview account',modeButtons()+authLink())));
pages.preferences=()=>{
 show('Notification preferences',box('Email notifications',form(['Messages','Offers','Orders','Disputes'].map(k=>check(k,k,db.prefs[role]?.[k]??true)).join('')+hint('These choices are stored for the preview only.'),'Save changes')));
 bind(d=>{db.prefs[role]=Object.fromEntries(['Messages','Offers','Orders','Disputes'].map(k=>[k,!!d[k]]));commit('account')});
};
pages.plan=()=>show('Your membership',box('Free plan',stack('<strong class="amount">$0</strong><p>Publish service listings, browse requests and send orders.</p>',badge('active'),link('configure','Manage plan'),link('stripe','Set up payouts'))));
pages.configure=()=>show('Choose a plan',box('Free plan',hint('The free plan is the only plan in this preview.')+link('editProfile','Continue with free plan',0,'blue')));
pages.stripe=()=>show('Payout account',box('Stripe Connect',stack(badge(db.connected?'connected':'setup required'),hint('Stripe is simulated. No financial details are collected.'),db.connected?link('wallet','View wallet'):link('connect','Start setup',0,'blue'),link('connect','Preview onboarding'),link('listing','Create a listing'))));
pages.connect=()=>{
 show('Connect Stripe',box('Demo payout setup',form(hint('This replaces the external Stripe onboarding step. Use the sample account.')+pairs([['Account',who(P)],['Currency','USD'],['Bank','Demo checking · 6789']])+check('accept','Use the sample account'),'Complete setup')));
 bind(d=>{if(!d.accept)throw Error('Select the sample account to continue.');db.connected=true;commit('stripe')});
};
pages.stats=()=>{
 const r=byId(myRequests(),id);
 const s=r||byId(myServices(),id)||myServices()[0];
 show(r?'Request statistics':'Listing statistics',split(box(s.fields.title,(r?link('request','View request',id):art(s.fields._thumbnail_id,'bigpic')+a(serviceURL(s),'Open listing','inline')))+box('All time',pairs([['Views',532],['Unique visitors',392]])),box('Last 30 days',pairs([['Views',184],['Unique visitors',126],['Top device','Mobile'],['Browser','Chrome'],['Platform','Android'],['Top country','United States'],['Referrer','Direct']])+hint('Example analytics. No tracking is installed.','SlidersHorizontal'))),'',r?back('requests','My requests'):back('listings','My listings'));
};
pages.promote=()=>show(reqBy(id)?'Promote request':'Promote listing',box(reqBy(id)?.fields.title||byId(services,id)?.fields.title||'Service listing',hint('There are no paid promotion plans configured in the preview.')+(reqBy(id)?link('requests','My requests'):link('listings','My listings'))));
pages.messages=()=>{
 const query=(params.get('q')||'').trim().toLowerCase();
 const users=[...new Set([...home.messages].reverse().filter(m=>pro?chatProvider(m)===P:(m.customer??C)===C).map(m=>pro?m.customer??C:chatProvider(m)).concat([pro?C:P]))].filter(u=>personBy(u)&&!chatState(home,pro?P:u,pro?u:C)['left'+me]&&who(u).toLowerCase().includes(query));
 const cases=db.disputes.filter(d=>mine(caseJob(d))&&d.fields.title.toLowerCase().includes(query));
 show('Messages',searchStrip(field('q','Search inbox',params.get('q'),'search','placeholder="Name or dispute"'))+box('Conversations',list(users,u=>{
  const p=pro?P:u,c=pro?u:C,t=chatState(home,p,c);
  const last=chatMessages(home,p,c).slice(t['from'+me]??0).filter(m=>!m['hidden'+me]).at(-1);
  return line(pro?url('chat',u):inboxURL(u),face(u),who(u),last?.removed?'Deleted message':last?.content||last?.text||(last?.image?'Photo':'Start a conversation'));
 }))+box('You & support',list(cases,d=>line(url('case',d.ID),symbol('ShieldCheck'),'Dispute #'+d.ID,d.fields.title))),pro?link('quote','Send custom order',0,'blue','Send'):a('index.html?action=all','Find a provider','soft'));
};
pages.chat=()=>{
 if(!pro||!db.customers.some(p=>p.post_author===id))return restricted();
 show(who(id),box('',link('customer','View profile',id,'inline')+'<div id="thread"></div>'+form(chatInput,'Send demo message','<small role="status">Demo messages stay in this browser.</small>')),link('quote','Send custom order',400+id,'blue','Plus'),back('messages','Messages'));
 if(typeof document.createElement==='function')mountThread(home,P,id,P,$('#thread'),$('#edit'));
};
pages.notifications=()=>show('Notifications',list(db.alerts.filter(n=>n.role===role),n=>line(url(n.view,n.id),symbol('Bell'),n.title,n.read?'Read':'New')),act('read','Mark all read','soft','CheckCheck'));
handlers.read=()=>{db.alerts.filter(n=>n.role===role).forEach(n=>n.read=true);commit(view)};
pages.help=()=>show('How can we help?',box('Customer help',stack(a('index.html#guide','How hiring works','inline'),link('orders','Track an order'),link('disputes','Review a dispute'),link('messages','Contact support about a case')))+box('Provider help',stack(swap('welcome','How to get started',0,'provider'),swap('stripe','Set up payouts',0,'provider'),swap('wallet','Check payments',0,'provider'))));
pages.terms=()=>show('Terms of service',box('Template preview','<p>The WordPress owner’s approved terms belong here. This preview uses fictional listings and local records. It cannot accept payments, create a live account or send messages.</p>'+link('help','Help center')));
pages.restricted=restricted;
pages.missing=missing;
pages.customer=()=>{
 const p=db.customers.find(p=>p.post_author===id);
 if(!p)return missing();
 const items=reviewsFor(p);
 show(p.fields['voxel:name'],split(box('About',authorLine(id)+'<p>'+esc(p.fields.description||'Customer in '+p.fields.location.address)+'</p>')+
 box('Reviews',list(items,r=>'<p>'+esc(r.content)+'</p>','No reviews yet.')),
 box('Contact',pro?stack(link('chat','Message customer',id,'blue','MessageCircle'),link('quote','Send a custom order',400+id)):id===C?link('editProfile','Edit profile'):link('help','Help center')))+box('Posted requests',list(db.requests.filter(r=>r.post_author===id&&!r.fields.assigned),requestLine)));
};
pages.feed=()=>{
 const posts=db.feed;
 show('Newsfeed',split(box('Share an update',form(area('content','What’s new?','','required'),'Post update'))+list(posts,n=>box('',authorLine(n.user_id)+'<p class="bodycopy">'+esc(n.content)+'</p>'),'No updates yet.'),box('From MySkillLink',link('article','Preparing for your service visit',0,'inline'))));
 bind(d=>{posts.unshift({user_id:me,content:d.content,created_at:stamp()});commit('feed')});
};
pages.articles=()=>show('Blog',line(url('article'),art(900),'Preparing for your service visit','MySkillLink · Customer tips'));
pages.article=()=>show('Preparing for your service visit',split(art(900,'bigpic')+box('Before the visit','<p>Send the provider the model number and a photo of the issue. Confirm who will bring any parts and what’s included in the agreed price.</p><p>Once the job is done, compare the submitted proof with your order before confirming completion.</p>'),box('MySkillLink',link('post','Post a request',0,'blue'))),'',back('articles','Blog'));
pages.collections=()=>show('Collections',list((db.collections||[]).filter(o=>o.post_author===me),o=>line(url('collection',o.ID),symbol('Bookmark'),o.fields.title,o.fields.description)),link('collection','New collection',0,'blue','Plus'));
pages.collection=()=>{
 const items=db.collections??=[],o=byId(items,id);
 if(o&&o.post_author!==me)return restricted();
 if(!o&&items.filter(x=>x.post_author===me).length>=10)return show('Collections',hint('You have reached the limit of 10 collections.')+link('collections','Manage collections'));
 show(o?'Edit collection':'New collection',box('',form(field('title','Name',o?.fields.title)+area('description','Description',o?.fields.description)+hint('The original collection points to a retired vehicle catalog. This preview saves the name and description.','Bookmark'),'Save collection')),'',back('collections','Collections'));
 bind(d=>{if(o)Object.assign(o.fields,d);else items.unshift(doc('collection',nextId(),me,{...d,items:[]}));commit('collections')});
};

const legacyAppliance=doc('appliancerequests',6801,C,{title:'Washer stops during rinse',gallery:[1101],number:140,description:'The washer fills but stops at the rinse cycle.',taxonomy:[2965],location:locations[1],offers:[],switcher:false,'accepted-offer':[]});
const applianceTerms=['Refrigerator','Freezer','Washer','Dryer','Oven','Stove','Dishwasher','Microwave','Other appliance'];
pages.appliances=()=>{
 const f=legacyAppliance.fields;
 const q=params.get('q')||'',term=params.get('term')||'',city=params.get('city')||'',max=params.get('budget')||'';
 const result=(!term||f.taxonomy.includes(+term))&&(!city||near(f.location,+city))&&(!max||f.number<=+max)&&f.title.toLowerCase().includes(q.toLowerCase());
 show('Appliance requests',hint('Older appliance archive. New requests use the main marketplace form.')+searchStrip(field('q','Search',q,'search','')+select('term','Category',[['','All'],...applianceTerms.map((s,i)=>[2963+i,s])],term,'')+select('city','Location',[['','All'],...cities.map((s,i)=>[i,s])],city,'')+field('budget','Budget ($)',max,'number','min="0"'))+'<div id="geo"></div>'+(result?line(url('appliance'),art(1101),f.title,f.location.address,money(f.number)):empty('No matching requests.')),link('post','Post a request',0,'blue','Plus','customer'));
 if(typeof document.createElement==='function')bindMap($('#geo'),result?[{title:f.title,address:f.location.address,href:url('appliance')}]:[]);
};
pages.appliance=()=>{
 const f=legacyAppliance.fields;
 show(f.title,split(box('Job details',art(f.gallery[0],'bigpic')+'<p>'+esc(f.description)+'</p>'+pairs([['Budget',money(f.number)],['Category',applianceTerms[f.taxonomy[0]-2963]],['Location',f.location.address],['Urgent',f.switcher?'Yes':'No'],['Offers',f.offers.length]])),box('Requested by',authorLine(C)+link('customer','View customer profile',C)+link('chat','Message customer',C))),'',back('appliances','Appliance requests'));
};
pages.payoutRequest=()=>{
 if(!staff)return restricted();
 const record=doc('payoutconfirmation',10801,P,{url:url('job',6023)});
 show('Payout request',box('Submitted by',authorLine(record.post_author)+a(record.fields.url,'Order link','inline','ArrowUpRight')+hint('An earlier payout confirmation record. The current payout flow uses proof and customer approval.')),'',back('payouts','Payouts'));
};

