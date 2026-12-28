'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useRef } from 'react'
import { Reveal, SectionLabel } from './motion-helpers'

const modules = [
  { name: 'Core terminal', spec: '10.1" IPS · Octa-core · 4G + Wi-Fi', detail: 'Far-field mic array tuned for noisy counters.' },
  { name: 'Thermal printer', spec: '58mm · 90mm/s · Magnetic snap', detail: 'Bills and udharo slips, no cables.' },
  { name: 'Barcode scanner', spec: '1D/2D · Omni-directional', detail: 'Snap on when you need it, off when you don’t.' },
  { name: 'Customer display', spec: '4.3" rear facing · QR pay', detail: 'Customers see the bill and pay by Fonepay QR.' },
  { name: 'Power core', spec: '8-hour battery backup', detail: 'Keeps selling through load-shedding.' },
]

export function HardwareShowcase() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.05, 1.1])
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])
  const assembledOpacity = useTransform(scrollYProgress, [0.25, 0.45], [1, 0])
  const explodedOpacity = useTransform(scrollYProgress, [0.3, 0.5], [0, 1])

  return (
    <section id="hardware" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <SectionLabel>Hardware</SectionLabel>
          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tighter text-balance md:text-6xl">
            Built like a tool. Snaps together like a toy.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            A modular terminal engineered for dust, heat, and power cuts — priced for a shop that
            has never owned a computer.
          </p>
        </Reveal>

        <div ref={ref} className="relative mt-14 aspect-video overflow-hidden rounded-3xl border border-border bg-card">
          <motion.div style={{ scale, y }} className="absolute inset-0">
            <motion.div style={{ opacity: assembledOpacity }} className="absolute inset-0">
              <Image
                src="/images/terminal-hero.png"
                alt="Smart Counter terminal assembled with snap-on printer and scanner"
                fill
                sizes="(min-width: 1152px) 1152px, 100vw"
                className="object-cover"
              />
            </motion.div>
            <motion.div style={{ opacity: explodedOpacity }} className="absolute inset-0">
              <Image
                src="/images/terminal-exploded.png"
                alt="Exploded view of the Smart Counter modules: terminal, printer, scanner, display and battery"
                fill
                sizes="(min-width: 1152px) 1152px, 100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-between p-5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <span>SC-1 Terminal</span>
            <span>Scroll to explode</span>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {modules.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.06}>
              <div className="glass h-full rounded-2xl p-5">
                <p className="font-semibold">{m.name}</p>
                <p className="mt-2 font-mono text-xs leading-relaxed text-primary">{m.spec}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
