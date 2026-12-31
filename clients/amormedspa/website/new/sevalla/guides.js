;(() => {
  'use strict'

  // Keep the supported guides and field limits aligned with the private download endpoint.
  const guides = new Set([
    'injectables', 'laser-light', 'facials', 'laser-hair-removal', 'skin-care',
    'tattoo-removal', 'permanent-makeup', 'piercings', 'treatment-guides'
  ])
  const fields = [
    ['name', 'Name', 'text'],
    ['phone', 'Phone', 'tel'],
    ['email', 'Email', 'email'],
    ['zip', 'ZIP Code', 'text']
  ]

  async function guideFile(guide, details) {
    const { name: firstName, phone, email, zip } = details
    const result = await window.amorIntake({ kind: 'guide', guide, firstName, phone, email, zip })
    const file = result?.download
    if (!result?.id || !(file instanceof Blob) ||
        file.size < 8 || file.size > 8 * 1024 * 1024 ||
        await file.slice(0, 5).text() !== '%PDF-' ||
        !(await file.slice(-64).text()).trimEnd().endsWith('%%EOF')) throw new Error()
    return file
  }

  function errorFor(input) {
    const value = input.value.trim()
    if (input.name === 'name' && !/^(?=.*\p{L})[\p{L}\p{M}\p{Pd} .'’]{1,120}$/u.test(value)) {
      return 'Enter a name of up to 120 characters using letters, spaces, periods, hyphens or apostrophes.'
    }
    if (input.name === 'phone' && !/^(?:\+?1[ .-]?)?(?:\([0-9]{3}\)|[0-9]{3})[ .-]?[0-9]{3}[ .-]?[0-9]{4}$/.test(value)) {
      return 'Enter a 10-digit U.S. phone number, with or without 1.'
    }
    if (input.name === 'email' && (value.length > 254 || input.validity.typeMismatch ||
        !/^[^@.\s]+(?:\.[^@.\s]+)*@[^@\s]+\.[a-z]{2,}$/i.test(value))) {
      return 'Enter an email address such as name@example.com.'
    }
    if (input.name === 'zip' && !/^\d{5}(-\d{4})?$/.test(value)) return 'Enter a ZIP Code such as 84770 or 84770-1234.'
    return ''
  }

  function openGuide(button) {
    const guide = button.dataset.guide
    const available = guides.has(guide) && typeof window.amorIntake === 'function'
    const dialog = document.createElement('dialog')
    dialog.id = 'amor-guide-dialog'
    dialog.setAttribute('aria-labelledby', 'amor-guide-title')
    dialog.setAttribute('aria-describedby', 'amor-guide-notice')
    dialog.innerHTML = `
      <div class="guide-inner">
        <div class="guide-bar">
          <span>Amor Med Spa &amp; Aesthetics</span>
          <button type="button" class="guide-close" aria-label="Close guide form">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>
          </button>
        </div>
        <h2 id="amor-guide-title"></h2>
        <p id="amor-guide-notice"></p>
        <form method="dialog" autocomplete="off" novalidate>
          <fieldset>
            <legend>All fields are required.</legend>
            <div class="guide-fields">${fields.map(([name, label, type]) => `
              <div>
                <label for="amor-guide-${name}">${label}</label>
                <input id="amor-guide-${name}" name="${name}" type="${type}" required
                  autocomplete="off" aria-describedby="amor-guide-error-${name}" />
                <span id="amor-guide-error-${name}" class="guide-error"></span>
              </div>`).join('')}
            </div>
            <button class="guide-download" type="submit">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>
              </svg>
              Download PDF
            </button>
          </fieldset>
        </form>
        <p role="alert" class="guide-error"></p>
        <p role="status"></p>
        <a class="guide-download" hidden>Download PDF Again</a>
      </div>`

    const form = dialog.querySelector('form')
    const fieldset = form.querySelector('fieldset')
    const inputs = Array.from(form.querySelectorAll('input'))
    const limits = { name: 120, phone: 24, email: 254, zip: 10 }
    for (const input of inputs) input.maxLength = limits[input.name]
    form.elements.zip.inputMode = 'numeric'
    const notice = dialog.querySelector('#amor-guide-notice')
    const alert = dialog.querySelector('[role="alert"]')
    const status = dialog.querySelector('[role="status"]')
    const link = dialog.querySelector('a')
    const dismiss = dialog.querySelector('.guide-close')
    let blobUrl
    dialog.querySelector('h2').textContent = button.dataset.label || 'Treatment Guide'
    if (!available) {
      notice.textContent = 'Guide downloads are unavailable here. Please contact Amor for a copy.'
      form.hidden = true
    } else {
      notice.textContent = 'Amor saves your contact details when you request a guide. The PDF will download here.'
    }

    function validate(input) {
      const message = errorFor(input)
      input.setAttribute('aria-invalid', String(!!message))
      input.nextElementSibling.textContent = message
      return !message
    }
    form.addEventListener('input', event => {
      if (event.target.getAttribute('aria-invalid') === 'true') validate(event.target)
      alert.textContent = ''
    })

    form.addEventListener('submit', async event => {
      event.preventDefault()
      if (!available || fieldset.disabled || form.hidden) return
      alert.textContent = ''
      for (const input of inputs) input.value = input.value.trim()
      const invalid = inputs.filter(input => !validate(input))
      if (invalid.length) {
        alert.textContent = 'Check the highlighted fields before downloading.'
        invalid[0].focus()
        return
      }

      const details = Object.fromEntries(new FormData(form))
      fieldset.disabled = true
      form.setAttribute('aria-busy', 'true')
      status.textContent = 'Preparing your PDF…'
      try {
        const file = await guideFile(guide, details)
        if (!dialog.open) return
        blobUrl = URL.createObjectURL(file)
        link.href = blobUrl
        link.download = guide === 'treatment-guides' ? 'treatment-guides.pdf' : guide + '-guide.pdf'
        link.hidden = false
        form.reset()
        form.hidden = true
        notice.hidden = true
        status.textContent = 'Your PDF is ready. If the download did not start, use the button below.'
        link.click()
        link.focus()
      } catch {
        if (!dialog.open) return
        fieldset.disabled = false
        status.textContent = ''
        alert.textContent = 'We couldn’t download this guide. Try again or contact Amor for a copy.'
        form.querySelector('button').focus()
      } finally {
        form.removeAttribute('aria-busy')
      }
    })

    dismiss.onclick = () => {
      form.reset()
      dialog.close()
    }
    window.addEventListener('pagehide', dismiss.onclick, { once: true })
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close()
    })
    dialog.addEventListener('close', () => {
      window.removeEventListener('pagehide', dismiss.onclick)
      if (blobUrl) URL.revokeObjectURL(blobUrl)
      form.reset()
      dialog.remove()
      button.focus({ preventScroll: true })
    }, { once: true })

    document.body.append(dialog)
    dialog.showModal()
    if (available) inputs[0].focus()
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('button[data-guide]')
    if (!button) return
    event.preventDefault()
    if (!document.getElementById('amor-guide-dialog')) openGuide(button)
  })
})()
