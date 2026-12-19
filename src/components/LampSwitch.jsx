import { useEffect, useRef } from 'react'
import { motion, useAnimationControls } from 'framer-motion'

// Lamp pull chain hanging from the top-right corner: click it, or pull it down and let go,
// to switch the portfolio between the dark design and a light (white) one.
// Laptop/desktop only: hidden below 1024px, and the light colours in index.css only apply there too.
export default function LampSwitch({ on, onToggle }) {
  const controls = useAnimationControls()
  const swing = useAnimationControls()
  const dragged = useRef(false)

  // The chain sways gently all the time, like it hangs in a light breeze. Only started on laptop/desktop
  // widths, where it is visible, so phones don't run an animation they never show.
  const idle = () =>
    swing.start({
      rotate: [2.2, -2.2],
      transition: {
        duration: 2.4,
        ease: 'easeInOut',
        repeat: Infinity,
        repeatType: 'mirror',
      },
    })
  useEffect(() => {
    if (window.innerWidth >= 1024) idle()
  }, [])
  // after a pull it swings harder for a moment, then settles back into the slow sway
  const kick = () =>
    swing
      .start({
        rotate: [0, 9, -7, 5, -3.5, 2.2],
        transition: { duration: 1.8, ease: 'easeInOut' },
      })
      .then(idle)

  const toggle = () => {
    kick()
    onToggle()
  }

  const pull = () => {
    controls.start({
      y: [0, 30, -4, 0],
      transition: { duration: 0.55, times: [0, 0.35, 0.7, 1], ease: 'easeOut' },
    })
    toggle()
  }

  return (
    <div className="hidden lg:block fixed top-0 right-[18px] z-[55] pointer-events-none select-none">
      <motion.div animate={swing} style={{ transformOrigin: '50% 0%' }}>
        <motion.button
          type="button"
          aria-label={on ? 'Pull the chain to switch to dark mode' : 'Pull the chain to switch to light mode'}
          aria-pressed={on}
          title={on ? 'Lights off' : 'Lights on'}
          animate={controls}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 0.45 }}
          dragSnapToOrigin
          onDragStart={() => (dragged.current = true)}
          onDragEnd={(_, info) => {
            if (info.offset.y > 18) toggle()
            // the click that follows a drag must not toggle a second time
            setTimeout(() => (dragged.current = false), 0)
          }}
          onClick={() => {
            if (!dragged.current) pull()
          }}
          style={{ transformOrigin: '50% 0%' }}
          className="group pointer-events-auto flex flex-col items-center cursor-grab active:cursor-grabbing rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-purple"
        >
          {/* bead chain */}
          <span
            aria-hidden="true"
            className="block w-[5px] h-[140px] text-white/45 transition-colors group-hover:text-white/70"
            style={{
              backgroundImage: 'radial-gradient(circle at center, currentColor 1.6px, transparent 1.9px)',
              backgroundSize: '5px 6px',
              backgroundRepeat: 'repeat-y',
            }}
          />
          {/* small ring joining chain and pull */}
          <span aria-hidden="true" className="block -mt-0.5 w-2 h-2 rounded-full border border-white/60" />
          {/* the pull: a little bell-shaped handle */}
          <span
            aria-hidden="true"
            className="relative block -mt-px w-3.5 h-6 rounded-t-md rounded-b-full bg-neon-blue border border-white/20 shadow-[0_6px_14px_-6px_rgba(0,0,0,0.6)]"
          >
            <span
              className={`absolute left-1/2 -translate-x-1/2 bottom-1 h-1 w-1 rounded-full transition-colors duration-500 ${on ? 'bg-neon-purple' : 'bg-tech-dark/50'}`}
            />
          </span>
          <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/0 group-hover:text-white/50 transition-colors whitespace-nowrap">
            pull
          </span>
        </motion.button>
      </motion.div>
    </div>
  )
}
