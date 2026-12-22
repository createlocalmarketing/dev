/* Private review handoff. The caller starts delivery only after confirmation.
   Keep local originals intact, including after a successful submission. */
(function (win) {
  'use strict';

  const maxFile = 38000000, maxBatch = 100000000;
  const kinds = new Set([
    'image/jpeg', 'image/png', 'image/webp',
    'audio/webm', 'audio/ogg', 'audio/mp4', 'audio/wav', 'audio/mpeg',
    'video/webm', 'video/mp4'
  ]);
  const types = {jpeg:'jpg',mpeg:'mp3'};
  const failed = 'Delivery could not be confirmed. Your review is still here. Please try again.';
  const smaller = 'This review is too large. Try sending fewer notes at a time.';
  const unreadable = 'A recording or photo could not be read. Check your attachments and try again.';
  class DeliveryError extends Error {}

  const text = (s,n) => typeof s === 'string' ? s.slice(0,n) : '';
  const dimension = n => Number.isSafeInteger(n) && n > 0 ? n : 0;
  const offset = n => Number.isFinite(n) && n >= 0 ? n : null;
  const fraction = n => Number.isFinite(n) ? Math.max(0,Math.min(1,n)) : 0;
  function marker(m) {
    if (!m || !Number.isFinite(m.x) || !Number.isFinite(m.y)) return null;
    return {x:fraction(m.x), y:fraction(m.y), w:fraction(m.w), h:fraction(m.h)};
  }
  function cues(trail) {
    if (!Array.isArray(trail)) return [];
    return trail.filter(c=>c && offset(c.offset)!==null).slice(0,100).map(c=>({
      label:text(c.label,200), selector:text(c.selector,1000), offset:c.offset, kind:text(c.kind,32),
      ...(c.route ? {route:text(c.route,400)} : {})
    }));
  }

  // Read only local raster images and recordings. Codec lists can contain commas.
  function decode(value,family) {
    if (typeof value !== 'string') throw new DeliveryError(unreadable);
    const head = /^data:([a-z]+\/[a-z0-9]+)(?:;[ \t]*codecs=(?:"[a-z0-9., _-]+"|[a-z0-9., _-]+))?;base64,/i.exec(value.slice(0,256));
    const mime = head && head[1].toLowerCase();
    if (!kinds.has(mime) || !mime.startsWith(family+'/')) throw new DeliveryError(unreadable);
    const start = head[0].length, length = value.length-start;
    const size = Math.floor(length*3/4) - (value.endsWith('==') ? 2 : value.endsWith('=') ? 1 : 0);
    if (size > maxFile) throw new DeliveryError('One file is larger than 38 MB. Try a shorter recording or smaller photo.');
    if (size < 1 || length % 4 === 1) throw new DeliveryError(unreadable);
    // Limit temporary string allocations on older browsers.
    const bytes = new Uint8Array(size), step = 262144;
    let pos = 0;
    try {
      for (let i=start;i<value.length;i+=step) {
        const raw = atob(value.slice(i,i+step));
        for (let j=0;j<raw.length;j++) bytes[pos++]=raw.charCodeAt(j);
      }
    } catch (_) { throw new DeliveryError(unreadable); }
    if (pos!==size) throw new DeliveryError(unreadable);
    return {mime,bytes};
  }

  async function prepare(notes) {
    if (!Array.isArray(notes) || !notes.length) throw new DeliveryError('Add a note or recording first.');
    if (notes.length > 80) throw new DeliveryError('Send up to 80 notes at a time.');
    const manifest = {version:1,notes:[],files:[]};
    const files = [], byURL = new Map(), byHash = new Map();
    let total = 0;
    async function file(value,family) {
      if (value == null || value === '') return null;
      if (byURL.has(value)) {
        const index = byURL.get(value);
        if (!files[index].type.startsWith(family+'/')) throw new DeliveryError(unreadable);
        return index;
      }
      const {mime,bytes} = decode(value,family);
      const digest = await crypto.subtle.digest('SHA-256',bytes);
      const sha256 = Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
      const key = mime + '/' + sha256;
      if (!byHash.has(key)) {
        total += bytes.length;
        if (total > maxBatch) throw new DeliveryError('This review exceeds 100 MB. Try sending fewer notes at a time.');
        if (files.length >= 120) throw new DeliveryError('Send up to 120 attached files at a time.');
        byHash.set(key,files.length);
        files.push(new Blob([bytes],{type:mime}));
        manifest.files.push({size:bytes.length,sha256,mime});
      }
      const index = byHash.get(key);
      byURL.set(value,index);
      return index;
    }
    // Explicitly select fields. Never send browser history, form values or a
    // serialized DOM. A shared recording is read and uploaded only once.
    for (const n of notes) {
      const row = {
        label:text(n.label,200), text:text(n.text,5000), route:text(n.route,400),
        selector:text(n.selector,1000), scope:text(n.scope,80),
        width:dimension(n.width), height:dimension(n.height), mode:text(n.mode,40),
        offset:offset(n.offset), revision:text(n.revision,64), slotId:text(n.slotId,80),
        mark:marker(n.mark), trail:cues(n.trail), image:await file(n.image,'image'),
        audio:await file(n.audio,'audio'), video:await file(n.video,'video'), photos:[]
      };
      for (const [index,p] of (n.photos || []).entries()) {
        const id = await file(p.data,'image');
        if (id===null) throw new DeliveryError(unreadable);
        const name = text(p.filename,160).replace(/[^a-z0-9_.-]/gi,'-');
        row.photos.push({file:id,filename:name,alt:text(p.alt,240),selected:n.choice===index});
      }
      manifest.notes.push(row);
    }
    const body = JSON.stringify(manifest);
    if (new TextEncoder().encode(body).length > 800000) throw new DeliveryError(smaller);
    return {body,files};
  }

  async function post(url,body) {
    const control = new AbortController();
    const timer = setTimeout(()=>control.abort(),240000);
    try {
      const response = await fetch(url,{
        method:'POST',body,credentials:'omit',referrerPolicy:'no-referrer',
        redirect:'error',signal:control.signal,
        // Let the browser add the multipart boundary for file uploads.
        ...(typeof body==='string' ? {headers:{'Content-Type':'text/plain'}} : {})
      });
      if (response.status===413) throw new DeliveryError(smaller);
      if (response.status===429) throw new DeliveryError('Please wait a few minutes and try again. Your review is still here.');
      if (!response.ok) throw new DeliveryError(failed);
      return await response.json();
    } finally { clearTimeout(timer); }
  }

  async function send(base,notes,progress) {
    const show = message => { if (typeof progress==='function') progress(message); };
    try {
      const target = new URL(base);
      if (target.protocol!=='https:' && !(target.protocol==='http:' &&
          ['127.0.0.1','localhost','[::1]'].includes(target.hostname))) throw new DeliveryError(failed);
      if (target.username || target.password || target.search || target.hash) throw new DeliveryError(failed);
      const prefix = target.href.replace(/\/+$/,'')+'/v1/';
      show('Preparing your review…');
      const {body,files} = await prepare(notes);
      show('Checking your review…');
      const opened = await post(prefix+'open',body);
      const {id,token,missing} = opened;
      if (typeof id!=='string' || !/^[a-z0-9_-]{1,160}$/i.test(id)) throw new DeliveryError(failed);
      if (opened.received===true) return {id,received:true};
      if (typeof token!=='string' || !token.trim() || !Array.isArray(missing) ||
          missing.length>files.length || new Set(missing).size!==missing.length ||
          missing.some(i=>!Number.isInteger(i) || i<0 || i>=files.length)) throw new DeliveryError(failed);
      for (const [position,index] of missing.entries()) {
        show('Sending file '+(position+1)+' of '+missing.length+'…');
        const data = new FormData(), blob = files[index], ext = blob.type.split('/')[1];
        data.append('token',token);
        data.append('file',blob,'review-'+index+'.'+(types[ext] || ext));
        const result = await post(prefix+'put?id='+encodeURIComponent(id)+'&i='+index,data);
        if (result.ok!==true) throw new DeliveryError(failed);
      }
      show('Confirming delivery…');
      const result = await post(prefix+'finish',JSON.stringify({id,token}));
      if (result.id!==id || result.received!==true) throw new DeliveryError(failed);
      return {id,received:true};
    } catch (e) {
      // Never display server output, private upload tokens or raw browser errors.
      throw e instanceof DeliveryError ? e : new DeliveryError(failed);
    }
  }
  win.ReviewDelivery = Object.freeze({send});
})(window);
