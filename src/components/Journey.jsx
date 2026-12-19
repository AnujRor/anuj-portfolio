import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion'
import { PROFILE } from '../data'

// "Let's go back in time": the journey read newest-first. A big year stays pinned on the left
// (on phones: a slim bar pinned to the top) and rolls digit by digit to the year of the entry
// you are reading; the progress counter and bar follow the scroll.
const ease = [0.22, 1, 0.36, 1]

// Older saved rows may have no title: fall back to the built-in one for that year
const DEFAULT_TITLES = Object.fromEntries(PROFILE.about.timeline.map((t) => [t.year, t.title]))

function RollingYear({ value, className }) {
  const reduce = useReducedMotion()
  const prev = useRef(value)
  // rolling back in time = digits drop down; going forward = digits rise
  const dir = value < prev.current ? 1 : -1
  useEffect(() => {
    prev.current = value
  }, [value])

  return (
    <span className={`inline-flex overflow-hidden tabular-nums ${className}`} role="img" aria-label={String(value)}>
      {String(value).split('').map((d, k) => (
        <span key={k} className="relative inline-block" aria-hidden="true">
          <span className="invisible">0</span>
          <AnimatePresence initial={false} custom={dir}>
            <motion.span
              key={d}
              custom={dir}
              className="absolute inset-0 text-center"
              initial={reduce ? { opacity: 0 } : { y: `${-100 * dir}%`, opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: `${100 * dir}%`, opacity: 0 }}
              transition={{ duration: 0.55, ease, delay: k * 0.05 }}
            >
              {d}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </span>
  )
}

export default function Journey({ timeline }) {
  // newest first: "back in time"
  const items = [...timeline].sort((a, b) => String(b.year).localeCompare(String(a.year)))
  const [active, setActive] = useState(0)
  const listRef = useRef(null)
  const refs = useRef([])
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 55%'] })

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.i))
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [items.length])

  if (!items.length) return null
  const first = items[items.length - 1].year
  const last = items[0].year
  const cur = items[Math.min(active, items.length - 1)]
  const counter = `${String(active + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`

  return (
    <div className="relative">
      {/* phones: the heading sits above the pinned year bar */}
      <div className="lg:hidden mb-4">
        <p className="inline-flex items-center gap-3 mb-3 font-mono text-xs uppercase tracking-[0.18em] text-white/45">
          <span className="h-px w-8 bg-white/20" />
          My story
        </p>
        <h3 className="font-exo text-3xl font-semibold tracking-tight text-white">Let's go back in time.</h3>
      </div>
      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 lg:gap-16">
        {/* pinned year */}
        <div className="sticky top-[5.5rem] lg:top-28 z-20 self-start -mx-4 px-4 lg:mx-0 lg:px-0 py-3 lg:py-0 bg-tech-dark lg:bg-transparent border-b border-white/10 lg:border-0">
          <p className="hidden lg:inline-flex items-center gap-3 mb-4 font-mono text-xs uppercase tracking-[0.18em] text-white/45">
            <span className="h-px w-8 bg-white/20" />
            My story
          </p>
          <h3 className="hidden lg:block font-exo text-3xl xl:text-4xl font-semibold tracking-tight text-white mb-6">
            Let's go back in time.
          </h3>

          <div className="flex lg:block items-end justify-between gap-4">
            <div>
              <RollingYear value={cur.year} className="font-exo font-semibold tracking-tight text-white leading-none text-5xl sm:text-6xl lg:text-[8.5rem]" />
              <p className="mt-1 lg:mt-4 font-mono text-[11px] lg:text-xs uppercase tracking-[0.18em] text-white/45">
                {first} — {last}
              </p>
            </div>
            <div className="flex items-center gap-3 lg:mt-8 pb-1 lg:pb-0">
              <span className="font-mono text-xs text-white/60 tabular-nums">{counter}</span>
              <span className="relative block h-px w-16 lg:w-32 bg-white/15 overflow-hidden">
                <motion.span style={{ scaleX: scrollYProgress }} className="absolute inset-0 origin-left bg-neon-purple" />
              </span>
            </div>
          </div>
        </div>

        {/* entries */}
        <div ref={listRef} className="relative pl-8 lg:pt-24">
          <div className="absolute left-[5px] top-0 bottom-0 w-px bg-white/10" />
          <motion.div style={{ scaleY: scrollYProgress }} className="absolute left-[5px] top-0 bottom-0 w-px origin-top bg-white/40" />
          {items.map((t, i) => {
            const title = t.title || DEFAULT_TITLES[t.year]
            const on = i === active
            return (
              <motion.div
                key={`${t.year}-${i}`}
                ref={(el) => (refs.current[i] = el)}
                data-i={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, ease }}
                className="relative py-10 lg:py-16 first:pt-4 lg:first:pt-0"
              >
                <p className={`relative font-mono text-xs uppercase tracking-[0.18em] mb-2 transition-colors duration-300 ${on ? 'text-neon-purple' : 'text-white/40'}`}>
                  <span
                    className={`absolute -left-8 top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full border-2 transition-colors duration-300 ${
                      on ? 'bg-neon-purple border-neon-purple' : 'bg-tech-dark border-white/30'
                    }`}
                  />
                  {t.year}
                </p>
                {title && (
                  <h4 className={`font-exo text-2xl md:text-3xl font-semibold tracking-tight mb-3 transition-colors duration-300 ${on ? 'text-white' : 'text-white/50'}`}>
                    {title}
                  </h4>
                )}
                <p className={`text-lg leading-relaxed max-w-xl transition-colors duration-300 ${on ? 'text-light-gray' : 'text-white/35'}`}>
                  {t.text}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
