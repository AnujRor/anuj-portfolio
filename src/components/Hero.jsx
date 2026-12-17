import { motion, useTransform, useScroll } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import { RESUME_URL } from '../config'
import { PROFILE } from '../data'
import { photoSrcSet, useSiteContent } from '../lib/content'
import AsciiPortrait from './AsciiPortrait'

const rise = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }

export default function Hero({ ready = true }) {
  const { hero } = useSiteContent()

  // Content drifts and fades as you scroll away
  const { scrollY } = useScroll()
  const contentY = useTransform(scrollY, [0, 600], [0, 80])
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0])

  const show = ready ? 'visible' : 'hidden'

  return (
    <section id="hero" className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-24 pb-10">
      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="container mx-auto px-4 sm:px-6 lg:px-8 z-10 relative flex-1 flex items-center">
        <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-12">
          <motion.div
            initial="hidden"
            animate={show}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}
            className="w-full lg:w-1/2 text-center lg:text-left"
          >
            <motion.p variants={rise} className="inline-flex items-center gap-2.5 mb-8 font-mono text-xs uppercase tracking-[0.18em] text-light-gray">
              <span className="h-2 w-2 rounded-full bg-neon-green" />
              {hero.badge}
            </motion.p>

            <motion.h1 variants={rise} className="font-exo text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-white leading-[0.95] mb-6">
              {PROFILE.fullName}
              <span className="sr-only"> — AI Developer &amp; Voice AI Builder from Haryana, India</span>
            </motion.h1>

            <motion.p variants={rise} className="text-xl md:text-2xl text-light-gray leading-snug max-w-xl mx-auto lg:mx-0 mb-4">
              {hero.headline}
            </motion.p>

            <motion.p variants={rise} className="font-mono text-xs uppercase tracking-[0.18em] text-white/40 mb-10">
              Harsola, Haryana · Self-taught · Voice AI
            </motion.p>

            <motion.div variants={rise} className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-md bg-neon-blue text-tech-dark font-medium hover:bg-white transition-colors"
              >
                View my work
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-white/15 text-white font-medium hover:border-white/40 transition-colors">
                Get in touch
              </a>
              {RESUME_URL && (
                <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-3 text-light-gray font-medium hover:text-white transition-colors">
                  <Download className="w-4 h-4" /> Resume
                </a>
              )}
            </motion.div>
          </motion.div>

          <motion.div
            // Portrait slides in from the right while its characters decode into place
            initial={{ opacity: 0, x: 80 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="w-full lg:w-1/2 flex justify-center items-center"
          >
            <div className="relative w-[17.25rem] h-[19.5rem] sm:w-[19.5rem] sm:h-[21.5rem] md:w-[21.5rem] md:h-[25rem] lg:w-[25rem] lg:h-[28rem]">
              {/* Living ASCII portrait: black & white, no frame, focused on the face */}
              <AsciiPortrait
                src={hero.photo}
                srcSet={photoSrcSet(hero.photo)}
                sizes="(min-width: 1024px) 400px, (min-width: 768px) 344px, 312px"
                alt={`${PROFILE.fullName}, AI developer and voice AI builder from India`}
                title="Anuj Ror - AI Developer and Voice AI Builder from Haryana, India"
                eager
                active={ready}
                delay={350}
                cell={3}
                zoom={1.45}
                focusY={0.36}
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll down"
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors"
      >
        Scroll <ArrowDown className="w-3.5 h-3.5" />
      </a>
    </section>
  )
}
