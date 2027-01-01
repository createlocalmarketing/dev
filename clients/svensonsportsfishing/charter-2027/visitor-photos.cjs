'use strict';

const fs = require('node:fs');
const path = require('node:path');
const pages = require('./visitor-photos.json');
const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');

function picture(photo) {
  return '<div class="day-guide-photo">' +
    `<img src="/assets/day-guide/${photo.slug}.webp" alt="${escape(photo.alt)}" ` +
    `width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"></div>`;
}

function credits(photos) {
  const link = (href, text) => `<a href="${escape(href)}">${escape(text)}</a>`;
  const rows = photos.map(p => '<li>' + link(p.source, p.file) + ' by ' +
    link(p.source + '#fileinfotpl_aut', p.author) + ' · ' + link(p.terms, p.license) + '</li>');
  return '<details class="max day-guide-credits"><summary>Photo credits</summary>' +
    '<p>These photos from Wikimedia Commons were resized, cropped for display and converted to WebP. ' +
    'Each photo retains its listed license.</p><ul>' + rows.join('') + '</ul></details>';
}

function render(page, route, photos) {
  // Use the destination so filters and editorial changes can reorder the cards.
  const pending = new Map(photos.map(p => [p.href, p]));
  const base = new URL(route, 'https://svenson.createlocalmarketing.com');
  const result = page.replace(/<article class="card">([\s\S]*?)<\/article>/g, (block, content) => {
    const href = content.match(/<a\b[^>]*\bhref="([^"]+)"/)?.[1];
    if (!href) return block;
    const target = new URL(href, base);
    const photo = target.origin === base.origin && pending.get(target.pathname);
    if (!photo) return block;
    const body = content.replace(/^<div class="day-guide-photo"><img [^>]+><\/div>/, '');
    if (/<img\b/.test(body)) throw Error('Another photo already exists on ' + route + ' for ' + href);
    pending.delete(photo.href);
    return '<article class="card">' + picture(photo) + body + '</article>';
  });
  if (pending.size) throw Error('Missing cards at ' + route + ' for ' + [...pending.keys()].join(', '));
  if (!result.includes('</head>') || !result.includes('</main>')) throw Error('Incomplete page at ' + route);
  return result.replace(/<details class="max day-guide-credits">[\s\S]*?<\/details>/, '')
    .replace('</main>', credits(photos) + '</main>');
}

exports.prepare = function prepare(out) {
  const updates = Object.entries(pages).map(([route, photos]) => {
    const file = path.join(out, route, 'index.html');
    return [file, render(fs.readFileSync(file, 'utf8'), route, photos)];
  });
  for (const [file, content] of updates) fs.writeFileSync(file, content);
};
