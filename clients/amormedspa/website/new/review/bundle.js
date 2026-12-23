/* Offline handoff. Standard ZIP32, STORE method. All generated paths are relative. */
(function (win) {
  'use strict';
  const utf8 = new TextEncoder();
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; ++i) {
    let value = i;
    for (let k = 0; k < 8; ++k) value = value & 1 ? (value >>> 1) ^ 0xedb88320 : value >>> 1;
    table[i] = value;
  }
  function crc(data) {
    let n = -1;
    for (let i = 0; i < data.length; ++i) n = (n >>> 8) ^ table[(n ^ data[i]) & 255];
    return (n ^ -1) >>> 0;
  }
  function zip() {
    const files = [], directory = [], paths = new Set();
    let offset = 0, directorySize = 0;
    const now = new Date();
    const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
    function record(length) {
      const bytes = new Uint8Array(length), v = new DataView(bytes.buffer);
      return {bytes, short:(k,n)=>v.setUint16(k,n,true), long:(k,n)=>v.setUint32(k,n,true)};
    }
    function add(path, content) {
      if (!/^(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.[a-z0-9]+$/i.test(path)) throw Error('Invalid review file name.');
      let candidate = path;
      for (let i = 2; paths.has(candidate.toLowerCase()); i++) candidate = path.replace('.', '-' + i + '.');
      paths.add(candidate.toLowerCase());
      const name = utf8.encode(candidate);
      const bytes = typeof content === 'string' ? utf8.encode(content) : content;
      const local = record(30 + name.length);
      const central = record(46 + name.length);
      if (paths.size >= 65535 || offset + bytes.length + local.bytes.length + directorySize + central.bytes.length + 22 >= 0xffffffff) {
        throw Error('This handoff is too large for a single ZIP. Export fewer notes.');
      }
      local.long(0, 0x04034b50);
      local.short(4, 20); local.short(6, 0x800); // Version 2.0 and UTF-8
      local.short(10, time); local.short(12, date);
      local.long(14, crc(bytes)); local.long(18, bytes.length); local.long(22, bytes.length);
      local.short(26, name.length);
      local.bytes.set(name, 30);
      central.long(0, 0x02014b50); central.short(4, 20);
      central.bytes.set(local.bytes.subarray(4, 30), 6);
      central.long(42, offset);
      central.bytes.set(name, 46);
      files.push(local.bytes, bytes);
      directory.push(central.bytes);
      offset += local.bytes.length + bytes.length;
      directorySize += central.bytes.length;
      return candidate;
    }
    function finish() {
      const end = record(22);
      end.long(0, 0x06054b50);
      end.short(8, directory.length); end.short(10, directory.length);
      end.long(12, directorySize); end.long(16, offset);
      return new Blob(files.concat(directory, end.bytes), {type:'application/zip'});
    }
    return {add, finish};
  }

  const plain = s => typeof s === 'string' || typeof s === 'number' ? String(s) : '';
  const positive = v => Number.isSafeInteger(+v) && +v > 0 ? +v : 0;
  const unit = n => Math.min(1, Math.max(0, +n || 0));
  const webp = /^data:image\/webp;base64,[a-z0-9+/]+={0,2}$/i;
  const screen = /^data:image\/(?:png|jpe?g);base64,[a-z0-9+/]+={0,2}$/i;
  const sound = /^data:audio\/(webm|ogg|wav|mp4|m4a|x-m4a|mpeg|aac|mp3|x-wav)(?:;\s*codecs=[a-z0-9._-]+)?;base64,[a-z0-9+/]+={0,2}$/i;
  function decode(value) {
    const raw = atob(value.slice(value.indexOf(',') + 1));
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
    return bytes;
  }
  function filename(value, fallback) {
    const stem = plain(value).split(/[\\/]/).pop().replace(/\.webp$/i, '')
      .replace(/[^a-z0-9_-]+/gi, '-').slice(0, 140).replace(/^-+|-+$/g, '');
    const reserved = /^(con|prn|aux|nul|com\d|lpt\d)$/i.test(stem);
    return (reserved ? 'photo-' + stem : stem || 'photo-' + fallback) + '.webp';
  }
  // Only numeric dimensions, normalized coordinates and validated raster data enter the SVG.
  function capture(image, n) {
    const w = n.width || 1280, h = n.height || 820, m = n.mark;
    let svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">';
    svg += '<image width="100%" height="100%" preserveAspectRatio="none" href="' + image + '"/>';
    if (m) {
      const area = m.w > 0 && m.h > 0;
      const ellipse = '<ellipse cx="' + m.x*w + '" cy="' + m.y*h + '" rx="' + (area ? m.w*w/2 : 11) +
        '" ry="' + (area ? m.h*h/2 : 11) + '"';
      svg += ellipse + ' fill="none" stroke="white" stroke-width="7"/>' +
        ellipse + ' fill="' + (area ? 'none' : '#39734a') + '" stroke="#39734a" stroke-width="3"/>';
    }
    return svg + '</svg>';
  }

  win.reviewBundle = function (project, notes) {
    const archive = zip(), audio = new Map(), video = new Map(), seen = new Map();
    const manifest = {
      version:1,
      project:{name:plain(project.name), revision:plain(project.revision)},
      choiceIndex:'Zero-based photo index. -1 means no selection.',
      markerUnits:'Fractions of the original viewport. x and y locate the center.',
      usage:'Selections show reviewer preferences. Check image rights and visual duplicates before publishing.',
      notes:[]
    };
    const cards = notes.map((n, index) => {
      const number = positive(n.number) || index + 1;
      const entry = {number};
      for (const key of ['page','url','label','selector','slot','slotId','reviewLink','scope','status','mode','style','text','created','revision']) {
        if (plain(n[key])) entry[key] = plain(n[key]);
      }
      entry.width = positive(n.width);
      entry.height = positive(n.height);
      if (n.mark && Number.isFinite(+n.mark.x) && Number.isFinite(+n.mark.y)) {
        entry.mark = {x:unit(n.mark.x), y:unit(n.mark.y), w:unit(n.mark.w), h:unit(n.mark.h)};
      }
      if (n.image && screen.test(n.image)) {
        entry.screenshot = archive.add('screenshots/' + number + '.svg', capture(n.image, entry));
      }
      if (n.offset != null && Number.isFinite(+n.offset) && +n.offset >= 0) entry.offsetSeconds = +n.offset;
      const match = n.audio && sound.exec(n.audio);
      if (match) {
        const type = match[1].toLowerCase();
        const ext = ({'x-wav':'wav','x-m4a':'m4a',mpeg:'mp3',mp4:'m4a'})[type] || type;
        if (!audio.has(n.audio)) audio.set(n.audio, archive.add('voice/' + number + '.' + ext, decode(n.audio)));
        entry.audio = audio.get(n.audio);
      }
      if (n.video) {
        if (!video.has(n.video)) {
          const source = win.ReviewReport.videoSource(n.video);
          if (source) {
            const path = 'video/' + number + '.' + source.type;
            video.set(n.video,archive.add(path,decode(source.data)));
          }
        }
        if (video.has(n.video)) entry.video = video.get(n.video);
      }
      if (n.trail) {
        const trail = win.ReviewReport.timeline(n.trail);
        if (trail.length) entry.trail = trail;
      }
      entry.choice = -1;
      entry.photos = [];
      const photos = (Array.isArray(n.photos) ? n.photos : []).slice(0, 3).map((p, i) => {
        if (!p || !webp.test(p.data)) return null;
        const data = decode(p.data);
        const path = archive.add('photos/' + number + '/' + filename(p.filename, i + 1), data);
        const file = path.split('/').pop();
        const photo = {
          index:i, selected:n.choice === i, filename:file, path, alt:plain(p.alt),
          width:positive(p.width), height:positive(p.height), bytes:data.length
        };
        if (/^[a-f0-9]{64}$/i.test(p.hash)) photo.originalSha256 = p.hash;
        if (/^[a-f0-9]{87}$/i.test(p.phash)) photo.visualFingerprint = p.phash;
        const matches = seen.get(p.data);
        if (matches) {
          photo.duplicateOf = matches.path;
          matches.hasDuplicate = true;
        } else seen.set(p.data, photo);
        if (photo.selected) entry.choice = i;
        entry.photos.push(photo);
        return {...p, filename:file};
      });
      manifest.notes.push(entry);
      return {...n, number, photos};
    });
    archive.add('media-manifest.json', JSON.stringify(manifest, null, 2));
    archive.add('Review.html', win.ReviewReport.html(project, cards));
    archive.add('Changes.txt', win.ReviewReport.text(project, cards));
    return archive.finish();
  };
})(window);
