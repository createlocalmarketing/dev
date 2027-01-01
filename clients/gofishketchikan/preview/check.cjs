'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const read=file=>fs.readFileSync(file,'utf8');
const words=text=>text.toLowerCase().replace(/<[^>]*>/g,' ').match(/[\p{Letter}\p{Number}]+/gu)||[];
module.exports=(dist,entries)=>{
 const seen=new Map();
 function unique(key,route){
   assert(!seen.has(key),'Reused '+key.slice(0,100)+' on '+route+' and '+seen.get(key));
   seen.set(key,route);
 }
 const origin='https://gofish.createlocalmarketing.com';
 const routes=new Set(entries.map(e=>e.route));
 const required=['/','/gallery/','/contact/','/gofish-ketchikan-charters-information/','/boat/','/getting-here/','/map/','/faq/','/your-guide/','/book.html','/cruise-ships/'];
 required.forEach(r=>assert(routes.has(r),'Missing original route '+r));
 let count=0,calls=0;
 for(const {route} of entries){
   const html=read(path.join(dist,route,route.endsWith('/')?'index.html':''));
   const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]||'';
   assert.equal((main.match(/<h1\b/g)||[]).length,1,route);
   assert(html.includes('content="noindex,nofollow"')&&html.includes('rel="canonical" href="'+origin+route+'"'),route);
   const social=html.match(/property="og:image" content="([^"]+)"/)?.[1];
   assert(social?.startsWith(origin+'/assets/'),route+' social photo');
   unique('social '+social,route);
   const doc=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
   assert(doc['@graph'].some(p=>p.url===origin+route),route+' schema');
   for(const [,p] of main.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/g)){
     const tokens=words(p);
     if(tokens.length>=7)unique('copy '+tokens.join(' '),route);
   }
   for(const [tag,src] of main.matchAll(/<img\b[^>]*src="([^"]+)"[^>]*>/g)){
     assert(/alt="[^"]+"/.test(tag)&&/width="\d+"/.test(tag)&&/height="\d+"/.test(tag),src);
     unique('asset '+createHash('sha256').update(fs.readFileSync(path.join(dist,src))).digest('hex'),route);
     count++;
   }
   for(const [,href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
     const target=new URL(href,origin).pathname;
     assert(fs.existsSync(path.join(dist,target)),route+' links to '+target);
   }
   if(route.startsWith('/cruise-ships/')&&route!=='/cruise-ships/')calls+=(main.match(/id="stop-\d{4}-\d{2}-\d{2}"/g)||[]).length;
 }
 const ships=Object.values(require('./ports.json'));
 assert.equal(calls,ships.reduce((total,s)=>total+s.dates.length,0),'Port calls');
 assert.equal(count,require('./photos.json').length+ships.length,'Single-use photos');
 console.log('Verified',count,'separate editorial photos and',calls,'port dates');
};
