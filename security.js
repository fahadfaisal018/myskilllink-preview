'use strict';
// All credentials and codes are mock values. No network requests.
const authFlags=(db.authFlags??={})[role]??={};
const userEmail=()=>personBy(me).fields.email||role+'@example.test';
const authPass=(label='Password',name='password')=>field(name,label,'','password','required autocomplete="new-password"');
const authCode=(label='Confirmation code')=>field('code',label,'','text','required maxlength="6" inputmode="numeric" autocomplete="off"');
function checkCode(d){if(d.code!=='123456')throw Error('Use the example code 123456.')}
const authScreen=(title,content,parent='security')=>show(title,simple(box('',content)), '',back(parent,parent==='security'?'Security':'Back'));
const termsConsent=()=>check('agreed','I agree to the demo terms and privacy policy.')+'<div class="row">'+link('terms','Terms',0,'inline')+link('privacyPolicy','Privacy policy',0,'inline')+'</div>';
pages.privacyPolicy=()=>show('Privacy policy',box('Design preview',hint('The export has no privacy policy assigned. Sample profile edits and files stay in this browser. Use fictional details only.')));
pages.signup=()=>{
 const email=field('email','Email address','','email','required autocomplete="off"');
 const phone=field('phone','Phone number','','tel','autocomplete="off"');
 const fields=field('username','Username','','text','required maxlength="32" autocomplete="off"')+(pro?email+phone:phone+email)+authPass();
 show('Create your account',simple(tabs([['Customer',url('signup',0,'customer')],['Service provider',url('signup',0,'provider')]],pro?1:0)+box('',form(demoNotice+fields+termsConsent(),'Sign up'))+link('login','Already registered? Log in')));
 bind(d=>{
  if(!d.agreed)throw Error('Review the sample terms and check the box to continue.');
  home.user=who(me);commit(pro?'joinPlan':'onboard');
 });
};
pages.joinPlan=()=>authScreen('Choose your plan',stack('<h2>Free plan</h2><strong class="amount">$0</strong><p>Publish listings and send offers.</p>',link('onboard','Continue with free plan',0,'blue')),'signup');
pages.onboard=()=>authScreen('Welcome to MySkillLink',stack(authorLine(me),link('editProfile','Complete profile',0,'blue'),link(pro?'browse':'dashboard','Do it later')),'signup');
const securityItems=[['updateEmail','Update email address','Inbox'],['password','Update password','ShieldCheck'],['authenticator','Authenticator','CircleCheck'],['privacy','Privacy','UserRound']];
pages.security=()=>authScreen('Account security',list(securityItems,([v,k,s])=>line(url(v),symbol(s),k,''))+act('logout','Log out','soft','LogOut'),'account');
pages.updateEmail=()=>{
 authScreen('Update email address',form(demoNotice+pairs([['Current email',userEmail()]])+field('email','New email address','','email','required autocomplete="off"'),'Send demo code'));
 bind(d=>{authFlags.pendingEmail=d.email;commit('confirmEmail')});
};
const demoCode=()=>hint('No email is sent. Use demo code 123456.','Inbox')+authCode()+act('resend','Send again','inline')+'<small id="resend" role="status"></small>';
handlers.resend=()=>$('#resend').textContent='Your new demo code is 123456.';
pages.confirmEmail=()=>{
 authScreen('Confirm new email',form(demoCode(),'Update email address'),'updateEmail');
 bind(d=>{checkCode(d);if(!authFlags.pendingEmail)return go('updateEmail');
  const profile=personBy(me);profile.fields.email=authFlags.pendingEmail;if(pro)db.profiles[P]=profile.fields;delete authFlags.pendingEmail;commit('security')});
};
pages.verify=()=>{
 authScreen('Email confirmation',form(demoCode(),'Confirm'),'forgot');
 bind(d=>{checkCode(d);go('reset')});
};
function changePassword(recovery){
 authScreen(recovery?'Set password':'Update password',form(demoNotice+(recovery?'':authPass('Current password','current'))+authPass('New password')+'<small>Use at least 8 characters and one number.</small>'+authPass('Confirm password','confirm'),recovery?'Save changes':'Update password'),recovery?'forgot':'security');
 bind(d=>{if(!/^(?=.*\d).{8,}$/.test(d.password))throw Error('Include a number and at least 8 characters.');
 if(d.password!==d.confirm)throw Error('The passwords must match.');go(recovery?'login':'security')});
}
pages.password=()=>changePassword(false);
pages.reset=()=>changePassword(true);
pages.authenticator=()=>{
 if(authFlags.enabled)return authScreen('Authenticator',stack(badge('enabled'),pairs([['Trusted devices',authFlags.trust?1:0],['Backup codes remaining',authFlags.used?0:1]]),act('generate','Generate backup codes'),act('forget','Remove all trusted devices','soft'),link('disable','Disable authenticator')));
 authScreen('Set up authenticator',form(hint('Demo only. An authenticator app is not required.')+pairs([['Manual setup key','DEMO ONLY'],['Example code','123456']])+authCode('Authenticator code'),'Enable demo authenticator'));
 bind(d=>{checkCode(d);authFlags.enabled=true;handlers.generate()});
};
handlers.generate=()=>{authFlags.used=false;commit('backup')};
handlers.forget=()=>{authFlags.trust=false;commit('authenticator')};
pages.backup=()=>authScreen('Backup recovery codes',stack(hint('This single-use example works in the demo login only.'),'<b>DEMO0001</b>',act('copyCode','Copy code','soft'),'<small role="status" id="copied"></small>',link('authenticator','Done')),'authenticator');
handlers.copyCode=async()=>{try{await navigator.clipboard.writeText('DEMO0001');$('#copied').textContent='Copied.'}catch{$('#copied').textContent='Select DEMO0001 to copy it.'}};
pages.disable=()=>{
 authScreen('Disable authenticator',form(demoNotice+authPass('Confirm password'),'Disable demo authenticator'),'authenticator');
 bind(()=>{authFlags.trust=authFlags.enabled=false;commit('security')});
};
pages.challenge=()=>{
 const backup=params.has('backup');
 authScreen('Verify login',form(hint('Use '+(backup?'DEMO0001':'123456')+' for this demo.')+(backup?field('code','Backup code'):authCode('Authenticator code'))+check('trust','Trust this device')+a(url('challenge',0,role,backup?{}:{backup:1}),backup?'Use authenticator code':'Use backup code','inline'),'Verify'),'login');
 bind(d=>{if(backup){if(d.code!=='DEMO0001'||authFlags.used)throw Error('The demo backup code is invalid or already used.');authFlags.used=true}else checkCode(d);
 authFlags.trust=!!d.trust;signedIn()});
};
pages.privacy=()=>authScreen('Privacy',stack(box('Download personal data',act('export','Request demo download','soft')+'<small role="status" id="export"></small>'),box('Delete account',link('deleteAccount','Delete my account'))));
handlers.export=()=>{const out=document.createElement('a');out.href=URL.createObjectURL(new Blob([JSON.stringify(personBy(me),null,2)],{type:'application/json'}));out.download='sample-profile.json';out.click();setTimeout(()=>URL.revokeObjectURL(out.href),1000);$('#export').textContent='Sample profile download requested.'};
pages.deleteAccount=()=>{
 authScreen('Delete account & data',form(demoNotice+authPass(),'Review deletion'),'privacy');
 bind(()=>go('deleteConfirm'));
};
pages.deleteConfirm=()=>authScreen('Confirm account deletion',stack(hint('This preview only signs you out. All local records will remain available.'),act('logout','Simulate account deletion','danger'),link('privacy','Cancel account deletion')),'privacy');
pages.editProfile=()=>{
 const f=db.drafts['profile'+me]||personBy(me).fields;
 authScreen('Complete profile',form('<progress max="2" value="1"></progress>'+demoNotice+field('phone','Phone number',f.phone,'tel','')+field('name','Display name',f['voxel:name'],'text','required maxlength="40"')+field('email','Contact email',f.email,'email','')+upload('avatar','Avatar','image/*',false),'Continue'),'account');
 bind(async(d,data)=>{db.drafts['profile'+me]={...f,'voxel:name':d.name,phone:d.phone,email:d.email,'voxel:avatar':(await attachments(data,'avatar',[],1))[0]||f['voxel:avatar']};commit('profileLocation')});
};
pages.profileLocation=()=>{
 const f=db.drafts['profile'+me]||personBy(me).fields;
 authScreen('Location',form('<progress max="2" value="2"></progress>'+place(f.location)+area('bio','Short bio',f.description,'maxlength="80"')+'<small>Up to 80 characters</small>'+upload('other','Additional image','image/*',false),'Save profile'),'editProfile');
 bind(async(d,data)=>{
  const fields={...f,location:locations[d.location],description:d.bio,'image-2':(await attachments(data,'other',[],1))[0]||f['image-2']};
  if(pro)db.profiles[P]=fields;else personBy(C).fields=fields;
  delete db.drafts['profile'+me];home.user=fields['voxel:name'];commit('account');
 });
};
