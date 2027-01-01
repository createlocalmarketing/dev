'use strict';
const ships=require('./ports.json'), images=require('./vessels.json');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const keys=Object.keys(ships).map(name=>[name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),name]);
const map=new Map(keys);
if(new Set(Object.values(images).map(item=>item.source)).size!==keys.length)throw Error('Missing or repeated ship source');
function details(slug){
 const id=slug.split('/').at(-1), name=map.get(id);
 if(!name)return null;
 const img=images[id], src='/assets/vessels/'+id+'.webp';
 if(!img||!img.width||!img.height||!img.alt||!img.author||!img.source||!img.license)throw Error('Incomplete record '+id);
 const credit=`<figcaption>${img.port?'Ketchikan scenery · ':''}<a href="${esc(img.source)}">${esc(img.author)}</a> · ${img.terms?`<a href="${esc(img.terms)}">${esc(img.license)}</a>`:esc(img.license)} · Cropped and resized</figcaption>`;
 return {src,img,picture:`<img src="${src}" width="${img.width}" height="${img.height}" alt="${esc(img.alt)}" fetchpriority="high" decoding="async">${credit}`};
}
function roster(url,slug){
 const id=slug.split('/').at(-1), name=map.get(id);
 const rows=name?ships[name].dates.map(([d,a,b])=>[d+' · '+a+' – '+b+' Alaska time',url+'#stop-'+d]):keys.map(([key,n])=>[n,url+key+'/']);
 return {'@type':'ItemList','@id':url+'#list',numberOfItems:rows.length,name:name?name+' Ketchikan calls in 2027':'Ketchikan cruise calendar by vessel',itemListElement:rows.map(([label,link],i)=>({'@type':'ListItem',position:i+1,name:label,url:link}))};
}
module.exports={details,roster};
