/* Browser-local preparation for approved website photos. No remote image fetching.
   A visual match is a review flag, never proof of identity or publication rights. */
(function (win) {
  'use strict';

  const hex = n => n.toString(16).padStart(2, '0');
  const MAX_EDGE = 2200;
  const FILE_LIMIT = 35 * 1024 * 1024;

  function slug(title) {
    const text = String(title || '').replace(/\.(?:jpe?g|png|webp)$/i, '')
      .replace(/[®™©'’]/g, '').replace(/&/g, ' and ')
      .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 100).replace(/^-+|-+$/g, '');
    return text || 'review-photo';
  }

  // Sample the unstyled image rather than its CSS crop. A 9x9 grid preserves
  // horizontal and vertical gradients in both orientations. Average each 8x8
  // block before comparing it to its neighbors to dampen encoding noise.
  function fingerprint(img) {
    if (!img || img.complete === false || !(img.naturalWidth || img.width)) return '';
    const small = win.document.createElement('canvas');
    small.width = small.height = 72;
    try {
      const ctx = small.getContext('2d', {willReadFrequently: true});
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, 72, 72);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, 72, 72);
      const pixels = ctx.getImageData(0, 0, 72, 72).data;
      const cell = new Float32Array(81);
      let r = 0, g = 0, b = 0;
      for (let i = 0; i < 5184; i++) {
        const j = 4 * i;
        r += pixels[j];
        g += pixels[j + 1];
        b += pixels[j + 2];
        cell[Math.floor(i / 576) * 9 + Math.floor(i % 72 / 8)] +=
          (0.299 * pixels[j] + 0.587 * pixels[j + 1] + 0.114 * pixels[j + 2]) / 64;
      }
      const threshold = Math.max(2, (Math.max(...cell) - Math.min(...cell)) * 0.019);
      const sign = diff => diff > threshold ? 1 : diff < -threshold ? 2 : 0;
      let code = [r, g, b].map(sum => hex(Math.round(sum / 5184))).join('');
      for (let i = 0; i < 81; i++) {
        const dx = i % 9 === 8 ? 0 : sign(cell[i + 1] - cell[i]);
        const dy = i >= 72 ? 0 : sign(cell[i + 9] - cell[i]);
        code += (dx | (dy << 2)).toString(16);
      }
      return code;
    } catch (_) {
      // Unreadable, undecoded or cross-origin images remain unscored.
      return '';
    } finally {
      small.width = small.height = 0;
    }
  }

  function similar(a, b) {
    const valid = s => typeof s === 'string' && /^[a-f0-9]{87}$/.test(s);
    if (!valid(a) || !valid(b)) return false;
    if (a === b) return true;
    const idx = (s, i) => parseInt(s[6 + i], 16);
    const distance = (x, y) => x === y ? 0 : !x || !y ? 0.5 : 1;
    const flip = [0, 2, 1, 0];
    let normal = 0, mirror = 0, edges = 0;
    for (let i = 0; i < 81; i++) {
      const rev = i + 8 - 2 * (i % 9);
      const x = idx(a, i), y = idx(b, i);
      if (i % 9 !== 8) {
        edges += (x & 3) || (y & 3) ? 1 : 0;
        normal += distance(x & 3, y & 3);
        mirror += distance(x & 3, flip[idx(b, rev - 1) & 3]);
      }
      if (i < 72) {
        edges += (x >> 2) || (y >> 2) ? 1 : 0;
        normal += distance(x >> 2, y >> 2);
        mirror += distance(x >> 2, idx(b, rev) >> 2);
      }
    }
    // Unstructured images need matching color too, or all flat fills would match.
    if (edges < 25) {
      for (let c = 0; c < 6; c += 2) {
        if (Math.abs(parseInt(a.slice(c, c + 2), 16) - parseInt(b.slice(c, c + 2), 16)) > 12) return false;
      }
    }
    return Math.min(normal, mirror) <= Math.max(2, edges * 0.12);
  }

  function reader(blob, method) {
    return new Promise(function (resolve, reject) {
      const r = new win.FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = r.onabort = () => reject(new Error('The photo could not be read. Select the file again.'));
      r[method](blob);
    });
  }

  function typeFrom(bytes) {
    const head = String.fromCharCode(...bytes.subarray(0, 12));
    if (head.startsWith('\xff\xd8\xff')) return 'image/jpeg';
    if (head.startsWith('\x89PNG\r\n\x1a\n')) return 'image/png';
    if (head.startsWith('RIFF') && head.slice(8) === 'WEBP') return 'image/webp';
    return '';
  }

  async function process(file, basename) {
    if (!file || typeof file.slice !== 'function' || !file.size) throw new Error('Choose a JPEG, PNG or WebP photo.');
    if (file.size > FILE_LIMIT) throw new Error('Choose a photo smaller than 35 MB.');
    const mime = typeFrom(new Uint8Array(await reader(file.slice(0, 12), 'readAsArrayBuffer')));
    if (!mime) throw new Error('Choose a JPEG, PNG or WebP photo. Convert HEIC files to JPEG first.');
    if (!win.crypto || !win.crypto.subtle) throw new Error('Open the HTTPS review link to compare photo files.');
    const digest = await win.crypto.subtle.digest('SHA-256', await reader(file, 'readAsArrayBuffer'));
    const hash = Array.from(new Uint8Array(digest), hex).join('');
    // Restrict the decoder to the validated raster format. Native Image decoding
    // honors camera orientation on supported browsers. A fresh canvas omits EXIF.
    const src = win.URL.createObjectURL(file.slice(0, file.size, mime));
    const image = new win.Image();
    const canvas = win.document.createElement('canvas');
    try {
      await new Promise(function (resolve, reject) {
        image.onload = resolve;
        image.onerror = () => reject(new Error('This photo could not be opened. Try a different JPEG, PNG or WebP.'));
        image.src = src;
      });
      const w = image.naturalWidth, h = image.naturalHeight;
      if (!w || !h || w * h > 64000000) throw new Error('Choose a photo with no more than 64 megapixels.');
      const ratio = Math.min(1, MAX_EDGE / Math.max(w, h));
      const width = canvas.width = Math.max(1, Math.round(w * ratio));
      const height = canvas.height = Math.max(1, Math.round(h * ratio));
      const ctx = canvas.getContext('2d');
      if (!ctx || !canvas.toBlob) throw new Error('This browser cannot prepare the photo. Try the review in Chrome.');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(image, 0, 0, width, height);
      const phash = fingerprint(canvas);
      const webp = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', 0.89));
      if (!webp || webp.type !== 'image/webp' || !webp.size) {
        throw new Error('This browser cannot save WebP photos. Open the review in Chrome to use this feature.');
      }
      const data = await reader(webp, 'readAsDataURL');
      const filename = slug(basename || file.name) + '.webp';
      return {data, filename, width, height, hash, phash, size: webp.size};
    } finally {
      win.URL.revokeObjectURL(src);
      canvas.width = canvas.height = 0;
      image.onload = image.onerror = null;
    }
  }

  win.ReviewPhotos = Object.freeze({process, fingerprint, similar, slug});
})(window);
