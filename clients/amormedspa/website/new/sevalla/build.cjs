'use strict'
// Only copied public page paths and runtime assets leave the repository.
// No raw research, review tools, private downloads or demo forms.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const root=path.resolve(__dirname,'..'),output=path.join(root,'dist')
const transform=require('./transform.cjs'),inquiry=require('./inquiry.cjs')
const read=name=>fs.readFileSync(path.join(root,name),'utf8')
const old='https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/'
const site='https://new.amormedspa.com/'
const csv=file=>read(file).trim().split(/\r?\n/).slice(1).map(line=>line.split(',')[0])
const pageList=csv('src/pages.csv')
const schedule=JSON.parse(read('src/consultations.json'))
const receipts=Object.values(schedule.topics).map(t=>t.receipt)
const redirects=csv('src/redirects.csv').map(x=>x+'index.html')
const routes=new Set([...pageList,...receipts,...redirects])
const assets=['app.js','catalog.js','interactions.js','media-targets.js','style.css','inside.css','inject-nav.css','interactions.css','guide-form.css','guides.css','consultations.css']
const replacements=['intake.js','intake.css','consultations.js','guides.js','staff.js','staff.css','editor.js','editor.css']
const hash={}
const stamp=key=>key+'?v='+hash[key]
function write(name,data){
 const file=path.join(output,name)
 if(!file.startsWith(output+path.sep))throw Error('Invalid output path')
 fs.mkdirSync(path.dirname(file),{recursive:true})
 fs.writeFileSync(file,data)
}
function asset(name){
 let source=read((replacements.includes(name)?'sevalla/':'')+name)
 if(name==='catalog.js')source=source.replaceAll('website preview','website')
 if(name==='app.js'){
  source=source.replace("const home='"+old+"'","if(window.top!==window.self)return;const home=location.origin+'/'")
    .replace("const url=endpoint+'images/'+entry.rev+'.webp'", "const url=endpoint+'images/'+entry.rev+(/^[a-z0-9_-]{1,175}\\.webp$/.test(entry.filename)?'/'+entry.filename:'.webp')")
    .replace('entries=data.photos.filter(x=>x&&','entries=data.photos.filter(x=>x&&!x.stock&&')
    .replace(/ d\.querySelectorAll\('\[data-choice\]'\)\.forEach\(b=>b\.onclick=[\s\S]*?\n \}\)\n/, '\n')
  if(!source.includes('entry.filename')||!source.includes('!x.stock'))throw Error('Photo integration not present')
 }
 source=source.replaceAll(old,site)
 hash[name]=crypto.createHash('sha256').update(source).digest('hex').slice(0,12)
 write(name,source)
}
function html(file){
 const src=read(file)
 if(redirects.includes(file))return src.replaceAll(old,site)
 let s=transform(src.replaceAll(old,site))
 // The numbered placement stays in the DOM for dashboard replacements.
 // Staff shooting instructions belong in the editor, never the page copy.
 .replace(/<i\b([^>]*\bdata-shot="[^"]+"[^>]*)>[^<]*<\/i>/g,(_,attrs)=>
   '<i'+attrs.replace(/\saria-label="[^"]*"/,'')+'></i>')
 .replaceAll('Additional Photos Needed for This Page','Additional before and after photos')
 .replace(/(<span class="portrait"><img\b[^>]*?)loading="lazy"/g,'$1loading="eager"')
 .replace(/<p>Choose a sign-in method to preview the account experience\.<\/p>[\s\S]*?<p role="status">[^<]*<\/p>/g,
  '<p role="status">Choose the secure portal for your appointments or rewards.</p>')
 .replace(/((?:src|href)=")([\w.-]+\.(?:js|css))(?:\?[^"]*)?"/g,(m,start,key)=>hash[key]?start+stamp(key)+'"':m)
 .replace('</head>', ['intake.css','staff.css','editor.css'].map(key=>'<link rel="stylesheet" href="'+stamp(key)+'"/>').join('')+'</head>')
 .replace(/<head\b[^>]*>/,m=>m+'<meta name="referrer" content="no-referrer">')
 .replace(/<script\b[^>]*\bsrc="catalog\.js[^"]*"[^>]*><\/script>/,m=>m+['intake.js','staff.js','editor.js'].map(key=>'<script src="/'+stamp(key)+'" defer></script>').join(''))
 .replace(/href="(https:\/\/booking\.amormedspa\.com\/webstoreNew\/services\/[^"?#]+)"/g,
     'href="$1?utm_source=amor_website&amp;utm_medium=referral"')
 .replaceAll('Open Amor’s Booking Calendar</button>', 'See Booking Options</button>')
 .replaceAll('website preview only.', 'website, including its online request forms.')
 .replace(/(?:<a\b[^>]*>)?GitHub Pages(?:<\/a>)? hosts this preview and logs visitors’ IP addresses for security\./g, 'Sevalla hosts these pages. Hosting and network providers may process network information for delivery and security.')
 .replaceAll('The preview’s sign-in choices do not collect passwords or codes.', 'Sign-in takes place on external portals.')
 .replaceAll('Choosing a sign-in method here demonstrates the interface.', 'Requests go to Amor for review. Sending one does not reserve an appointment.')
 if(['privacy-policy/index.html','terms-of-service/index.html'].includes(file)){
  s=s.replace(/(website) preview/gi,'$1').replace(/\bpreview\b/gi,'website')
  if(/GitHub Pages|docs\.github\.com/.test(s))throw Error('Outdated hosting notice in '+file)
 }
 if(file==='privacy-policy/index.html'){
  s=s.replace(/<dl\b[^>]*>/,m=>m+'<div style="padding:1.4rem 0"><dt><strong>Website requests and downloads</strong></dt><dd>When you submit a form, Amor stores your contact details, topic, request, callback choice and page path in its private dashboard. Administrators use them to handle your request or deliver your guide. A booking request does not reserve a time. Do not include medical, financial or other sensitive information. Booking links identify this website as the referral source. Contact reception with questions about your information.</dd></div>')
 }
 s=inquiry(file,s)
 if(/data-choice=|guide-preview\.js|Use Sample Details|Preview only\.|data-guide-mode="preview"/i.test(s))throw Error('Demo remains in '+file)
 if(!s.includes('src="/intake.js?')||!s.includes('name="robots"')||!s.includes('noindex'))throw Error('Missing shared scripts or robots in '+file)
 for(const m of s.matchAll(/<form\b([^>]*)>/gi)){
   if(!m[1].includes('action="book/"')&&!m[1].includes('api/site/v1/request'))throw Error('Review form in '+file)
 }
 return s
}
function media(dir){
 for(const file of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){
  if(file.name.startsWith('.')||file.isSymbolicLink())continue
  const name=dir+'/'+file.name
  if(file.isDirectory())media(name)
  if(file.isFile()&&/\.(?:avif|webp|png|jpe?g|gif|svg|webm|mp4|m4v|mov|ico|woff2?|ttf|vtt)$/i.test(name))write(name,fs.readFileSync(path.join(root,name)))
 }
}
function build(sampleOnly=false){
 fs.rmSync(output,{recursive:true,force:true})
 for(const name of [...assets,...replacements])asset(name)
 let count=0
 for(const file of routes){
  if(!/^(?:[a-z0-9-]+\/)*(?:index|consultation-confirmation)\.html$/.test(file))throw Error('Unexpected route '+file)
  if(sampleOnly&&!fs.existsSync(path.join(root,file)))continue
  write(file,html(file));count++
 }
 if(!sampleOnly){
  media('media')
  if(!fs.existsSync(path.join(output,'media/amor-med-spa-aesthetics-logo.webp'))||pageList.length<126||receipts.length<86||count!==routes.size)throw Error('Incomplete site')
 }
 write('_headers','/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  X-Robots-Tag: noindex, noarchive\n  X-Frame-Options: DENY\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n')
 write('robots.txt','User-agent: *\nDisallow: /\n')
 write('404.html','<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Amor Med Spa</title><link rel="stylesheet" href="/style.css"></head><body><main class="wrap block"><h1>Page not found</h1><p>Find the service you’re looking for or contact the studio.</p><div class="actions"><a class="btn" href="/">Amor Med Spa</a> <a class="btn" href="/contact/">Contact Us</a></div></main></body></html>')
 console.log('Amor site built', {pages:pageList.length,receipts:receipts.length,redirects:redirects.length,written:count,sampleOnly})
}
if(require.main===module)build()
module.exports=build
