import {filters,available,selectEpisodes,destination,treeGeometry} from './domain.js?v=20261121-hidden21';
import {DemoAccessProvider,NotibotAccessProvider} from './access-provider.js';
import {createPurchaseRecheck} from './purchase-recheck.js';
const provider=new DemoAccessProvider();
const $=s=>document.querySelector(s);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const colors=['#c5a7f2','#8ecfe1','#dfb2ba','#e7cd87'];
// One delicate Lucide outline per broadcast topic; crystal styling remains unchanged.
const topicSymbols={
 'уровни души':'custom-soul',
 'места силы':'custom-peaks',
 'практики: радость тела и ума':'custom-lotus',
 'правила отношений м+ж':'custom-pair',
 'взросление':'custom-up-arrow',
 'ум: жадность':'custom-coins',
 'защита от недоброжелателей':'shield',
 'страхи. тревоги. стресс':'heart-pulse',
 'род':'network',
 'душа женщины':'flower-2',
 'эгрегоры':'custom-pyramid-eye',
 'ангелы-кураторы':'custom-wings',
 'школа':'school',
 'голос души':'audio-lines',
 'права доступа':'key-round',
 'карма':'rotate-ccw',
 'законы':'scale',
 'знаки':'check',
 'тело для духовного существа':'custom-person',
 'справляться с будущим':'biceps-flexed',
 'как просить, чтобы было дано':'hand-heart',
 'доверие вселенной':'heart-handshake',
 'энергообмен':'repeat-2',
 'практикум: подсмотреть в своё будущее':'custom-future',
 "непобедимый человек":"custom-victory",
 "непобедимый человек 2":"custom-victory-2",
 "предназначение":"custom-purpose",
 'небесная канцелярия':'custom-heaven-decree',
 'другая ветка реальности':'git-fork',
 'места силы (единый канал)':'mountain',
 'места силы (по городам)':'map-pin',
 'школа. реальность':'school',
 'справляться с будущим, часть 1':'biceps-flexed',
 'нет проблем':'sun'
};
const symbolFor=title=>topicSymbols[String(title).trim().toLowerCase()]||'sparkles';
// Thin mirrored wing outlines, matching the existing Lucide crystal linework.
const crystalIcon=title=>{
 const symbol=symbolFor(title);
 if(symbol==='custom-soul')return `<svg class="crystal-soul" viewBox="0 0 32 32" fill="none" stroke="currentColor" style="stroke-width:1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 18C7 17 3 12 2 5Q12 7 13 14M19 18C25 17 29 12 30 5Q20 7 19 14M5 19Q16 29 27 19M9 26Q16 32 23 26"/><circle cx="16" cy="7" r="2.6"/><path d="M16 12V19"/></svg>`;
 if(symbol==='custom-peaks')return `<svg class="crystal-peaks" viewBox="0 0 32 32" fill="none" stroke="currentColor" style="stroke-width:1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 26 12 10l10 16H2ZM18 19.6 23 13l7 13h-8M8 16.4l3 1.6 2-2 3 1M21 2l1.3 3.7L26 7l-3.7 1.3L21 12l-1.3-3.7L16 7l3.7-1.3Z"/></svg>`;
 if(symbol==='custom-lotus')return `<svg class="crystal-lotus" viewBox="0 0 32 32" fill="none" stroke="currentColor" style="stroke-width:1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="16" cy="7" r="3.3"/><path d="M3 19Q8 19 10 14Q11 12 16 12Q21 12 22 14Q24 19 29 19M12 17L11 21M20 17L21 21M16 25C10 22 3 19 3 24S14 29 20 26M16 25C22 22 29 19 29 24Q29 28 20 28L13 25"/></svg>`;
 if(symbol==='custom-pair')return `<svg class="crystal-pair" viewBox="0 0 32 32" fill="none" stroke="#ffda88" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="15.5" r="7"/><path d="M10.5 22.5V30M6.7 26.4h7.6M24 8l5-5m-6 0h6v6"/><circle cx="19" cy="13" r="7"/><path d="M4.6 12a7 7 0 0 1 7-3.4M13 9.5a7 7 0 0 1 8-3.2" stroke="#fff6d6" stroke-width="1.2"/></svg>`;
 if(symbol==='custom-up-arrow') return `<svg class="crystal-up-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true"><defs><linearGradient id="upArrowFace" x1="5" y1="3" x2="24" y2="28" gradientUnits="userSpaceOnUse"><stop stop-color="currentColor" stop-opacity=".98"/><stop offset=".58" stop-color="currentColor" stop-opacity=".91"/><stop offset="1" stop-color="currentColor" stop-opacity=".69"/></linearGradient></defs><path d="M16 2.7 29 15.7h-7.2v13.2H10.2V15.7H3L16 2.7Z" fill="url(#upArrowFace)" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/><path d="M16 5.6 25.2 14.8h-5.4v12.1h-3.8V5.6Z" fill="#11162e" fill-opacity=".2"/><path d="M9.3 14.4 16 7.7 22.7 14.4M12.7 17.2v9" stroke="#fff4ff" stroke-opacity=".43" stroke-width="1.45" stroke-linecap="round"/></svg>`;
 if(symbol==='custom-coins') return `<svg class="crystal-coins" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 21.5v3c0 2.2 8.5 2.2 8.5 0v-3"/><ellipse cx="6.25" cy="21.5" rx="4.25" ry="1.75"/><path d="M9.5 16.5v8c0 2.6 9 2.6 9 0v-8"/><ellipse cx="14" cy="16.5" rx="4.5" ry="2"/><path d="M17.5 11.5v12c0 2.5 8.5 2.5 8.5 0v-12"/><ellipse cx="21.75" cy="11.5" rx="4.25" ry="2"/><path d="M18 15.5c2.8 1.4 5.5 1.4 8 0M18 19.3c2.8 1.4 5.5 1.4 8 0"/></svg>`;
 if(symbol==='custom-person') return `<svg class="crystal-person" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="4" r="2.2"/><path d="M3 9.3 12 11l9-1.7M12 11v5.3M12 16.3 6.7 22M12 16.3l5.3 5.7"/></svg>`;
 if(symbol==='custom-wings') return `
  <svg class="crystal-wings" xmlns="http://www.w3.org/2000/svg" width="29" height="29" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
   <ellipse cx="32" cy="13" rx="10" ry="3.5"/>
   <path d="M31 53C22 44 12 43 5 24l13 7C11 23 10 17 11 12c12 7 18 19 20 41Z"/>
   <path d="M33 53c9-9 19-10 26-29l-13 7c7-8 8-14 7-19-12 7-18 19-20 41Z"/>
   <path d="M12 24 28 46M17 32l12 16M52 24 36 46M47 32 35 48"/>
  </svg>`;
 if(symbol==='custom-pyramid-eye') return `
  <svg class="crystal-pyramid-eye" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
   <path d="M12 4 20 18H4L12 4Z"/>
   <path d="M8 12.8c2.2-2.1 5.8-2.1 8 0-2.2 2.1-5.8 2.1-8 0Z"/>
   <circle cx="12" cy="12.8" r="1.2"/>
  </svg>`;
 if(symbol==='custom-heaven-decree') return `
  <svg class="crystal-heaven-decree" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- A sealed heavenly decree with wings, rather than a generic document. -->
      <path d="M31.8 5.5 33.2 9.8 37.5 11.2 33.2 12.6 31.8 16.8 30.4 12.6 26.1 11.2 30.4 9.8Z" fill="currentColor"/>
      <path d="M22.5 21.3C16.3 16.8 10.7 17.3 5.5 20.1c3.5 8.7 8.6 13.1 16.7 13.2M21.9 27.6C15.3 25.9 10.4 26.5 7.7 29.1c3.9 6.6 8.2 8.9 14.5 7.8M22 34.6c-5.1 1.5-8.4 4.3-9.4 7.1 4.8 3.3 8.5 3.6 12.3 1" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" opacity=".88"/>
      <path d="M41.5 21.3c6.2-4.5 11.8-4 17-1.2-3.5 8.7-8.6 13.1-16.7 13.2M42.1 27.6c6.6-1.7 11.5-1.1 14.2 1.5-3.9 6.6-8.2 8.9-14.5 7.8M42 34.6c5.1 1.5 8.4 4.3 9.4 7.1-4.8 3.3-8.5 3.6-12.3 1" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" opacity=".88"/>
      <path d="M23.2 18.5H40.8V42.2c0 2.3-2.2 4-4.8 4H28c-2.6 0-4.8-1.7-4.8-4V18.5Z" fill="#a56a29" fill-opacity=".32" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M27.5 24.2h9M27.5 28.2h9M27.5 32.2h5" stroke="#ffebbd" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M32 35.1a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4Z" fill="#e6b660" stroke="#ffebbd" stroke-width="1.3"/>
      <path d="m32 37.3 1 2.1 2.3.3-1.7 1.7.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.7 2.3-.3Z" fill="#5d382e"/>
      <path d="m28.3 45-2.2 7.5 5.5-3.1M35.7 45l2.2 7.5-5.5-3.1" stroke="#ffde91" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M16 13.5 17 16l2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1ZM48 13.5l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z" fill="currentColor" opacity=".78"/>
    </svg>
 `;
 if(symbol==='custom-future') return `<svg class="crystal-future" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 32c7-10 15-15 25-15s18 5 25 15c-7 10-15 15-25 15S14 42 7 32Z" stroke-width="2.8"/><circle cx="32" cy="32" r="9" stroke-width="2.5"/><circle cx="32" cy="32" r="4" fill="currentColor" stroke="none"/></svg>`;
 if(symbol==='custom-victory') return `<svg class="crystal-victory" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5h14v8a7 7 0 0 1-14 0V5ZM9 8H4v3a6 6 0 0 0 5 6M23 8h5v3a6 6 0 0 1-5 6M16 20v6M10 28h12M12 26h8"/><path d="m16 8 1.1 2.3 2.5.4-1.8 1.8.4 2.5-2.2-1.2-2.2 1.2.4-2.5-1.8-1.8 2.5-.4Z" fill="currentColor" stroke="none"/></svg>`;
 if(symbol==='custom-victory-2') return `<svg class="crystal-victory-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 9 6 5 5-9 5 9 6-5-3 15H8L5 9ZM9 27h14M8 21h16"/><path d="m16 15 2.5 2.5L16 20l-2.5-2.5Z" fill="currentColor" stroke="none"/></svg>`;
 if(symbol==='custom-purpose') return `<svg class="crystal-purpose" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="16" cy="16" r="12"/><path d="m22 10-3.5 8.5L10 22l3.5-8.5Z" fill="currentColor" fill-opacity=".22"/><path d="M16 4v3M16 25v3M4 16h3M25 16h3"/></svg>`;
 if(symbol==='custom-no-entry') return `
  <svg class="crystal-no-entry" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
   <circle cx="12" cy="12" r="8"/>
   <path d="M7.2 12h9.6" stroke-width="2.8"/>
  </svg>`;
 return `<i data-lucide="${symbol}" aria-hidden="true"></i>`;
};
let items=[],purchased=new Set(),filter=filters[0],frame;
const demoProvider=provider;
// The bundle is an entitlement only, never a 26th episode in the catalog.
const comboOffer={"order":26,"product_id":"3kpRugMZ9kcqGz5uB8hHTH","purchase_page_id":"7Echtd95a3DKgSgkR75adL","purchase_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_7Echtd95a3DKgSgkR75adL_lp","is_free":false};
const comboOrders=[23,25];
const hasCombo=()=>purchased.has(comboOffer.order);
const expandCombo=orders=>{
 const result=new Set(orders);
 if(result.has(comboOffer.order))for(const order of comboOrders)result.add(order);
 return result;
};
// A purchased bundle unlocks the same internal episode pages as individual purchases.
const featuredDestination=(e,internal=false)=>{
 if(purchased.has(e.order))return destination(e,purchased,internal);
 return internal?'https://t.me/post#'+encodeURIComponent(comboOffer.purchase_page_id):comboOffer.purchase_url;
};
const sdk=window.notibot;
const accessProvider=new NotibotAccessProvider(sdk);
let embedded=window.parent!==window,connected=false,accessState='waiting',refreshVersion=0;
const paymentMemoryKey='osokin-pending-episode-v1';
const paymentMemoryLifetime=15*60*1000;
function readPendingPayment(){
 try{
  const data=JSON.parse(sessionStorage.getItem(paymentMemoryKey)||'null');
  if(data&&Number.isInteger(data.order)&&data.order>0&&Date.now()-data.at>=0&&Date.now()-data.at<paymentMemoryLifetime)return data.order;
 }catch(error){/* iOS private mode may deny storage */}
 return null;
}
let pendingOrder=readPendingPayment(),connectedIdentity=null,repurchaseOrder=null,repurchaseConfirmUntil=0;
function rememberPendingPayment(order){
 pendingOrder=order;
 try{sessionStorage.setItem(paymentMemoryKey,JSON.stringify({order,at:Date.now()}));}catch(error){}
 updateStatus();
}
function forgetPendingPayment(){
 pendingOrder=null;
 repurchaseOrder=null;repurchaseConfirmUntil=0;
 try{sessionStorage.removeItem(paymentMemoryKey);}catch(error){}
 updateStatus();
}
let scanBaseline=new Set(),scanTarget=null;
const purchaseRecheck=createPurchaseRecheck({
 canRun:()=>embedded&&connected&&items.length>0&&!document.hidden,
 check:async()=>{
  const refreshed=await refresh(true,{silent:true});
  if(!refreshed)return false;
  if(scanTarget!==null)return purchased.has(scanTarget);
  return [...purchased].some(order=>!scanBaseline.has(order));
 }
});
function startPurchaseRecheck(initialDelay=0){
 if(!embedded||!connected||!items.length||document.hidden)return;
 if(pendingOrder!==null&&purchased.has(pendingOrder))forgetPendingPayment();
 scanTarget=pendingOrder;
 scanBaseline=new Set(purchased);
 purchaseRecheck.start(initialDelay);
}
function updateEnvironment(){
 $('.demo').hidden=embedded;
 $('.profile').hidden=embedded;
 $('.access-tools').hidden=!embedded;
 $('.footer').hidden=embedded;
 $('.footer').textContent='Демонстрация интерфейса. Тестовые покупки не являются настоящими.';
}
function showMessage(message=''){
 const notice=$('#integration-status');
 notice.textContent=message;notice.hidden=!message;
}
function updateStatus(){
 if(embedded&&(!sdk||accessState==='error')){
  showMessage('Не удалось обновить доступ. Если вы уже оплатили эфир, не оплачивайте повторно — обратитесь в поддержку.');
 }else showMessage('');
}
function syncEnvironment(user){
 const identity=user?.id!=null?String(user.id):sdk?.user?.id!=null?String(sdk.user.id):null;
 // Treat a new user as a new security context; never reuse their entitlements.
 if(connected&&identity!==null&&connectedIdentity===identity){
  if(items.length)startPurchaseRecheck(0);
  return;
 }
 if(connectedIdentity!==null&&identity!==null&&identity!==connectedIdentity)forgetPendingPayment();
 if(identity!==null)connectedIdentity=identity;
 purchaseRecheck.stop();
 connected=true;embedded=true;
 refreshVersion++;purchased=new Set();accessState='waiting';
 // Clear the featured paid badge when the SDK switches user context.
 window.OSOKIN_VERIFIED_ACCESS=null;
 document.dispatchEvent(new Event('osokin:entitlements-reset'));
 updateEnvironment();
 if(items.length)void refresh(true).then(()=>startPurchaseRecheck(3000));else updateStatus();
}
updateEnvironment();updateStatus();
sdk?.onUpdate(syncEnvironment);
function layout(){
 const map=$('.constellation');if(!map)return;
 const nodes=[...map.querySelectorAll('.orbit-node')];
 const geometry=treeGeometry(nodes.length,map.clientWidth,nodes.map(n=>n.offsetHeight));
 map.style.height=geometry.height+'px';
 nodes.forEach((n,i)=>{n.style.setProperty('--x',geometry.positions[i][0]+'px');n.style.setProperty('--y',geometry.positions[i][1]+'px');});
 const svg=map.querySelector('svg');svg.setAttribute('viewBox',`0 0 ${map.clientWidth} ${geometry.height}`);
 // Measure the actual outer circles after positioning: links must stop at their rims,
 // never shine through the delicate symbols inside a crystal.
 const mapRect=map.getBoundingClientRect();
 const discs=nodes.map(node=>{
  const rect=node.querySelector('.orbit-disc').getBoundingClientRect();
  return {x:rect.left-mapRect.left+rect.width/2,y:rect.top-mapRect.top+rect.height/2,r:Math.min(rect.width,rect.height)/2+1};
 });
 svg.innerHTML=geometry.links.map(([a,b])=>{
  const p=discs[a],q=discs[b],dx=q.x-p.x,dy=q.y-p.y,distance=Math.hypot(dx,dy);
  if(distance<=p.r+q.r)return '';
  const ux=dx/distance,uy=dy/distance;
  const oa=nodes[a].classList.contains('purchased'),ob=nodes[b].classList.contains('purchased');
  return `<line data-a="${a}" data-b="${b}" x1="${p.x+ux*p.r}" y1="${p.y+uy*p.r}" x2="${q.x-ux*q.r}" y2="${q.y-uy*q.r}" class="${oa&&ob?'owned-link':'next-link'}" style="--link:#b9c3e6"/>`;
 }).join('');
}
// Collapse simultaneous redraw requests into one animation frame.
function schedule(){
 if(frame)return;
 frame=requestAnimationFrame(()=>{frame=0;layout();});
}
// Featured item uses exactly the same access state as the tree.
function renderFeatured(){
 for(const link of document.querySelectorAll('#osokin-featured-preview .osokin-featured-link')){
  const e=items.find(item=>item.order===Number(link.dataset.order));
  if(!e)continue;
  const owned=purchased.has(e.order);
  link.classList.toggle('purchased',owned);
  link.querySelector('.osokin-featured-owned-mark').hidden=!owned;
  link.href=comboOrders.includes(e.order)?featuredDestination(e,false):destination(e,purchased,false);
  link.setAttribute('aria-label',e.title+(owned?' — куплен, открыть':' — подробнее'));
 }
}
function render(){
 renderFeatured();
 const publicItems=items.filter(e=>!e.hidden);
 const visible=selectEpisodes(publicItems,filter,purchased);
 $('#episode-filter').value=filter;
 $('#count').textContent=`Показано ${visible.length} из ${publicItems.length} · Доступно ${publicItems.filter(e=>available(e,purchased)).length}`;
 const unlocked=publicItems.filter(e=>available(e,purchased)).length;
 const percent=publicItems.length?Math.round(unlocked/publicItems.length*100):0;
 $('#library-progress-value').textContent=`${percent}%`;
 $('#library-progress-detail').textContent=`${unlocked} из ${publicItems.length} эфиров открыто`;
 $('#library-progress-fill').style.width=`${percent}%`;
 $('#library-progress-bar').setAttribute('aria-valuenow',String(percent));
 $('#om-screen').innerHTML=visible.length?`<div class="constellation" aria-label="Дерево эфиров"><svg class="constellation-links" aria-hidden="true"></svg>${visible.map(e=>{const open=available(e,purchased),status=e.is_free?'Бесплатный':open?(embedded?'Куплен':'Куплен · демо'):(embedded&&accessState!=='ready'?'Проверяем доступ':'Не куплен');return `<a class="orbit-node ${open?'purchased':'locked'}" data-order="${e.order}" style="--topic:${e.order===27?'#ffda88':colors[(e.order-1)%colors.length]}" href="${escape(destination(e,purchased,embedded))}" aria-label="${escape(e.title)} — ${status}" title="${escape(e.description)}"><span class="orbit-disc">${crystalIcon(e.title)}${!e.is_free&&purchased.has(e.order)?'<span class="owned-mark" aria-hidden="true">✓</span>':''}</span><span class="orbit-title">${escape(e.title)}</span></a>`;}).join('')}</div>`:'<p class="empty">Здесь пока нет эфиров. Выберите другой фильтр.</p>';
 globalThis.lucide?.createIcons();
 schedule();
}
function controls(){
 $('#purchases').innerHTML=items.filter(e=>!e.is_free&&!e.hidden).map(e=>`<label><input type="checkbox" data-purchase="${e.order}" ${purchased.has(e.order)?'checked':''}>${escape(e.title)}</label>`).join('')+`<label><input type="checkbox" data-purchase="26" ${hasCombo()?'checked':''}>Комбо (тестовая покупка)</label>`;
}
async function refresh(forceRefresh=false,{silent=false}={}){
 const version=++refreshVersion;
 if(!embedded){
  const state=await demoProvider.refresh();
  if(version!==refreshVersion)return false;
  purchased=expandCombo(state.purchased);controls();render();updateStatus();return true;
 }
 if(!connected){accessState='waiting';updateStatus();if(!silent)render();return false;}
 if(!silent){accessState='loading';updateStatus();render();}
 const before=new Set(purchased);
 let succeeded=false;
 try{
  const state=await accessProvider.refresh([...items,comboOffer],{forceRefresh});
  if(version!==refreshVersion)return false;
  purchased=expandCombo(state.purchased);
  accessState='ready';
  succeeded=true;
  // Let the separate featured crystal reuse the verified SDK response.
  // Do not make a second parallel Notibot purchase request for it.
  const verifiedAccess={purchasedOrders:[...purchased].filter(order=>order!==comboOffer.order),comboPurchased:hasCombo()};
  window.OSOKIN_VERIFIED_ACCESS=verifiedAccess;
  document.dispatchEvent(new CustomEvent('osokin:entitlements-updated',{
   detail:verifiedAccess
  }));
  if(pendingOrder!==null&&purchased.has(pendingOrder))forgetPendingPayment();
 }catch(error){
  if(version!==refreshVersion)return false;
  accessState='error';
  if(!silent)purchased=new Set();
 }
 const changed=before.size!==purchased.size||[...before].some(order=>!purchased.has(order));
 updateStatus();
 // Background checks should not rebuild 20 crystals while the user scrolls.
 if(!silent||changed)render();
 return succeeded;
}
let refreshTimer,lastReturnCheck=0;
function refreshAfterReturn(){
 if(!embedded||!connected||!items.length)return;
 if(document.hidden){purchaseRecheck.stop();return;}
 clearTimeout(refreshTimer);
 refreshTimer=setTimeout(()=>{
  if(Date.now()-lastReturnCheck<2000)return;
  lastReturnCheck=Date.now();
  startPurchaseRecheck(0);
 },250);
}
$('#episode-filter').innerHTML=filters.map(f=>`<option value="${f}">${f}</option>`).join('');
$('#episode-filter').addEventListener('change',event=>{filter=event.target.value;render();});
$('#scenario').addEventListener('change',async e=>{if(embedded)return;provider.setScenario(e.target.value,items);await refresh();});
$('#purchases').addEventListener('change',async e=>{if(embedded||!e.target.matches('[data-purchase]'))return;const id=Number(e.target.dataset.purchase);e.target.checked?provider.purchased.add(id):provider.purchased.delete(id);await refresh();});
$('#refresh').addEventListener('click',()=>{void refresh(true);});
$('#refresh-access').addEventListener('click',()=>{void refresh(true);});
window.addEventListener('focus',refreshAfterReturn);
window.addEventListener('pageshow',event=>{if(event.persisted)refreshAfterReturn();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(refreshTimer);purchaseRecheck.stop();}else refreshAfterReturn();});
document.addEventListener('click',event=>{
 const link=event.target.closest('#om-screen a.orbit-node, #osokin-featured-preview .osokin-featured-link');
 if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 if(embedded&&!connected){showMessage('Попробуйте ещё раз через несколько секунд.');return;}
 const episode=items.find(e=>e.order===Number(link.dataset.order));
 if(!episode){showMessage('Каталог ещё загружается. Попробуйте ещё раз.');return;}
 if(embedded&&!episode.is_free&&accessState!=='ready'){updateStatus();return;}
 const featured=link.classList.contains('osokin-featured-link')&&comboOrders.includes(episode.order);
 const isPurchase=!episode.is_free&&!purchased.has(episode.order);
 const checkoutOrder=featured&&isPurchase?comboOffer.order:episode.order;
 const target=featured?featuredDestination(episode,embedded):destination(episode,purchased,embedded);
 if(embedded&&isPurchase&&pendingOrder===checkoutOrder){
  if(repurchaseOrder!==checkoutOrder||Date.now()>=repurchaseConfirmUntil){
   // Avoid a browser-native dialog and an accidental duplicate payment.
   repurchaseOrder=checkoutOrder;
   repurchaseConfirmUntil=Date.now()+30000;
   // Only on a deliberate repeated checkout attempt, not on page load.
   showMessage('Если оплата уже прошла, не оплачивайте повторно. Если оплаты не было, нажмите на кристалл ещё раз.');
   startPurchaseRecheck(0);return;
  }
  repurchaseOrder=null;repurchaseConfirmUntil=0;
 }
 try{
  if(embedded&&sdk){
   if(isPurchase){rememberPendingPayment(checkoutOrder);startPurchaseRecheck(3000);}
   sdk.openLink(target);
  }else window.location.assign(featured?featuredDestination(episode,false):destination(episode,purchased,false));
 }catch(error){showMessage('Не удалось открыть эфир. Попробуйте ещё раз.');}
});
// Telegram WebView may change a scroll area's HEIGHT during scrolling.
// Recalculate the constellation only when its WIDTH changes; render() itself
// calls schedule() whenever the filter or purchased state changes.
const observedScreen=$('#om-screen');
let observedScreenWidth=null;
new ResizeObserver(entries=>{
 const width=entries[0]?.contentRect.width ?? observedScreen.clientWidth;
 if(observedScreenWidth!==null&&Math.abs(width-observedScreenWidth)<.5)return;
 observedScreenWidth=width;
 schedule();
}).observe(observedScreen);
document.fonts.ready.then(schedule);
try{
 if(window.OSOKIN_CATALOG){items=window.OSOKIN_CATALOG;}
 else{const response=await fetch('data/episodes.json?v=20261224-soul',{cache:'no-store'});if(!response.ok)throw Error('catalog');items=await response.json();}
 // The 21st episode was published on 29 Nov. A previously cached catalog
 // may still mark it hidden; use its genuine product ID to distinguish it.
 if(!Array.isArray(items))throw Error('INVALID_CATALOG');
 // Correct the paid access page even when an older catalog is injected.
 items=items.map(e=>e.product_id==='4gMIJYwAeMPiqpUXi0FTlg'?{...e,access_page_id:'6UKMZn2JXMERdLhat4jpqH',access_url:'https://t.me/Info_aboutyou_bot/aboutme?startapp=a_6UKMZn2JXMERdLhat4jpqH_lp'}:e);
 items=items.map(item=>item.order===21&&item.product_id==='1TnkPJ4HQ6TT0vJXzLT3Mw'
  ? {...item,hidden:false}:item);
 // Recover episode 22 if a previously cached catalog was supplied.
 const publishedEpisode={"order":22,"title":"Практикум: подсмотреть в своё будущее","description":"","is_free":false,"hidden":false,"purchase_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_11jlxfM6KniV4i1rMb4YY4_lp","access_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_1Eld7lKUSfg3MVxRUVKwKv_lp","purchase_page_id":"11jlxfM6KniV4i1rMb4YY4","access_page_id":"1Eld7lKUSfg3MVxRUVKwKv","product_id":"1h2GWkrZXOiqf7egP6oihO"};
 if(items.some(e=>e.order===22&&e.product_id!==publishedEpisode.product_id))throw Error('CATALOG_ORDER_CONFLICT');
 if(!items.some(e=>e.order===22))items=items.concat(publishedEpisode);
 // Recover published episodes from older cached catalogs.
 const publishedAdditions=[{"order":29,"title":"Места силы","description":"","is_free":false,"hidden":false,"product_id":"0QXXT0zg2EgubFcrbbyFMy","purchase_page_id":"0iATsSGwj151IycL5746CX","access_page_id":"1KG7XJzyCyVoK2IAvdaVhl","purchase_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_0iATsSGwj151IycL5746CX_lp","access_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_1KG7XJzyCyVoK2IAvdaVhl_lp"},{"order":30,"title":"Уровни Души","description":"","is_free":false,"hidden":false,"product_id":"4GOINZhL7Fm7AGPGF6vaRj","purchase_page_id":"3mqYmMW4OjCATXFdn9vbPM","access_page_id":"7fGm4hEmbVI0g1SZ7kj1pD","purchase_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_3mqYmMW4OjCATXFdn9vbPM_lp","access_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_7fGm4hEmbVI0g1SZ7kj1pD_lp"},{"order":28,"title":"Практики: Радость Тела и Ума","description":"","is_free":false,"hidden":false,"product_id":"5xK5ERp6uF0QRLMjfgKqg7","purchase_page_id":"5TAZoni819nxFDvrgKQ8sn","access_page_id":"2TQFBxnkXhSlJnGK6vEpp1","purchase_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_5TAZoni819nxFDvrgKQ8sn_lp","access_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_2TQFBxnkXhSlJnGK6vEpp1_lp"},{"order":27,"title":"Правила отношений М+Ж","description":"","is_free":false,"hidden":false,"product_id":"73sEwocpBNto8D8m2lGxOD","purchase_page_id":"5HjZliIb1YN0RJafED47NZ","access_page_id":"0ELR77ocDbp1EuWcWEtewz","purchase_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_5HjZliIb1YN0RJafED47NZ_lp","access_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_0ELR77ocDbp1EuWcWEtewz_lp"},{"order":23,"title":"Непобедимый человек","description":"Для тех, кто вечно проигрывает и хочет выиграть в этой жизни","is_free":false,"hidden":false,"purchase_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_2SwCGw5XhfAIi9s0axWdj6_lp","access_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_27d1mtQjlgimuJDunMxf0R_lp","purchase_page_id":"2SwCGw5XhfAIi9s0axWdj6","access_page_id":"27d1mtQjlgimuJDunMxf0R","product_id":"185HbyIoD4EACi3DekWjKC"},{"order":24,"title":"Предназначение","description":"","is_free":false,"hidden":false,"purchase_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_2TD20aMrqD7ISfaEbaKiBO_lp","access_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_0FYFl6oOl2HcUASBUzNWcj_lp","purchase_page_id":"2TD20aMrqD7ISfaEbaKiBO","access_page_id":"0FYFl6oOl2HcUASBUzNWcj","product_id":"3bwvZbgEt4mzvbh9KHSqdX"},{"order":25,"title":"Непобедимый человек 2","description":"","is_free":false,"hidden":false,"purchase_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_3ujKhIHKU8HkDuPMLrUUHs_lp","access_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_2B2FnEJEmHLd02wIALNVgd_lp","purchase_page_id":"3ujKhIHKU8HkDuPMLrUUHs","access_page_id":"2B2FnEJEmHLd02wIALNVgd","product_id":"2DljB0cYQAGZKXgQz6zYyU"}];
 for(const episode of publishedAdditions){
  if(items.some(e=>e.order===episode.order&&e.product_id!==episode.product_id))throw Error('CATALOG_ORDER_CONFLICT');
  if(!items.some(e=>e.order===episode.order))items.push(episode);
 }
 items=items.slice().sort((a,b)=>a.order-b.order);
 if(pendingOrder!==null&&pendingOrder!==comboOffer.order&&!items.some(item=>item.order===pendingOrder&&!item.is_free))forgetPendingPayment();
 await refresh(embedded);
 if(embedded&&connected)startPurchaseRecheck(3000);
}catch(error){$('#om-screen').textContent='Не удалось загрузить каталог. Обновите страницу или проверьте локальный сервер.';console.error(error);}
