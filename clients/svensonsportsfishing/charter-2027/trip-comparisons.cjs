'use strict';
const fs = require('node:fs');
const path = require('node:path');
const copy = require('./trip-comparisons.json');
const safe = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const edition = '2026-12-30';
const styles = `<style>
#visitor-answers{padding-block:clamp(26px,4vw,58px);color:#092f3d}
#visitor-answers h2{font-size:clamp(28px,3.3vw,44px);max-width:34ch;line-height:1.15;margin:0 0 24px;text-wrap:balance}
#visitor-answers table{width:100%;border-collapse:separate;border-spacing:0;border:1px solid #ccdcda;border-radius:12px;overflow:hidden;table-layout:fixed;line-height:1.5;margin:0 0 22px}
#visitor-answers :is(th,td){padding:clamp(12px,1.5vw,22px);text-align:left;vertical-align:top;overflow-wrap:anywhere;font-size:clamp(15px,1.2vw,18px)}
#visitor-answers th:first-child{width:36%}
#visitor-answers thead th{background:#092f3d;color:white}
#visitor-answers tbody tr{background:#fff}
#visitor-answers tbody tr:nth-child(odd){background:#edf6f3}
#visitor-answers tbody tr:hover{background:#ffe1ce}
#visitor-answers details{border-top:1px solid #c6d9d6}
#visitor-answers summary{cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;color:#08635e;font-size:clamp(17px,1.45vw,22px);font-weight:750;padding:18px 0}
#visitor-answers summary::-webkit-details-marker{display:none}
#visitor-answers summary::after{content:'';width:10px;height:10px;margin-right:6px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg);flex:none}
#visitor-answers details[open] summary::after{transform:rotate(225deg)}
#visitor-answers p{font-size:clamp(16px,1.2vw,18px);line-height:1.6;max-width:75ch;margin:0 0 22px}
#visitor-answers a{color:#08635e;text-decoration:underline}
#visitor-answers :focus-visible{outline:3px solid #08635e;outline-offset:4px}
</style>`;
function markup(block) {
  const {title,headers,rows,questions} = block;
  const table = rows.length ? '<table aria-labelledby="comparison-title"><thead><tr>'+
    headers.map(t=>'<th scope="col">'+safe(t)+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(([k,v])=>'<tr><th scope="row">'+safe(k)+'</th><td>'+safe(v)+'</td></tr>').join('')+'</tbody></table>' : '';
  const answers = questions.length ? questions.map(([q,a])=>'<details><summary>'+safe(q)+'</summary><p>'+safe(a)+'</p></details>').join('') :
    '<p>These ages apply to the Svenson booking form. For state fishing requirements, check the <a href="https://www.adfg.alaska.gov/index.cfm?adfg=sportlicense.main">Alaska Department of Fish and Game license guide</a> before choosing licenses and stamps.</p>';
  return '<section class="max" id="visitor-answers" aria-labelledby="comparison-title"><h2 id="comparison-title">'+safe(title)+'</h2>'+table+answers+'</section>';
}
function eventDates(html) {
  // Preserve the calendar’s actual days, including performances on two different weekends.
  return html.replace(/<time datetime="(2027-\d\d-)(\d\d)">([A-Za-z]+) (\d+)–(\d+)(?: &amp; (\d+)–(\d+)| & (\d+)–(\d+))?, 2027<\/time>/g,
    (original, month, first, label, start, end, a, b, c, d) => {
      if (Number(first)!==Number(start)) throw Error('Event start differs from label');
      const day = n=>'<time datetime="'+month+n.padStart(2,'0')+'">'+label+' '+n+', 2027</time>';
      const range = (s,e)=>day(s)+' – '+day(e);
      return '<span class="ke-dates">'+range(start,end)+((a||c)?'<br> '+range(a||c,b||d):'')+'</span>';
    }).replace('local-events.js?v=1','local-events.js?v=2').replace('</head>',
      '<style>.ke-picture>span{max-width:calc(100% - 28px)}.ke-picture>span svg{flex:none}.ke-dates time{display:inline;font:inherit;color:inherit;white-space:nowrap}</style></head>');
}
module.exports.prepare = out => {
  for (const route of [...Object.keys(copy),'/events/']) {
    const file = path.join(out,route,'index.html');
    const block = copy[route];
    let html = fs.readFileSync(file,'utf8');
    if (!html.includes('</main>') || html.includes('id="visitor-answers"')) throw Error('Unexpected document '+route);
    let found = false;
    html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,(m,start,json,end)=>{
      const graph = JSON.parse(json);
      const page = graph['@graph']?.find(n=>n['@id']==='https://svenson.createlocalmarketing.com'+route+'#page');
      if (!page) return m;
      found = true;
      page.dateModified=edition;
      if (block?.questions.length) {
        const id=page.url+'#visitor-answers';
        page.hasPart=[].concat(page.hasPart||[],{'@id':id});
        graph['@graph'].push({'@type':'FAQPage','@id':id,name:block.title,url:id,inLanguage:'en',
          isPartOf:{'@id':page['@id']},mainEntity:block.questions.map(([q,a])=>({
            '@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}
          }))});
      }
      return start+JSON.stringify(graph).replaceAll('<','\\u003c')+end;
    });
    if (!found) throw Error('No page entity for '+route);
    if (block) {
      const anchor=['<div class="max gc-note">','<div class="max sv-edition">','<div class="max follow-links','<div class="max ed-back">','</main>'].find(t=>html.includes(t));
      html=html.replace('</head>',styles+'</head>').replace(anchor,()=>markup(block)+anchor);
      html=html.replace('<div class="max byline">Svenson Sportfishing <span>·</span> <time datetime="2026-12-29">Updated December 29, 2026</time>',
        '<div class="max byline">Svenson Sportfishing <span>·</span> <time datetime="2026-12-30">Updated December 30, 2026</time>');
    } else html=eventDates(html);
    const label={'/events/':'Calendar','/shop/':'Apparel guide','/travel-guides/':'Travel guide'}[route];
    if(label) html=html.replace('</main>','<div class="max sv-edition">'+label+' updated <time datetime="2026-12-30">December 30, 2026</time> · <a href="/editorial-policy/">Editorial policy</a></div></main>');
    fs.writeFileSync(file,html);
  }
};
