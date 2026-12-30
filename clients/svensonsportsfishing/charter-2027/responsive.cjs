'use strict';
// Keep the original fallback and all intrinsic dimensions. The sizes values
// include extra source width for portraits and wide photos cropped to card height.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const library = path.join(__dirname,'responsive-library');
const digest = buf => createHash('sha256').update(buf).digest('hex');

function prepare(out){
  const {packs,sources} = require('./responsive-library/index.json');
  const dir = path.join(out,'assets/responsive');
  fs.mkdirSync(dir,{recursive:true});
  const available = new Set();
  for(const [name,hash] of Object.entries(packs)){
    const bytes = fs.readFileSync(path.join(library,name));
    if (digest(bytes)!==hash) throw new Error('Invalid responsive pack '+name);
    for(const [file,encoded] of Object.entries(JSON.parse(bytes))){
      fs.writeFileSync(path.join(dir,file), Buffer.from(encoded,'base64'));
      available.add(file);
    }
  }
  const touched = new Set();
  function walk(parent){
    for (const ent of fs.readdirSync(parent,{withFileTypes:true})){
      const f=path.join(parent,ent.name);
      if(ent.isDirectory()){
        if(ent.name!=='assets') walk(f);
        continue;
      }
      if(ent.name!=='index.html') continue;
      const html=fs.readFileSync(f,'utf8');
      const result=html.replace(/<img\b[^>]*>/gi, tag=>{
        const src=tag.match(/\ssrc="([^"]+)"/)?.[1];
        const data=sources[src];
        if(!data || !data.widths.length || tag.includes(' srcset=')) return tag;
        if(digest(fs.readFileSync(path.join(out,src)))!==data.sha256) return tag;
        const candidates=data.widths.map(w=>{
          const name=path.basename(src,'.webp')+'-'+w+'.webp';
          if(!available.has(name)) throw new Error('Missing derivative '+name);
          return '/assets/responsive/'+name+' '+w+'w';
        });
        candidates.push(src+' '+data.width+'w');
        touched.add(src);
        return tag.replace(' src="',' sizes="'+data.sizes+'" srcset="'+candidates.join(', ')+'" src="');
      });
      if (result!==html) fs.writeFileSync(f,result);
    }
  }
  walk(out);
  console.log('Responsive photos:', touched.size,'of',Object.keys(sources).length,'eligible originals.');
}
module.exports={prepare};
