(() => {
  const byId = id => document.getElementById(id);
  const listing = byId('local-offers');
  if (listing) {
    const area = byId('sv-area'), kind = byId('sv-kind');
    const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Anchorage' }).format(new Date());
    const cards = [...listing.querySelectorAll('[data-kind]')];
    function filter() {
      let count = 0;
      cards.forEach(item => {
        const d = item.dataset;
        item.hidden = !!((d.expiry && today > d.expiry) || (area?.value && area.value !== d.area) || (kind?.value && kind.value !== d.kind));
        if (!item.hidden) count++;
      });
      listing.querySelector('.sv-status').textContent = count ? count + (count === 1 ? ' offer' : ' offers') : 'No matching offers. Check other categories or contact the business directly.';
    }
    if (area) {
      listing.querySelector('.sv-controls').hidden = false;
      area.onchange = kind.onchange = filter;
      byId('sv-reset').onclick = () => {area.value = kind.value = ''; filter()};
    }
    filter();
  }

  const draft = byId('sv-draft');
  if (draft) {
    const preview = byId('sv-preview'), fields = draft.elements;
    const download = preview.querySelector('a');
    draft.onsubmit = event => event.preventDefault();
    draft.oninput = () => {
      preview.hidden = true;
      fields.end.setCustomValidity(fields.end.value && fields.start.value > fields.end.value ? 'Choose an end date on or after the start date.' : '');
      fields.source.setCustomValidity(fields.source.value && !/^https?:\/\//i.test(fields.source.value) ? 'Use a web address starting with https:// or http://.' : '');
      if (download.hasAttribute('href')) {
        URL.revokeObjectURL(download.href);
        download.removeAttribute('href');
      }
    };
    draft.querySelector('button').onclick = () => {
      draft.oninput();
      if (!draft.reportValidity()) return;
      const lines = ['KETCHIKAN • OFFER DRAFT • NOT SUBMITTED', ''];
      for (const label of draft.querySelectorAll('label')) {
        lines.push(label.firstChild.textContent, label.querySelector('input,textarea,select').value.trim(), '');
      }
      const value = lines.join('\n');
      preview.querySelector('pre').textContent = value;
      download.href = URL.createObjectURL(new Blob([value],{type:'text/plain;charset=utf-8'}));
      preview.hidden = false;
      download.focus();
    };
  }

  const styles = byId('sv-styles');
  if (styles) {
    const cards = [...document.querySelectorAll('.sv-product')];
    for (const product of cards) {
      const img = product.querySelector('img'), caption = product.querySelector('figcaption');
      img.onload = () => {img.hidden = false; caption.hidden = img.dataset.tee !== 'yes'};
      img.onerror = () => {img.hidden = true; caption.hidden = false; caption.textContent = 'View photos at Sven’s Locker'};
      if (img.complete && !img.naturalWidth) img.onerror();
    }
    styles.hidden = false;
    styles.onclick = event => {
      const target = event.target.closest('button[data-apparel]');
      if (!target) return;
      const style = target.dataset.apparel;
      for (const button of styles.querySelectorAll('button')) button.setAttribute('aria-pressed', String(button === target));
      for (const card of cards) {
        const options = [...card.querySelectorAll('[data-style]')];
        const option = options.find(el => el.dataset.style === style) || options[0];
        for (const el of options) el.hidden = style !== 'all' && el !== option;
        const img = card.querySelector('img'), caption = card.querySelector('figcaption');
        const photo = option.dataset.photo ? option : options[0];
        img.dataset.tee = photo === option ? 'no' : 'yes';
        img.alt = card.querySelector('h3').textContent + ' ' + photo.querySelector('a').firstChild.textContent.toLowerCase();
        caption.textContent = 'Design shown on a tee';
        caption.hidden = photo === option;
        if (img.src !== photo.dataset.photo) img.src = photo.dataset.photo;
        else if (img.hidden) img.onerror();
      }
    };
  }
})();
