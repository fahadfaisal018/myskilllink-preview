'use strict';
// One local conversation for each provider and customer pair.
const chatProvider=m=>m.provider??(m.sender_id>=101?m.sender_id:m.recipient_id??listings[m.id]?.post.post_author);
const threadKey=(p,c)=>p+'-'+c;
const chatMessages=(h,p,c)=>h.messages.filter(m=>chatProvider(m)===p&&(m.customer??50)===c);
const chatState=(h,p,c)=>((h.threads??={})[threadKey(p,c)]??={});
const chatAttachment='<label class="attach">Attach one image (JPG, PNG or WebP, up to 1,000 KB)<input name="attachment" type="file" accept="image/png,image/jpeg,image/webp"></label>';
const chatInput='<label>Your message<textarea name="message" maxlength="2000" rows="3" placeholder="Write a message"></textarea></label>'+chatAttachment;
function saveChat(h){
 try{localStorage.setItem('skilllink-home-1',JSON.stringify(h))}catch{throw Error('Enable local storage to keep your messages.')}
}
async function sendChat(h,p,c,from,text,file){
 const t=chatState(h,p,c);
 if(t.blocked)throw Error('Messaging is blocked for this conversation.');
 if(!text.trim()&&!file?.size)throw Error('Write a message or attach an image.');
 if(text.length>2000)throw Error('Use up to 2,000 characters.');
 const entry={content:text.trim(),provider:p,customer:c,sender_id:from,recipient_id:from===p?c:p};
 if(file?.size){
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>1000*1024)throw Error('Use one JPG, PNG or WebP image up to 1,000 KB.');
  entry.image='chat-'+crypto.randomUUID();
  await mediaStore('put',entry.image,file);
 }
 delete t['left'+p];delete t['left'+c];
 h.messages.push(entry);saveChat(h);
}
function mountThread(h,p,c,me,host,form){
 const t=chatState(h,p,c);
 const pane=document.createElement('div');pane.className='threadPane';
 host.before(pane);host.hidden=true;pane.setAttribute('role','log');
 const actions=document.createElement('details');
 actions.className='threadMenu';pane.after(actions);
 function render(){
  const rows=chatMessages(h,p,c);
  let changed=false;
  pane.replaceChildren();
  rows.forEach((m,i)=>{
   const mine=(m.sender_id??c)===me;
   if(i<(t['from'+me]??0)||m['hidden'+me])return;
   if(!mine&&!m.seen){m.seen=true;changed=true}
   const article=document.createElement('article');article.className=mine?'mine':'theirs';
   const p=document.createElement('div');p.textContent=m.removed?'Deleted message':m.content??m.text;article.append(p);
   if(m.image&&!m.removed){
    const img=document.createElement('img');img.alt='Attached image';article.append(img);
    mediaStore('get',m.image).then(file=>{if(file)img.src=URL.createObjectURL(file)}).catch(()=>img.alt='Image unavailable');
   }
   if(mine&&m.seen){const status=document.createElement('small');status.textContent='Seen';article.append(status)}
   if(!m.removed){
    const cmd=document.createElement('button');cmd.type='button';cmd.textContent=mine?'Delete':'Hide';
    cmd.onclick=()=>{if(cmd.textContent!=='Confirm'){cmd.textContent='Confirm';return}
     if(mine){m.removed=true;m.content='';delete m.image;delete m.text}else m['hidden'+me]=true;
     saveChat(h);render()};
    article.append(cmd);
   }
   pane.append(article);
  });
  if(changed)try{saveChat(h)}catch{}
  if(!pane.childElementCount)pane.textContent='Start a conversation about the work, parts and price.';
  form.hidden=!!t.blocked;
  actions.innerHTML='<summary>Conversation settings</summary><div></div>';
  const options=actions.querySelector('div');
  if(t.blocked){const info=document.createElement('small');info.textContent='Messaging blocked.';pane.append(info)}
  for(const key of ['Clear messages','Leave conversation',...(t.blocked&&t.blocked!==me?[]:[t.blocked?'Unblock':'Block'])]){
   const b=document.createElement('button');b.type='button';b.textContent=key;
   b.onclick=()=>{if(!b.dataset.ok){b.textContent='Confirm '+key.toLowerCase();b.dataset.ok='1';return}
    if(key==='Block')t.blocked=me;else if(key==='Unblock')delete t.blocked;
    else{t['from'+me]=rows.length;if(key==='Leave conversation')t['left'+me]=true}
    saveChat(h);
    if(key==='Leave conversation')location.assign('app.html?view=messages&role='+(me===p?'provider':'customer'));else render()};
   options.append(b);
  }
  pane.scrollTop=pane.scrollHeight;
 }
 render();
 form.onsubmit=async e=>{
  e.preventDefault();const body=form.querySelector('textarea'),file=form.querySelector('input[type=file]'),button=form.querySelector('button');
  const status=form.querySelector('[role=status],.error')||document.querySelector('#status');
  button.disabled=true;
  try{
   await sendChat(h,p,c,me,body.value,file?.files[0]);form.reset();render();
   if(status)status.textContent='Saved in this browser only.';
  }catch(err){if(status)status.textContent=err.message}
  finally{button.disabled=false}
 };
}

