import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { SpotlightCard } from './fx'
import { WHATSAPP_NUMBER } from '../config'
import { WEBSITE_OFFER } from '../data'

const ease = [0.22, 1, 0.36, 1]

const waLink = (text) =>
  WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    : '#contact'

export default function Websites() {
  const { packages, freeSample } = WEBSITE_OFFER

  return (
    <section id="websites" className="cv-auto pt-0 pb-28 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Free sample offer */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease }}
          className="mb-14 rounded-3xl border border-neon-purple/40 bg-neon-purple/[0.06] p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6 md:justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-neon-purple mb-2">Free, no commitment</p>
            <h3 className="font-exo text-2xl md:text-3xl font-semibold text-white mb-2">{freeSample.title}</h3>
            <p className="text-light-gray max-w-xl">{freeSample.text}</p>
          </div>
          <a
            href={waLink(freeSample.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-neon-blue text-tech-dark font-medium px-6 py-3.5 hover:bg-white transition-colors"
          >
            Get my free sample <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Packages */}
        <div className="grid md:grid-cols-3 gap-5">
          {packages.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1, duration: 0.7, ease }}
            >
              <SpotlightCard
                color={p.popular ? '230, 120, 70' : '255, 255, 255'}
                className={`h-full rounded-3xl glass p-6 md:p-8 flex flex-col ${p.popular ? 'border-neon-purple/50' : ''}`}
              >
                <div className="relative flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-exo text-xl font-semibold text-white">{p.name}</h3>
                    {p.popular && (
                      <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full text-neon-purple border border-neon-purple/40">
                        Most popular
                      </span>
                    )}
                  </div>
                  <p className="text-light-gray text-sm mb-6">{p.for}</p>
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm text-white/80">
                        <Check className="w-4 h-4 mt-0.5 shrink-0 text-neon-green" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={waLink(`Hi Anuj, I'm interested in the ${p.name} website package. Can you share a quote?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-colors ${
                      p.popular
                        ? 'bg-neon-blue text-tech-dark hover:bg-white'
                        : 'border border-white/15 text-white hover:border-white/40'
                    }`}
                  >
                    Get a free quote <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
