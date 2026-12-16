'use strict';
// Coordinate plot for the five demo city centers. No third-party map requests.
function areaMap(rows){
 const groups=locations.map(loc=>rows.filter(x=>x.address===loc.address));
 const pins=locations.map((loc,i)=>{
  if(!groups[i].length)return '';
  const x=12+100*(loc.longitude+97.84)/.32,y=88-100*(loc.latitude-30.267)/.48;
  return '<button type="button" class="geoPin" data-area="'+i+'" aria-pressed="false" style="left:'+x+'%;top:'+y+'%">'+cities[i]+' · '+groups[i].length+'</button>';
 }).join('');
 return '<details class="geo"><summary>Map view</summary><div class="gridmap">'+pins+'</div><small>Sample city centers · Select a pin to see results.</small><div class="areaResults" aria-live="polite">'+groups.map((group,i)=>'<div hidden data-results="'+i+'">'+group.map(row=>'<a href="'+String(row.href).replaceAll('&','&amp;')+'"></a>').join('')+'</div>').join('')+'</div></details>';
}
function bindMap(container,rows){
 container.innerHTML=rows.length?areaMap(rows):'';
 const links=locations.flatMap(loc=>rows.filter(row=>row.address===loc.address));
 container.querySelectorAll('.areaResults a').forEach((a,i)=>a.textContent=links[i].title);
 container.onclick=e=>{
  const btn=e.target.closest('button[data-area]');if(!btn)return;
  for(const b of container.querySelectorAll('.geoPin'))b.setAttribute('aria-pressed',b===btn);
  for(const group of container.querySelectorAll('[data-results]'))group.hidden=group.dataset.results!==btn.dataset.area;
 };
}

