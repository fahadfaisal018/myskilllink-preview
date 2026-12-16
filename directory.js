// Fictional sample records. Field keys and taxonomy term IDs follow the local Voxel configuration.
const profiles = [
  {"ID":201,"post_type":"profile","post_author":101,"fields":{"voxel:name":"Marcus Reed","voxel:avatar":800,"location":0,"description":"I help Austin drivers get back on the road without a trip to the shop.","phone":null,"email":null,"image-2":null}},
  {"ID":202,"post_type":"profile","post_author":102,"fields":{"voxel:name":"Sofia Torres","voxel:avatar":801,"location":0,"description":"I fix laundry appliances in homes and small apartment buildings.","phone":null,"email":null,"image-2":null}},
  {"ID":203,"post_type":"profile","post_author":103,"fields":{"voxel:name":"Elliot Hayes","voxel:avatar":802,"location":0,"description":"I build and repair cabinets, shelves and doors around Austin.","phone":null,"email":null,"image-2":null}},
  {"ID":204,"post_type":"profile","post_author":104,"fields":{"voxel:name":"Alex Chen","voxel:avatar":803,"location":0,"description":"I bring my electronics repair bench to your home or office.","phone":null,"email":null,"image-2":null}},
  {"ID":205,"post_type":"profile","post_author":105,"fields":{"voxel:name":"Noah King","voxel:avatar":804,"location":3,"description":"I keep small engines running through the Texas mowing season.","phone":null,"email":null,"image-2":null}},
  {"ID":206,"post_type":"profile","post_author":106,"fields":{"voxel:name":"Leo Martin","voxel:avatar":805,"location":0,"description":"I work on boats at the dock, at home or in storage.","phone":null,"email":null,"image-2":null}},
  {"ID":207,"post_type":"profile","post_author":107,"fields":{"voxel:name":"Sam Park","voxel:avatar":806,"location":1,"description":"I keep bikes and ATVs ready for the road and trail.","phone":null,"email":null,"image-2":null}},
  {"ID":208,"post_type":"profile","post_author":108,"fields":{"voxel:name":"Grace Mills","voxel:avatar":807,"location":2,"description":"I come to your campsite for electrical and appliance repairs.","phone":null,"email":null,"image-2":null}},
  {"ID":209,"post_type":"profile","post_author":109,"fields":{"voxel:name":"Julian Scott","voxel:avatar":808,"location":3,"description":"I help local fleets troubleshoot diesel issues on site.","phone":null,"email":null,"image-2":null}},
  {"ID":210,"post_type":"profile","post_author":110,"fields":{"voxel:name":"Daniel West","voxel:avatar":809,"location":4,"description":"I service construction equipment wherever the job takes you.","phone":null,"email":null,"image-2":null}},
  {"ID":211,"post_type":"profile","post_author":111,"fields":{"voxel:name":"Ryan Blake","voxel:avatar":810,"location":1,"description":"I specialize in brakes and suspension work at your home.","phone":null,"email":null,"image-2":null}},
  {"ID":212,"post_type":"profile","post_author":112,"fields":{"voxel:name":"Adrian James","voxel:avatar":811,"location":2,"description":"I help families get their fridges and freezers running again.","phone":null,"email":null,"image-2":null}}
];
const services = [
  {"ID":301,"post_type":"cartruckservices","post_author":101,"fields":{"title":"Mobile auto mechanic","taxonomy":[2806],"location":0,"select":"Yes","select-2":"Hourly Rate","description":"Car won’t start? I can check your battery, alternator and starter in your driveway or at your workplace. I’ll walk you through the test results and explain what needs replacing before we agree on the repair.\n\nWhen you message me, include the year, make and model. Let me know what you hear when you turn the key and whether any warning lights are on. I can bring parts or check the ones you already have.","text":"11 years","_thumbnail_id":900,"gallery":[900,1000,1100]}},
  {"ID":302,"post_type":"cartruckservices","post_author":102,"fields":{"title":"Washer & dryer repair","taxonomy":[2815],"location":0,"select":"Yes","select-2":"Flat Rate","description":"I work on front and top-loading washers and electric dryers. Let me know the brand and any error codes you see.","text":"8 years","_thumbnail_id":901,"gallery":[901,1001,1101]}},
  {"ID":303,"post_type":"cartruckservices","post_author":103,"fields":{"title":"Home repairs & carpentry","taxonomy":[2807],"location":0,"select":"No","select-2":"Hourly Rate","description":"I repair cabinet doors, hang shelves and tackle small projects around the house. I can help you choose hardware before the visit.","text":"9 years","_thumbnail_id":902,"gallery":[902,1002,1102]}},
  {"ID":304,"post_type":"cartruckservices","post_author":104,"fields":{"title":"Phone & tablet repair","taxonomy":[2816],"location":0,"select":"Yes","select-2":"Flat Rate","description":"I replace cracked screens, worn batteries and charging ports. Share the model so I can check which parts are available.","text":"7 years","_thumbnail_id":903,"gallery":[903,1003,1103]}},
  {"ID":305,"post_type":"cartruckservices","post_author":105,"fields":{"title":"Lawn mower service","taxonomy":[2813],"location":3,"select":"Yes","select-2":"Flat Rate","description":"I service walk-behind mowers, trimmers and small generators. Tell me when the engine last ran and what happens when you try to start it.","text":"6 years","_thumbnail_id":904,"gallery":[904,1004,1104]}},
  {"ID":306,"post_type":"cartruckservices","post_author":106,"fields":{"title":"Marine motor repair","taxonomy":[2814],"location":0,"select":"No","select-2":"Hourly Rate","description":"I troubleshoot and service outboard motors at the dock or on a trailer. Include the engine model and marina in your message.","text":"12 years","_thumbnail_id":905,"gallery":[905,1005,1105]}},
  {"ID":307,"post_type":"cartruckservices","post_author":107,"fields":{"title":"Motorcycle & ATV service","taxonomy":[2808],"location":1,"select":"Yes","select-2":"Hourly Rate","description":"I tune motorcycles and quad bikes, diagnose starting issues and replace chains. Share the make and model to get started.","text":"8 years","_thumbnail_id":906,"gallery":[906,1006,1106]}},
  {"ID":308,"post_type":"cartruckservices","post_author":108,"fields":{"title":"Mobile RV repairs","taxonomy":[3239],"location":2,"select":"Yes","select-2":"Hourly Rate","description":"I service camper water systems and onboard appliances at your campsite. Include your model and a description of the issue.","text":"10 years","_thumbnail_id":907,"gallery":[907,1007,1107]}},
  {"ID":309,"post_type":"cartruckservices","post_author":109,"fields":{"title":"Diesel truck diagnostics","taxonomy":[2810],"location":3,"select":"No","select-2":"Hourly Rate","description":"I diagnose light and heavy commercial trucks at fleet yards. Include fault codes and engine details if available.","text":"14 years","_thumbnail_id":908,"gallery":[908,1008,1108]}},
  {"ID":310,"post_type":"cartruckservices","post_author":110,"fields":{"title":"Heavy equipment service","taxonomy":[2811],"location":4,"select":"Yes","select-2":"Hourly Rate","description":"I troubleshoot hydraulic leaks and starting issues on excavators and loaders at your job site.","text":"13 years","_thumbnail_id":909,"gallery":[909,1009,1109]}},
  {"ID":311,"post_type":"cartruckservices","post_author":111,"fields":{"title":"Brake & suspension repair","taxonomy":[2806],"location":1,"select":"No","select-2":"Flat Rate","description":"I inspect noisy brakes and suspension, replace pads and rotors, and fit customer-supplied control arms.","text":"9 years","_thumbnail_id":910,"gallery":[910,1010,1110]}},
  {"ID":312,"post_type":"cartruckservices","post_author":112,"fields":{"title":"Refrigerator repair","taxonomy":[2815],"location":2,"select":"Yes","select-2":"Flat Rate","description":"I diagnose cooling problems, leaks and ice maker faults in refrigerators and freezers. Send the model number if you have it.","text":"8 years","_thumbnail_id":911,"gallery":[911,1011,1111]}}
];
const timeline = [
  {"id":500,"user_id":50,"post_id":201,"feed":"post_reviews","content":"Marcus found a loose connection and had my car running before lunch.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-11-12"},
  {"id":501,"user_id":51,"post_id":201,"feed":"post_reviews","content":"I sent a photo of the battery terminals and Marcus brought the right connector. The car started on the first try.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-10-18"},
  {"id":502,"user_id":52,"post_id":202,"feed":"post_reviews","content":"Sofia explained the drain problem and had a replacement pump with her.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-11-12"},
  {"id":503,"user_id":53,"post_id":202,"feed":"post_reviews","content":"Sofia found the blockage, cleaned out the filter and showed me how to check it myself.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-10-18"},
  {"id":504,"user_id":54,"post_id":203,"feed":"post_reviews","content":"The cabinet doors finally close properly. The kitchen was left spotless.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-11-12"},
  {"id":505,"user_id":55,"post_id":203,"feed":"post_reviews","content":"The new shelves fit perfectly around the pipes in our laundry room.","details":{"rating":{"score":1}},"review_score":1,"moderation":1,"created_at":"2026-10-18"},
  {"id":506,"user_id":50,"post_id":204,"feed":"post_reviews","content":"Alex brought the screen I needed and fixed my phone at my office.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-11-12"},
  {"id":507,"user_id":51,"post_id":204,"feed":"post_reviews","content":"The new battery has made a big difference. I can get through a full day again.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-10-18"},
  {"id":508,"user_id":52,"post_id":205,"feed":"post_reviews","content":"My mower starts on the first pull again.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-11-12"},
  {"id":509,"user_id":53,"post_id":205,"feed":"post_reviews","content":"Noah got two old mowers running in one visit.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-10-18"},
  {"id":510,"user_id":54,"post_id":206,"feed":"post_reviews","content":"Leo tracked down the issue at the slip and saved us a tow.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-11-12"},
  {"id":511,"user_id":55,"post_id":206,"feed":"post_reviews","content":"The motor runs smoothly at idle again. Leo met us right at the dock.","details":{"rating":{"score":1}},"review_score":1,"moderation":1,"created_at":"2026-10-18"},
  {"id":512,"user_id":50,"post_id":207,"feed":"post_reviews","content":"Sam got my bike ready for the season and explained the work clearly.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-11-12"},
  {"id":513,"user_id":51,"post_id":207,"feed":"post_reviews","content":"Sam brought the chain and adjusted it in the driveway.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-10-18"},
  {"id":514,"user_id":52,"post_id":208,"feed":"post_reviews","content":"Grace fixed our water pump without us leaving the campsite.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-11-12"},
  {"id":515,"user_id":53,"post_id":208,"feed":"post_reviews","content":"The outlets in our camper work again. Grace found the cause in the fuse panel.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-10-18"},
  {"id":516,"user_id":54,"post_id":209,"feed":"post_reviews","content":"Julian kept us updated while he diagnosed the fault on our delivery truck.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-11-12"},
  {"id":517,"user_id":55,"post_id":209,"feed":"post_reviews","content":"The truck was back on its route the next morning.","details":{"rating":{"score":1}},"review_score":1,"moderation":1,"created_at":"2026-10-18"},
  {"id":518,"user_id":50,"post_id":210,"feed":"post_reviews","content":"Daniel found the leaking line and helped us source the right replacement.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-11-12"},
  {"id":519,"user_id":51,"post_id":210,"feed":"post_reviews","content":"Daniel had the right fittings for our loader and took care of the leak on site.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-10-18"},
  {"id":520,"user_id":52,"post_id":211,"feed":"post_reviews","content":"Ryan checked the parts I bought before we agreed on the job.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-11-12"},
  {"id":521,"user_id":53,"post_id":211,"feed":"post_reviews","content":"Ryan replaced the rear pads and sent photos showing the wear.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-10-18"},
  {"id":522,"user_id":54,"post_id":212,"feed":"post_reviews","content":"Adrian walked me through the options before replacing the fan.","details":{"rating":{"score":2}},"review_score":2,"moderation":1,"created_at":"2026-11-12"},
  {"id":523,"user_id":55,"post_id":212,"feed":"post_reviews","content":"The freezer is holding temperature again. Adrian explained the repair before starting.","details":{"rating":{"score":1}},"review_score":1,"moderation":1,"created_at":"2026-10-18"}
];
const searchKeywords = [
  "truck engine vehicle electrical diagnostics jump start",
  "washing machine laundry leak appliance",
  "wood cabinet door furniture drill shelf",
  "cell ipad iphone android smartphone screen battery",
  "yard tools garden mower tune up landscaping",
  "boat engine lake dock outboard yacht",
  "bike quad motorbike utv scooter",
  "motorhome trailer camping caravan plumbing",
  "fleet semi engine commercial van",
  "construction excavator tractor loader",
  "car truck auto vehicle brakes wheel alignment mechanic",
  "kitchen appliance fridge freezer"
];
const assets = {"800":["faces",0],"801":["faces",1],"802":["faces",2],"803":["faces",3],"804":["faces",4],"805":["faces",5],"806":["faces",6],"807":["faces",7],"808":["faces",8],"809":["faces",9],"810":["faces",10],"811":["faces",11],"900":["providers",0],"901":["providers",1],"902":["providers",2],"903":["providers",3],"904":["providers",4],"905":["providers",5],"906":["providers",6],"907":["providers",7],"908":["providers",8],"909":["providers",9],"910":["providers",10],"911":["providers",11],"1000":["work",0],"1001":["work",1],"1002":["work",2],"1003":["work",3],"1004":["work",4],"1005":["work",5],"1006":["work",6],"1007":["work",7],"1008":["work",8],"1009":["work",9],"1010":["work",10],"1011":["work",11],"1100":["equipment",0],"1101":["equipment",1],"1102":["equipment",2],"1103":["equipment",3],"1104":["equipment",4],"1105":["equipment",5],"1106":["equipment",6],"1107":["equipment",7],"1108":["equipment",8],"1109":["equipment",9],"1110":["equipment",10],"1111":["equipment",11]};
const reviewers = ['Jamie P.', 'Kelly S.', 'Tyler W.', 'Sam L.', 'Jordan C.', 'Casey B.'];
const cities=['Austin','Round Rock','Cedar Park','Pflugerville','Georgetown'];
const coordinates=[[30.26715,-97.74306],[30.50826,-97.6789],[30.5052,-97.82029],[30.43937,-97.62],[30.6333,-97.67798]];
const locations=cities.map((name,i)=>({address:name+', TX',latitude:coordinates[i][0],longitude:coordinates[i][1],map_picker:false}));
const serviceTerms=[2806,2815,2807,2816,2813,2814,2808,3239,2810,2811];
const requestTerms=[2898,2907,2899,2908,2905,2906,2900,2904,2902,2903];
const categories=['Auto Services','Appliance','Handyman','Electronics','Small Engines','Watercraft','Powersports','RV & Campers','Commercial Vehicles','Heavy Equipment'];
const requestLabels=['Auto Requests','Appliance Repair Requests','Handyman Requests','Electronics Repair Requests','Small Engine Requests','Watercraft Requests','Powersports Requests','RV & Camper Requests','Commercial Vehicle Requests','Heavy Equipment Requests'];
// Resolve city references into Voxel location fields. One point per post.
profiles.concat(services).forEach(record=>{record.fields.location=locations[record.fields.location]});
// Merge local preview edits before projecting public cards or author profiles.
function mediaStore(method,id,file){
 return new Promise((resolve,reject)=>{
  const r=indexedDB.open('msl-local-media',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('files');
  r.onerror=()=>reject(r.error);
  r.onsuccess=()=>{
   const tx=r.result.transaction('files',method==='put'?'readwrite':'readonly');
   const store=tx.objectStore('files');
   const action=method==='put'?store.put(file,id):store.get(id);
   tx.oncomplete=()=>{resolve(action.result);r.result.close()};
   tx.onabort=()=>reject(tx.error);
  };
 });
}
let previewData;
try{previewData=JSON.parse(localStorage.getItem('msl-workspace-1'))}catch{}
if(previewData){
 for(const record of previewData.services){
  const i=services.findIndex(o=>o.ID===record.ID);
  if(i<0)services.push(record);else services[i]=record;
 }
 for(const p of profiles)Object.assign(p.fields,previewData.profiles[p.post_author]||{});
 for(const id in previewData.blobs){
  assets[id]=['local',+id];
  mediaStore('get',+id).then(file=>{
   if(!file)return;
   const uri=URL.createObjectURL(file);
   document.documentElement.style.setProperty('--photo-'+id,'url('+uri+')');
   const bindFile=()=>document.querySelectorAll('[data-download]').forEach(el=>{if(el.dataset.download===id)el.href=uri});
   if(document.readyState!=='complete')window.addEventListener('load',bindFile);bindFile();
  }).catch(()=>{});
 }
}
const profileServices=profile=>services.filter(s=>s.post_author===profile.post_author);
const slug=profile=>profile.post_author===101?'marcus-reed':profile.fields['voxel:name'].toLowerCase().replaceAll(' ','-');
const profileURL=p=>'provider.html?name='+slug(p);
function reviewsFor(profile){
 let local=[];
 try{local=JSON.parse(localStorage.getItem('skilllink-reviews')||'[]')}catch{}
 return local.concat(timeline).filter(r=>r.post_id===profile.ID && r.feed==='post_reviews' && r.moderation===1);
}
function average(reviews){
 return reviews.length?(reviews.reduce((total,r)=>total+Number(r.review_score)+3,0)/reviews.length).toFixed(1):null;
}
// Listing cards are a projection of the post and its author, not an extra post type.
const listings=services.map((s,id)=>{
 const profile=profiles.find(p=>p.post_author===s.post_author);
 const f=s.fields;
 return {id,post:s,profile,title:f.title,name:profile.fields['voxel:name'],score:Number(average(reviewsFor(profile))),
 category:serviceTerms.indexOf(f.taxonomy[0]),years:parseInt(f.text),experience:f.text,rate:f['select-2'],
 parts:f.select==='Yes',description:f.description,keywords:searchKeywords[id],location:f.location};
});
function near(point,city,radius=10){
 const center=locations[city];
 if(!point||!center)return false;
 const rad=Math.PI/180;
 const a=Math.sin((point.latitude-center.latitude)*rad/2)**2+Math.cos(point.latitude*rad)*Math.cos(center.latitude*rad)*Math.sin((point.longitude-center.longitude)*rad/2)**2;
 return 7918*Math.asin(Math.sqrt(a))<=radius;
}

// Template 2079 uses the post URL and the WordPress author, not the profile post ID.
const serviceURL=post=>'service.html?id='+post.ID;
const inboxURL=(author,post)=>'inbox.html?chat=u'+author+(post?'&listing='+post.ID:'');
const demoAuthors=profiles.map(p=>({ID:p.post_author,username:slug(p).replaceAll('-','.')}));
function attachmentStyle(id){
 const [source,n]=assets[id]||['equipment',0];
 if(source==='local')return 'background-image:var(--photo-'+n+');background-size:cover;background-position:center';
 return `background-image:url(assets/${source}.png);background-position:${[.45,50,99.55][n%3]}% ${[.3,33.43,66.56,99.7][Math.floor(n/3)]}%`;
}
