import { useEffect, useRef, useState } from 'react'

// Living ASCII portrait: the photo is redrawn as black & white monospace characters on a canvas.
// Entrance: characters stream in from the right and "decode" from random glyphs into the face.
// Afterwards they gently shimmer, and glyphs near the pointer scramble and push away.
// With replayEvery (ms) the entrance plays again on a timer while the portrait is on screen.
// The real <img> stays in the DOM (invisible) for search engines, and is shown if the canvas fails.

// dark -> bright (drawn white on a dark page, so dense glyphs = bright areas)
const RAMP = " .'`^,:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$"
const GLITCH = '01<>/\\|{}[]$#@%&*+=?!'
const ENTER_MS = 1900
// Light mode from the lamp pull chain (laptop/desktop only, same rule as index.css)
const isLight = () => document.documentElement.classList.contains('theme-light') && window.innerWidth >= 1024

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
// 1 inside a head-and-shoulders shape for a centred portrait, fading softly to 0 outside
function silhouette(x, y) {
  const hx = (x - 0.5) / 0.27
  const hy = (y - 0.36) / 0.34
  const head = 1 - smooth(0.8, 1.15, Math.sqrt(hx * hx + hy * hy))
  const half = 0.16 + Math.max(0, y - 0.6) * 1.5 // shoulders widen toward the bottom
  const body = (1 - smooth(half - 0.05, half + 0.08, Math.abs(x - 0.5))) * smooth(0.55, 0.68, y)
  const bottom = 1 - smooth(0.86, 1, y)
  return Math.max(head, body) * bottom
}

export default function AsciiPortrait({ src, srcSet, sizes, alt, title, className = '', cell = 4, eager = false, delay = 300, active = true, zoom = 1, focusY = 0.5, replayEvery = 0, maskSrc = '' }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas || !src || !active) return
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches

    let img = null
    // optional cut-out of the person (white = person), used by the light-mode dots so the wall behind stays empty
    let maskImg = null
    let grid = null
    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    let last = 0
    let startAt = Infinity
    let timer = 0
    // pointer kept in viewport coords and converted each frame, so scrolling never leaves a stale hole
    const mouse = { cx: -1e4, cy: -1e4, x: -1e4, y: -1e4, active: false }

    const sample = () => {
      if (!img || !w || !h) return
      // phones: bigger glyphs = far fewer characters to draw
      const cellPx = coarse ? cell * 1.35 : cell
      const cols = Math.max(24, Math.floor(w / cellPx))
      const rows = Math.max(24, Math.floor(h / (cellPx * 1.6)))

      // Crop like object-fit: cover, then zoom toward the face
      const ir = img.width / img.height
      const cr = w / h
      let sw = img.width
      let sh = img.height
      if (ir > cr) sw = img.height * cr
      else sh = img.width / cr
      sw /= zoom
      sh /= zoom
      const sx = (img.width - sw) / 2
      const sy = Math.min(img.height - sh, Math.max(0, img.height * focusY - sh / 2))

      // Sample at 2x and average, which keeps fine features (eyes, brows) cleaner
      const S = 2
      const off = document.createElement('canvas')
      off.width = cols * S
      off.height = rows * S
      const octx = off.getContext('2d', { willReadFrequently: true })
      octx.imageSmoothingQuality = 'high'
      octx.drawImage(img, sx, sy, sw, sh, 0, 0, cols * S, rows * S)
      let data
      try {
        data = octx.getImageData(0, 0, cols * S, rows * S).data
      } catch {
        setFailed(true) // cross-origin image without CORS
        return
      }

      // Is this a photo cut out as a circle on white (like the profile photo)? Check the source corner.
      const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
      probe.canvas.width = probe.canvas.height = 8
      probe.drawImage(img, 0, 0, 8, 8)
      const c = probe.getImageData(0, 0, 1, 1).data
      const circleCut = c[0] > 230 && c[1] > 230 && c[2] > 230
      const R = Math.min(img.width, img.height) * 0.44 // inside the circle and clear of its border

      const n = cols * rows
      const lum = new Float32Array(n)
      const mask = new Uint8Array(n)
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          let sum = 0
          for (let dy = 0; dy < S; dy++) {
            for (let dx = 0; dx < S; dx++) {
              const k = ((y * S + dy) * cols * S + (x * S + dx)) * 4
              sum += (0.2126 * data[k] + 0.7152 * data[k + 1] + 0.0722 * data[k + 2]) / 255
            }
          }
          const i = y * cols + x
          lum[i] = sum / (S * S)
          let keep = true
          if (circleCut) {
            const ox = sx + ((x + 0.5) / cols) * sw - img.width / 2
            const oy = sy + ((y + 0.5) / rows) * sh - img.height / 2
            keep = ox * ox + oy * oy < R * R
          }
          mask[i] = keep ? 1 : 0
        }
      }

      // Local contrast (unsharp mask with a wide blur) so the face's features pop
      const blur = new Float32Array(n)
      const rad = Math.max(2, Math.round(cols / 40))
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          let s = 0
          let cnt = 0
          for (let yy = Math.max(0, y - rad); yy <= Math.min(rows - 1, y + rad); yy++) {
            for (let xx = Math.max(0, x - rad); xx <= Math.min(cols - 1, x + rad); xx++) {
              s += lum[yy * cols + xx]
              cnt++
            }
          }
          blur[y * cols + x] = s / cnt
        }
      }
      const enh = new Float32Array(n)
      for (let i = 0; i < n; i++) enh[i] = Math.min(1, Math.max(0, lum[i] + (lum[i] - blur[i]) * 1.6))

      // Global tone: histogram equalisation blended with the original
      const BINS = 256
      const hist = new Uint32Array(BINS)
      let count = 0
      for (let i = 0; i < n; i++) {
        if (!mask[i]) continue
        hist[Math.min(BINS - 1, (enh[i] * BINS) | 0)]++
        count++
      }
      const cdf = new Float32Array(BINS)
      let acc = 0
      for (let b = 0; b < BINS; b++) {
        acc += hist[b]
        cdf[b] = acc / Math.max(1, count)
      }
      // person mask sampled with the same crop as the photo (the mask may be smaller than the photo)
      let person = null
      if (maskImg) {
        const k = maskImg.width / img.width
        octx.clearRect(0, 0, cols * S, rows * S)
        octx.drawImage(maskImg, sx * k, sy * k, sw * k, sh * k, 0, 0, cols * S, rows * S)
        const md = octx.getImageData(0, 0, cols * S, rows * S).data
        person = new Float32Array(n)
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            let sum = 0
            for (let dy = 0; dy < S; dy++) for (let dx = 0; dx < S; dx++) sum += md[((y * S + dy) * cols * S + (x * S + dx)) * 4]
            person[y * cols + x] = sum / (S * S * 255)
          }
        }
      }
      const ink = new Float32Array(n)
      for (let i = 0; i < n; i++) {
        const eq = cdf[Math.min(BINS - 1, (enh[i] * BINS) | 0)]
        let v = eq * 0.6 + enh[i] * 0.4
        v = Math.min(1, Math.max(0, (v - 0.16) / 0.84)) // darkest tones -> black
        // Silhouette mask (head + shoulders) so the background wall drops away and the
        // portrait melts into the page instead of sitting in a box
        const nx = ((i % cols) + 0.5) / cols
        const ny = (Math.floor(i / cols) + 0.5) / rows
        const s = silhouette(nx, ny)
        lum[i] = v * s
        // light mode: how dark this spot of the photo is (hair, eyes, shadows = big black dots)
        ink[i] = (1 - v) * (person ? person[i] : s)
      }

      grid = { cols, rows, lum, ink, mask, arrive: new Float32Array(n), glitch: new Uint8Array(n) }
      shuffleEntrance()
    }

    // Entrance: each cell gets an arrival time (right side first) and a scrambled start glyph.
    // Re-rolled on every replay so each one looks a little different.
    const shuffleEntrance = () => {
      if (!grid) return
      const { cols, arrive, glitch } = grid
      for (let i = 0; i < arrive.length; i++) {
        arrive[i] = (1 - (i % cols) / cols) * 0.55 + Math.random() * 0.25
        glitch[i] = (Math.random() * GLITCH.length) | 0
      }
    }

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      w = Math.round(rect.width)
      h = Math.round(rect.height)
      if (!w || !h) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      sample()
      // resizing clears the canvas, and the idle loop won't repaint on its own
      if (reduceMotion || startAt !== Infinity) draw(performance.now())
    }

    const draw = (t) => {
      if (!grid) return
      const { cols, rows, lum, ink, mask, arrive, glitch } = grid
      // On the light page the portrait is a halftone of black dots: dot size follows how dark the photo is
      const light = isLight()
      const dotR = Math.min(w / cols, h / rows) * 0.62
      const dots = new Path2D() // settled dots are filled together in one go
      const cw = w / cols
      const ch = h / rows
      ctx.clearRect(0, 0, w, h)
      ctx.font = `500 ${(ch * 1.05).toFixed(1)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
      ctx.textBaseline = 'top'
      ctx.textAlign = 'center'
      const p = reduceMotion ? 1 : Math.max(0, (t - startAt) / ENTER_MS)
      const crect = canvas.getBoundingClientRect()
      mouse.x = mouse.cx - crect.left
      mouse.y = mouse.cy - crect.top
      const mouseOn = mouse.active && mouse.x > -20 && mouse.y > -20 && mouse.x < w + 20 && mouse.y < h + 20
      const radius = Math.min(w, h) * 0.14
      const r2 = radius * radius
      const top = RAMP.length - 1

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x
          if (!mask[i]) continue
          // entrance progress for this cell: 0 = not here yet, 1 = settled
          const e = p >= 1.2 ? 1 : Math.min(1, Math.max(0, (p - arrive[i]) / 0.35))
          if (e <= 0) continue
          let b = light ? ink[i] : lum[i]
          let px = x * cw + cw / 2
          let py = y * ch
          // fly in from the right, easing out
          if (e < 1) px += (1 - e) * (1 - e) * w * 0.35

          let near = 0
          if (mouseOn) {
            const dx = px - mouse.x
            const dy = py - mouse.y
            const d2 = dx * dx + dy * dy
            if (d2 < r2) {
              near = 1 - d2 / r2
              const d = Math.sqrt(d2) || 1
              px += (dx / d) * near * 9
              py += (dy / d) * near * 9
              b += near * 0.35
            }
          }
          b = Math.min(1, Math.max(0, b))
          if (b < 0.04 && near === 0) continue

          if (light) {
            const r = dotR * Math.sqrt(b) // dot area, not radius, matches the darkness
            if (r < 0.35) continue
            const cy = py + ch / 2
            if (e < 1) {
              ctx.fillStyle = `rgba(14,14,14,${e})`
              ctx.beginPath()
              ctx.arc(px, cy, r, 0, Math.PI * 2)
              ctx.fill()
            } else {
              dots.moveTo(px + r, cy)
              dots.arc(px, cy, r, 0, Math.PI * 2)
            }
            continue
          }

          let char
          if (e < 1 || near > 0.2) {
            if (Math.random() < 0.2) glitch[i] = (Math.random() * GLITCH.length) | 0
            char = GLITCH[glitch[i]]
          } else {
            char = RAMP[Math.min(top, Math.round(b * top))]
            if (char === ' ') continue
          }
          // grayscale: brightness sets both the glyph and its white level
          const g = (70 + b * 185) | 0
          ctx.fillStyle = `rgba(${g},${g},${g},${Math.min(1, (0.15 + b * 0.95) * e)})`
          ctx.fillText(char, px, py)
        }
      }
      if (light) {
        ctx.fillStyle = 'rgb(14,14,14)'
        ctx.fill(dots)
      }
    }

    // Redraw only when something changes: during the entrance and while the pointer moves.
    // Otherwise the finished portrait just sits there, costing nothing (big win on phones).
    let lastInput = -Infinity
    let settled = false
    const loop = (t) => {
      raf = requestAnimationFrame(loop)
      if (!visible || t < startAt) return
      const entering = t - startAt < ENTER_MS * 1.3
      const interacting = t - lastInput < 450
      if (!entering && !interacting) {
        if (settled) return
        settled = true // one last clean frame after the entrance / interaction ends
      } else {
        settled = false
        if (t - last < (coarse ? 33 : 16)) return
      }
      last = t
      draw(t)
    }

    const onMove = (e) => {
      const pt = e.touches ? e.touches[0] : e
      mouse.cx = pt.clientX
      mouse.cy = pt.clientY
      mouse.active = true
      lastInput = performance.now()
    }
    const onLeave = () => {
      mouse.active = false
      lastInput = performance.now()
    }

    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.decoding = 'async'
    image.onload = () => {
      img = image
      resize()
      if (!grid) return
      timer = setTimeout(() => {
        startAt = performance.now()
        if (reduceMotion) draw(startAt)
      }, reduceMotion ? 0 : delay)
    }
    image.onerror = () => setFailed(true)
    image.src = src
    // the mask only matters on laptop/desktop widths, where light mode exists
    if (maskSrc && window.innerWidth >= 1024) {
      const m = new Image()
      m.decoding = 'async'
      m.onload = () => {
        maskImg = m
        if (!img) return
        sample()
        if (reduceMotion || startAt !== Infinity) draw(performance.now())
      }
      m.src = maskSrc
    }

    // Replay the entrance every `replayEvery` ms, but only when someone can see it
    // (portrait on screen, tab in front), so it never burns battery in the background.
    let replay = 0
    if (replayEvery > 0 && !reduceMotion) {
      replay = setInterval(() => {
        if (!grid || startAt === Infinity || !visible || document.hidden) return
        shuffleEntrance()
        startAt = performance.now()
        settled = false
      }, replayEvery)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(wrap)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(wrap)
    // pointer effect on mouse devices only: on phones, scrolling would keep redrawing the portrait
    if (!coarse) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerleave', onLeave)
    }
    if (!reduceMotion) raf = requestAnimationFrame(loop)

    // Lamp pull chain switched the page colours: repaint the finished portrait in the new style
    const themeWatch = new MutationObserver(() => {
      if (reduceMotion || startAt !== Infinity) draw(performance.now())
    })
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    return () => {
      themeWatch.disconnect()
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      clearInterval(replay)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [src, maskSrc, cell, delay, active, zoom, focusY, replayEvery])

  return (
    <div ref={wrapRef} className={`relative w-full h-full ${className}`}>
      {/* Real photo: kept for search engines and screen readers; shown only if the canvas can't run */}
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        title={title}
        width="640"
        height="640"
        loading={eager ? 'eager' : 'lazy'}
        fetchpriority={eager ? 'high' : undefined}
        decoding="async"
        style={{ clipPath: 'circle(44.5%)' }}
        className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-500 ${failed ? 'opacity-100' : 'opacity-0'}`}
      />
      {!failed && <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0" />}
    </div>
  )
}
