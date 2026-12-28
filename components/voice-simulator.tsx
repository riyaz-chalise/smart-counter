'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Mic, Package, TrendingUp, Wallet } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { ease, Waveform } from './motion-helpers'

type Entry = { id: number; name: string; amount: number; kind: 'udharo' | 'paid' | 'sale' }

type Scenario = {
  prompt: string
  translation: string
  reply: (s: LedgerState) => string
  apply: (s: LedgerState) => LedgerState
  entry?: Omit<Entry, 'id'>
  receipt?: { item: string; amount: number }[]
}

type LedgerState = {
  udharo: number
  salesToday: number
  profitToday: number
  stock: { item: string; qty: number; low: number }[]
}

const initialState: LedgerState = {
  udharo: 18450,
  salesToday: 12780,
  profitToday: 2310,
  stock: [
    { item: 'Wai Wai noodles', qty: 46, low: 20 },
    { item: 'Basmati rice 5kg', qty: 9, low: 10 },
    { item: 'Sunflower oil 1L', qty: 22, low: 12 },
  ],
}

const scenarios: Scenario[] = [
  {
    prompt: 'Ramesh ko 500 udharo lekhdeu',
    translation: 'Write Rs 500 credit for Ramesh',
    reply: () => 'Ramesh — Rs 500 udharo saved. His total due: Rs 2,150.',
    entry: { name: 'Ramesh Thapa', amount: 500, kind: 'udharo' },
    apply: (s) => ({ ...s, udharo: s.udharo + 500 }),
  },
  {
    prompt: '2 kilo chini ra 1 litre tel ko bill nikala',
    translation: 'Print a bill for 2kg sugar and 1L oil',
    reply: () => 'Bill #0428 printed — Rs 560. Stock updated.',
    entry: { name: 'Chini 2kg + Tel 1L', amount: 560, kind: 'sale' },
    receipt: [
      { item: 'Chini 2kg', amount: 240 },
      { item: 'Sunflower tel 1L', amount: 320 },
    ],
    apply: (s) => ({
      ...s,
      salesToday: s.salesToday + 560,
      profitToday: s.profitToday + 84,
      stock: s.stock.map((x) => (x.item === 'Sunflower oil 1L' ? { ...x, qty: x.qty - 1 } : x)),
    }),
  },
  {
    prompt: '10 packet Wai Wai becheko',
    translation: 'Sold 10 packets of Wai Wai',
    reply: (s) => `Sale logged: Rs 250. Stock left: ${s.stock[0].qty} packets.`,
    entry: { name: 'Wai Wai × 10', amount: 250, kind: 'sale' },
    apply: (s) => ({
      ...s,
      salesToday: s.salesToday + 250,
      profitToday: s.profitToday + 50,
      stock: s.stock.map((x) => (x.item === 'Wai Wai noodles' ? { ...x, qty: x.qty - 10 } : x)),
    }),
  },
  {
    prompt: 'Sita didi le 1200 tiryo',
    translation: 'Sita paid back Rs 1,200',
    reply: () => 'Rs 1,200 received from Sita. Her balance is now clear.',
    entry: { name: 'Sita Gurung', amount: 1200, kind: 'paid' },
    apply: (s) => ({ ...s, udharo: s.udharo - 1200 }),
  },
  {
    prompt: 'Aaja ko profit kati bhayo?',
    translation: "What's today's profit?",
    reply: (s) => `Today: ${fmt(s.salesToday)} in sales, ${fmt(s.profitToday)} profit. Udharo outstanding: ${fmt(s.udharo)}.`,
    apply: (s) => s,
  },
]

const fmt = (n: number) => `Rs ${n.toLocaleString('en-IN')}`

export function VoiceSimulator() {
  const [state, setState] = useState(initialState)
  const [entries, setEntries] = useState<Entry[]>([
    { id: 1, name: 'Hari Bahadur', amount: 850, kind: 'udharo' },
    { id: 2, name: 'Rice 5kg × 2', amount: 1640, kind: 'sale' },
  ])
  const [active, setActive] = useState<number | null>(null)
  const [phase, setPhase] = useState<'idle' | 'listening' | 'done'>('idle')
  const [typed, setTyped] = useState('')
  const [reply, setReply] = useState('')
  const [receipt, setReceipt] = useState<Scenario['receipt'] | null>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const idRef = useRef(3)

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  function run(index: number) {
    timers.current.forEach(clearTimeout)
    timers.current = []
    const sc = scenarios[index]
    setActive(index)
    setPhase('listening')
    setTyped('')
    setReceipt(null)

    const chars = sc.prompt.split('')
    chars.forEach((_, i) => {
      timers.current.push(setTimeout(() => setTyped(sc.prompt.slice(0, i + 1)), 35 * i))
    })

    timers.current.push(
      setTimeout(() => {
        setPhase('done')
        setState((s) => {
          const next = sc.apply(s)
          setReply(sc.reply(next))
          return next
        })
        setReceipt(sc.receipt ?? null)
        if (sc.entry) {
          const entry = { ...sc.entry, id: idRef.current++ }
          setEntries((e) => [entry, ...e].slice(0, 4))
        }
      }, 35 * chars.length + 500),
    )
  }

  const sc = active !== null ? scenarios[active] : null

  return (
    <div className="glass w-full rounded-3xl p-4 shadow-2xl shadow-primary/10 md:p-5">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-cash opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-cash" />
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Live · Voice-to-Khata
          </span>
        </div>
        <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span
              className={cn(
                'size-2 rounded-full transition-all duration-300',
                phase === 'listening' ? 'bg-amber shadow-[0_0_10px_2px] shadow-amber/70' : 'bg-amber/20',
              )}
            />
            Listening
          </span>
          <span className="flex items-center gap-1.5">
            <motion.span
              key={`led-${entries.length}-${phase}`}
              initial={phase === 'done' ? { scale: 1.8 } : false}
              animate={{ scale: 1 }}
              className={cn(
                'size-2 rounded-full',
                phase === 'done' ? 'bg-cash shadow-[0_0_10px_2px] shadow-cash/70' : 'bg-cash/40',
              )}
            />
            Synced
          </span>
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 py-4">
        <Metric icon={Wallet} label="Udharo due" value={fmt(state.udharo)} />
        <Metric icon={TrendingUp} label="Sales today" value={fmt(state.salesToday)} />
        <Metric icon={TrendingUp} label="Profit today" value={fmt(state.profitToday)} cash />
      </div>

      <div className="rounded-2xl border border-border bg-background/60 p-4">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              'flex size-10 shrink-0 items-center justify-center rounded-full transition-colors',
              phase === 'listening' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground',
            )}
          >
            <Mic className="size-5" aria-hidden />
          </span>
          <Waveform active={phase === 'listening'} bars={32} className="h-8 flex-1" />
        </div>
        <div className="mt-3 min-h-14" aria-live="polite">
          {sc ? (
            <>
              <p className="font-mono text-sm text-foreground">
                {'“'}
                {typed}
                {phase === 'listening' && <span className="animate-pulse">|</span>}
                {phase === 'done' && '”'}
              </p>
              <AnimatePresence>
                {phase === 'done' && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="mt-1.5 text-sm text-cash"
                  >
                    {reply}
                  </motion.p>
                )}
              </AnimatePresence>
              <AnimatePresence>
                {phase === 'done' && receipt && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.9, ease }}
                    className="overflow-hidden"
                  >
                    <div className="mx-auto mt-3 max-w-56 bg-foreground px-4 py-3 font-mono text-xs text-background">
                      <p className="text-center font-bold tracking-[0.2em]">SHRESTHA KIRANA</p>
                      <p className="mb-2 text-center text-[10px] opacity-60">Bill #0428 · Lalitpur</p>
                      {receipt.map((r) => (
                        <p key={r.item} className="flex justify-between">
                          <span>{r.item}</span>
                          <span className="tabular-nums">{r.amount}</span>
                        </p>
                      ))}
                      <p className="mt-2 flex justify-between border-t border-dashed border-background/40 pt-2 font-bold">
                        <span>TOTAL</span>
                        <span className="tabular-nums">
                          {fmt(receipt.reduce((a, r) => a + r.amount, 0))}
                        </span>
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              Tap a command below — speak like you would to your helper at the counter.
            </p>
          )}
        </div>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-border p-3">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Khata
          </p>
          <ul className="flex flex-col gap-1.5">
            <AnimatePresence initial={false}>
              {entries.map((e) => (
                <motion.li
                  key={e.id}
                  layout
                  initial={{ opacity: 0, x: -12, backgroundColor: 'rgba(47,107,255,0.18)' }}
                  animate={{ opacity: 1, x: 0, backgroundColor: 'rgba(47,107,255,0)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease }}
                  className="flex items-center justify-between rounded-lg px-2 py-1 text-sm"
                >
                  <span className="truncate">{e.name}</span>
                  <span
                    className={cn(
                      'font-mono tabular-nums',
                      e.kind === 'udharo' ? 'text-muted-foreground' : 'text-cash',
                    )}
                  >
                    {e.kind === 'udharo' ? '+' : e.kind === 'paid' ? '−' : ''}
                    {fmt(e.amount)}
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
        <div className="rounded-2xl border border-border p-3">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Stock
          </p>
          <ul className="flex flex-col gap-1.5">
            {state.stock.map((s) => (
              <li key={s.item} className="flex items-center justify-between px-2 py-1 text-sm">
                <span className="flex items-center gap-2 truncate">
                  <Package className="size-3.5 text-muted-foreground" aria-hidden />
                  {s.item}
                </span>
                <motion.span
                  key={s.qty}
                  initial={{ scale: 1.3, color: '#2f6bff' }}
                  animate={{ scale: 1, color: s.qty <= s.low ? '#ff5b5b' : '#f4f5f7' }}
                  className="font-mono tabular-nums"
                >
                  {s.qty}
                </motion.span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {scenarios.map((s, i) => (
          <button
            key={s.prompt}
            type="button"
            onClick={() => run(i)}
            className={cn(
              'rounded-full border px-3.5 py-2 text-left text-xs transition-all hover:border-primary hover:text-foreground',
              active === i
                ? 'border-primary bg-primary/10 text-foreground'
                : 'border-border text-muted-foreground',
            )}
            title={s.translation}
          >
            <span className="font-mono">{s.prompt}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function Metric({
  icon: Icon,
  label,
  value,
  cash,
}: {
  icon: typeof Wallet
  label: string
  value: string
  cash?: boolean
}) {
  return (
    <div className="rounded-2xl border border-border p-3">
      <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
        <Icon className="size-3" aria-hidden />
        {label}
      </p>
      <motion.p
        key={value}
        initial={{ opacity: 0.4, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn('mt-1 font-mono text-sm font-medium tabular-nums md:text-base', cash && 'text-cash')}
      >
        {value}
      </motion.p>
    </div>
  )
}
