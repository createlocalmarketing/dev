'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const {packs,images,credits}=require('./story-images/index.json');
const used=new Set();
function photo(name){
 const p=images[name];
 if(!p||used.has(name))throw Error('Check story photo '+name);
 used.add(name);
 const pre='/assets/stories/';
 const [src,w,h]=p.variants.at(-1);
 // Panoramas need enough native height for the cover crop as well as width.
 const sizes=['blog','news'].includes(name)?'(max-width: 450px) 83vw, (max-width: 900px) 420px, (max-width: 1460px) 420px, 480px':!/^r\d+$/.test(name)?'480px':['r12','r17','r24'].includes(name)?'960px':'(max-width: 750px) 96vw, 960px';
 const set=p.variants.map(([file,width])=>pre+file+' '+width+'w').join(', ');
 return '<img src="'+pre+src+'" width="'+w+'" height="'+h+'" loading="lazy" decoding="async" alt="'+p.alt.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')+'" sizes="'+sizes+'" srcset="'+set+'">';
}
function hydrate(html,key){
 return html.replace(/<div data-review-visual="(\d+)"><\/div>/g,(_,i)=>'<div data-review-visual="'+i+'">'+photo('r'+i)+'</div>')
 .replace(/<div data-news-visual><\/div>/g,()=>'<div data-news-visual>'+photo(key||'home')+'</div>');
}
hydrate.prepare=function(out){
 if(used.size!==58||credits.length!==58||new Set(credits.map(x=>x.asset)).size!==58)throw Error('Check review and news photo count '+used.size);
 const dir=path.join(out,'assets/stories');
 fs.mkdirSync(dir,{recursive:true});
 const pending=new Map(Object.values(images).flatMap(r=>r.variants.map(([name,w,h,sha])=>[name,sha])));
 for(const pack of packs){
  for(const [name,data] of Object.entries(require('./story-images/'+pack))){
   const file=Buffer.from(data,'base64');
   if(pending.get(name)!==crypto.createHash('sha256').update(file).digest('hex'))throw Error('Missing or duplicated story image '+name);
   fs.writeFileSync(path.join(dir,name),file);pending.delete(name);
  }
 }
 if(pending.size)throw Error('Incomplete delivery of review photographs');
};
module.exports=hydrate;
