'use strict';
const fs=require('node:fs'),path=require('node:path');
const profile=require('./google-stories.json');
const names={
 axel:'Fishing captain who grew up around Knudson Cove and Clover Pass in Ketchikan.',
 leif:'Ketchikan fishing captain who caught his a 39-pound king at Knudson Cove as a child.',
 conner:'Svenson captain who grew up fishing and crabbing on Hood Canal and began guiding in 2020.',
 sammy:'Captain on the Svenson Sportfishing roster for private trips out of Clover Pass Marina.'
};
// The date records this edition of the page. It is not a claim about a merchant's operating hours.
module.exports.prepare=out=>{
 const address='https://svenson.createlocalmarketing.com/';
 if(!profile.source?.includes('place_id:')||!profile.name)throw Error('No operator profile');
 for(const file of fs.readdirSync(out,{recursive:true}).filter(f=>f.endsWith('index.html'))){
  const f=path.join(out,file),old=fs.readFileSync(f,'utf8');
  const slug=file.slice(0,-10);
  const dated=/^(directory|deals)\//.test(slug)&&!old.includes('class="gc-note"');
  let marked=false;
  let s=old.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,(m,a,j,b)=>{
   const block=JSON.parse(j);
   if(!block['@graph'])return m;
   const items=block['@graph'],page=items.find(n=>n['@id']===address+slug+'#page');
   if(!page)return m;
   for(const node of items){
    if(node['@id']===address+'#site' && node['@type']==='WebSite')node.alternateName='Svenson Sport Fishing';
    if(node['@id']===address+'#operator'){
     node.sameAs=Array.from(new Set([].concat(node.sameAs||[],profile.source)));
     node.image=address+'assets/field/ketchikan-salmon-sunset-charter.webp';
    }
    if(slug==='captains/'&&node['@type']==='Person'&&names[node['@id'].split('#')[1]])node.description=names[node['@id'].split('#')[1]];
   }
   if(dated&&old.includes('</main>')&&page.inLanguage==='en'){
    page.dateModified='2026-12-30';
    marked=true;
   }
   return a+JSON.stringify(block).replaceAll('<','\\u003c')+b;
  });
  if(marked){
   const note=slug.startsWith('directory/business/')?'Directory entry':slug.startsWith('directory/')?'Local guide':'Offer guide';
   s=s.replace('</main>','<div class="max sv-edition">'+note+' updated <time datetime="2026-12-30">December 30, 2026</time> · <a href="/editorial-policy/">Editorial policy</a></div></main>');
  }
  if(s!==old)fs.writeFileSync(f,s);
 }
};
