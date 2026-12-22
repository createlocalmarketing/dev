/* Create Local · image capture for the bundled, same-origin review frame.
   The live page is never modified. External content is omitted. */
(() => {
  'use strict';
  const svgNS = 'http://www.w3.org/2000/svg';
  const skip = 'script,base,link,meta,style,iframe,frame,object,embed,applet,source,track,audio,template,noscript,foreignObject,animate,animateTransform,set,[data-review-ui]';
  const hide = '[data-review-private],[contenteditable]:not([contenteditable="false"])';
  const px = n => n + 'px';
  const force = (node, declarations) => {
    for (const [key, value] of Object.entries(declarations)) {
      node.style.setProperty(key, value, 'important');
    }
  };
  const size = r => ({width:px(r.width), height:px(r.height), 'box-sizing':'border-box'});
  const place = r => ({
    ...size(r), position:'absolute', left:px(r.left), top:px(r.top), bottom:'auto', right:'auto',
    transform:'none', margin:'0', 'min-height':'0', 'max-height':'none',
    'min-width':'0', 'max-width':'none'
  });
  // Keep self-contained image resources, masks and inline SVG references only.
  function cleanCSS(value) {
    return value.replace(/url\(\s*(?:"[^"]*"|'[^']*'|[^)]*)\s*\)/gi, token => {
      return /^url\(\s*["']?(?:#|data:image\/)/i.test(token) ? token : 'none';
    });
  }
  function styles(doc) {
    const sheets = [];
    for (const sheet of doc.styleSheets) {
      if (sheet.disabled || sheet.ownerNode?.hasAttribute('data-review-ui')) continue;
      try {
        for (const rule of sheet.cssRules) {
          if (rule.type === 3 || rule.type === 5) continue;
          sheets.push(rule.cssText);
        }
      } catch { /* Ignore stylesheets the browser cannot read. */ }
    }
    if (!sheets.length) return null;
    return cleanCSS(sheets.join('\n'))
      .replace(/:root\b/g, 'html')
      .replace(/:hover\b/g, '[data-view-hover]')
      .replace(/:focus-visible\b/g, '[data-view-focus]')
      + '\n*,:before,:after{animation:none!important;transition:none!important;caret-color:transparent!important}';
  }
  function inlineImage(el, dest, box, win) {
    if (!el.complete || !el.naturalWidth || !el.naturalHeight || !box.width || !box.height) return;
    try {
      const src = new URL(el.currentSrc || el.src, el.ownerDocument.baseURI);
      if (src.origin !== win.location.origin && src.protocol !== 'data:') return;
      const canvas = document.createElement('canvas');
      const ratio = Math.min(1, 1650 / Math.max(el.naturalWidth, el.naturalHeight),
        1.25 * Math.max(box.width / el.naturalWidth, box.height / el.naturalHeight));
      canvas.width = Math.max(1, Math.round(el.naturalWidth * ratio));
      canvas.height = Math.max(1, Math.round(el.naturalHeight * ratio));
      const ctx = canvas.getContext('2d');
      ctx.drawImage(el, 0, 0, canvas.width, canvas.height);
      dest.setAttribute('src', canvas.toDataURL('image/webp', .91));
      canvas.width = 0;
    } catch { /* Keep the measured box if this individual graphic is unavailable. */ }
  }
  function build(doc, win, width, height) {
    const css = styles(doc);
    if (!css) return null;
    const inert = document.implementation.createHTMLDocument('');
    const root = inert.documentElement;
    const body = inert.body;
    const style = inert.createElement('style');
    style.textContent = css;
    inert.head.appendChild(style);
    const visible = r => r.right > 0 && r.bottom > 0 && r.left < width && r.top < height;
    const hover = new Set(doc.querySelectorAll(':hover'));
    const focus = doc.querySelector(':focus-visible');
    let modal = false;
    // Freeze styles mid-transition where the browser exposes them.
    const moving = new Map();
    try {
      for (const a of doc.getAnimations()) {
        const e = a.effect?.target;
        if (!e || !a.transitionProperty || a.effect.pseudoElement) continue;
        if (!moving.has(e)) moving.set(e, {});
        moving.get(e)[a.transitionProperty] = win.getComputedStyle(e).getPropertyValue(a.transitionProperty);
      }
    } catch { /* CSS state selectors still capture the hover state. */ }
    function attrs(el, copy) {
      for (const attr of el.attributes) {
        const name = attr.localName;
        if (/^on|^(src|srcdoc|poster|srcset|sizes|href|nonce|integrity|crossorigin|action|formaction|autocomplete|value|checked|selected|loading|decoding|autofocus|ping|background|data)$/i.test(name)) continue;
        const value = /url\(/i.test(attr.value) ? cleanCSS(attr.value) : attr.value;
        // Preserve link semantics for CSS without keeping destinations in the clone.
        try { copy.setAttributeNS(attr.namespaceURI, attr.name, value); } catch { /* malformed nonvisual attribute */ }
      }
      if (el.localName === 'a') copy.setAttribute('href', '#');
      if (hover.has(el)) copy.setAttribute('data-view-hover', '');
      if (focus === el) copy.setAttribute('data-view-focus', '');
      if (moving.has(el)) force(copy, moving.get(el));
    }
    attrs(doc.documentElement, root);
    attrs(doc.body, body);
    const viewport = {position:'relative', margin:'0', padding:'0', width:px(width),height:px(height),overflow:'hidden'};
    force(root, viewport);
    force(body, viewport);
    // Root sections use their measured viewport coordinates. This preserves sticky
    // headers, page scroll, responsive spacing and the height of a rotating banner.
    function copyElement(el, parent, topLevel, shiftX, shiftY) {
      if (el.matches(skip)) return;
      const tag = el.localName;
      const copy = inert.createElementNS(el.namespaceURI, tag);
      attrs(el, copy);
      parent.appendChild(copy);
      const sectionRoot = tag === 'main' && el.parentElement === doc.body && win.getComputedStyle(el).display === 'block';
      if (sectionRoot) {
        force(copy, {...place({width, height, left:0, top:0}), padding:'0', overflow:'visible'});
      } else if (topLevel) {
        const r = el.getBoundingClientRect();
        if (!visible(r) || !r.height || !r.width) {
          force(copy, {display:'none'}); // Keep sibling indices intact.
          return;
        }
        force(copy, place(r));
        if (tag === 'dialog' && el.open) {
          modal = true;
          force(copy, {'z-index':'2147483646',display:'block'});
        }
      }
      if (el.matches(hide)) {
        force(copy, {...size(el.getBoundingClientRect()), background:'#ddd', color:'transparent'});
        return;
      }
      if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        force(copy, size(el.getBoundingClientRect()));
        if (tag === 'input') copy.removeAttribute('placeholder');
        if (tag === 'textarea' || tag === 'select') copy.textContent = '';
        return;
      }
      if (shiftX || shiftY) {
        const transform = win.getComputedStyle(el).transform;
        force(copy, {transform:'translate(' + px(-shiftX) + ',' + px(-shiftY) + ')' + (transform === 'none' ? '' : ' ' + transform)});
      }
      if (tag === 'img') {
        const r = el.getBoundingClientRect();
        const style = win.getComputedStyle(el);
        if (r.width && r.height) force(copy, {width:style.width, height:style.height});
        if (visible(r) && style.visibility === 'visible') inlineImage(el, copy, r, win);
        if (!copy.hasAttribute('src')) {
          copy.removeAttribute('alt');
          force(copy, {visibility:'hidden'});
        }
        return;
      }
      if (tag === 'video' || tag === 'canvas') {
        force(copy, size(el.getBoundingClientRect()));
        return;
      }
      if (el.hidden && !el.getClientRects().length) return;
      const dx = el.scrollLeft || 0, dy = el.scrollTop || 0;
      for (const child of el.childNodes) {
        if (child.nodeType === 1) copyElement(child, copy, sectionRoot, dx, dy);
        else if (child.nodeType === 3) copy.appendChild(inert.createTextNode(child.data));
      }
    }
    for (const child of doc.body.children) copyElement(child, body, true, 0, 0);
    if (modal) {
      const shade = inert.createElement('div');
      force(shade,{position:'absolute',inset:'0','z-index':'2147483645',background:'rgba(0,0,0,.57)'});
      body.appendChild(shade);
    }
    const markup = new XMLSerializer().serializeToString(root);
    return '<svg xmlns="' + svgNS + '" width="' + width + '" height="' + height + '" style="width:' + width +
      'px!important;height:' + height + 'px!important;stroke:none!important;fill:none!important">' +
      '<foreignObject x="0" y="0" width="' + width + '" height="' + height + '">' + markup + '</foreignObject></svg>';
  }
  window.captureElementView = async function captureElementView(iframe, anchorElement) {
    try {
      const doc = iframe.contentDocument, win = iframe.contentWindow;
      if (!doc?.body || !win || (anchorElement && anchorElement.ownerDocument !== doc)) return null;
      const width = win.innerWidth, height = win.innerHeight;
      if (!(width > 0 && height > 0)) return null;
      const svg = build(doc, win, width, height);
      if (!svg) return null;
      const img = new Image();
      // A data URL keeps the serialized foreignObject origin-clean in supporting browsers.
      const success = await new Promise(resolve => {
        const guard = setTimeout(() => resolve(false), 4500);
        img.onload = () => { clearTimeout(guard); resolve(true); };
        img.onerror = () => { clearTimeout(guard); resolve(false); };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      });
      if (!success) return null;
      const ratio = Math.min(1, 1500 / width, 2300 / height);
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(width * ratio);
      canvas.height = Math.ceil(height * ratio);
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const result = canvas.toDataURL('image/jpeg', .88);
      canvas.width = 0;
      return result.startsWith('data:image/jpeg;base64,') ? result : null;
    } catch { return null; }
  };
})();
