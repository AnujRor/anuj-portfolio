import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion'

// Section heading: small mono index/label above a plain, left-leaning title
export function SectionTitle({ eyebrow, index, children, accent, className = '', as: Heading = 'h2' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 ${className}`}
    >
      {eyebrow && (
        <p className="inline-flex items-center gap-3 mb-4 font-mono text-xs uppercase tracking-[0.18em] text-white/45">
          {index && <span className="text-neon-purple">{index}</span>}
          <span className="h-px w-8 bg-white/20" />
          {eyebrow}
        </p>
      )}
      <Heading className="font-exo text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
        {children}
        {accent && <span className="text-white/50"> {accent}</span>}
      </Heading>
    </motion.div>
  )
}

// Card with a radial glow that follows the mouse
export function SpotlightCard({ children, className = '', color = '255, 255, 255', ...rest }) {
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const bg = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, rgba(${color}, 0.16), transparent 70%)`
  const border = useMotionTemplate`radial-gradient(200px circle at ${x}px ${y}px, rgba(${color}, 0.8), transparent 70%)`

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - r.left)
    y.set(e.clientY - r.top)
  }

  return (
    <motion.div onMouseMove={onMove} onMouseLeave={() => { x.set(-200); y.set(-200) }} className={`group relative ${className}`} {...rest}>
      <motion.div className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300 spotlight-border" style={{ background: border }} />
      <motion.div className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: bg }} />
      {children}
    </motion.div>
  )
}

// 3D tilt on hover
export function Tilt({ children, className = '', max = 10 }) {
  const ref = useRef(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 200, damping: 18 })
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 200, damping: 18 })

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => { px.set(0.5); py.set(0.5) }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  )
}

// Element that gets pulled toward the cursor
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const x = useSpring(0, { stiffness: 180, damping: 14 })
  const y = useSpring(0, { stiffness: 180, damping: 14 })

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }

  return (
    <motion.div onMouseMove={onMove} onMouseLeave={() => { x.set(0); y.set(0) }} style={{ x, y }} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  )
}

// Infinite horizontal ticker
export function Marquee({ items, reverse = false, className = '' }) {
  const row = [...items, ...items]
  return (
    <div className={`relative flex overflow-hidden marquee-mask ${className}`}>
      <div className={`flex shrink-0 gap-10 pr-10 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-exo text-lg md:text-2xl font-bold text-white/70">
            {t}
            <span className="text-neon-blue text-base">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
