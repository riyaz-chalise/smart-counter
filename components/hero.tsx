'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ease } from './motion-helpers'
import { VoiceSimulator } from './voice-simulator'

const headline = ['Run', 'your', 'shop', 'with', 'your', 'voice.']

export function Hero({ ready }: { ready: boolean }) {
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 font-mono text-xs text-muted-foreground"
          >
            <span className="size-1.5 rounded-full bg-cash" aria-hidden />
            Now piloting in Kathmandu Valley kirana stores
          </motion.p>

          <h1 className="mt-6 flex flex-wrap gap-x-[0.22em] text-5xl font-extrabold leading-[1.02] tracking-tighter text-balance sm:text-6xl md:text-7xl">
            {headline.map((w, i) => (
              <span key={i} className="overflow-hidden pb-1">
                <motion.span
                  className={i === 5 ? 'inline-block text-primary' : 'inline-block'}
                  initial={{ y: '110%' }}
                  animate={ready ? { y: 0 } : {}}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.06, ease }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.5, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            Smart Counter is the AI-native POS and business operating system for South Asian
            retail. Say it in Nepali, English, or both — udharo, stock, and profit update
            before your customer leaves the counter. Zero typing. Zero training.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.65, ease }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#investors"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              Request Early Access
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            <a
              href="#investors"
              className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3.5 font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              Investor Relations
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1.1, delay: 0.4, ease }}
        >
          <VoiceSimulator />
        </motion.div>
      </div>
    </section>
  )
}
