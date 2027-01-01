'use strict';
const fs=require('node:fs');
const path=require('node:path');
const decode=s=>s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&nbsp;/g,' ');
const clean=s=>decode(s.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim());
function attr(tag,k){return decode(tag.match(new RegExp('(?:^|\\s)'+k+'="([^"]*)"'))?.[1]||'')}
function canonical(html){
 const href=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
 if(!href)throw Error('Expected an absolute canonical URL');
 return new URL(href);
}
function schema(html,edit){
 return html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,(raw,before,json,after)=>{
  const data=JSON.parse(json);
  if(!edit(data))return raw;
  return before+JSON.stringify(data).replaceAll('<','\\u003c')+after;
 });
}
// Read both the prices and the merchant destinations from the same product
// selectors guests use. An unavailable style photograph is never guessed.
function shop(html){
 const page=canonical(html);
 const products=new Map();
 for(const [,article] of html.matchAll(/<article class="sv-product">([\s\S]*?)<\/article>/g)){
  const design=clean(article.match(/<h3>(.*?)<\/h3>/s)?.[1]||'');
  const description=clean(article.match(/<p>(.*?)<\/p>/s)?.[1]||'');
  for(const [,div,link,style,price] of article.matchAll(/<div ([^>]*data-style="\d+"[^>]*)>\s*<a ([^>]+)>([^<]+)<b>\$([\d.]+)<\/b>/g)){
   const url=new URL(attr(link,'href'));
   if(url.origin!=='https://svenslocker.com'||!url.pathname.startsWith('/full-catalog/p/')||
      !design||!description||!/^\d+\.\d{2}$/.test(price))throw Error('Unexpected apparel option for '+design);
   const photo=attr(div,'data-photo');
   const common={name:design+' '+clean(style),description,url:url.href};
   if(photo)common.image=new URL(photo,page).href;
   const id=page.href+'#'+url.pathname.split('/').pop();
   const product={'@type':'Product','@id':id,...common,offers:{
    '@type':'Offer','@id':id+'-offer',...common,priceCurrency:'USD',price
   }};
   if(products.has(url.href)&&JSON.stringify(products.get(url.href))!==JSON.stringify(product))throw Error('Conflicting product details '+url.href);
   products.set(url.href,product);
  }
 }
 if(!products.size)throw Error('No visible apparel prices');
 let connected=false;
 const result=schema(html,data=>{
  const collection=data['@graph']?.find(node=>node['@type']==='CollectionPage');
  const list=data['@graph']?.find(node=>node['@type']==='ItemList'&&node['@id']===collection?.mainEntity?.['@id']);
  if(!list)return false;
  const items=[...products.values()];
  list.numberOfItems=items.length;
  list.itemListElement=items.map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,url:item.url,item}));
  const refs=items.flatMap(item=>[item,item.offers]).map(item=>({'@id':item['@id']}));
  const ids=new Set(refs.map(r=>r['@id']));
  collection.mentions=[...[collection.mentions||[]].flat().filter(m=>!ids.has(m['@id'])),...refs];
  connected=true;return true;
 });
 if(!connected)throw Error('Missing collection page or merchandise list');
 return result;
}
// All four photographs already appear in the public site. Point to the
// existing originals so no duplicate pictures or extra downloads are needed.
const crew={
 axel:['halibut-white-underside-close-up','Axel with a halibut'],
 leif:['family-fishing-dock-archive','Leif with his dad at Knudson Cove'],
 conner:['salmon-trolling-rods-downrigger-ketchikan','Conner at the rail'],
 sammy:['ketchikan-salmon-sunset-charter','Sammy with a king salmon']
};
const photo=id=>'/assets/field/'+crew[id][0]+'.webp';
function captains(html){
 const page=canonical(html);
 const found=new Set();
 html=schema(html,data=>{
  for(const node of data['@graph']||[]){
   if(node['@type']!=='Person')continue;
   const id=node['@id'].split('#').pop();
   if(!Object.hasOwn(crew,id))continue;
   node.image=new URL(photo(id),page).href;
   if(id==='leif')node.description=node.description.replace('caught his a 39-pound','caught a 39-pound');
   found.add(id);
  }
  return Array.isArray(data['@graph']);
 });
 if(found.size!==4)throw Error('Expected four captain records');
 if(html.includes('class="crew-photographs"'))return html;
 const camera='<svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 6h4l2-3h6l2 3h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/></svg>';
 const group=ids=>'<div class="crew-photographs">'+ids.map(id=>'<a href="'+photo(id)+'">'+camera+'<span>'+crew[id][1]+'</span></a>').join('')+'</div>';
 html=html.replace(/<section><h2(?: id="(?:axel|leif)")?>[\s\S]*?<\/section>/g,section=>{
  const ids=Object.keys(crew).filter(id=>section.includes('id="'+id+'"'));
  return ids.length?section.replace('</section>',group(ids)+'</section>'):section;
 });
 if(!Object.keys(crew).every(id=>html.includes('href="'+photo(id)+'"')))throw Error('Missing visible captain profile');
 return html;
}
// Contact numbers are listed publicly for these addresses. Do not infer
// opening hours from gas availability or last package pickup times.
const phone={
 // https://local.fedex.com/en-us/ak/ketchikan/ktna
 'fedex-ship-center':['FedEx customer service','(800) 463-3339'],
 // https://www.newsbreak.com/ketchikan-ak/gas and https://www.yellowpages.com/ketchikan-ak/mip/petro-545016177
 'petro-one-town-center':['Station phone','(907) 225-1985']
};
function listing(html,slug){
 let contact;
 html=schema(html,place=>{
  if(![place['@type']].flat().includes('Place'))return false;
  let changed=false;
  if(!place.url){
   const block=html.match(/<div class="dr-links kp-direct">([\s\S]*?)<\/div>/)?.[1]||'';
   const linked=[...block.matchAll(/<a ([^>]+)>([\s\S]*?)<\/a>/g)].find(([,a,b])=>
    /^https:\/\//.test(attr(a,'href'))&&['Website','Directory entry','Visitor guide'].includes(clean(b)));
   if(!linked)throw Error('No confirmed public directory link for '+slug);
   place.url=attr(linked[1],'href');changed=true;
  }
  if(!place.telephone&&Object.hasOwn(phone,slug)){
   const [label,value]=phone[slug];
   place.telephone='+1'+value.replace(/\D/g,'');
   contact='<p>'+label+' <a href="tel:'+place.telephone+'">'+value+'</a></p>';
   changed=true;
  }
  return changed;
 });
 if(contact){
  if(!html.includes('<div class="dr-links kp-direct">'))throw Error('Missing contact block for '+slug);
  html=html.replace('<div class="dr-links kp-direct">',contact+'<div class="dr-links kp-direct">');
 }
 return html;
}
function prepare(out){
 const patch=(route,render)=>{
  const file=path.join(out,route,'index.html');
  const original=fs.readFileSync(file,'utf8'),updated=render(original);
  if(original!==updated)fs.writeFileSync(file,updated);
 };
 patch('shop',shop);
 patch('captains',captains);
 const dir='directory/business';
 for(const slug of fs.readdirSync(path.join(out,dir),{withFileTypes:true})){
  if(slug.isDirectory())patch(path.join(dir,slug.name),html=>listing(html,slug.name));
 }
}
module.exports={prepare};
