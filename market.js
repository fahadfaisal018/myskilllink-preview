'use strict';
// Public post fields are kept separate from preview-only transaction and navigation state.
const homeKey='skilllink-home-1', storeKey='msl-workspace-1';
const localRead=(key,init)=>{try{return JSON.parse(localStorage.getItem(key))||init}catch{return init}};
const home={city:0,messages:[],saved:[],requests:[],...localRead(homeKey,{})};
const C=50,P=101;
const doc=(post_type,ID,post_author,fields)=>({post_type,ID,post_author,fields});
const priceField=(value,custom=false)=>({enabled:true,product_type:custom?'customquote':'offers',base_price:{amount:Number(value)}});
const amount=o=>o.fields.product.base_price.amount;
const stateOf=o=>o.fields.status[0];
const isQuote=o=>o.post_type==='customautomobile';
const receiver=o=>(isQuote(o)?o.fields.profile:o.fields.receiver)[0]-400;
const stamp=()=>new Date().toISOString();
const customerRecord=(id,name,city)=>doc('profile',400+id,id,{'voxel:name':name,phone:'',email:'','voxel:avatar':null,location:locations[city],description:'', 'image-2':null});
function seedMarket(){
 const customers=[customerRecord(50,'Ty Wilson',0),customerRecord(51,'Jamie West',1),customerRecord(52,'Olivia Chen',2)];
 const requests=[
 ['Replace front brake pads',250,0,0,true,'Yes','My front brakes squeal when I slow down. I have the replacement pads and a flat driveway for the work. Please include labor in your offer.'],
 ['Washer stops mid-cycle',160,1,1,false,'No','The drum stops just before the spin cycle. I can share the model number in messages.'],
 ['Fix two cabinet doors',125,2,2,false,'Yes','Two loose hinges need to be fitted and the doors realigned. I have the hardware.'],
 ['Replace a cracked phone screen',195,3,0,false,'No','The touch screen still works. Please include a replacement screen.'],
 ['Mower won’t start',90,4,3,true,'No','The mower has been in storage since last season.'],
 ['Boat engine inspection',275,5,1,false,'No','I need an inspection before launching for the summer.'],
 ['ATV service',210,6,0,false,'Yes','I have oil and a filter for the annual service.'],
 ['Check RV power connection',220,7,4,false,'No','The outlet in the camper stopped working.'],
 ['Truck diagnostics',310,8,2,true,'No','Please check the warning light before my next trip.'],
 ['Inspect a hydraulic leak',325,9,4,false,'No','The excavator is on site and accessible during the day.']
 ].map(([title,number,cat,city,switcher,select,description],i)=>doc('cartruckrequests',501+i,i===0?C:51+i%2,{title,number,select,gallery:[1100+i],description,taxonomy:[requestTerms[cat]],status:['posted'],location:locations[city],switcher,assigned:false,offers:[],'accepted-offer':[]}));
 home.requests.forEach((r,i)=>{
  const f=r.fields||r;
  const fields={title:f.title||'Service request',number:Number(f.number??f.budget)||0,select:f.select||['','Yes','No'][f.parts]||'',gallery:f.gallery||[],description:f.description||f.details||'',taxonomy:f.taxonomy?.length?f.taxonomy:[requestTerms[f.cat]||requestTerms[0]],status:['posted'],location:f.location?.address?f.location:locations[f.area]||locations[0],switcher:!!(f.switcher??f.urgent),assigned:false,offers:[],'accepted-offer':[]};
  requests.unshift(doc('cartruckrequests',600+i,C,fields));
 });
 const jobs=[];
 function offer(ID,provider,total,title,description,request,status='submitted'){
  const r=requests.find(t=>t.ID===request);
  const link=r?{request:[request],receiver:[r.post_author+400],location:r.fields.location}:{profile:[450],proof:[]};
  if(r)r.fields.offers.push(ID);
  jobs.push(doc(r?'automobileoffers':'customautomobile',ID,provider,{title,description,product:priceField(total,!r),...link,status:[status]}));
 }
 offer(6011,111,220,'Front brake service','Install your pads, check both front rotors and test the brakes.',501);
 offer(6012,101,180,'Front brake pad replacement','Replace both front pads using your parts, inspect the rotors and check for noise.',501);
 offer(6021,P,145,'Battery and charging test','Test battery health, check the alternator and clean the terminals. Please have the keys available.');
 offer(6022,P,235,'Replace starter motor','Fit the starter you supplied and confirm the engine starts.',null,'in-progress');
 offer(6023,P,115,'Oil and filter change','Replace oil and filter, then inspect for leaks.',null,'awaiting-approval');
 offer(6024,P,210,'Replace control arms on 2014 Buick Encore','Fit both front control arms using customer-supplied parts.',null,'cancelled-by-admin');
 offer(6025,P,185,'Check engine diagnostics','Scan engine codes and explain the recommended repair.',null,'completed');
 offer(6026,P,195,'Brake noise inspection','Inspect pads and rotors and address the noise.',null,'disputed-by-customer');
 offer(6027,P,120,'Inspect the cooling system','Check hoses and coolant level.',null,'cancelled');
 offer(6028,P,160,'Replace ignition coils','Fit replacement coils and test idle.',null,'completed');
 const orders=jobs.slice(3).map((o,i)=>({id:[3082,3081,3079,3078,3077,3076,3075][i],post:o.ID,customer:C,provider:P,total:amount(o),transfer:['held','held','refunded','released','disputed','held','failed'][i],events:['Payment received',...([[],['Proof submitted'],['Customer refunded'],['Payout released'],['Dispute opened'],['Customer cancelled'],['Transfer failed']][i])]}));
 const proofs=[];
 for(const i of [4,6,7,9]){
  const o=jobs[i];o.fields.proof=[7100+i];
  proofs.push(doc('proofofservices',7100+i,P,{title:o.fields.title,gallery:[1000,1100],description:i===4?'Changed the oil and filter. I checked the level and found no leaks.':'Work finished and checked. Photos attached.','related-order':[o.ID]}));
 }
 const disputes=[doc('disputes',3402,C,{title:'Didn’t finish the job',description:'Only one side was finished. I am requesting a refund.',order:[6024],dispute_status:['closed']}),doc('disputes',3400,C,{title:'Brakes still squeal after the repair',description:'The sound came back the next day. Please review the work.',order:[6026],dispute_status:['open']})];
 disputes.forEach((d,i)=>Object.assign(d.fields,{dispute_priority:['high'],dispute_type:['request-refund'],'Provider Dispute Type':[],date:'2026-12-0'+(2+i),gallery:[1100],'file-2':[],'is-customer':true,url:'app.html?view=job&id='+d.fields.order[0]}));
 return {next:20000,customers,requests,jobs,orders,proofs,disputes,responses:[doc('disputeresponse',8001,P,{title:'Work photos',dispute:[3402],description:'Here is the photo from my visit.',gallery:[1000],file:[]})],
 resolutions:[doc('disputeresolution',8011,1,{title:'The customer has been refunded.'})],decisions:{3402:8011},
 notes:[{case:3402,side:'provider',staff:true,text:'Please submit your evidence.'},{case:3400,side:'customer',staff:true,text:'Can you share a photo from the visit?'}],
 alerts:[{role:'customer',title:'Two offers received for your brake repair',view:'request',id:501},{role:'provider',title:'New job funded',view:'job',id:6022},{role:'customer',title:'Your oil change is ready to review',view:'job',id:6023}],
 connected:true,services:[],blobs:{},profiles:{},drafts:{},feed:[],reads:[],prefs:{},stats:{},settings:{release:5,response:3}};
}
const db=localRead(storeKey,null)||seedMarket();
if(db.requests.some(r=>!r.fields)){
 const legacy=seedMarket().requests;
 db.requests=db.requests.map(r=>r.fields?r:legacy.find(item=>item.ID===r.ID)).filter(Boolean);
}
const nextId=()=>++db.next;
const byId=(rows,id)=>rows.find(r=>r.ID===Number(id));
const reqBy=id=>byId(db.requests,id), jobBy=id=>byId(db.jobs,id);
const orderFor=o=>db.orders.find(t=>t.post===o.ID);
const caseFor=o=>db.disputes.find(d=>d.fields.order.includes(o.ID));
const proofFor=o=>db.proofs.find(p=>p.fields['related-order'].includes(o.ID));
const personBy=id=>[...db.customers,...profiles].find(p=>p.post_author===id);
const who=id=>personBy(id)?.fields['voxel:name']||'Support team';
function notify(role,title,view,id){db.alerts.unshift({role,title,view,id})}
function save(){
 try{localStorage.setItem(storeKey,JSON.stringify(db));localStorage.setItem(homeKey,JSON.stringify(home));return true}
 catch{document.querySelector('main').insertAdjacentHTML('afterbegin','<p role="alert">Storage unavailable. Enable local storage to keep your changes.</p>');return false}
}
function assign(o){
 const req=reqBy(o.fields.request?.[0]);
 o.fields.status=['in-progress'];
 if(req){
  Object.assign(req.fields,{assigned:true,status:['assigned'],'accepted-offer':[o.ID]});
  req.fields.offers.filter(id=>id!==o.ID&&stateOf(jobBy(id))==='submitted').forEach(id=>jobBy(id).fields.status=['rejected']);
 }
 db.orders.unshift({id:nextId(),post:o.ID,customer:receiver(o),provider:o.post_author,total:amount(o),transfer:'held',events:['Payment received']});
 notify('provider','Payment received for '+o.fields.title,'job',o.ID);
}
function settle(o,transfer,status,label){
 const t=orderFor(o);
 t.transfer=transfer;t.events.push(label);o.fields.status=[status];
 const r=reqBy(o.fields.request?.[0]);
 if(r&&status.startsWith('completed'))r.fields.status=['completed'];
 const d=caseFor(o);
 if(d&&transfer!=='held'){
  d.fields.dispute_status=['closed'];
  const decision=doc('disputeresolution',nextId(),1,{title:label});
  db.resolutions.push(decision);db.decisions[d.ID]=decision.ID;
 }
 for(const side of ['customer','provider'])notify(side,label,'job',o.ID);
}
