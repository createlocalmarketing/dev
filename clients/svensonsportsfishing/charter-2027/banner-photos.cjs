'use strict';
// Keep the original thumbnails for small archive tiles only. In the large
// charter and story banners use full-size photos from the Svenson collection.
const wake=['hero-poster',1280,720,'A charter boat leaves a long wake in the Inside Passage'];
const shots={
 'salmon':['salmon-action',960,786,'An angler holds a salmon beside the boats at the marina'],
 'fishing-line':['combo-trip',1067,800,'Salmon and bottom fish on the rack at Clover Pass Marina'],
 'trip-island':['trip-gear',1066,800,'Anglers beside their halibut at Clover Pass Marina'],
 'boat-gear':['salmon-trip',1067,800,'Three anglers holding salmon beside the boat’s trolling rods'],
 'boat-salmon':wake, 'boat-halibut':wake
};
module.exports=function bannerPhotos(html,rel){
 const changes=new Map();
 if(rel==='events/index.html'){
  const assets=new Map(Object.values(require('./shore-guides.json').photos).map(photo=>[photo.slug,photo]));
  html=html.replace(/<img [^>]*src="\/assets\/field\/([^"]+)\.webp"[^>]*>/g,(tag,slug)=>{
   const asset=assets.get(slug);
   if(!asset||tag.includes(' width='))return tag;
   return tag.replace('<img ','<img width="'+asset.width+'" height="'+asset.height+'" ');
  });
 }
 const result=html.replace(/<section class="(?:hero|band|sv-fits)(?: [^"]*)?"[^>]*>[\s\S]*?<\/section>/g,section=>
  section.replace('assets/svenson-hero-background.mp4','assets/ketchikan-harbor-clover-passage.mp4')
   .replace(/<img [^>]*src="[^"]*\/assets\/([a-z-]+)\.webp"[^>]*>/g,(tag,file)=>{
    const replacement=shots[file];
    if(!replacement)return tag;
    const [name,width,height,alt]=replacement;
    changes.set(file,name);
    return tag.replace('/assets/'+file+'.webp','/assets/'+name+'.webp')
      .replace(/alt="[^"]*"/,'alt="'+alt+'"')
      .replace(/\bwidth="\d+"/,'width="'+width+'"').replace(/\bheight="\d+"/,'height="'+height+'"');
   }));
 if(!changes.size)return result;
 return result.replace(/<head\b[\s\S]*?<\/head>/,head=>{
  for(const [file,name] of changes)head=head.replaceAll('/assets/'+file+'.webp','/assets/'+name+'.webp');
  return head;
 });
};
