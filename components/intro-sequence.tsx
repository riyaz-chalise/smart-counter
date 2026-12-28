'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { LogoMark } from './logo'
import { ease } from './motion-helpers'

type Stage = 'logo' | 'type' | 'done'

const lines = [
  ['Hello,', 'Business', 'Owners.'],
  ['We', 'are', 'here.'],
]

const wordmark = 'Smart Counter'.split('')

export function IntroSequence({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState<Stage>('logo')

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.documentElement.style.overflow = 'hidden'
    const t1 = setTimeout(() => setStage('type'), reduce ? 300 : 1700)
    const t2 = setTimeout(() => setStage('done'), reduce ? 900 : 3900)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      document.documentElement.style.overflow = ''
    }
  }, [])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {stage !== 'done' && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-background"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          role="dialog"
          aria-label="Smart Counter introduction"
        >
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" aria-hidden />

          <motion.div
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-primary/60"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 1.4, times: [0, 0.5, 1], ease }}
            aria-hidden
          />

          <button
            type="button"
            onClick={() => setStage('done')}
            className="absolute right-5 top-5 z-10 rounded-full border border-border px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
          >
            Skip intro
          </button>

          <AnimatePresence mode="wait">
            {stage === 'logo' && (
              <motion.div
                key="logo"
                className="relative flex flex-col items-center gap-7"
                exit={{ opacity: 0, y: -24, filter: 'blur(12px)' }}
                transition={{ duration: 0.5, ease }}
              >
                <div className="relative">
                  <motion.span
                    className="absolute inset-0 rounded-[30%] border border-primary"
                    initial={{ scale: 1, opacity: 0 }}
                    animate={{ scale: [1, 1.9], opacity: [0.8, 0] }}
                    transition={{ duration: 1.2, delay: 1.1, ease: 'easeOut' }}
                    aria-hidden
                  />
                  <motion.div
                    className="relative overflow-hidden rounded-[28%] shadow-[0_0_80px_-10px] shadow-primary/70"
                    animate={{ scale: [1, 1, 1.05, 1] }}
                    transition={{ duration: 1.6, times: [0, 0.65, 0.8, 1] }}
                  >
                    <LogoMark size={128} animated />
                    <span
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-foreground/40 blur-lg"
                      style={{ animation: 'sweep 1s cubic-bezier(0.16,1,0.3,1) 0.9s both' }}
                      aria-hidden
                    />
                  </motion.div>
                </div>

                <p className="flex text-3xl font-extrabold tracking-tight md:text-5xl" aria-label="Smart Counter">
                  {wordmark.map((ch, i) => (
                    <span key={i} className="overflow-hidden" aria-hidden>
                      <motion.span
                        className={i > 5 ? 'inline-block text-primary' : 'inline-block'}
                        initial={{ y: '110%', opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.55 + i * 0.035, ease }}
                      >
                        {ch === ' ' ? '\u00A0' : ch}
                      </motion.span>
                    </span>
                  ))}
                </p>

                <motion.p
                  className="font-mono text-[11px] uppercase tracking-[0.5em] text-muted-foreground"
                  initial={{ opacity: 0, letterSpacing: '0.9em' }}
                  animate={{ opacity: 1, letterSpacing: '0.5em' }}
                  transition={{ duration: 1, delay: 1, ease }}
                >
                  Speak · Sell · Grow
                </motion.p>
              </motion.div>
            )}

            {stage === 'type' && (
              <motion.div
                key="type"
                className="relative flex flex-col items-start gap-1 px-6"
                exit={{ opacity: 0, y: -80, filter: 'blur(14px)' }}
                transition={{ duration: 0.6, ease }}
              >
                {lines.map((words, li) => (
                  <p
                    key={li}
                    className="flex flex-wrap gap-x-[0.25em] text-5xl font-extrabold leading-[1.02] tracking-tighter sm:text-7xl md:text-8xl"
                  >
                    {words.map((w, wi) => (
                      <span key={w} className="overflow-hidden pb-2">
                        <motion.span
                          className={li === 1 && wi === 2 ? 'inline-block text-primary' : 'inline-block'}
                          initial={{ y: '105%', opacity: 0, filter: 'blur(10px)' }}
                          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                          transition={{ duration: 0.85, delay: li * 0.65 + wi * 0.1, ease }}
                        >
                          {w}
                        </motion.span>
                      </span>
                    ))}
                  </p>
                ))}
                <motion.span
                  className="mt-6 h-px w-full origin-left bg-primary"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.2, delay: 0.9, ease }}
                  aria-hidden
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
