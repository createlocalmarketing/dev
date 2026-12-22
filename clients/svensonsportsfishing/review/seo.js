/* Local checks against rendered editorial content. No rank, demand or eligibility estimates. */
(() => {
  'use strict';
  const tags = 'h1,h2,h3,h4,h5,h6';
  const clean = s => String(s || '').replace(/\s+/g, ' ').replace(/\s+([®™])/g,'$1').trim();
  const normalize = s => clean(s).toLowerCase().replace(/[™®]/g, '').replace(/[^a-z0-9]+/g,' ').trim();
  const style = `
  .clseo{font:14px/1.42 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:#1c1b26;background:white;overflow-wrap:anywhere;text-align:left}
  .clseo *{box-sizing:border-box}
  .clseo .rs-top,.clseo details{margin:0;padding:14px 15px;border:0;border-bottom:1px solid #e6e4ed}
  .clseo .rs-title,.clseo summary{font:600 15px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;text-transform:none;letter-spacing:normal;color:#1c1b26}
  .clseo .rs-top{background:#f9f8ff}
  .clseo summary{display:flex;align-items:center;gap:6px;cursor:pointer;list-style:none;padding:2px 0;margin:0}
  .clseo summary::-webkit-details-marker{display:none}
  .clseo summary:after{content:"";display:block;width:7px;height:7px;border:solid #706b80;border-width:0 1.5px 1.5px 0;transform:rotate(45deg);margin:0 3px 3px auto}
  .clseo details[open] summary:after{transform:rotate(225deg);margin-bottom:-3px}
  .clseo .rs-data{font-weight:500;margin:3px 0 0;line-height:1.45}
  .clseo .rs-label{font-size:12px;color:#706b80;margin:11px 0 2px}
  .clseo .rs-note{font-size:13px;color:#706b80;line-height:1.45;margin:6px 0 0}
  .clseo .rs-key{color:#5534cf;font-size:16px;font-weight:650;margin:3px 0}
  .clseo .rs-bad{color:#99441a;background:#fff2e7;border-radius:6px;padding:6px 8px;font-size:13px;margin-top:7px}
  .clseo .rs-n{font:600 12px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;padding:2px 6px;background:#f3f1ff;color:#5634d8;border-radius:5px;flex:none}
  .clseo .rs-toggle{display:flex;align-items:center;gap:7px;margin:11px 0 4px;cursor:pointer;font-size:13px}
  .clseo .rs-toggle input{appearance:auto;width:16px;height:16px;margin:0;accent-color:#5c3dea;cursor:pointer}
  .clseo .rs-list{margin:8px -6px 0}
  .clseo .rs-row{border:0;border-radius:6px;display:flex;align-items:flex-start;gap:8px;width:100%;text-align:left;background:white;padding:7px 6px;cursor:pointer;color:#1c1b26;font:400 14px/1.32 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;height:auto;min-width:0;white-space:normal;overflow-wrap:anywhere}
  .clseo .rs-row:hover,.clseo .rs-row[aria-current=true]{background:#f3f1ff;color:#5130c4}
  .clseo .rs-row[aria-current=true] .rs-n,.clseo .rs-row[data-level="1"] .rs-n{background:#5c3dea;color:white}
  .clseo .rs-row[data-level="1"]{font-weight:650}
  .clseo .rs-row[data-skip] .rs-n{background:#fff0d9;color:#99441a}
  .clseo :focus-visible{outline:2px solid #5c3dea;outline-offset:2px}
  .clseo .rs-idx{font-size:12px;color:#706b80;min-width:1.1rem;line-height:1.7;font-variant-numeric:tabular-nums}
  .clseo .rs-hint{display:block;font-size:12px;color:#706b80;line-height:1.45;margin-top:2px}
  .clseo .rs-fold{margin:8px 0 0;font-size:13px;display:flex;gap:6px;flex-wrap:wrap}
  .clseo .rs-fold span{background:#f3f1ff;color:#5032bf;padding:3px 7px;border-radius:5px;max-width:100%}
  `;

  function mount(doc, container, pageData, jump) {
    pageData = pageData || {};
    const win = doc.defaultView;
    const host = container.ownerDocument;
    const panel = host.createElement('div');
    panel.className = 'clseo';
    container.replaceChildren(panel);
    const add = (parent,tag,cls,content) => {
      const n=host.createElement(tag);
      if(cls)n.className=cls;
      if(content !== undefined)n.textContent=content;
      parent.appendChild(n);
      return n;
    };
    add(panel,'style','',style);
    const note = (parent,message) => add(parent,'div','rs-note',message);
    const warn = (parent,message) => add(parent,'div','rs-bad',message);
    const item = (parent,title,value) => {
      add(parent,'div','rs-label',title);
      add(parent,'div','rs-data',value || 'Not set');
    };
    const fold = (title,stat,opened=false) => {
      const d=add(panel,'details');
      d.open=opened;
      const summary=add(d,'summary','',title);
      if(stat!==undefined)add(summary,'span','rs-n',String(stat));
      return d;
    };
    const omit='dialog,[role=dialog],[data-review-ui],template,nav,.nav-panel,header,footer';
    // Svenson's hero and page headings appear before <main>. Include all
    // editorial slides while keeping utility, navigation and footer copy out.
    const main = doc.body;
    const scope = sel => Array.from(main.querySelectorAll(sel)).filter(el=>!el.closest(omit)&&
      (el.closest('main,.hero,.pagehead')||el.tagName==='H1'));
    const headings = scope(tags);
    const records = headings.map((el,i)=>({
      el, id:String(i+1).padStart(2,'0'), lvl:Number(el.tagName.slice(1)),
      title:clean(el.textContent) || 'Empty heading',
      slide:el.closest('[data-slide-copy]')
    }));
    const h1s=records.filter(r=>r.lvl===1);
    const map=new Map(records.map(r=>[r.el,r]));
    const describe = r => 'H'+r.lvl+' · '+r.id+'  '+r.title;
    const missing = records.filter((r,i)=>{
      const prev=i?records[i-1].lvl:0;
      if(r.lvl>prev+1){ r.skip=prev?'H'+prev+' to H'+r.lvl:'Starts at H'+r.lvl; return true; }
      return false;
    });
    const row = (parent,el,num,badge,title,detail) => {
      const btn=add(parent,'button','rs-row');
      btn.type='button';
      if(num)add(btn,'span','rs-idx',num);
      add(btn,'span','rs-n',badge);
      const caption=add(btn,'span','',title);
      if(detail)add(caption,'span','rs-hint',detail);
      btn.addEventListener('click',()=>{if(el.isConnected){hover(el);jump(el)}});
      return btn;
    };
    const title=clean(doc.title);
    const desc=clean(doc.querySelector('meta[name="description" i]')?.content);
    const robots=Array.from(doc.querySelectorAll('meta[name="robots" i]')).map(m=>clean(m.content)).join(' · ');
    const canonical=clean(doc.querySelector('link[rel~="canonical" i]')?.getAttribute('href'));
    const primary=clean(pageData.primary);
    const related=Array.isArray(pageData.related)?pageData.related.map(clean).filter(Boolean):[];
    const top=add(panel,'div','rs-top');
    add(top,'div','rs-title',primary?'Planned keyword':'Page topic · H1');
    add(top,'div','rs-key',primary || h1s[0]?.title || 'No H1 found');
    if(primary){
      const match = field => normalize(primary) && (' '+normalize(field)+' ').includes(' '+normalize(primary)+' ');
      const hits = [['title',title],['description',desc],['H1',h1s.map(h=>h.title).join(' ')]].filter(p=>match(p[1])).map(p=>p[0]);
      note(top,hits.length?'Phrase found in '+hits.join(', ')+'.':'No exact phrase in the title, description or H1.');
    }
    if(related.length){
      add(top,'div','rs-label','Related phrases in the plan');
      const chips=add(top,'div','rs-fold');
      related.forEach(word=>add(chips,'span','',word));
    }
    note(top,primary?'Planning data only. No live search rankings.':'No keyword plan supplied. These checks use page content and metadata only.');
    const meta=fold('Page metadata',robots.toLowerCase().includes('noindex')?'Noindex':undefined);
    item(meta,'Title · '+Array.from(title).length+' characters',title);
    item(meta,'Description · '+Array.from(desc).length+' characters',desc);
    item(meta,'Robots',robots);
    item(meta,'Canonical URL',canonical);
    if(pageData.route)item(meta,'Preview route',String(pageData.route));
    if(/\bnoindex\b/i.test(robots))note(meta,'Search engines are asked to exclude this preview.');
    const media=scope('img');
    const noAlt=media.filter(el=>!el.hasAttribute('alt'));
    const emptyAlt=media.filter(el=>el.hasAttribute('alt')&&!clean(el.alt));
    const gaps=scope('.photo-placeholder,.video-placeholder,[data-photo-needed],[data-video-needed]');
    const mediaPanel=fold('Images & placeholders',media.length+' images');
    note(mediaPanel,media.length+' images in page content. '+noAlt.length+' missing an alt attribute and '+emptyAlt.length+' with empty alt text. Empty alt can be appropriate for decorative images.');
    if(noAlt.length) warn(mediaPanel,'Check the images with no alt attribute.');
    const mediaRows=add(mediaPanel,'div','rs-list');
    for(const el of [...noAlt,...emptyAlt,...media.filter(e=>clean(e.alt)),...gaps]){
      const isImg=el.tagName==='IMG';
      const fallback=(el.getAttribute('src')||'').split('/').pop().split('?')[0];
      row(mediaRows,el,'',isImg?'ALT':(el.getAttribute('data-shot')||'Needed'),
        isImg?(clean(el.alt)||fallback||'Image'):(clean(el.getAttribute('aria-label')||el.textContent)||'Media placeholder'),
        isImg?(!el.hasAttribute('alt')?'Missing alt':(!clean(el.alt)?'Empty alt':'')):'');
    }
    const types = new Set();
    let questions=0, errors=0, blocks=0;
    const scan = node => {
      if(!node || typeof node!=='object')return;
      const values = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
      for(const v of values)if(typeof v==='string'){types.add(v);if(v==='Question')questions++;}
      for(const child of Object.values(node))scan(child);
    };
    for(const s of doc.querySelectorAll('script[type="application/ld+json"]')){
      blocks++;
      try {scan(JSON.parse(s.textContent));}catch{errors++;}
    }
    const faqs=scope('.faq details > summary,#faq details > summary,[id^="faq-"] details > summary');
    const schema=fold('Structured data & FAQs',faqs.length+' FAQs');
    note(schema,blocks+' JSON-LD blocks · '+questions+' Question entries · '+(types.has('FAQPage')?'FAQPage present':'No FAQPage type found'));
    if(errors)warn(schema,errors+' JSON-LD blocks could not be parsed.');
    const typeChips=add(schema,'div','rs-fold');
    types.forEach(type=>add(typeChips,'span','',type));
    note(schema,'Counts cover page FAQ accordions and JSON-LD types. They do not verify rich result eligibility.');
    const qaRows=add(schema,'div','rs-list');
    faqs.forEach(s=>row(qaRows,s,'','FAQ',clean(s.textContent)));
    // Count the actual section that owns each editorial H2. Repeated banner and
    // body headings are separate destinations, even when the names coincide.
    const sections=records.filter(r=>r.lvl===2&&main.contains(r.el)).map(r=>{
      const area=r.slide||r.el.closest('.profile-panel,article,section,main>*')||r.el.parentElement;
      // The matching slide image sits in a separate strip next to the copy.
      const carousel=r.slide?.closest('.carousel');
      const i=carousel?Array.from(carousel.querySelectorAll('[data-slide-copy]')).indexOf(r.slide):-1;
      const frame=i<0?null:carousel.querySelectorAll('.slide-media [data-slide]')[i];
      return {r,area,frame};
    });
    const checks=fold('Section checks',sections.length);
    const checkTotals=note(checks,'');
    const phrases=Array.from(new Set([primary,...related].filter(normalize)));
    note(checks,'Includes inactive slides. Visuals are media references, actions are links or buttons, and copy requires at least four words. Phrase matches use displayed text. Select a row to inspect it.');
    const onlyGaps=add(checks,'label','rs-toggle');
    const gapsToggle=add(onlyGaps,'input');
    gapsToggle.type='checkbox';
    onlyGaps.appendChild(host.createTextNode('Only media, copy or action gaps'));
    const checkRows=add(checks,'div','rs-list');
    const sectionRoots=new Set(sections.map(s=>s.area));
    const owns=(area,node)=>{
      for(let e=node;e&&e!==area;e=e.parentElement)if(sectionRoots.has(e))return false;
      return true;
    };
    const owned=(area,selector)=>Array.from(area.querySelectorAll(selector)).filter(el=>!el.closest(omit)&&owns(area,el));
    const placeholders='.photo-placeholder,.video-placeholder,[data-photo-needed],[data-video-needed]';
    const ignoreCopy=placeholders+',details,button,form,.subtitle,.sr-only,.visually-hidden';
    const countText=(n,word)=>n+' '+word+(n===1?'':'s');
    function sectionTerms(){
      if(!checks.open||!phrases.length||!checks.isConnected)return;
      for(const {area,r,match} of sections){
        if(!match)continue;
        if(r.el.closest('[hidden],[aria-hidden=true]')||!r.el.getClientRects().length||win.getComputedStyle(r.el).visibility!=='visible'){
          match.textContent=r.slide?'Select slide to check phrases':'Hidden content';
          continue;
        }
        // Ignore alt text, file labels, hidden carousel content and unexpanded answers.
        const fields=owned(area,'h2,h3,h4,h5,h6,p,small,a,button,summary,blockquote,li,figcaption').filter(e=>
          !e.closest(placeholders+',.sr-only,.visually-hidden,[hidden],[aria-hidden=true]')&&
          e.getClientRects().length&&win.getComputedStyle(e).visibility==='visible'&&
          !e.querySelector(placeholders)
        ).map(e=>' '+normalize(e.innerText)+' ');
        const terms=phrases.filter(term=>fields.some(text=>text.includes(' '+normalize(term)+' ')));
        match.textContent=terms.length?'Plan match · '+terms.join(', '):'No visible phrase match';
      }
    }
    function showChecks(){
      if(!checks.open)return;
      if(!checkRows.childElementCount){
        let missingMedia=0,noAction=0,noCopy=0;
        for(const s of sections){
          const {r,area}=s;
          const requests=owned(area,placeholders).length;
          const visuals=[area,s.frame].filter(Boolean).flatMap(parent=>owned(parent,'img[src],img[srcset],video')).filter(e=>
            !e.closest(placeholders+',.lineicon,[role=presentation],.icon')&&
            (e.localName==='video'?!!(e.getAttribute('src')||e.querySelector('source[src]')||e.poster):
            !!(e.getAttribute('src')||e.getAttribute('srcset'))&&!(e.complete&&!e.naturalWidth&&e.loading!=='lazy'))
          ).length;
          const actions=owned(area,'a[href],button:not(:disabled)').filter(e=>
            !e.closest('[aria-disabled=true]')&&(e.localName==='button'||!['','#'].includes(e.getAttribute('href').trim()))
          ).length;
          const copy=owned(area,'p,blockquote,figcaption,li').some(el=>
            !el.closest(ignoreCopy)&&!el.querySelector(placeholders)&&!el.closest('ul.actions,ol.actions')&&!(el.localName==='li'&&el.querySelector('a,button'))&&
            clean(el.textContent).split(/\s+/).length>=4
          );
          const faqCount=faqs.filter(el=>area.contains(el)&&owns(area,el)).length;
          const need=!visuals||requests>0;
          if(need)missingMedia++;
          if(!actions)noAction++;
          if(!copy)noCopy++;
          s.gap=need||!actions||!copy;
          const details=[countText(visuals,'visual'),requests?requests+' requested':'',countText(actions,'action'),copy?'Copy':'No copy',countText(faqCount,'FAQ')].filter(Boolean);
          s.btn=row(checkRows,r.el,'',r.id,(r.slide?'Slide · ':'')+r.title,details.join(' · '));
          if(s.gap)s.btn.dataset.skip='true';
          if(phrases.length)s.match=add(s.btn.lastElementChild,'span','rs-hint','');
        }
        checkTotals.textContent=missingMedia+' with media gaps · '+noAction+' without actions · '+noCopy+' without supporting copy';
        if(!sections.length)checkTotals.textContent='No H2 sections found in the main page content.';
      }
      for(const s of sections)s.btn.style.display=gapsToggle.checked&&!s.gap?'none':'';
      sectionTerms();
    }
    checks.ontoggle=showChecks;
    gapsToggle.onchange=showChecks;
    const outline=fold('Heading outline',records.length,true);
    note(outline,h1s.length+' H1 · '+records.filter(r=>r.lvl===2).length+' H2 · '+missing.length+' level skips');
    if(!h1s.length) warn(outline,'No page H1 found.');
    if(h1s.length>1) warn(outline,'Review the '+h1s.length+' page H1 headings.');
    if(missing.length)warn(outline,'Review '+missing.map(r=>r.id+' ('+r.skip+')').join(', ')+'.');
    const label=add(outline,'label','rs-toggle');
    const toggle=add(label,'input');
    toggle.type='checkbox';toggle.checked=true;
    label.appendChild(host.createTextNode('Show heading labels on page'));
    note(outline,'Select a row to find its heading. Includes carousel slides and collapsed content.');
    const list=add(outline,'div','rs-list');
    records.forEach(r=>{
      const detail=[r.skip,r.slide?'Banner slide':''].filter(Boolean).join(' · ');
      r.btn=row(list,r.el,r.id,'H'+r.lvl,r.title,detail);
      r.btn.dataset.level=String(r.lvl);
      if(r.skip)r.btn.dataset.skip='true';
      if(r.lvl>2)r.btn.style.paddingLeft=6+Math.min(3,r.lvl-2)*8+'px';
    });

    // Draw outside the heading itself so there is no reflow or added selectable text.
    const group=doc.createElement('div');
    group.dataset.reviewUi='';
    group.setAttribute('aria-hidden','true');
    group.style.cssText='position:fixed;inset:0;display:block;overflow:hidden;z-index:110;pointer-events:none;contain:strict;';
    doc.body.appendChild(group);
    let active=null, frame=0, done=false;
    const live=new Set(records);
    function draw(){
      frame=0;
      if(done || !toggle.checked)return;
      const width=win.innerWidth,height=win.innerHeight;
      const rects=[];
      for(const r of live){
        const box=r.el.getBoundingClientRect();
        const shown=box.width&&box.height&&box.right>0&&box.bottom>0&&box.left<width&&box.top<height&&
          win.getComputedStyle(r.el).visibility==='visible'&&!r.el.closest('[hidden],[aria-hidden=true]');
        let display=shown;
        if(display){
          const test=doc.elementFromPoint(Math.max(1,Math.min(width-1,box.left+8)), Math.max(1,Math.min(height-1,box.top+8)));
          if(test&&!r.el.contains(test)&&!test.contains(r.el))display=false;
        }
        rects.push({r,box,display});
      }
      for(const {r,box,display} of rects){
        if(!display){if(r.chip)r.chip.style.display='none';continue;}
        if(!r.chip){
          const c=doc.createElement('span');
          c.style.cssText='all:initial;position:absolute;white-space:nowrap;pointer-events:none;user-select:none;padding:3px 5px;border-radius:4px;font:600 11px/1.15 -apple-system,BlinkMacSystemFont,Arial,sans-serif;color:#fff;box-shadow:0 0 0 1px white;';
          c.textContent='H'+r.lvl+' · '+r.id;
          r.chip=c;group.appendChild(c);
        }
        const side=box.left>=56;
        const x=side?box.left-54:Math.max(2,Math.min(width-54,box.left));
        const y=side?box.top+1:box.top-21;
        Object.assign(r.chip.style,{display:'block',left:Math.round(x)+'px',top:Math.round(y)+'px',background:r===active?'#5c3dea':r.skip?'#99441a':'#27243d'});
      }
    }
    function schedule(){if(!done&&toggle.checked&&!frame)frame=win.requestAnimationFrame(draw);}
    const io=win.IntersectionObserver?new win.IntersectionObserver(entries=>{
      for(const e of entries){
        const r=map.get(e.target);
        if(e.isIntersecting) live.add(r);
        else {live.delete(r);if(r.chip)r.chip.style.display='none';}
      }
      schedule();
    }):null;
    if(io)records.forEach(r=>io.observe(r.el));
    const resize=win.ResizeObserver?new win.ResizeObserver(schedule):null;
    resize?.observe(main);
    const mutations=new win.MutationObserver(()=>{schedule();if(checks.open)sectionTerms()});
    mutations.observe(main,{subtree:true,attributes:true,attributeFilter:['hidden','aria-hidden','open','aria-expanded']});
    win.addEventListener('resize',schedule);
    doc.addEventListener('scroll',schedule,true);
    toggle.onchange=()=>{group.style.display=toggle.checked?'block':'none';schedule();};
    schedule();

    function choose(el){
      if(!el || el.ownerDocument!==doc || !el.closest || el.closest('[data-review-ui]'))return null;
      const direct=map.get(el.closest(tags));
      if(direct)return direct;
      if(el.closest(omit))return null;
      const photo=el.closest('[data-slide]');
      const carousel=photo?.closest('.carousel');
      if(carousel){
        const i=Array.from(carousel.querySelectorAll('[data-slide]')).indexOf(photo);
        const copy=carousel.querySelectorAll('[data-slide-copy]')[i];
        if(copy)return records.find(r=>r.slide===copy)||null;
      }
      const area = el.closest('article,[data-slide-copy],section,.listing-card,.card,.profile-panel,main');
      if(!area)return h1s[0]||null;
      const choices=records.filter(r=>area.contains(r.el)&&!r.el.closest('[hidden],[aria-hidden=true]'));
      const nearest=choices.filter(r=>r.el.compareDocumentPosition(el)&4).pop();
      if(nearest || choices.length)return nearest||choices[0];
      const parent=area.parentElement?.closest('section,main');
      const above=records.filter(r=>(!parent||parent.contains(r.el))&&!r.el.closest('[hidden],[aria-hidden=true]')&&(r.el.compareDocumentPosition(el)&4)).pop();
      return above || h1s[0] || null;
    }
    function hover(el){
      if(done)return '';
      const r=choose(el);
      if(active!==r){
        if(active)active.btn.removeAttribute('aria-current');
        active=r;
        if(r)r.btn.setAttribute('aria-current','true');
        schedule();
      }
      return r?describe(r):'';
    }
    function destroy(){
      done=true;
      if(frame)win.cancelAnimationFrame(frame);
      win.removeEventListener('resize',schedule);
      doc.removeEventListener('scroll',schedule,true);
      io?.disconnect();resize?.disconnect();mutations.disconnect();
      group.remove();panel.remove();
    }
    return {hover,destroy};
  }
  window.ReviewSEO={mount};
})();
