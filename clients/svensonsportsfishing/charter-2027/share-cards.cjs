'use strict';
// Social previews for pages without a photograph. The masks in share-type.json
// use the site's Fraunces and Plus Jakarta Sans, plus Noto Serif CJK for Japanese.
// No browser, system font installation or external image service at deploy time.
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const {createHash} = require('node:crypto');
const faces = require('./share-type.json');
const {display, label} = faces;
const width = 1200, height = 630, stride = width + 1;
const cards = new Map();
for (const face of Object.values(faces)) {
  for (const glyph of Object.values(face.glyph)) {
    glyph[5] = zlib.inflateSync(Buffer.from(glyph[5], 'base64'));
  }
}
function measure(text, face, tracking = 0) {
  let w = 0, prev = '';
  for (const ch of text) {
    const glyph = face.glyph[ch];
    if (!glyph) throw new Error('Add '+JSON.stringify(ch)+' to share card type for '+text);
    w += glyph[0] + (prev ? (face.kern[prev+ch] || 0)+tracking : 0);
    prev = ch;
  }
  return w;
}
// Try all balanced line breaks, penalizing orphaned prepositions.
function layout(title) {
  const jp = /[ァ-ヿ]/.test(title);
  const words = jp ? title.split(/(?<=・|での)/) : title.split(' ');
  const join = (a,b) => words.slice(a,b).join(jp?'':' ');
  let best = null;
  function score(lines) {
    const lengths = lines.map(s=>measure(s,display));
    const max = Math.max(...lengths), min = Math.min(...lengths);
    const size = Math.floor(Math.min(114, display.size*1040/max, 300/lines.length));
    const orphan = lines.slice(0,-1).some(s=>/\b(?:a|the|and|or|in|of|at|for|to|on|by)$|&$/i.test(s));
    const value = size - (1-min/max)*27 - (orphan?14:0) - 4*lines.length;
    if (!best || value>best.value) best = {lines,size,value};
  }
  score([title]);
  for (let i=1; i<words.length; i++) {
    score([join(0,i),join(i)]);
    for (let j=i+1; j<words.length; j++) score([join(0,i),join(i,j),join(j)]);
  }
  return best;
}
function textAt(buf, text, face, size, x, y, base, tracking=0) {
  const scale = size / face.size;
  let prev = '';
  for (const ch of text) {
    if (prev) x += (tracking + (face.kern[prev+ch] || 0))*scale;
    const [advance,left,top,w,h,pixels] = face.glyph[ch];
    const X = x + left*scale, Y = y + top*scale;
    for(let row=Math.ceil(Y); row < Y+(h-1)*scale; row++) {
      const sy = (row-Y)/scale, iy = Math.floor(sy), fy=sy-iy;
      for(let col=Math.ceil(X); col < X+(w-1)*scale; col++) {
        const sx = (col-X)/scale, ix = Math.floor(sx), fx=sx-ix;
        const idx = iy*w+ix;
        const a = (1-fy)*((1-fx)*pixels[idx]+fx*pixels[idx+1])+
          fy*((1-fx)*pixels[idx+w]+fx*pixels[idx+w+1]);
        if(a>2) buf[row*stride+1+col] = base + Math.round(a*63/255);
      }
    }
    x += advance*scale;
    prev = ch;
  }
}
function palette(sky) {
  const colors = [sky,'f97940','135065','1b6974','268983','48aba2','95d8c9','ffd089','0a4051','0e5e67','197980','45a097'];
  const rgb = colors.map(s=>[0,2,4].map(i=>parseInt(s.slice(i,i+2),16)));
  for(const ink of [[249,249,242],[164,232,220],[249,121,64]]) {
    for(let t=0;t<64;t++)rgb.push(ink.map((n,i)=>Math.round((n*t+rgb[0][i]*(63-t))/63)));
  }
  return Buffer.from(rgb.flat());
}
function row(buf,y,x1,x2,color) {
  const at = y*stride+1;
  buf.fill(color, at+Math.max(0,Math.floor(x1)), at+Math.min(width,Math.ceil(x2)));
}
// A stylized sunset above the Inside Passage, drawn as flat-color layers.
// Seed the ridgelines and reflections by route so re-builds stay deterministic.
function horizon(buf,hash) {
  let seed = hash.readUInt32LE();
  const random = () => ((seed = Math.imul(seed,1664525)+1013904223 >>> 0)/4294967296);
  const sun = 745 + Math.floor(random()*250), radius = 63+Math.floor(random()*28);
  for (let y=-radius;y<=10;y++) {
    const d = Math.sqrt(radius*radius-y*y);
    row(buf,538+y,sun-d,sun+d,1);
  }
  for(let layer=0;layer<3;layer++) {
    const phase = random()*6, offset = random()*35;
    let ripple=0;
    for(let x=0;x<width;x++){
      ripple = 0.90*ripple + (random()-.5)*2.8;
      const crest = (1-Math.cos(phase+x/(63+offset)))*17+6*Math.sin(x/17+phase)+3*Math.cos(x/9);
      const opening = Math.max(0,1-Math.abs(x-sun)/250);
      const ridge = Math.max(445, Math.floor(513+layer*24 - crest - 27*Math.cos(Math.PI*x/width) + ripple + opening*35));
      for(let y=ridge;y<552;y++)buf[stride*y+x+1]=[2,3,4][layer];
    }
  }
  for(let y=552;y<height;y++)row(buf,y,0,width,y<556?6:y<575?5:y<601?4:10);
  for(let i=0;i<180;i++){
    const y=556+Math.floor(random()*73), x=random()*width;
    row(buf,y,x,x+12+random()*83,[4,5,6,9,10,11][i%6]);
  }
  for(let y=553;y<629;y+=4) {
    const len = (630-y)*0.7+random()*16;
    const x = sun + (random()-0.5)*60;
    row(buf,y,x-len,x+len,y%3===0?1:7);
    row(buf,y+1,x-len,x+len,7);
  }
}
function render(title,section,hash) {
  const buf=Buffer.alloc(stride*height);
  horizon(buf,hash);
  const head = 'SVENSON SPORTFISHING', size = 24, tracking=4.2;
  const end = 80+measure(head,label,tracking)*size/label.size;
  const start = 1120-measure(section,label,tracking)*size/label.size;
  textAt(buf,head,label,size,80,94,12,tracking);
  textAt(buf,section,label,size,start,94,76,tracking);
  for(let y=83;y<=85;y++)row(buf,y,end+32,start-32,3);
  for(let y=83;y<=85;y++)row(buf,y,end+32,end+100,1);
  const plan = layout(title);
  let baseline = Math.round(278 + plan.size*(0.31-0.505*(plan.lines.length-1)));
  for(const line of plan.lines){
    textAt(buf,line,display,plan.size,77,baseline,12);
    baseline += Math.round(plan.size*1.01);
  }
  return encode(buf,palette(['082f3f','073845','092d43','063641'][hash[4]%4]));
}
function uint(n) {
  const a = Buffer.alloc(4); a.writeUInt32BE(n); return a;
}
const crcTable = Array.from({length:256},(_,n)=>{
  for(let j=0;j<8;j++) n = n&1 ? 0xedb88320 ^ (n>>>1) : n>>>1;
  return n;
});
function chunk(name,data) {
  const block=Buffer.concat([Buffer.from(name),data]);
  let crc = -1;
  for (const byte of block) crc = (crc>>>8) ^ crcTable[(crc^byte)&255];
  return Buffer.concat([uint(data.length),block,uint((crc^-1)>>>0)]);
}
function encode(pixels,palette) {
  return Buffer.concat([
    Buffer.from('89504e470d0a1a0a','hex'),
    chunk('IHDR',Buffer.concat([uint(width),uint(height),Buffer.from([8,3,0,0,0])])),
    chunk('PLTE',palette),
    chunk('IDAT',zlib.deflateSync(pixels,{level:6})),
    chunk('IEND',Buffer.alloc(0))
  ]);
}
function sectionOf(route) {
  const key=route.split('/')[0];
  if (['es','fr','ja','de'].includes(key)) return 'KETCHIKAN, ALASKA';
  if (route.startsWith('directory/business/')) return 'LOCAL DIRECTORY';
  return ({
    directory:'VISITOR DIRECTORY',deals:'LOCAL OFFERS',blog:'FISHING BLOG',events:'EVENTS',news:'LOCAL NEWS',
    'inside-ketchikan':'LOCAL HISTORY','travel-guides':'TRAVEL GUIDES','things-to-do':'THINGS TO DO',
    'hiking-trails':'HIKING TRAILS',shop:'SHOP','alaska-fishing-guide':'ANGLER GUIDES',
    'fishing-reports':'FISHING REPORTS','photos-videos':'GALLERY','trip-planning':'TRIP PLANNING'
  })[key] || 'KETCHIKAN, ALASKA';
}
function decode(title) {
  const codes = {amp:'&',quot:'"',apos:"'",gt:'>',lt:'<',nbsp:' ',rsquo:'’',ndash:'–',mdash:'—'};
  return title.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(entity,key)=>{
    if (key.startsWith('#')) return String.fromCodePoint(key[1]==='x'?parseInt(key.slice(2),16):Number(key.slice(1)));
    return codes[key]||entity;
  }).replace(/\s+/g,' ').trim();
}
function keyOf(rel) {
  return rel.replace(/\\/g,'/').replace(/^\//,'').replace(/(^|\/)index\.html$/,'').replace(/\/$/,'');
}
function prepare(out) {
  const dest = path.join(out,'assets/share');
  fs.mkdirSync(dest,{recursive:true});
  cards.clear();
  for (const rel of fs.readdirSync(out,{recursive:true})) {
    if (!rel.endsWith('.html')) continue;
    const html = fs.readFileSync(path.join(out,rel),'utf8');
    const origin = html.match(/<link rel="canonical" href="(https?:\/\/[^/"]+)/i)?.[1] ||
      html.match(/<meta property="og:url" content="(https?:\/\/[^/"]+)/i)?.[1];
    if (!origin || !html.includes('property="og:image"')) continue;
    const title = decode(html.match(/<title>([^<]+)<\/title>/i)[1].split(' | ')[0]);
    const key = keyOf(rel), section = sectionOf(key);
    const hash = createHash('sha256').update(key+'\n'+title).digest();
    const filename = (key || 'ketchikan-fishing-charters-alaska').replace(/[^a-z0-9-]+/gi,'-')+'-'+hash.toString('hex').slice(0,8)+'.png';
    const url = origin+'/assets/share/'+filename;
    fs.writeFileSync(path.join(dest,filename),render(title,section,hash));
    cards.set(key,{url,width,height,caption:title+' • Svenson Sportfishing'});
  }
  return cards.size;
}
module.exports = {prepare,card:rel=>cards.get(keyOf(rel))};
