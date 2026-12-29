'use strict';
const fs = require('node:fs');
const path = require('node:path');
const share = require('./share-cards.cjs');
const guides = {
  'rates/index.html': {
    file: 'seven-guests-two-boats',
    title: 'How to add the two boat prices',
    description: 'Watch the price change when four people take one boat and three take the other on an eight-hour salmon and halibut charter.',
    seconds: 22,
    cues: [
      [0, 'Seven guests split into groups of four and three for an eight-hour combination trip.'],
      [5, 'On the first boat, four guests pay $550 each. That comes to $2,200.'],
      [10, 'The other three pay $825 apiece, bringing the second boat to $2,475.'],
      [15, 'The sample total is $4,675 in US dollars. Taxes, licenses and optional services cost extra.']
    ]
  },
  'faq/index.html': {
    file: 'family-booking-guest-ages',
    title: 'Booking for a child and a teenager',
    description: 'Follow a family of three through the guest list and see which entry to use for each age.',
    seconds: 24,
    cues: [
      [0, 'The 38-year-old purchaser goes first. Angler 1 must be 18 or older when booking.'],
      [5, 'For the 12-year-old, enter a name and select “Under 16.” Only additional guests have that option.'],
      [11, 'Invite the 17-year-old to fill in a guest form. Guests aged 16 or 17 cannot purchase the trip.'],
      [17, 'If the trip spans several days, the child must be under 16 on every fishing day to use that option.']
    ]
  }
};
const clock = seconds => '00:00:'+String(seconds).padStart(2,'0')+'.000';
function captions(guide) {
  return 'WEBVTT\n\n'+guide.cues.map(([start,text],i)=>{
    const end = guide.cues[i+1]?.[0] || guide.seconds;
    return clock(start)+' --> '+clock(end)+'\n'+text;
  }).join('\n\n')+'\n';
}
const transcript = guide => guide.cues.map(([,text])=>text).join(' ');
const urlFor = g => '/assets/guides/'+g.file;
function render(html,rel) {
  const g = guides[rel];
  if (!g || html.includes('id="'+g.file+'"')) return html;
  const video = '<section class="max coast-lesson" id="'+g.file+'" aria-labelledby="lesson-title">'+
    '<div><p class="kicker">Silent video · '+g.seconds+' seconds</p>'+
    '<h2 id="lesson-title">'+g.title+'</h2><p>'+g.description+'</p>'+
    '<details><summary>Read the video transcript</summary><p>'+transcript(g)+'</p></details></div>'+
    '<video controls playsinline preload="none" width="1280" height="720" aria-labelledby="lesson-title" src="'+urlFor(g)+'.mp4">'+
    '<track kind="captions" srclang="en" label="English" src="'+urlFor(g)+'.vtt">'+
    '<a href="'+urlFor(g)+'.mp4">Open the video</a></video></section>';
  const notes = html.match(/<section class="coast-notes">[\s\S]*?<\/section>/)?.[0];
  if (!notes) throw new Error('Missing visitor notes on '+rel);
  return html.replace(notes,()=>notes+video)
    .replace('</head>','<link rel="stylesheet" href="/two-guides.css?v=1"></head>');
}
const css = `
.coast-lesson{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);align-items:center;gap:clamp(24px,5vw,72px);padding-block:36px 60px}
.coast-lesson h2{font-size:clamp(1.85rem,3.3vw,2.95rem);line-height:1.13}
.coast-lesson summary{color:#075f5d;font-weight:750;cursor:pointer;min-height:44px;padding:10px 0}
.coast-lesson video{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain;border-radius:14px;background:#082f3f}
@media(max-width:820px){.coast-lesson{grid-template-columns:1fr;gap:16px;padding-block:24px 42px}}
`;
function prepare(out) {
  const rates = require('./engine.js').seed().rates.combo[8];
  if (+rates[3] !== 550 || +rates[2] !== 825) throw new Error('Refresh the sample rates in the seven-guest animation and transcript.');
  fs.mkdirSync(path.join(out,'assets/guides'),{recursive:true});
  fs.writeFileSync(path.join(out,'two-guides.css'),css);
  for (const [rel,g] of Object.entries(guides)) {
    const dest=path.join(out,rel);
    const card=share.card(rel);
    if (!card) throw new Error('Prepare the page sharing cards before the video guides.');
    const poster = new URL(card.url).pathname;
    const base = new URL(card.url).origin;
    const route = base+'/'+rel.slice(0,-10);
    const source = urlFor(g);
    const data = require('./two-guides-'+rel.split('/')[0]+'.json');
    fs.writeFileSync(path.join(out,source+'.mp4'),Buffer.from(data.mp4,'base64'));
    fs.writeFileSync(path.join(out,source+'.vtt'),captions(g));
    const id = route+'#'+g.file;
    const schema = {
      '@context':'https://schema.org','@type':'VideoObject','@id':id,
      name:g.title,description:g.description,transcript:transcript(g),
      contentUrl:base+source+'.mp4',thumbnailUrl:card.url,
      uploadDate:'2026-12-29',duration:'PT'+g.seconds+'S',inLanguage:'en',encodingFormat:'video/mp4',
      width:1280,height:720,publisher:{'@id':base+'/#operator'},isPartOf:{'@id':route+'#page'}
    };
    let html = render(fs.readFileSync(dest,'utf8'),rel);
    const src = 'src="'+source+'.mp4"';
    if (!html.includes(src)) throw new Error('Missing guide video on '+rel);
    if(!html.includes('"@id":"'+id+'"')){
      html = html.replace(src,'poster="'+poster+'" '+src)
        .replace('</head>',()=>'<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script></head>');
      fs.writeFileSync(dest,html);
    }
  }
}
module.exports = Object.assign(render,{prepare});
