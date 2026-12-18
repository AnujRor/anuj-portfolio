import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

// "I am a ___" under the name: a spiral-bound flip pad whose top page flips up over the rings
// every few seconds to show the next role. The card keeps the width of the longest role,
// so nothing around it jumps when the word changes.
const RINGS = 16

export default function RoleFlip({ roles, interval = 2600, start = true }) {
  const [i, setI] = useState(0)
  // the page currently flipping away (its index), drawn on top of the new one until it is gone
  const [leaving, setLeaving] = useState(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!start || roles.length < 2) return
    const id = setInterval(() => {
      if (document.hidden) return
      setI((n) => {
        setLeaving(n)
        return (n + 1) % roles.length
      })
    }, interval)
    return () => clearInterval(id)
  }, [start, roles.length, interval])

  const page = 'flex items-center justify-center rounded-2xl bg-neon-blue text-tech-dark px-10 sm:px-14 lg:px-16 pt-6 pb-4 sm:pt-7 sm:pb-5 font-exo font-semibold tracking-tight text-2xl sm:text-3xl lg:text-4xl whitespace-nowrap'

  return (
    <div className="flex flex-col items-center lg:items-start gap-3 mb-8">
      <span className="text-2xl sm:text-3xl lg:text-4xl font-exo font-medium text-white/45 tracking-tight">I am a</span>

      <div className="relative inline-grid pt-2.5" style={{ perspective: 900 }} aria-live="polite">
        {/* sizer: every role stacked invisibly, so the pad is as wide as the longest one */}
        {roles.map((r) => (
          <span key={r} aria-hidden="true" className={`${page} invisible col-start-1 row-start-1`}>{r}</span>
        ))}

        {/* pages already flipped / still underneath: two thin edges peeking below */}
        <span aria-hidden="true" className="absolute left-1.5 right-1.5 -bottom-1.5 top-4 rounded-2xl bg-neon-blue/55" />
        <span aria-hidden="true" className="absolute left-3 right-3 -bottom-3 top-6 rounded-2xl bg-neon-blue/25" />

        {/* current page, and the previous one flipping up off the top over it */}
        <span className={`${page} absolute inset-x-0 bottom-0 top-2.5`}>{roles[i]}</span>
        {leaving !== null && (
          <motion.span
            key={`${leaving}-${i}`}
            aria-hidden="true"
            className={`${page} absolute inset-x-0 bottom-0 top-2.5 z-[5] shadow-[0_10px_24px_-12px_rgba(0,0,0,0.7)]`}
            style={{ transformOrigin: '50% 0%', backfaceVisibility: 'hidden' }}
            initial={{ rotateX: 0, opacity: 1 }}
            animate={reduce ? { opacity: 0 } : { rotateX: 115, opacity: 0.35 }}
            transition={{ duration: reduce ? 0.2 : 0.65, ease: [0.55, 0, 0.3, 1] }}
            onAnimationComplete={() => setLeaving(null)}
          >
            {roles[leaving]}
          </motion.span>
        )}

        {/* spiral rings */}
        <div aria-hidden="true" className="absolute inset-x-4 top-0 flex justify-between pointer-events-none z-10">
          {Array.from({ length: RINGS }, (_, k) => (
            <span key={k} className="block w-1.5 h-5 rounded-full border-2 border-white/70 bg-tech-dark" />
          ))}
        </div>
      </div>
      <span className="sr-only">{roles.join(', ')}</span>
    </div>
  )
}
