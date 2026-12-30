'use strict';
// Run on each visitor page after its main image and schema transforms. The two
// booking examples finish their metadata in a separate pass, before prepare().
const fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto');
const root=path.join(__dirname,'motion-library');
const index=require('./motion-library/index.json');
const movie='fishing-ketchikan-svenson-1080p.mp4';
const base='/assets/guides/';
const version='20261230m2';
const hash=data=>crypto.createHash('sha256').update(data).digest('hex');
const styles=[
 '.wf-player video[data-native],.coast-lesson video[data-native],.sv-film-dialog video[data-native]{width:100%;height:auto!important;max-width:var(--native-width);max-width:calc(var(--native-width) / var(--motion-density,1));display:block;margin-inline:auto;object-fit:contain;aspect-ratio:16/9}',
 '.wf-player .wf-screen,.sv-film-screen{display:grid;align-items:center;justify-items:center;background-color:#03191f}',
 '.hero>video[data-native]{width:100%;height:100%;max-width:1824px;max-height:840px;max-width:calc(1824px / var(--motion-density,1));max-height:calc(840px / var(--motion-density,1));margin:auto;object-fit:cover;mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent),linear-gradient(transparent,#000 8%,#000 92%,transparent);mask-composite:intersect}',
 '.hero>video[data-await-frame]{visibility:hidden}'
].join('\n');
// Respect physical source resolution on high-density screens and at zoom.
// Play non-overlapping shots from the original harbor film on the two routes.
// The original play button remains the sole controller of play/pause intent.
function playback(){
  function size(){
    document.documentElement.style.setProperty('--motion-density',String(Math.max(1,window.devicePixelRatio||1)));
  }
  size();
  window.addEventListener('resize',size,{passive:true});
  const bg=document.querySelector('.hero>video[data-motion-cut]');
  if(!bg)return;
  const [start,end]=bg.dataset.motionCut.split(',').map(Number);
  function scene(){
    if(bg.readyState<1||bg.seeking)return;
    if(bg.currentTime<start-.02||bg.currentTime>=end){
      if(bg.currentTime<start-.02)bg.setAttribute('data-await-frame','');
      bg.currentTime=start;
    }else bg.removeAttribute('data-await-frame');
  }
  for(const event of ['loadedmetadata','playing','seeked','timeupdate'])bg.addEventListener(event,scene);
  scene();
}
function apply(html,key){
  const guide=index.guides[key];
  if(!html.includes('<video'))return html;
  html=html.replace(/<video\b([^>]*)>([\s\S]*?)<\/video>/g,(tag,attrs,inside)=>{
    if(attrs.includes('data-native'))return tag;
    const src=(attrs+' '+inside).match(/\b(?:data-)?src="([^"]+\.mp4)"/)?.[1];
    if(!src)return tag;
    let width,height;
    const cleanPoster=()=>{attrs=attrs.replace(/\s+poster="[^"]*"/g,'')};
    if(guide&&src===base+guide.file+'.mp4'){
      cleanPoster();
      width=guide.movie?1920:1280;
      height=guide.movie?1080:720;
      attrs+=' poster="'+base+guide.file+'.webp"';
      if(guide.movie&&!inside.includes('<track')){
        inside+='<track kind="captions" srclang="en" label="English" src="'+base+guide.file+'.vtt">';
      }
    }else if(src.endsWith('/'+movie)){
      width=1920;height=1080;
      // Only the visible player needs the original title image.
      if(attrs.includes('data-src='))cleanPoster();
    }else if(src.endsWith('/ketchikan-harbor-clover-passage.mp4')){
      width=1824;height=840;
      cleanPoster();
      attrs+=' data-motion-cut="'+(key?'7.3,11.85':'0,5.85')+'"'+(key?' data-await-frame':'');
    }else return tag;
    attrs=attrs.replace(/\s+(?:width|height)="\d+"/g,'');
    return '<video'+attrs+' width="'+width+'" height="'+height+'" data-native="'+width+'" style="--native-width:'+width+'px">'+inside+'</video>';
  });
  if(guide){
    html=html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(tag,json)=>{
      if(!json.includes('VideoObject'))return tag;
      const data=JSON.parse(json);
      for(const item of data['@graph']||[data]){
        if(item['@type']!=='VideoObject'||!item.contentUrl?.endsWith(base+guide.file+'.mp4'))continue;
        item.thumbnailUrl=new URL(base+guide.file+'.webp',item.contentUrl).href;
        if(guide.movie)Object.assign(item,{width:1920,height:1080,encodingFormat:'video/mp4',uploadDate:'2026-12-30'});
      }
      return '<script type="application/ld+json">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>';
    });
  }
  if(!html.includes('data-native='))return html;
  if(!html.includes('/guide-motion.js?')){
    html=html.replace('</head>','<link rel="stylesheet" href="/guide-motion.css?v='+version+'"><script defer src="/guide-motion.js?v='+version+'"></script></head>');
  }
  return html.replace(/\/waterfront\.js\?v=[^"]*/g,'/waterfront.js?v='+version);
}
function prepare(out){
  const folder=path.join(out,base);
  const expected=new Map();
  for(const g of Object.values(index.guides)){
    expected.set(g.file+'.webp',g.poster);
    if(g.movie){
      expected.set(g.file+'.mp4',g.movie);
      expected.set(g.file+'.vtt',g.captions);
    }
  }
  if(new Set(expected.values()).size!==expected.size)throw Error('Repeated guide media in motion-library');
  for(const pack of index.packs){
    const entries=JSON.parse(fs.readFileSync(path.join(root,pack),'utf8'));
    for(const [name,encoded] of Object.entries(entries)){
      const payload=Buffer.from(encoded,'base64');
      if(!expected.has(name)||hash(payload)!==expected.get(name))throw Error('Invalid or repeated guide asset '+name);
      expected.delete(name);
      fs.writeFileSync(path.join(folder,name),payload);
    }
  }
  if(expected.size)throw Error('Missing guide assets '+[...expected.keys()].join(', '));
  fs.writeFileSync(path.join(out,'guide-motion.css'),styles);
  fs.writeFileSync(path.join(out,'guide-motion.js'),'('+playback.toString()+')();');
  // The archive constructs a four-second boat clip only after the guest selects it.
  // Keep the native 640 x 360 frame and never assign the legacy shared poster.
  const player=path.join(out,'waterfront.js');
  const js=fs.readFileSync(player,'utf8').replace(/boat\.poster\s*=\s*['"][^'"]+['"];/,
    "boat.width=640;boat.height=360;boat.dataset.native='640';boat.style.setProperty('--native-width','640px');boat.preload='metadata';");
  if(js.includes('boat.poster')||!js.includes("boat.dataset.native='640'"))throw Error('Check archive boat layout');
  fs.writeFileSync(player,js);
  for(const key of ['faq','rates']){
    const file=path.join(out,key,'index.html');
    let html=fs.readFileSync(file,'utf8');
    // two-guides appends its original share-card poster after the per-page pass.
    const g=index.guides[key];
    html=html.replace(/<video\b[^>]*>/g,tag=>tag.includes(base+g.file+'.mp4')?tag.replace(/\s+poster="[^"]*"/g,'').replace('<video ','<video poster="'+base+g.file+'.webp" '):tag);
    fs.writeFileSync(file,apply(html,key));
  }
}
module.exports=Object.assign(apply,{prepare});
