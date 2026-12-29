'use strict';
// One registry drives HTML, the browser's responsive choices, and share previews.
// Keep every original asset available for historical links and cached pages.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const packs = { ...require('./media-seo.json'), ...require('./media-seo-wide.json') };
const photos = {
  ...structuredClone(require('./shore-guides.json').photos),
  'trip-island': { slug: 'angler-holding-flatfish-by-boat-cabin', width: 262, height: 349, alt: 'An angler holds a flatfish in front of the boat cabin' },
  'ketchikan-rainforest-tour': { slug: 'ketchikan-rainforest-tour', width: 640, height: 427, alt: 'A guide and visitors on a gravel trail in the rainforest' }
};
const translated = {
  de: 'Ein Angler zeigt bei Sonnenuntergang einen Lachs an Bord',
  es: 'Un pescador muestra un salmón a bordo al atardecer',
  fr: 'Un pêcheur présente un saumon à bord au coucher du soleil',
  ja: '夕暮れの船上でサーモンを手にする釣り客'
};
const byName = {};
const heroSizes = '(max-width: 800px) 96vw, (max-width: 1440px) 50vw, 720px';
const cardSizes = 'auto, (max-width: 720px) 94vw, 420px';
for (const [id, data] of Object.entries(packs)) {
  if (!data.product) continue;
  const size = id === 'locker-alaska-wildlife-hoodie' ? 768 : 1000;
  photos[id] = {slug:id, width:size, height:size, product:true};
}
for (const [id, p] of Object.entries(photos)) {
  p.id = id;
  byName[id] = byName[p.slug] = p;
  p.source = '/assets/' + id + (p.product ? '.jpg' : '.webp');
  p.src = (id === p.slug ? '/assets/' : '/assets/field/') + p.slug + '.webp';
  // Both the per-page renderer and the final asset pass use these paths.
  p.variants = [384,688].filter(w => packs[id]?.[w] && w < p.width)
    .map(width=>({width,src:p.src.replace('.webp','-'+width+'.webp')}));
  if (p.variants.length) p.srcset = [...p.variants,p].map(x=>x.src+' '+x.width+'w').join(', ');
}
function photo(src) {
  return byName[(src || '').split('/').pop().split('.')[0]];
}
function escape(value) {
  return value.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
}
function altFor(p, lang) {
  return p.id === 'guest-catch' && translated[lang] || p.alt;
}
function images(html, lang='en', lazy=false) {
  let first = !lazy;
  return html.replace(/<img\b[^>]*>/gi, tag => {
    const p = photo(tag.match(/\ssrc="([^"]+)"/)?.[1]);
    if (!p) return tag;
    const hero = first && !p.product;
    first = false;
    const alt = tag.match(/\salt="([^"]*)"/)?.[1];
    const label = alt === '' || p.product || (lang !== 'en' && p.id !== 'guest-catch')
      ? alt || '' : escape(altFor(p,lang));
    const extra = tag.replace(/\s(?:alt|src|sizes|srcset|loading|decoding|fetchpriority|width|height)="[^"]*"/gi,'').replace(/\s*\/?\s*>$/,'');
    const priority = hero ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
    const responsive = p.srcset ? ' srcset="'+p.srcset+'" sizes="'+(hero ? heroSizes : cardSizes)+'"' : '';
    return extra+' src="'+p.src+'" alt="'+label+'" width="'+p.width+'" height="'+p.height+'" decoding="async" '+priority+responsive+'>';
  });
}
function share(html, lang) {
  const meta = html.match(/<meta property="og:image" content="(https?:\/\/[^/]+)([^"]+)">/);
  if (!meta) return html;
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  const p = Array.from(main.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/g), m=>photo(m[1])).find(x=>x && !x.product) || photo(meta[2]);
  if (!p || p.product) return html;
  const url = meta[1]+p.src, caption = altFor(p,lang);
  const {width,height} = p;
  html = html.replace(/<meta (?:name|property)="(?:og:image:(?:alt|width|height|type|secure_url)|twitter:image(?::alt|:src)?)"[^>]*>/gi,'')
    .replace(meta[0], [
      ['og:image',url],['og:image:type','image/webp'],['og:image:width',width],['og:image:height',height],
      ['og:image:alt',caption],['twitter:image',url],['twitter:image:alt',caption]
    ].map(([name,content])=>'<meta '+(name.startsWith('og:')?'property':'name')+'="'+name+'" content="'+escape(String(content))+'">').join(''));
  // Context photography belongs to the page, never to an unrelated business listing.
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi,(tag,raw)=>{
    const data = JSON.parse(raw);
    const nodes = data['@graph'] || [].concat(data);
    for (const node of nodes) {
      if (node.primaryImageOfPage || node['@id']?.endsWith('#page')) {
        node.primaryImageOfPage = {'@type':'ImageObject',url,width,height,caption};
      }
      if (['Article','BlogPosting'].includes(node['@type'])) node.image = Array.isArray(node.image) ? [url] : url;
    }
    return tag.replace(raw,()=>JSON.stringify(data).replace(/</g,'\\u003c'));
  });
}
function transform(html,rel) {
  const lang = html.match(/<html[^>]* lang="([a-z]+)/i)?.[1] || 'en';
  html = images(html,lang).replace(/(data-photo|poster)="([^"]+)"/gi, (tag,attr,src)=>{
    const p = photo(src);
    return p ? attr+'="'+p.src+'"' : tag;
  });
  return share(html,lang);
}
function prepare(out) {
  const file = src => path.join(out,src);
  fs.mkdirSync(file('assets/field'),{recursive:true});
  for (const p of Object.values(photos)) {
    const data = packs[p.id];
    const source = file(p.source);
    if (!fs.existsSync(source)) throw new Error('Missing source image '+p.source);
    // A replaced original must never be paired with old thumbnails or product photography.
    if (data && createHash('sha256').update(fs.readFileSync(source)).digest('hex') !== data.hash) {
      throw new Error('Refresh image derivatives for changed source '+p.source);
    }
    if (p.product) {
      fs.writeFileSync(file(p.src),Buffer.from(data.product,'base64'));
      continue;
    }
    if (p.src !== p.source && !fs.existsSync(file(p.src))) fs.copyFileSync(source,file(p.src));
    for (const {src,width} of p.variants) {
      fs.writeFileSync(file(src), Buffer.from(data[width],'base64'));
    }
  }
  prepareBrowserFiles(out);
}
module.exports = Object.assign(transform,{prepare,images,photos,share});

// Apply only to the build output. The planner and account templates keep their
// original logic and accessible labels. Only their image attributes change.
function prepareBrowserFiles(out) {
  function edit(name, rewrite) {
    const filename = path.join(out,name);
    if (!fs.existsSync(filename)) return;
    const old = fs.readFileSync(filename,'utf8');
    const updated = rewrite(old);
    if (updated !== old) fs.writeFileSync(filename,updated);
  }
  for (const name of ['actions.css','charter-brand.css','places.css','waterfront.css','style.css','angler.css']) {
    edit(name,css=>css
      .replace(/url\(\/?assets\/([\w-]+)\.webp\)/g, (s,id)=>photos[id]?'url('+photos[id].src+')':s)
      .replace(/(\[src\$="\/?)([\w-]+)\.webp/g, (s,prefix,k)=>{
        const p = photos[k] || photos['ketchikan-'+k];
        return p ? prefix+p.slug+'.webp' : s;
      }));
  }
  edit('waterfront.js',s=>s.replaceAll('/assets/hero-poster.webp',photos['hero-poster'].src));
  edit('site.js',s=>s.replace("$('#viewer img').src=img.src;",
    "const full=$('#viewer img');full.width=Number(img.getAttribute('width'));full.height=Number(img.getAttribute('height'));full.src=img.src;"));
  edit('visual-menu.js',s=>{
    const at = s.lastIndexOf(')("<div');
    if (at < 0) return s;
    const markup = JSON.parse(s.trimEnd().slice(at+2,-2));
    return s.slice(0,at+2)+JSON.stringify(images(markup,'en',true))+');';
  });
  edit('showcase.js',s=>{
    const ids = {}, registry = {};
    for (const {id,slug,src,srcset,width,height,alt,product} of Object.values(photos)) {
      if (product) continue;
      ids[slug] = id;
      registry[id] = {src,srcset,width,height,alt};
    }
    const helper = [
      'const photoAliases='+JSON.stringify(ids)+', photoFiles='+JSON.stringify(registry)+';',
      "function photoKey(url) {const key=url.split('/').pop().split('.')[0];return photoAliases[key]||key;}",
      'function loadPhoto(pic,img,alt) {',
      '  const p=photoFiles[photoKey(img)];',
      "  if(!p){pic.alt=alt;pic.src='/assets/'+img+'.webp';return;}",
      "  pic.alt=lang==='en'?p.alt:alt;pic.width=p.width;pic.height=p.height;",
      "  if(p.srcset){pic.sizes='"+cardSizes+"';pic.srcset=p.srcset;}",
      '  pic.src=p.src;',
      '}'
    ].join('\n');
    return s.replace(/\b(i|image|img|pic)\.src\.split\('\/'\)\.pop\(\)\.split\('\.'\)\[0\]/g, 'photoKey($1.src)')
      .replace("pic.alt=alt;pic.src='/assets/'+img+'.webp';",'loadPhoto(pic,img,alt);')
      .replace("'use strict';",()=>"'use strict';\n"+helper+'\n');
  });
  const charterPhotos = ['boat-salmon','boat-crew','salmon-trip','catch-halibut','combo-trip','hero-poster'];
  function attributes(ids,bySlug=false) {
    return JSON.stringify(Object.fromEntries(ids.map(id=>{
      const p = photos[id];
      const attrs = 'src="'+p.src+'" width="'+p.width+'" height="'+p.height+'" decoding="async"'+
        (p.srcset ? ' srcset="'+p.srcset+'" sizes="(max-width: 640px) 86vw, 384px"' : '');
      return [bySlug ? p.slug : id,attrs];
    })));
  }
  edit('book.js',s=>{
    const vars = "const plannerPhotoFiles="+attributes(charterPhotos)+";\n"+
      "const plannerPhoto=url=>plannerPhotoFiles[url?.split('/').pop().split('.')[0]] || plannerPhotoFiles['hero-poster'];\n";
    return s.replace('const images = ',()=>vars+'const images = ')
      .replace(/<img src="\$\{(image|images\[key\]|images\[q\.species\])\}"/g,'<img ${plannerPhoto($1)}')
      .replace('<img src="${base}assets/boat-salmon.webp"', '<img ${plannerPhotoFiles["boat-salmon"]}');
  });
  edit('deals-home.js',s=>{
    const ids = ['trip-gear','catch-halibut','salmon','salmon-trip','license-guide','combo-trip'];
    return s.replace('const campaigns = ',()=>'const dealPhotos='+attributes(ids,true)+';\n  const campaigns = ')
      .replace('width="840" height="420" loading="lazy" decoding="async" src="/assets/field/${file}.webp"', 'loading="lazy" ${dealPhotos[file]}');
  });
  edit('catalog.js',s=>s.replace(/"cover":"([\w-]+)"/g,(tag,key)=>{
    const p = photos[key];
    return p ? '"cover":"'+p.src.slice('/assets/'.length,-5)+'"' : tag;
  }));
}
