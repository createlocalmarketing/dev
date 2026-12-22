// Inventory review links only. Normal page visits keep their own scroll and filters.
;(() => {
  const query = new URLSearchParams(location.search)
  const key = query.get('media')
  if (!key) return
  const list = selector => Array.from(document.querySelectorAll(selector))
  const imagePath = item => item.getAttribute('src') || item.querySelector('source')?.getAttribute('src') || ''
  const target = key === 'header-logo' ? document.querySelector('.brand')
    : key === 'footer-logo' ? document.querySelector('.ft-logo')
    : list('[data-shot], img, video').find(item =>
        item.dataset.shot === key || imagePath(item).split('/').pop() === key)
  if (!target) return

  const panel = target.closest('.mega')
  const profile = target.closest('.profile')
  const slide = target.closest('.slide')
  const tab = target.closest('.choices')
  const event = target.closest('.civic-event')
  const frame = target.closest('.portrait') || target
  if (panel) {
    // Keep the selected panel open while the reviewer moves the pointer.
    list('[data-panel]').find(b => b.getAttribute('aria-controls') === panel.id)?.click()
  }
  if (profile) {
    list('[data-person]')[list('.profile').indexOf(profile)]?.click()
    if (!profile.offsetWidth) {
      // The full provider strip is normally collapsed on narrow devices.
      const mast = profile.closest('.mast')
      mast.style.display = 'block'
      for (const child of mast.children) {
        if (child.contains(profile)) child.style.width = '100%'
        else child.style.display = 'none'
      }
    }
  }
  if (slide?.hidden) list('[data-dot]')[list('.slide').indexOf(slide)]?.click()
  if (tab?.hidden) {
    const original = location.href
    document.getElementById('tab-' + tab.id)?.click()
    history.replaceState(history.state, '', original)
  }
  for (let el = target; el; el = el.parentElement) {
    if (el.tagName === 'DETAILS') el.open = true
    if (el.matches('.boxed,.treatment,.voice-tile,.member-tool,[data-stg-december]')) el.hidden = false
  }
  // An archived event or one beyond the three homepage selections must stay
  // visible through the minute-by-minute availability refresh in review mode.
  if (event) {
    const show = new MutationObserver(() => { if (event.hidden) event.hidden = false })
    show.observe(event,{attributes:true, attributeFilter:['hidden']})
    document.querySelector('.stg-filters')?.addEventListener('click',()=>show.disconnect(),{once:true,capture:true})
  }
  frame.setAttribute('data-review-target','')
  frame.style.outline = '3px solid #191919'
  frame.style.outlineOffset = '-4px'
  frame.style.boxShadow = 'inset 0 0 0 7px #f2ceca'
  if (target.tagName === 'IMG') target.loading = 'eager'
  let moved = false
  for (const type of ['pointerdown','touchstart','wheel','keydown']) {
    window.addEventListener(type, () => { moved=true }, {once:true,passive:true})
  }
  function reveal() {
    if (moved) return
    if (profile || frame.matches('.brand')) {
      window.scrollTo({top:0,behavior:'instant'})
    } else if (panel) {
      const box = panel.querySelector('.menu-scroll')
      const track = frame.closest('.tiles')
      const card = frame.closest('.tile')
      if (track && card) {
        track.scrollBy({left:card.getBoundingClientRect().left-track.getBoundingClientRect().left,behavior:'instant'})
      }
      const r = box.getBoundingClientRect()
      const f = frame.getBoundingClientRect()
      box.scrollBy({top: f.y + f.height/2 - r.y - r.height/2, behavior:'instant'})
    } else {
      frame.scrollIntoView({block:'center',inline:'center',behavior:'instant'})
    }
  }
  requestAnimationFrame(() => requestAnimationFrame(reveal))
  document.fonts.ready.then(() => requestAnimationFrame(reveal))
  if (document.readyState !== 'complete') window.addEventListener('load',reveal,{once:true})
  target.addEventListener('load',reveal,{once:true})
})()
