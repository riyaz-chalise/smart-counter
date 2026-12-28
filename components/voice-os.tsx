'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, BarChart3, Store, Wallet } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { ease, Reveal, SectionLabel, Waveform } from './motion-helpers'

const tabs = [
  {
    id: 'udharo',
    icon: Wallet,
    label: 'Udharo Automation',
    title: 'Every rupee of credit, remembered.',
    body: 'Speak a name and an amount — Smart Counter matches the customer, logs the due, and sends a polite SMS reminder when it is time to collect. Disputes end when the record is timestamped.',
    command: '“Hari dai ko 850 udharo”',
    rows: [
      ['Hari Bahadur', 'Rs 2,850', 'Due 4 days'],
      ['Ramesh Thapa', 'Rs 2,150', 'Reminder sent'],
      ['Sita Gurung', 'Rs 0', 'Cleared'],
    ],
  },
  {
    id: 'inventory',
    icon: AlertTriangle,
    label: 'Smart Inventory',
    title: 'Stock that tells you before it runs out.',
    body: 'Every voice sale decrements stock automatically. Low-stock alerts arrive with a suggested reorder quantity based on how fast each item really moves in your shop.',
    command: '“Rice kati baki cha?”',
    rows: [
      ['Basmati rice 5kg', '9 left', 'Reorder 20'],
      ['Sunflower oil 1L', '22 left', 'Healthy'],
      ['Wai Wai noodles', '36 left', 'Fast mover'],
    ],
  },
  {
    id: 'profit',
    icon: BarChart3,
    label: 'One-Tap Profit',
    title: 'Real profit, not just sales.',
    body: 'Cost price is captured once; margin is computed on every sale. Ask for today, this week, or your best-selling item and get the answer spoken back in under a second.',
    command: '“Yo hapta ko profit?”',
    rows: [
      ['This week', 'Rs 16,420', '+14%'],
      ['Best margin', 'Cigarettes', '22%'],
      ['Top seller', 'Wai Wai', '312 units'],
    ],
  },
  {
    id: 'sync',
    icon: Store,
    label: 'Multi-Shop Sync',
    title: 'One owner. Every branch. One screen.',
    body: 'Run a second shop, a hotel kitchen or a family store across town — every terminal syncs in real time, works offline, and reconciles the moment it reconnects.',
    command: '“Dui ota pasal ko total”',
    rows: [
      ['Lalitpur branch', 'Rs 12,780', 'Online'],
      ['Bhaktapur branch', 'Rs 9,340', 'Synced 2m ago'],
      ['Combined', 'Rs 22,120', 'Today'],
    ],
  },
]

export function VoiceOS() {
  const [active, setActive] = useState(tabs[0].id)
  const tab = tabs.find((t) => t.id === active) ?? tabs[0]

  return (
    <section id="voice" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel>Voice OS</SectionLabel>
          <h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tighter text-balance md:text-6xl">
            An operating system you talk to.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Purpose-trained on Nepali-English code-switching, local product names and the way a
            busy counter actually sounds.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div
            role="tablist"
            aria-label="Smart Counter capabilities"
            className="flex gap-2 overflow-x-auto pb-2"
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                id={`tab-${t.id}`}
                aria-selected={active === t.id}
                aria-controls={`panel-${t.id}`}
                onClick={() => setActive(t.id)}
                className={cn(
                  'relative flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors',
                  active === t.id ? 'text-background' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {active === t.id && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-full bg-foreground"
                    transition={{ duration: 0.5, ease }}
                  />
                )}
                <t.icon className="relative size-4" aria-hidden />
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>

          <div className="glass mt-4 overflow-hidden rounded-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab.id}
                id={`panel-${tab.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${tab.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease }}
                className="grid gap-8 p-7 md:grid-cols-2 md:p-12"
              >
                <div className="flex flex-col justify-center">
                  <h3 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">
                    {tab.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{tab.body}</p>
                </div>
                <div className="rounded-2xl border border-border bg-background/60 p-5">
                  <div className="flex items-center gap-3 rounded-xl bg-secondary px-4 py-3">
                    <Waveform bars={18} className="h-6 w-24" />
                    <span className="font-mono text-sm">{tab.command}</span>
                  </div>
                  <ul className="mt-4 divide-y divide-border">
                    {tab.rows.map(([a, b, c], i) => (
                      <motion.li
                        key={a}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.15 + i * 0.08, ease }}
                        className="grid grid-cols-3 items-center gap-2 py-3 text-sm"
                      >
                        <span>{a}</span>
                        <span className="text-right font-mono tabular-nums text-cash">{b}</span>
                        <span className="text-right font-mono text-xs text-muted-foreground">{c}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
