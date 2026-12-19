import { useEffect, useRef } from 'react'

// Overlay that "decodes" a screenshot: it appears as black & white ASCII, then dissolves into the
// real image underneath. Runs when the gallery scrolls into view, on every slide change (manual
// or autoplay). It never reacts to the mouse or touch. Matches the ASCII portrait in the hero.
// Phones get bigger glyphs and ~30fps so the effect stays smooth without heating the CPU.
// The parent must be `position: relative`; the real <img> stays visible beneath the canvas.

const RAMP = " .:-=+*#%@"
const GLITCH = '01<>/\\|{}[]$#@%&*+=?!'
const DURATION = 1300

export default function AsciiReveal({ src, padding = 8, cell = 6 }) {
  const canvasRef = useRef(null)
  const api = useRef({ play: () => {} })

  // One-time setup: decode once when the gallery first scrolls into view
  useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    if (!canvas || !parent) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let seen = false
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !seen) {
          seen = true
          api.current.inView = true
          if (!api.current.played && api.current.play.ready) {
            api.current.played = true
            api.current.play()
          }
        }
      },
      { threshold: 0.4 },
    )
    io.observe(parent)
    return () => io.disconnect()
  }, [])

  // Per-image: load, sample into a character grid, and expose play()
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !src) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const cellPx = coarse ? cell * 1.6 : cell
    const ctx = canvas.getContext('2d')
    let lastFrame = 0
    let grid = null
    let raf = 0
    let running = false
    let pending = false
    let cancelled = false

    const build = (img) => {
      const parent = canvas.parentElement
      const w = parent.clientWidth
      const h = parent.clientHeight
      if (!w || !h) return null
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // where object-contain (with padding) places the image
      const bw = w - padding * 2
      const bh = h - padding * 2
      const s = Math.min(bw / img.width, bh / img.height)
      const dw = img.width * s
      const dh = img.height * s
      const dx = (w - dw) / 2
      const dy = (h - dh) / 2
      const cols = Math.max(10, Math.floor(dw / cellPx))
      const rows = Math.max(10, Math.floor(dh / (cellPx * 1.6)))
      const off = document.createElement('canvas')
      off.width = cols
      off.height = rows
      const octx = off.getContext('2d', { willReadFrequently: true })
      octx.drawImage(img, 0, 0, cols, rows)
      let data
      try {
        data = octx.getImageData(0, 0, cols, rows).data
      } catch {
        return null // image without CORS headers: skip the effect
      }
      const lum = new Float32Array(cols * rows)
      for (let i = 0; i < lum.length; i++) lum[i] = (0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2]) / 255
      const delay = new Float32Array(cols * rows)
      for (let i = 0; i < delay.length; i++) delay[i] = ((i % cols) / cols) * 0.35 + Math.random() * 0.15
      return { w, h, dx, dy, cols, rows, cw: dw / cols, ch: dh / rows, lum, delay }
    }

    const frame = (start) => (t) => {
      const p = (t - start) / DURATION
      // phones: ~30fps is plenty for a 1.3s effect
      if (coarse && p < 1 && t - lastFrame < 32) {
        raf = requestAnimationFrame(frame(start))
        return
      }
      lastFrame = t
      const { w, h, dx, dy, cols, rows, cw, ch, lum, delay } = grid
      ctx.clearRect(0, 0, w, h)
      if (p >= 1) {
        running = false
        if (pending) {
          pending = false
          play()
        }
        return
      }
      // backdrop hides the real image, then fades away to reveal it
      const cover = 1 - Math.min(1, Math.max(0, (p - 0.45) / 0.4))
      ctx.fillStyle = `rgba(10,10,10,${cover})`
      ctx.fillRect(0, 0, w, h)
      ctx.font = `500 ${(ch * 1.05).toFixed(1)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
      ctx.textBaseline = 'top'
      ctx.textAlign = 'center'
      const fade = 1 - Math.min(1, Math.max(0, (p - 0.55) / 0.4))
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x
          const local = (p - delay[i]) / 0.25
          if (local <= 0) continue
          const b = lum[i]
          const char = local < 1 ? GLITCH[(Math.random() * GLITCH.length) | 0] : RAMP[Math.min(RAMP.length - 1, Math.round(b * (RAMP.length - 1)))]
          if (char === ' ') continue
          const g = (80 + b * 175) | 0
          ctx.fillStyle = `rgba(${g},${g},${g},${(0.25 + b * 0.75) * fade})`
          ctx.fillText(char, dx + x * cw + cw / 2, dy + y * ch)
        }
      }
      raf = requestAnimationFrame(frame(start))
    }

    const play = () => {
      if (!grid || cancelled) return
      if (running) {
        pending = false
        return
      }
      running = true
      raf = requestAnimationFrame(frame(performance.now()))
    }

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      if (cancelled) return
      grid = build(img)
      play.ready = true
      api.current.play = play
      // every new slide decodes, as long as the gallery is on screen
      const r = canvas.getBoundingClientRect()
      const onScreen = r.bottom > 0 && r.top < window.innerHeight
      if (onScreen && (api.current.inView || api.current.played)) {
        api.current.played = true
        play()
      }
    }
    img.src = src

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      api.current.play = () => {}
    }
  }, [src, padding, cell])


  return <canvas ref={canvasRef} aria-hidden="true" className="ascii-canvas absolute inset-0 z-[3] pointer-events-none" />
}
