'use strict';
const fs=require('node:fs'), path=require('node:path');
const sizes=require('./port-sizes.json');
const origin='https://svenson.createlocalmarketing.com';
const schema=/<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
function ports(html, slug, operator, site) {
  const [width,height]=sizes[slug];
  const social=origin+'/assets/social-2027/'+slug+'.webp';
  const root=JSON.parse(html.match(schema)[1]), [crumb,page]=root['@graph'];
  const url=page.url, list=page.mainEntity;
  const hero=html.match(/<figure><img src="\/assets\/ports\/[^"]+" alt="([^"]+)"/);
  if(!hero || !url || !list || !operator || !site) throw Error('Missing ship data for '+slug);
  crumb['@id']=url+'#breadcrumb';
  const ref=id=>({'@id':id});
  Object.assign(page,{'@id':url+'#page',isPartOf:ref(site['@id']),publisher:ref(operator['@id']),
    breadcrumb:ref(crumb['@id']),inLanguage:'en',
    primaryImageOfPage:{'@type':'ImageObject',url:social,width:1200,height:630,caption:hero[1].replaceAll('&amp;','&')}});
  list['@id']=url+'#calls';
  list.name ||= 'Cruise ships calling at Ketchikan in 2027';
  list.numberOfItems=list.itemListElement.length;
  for(const item of list.itemListElement){
    if(!item.url){
      const date=item.name.match(/^\d{4}-\d{2}-\d{2}/);
      if(!date) throw Error('Missing sailing date on '+slug);
      item.url=url+'?date='+date[0]+'#schedule';
    }
  }
  root['@graph'].push(operator,site);
  return html.replace('<figure><img src="/assets/ports/', '<figure><img width="'+width+'" height="'+height+'" src="/assets/ports/')
    .replace(/<meta property="og:image" content="[^"]+">/,'<meta property="og:image" content="'+social+'"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:image" content="'+social+'">')
    .replace(schema,()=>'<script type="application/ld+json">'+JSON.stringify(root).replaceAll('<','\\u003c')+'</script>');
}
function* documents(root) {
  for (const item of fs.readdirSync(root,{withFileTypes:true})){
    const full=path.join(root,item.name);
    if(item.isDirectory() && !['assets','dashboard','account'].includes(item.name)) yield* documents(full);
    if(item.isFile() && ['index.html','book.html'].includes(item.name)) yield full;
  }
}
exports.prepare=out=>{
  const read=name=>fs.readFileSync(path.join(out,name),'utf8');
  const graph=JSON.parse(read('cruise-ship-fishing/index.html').match(schema)[1])['@graph'];
  const [operator,site]=['operator','site'].map(id=>graph.find(node=>node['@id']===origin+'/#'+id));
  require('./visitor-photos.cjs').prepare(out);
  require('./guide-hd.cjs').prepare(out);
  require('./visitor-entities.cjs').prepare(out);
  const css=['visitor-fixes.css','photo-cards.css','visitor-entities.css'].map(name=>fs.readFileSync(path.join(__dirname,name),'utf8')).join('\n');
  fs.writeFileSync(path.join(out,'visitor-fixes.css'),css);
  fs.copyFileSync(path.join(__dirname,'text-crew.js'),path.join(out,'text-crew.js'));
  const routes=[];
  for(const file of documents(out)){
    const rel=path.relative(out,file), route='/'+rel.replace(/index\.html$/,'');
    let html=read(rel);
    if(!html.includes('class="max foot-grid"') || html.includes('http-equiv="refresh"'))continue;
    if(route.startsWith('/cruise-ships/'))html=ports(html,route.split('/').at(-2),operator,site);
    if(route==='/cruise-ship-fishing/') html=html.replace('Your cruise berth determines where you meet your driver.', 'Look for a berth number or the words Ward Cove on your itinerary. If it says tender, ask when the first boat will put passengers ashore. Send that detail to your driver before agreeing on a pickup time.').replace('<a href="/cruise-ships/#ships">Look up','<a class="sv-port-date-link" href="/cruise-ships/#ships">Look up');
    if(route==='/')html=html.replace('class="sv-trip-box" href="./rates/"','class="sv-trip-box" href="#private-rates"');
    if(['/hiking-trails/','/inside-ketchikan/history/'].includes(route))
      html=html.replace('class="max byline">Svenson Sportfishing ','class="max byline">Written by Svenson Sportfishing, Ketchikan charter operator ');
    if(route==='/contact/')html=html.replace('<section class="hb max"','<div id="crew-text" class="max"></div><script defer src="/text-crew.js?v=1"></script><section class="hb max"');
    html=html.replace('<p>Clover Pass Marina<br>Ketchikan, Alaska</p>','<p>Clover Pass Marina<br>708 North Point Higgins Road<br>Ketchikan, AK 99901<br>Charters by appointment</p>')
      .replace('</head>','<link rel="stylesheet" href="/visitor-fixes.css?v=20261231a"></head>');
    fs.writeFileSync(file,html);
    if(route!=='/book.html' && html.includes('rel="canonical" href="'+origin+route+'"'))routes.push(route);
  }
  // This preview remains noindex and disallowed. Never add account, staff or checkout URLs.
  const links=routes.sort().map(route=>'  <url><loc>'+origin+route+'</loc></url>');
  fs.writeFileSync(path.join(out,'sitemap.xml'),['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',...links,'</urlset>',''].join('\n'));
  fs.writeFileSync(path.join(out,'llms.txt'),[
    '# Svenson Sportfishing','', '> Private fishing charters from Clover Pass Marina in Ketchikan, Alaska. Call or text (907) 617-7465 for availability. This preview does not accept live reservations or payments.',
    '', '## Plan a trip','',
    '- [Compare charters]('+origin+'/ketchikan-fishing-charters/)',
    '- [Seasonal fishing guide]('+origin+'/fishing-seasons/ketchikan/)',
    '- [Ketchikan port calls]('+origin+'/cruise-ships/)',
    '- [Rates per angler]('+origin+'/rates/)',
    '- [Contact the crew]('+origin+'/contact/)',''
  ].join('\n'));
};
