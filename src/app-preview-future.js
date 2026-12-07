import {filters,available,selectEpisodes,destination,treeGeometry} from './domain.js?v=20261121-hidden21';
import {DemoAccessProvider,NotibotAccessProvider} from './access-provider.js';
import {createPurchaseRecheck} from './purchase-recheck.js';
const provider=new DemoAccessProvider();
const $=s=>document.querySelector(s);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const colors=['#c5a7f2','#8ecfe1','#dfb2ba','#e7cd87'];
// One delicate Lucide outline per broadcast topic; crystal styling remains unchanged.
const topicSymbols={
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
 if(symbol==='custom-future') return `<svg class="crystal-future" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="32" cy="31" r="20" fill="currentColor" fill-opacity=".08" stroke-width="1.7"/><path d="M17 33q15-18 30 0-15 18-30 0Z" stroke-width="1.8"/><circle cx="32" cy="33" r="6.4" fill="currentColor" fill-opacity=".17" stroke-width="1.5"/><path d="M32 29.5 33 32l2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z" fill="#eafaff" stroke="none"/><path d="M20 49 15 56h34l-5-7M21 56h22" stroke-width="1.8"/><path d="M32 12V6M29 9h6M10 15l1.5 3.5L15 20l-3.5 1.5L10 25l-1.5-3.5L5 20l3.5-1.5Z M54 10l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="currentColor" stroke-width=".8"/><path d="M18 22a16 16 0 0 1 7-6M48 40a16 16 0 0 1-6 7" stroke="#eafaff" stroke-opacity=".7" stroke-width="1.5"/></svg>`;
 if(symbol==='custom-no-entry') return `
  <svg class="crystal-no-entry" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
   <circle cx="12" cy="12" r="8"/>
   <path d="M7.2 12h9.6" stroke-width="2.8"/>
  </svg>`;
 return `<i data-lucide="${symbol}" aria-hidden="true"></i>`;
};
let items=[],purchased=new Set(),filter=filters[0],frame;
const demoProvider=provider;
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
// Preview-only featured item uses exactly the same access state as the tree.
function renderFeatured(){
 const link=$('.osokin-featured-link');
 const e=items.find(item=>item.order===22);
 if(!link||!e)return;
 const owned=purchased.has(e.order);
 link.classList.toggle('purchased',owned);
 link.querySelector('.osokin-featured-owned-mark').hidden=!owned;
 link.href=destination(e,purchased,false);
 link.setAttribute('aria-label',e.title+(owned?' — куплен, открыть эфир':' — открыть страницу эфира'));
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
 $('#om-screen').innerHTML=visible.length?`<div class="constellation" aria-label="Дерево эфиров"><svg class="constellation-links" aria-hidden="true"></svg>${visible.map(e=>{const open=available(e,purchased),status=e.is_free?'Бесплатный':open?(embedded?'Куплен':'Куплен · демо'):(embedded&&accessState!=='ready'?'Проверяем доступ':'Не куплен');return `<a class="orbit-node ${open?'purchased':'locked'}" data-order="${e.order}" style="--topic:${colors[(e.order-1)%colors.length]}" href="${escape(destination(e,purchased,embedded))}" aria-label="${escape(e.title)} — ${status}" title="${escape(e.description)}"><span class="orbit-disc">${crystalIcon(e.title)}${!e.is_free&&purchased.has(e.order)?'<span class="owned-mark" aria-hidden="true">✓</span>':''}</span><span class="orbit-title">${escape(e.title)}</span></a>`;}).join('')}</div>`:'<p class="empty">Здесь пока нет эфиров. Выберите другой фильтр.</p>';
 globalThis.lucide?.createIcons();
 schedule();
}
function controls(){
 $('#purchases').innerHTML=items.filter(e=>!e.is_free&&!e.hidden).map(e=>`<label><input type="checkbox" data-purchase="${e.order}" ${purchased.has(e.order)?'checked':''}>${escape(e.title)}</label>`).join('');
}
async function refresh(forceRefresh=false,{silent=false}={}){
 const version=++refreshVersion;
 if(!embedded){
  const state=await demoProvider.refresh();
  if(version!==refreshVersion)return false;
  purchased=state.purchased;controls();render();updateStatus();return true;
 }
 if(!connected){accessState='waiting';updateStatus();if(!silent)render();return false;}
 if(!silent){accessState='loading';updateStatus();render();}
 const before=new Set(purchased);
 let succeeded=false;
 try{
  const state=await accessProvider.refresh(items,{forceRefresh});
  if(version!==refreshVersion)return false;
  purchased=state.purchased;
  accessState='ready';
  succeeded=true;
  // Let the separate featured crystal reuse the verified SDK response.
  // Do not make a second parallel Notibot purchase request for it.
  const verifiedAccess={purchasedOrders:[...purchased]};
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
 if(embedded&&!episode.is_free&&!purchased.has(episode.order)&&pendingOrder===episode.order){
  if(repurchaseOrder!==episode.order||Date.now()>=repurchaseConfirmUntil){
   // Avoid a browser-native dialog and an accidental duplicate payment.
   repurchaseOrder=episode.order;
   repurchaseConfirmUntil=Date.now()+30000;
   // Only on a deliberate repeated checkout attempt, not on page load.
   showMessage('Если оплата уже прошла, не оплачивайте повторно. Если оплаты не было, нажмите на кристалл ещё раз.');
   startPurchaseRecheck(0);return;
  }
  repurchaseOrder=null;repurchaseConfirmUntil=0;
 }
 try{
  if(embedded&&sdk){
   const isPurchase=!episode.is_free&&!purchased.has(episode.order);
   if(isPurchase){rememberPendingPayment(episode.order);startPurchaseRecheck(3000);}
   sdk.openLink(destination(episode,purchased,true));
  }else window.location.assign(destination(episode,purchased,false));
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
 else{const response=await fetch('data/episodes.json?v=20261129-live21',{cache:'no-store'});if(!response.ok)throw Error('catalog');items=await response.json();}
 // The 21st episode was published on 29 Nov. A previously cached catalog
 // may still mark it hidden; use its genuine product ID to distinguish it.
 if(!Array.isArray(items))throw Error('INVALID_CATALOG');
 items=items.map(item=>item.order===21&&item.product_id==='1TnkPJ4HQ6TT0vJXzLT3Mw'
  ? {...item,hidden:false}:item);
 // The new item exists only in this preview module, never in the shared catalog.
 const previewEpisode={"order":22,"title":"Практикум: подсмотреть в своё будущее","description":"","is_free":false,"hidden":false,"purchase_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_11jlxfM6KniV4i1rMb4YY4_lp","access_url":"https://t.me/Info_aboutyou_bot/aboutme?startapp=a_1Eld7lKUSfg3MVxRUVKwKv_lp","purchase_page_id":"11jlxfM6KniV4i1rMb4YY4","access_page_id":"1Eld7lKUSfg3MVxRUVKwKv","product_id":"1h2GWkrZXOiqf7egP6oihO"};
 if(items.some(e=>e.order===22&&e.product_id!==previewEpisode.product_id))throw Error('PREVIEW_ORDER_CONFLICT');
 items=items.filter(e=>e.order!==22).concat(previewEpisode);
 if(pendingOrder!==null&&!items.some(item=>item.order===pendingOrder&&!item.is_free))forgetPendingPayment();
 await refresh(embedded);
 if(embedded&&connected)startPurchaseRecheck(3000);
}catch(error){$('#om-screen').textContent='Не удалось загрузить каталог. Обновите страницу или проверьте локальный сервер.';console.error(error);}
