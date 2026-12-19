// Blog cover renderer (1200x630 WebP), same look as the existing covers: dark navy, category pill,
// title with the first word in cyan, a short subtitle, the "< Anuj />" logo and a card on the right
// listing the post's main points. Runs in the browser (canvas). Used to make the draft posts' covers.
window.renderBlogCover = async function renderBlogCover(post) {
  const W = 1200, H = 630
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const x = c.getContext('2d')
  await Promise.all(['700 64px "Inter Tight"', '600 28px Inter', '500 20px Inter'].map((f) => document.fonts.load(f).catch(() => {})))
  const HEAD = '"Inter Tight", Inter, system-ui, sans-serif'
  const BODY = 'Inter, system-ui, sans-serif'
  const CYAN = '#22d3ee', PURPLE = '#8b5cf6'

  // background + glows + dot grid
  x.fillStyle = '#0a0f1f'
  x.fillRect(0, 0, W, H)
  const glow = (gx, gy, r, col) => {
    const g = x.createRadialGradient(gx, gy, 0, gx, gy, r)
    g.addColorStop(0, col)
    g.addColorStop(1, 'rgba(0,0,0,0)')
    x.fillStyle = g
    x.fillRect(0, 0, W, H)
  }
  glow(1050, 40, 420, 'rgba(139,92,246,0.35)')
  glow(780, 640, 380, 'rgba(34,211,238,0.16)')
  x.fillStyle = 'rgba(255,255,255,0.05)'
  for (let gy = 20; gy < H; gy += 28) for (let gx = 20; gx < W; gx += 28) x.fillRect(gx, gy, 2, 2)

  const round = (rx, ry, rw, rh, r) => {
    x.beginPath()
    x.roundRect(rx, ry, rw, rh, r)
  }

  // category pill
  x.font = `600 17px ${BODY}`
  const cat = post.category.toUpperCase()
  const pw = x.measureText(cat).width + 36
  round(96, 70, pw, 38, 19)
  x.fillStyle = 'rgba(34,211,238,0.08)'
  x.fill()
  x.strokeStyle = 'rgba(34,211,238,0.7)'
  x.lineWidth = 1.5
  x.stroke()
  x.fillStyle = CYAN
  x.textBaseline = 'middle'
  x.fillText(cat, 114, 90)

  // title: wrap into at most 3 lines inside 600px, shrinking the font if needed
  const words = post.coverTitle.split(/\s+/)
  let size = 64, lines
  for (; size >= 40; size -= 4) {
    x.font = `700 ${size}px ${HEAD}`
    lines = []
    let cur = ''
    for (const w of words) {
      const t = cur ? cur + ' ' + w : w
      if (x.measureText(t).width > 600 && cur) {
        lines.push(cur)
        cur = w
      } else cur = t
    }
    lines.push(cur)
    if (lines.length <= 3) break
  }
  const lh = size * 1.14
  let ty = 150 + size * 0.5
  x.textBaseline = 'middle'
  lines.forEach((ln, i) => {
    let tx = 96
    if (i === 0) {
      const [first, ...rest] = ln.split(' ')
      x.fillStyle = CYAN
      x.fillText(first, tx, ty)
      tx += x.measureText(first + ' ').width
      x.fillStyle = '#ffffff'
      x.fillText(rest.join(' '), tx, ty)
    } else {
      x.fillStyle = '#ffffff'
      x.fillText(ln, tx, ty)
    }
    ty += lh
  })

  // accent bar + subtitle
  const by = ty - lh / 2 + 26
  x.fillStyle = PURPLE
  round(96, by, 80, 6, 3)
  x.fill()
  x.font = `500 27px ${BODY}`
  x.fillStyle = '#a8b3c7'
  x.fillText(post.coverSubtitle, 96, by + 46)

  // logo
  x.font = `700 30px ${HEAD}`
  x.fillStyle = CYAN
  x.fillText('<', 96, 530)
  x.fillStyle = '#ffffff'
  x.fillText('Anuj', 120, 530)
  x.fillStyle = CYAN
  x.fillText('/>', 120 + x.measureText('Anuj ').width, 530)
  x.font = `500 19px ${BODY}`
  x.fillStyle = '#8391a7'
  x.fillText('Anuj Ror  ·  AI & Web Developer', 96, 566)

  // right card with the main points
  x.save()
  x.translate(930, 315)
  x.rotate(0.045)
  const cw = 360, ch = 330
  x.shadowColor = 'rgba(0,0,0,0.5)'
  x.shadowBlur = 40
  x.shadowOffsetY = 18
  round(-cw / 2, -ch / 2, cw, ch, 26)
  x.fillStyle = '#121a30'
  x.fill()
  x.shadowColor = 'transparent'
  x.strokeStyle = 'rgba(34,211,238,0.45)'
  x.lineWidth = 2
  x.stroke()
  // card header strip
  round(-cw / 2, -ch / 2, cw, 58, [26, 26, 0, 0])
  const hg = x.createLinearGradient(-cw / 2, 0, cw / 2, 0)
  hg.addColorStop(0, 'rgba(34,211,238,0.9)')
  hg.addColorStop(1, 'rgba(139,92,246,0.9)')
  x.fillStyle = hg
  x.fill()
  x.font = `700 22px ${HEAD}`
  x.fillStyle = '#0a0f1f'
  x.fillText(post.cardTitle || 'In this post', -cw / 2 + 24, -ch / 2 + 30)
  const pts = post.points.slice(0, 4)
  pts.forEach((p, i) => {
    const iy = -ch / 2 + 98 + i * 62
    const done = i < 2
    x.beginPath()
    x.arc(-cw / 2 + 38, iy, 13, 0, Math.PI * 2)
    if (done) {
      x.fillStyle = '#22c55e'
      x.fill()
      x.strokeStyle = '#0a0f1f'
      x.lineWidth = 3
      x.beginPath()
      x.moveTo(-cw / 2 + 32, iy)
      x.lineTo(-cw / 2 + 37, iy + 5)
      x.lineTo(-cw / 2 + 45, iy - 5)
      x.stroke()
    } else {
      x.strokeStyle = PURPLE
      x.lineWidth = 2.5
      x.stroke()
    }
    x.font = `600 19px ${BODY}`
    x.fillStyle = '#e6ebf5'
    let t = p
    while (x.measureText(t).width > cw - 90 && t.length > 4) t = t.slice(0, -2)
    if (t !== p) t = t.trimEnd() + '…'
    x.fillText(t, -cw / 2 + 64, iy)
  })
  x.restore()

  // sparkles
  const star = (sx, sy, r, col) => {
    x.fillStyle = col
    x.beginPath()
    x.moveTo(sx, sy - r)
    x.quadraticCurveTo(sx, sy, sx + r, sy)
    x.quadraticCurveTo(sx, sy, sx, sy + r)
    x.quadraticCurveTo(sx, sy, sx - r, sy)
    x.quadraticCurveTo(sx, sy, sx, sy - r)
    x.fill()
  }
  star(1135, 110, 26, CYAN)
  star(1165, 170, 12, 'rgba(34,211,238,0.7)')
  star(735, 520, 14, 'rgba(139,92,246,0.9)')

  return await new Promise((res) => c.toBlob(res, 'image/webp', 0.88))
}
