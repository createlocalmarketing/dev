/* Portable exports. The only script in the report is the fixed, CSP-hashed
   media player below. User content is never interpolated into that script. */
(function (root) {
  'use strict';

  function clean(value) {
    return String(value == null ? '' : value)
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '')
      .trim();
  }

  function line(value) {
    return clean(value).replace(/\s+/g, ' ');
  }

  function esc(value) {
    return clean(value).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  function pageURL(raw) {
    const value = line(raw);
    if (!/^https?:\/\//i.test(value)) return '';
    try {
      const parsed = new URL(value);
      return parsed.username || parsed.password ? '' : parsed.href;
    } catch (_) {
      return '';
    }
  }

  // FileReader may preserve a MediaRecorder codec parameter in the URL.
  function media(value, audio) {
    if (typeof value !== 'string') return '';
    const split = value.indexOf(',');
    if (split < 1 || split > 140 || split === value.length - 1) return '';
    const head = value.slice(0, split);
    const permitted = audio
      ? /^data:audio\/(?:webm|ogg|wav|mp4|m4a|x-m4a|mpeg|aac|mp3|x-wav)(?:;\s*codecs=[a-z0-9._-]+)?;base64$/i
      : /^data:image\/(?:jpg|jpeg|png);base64$/i;
    if (!permitted.test(head) || !/^[a-z0-9+/]+={0,2}$/i.test(value.slice(split + 1))) return '';
    return value;
  }

  function marker(mark) {
    if (!mark || mark.x == null || mark.y == null ||
        !Number.isFinite(+mark.x) || !Number.isFinite(+mark.y)) return null;
    const percent = n => Math.round(Math.max(0, Math.min(1, Number(n) || 0)) * 10000) / 100;
    const x = percent(mark.x), y = percent(mark.y), w = percent(mark.w), h = percent(mark.h);
    const area = w > 0 && h > 0;
    const description = (area ? 'Area centered' : 'Pin') + ' at ' + x + '% across, ' + y + '% down' +
      (area ? ' · ' + w + '% wide × ' + h + '% high' : '');
    return {x, y, w, h, area, description};
  }

  function timestamp(value) {
    if (value == null || value === '' || !Number.isFinite(+value) || +value < 0) return '';
    const seconds = Math.floor(+value);
    return String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
  }

  function seconds(value) {
    return (typeof value === 'string' && value.trim() !== '' || typeof value === 'number') &&
      Number.isFinite(+value) && +value >= 0 && +value <= 86400 ? +value : null;
  }

  // A combined microphone + screen recording may list both video and audio
  // codecs separated by a comma. A comma inside codecs isn't the byte boundary.
  function videoSource(value) {
    if (typeof value !== 'string') return null;
    const mime = /^data:video\/(webm|mp4)(?:;[ \t]*codecs=(?:"[a-z0-9., _-]+"|[a-z0-9., _-]+))?;base64,/i.exec(value.slice(0,256));
    if (!mime) return null;
    const payload = value.slice(mime[0].length);
    if (!/^[a-z0-9+/]+={0,2}$/i.test(payload) || payload.length % 4) return null;
    const type = mime[1].toLowerCase();
    return {type, data:'data:video/' + type + ';base64,' + payload};
  }

  function timeline(events) {
    if (!Array.isArray(events)) return [];
    const out = [];
    for (const item of events) {
      if (!item || seconds(item.offset) === null) continue;
      const label = line(item.label).slice(0,240), selector = line(item.selector).slice(0,1024);
      if (!label && !selector) continue;
      const kind = line(item.kind).slice(0,32) || 'Point';
      out.push({label,selector,kind,offset:+item.offset});
    }
    return out.sort((a,b)=>a.offset-b.offset);
  }

  function candidates(n) {
    return (Array.isArray(n.photos) ? n.photos.slice(0, 3) : []).map((p, i) => {
      if (!p || typeof p.data !== 'string' || !/^data:image\/webp;base64,[a-z0-9+/]+={0,2}$/i.test(p.data)) return null;
      const base = line(p.filename).split(/[\\/]/).pop().replace(/\.webp$/i, '')
        .replace(/[^a-z0-9_-]+/gi, '-').slice(0, 140).replace(/^-+|-+$/g, '');
      const w = Math.round(+p.width), h = Math.round(+p.height);
      return {
        number: i + 1, selected: i === n.choice, data: p.data,
        filename: (base || 'photo-' + (i + 1)) + '.webp',
        alt: line(p.alt),
        size: w > 0 && h > 0 && Number.isFinite(w + h) ? w + ' × ' + h + ' px' : ''
      };
    }).filter(Boolean);
  }

  function normalize(project, notes, embed) {
    project = project || {};
    const videos = new Map();
    const items = (notes || []).map((raw, index) => {
      const n = raw || {};
      if (n.video && !videos.has(n.video)) videos.set(n.video,videoSource(n.video));
      const w = Math.round(+n.width), h = Math.round(+n.height);
      const when = typeof n.created === 'string' ? Date.parse(n.created) : NaN;
      return {
        number: Number.isSafeInteger(+n.number) && +n.number > 0 ? +n.number : index + 1,
        page: line(n.page) || 'Untitled page',
        url: line(n.url),
        label: line(n.label) || 'Selected area',
        selector: line(n.selector),
        slot: line(n.slotId),
        placement: pageURL(n.reviewLink),
        text: clean(n.text),
        scope: line(n.scope) || 'Selected element',
        status: n.status === 'Resolved' ? 'Resolved' : 'Open',
        size: w > 0 && h > 0 && Number.isFinite(w + h) ? w + ' × ' + h + ' px' : '',
        style: line(n.style),
        mode: line(n.mode),
        revision: line(n.revision),
        offset: timestamp(seconds(n.offset)),
        seconds: seconds(n.offset),
        trail: timeline(n.trail),
        video: videos.get(n.video)?.data || '',
        photos: candidates(n),
        date: Number.isFinite(when) ? new Date(when).toISOString().slice(0, 16).replace('T', ' ') + ' UTC' : '',
        mark: marker(n.mark),
        image: embed && media(n.image, false),
        audio: embed ? media(n.audio, true) : !!n.audio
      };
    });
    const pages = new Set(items.map(n => n.url || n.page)).size;
    const resolved = items.filter(n => n.status === 'Resolved').length;
    return {
      name: line(project.name) || 'Website review',
      revision: line(project.revision),
      items, pages, resolved, open: items.length - resolved
    };
  }

  function text(project, notes) {
    const review = normalize(project, notes, false);
    const rows = [
      review.name + ' · Website review' + (review.revision ? ' · ' + review.revision : ''),
      review.open + ' open · ' + review.resolved + ' resolved',
      'Address the open notes within their stated scopes. Preserve other content, styling and behavior.',
      'Use resolved notes as context. Check each change at the recorded viewport and report any gaps by note number.'
    ];
    if (review.items.some(n => n.audio)) {
      rows.push('Voice notes are in the HTML report. If a recording is unavailable, flag the missing instruction.');
    }
    for (const n of review.items) {
      rows.push('', '#' + n.number + ' · ' + n.status + ' · ' + n.page + ' · ' + n.label);
      rows.push('Scope: ' + n.scope + (n.size ? ' · ' + n.size : '') + (n.mode ? ' · ' + n.mode : ''));
      if (n.url) rows.push('Page: ' + n.url);
      if(n.slot) rows.push('Media ID · '+n.slot);
      if(n.placement) rows.push('Review placement · '+n.placement);
      if (n.selector) rows.push('Element: ' + n.selector);
      if (n.mark) rows.push(n.mark.description);
      if (n.style) rows.push('Current style: ' + n.style);
      if (n.revision) rows.push('Revision: ' + n.revision);
      if (n.text) rows.push('Feedback: ' + n.text.replace(/\r?\n/g, '\n  '));
      if (n.offset) rows.push('Walkthrough time: ' + n.offset);
      if (n.audio) rows.push('Audio for note #' + n.number + ' is in the HTML report.');
      if (n.video) rows.push('Watch the screen recording for note #' + n.number + ' in the HTML report.');
      for (const cue of n.trail) rows.push('  ' + timestamp(cue.offset) + ' · ' + cue.kind +
        ' · ' + cue.label + (cue.selector ? ' · ' + cue.selector : ''));
      if (n.photos.length) {
        rows.push(n.photos.some(p => p.selected) ? 'Use the selected photo from the HTML report.' :
          'Photo options in the HTML report. No selection yet.');
        for (const p of n.photos) {
          rows.push('  Option ' + p.number + (p.selected ? ' [selected]' : '') + ' · ' + p.filename +
            (p.size ? ' · ' + p.size : '') + (p.alt ? ' · Alt text: ' + p.alt : ' · Alt text needs review'));
        }
      }
    }
    return rows.join('\n');
  }

  // Inline the approved wordmark to keep the private report fully offline.
  const logo = "data:image/png;base64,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";
  const css = `
*{box-sizing:border-box}
body{margin:0;background:#f4f5f2;color:#333333;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;overflow-wrap:anywhere}
main{max-width:1140px;margin:auto;padding:42px 30px 64px}
.brand,.row,.stats,.meta{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.brand{padding:18px max(16px,calc(50% - 540px));background:#444;color:white;font-size:15px;font-weight:600;gap:16px}
.brand img{width:166px;height:auto}.brand span{padding:5px 0 5px 15px;border-left:1px solid #777}
@media(max-width:400px){.brand img{width:132px}.brand span{font-size:14px}}
h1,h2,p,figure,dl,dd{margin:0}
h1{font-size:clamp(32px,4vw,48px);line-height:1.1;letter-spacing:-.04em;margin:14px 0}
h2{font-size:23px;letter-spacing:-.025em;line-height:1.25;margin:8px 0 14px}
.stats{color:#444444;font-size:15px;gap:8px 20px;margin:14px 0 26px}
.stats b{color:#333333}
article,.empty{border:1px solid #dde3db;border-radius:16px;background:#fff;margin-top:20px;overflow:hidden}
.row{padding:16px 22px;gap:10px;border-bottom:1px solid #eaeee8}
.row strong{font-size:15px;flex:1 1 175px}
.number{font-weight:700;color:#326444}
.state{font-weight:600;font-size:13px;border-radius:20px;padding:4px 12px}
.open{color:#326444;background:#e5efe6}
.resolved{color:#126040;background:#dff6ec}
.body{padding:24px}
.with-image{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);align-items:start;gap:26px}
.meta,dt,figcaption,time,footer{font-size:14px;color:#59615b}
.meta{font-weight:600;color:#326444}
.feedback{white-space:pre-wrap;font-size:17px}
.empty{padding:30px}
dl{margin:20px 0 0;border-top:1px solid #eaeee8;padding-top:4px}
dt{margin-top:12px;font-weight:600}
dd{font-size:15px;margin-top:3px}
a{color:#326444;text-decoration-thickness:1px;text-underline-offset:3px}
code{font:14px/1.6 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;tab-size:2}
time{display:block;margin-top:18px}
audio{display:block;width:100%;max-width:420px;height:44px;margin-top:6px}
video{display:block;width:100%;background:#222222;border-radius:10px;max-height:78vh;margin-top:12px}
.walk{border-top:1px solid #eaeee8;padding:20px 24px}
.jump{display:inline-block;background:#e5efe6;border-radius:7px;text-decoration:none;line-height:1.4;padding:7px 10px}
.jump:hover,.jump:focus-visible{color:white;background:#326444}
.trail{margin-top:16px;font-size:14px}
.trail summary{font-weight:600;cursor:pointer}
.trail ol{padding-left:0;list-style:none;max-height:340px;overflow:auto}
.trail li{margin-top:10px}
.trail small{display:block;color:#59615b;margin-top:3px}
.recording{font-size:14px;font-weight:600;margin-top:18px}
.frame{display:block;position:relative;overflow:hidden;border-radius:9px;background:#eaeee8;outline:1px solid #dde3db}
.frame img{display:block;width:100%;height:auto}
.point,.area{position:absolute;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none}
.point{height:20px;width:20px;background:#39734a;border:3px solid white;box-shadow:0 0 0 2px #326444,0 2px 9px #202b2155}
.area{border:3px solid #39734a;box-shadow:inset 0 0 0 1.5px white,0 0 0 1.5px white,0 2px 9px #202b2155}
figcaption{margin-top:12px}
.photos{border-top:1px solid #eaeee8;padding:20px 24px 24px}
.photos h3{font-size:18px;margin:0 0 14px}
.options{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(235px,100%),1fr))}
.options figure{border:1px solid #dde3db;padding:12px;border-radius:12px}
.options .chosen{border-color:#39734a;background:#f0f7f0}
.options img{display:block;height:180px;width:100%;object-fit:contain;border-radius:6px}
.options strong{display:block;color:#333333}
.chosen strong{color:#326444}
.options a{display:block;font-weight:600;margin-top:8px}
.options p{margin-top:5px}
.recording{scroll-margin-top:20px}
footer{padding-top:22px}
@media(max-width:780px){main{padding:24px 14px 36px}.body,.row{padding:16px}.with-image{grid-template-columns:minmax(0,1fr);gap:18px}}
@media print{
  body{background:white;print-color-adjust:exact;-webkit-print-color-adjust:exact}
  main{padding:0}article{break-inside:avoid;overflow:visible}
  .body{padding:16px}.with-image{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px}
  audio,video{display:none}.recording:after{content:" · Play in the HTML file"}a{color:inherit}
  .frame{outline:none}.frame img{width:100%;height:auto}figure{break-inside:avoid}
}`;

  function preview(n) {
    if (!n.image) return '';
    const m = n.mark;
    let overlay = '';
    if (m) {
      const position = 'left:' + m.x + '%;top:' + m.y + '%;';
      const size = m.area ? 'width:' + m.w + '%;height:' + m.h + '%;' : '';
      overlay = '<span aria-hidden="true" class="' + (m.area ? 'area' : 'point') +
        '" style="' + position + size + '"></span>';
    }
    return '<figure><div class="frame"><img alt="Page capture for note ' + n.number +
      '" src="' + n.image + '">' + overlay + '</div><figcaption>' +
      (m ? esc(m.description) : 'Page capture') + '</figcaption></figure>';
  }

  function photoGrid(n) {
    if (!n.photos.length) return '';
    const title = n.photos.some(p => p.selected) ? 'Photo options' : 'Photo options · No selection yet';
    return '<section class="photos"><h3>' + title + '</h3><div class="options">' +
      n.photos.map(p => '<figure' + (p.selected ? ' class="chosen"' : '') + '><img loading="lazy" alt="' +
        esc(p.alt) + '" src="' + p.data + '"><figcaption><strong>Option ' + p.number +
        (p.selected ? ' · Selected' : '') + '</strong>' + esc(p.size) +
        (p.alt ? '<p>Alt text · ' + esc(p.alt) + '</p>' : '<p>Agency to confirm alt text.</p>') +
        '<a href="' + p.data + '" download="' + esc(p.filename) + '">Download ' +
        esc(p.filename) + '</a></figcaption></figure>').join('') + '</div></section>';
  }

  // Shared media is embedded once even when a walkthrough has many notes.
  // Native links still navigate to the player in readers that disable scripts.
  const player = `document.addEventListener('click', function (event) {
  const link = event.target.closest('a[data-seek]');
  if (!link) return;
  const target = document.getElementById(link.hash.slice(1));
  const start = Number(link.dataset.seek);
  if (!target || !/^(AUDIO|VIDEO)$/.test(target.tagName) || !Number.isFinite(start)) return;
  event.preventDefault();
  document.querySelectorAll('audio,video').forEach(function (other) {
    if (other !== target && !other.paused) other.pause();
  });
  target.scrollIntoView({block:'center'});
  target.focus({preventScroll:true});
  target.currentTime = start;
  target.play().catch(function () { target.focus(); });
});`;
  const playerHash = 'X7xFfBLgzba+7fMlkRxmpOhmPeUocXZjx3I/UN+oZQ4=';

  function jump(id, time, text) {
    return '<a class="jump" href="#' + id + '" data-seek="' + (time || 0) + '">' + esc(text) + '</a>';
  }

  function recording(n, tracks, index) {
    let content = '', primary = '';
    for (const kind of ['video','audio']) {
      const data = n[kind];
      if (!data) continue;
      const existing = tracks.get(data);
      const id = existing || kind + '-' + index;
      if (!primary) primary = id;
      const label = kind === 'video' ? 'Play screen recording' : 'Play voice note';
      content += '<div class="recording">' + jump(id, n.seconds, label + ' · ' + (n.offset || '00:00'));
      if (!existing) {
        tracks.set(data,id);
        content += '<' + kind + ' controls playsinline preload="metadata" id="' + id +
          '" aria-label="' + label + ' for note ' + n.number + '" src="' + data + '">' +
          'Playback requires a compatible browser.</' + kind + '>';
      }
      content += '</div>';
    }
    if (!primary && n.offset) content += '<div class="meta">Walkthrough · ' + n.offset + '</div>';
    if (n.trail.length) {
      content += '<details class="trail"><summary>Recorded interactions · ' + n.trail.length + '</summary><ol>';
      for (const cue of n.trail) {
        const label = timestamp(cue.offset) + ' · ' + cue.kind + (cue.label ? ' · ' + cue.label : '');
        content += '<li>' + (primary ? jump(primary,cue.offset,label) : esc(label)) +
          (cue.selector ? '<small>' + esc(cue.selector) + '</small>' : '') + '</li>';
      }
      content += '</ol></details>';
    }
    return content;
  }

  function card(n, tracks, index) {
    const item = (title, value) => value ? '<dt>' + title + '</dt><dd>' + value + '</dd>' : '';
    const href = pageURL(n.url);
    const url = href ? '<a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer nofollow">' +
      esc(n.url) + '</a>' : esc(n.url);
    const source = [n.size, n.mode].filter(Boolean).map(esc).join(' · ');
    const details = item('Page', url) + item('Revision', esc(n.revision)) + item('Viewport', source) +
      item('Media ID',n.placement?'<a href="'+esc(n.placement)+'" target="_blank" rel="noopener noreferrer nofollow">'+esc(n.slot)+'</a>':esc(n.slot))+
      item('Target', n.selector ? '<code>' + esc(n.selector) + '</code>' : '') +
      item('Current style', esc(n.style)) + item('Position', !n.image && n.mark ? esc(n.mark.description) : '');
    const media = recording(n, tracks, index);
    return '<article><div class="row"><span class="number">#' + n.number + '</span><strong>' +
      esc(n.page) + '</strong><span class="state ' + n.status.toLowerCase() + '">' + n.status + '</span></div>' +
      '<div class="body' + (n.image ? ' with-image' : '') + '">' + preview(n) + '<div><div class="meta">' +
      esc(n.scope) + '</div><h2>' + esc(n.label) + '</h2>' +
      (n.text ? '<p class="feedback">' + esc(n.text) + '</p>' : '') + (n.video ? '' : media) +
      (details ? '<dl>' + details + '</dl>' : '') + (n.date ? '<time>' + esc(n.date) + '</time>' : '') +
      '</div></div>' + (n.video ? '<section class="walk">' + media + '</section>' : '') + photoGrid(n) + '</article>';
  }

  function html(project, notes) {
    const review = normalize(project, notes, true);
    const tracks = new Map();
    const name = esc(review.name);
    const count = (num, label) => '<span><b>' + num + '</b> ' + label + '</span>';
    return '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer">' +
      '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'sha256-' + playerHash + '\'; style-src \'unsafe-inline\'; img-src data:; media-src data:; base-uri \'none\'; form-action \'none\'">' +
      '<title>' + name + ' · Website review | Create Local Marketing</title><style>' + css + '</style></head><body>' +
      '<div class="brand"><img src="' + logo + '" alt="Create Local Marketing"><span>Site Review</span></div><main><header><h1>' + name + '</h1>' +
      '<div class="stats">' + count(review.open, 'open') + count(review.resolved, 'resolved') +
      count(review.pages, review.pages === 1 ? 'page' : 'pages') +
      (review.revision ? '<span>Revision ' + esc(review.revision) + '</span>' : '') + '</div></header>' +
      (review.items.length ? review.items.map((n, i) => card(n, tracks, i)).join('') : '<p class="empty">No feedback was included in this export.</p>') +
      '<footer>Review snapshot · Changes made after export are separate.</footer></main>' +
      (tracks.size ? '<script>' + player + '</script>' : '') + '</body></html>';
  }

  root.ReviewReport = {html, text, videoSource, timeline};
})(window);
