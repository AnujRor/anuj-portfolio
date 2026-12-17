import { useEffect, useState } from 'react'

// Minimal pathname router (no dependency): navigate() pushes history, usePath() re-renders on change.
const EVENT = 'app:navigate'

// The home sections use `content-visibility: auto`: until a section has been on screen once, the browser
// only guesses its height (1000px). On phones the real sections are much taller, so a menu tap scrolled to
// a wrong spot (or seemed to do nothing). From the first jump on, every section is rendered (class below,
// see index.css) so positions are real, and when the scroll stops one check corrects any last shift
// (images loading). If the user starts scrolling themselves, the correction is dropped.
let cancelSettle = null
export function scrollToId(id, behavior = 'smooth') {
  const el = id && document.getElementById(id)
  if (!el) return false
  cancelSettle?.()
  document.documentElement.classList.add('cv-render-all')
  el.scrollIntoView({ behavior })

  let done = false
  const timers = []
  const off = () => el.getBoundingClientRect().top - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)
  const correct = () => !done && Math.abs(off()) > 4 && el.scrollIntoView({ behavior: 'instant' })
  const cancel = () => {
    done = true
    timers.forEach(clearTimeout)
    window.removeEventListener('scrollend', onEnd)
    window.removeEventListener('touchstart', cancel)
    window.removeEventListener('wheel', cancel)
    cancelSettle = null
  }
  function onEnd() {
    correct()
    timers.push(setTimeout(() => (correct(), cancel()), 400))
  }
  if ('onscrollend' in window) window.addEventListener('scrollend', onEnd, { once: true })
  else timers.push(setTimeout(onEnd, behavior === 'smooth' ? 1500 : 50))
  // Safety net if no scroll happened at all (already in place)
  timers.push(setTimeout(onEnd, 4000))
  window.addEventListener('touchstart', cancel, { once: true, passive: true })
  window.addEventListener('wheel', cancel, { once: true, passive: true })
  cancelSettle = cancel
  return true
}

export function navigate(to) {
  const [path, hash] = to.split('#')
  const target = path || '/'
  if (target !== window.location.pathname) {
    window.history.pushState({}, '', to)
    window.dispatchEvent(new Event(EVENT))
  } else if (hash) {
    window.history.pushState({}, '', to)
  }
  // Wait a frame so the new page is rendered before scrolling
  requestAnimationFrame(() => {
    if (!scrollToId(hash)) window.scrollTo({ top: 0, behavior: 'instant' })
  })
}

// Plain same-page links (<a href="#contact"> in the hero, vision...) get the same accurate scroll
export function installHashLinks() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = e.target.closest?.('a[href^="#"]')
    const id = a?.getAttribute('href').slice(1)
    if (!id || !document.getElementById(id)) return
    e.preventDefault()
    window.history.pushState({}, '', `#${id}`)
    scrollToId(id)
  })
}

export function usePath() {
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => {
    const update = () => setPath(window.location.pathname)
    window.addEventListener(EVENT, update)
    window.addEventListener('popstate', update)
    return () => {
      window.removeEventListener(EVENT, update)
      window.removeEventListener('popstate', update)
    }
  }, [])
  return path
}

// <a> that routes client-side but still works with ctrl/cmd-click and "open in new tab"
export function Link({ to, onClick, ...rest }) {
  const handle = (e) => {
    onClick?.(e)
    const isLeftClick = e.button === 0
    const isTouch = e.button == null
    if (e.defaultPrevented || (!isLeftClick && !isTouch) || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return <a href={to} onClick={handle} {...rest} />
}
