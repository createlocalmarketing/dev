'use strict';
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const {packs,registry}=require('./photo-library/catalog.json');
const credits=require('./photo-library/sources.json');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
function markup(p,role,first=false){
 if(!p)throw Error('Missing source for '+role);
 const cls=role==='shortcut'?'sv-short-image ':role==='fit'?'sv-choice-image ':'';
 return '<img class="'+cls+'charter-original" src="/assets/charter/'+p.file+'" alt="'+esc(p.alt)+'" width="'+p.width+'" height="'+p.height+'" decoding="async" loading="'+(first?'eager" fetchpriority="high':'lazy')+'" data-slot="'+role+'">';
}
function prepare(out){
 const dir=path.join(out,'assets/charter');
 fs.mkdirSync(dir,{recursive:true});
 const byName=new Map(credits.map(r=>[r.file,r]));
 for(const attr of ['source','file','sha256','alt']){
  if(new Set(credits.map(v=>v[attr])).size!==credits.length)throw Error('Duplicate photo '+attr);
 }
 for(const file of packs){
  for(const [name,b64] of Object.entries(require('./photo-library/'+file))){
   const bytes=Buffer.from(b64,'base64'),record=byName.get(name);
   if(!record||createHash('sha256').update(bytes).digest('hex')!==record.sha256)throw Error('Invalid image '+name);
   fs.writeFileSync(path.join(dir,name),bytes);
   byName.delete(name);
  }
 }
 if(byName.size)throw Error('Unpacked media incomplete');
 const script=path.join(out,'visual-menu.js'),text=fs.readFileSync(script,'utf8');
 const boundary=text.lastIndexOf(')("<div');
 if(boundary<0)throw Error('Missing generated menu');
 let slot=0;
 const body=JSON.parse(text.slice(boundary+2,text.lastIndexOf(');'))).replace(/<img [^>]*>/g,()=>markup(registry.nav[slot++],'menu'));
 if(slot!==registry.nav.length)throw Error('Menu change requires a revised photo plan');
 fs.writeFileSync(script,text.slice(0,boundary+2)+JSON.stringify(body)+');\n');
}
function cards(html,key){
 const picks=(registry[key||'home']||[]).slice(0,8);
 if(!html.includes('sv-trip-boxes')&&!html.includes('sv-fit-card'))return html;
 let shortcuts=0,options=0;
 html=html.replace(/<a class="sv-trip-box"[^>]*>\s*/g,tag=>tag+markup(picks[shortcuts++],'shortcut'))
 .replace(/<article class="sv-fit-card"[^>]*>\s*/g,tag=>tag+markup(picks[4+options++],'fit'));
 if(options!==4||shortcuts!==4||picks.length!==8)throw Error('Incomplete card images on '+key);
 return html;
}
module.exports={prepare,cards,markup,registry};
function illustrate(html,key){
 const rows=registry[key];
 if(!rows||![1,9].includes(rows.length))return html;
 const p=rows.at(-1);
 // Keep real business names separate from generic editorial photographs.
 const profile=key.startsWith('directory/business/');
 const figure='<figure class="coast-photo" style="--native:'+p.width+'px;--photo-height:'+p.height+'px">'+markup(p,'guide',true)+(profile?'<figcaption>Illustrative photo · '+esc(p.alt)+'</figcaption>':'')+'</figure>';
 const before=html;
 if(profile)html=html.replace('<aside>','<aside>'+figure);
 else if(key.startsWith('deals/'))html=html.replace('<div class="sv-panel">','<div class="sv-panel"><div class="sv-still scene">'+figure+'</div>');
 else if(html.includes('class="frame coast-index"'))html=html.replace('<div class="frame coast-index">','<div class="frame coast-index">'+figure);
 else html=html.replace('</h1>','</h1>'+figure);
 if(html===before)throw Error('Missing image placement for '+key);
 return html;
}
module.exports.illustrate=illustrate;
