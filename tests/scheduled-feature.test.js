import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {selectEpisodes,destination,filters} from '../src/domain.js';

const main=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const preview=readFileSync(new URL('../design-2.html',import.meta.url),'utf8');
const episodes=JSON.parse(readFileSync(new URL('../data/episodes.json',import.meta.url),'utf8'));
const app=readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
const heaven=episodes.find(e=>e.title==='Небесная Канцелярия');
const energy=episodes.find(e=>e.title==='Энергообмен');

test('approved 21st episode is visible in tree, filters and progress on main and preview',()=>{
 assert.equal(episodes.length,21);
 assert.equal(episodes.filter(e=>!e.hidden).length,21);
 assert.equal(new Set(episodes.map(e=>e.order)).size,21);
 assert.equal(heaven?.hidden,false);
 assert.equal(heaven?.order,21);
 assert.equal(heaven?.product_id,'1TnkPJ4HQ6TT0vJXzLT3Mw');
 assert.equal(heaven?.purchase_page_id,'38iscsQh91iXT76FEtcLhS');
 assert.equal(heaven?.access_page_id,'3xBocyoJp7lCRrHxrz0EbX');
 assert.equal(selectEpisodes(episodes,filters[0],new Set()).length,21);
 assert.equal(selectEpisodes(episodes,filters[1],new Set()).length,4);
 assert.equal(selectEpisodes(episodes,filters[3],new Set()).length,17);
 assert.equal(destination(heaven,new Set(),true),'https://t.me/post#'+heaven.purchase_page_id);
 assert.equal(destination(heaven,new Set([21]),true),'https://t.me/post#'+heaven.access_page_id);
});
test('approved Energy Exchange promotion is identical in main and sole preview',()=>{
 assert.equal(energy?.order,19);
 assert.equal(episodes.filter(e=>e.order===19).length,1);
 for(const page of [main,preview]){
  assert.equal((page.match(/<section id="osokin-featured-preview"/g)||[]).length,1);
  assert.ok(page.includes('>АКЦИЯ</span>'));
  assert.ok(page.includes('>Энергообмен</span>'));
  assert.ok(!page.includes('>НОВИНКА</span>'));
  assert.ok(page.includes('<span class="orbit-disc"><i data-lucide="repeat-2"></i></span>'));
  assert.ok(page.includes('class="osokin-featured-owned-mark" aria-hidden="true" hidden>✓</span>'));
  assert.ok(page.includes('data-order="'+energy.order+'"'));
  assert.ok(page.includes('data-product-id="'+energy.product_id+'"'));
  assert.ok(page.includes('data-purchase-page-id="'+energy.purchase_page_id+'"'));
  assert.ok(page.includes('data-access-page-id="'+energy.access_page_id+'"'));
  assert.ok(page.includes('href="'+energy.purchase_url+'"'));
  assert.ok(page.includes('data-access-url="'+energy.access_url+'"'));
  assert.ok(page.includes('osokin:entitlements-updated'));
  assert.ok(page.includes('mark.hidden=!owned'));
  assert.ok(!page.includes('window.confirm('));
  assert.ok(!page.includes('Ожидаем подтверждение оплаты'));
  assert.ok(page.includes('Написать в поддержку в Telegram'));
  assert.ok(page.includes('Написать в поддержку в МАХ'));
  assert.ok(page.includes('<script type="module" src="src/app.js?v=20261129-heaven-icon"></script>'));
  assert.ok(!page.includes('OSOKIN_CATALOG'));
 }
});
test('main is immediately published, without the past timed release',()=>{
 assert.ok(main.includes('<title>Виталий Осокин — Библиотека эфиров</title>'));
 assert.ok(main.includes('id="osokin-energy-promo-controller"'));
 assert.ok(!main.includes('osokin-featured-launch-schedule'));
 assert.ok(!main.includes('id="osokin-featured-preview" hidden'));
 assert.ok(!main.includes('src="src/featured-preview.js'));
});
test('sole preview keeps its permanent address and same promotion',()=>{
 assert.ok(preview.includes('<title>Виталий Осокин — Библиотека эфиров · Дубль</title>'));
 assert.ok(preview.includes('id="osokin-preview-energy-controller"'));
 assert.ok(!preview.includes('osokin-preview-catalog-21'));
 assert.ok(!preview.includes('episode.order===21?{...episode,hidden:false}:episode'));
});
test('SDK entitlements, ownership checks and the no-popup rule remain intact',()=>{
 assert.ok(app.includes("new CustomEvent('osokin:entitlements-updated'"));
 assert.ok(app.includes("new Event('osokin:entitlements-reset')"));
 assert.ok(app.includes("const state=await accessProvider.refresh(items,{forceRefresh})"));
 assert.ok(!app.includes('window.confirm('));
 assert.ok(!app.includes('Ожидаем подтверждение оплаты'));
 assert.ok(app.includes("data/episodes.json?v=20261129-live21"));
 assert.ok(app.includes("item.order===21&&item.product_id==='1TnkPJ4HQ6TT0vJXzLT3Mw'"));
 assert.ok(app.includes("? {...item,hidden:false}:item"));
});

test('21st crystal shows the exact approved heavenly decree and not generic sparkles',()=>{
 const css=readFileSync(new URL('../assets/design-2.css',import.meta.url),'utf8');
 assert.ok(app.includes("'небесная канцелярия':'custom-heaven-decree'"));
 assert.ok(app.includes("if(symbol==='custom-heaven-decree')"));
 assert.ok(app.includes('class="crystal-heaven-decree"'));
 assert.ok(app.includes('A sealed heavenly decree with wings, rather than a generic document.'));
 assert.ok(app.includes('M23.2 18.5H40.8V42.2'));
 assert.ok(app.includes('m32 37.3 1 2.1'));
 assert.ok(css.includes('.orbit-node[data-order="21"] .orbit-disc svg.crystal-heaven-decree'));
 for(const html of [main,preview]) {
  assert.ok(html.includes('src="src/app.js?v=20261129-heaven-icon"'));
  assert.ok(html.includes('href="assets/design-2.css?v=20261129-heaven-icon"'));
 }
});
