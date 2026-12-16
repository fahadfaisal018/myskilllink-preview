'use strict';
const indexGroups=[
 ['Discovery','Search','customer',[
 ['index.html','Homepage'],['index.html?action=all','Search results'],['index.html?category=2806','Service category'],['service.html?id=301','Service listing'],['provider.html?name=marcus-reed','Provider profile'],['provider.html?name=marcus-reed#reviews','Reviews'],['index.html#guide','How it works'],['welcome','Become a provider'],['saved','Saved providers']]],
 ['Customer','UserRound','customer',[
 ['dashboard','Overview'],['customer','Customer profile',50],['post','Post a request'],['post','Edit request',501],['stats','Request statistics',501],['requests','My requests'],['request','Compare offers',501],['offers','Received offers'],['job','Offer details',6012],['custom','Custom orders'],['job','Order requirements',6021],['checkout','Checkout',6021],['paid','Payment received',6022],['receipt','Receipt',6022]]],
 ['Provider','Wrench','provider',[
 ['browse','Browse requests'],['request','Request details',502],['offer','Submit an offer',502],['offers','Sent offers'],['custom','Sent custom orders'],['quote','New custom order'],['editQuote','Edit offer',6012],['editQuote','Edit custom order',6021],['withdraw','Withdraw offer',6012],['listings','My listings'],['listing','Create a listing'],['listing','Edit a listing',301],['promote','Promotion'],['stats','Listing statistics'],['qr','Listing QR code',301]]],
 ['Work & payment','BriefcaseBusiness','customer',[
 ['orders','Order history'],['job','Work in progress',6022],['proof','Submit proof',6022,'provider'],['job','Review submitted proof',6023],['proofDetail','Proof details',6023],['confirm','Confirm completion',6023],['cancel','Customer cancellation',6022],['cancel','Provider cancellation',6022,'provider'],['job','Completed order',6025],['job','Cancelled order',6027],['job','Refunded order',6024]]],
 ['Disputes','ShieldCheck','customer',[
 ['disputes','Customer disputes'],['dispute','Open a dispute',6022],['dispute','Provider dispute',6022,'provider'],['case','Active dispute',3400],['case','Resolved dispute',3402],['disputes','Provider disputes',0,'provider'],['evidence','Respond with evidence',3400,'provider'],['case','Talk to support',3400,'provider']]],
 ['Messages & updates','MessageCircle','customer',[
 ['feed','Newsfeed'],['articles','Blog'],['article','Post details'],['collections','Collections'],['collection','New collection'],['notifications','Notifications'],['messages','Customer inbox'],['inbox.html?chat=u101&listing=301','Service conversation'],['messages','Provider inbox',0,'provider'],['chat','Message a customer',50,'provider'],['preferences','Email preferences'],['help','Help center'],['terms','Terms placeholder']]],
 ['Access & profile','CircleUserRound','customer',[
 ['menu','Account menu'],['signup','Customer sign up'],['signup','Provider sign up',0,'provider'],['login','Log in'],['verify','Recovery code'],['forgot','Forgot password'],['reset','Reset password'],['account','Account settings'],['editProfile','Edit profile'],['restricted','Restricted page'],['missing','Page not found']]],
 ['Registration & security','ShieldCheck','customer',[
 ['joinPlan','Signup plan',0,'provider'],['onboard','Welcome step'],['profileLocation','Profile location & bio'],['security','Security settings'],['updateEmail','Update email'],['confirmEmail','Confirm new email'],['password','Update password'],['authenticator','Authenticator'],['challenge','Two-factor login'],['backup','Backup codes'],['disable','Disable authenticator'],['privacy','Account privacy'],['deleteAccount','Account removal'],['deleteConfirm','Confirm account removal'],['privacyPolicy','Privacy policy placeholder']]],
 ['Provider account','CircleDollarSign','provider',[
 ['dashboard','Overview'],['editProfile','Provider profile settings'],['plan','Membership'],['configure','Configure plan'],['stripe','Stripe Connect'],['connect','Payout setup'],['wallet','Wallet'],['payout','Transfer details',6025]]],
 ['Earlier records','ClipboardList','provider',[
 ['appliances','Appliance archive'],['appliance','Appliance request'],['payoutRequest','Payout confirmation',0,'staff']]],
 ['Support & payouts','ClipboardList','staff',[
 ['admin','Escrow overview'],['payouts','Payouts'],['cases','Dispute center'],['case','Review evidence',3400],['payout','Disputed payment',6026],['resolve','Release, refund or split',6026],['resolve','Retry transfer',6028],['log','Activity log'],['settings','Escrow settings']]]
];
pages.screens=()=>{
 const cards=[['customer','Customer','Track requests & offers',1100,'dashboard'],['provider','Provider','Find work near you',900,'browse'],['staff','Support','Review disputes & payouts',1000,'cases']];
 const shortcuts=cards.map(([r,title,subtitle,photo,v])=>`<a href="${url(v,0,r)}">${art(photo,'bigpic')}<div><h2>${title}</h2><small>${subtitle}</small></div>${icon('ArrowUpRight')}</a>`).join('');
 const groups=indexGroups.map(([name,sym,r,items])=>`<section><h2>${symbol(sym)}${name}</h2>${items.map(([v,k,i,mode])=>`<a href="${esc(v.includes('.html')?v:url(v,i,mode||r))}">${k}${icon('ChevronRight')}</a>`).join('')}</section>`).join('');
 show('All screens','<div class="portals">'+shortcuts+'</div><div class="map">'+groups+'</div><p id="none" hidden>No screens match. Try “order” or “profile”.</p>',`<label class="filter">${icon('Search')}<input type="search" aria-label="Find a screen" placeholder="Find a screen"></label>`);
 $('.filter input').oninput=e=>{
  const query=e.target.value.toLowerCase().trim();
  for(const group of root.querySelectorAll('.map section')){
   for(const el of group.querySelectorAll('a'))el.hidden=!(group.querySelector('h2').textContent+' '+el.textContent).toLowerCase().includes(query);
   group.hidden=!group.querySelector('a:not([hidden])');
  }
  $('#none').hidden=!!root.querySelector('.map section:not([hidden])');
  $('.portals').hidden=!!query;
 };
};
shell();
if(staff&&!['admin','payouts','payoutRequest','cases','case','log','settings','payout','resolve','job','menu','screens','receipt','help','terms','restricted','missing'].includes(view))restricted();
else if(Object.hasOwn(pages,view))pages[view]();else missing();
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
