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

  const css = `
*{box-sizing:border-box}
body{margin:0;background:#f6f6fa;color:#191922;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;overflow-wrap:anywhere}
main{max-width:1140px;margin:auto;padding:42px 30px 64px}
.brand,.row,.stats,.meta{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.brand{font-size:14px;font-weight:700;color:#5337bd}
.brand i{width:24px;height:24px;display:inline-block;background:#6245dc;border-radius:50% 50% 50% 5px;position:relative}
.brand i:after{content:"";position:absolute;inset:7px;background:#fff;border-radius:50%}
h1,h2,p,figure,dl,dd{margin:0}
h1{font-size:clamp(32px,4vw,48px);line-height:1.1;letter-spacing:-.04em;margin:14px 0}
h2{font-size:23px;letter-spacing:-.025em;line-height:1.25;margin:8px 0 14px}
.stats{color:#565465;font-size:15px;gap:8px 20px;margin:14px 0 26px}
.stats b{color:#211d34}
article,.empty{border:1px solid #dfdfe8;border-radius:16px;background:#fff;margin-top:20px;overflow:hidden}
.row{padding:16px 22px;gap:10px;border-bottom:1px solid #eae9ef}
.row strong{font-size:15px;flex:1 1 175px}
.number{font-weight:700;color:#5131bd}
.state{font-weight:600;font-size:13px;border-radius:20px;padding:4px 12px}
.open{color:#5131bd;background:#efecff}
.resolved{color:#126040;background:#dff6ec}
.body{padding:24px}
.with-image{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);align-items:start;gap:26px}
.meta,dt,figcaption,time,footer{font-size:14px;color:#606074}
.meta{font-weight:600;color:#5131bd}
.feedback{white-space:pre-wrap;font-size:17px}
.empty{padding:30px}
dl{margin:20px 0 0;border-top:1px solid #eae9ef;padding-top:4px}
dt{margin-top:12px;font-weight:600}
dd{font-size:15px;margin-top:3px}
a{color:#5131bd;text-decoration-thickness:1px;text-underline-offset:3px}
code{font:14px/1.6 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;tab-size:2}
time{display:block;margin-top:18px}
audio{display:block;width:100%;max-width:420px;height:44px;margin-top:6px}
video{display:block;width:100%;background:#171620;border-radius:10px;max-height:78vh;margin-top:12px}
.walk{border-top:1px solid #eae9ef;padding:20px 24px}
.jump{display:inline-block;background:#f2effe;border-radius:7px;text-decoration:none;line-height:1.4;padding:7px 10px}
.jump:hover,.jump:focus-visible{color:white;background:#5131bd}
.trail{margin-top:16px;font-size:14px}
.trail summary{font-weight:600;cursor:pointer}
.trail ol{padding-left:0;list-style:none;max-height:340px;overflow:auto}
.trail li{margin-top:10px}
.trail small{display:block;color:#606074;margin-top:3px}
.recording{font-size:14px;font-weight:600;margin-top:18px}
.frame{display:block;position:relative;overflow:hidden;border-radius:9px;background:#eeedf4;outline:1px solid #dfdfe8}
.frame img{display:block;width:100%;height:auto}
.point,.area{position:absolute;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none}
.point{height:20px;width:20px;background:#6245dc;border:3px solid white;box-shadow:0 0 0 2px #5231c9,0 2px 9px #1f154d55}
.area{border:3px solid #7244f5;box-shadow:inset 0 0 0 1.5px white,0 0 0 1.5px white,0 2px 9px #1f154d55}
figcaption{margin-top:12px}
.photos{border-top:1px solid #eae9ef;padding:20px 24px 24px}
.photos h3{font-size:18px;margin:0 0 14px}
.options{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(235px,100%),1fr))}
.options figure{border:1px solid #dcdce8;padding:12px;border-radius:12px}
.options .chosen{border-color:#6345db;background:#f5f3ff}
.options img{display:block;height:180px;width:100%;object-fit:contain;border-radius:6px}
.options strong{display:block;color:#211d34}
.chosen strong{color:#5131bd}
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
      '<title>' + name + ' · Website review</title><style>' + css + '</style></head><body><main>' +
      '<header><div class="brand"><i aria-hidden="true"></i>Website review</div><h1>' + name + '</h1>' +
      '<div class="stats">' + count(review.open, 'open') + count(review.resolved, 'resolved') +
      count(review.pages, review.pages === 1 ? 'page' : 'pages') +
      (review.revision ? '<span>Revision ' + esc(review.revision) + '</span>' : '') + '</div></header>' +
      (review.items.length ? review.items.map((n, i) => card(n, tracks, i)).join('') : '<p class="empty">No feedback was included in this export.</p>') +
      '<footer>Review snapshot · Changes made after export are separate.</footer></main>' +
      (tracks.size ? '<script>' + player + '</script>' : '') + '</body></html>';
  }

  root.ReviewReport = {html, text, videoSource, timeline};
})(window);
