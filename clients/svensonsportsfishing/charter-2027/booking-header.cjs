'use strict';

// Render the same navigation as the English homepage. Keep the planner's
// standalone document, guest service and checkout handlers in place.
const fs=require('node:fs');
const path=require('node:path');
const home=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
function fragment(pattern) {
  const found=home.match(pattern);
  if(!found)throw Error('Missing homepage navigation component '+pattern);
  return found[0];
}
const footer=fragment(/<footer>.*?<\/footer>/s);
const ending=fragment(/<section class="ending">.*?<\/section>/s);
const header=fragment(/<header>.*?<\/header>/s);
const search=fragment(/<dialog id="discover".*?<\/dialog>/s);
// site.js owns both dialogs and registers photo navigation when it starts.
const viewer=fragment(/<dialog id="viewer".*?<\/dialog>/s);
module.exports=function bookingHeader(html,menu) {
  const shared=html
    .replace('<body>', '<body class="sv-book-page" data-root="./">')
    .replace(/<header class="mast">.*?<\/header>/s,()=>header)
    .replace('</body>',()=>search+viewer+'</body>')
    .replace('<link rel="stylesheet" href="book.css', '<link rel="stylesheet" href="/style.css?v=10"><link rel="stylesheet" href="book.css')
    .replace('<script defer src="weather.js', '<link rel="stylesheet" href="/booking-header.css?v=2"><script defer src="/catalog.js?v=9"></script><script defer src="/site.js?v=11"></script><script defer src="weather.js')
    .replace('<nav id="progress" aria-label="Charter steps"></nav>', '<div id="progress" role="navigation" aria-label="Charter steps"></div>')
    // The standalone planner has a narrow frame. Use the shared full-width
    // footer after it and let the standard build move the CTA into the grid.
    .replace(/<footer>.*?<\/footer>/s,'')
    .replace('</main>',()=>'</main>'+ending+footer);
  // Enter the standard menu path rather than the retired compact masthead path.
  const page=menu(shared,'index.html');
  if(!page.includes('class="max foot-grid"') || page.match(/<footer>/g)?.length!==1)throw Error('Missing shared booking footer');
  if(!page.includes('id="svm-nav"')||!page.includes('class="localbar"')||page.includes('class="mast"'))throw Error('Missing booking navigation');
  return require('./dec30-news.cjs')(page,'book');
};
