'use strict';

const fs = require('node:fs');
const path = require('node:path');
const images = require('./guide-hd.json');

// Keep the existing editorial alt text, caption and loading policy. Each WebP
// uses the same source as its namesake in photo-library/sources.json.
function upgrade(html, route, { file, width, height }) {
  const original = '/assets/charter/' + file;
  const replacement = '/assets/guide-hd/' + file;
  let count = 0;
  const rendered = html.replace(/<figure class="coast-photo"[^>]*>\s*<img\b[^>]*>/g, block => {
    if (!block.includes('src="' + original + '"') && !block.includes('src="' + replacement + '"')) return block;
    count++;
    return block.replace(original, replacement)
      .replace(/\s(?:sizes|srcset)="[^"]*"/g, '')
      .replace(/--native:\s*\d+px/, '--native:' + width + 'px')
      .replace(/--photo-height:\s*\d+px/, '--photo-height:' + height + 'px')
      .replace(/ width="\d+"/, ' width="' + width + '"')
      .replace(/ height="\d+"/, ' height="' + height + '"');
  });
  if (count !== 1) throw Error('Expected one guide photo on ' + route + ', found ' + count);
  return rendered;
}

exports.prepare = function prepare(out) {
  const pages = Object.entries(images).map(([route, image]) => {
    const doc = path.join(out, route, 'index.html');
    return [doc, upgrade(fs.readFileSync(doc, 'utf8'), route, image)];
  });
  for (const [doc, html] of pages) fs.writeFileSync(doc, html);
};
