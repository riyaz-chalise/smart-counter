'use client'

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { RotateCcw, Zap } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal, SectionLabel } from './motion-helpers'
import { useLenis } from './smooth-scroll'

type LabelSide = 'top' | 'bottom' | 'left' | 'right'

type Part = {
  id: string
  name: string
  spec: string
  x: number
  y: number
  w: number
  h: number
  dx: number
  dy: number
  z: number
  internal?: boolean
  label: LabelSide
  range: [number, number]
  render: (boot: MotionValue<number>) => ReactNode
}

const cq = (n: number) => `${n}cqw`

const parts: Part[] = [
  {
    id: 'esp32',
    name: 'Core Brain',
    spec: 'ESP32-S3 · Dual-core 240MHz · Wi-Fi + BLE',
    x: 37, y: 37, w: 20, h: 13, dx: -33, dy: 20, z: 40, internal: true, label: 'top',
    range: [0.14, 0.4],
    render: () => <Pcb chip="ESP32-S3" pins />,
  },
  {
    id: 'mic',
    name: 'Voice Array',
    spec: 'INMP441 · I2S MEMS mic · Omni',
    x: 46.5, y: 27.5, w: 7, h: 5, dx: 26, dy: -22, z: 40, internal: true, label: 'right',
    range: [0.16, 0.42],
    render: () => <Pcb chip="441" hole />,
  },
  {
    id: 'amp',
    name: 'Class-D Amp',
    spec: 'MAX98357A · I2S · 3.2W',
    x: 60, y: 40, w: 9, h: 6.5, dx: 24, dy: -11, z: 40, internal: true, label: 'right',
    range: [0.18, 0.44],
    render: () => <Pcb chip="98357" />,
  },
  {
    id: 'speaker',
    name: 'Acoustic Driver',
    spec: '3W · 4Ω · 40mm full-range',
    x: 59, y: 31.5, w: 13, h: 13, dx: 22, dy: 13, z: 39, internal: true, label: 'right',
    range: [0.2, 0.46],
    render: () => <Speaker />,
  },
  {
    id: 'printer',
    name: 'Modular Printing',
    spec: 'Snap-on 58mm thermal · 90mm/s',
    x: 30, y: 15, w: 40, h: 12, dx: 0, dy: -13, z: 25, label: 'right',
    range: [0.3, 0.54],
    render: () => <Printer />,
  },
  {
    id: 'screen',
    name: 'Visual Interface',
    spec: '2.4" high-contrast TFT · 320×240',
    x: 26, y: 31, w: 27, h: 20, dx: -22, dy: -12, z: 30, label: 'top',
    range: [0.26, 0.52],
    render: (boot) => <Screen boot={boot} />,
  },
  {
    id: 'leds',
    name: 'Status LEDs',
    spec: 'Dual RGB · Listening / Synced',
    x: 26.5, y: 55, w: 11, h: 4, dx: -22, dy: 2, z: 30, label: 'bottom',
    range: [0.28, 0.54],
    render: (boot) => <Leds boot={boot} />,
  },
  {
    id: 'ptt',
    name: 'Push-to-Talk',
    spec: 'Tactile switch · 1M-cycle rated',
    x: 61, y: 50, w: 9, h: 9, dx: 21, dy: 12, z: 30, label: 'bottom',
    range: [0.3, 0.56],
    render: (boot) => <Ptt boot={boot} />,
  },
]

const phases = [
  { title: 'Exploded blueprint', body: 'Eight engineered modules. Every one chosen for cost, heat, and a 10-year counter life.' },
  { title: 'Magnetic assembly', body: 'Each module glides home along its axis and snaps into the matte-black shell.' },
  { title: 'Live boot-up', body: 'Display on. LED synced. First bill printed — under three seconds from cold start.' },
]

export function HardwareAssembly() {
  const ref = useRef<HTMLElement>(null)
  const lenis = useLenis()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [phase, setPhase] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setPhase(v < 0.2 ? 0 : v < 0.58 ? 1 : 2)
  })

  const explode = useTransform(scrollYProgress, [0.14, 0.5], [1, 0])
  const boot = useTransform(scrollYProgress, [0.58, 0.68], [0, 1])
  const receiptY = useTransform(scrollYProgress, [0.68, 0.9], ['100%', '0%'])
  const shellScale = useTransform(explode, [0, 1], [1, 0.94])
  const glow = useTransform(boot, [0, 1], [0, 0.55])
  const bar = useTransform(scrollYProgress, [0.05, 0.92], [0, 1])

  function jump(to: 'end' | 'start') {
    const el = ref.current
    if (!el) return
    const top =
      to === 'end'
        ? el.offsetTop + el.offsetHeight - window.innerHeight
        : el.offsetTop
    if (lenis) lenis.scrollTo(top, { duration: to === 'end' ? 3.2 : 1.6 })
    else window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <section id="hardware" ref={ref} className="relative h-[420vh]" aria-label="Smart Counter V1 hardware assembly">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden px-4 pb-6 pt-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>Smart Counter V1 · Hardware</SectionLabel>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.05] tracking-tighter text-balance md:text-5xl">
              Engineered part by part.
            </h2>
          </div>
          <div className="flex items-start gap-3 md:max-w-sm md:flex-col md:items-end md:gap-2 md:text-right">
            <motion.p
              key={phase}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-primary"
            >
              {`Phase ${phase + 1}/3 · ${phases[phase].title}`}
            </motion.p>
            <motion.p
              key={`b${phase}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="hidden text-sm leading-relaxed text-muted-foreground md:block"
            >
              {phases[phase].body}
            </motion.p>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center py-4">
          <div
            className="@container relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-card"
            style={{ width: 'min(100%, calc((100svh - 260px) * 1.333))' }}
          >
            <div className="blueprint pointer-events-none absolute inset-0" aria-hidden />
            <motion.div
              className="pointer-events-none absolute inset-0"
              style={{
                opacity: glow,
                background:
                  'radial-gradient(45% 40% at 50% 55%, color-mix(in oklab, var(--cash) 22%, transparent), transparent 70%)',
              }}
              aria-hidden
            />

            <AxisLines explode={explode} />

            <motion.div
              className="absolute"
              style={{
                left: cq(22), top: cq(26), width: cq(56), height: cq(38), zIndex: 20, scale: shellScale,
              }}
            >
              <Shell />
              <Callout explode={explode} side="bottom" name="Custom Enclosure" spec="Matte-black PC/ABS · IP42 dust-sealed" />
            </motion.div>

            <div
              className="absolute overflow-hidden"
              style={{ left: cq(37), top: cq(0), width: cq(26), height: cq(16), zIndex: 24 }}
              aria-hidden
            >
              <motion.div style={{ y: receiptY }} className="absolute inset-x-0 bottom-0 top-0">
                <Receipt />
              </motion.div>
            </div>

            {parts.map((p) => (
              <AssemblyPart key={p.id} part={p} progress={scrollYProgress} boot={boot} />
            ))}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-between p-[2.2cqw] font-mono text-[max(9px,1.3cqw)] uppercase tracking-[0.2em] text-muted-foreground">
              <span>SC-V1 · Rev A</span>
              <span>Scale 1:2</span>
            </div>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-6xl items-center gap-4">
          <div className="h-px flex-1 bg-border">
            <motion.div className="h-px origin-left bg-primary" style={{ scaleX: bar }} />
          </div>
          {phase < 2 ? (
            <button
              type="button"
              onClick={() => jump('end')}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              <Zap className="size-4" aria-hidden />
              Assemble V1
            </button>
          ) : (
            <button
              type="button"
              onClick={() => jump('start')}
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-secondary"
            >
              <RotateCcw className="size-4" aria-hidden />
              Explode again
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

function AssemblyPart({
  part: p,
  progress,
  boot,
}: {
  part: Part
  progress: MotionValue<number>
  boot: MotionValue<number>
}) {
  const k = useTransform(progress, p.range, [1, 0])
  const x = useTransform(k, (v) => cq(v * p.dx))
  const y = useTransform(k, (v) => cq(v * p.dy))
  const internalOpacity = useTransform(k, [0, 0.18], [0, 1])
  const scale = useTransform(k, [0, 0.18, 1], [0.85, 1, 1])

  return (
    <motion.div
      className="absolute"
      style={{
        left: cq(p.x),
        top: cq(p.y),
        width: cq(p.w),
        height: cq(p.h),
        zIndex: p.z,
        x,
        y,
        opacity: p.internal ? internalOpacity : 1,
        scale: p.internal ? scale : 1,
      }}
    >
      {p.render(boot)}
      <Callout explode={k} side={p.label} name={p.name} spec={p.spec} />
    </motion.div>
  )
}

function Callout({
  explode,
  side,
  name,
  spec,
}: {
  explode: MotionValue<number>
  side: LabelSide
  name: string
  spec: string
}) {
  const opacity = useTransform(explode, [0.55, 0.9], [0, 1])
  const pos: Record<LabelSide, string> = {
    top: 'bottom-full left-0 mb-[1.2cqw] items-start',
    bottom: 'top-full left-0 mt-[1.2cqw] items-start',
    left: 'right-full top-0 mr-[1.2cqw] items-end text-right',
    right: 'left-full top-0 ml-[1.2cqw] items-start',
  }
  return (
    <motion.div
      style={{ opacity }}
      className={cn('pointer-events-none absolute hidden w-max max-w-[24cqw] flex-col gap-[0.3cqw] sm:flex', pos[side])}
    >
      <span className="flex items-center gap-[0.6cqw] font-mono text-[max(9px,1.25cqw)] uppercase tracking-[0.15em] text-primary">
        <span className="size-[0.8cqw] rounded-full bg-primary" />
        {name}
      </span>
      <span className="font-mono text-[max(8px,1.1cqw)] leading-snug text-muted-foreground">{spec}</span>
    </motion.div>
  )
}

function AxisLines({ explode }: { explode: MotionValue<number> }) {
  const opacity = useTransform(explode, [0.1, 0.7], [0, 0.9])
  return (
    <motion.svg
      viewBox="0 0 100 75"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 size-full"
      style={{ opacity }}
      aria-hidden
    >
      {parts.map((p) => {
        const cx = p.x + p.w / 2
        const cy = p.y + p.h / 2
        return (
          <line
            key={p.id}
            x1={cx + p.dx}
            y1={cy + p.dy}
            x2={cx}
            y2={cy}
            stroke="var(--primary)"
            strokeWidth="0.15"
            strokeDasharray="0.8 0.8"
            vectorEffect="non-scaling-stroke"
            strokeOpacity="0.7"
          />
        )
      })}
    </motion.svg>
  )
}

function Shell() {
  return (
    <div className="relative size-full rounded-[3.2cqw] border border-foreground/10 bg-[linear-gradient(180deg,#17181e,#0b0c10)] shadow-[0_4cqw_8cqw_-2cqw_rgba(0,0,0,0.8)]">
      <span className="absolute inset-x-[3cqw] top-0 h-px bg-foreground/20" />
      <span className="absolute left-[25.5cqw] top-[2cqw] size-[0.9cqw] rounded-full bg-background ring-1 ring-foreground/10" />
      <span
        className="absolute rounded-[1.4cqw]"
        style={{
          left: cq(36), top: cq(5), width: cq(15), height: cq(15),
          backgroundImage: 'radial-gradient(circle, rgba(244,245,247,0.22) 0.35cqw, transparent 0.45cqw)',
          backgroundSize: '1.5cqw 1.5cqw',
        }}
      />
      <span className="absolute bottom-[2cqw] right-[3cqw] font-mono text-[max(7px,1cqw)] uppercase tracking-[0.3em] text-foreground/25">
        Smart Counter
      </span>
    </div>
  )
}

function Printer() {
  return (
    <div className="relative size-full rounded-t-[2.4cqw] rounded-b-[0.6cqw] border border-foreground/10 bg-[linear-gradient(180deg,#22232a,#121318)]">
      <span className="absolute inset-x-[7cqw] top-[1.4cqw] h-[0.7cqw] rounded-full bg-background" />
      <span className="absolute bottom-[1.6cqw] left-[2.4cqw] font-mono text-[max(7px,1cqw)] uppercase tracking-[0.25em] text-foreground/35">
        58mm Thermal
      </span>
      <span className="absolute bottom-[1.6cqw] right-[2.4cqw] h-[1cqw] w-[4cqw] rounded-full border border-foreground/15" />
    </div>
  )
}

function Screen({ boot }: { boot: MotionValue<number> }) {
  const on = useTransform(boot, [0, 1], [0, 1])
  return (
    <div className="relative size-full rounded-[1.6cqw] border border-foreground/10 bg-[#07080b] p-[1.2cqw]">
      <div className="relative size-full overflow-hidden rounded-[0.8cqw] bg-[#050507]">
        <motion.div
          style={{ opacity: on }}
          className="absolute inset-0 flex flex-col justify-between bg-[linear-gradient(160deg,#0d1a3a,#050507)] p-[1.4cqw] font-mono"
        >
          <div className="flex items-center justify-between text-[max(6px,0.95cqw)] uppercase tracking-[0.15em] text-foreground/60">
            <span>Khata</span>
            <span className="text-cash">Synced</span>
          </div>
          <div>
            <p className="text-[max(6px,0.95cqw)] text-foreground/60">Bill #0427</p>
            <p className="text-[max(11px,2.6cqw)] font-medium leading-none text-foreground">Rs 1,240</p>
          </div>
          <div className="flex h-[2cqw] items-end gap-[0.35cqw]">
            {[40, 70, 55, 90, 65, 100, 75, 45].map((h, i) => (
              <span key={i} className="flex-1 rounded-sm bg-primary" style={{ height: `${h}%` }} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function Leds({ boot }: { boot: MotionValue<number> }) {
  const shadow = useTransform(boot, [0, 1], ['0 0 0 0 rgba(16,185,129,0)', '0 0 1.6cqw 0.4cqw rgba(16,185,129,0.85)'])
  const bg = useTransform(boot, [0, 1], ['#1a3a2e', '#10b981'])
  return (
    <div className="flex size-full items-center gap-[1.2cqw] rounded-full border border-foreground/10 bg-background/80 px-[1.2cqw]">
      <span className="size-[1.6cqw] rounded-full bg-amber/30" />
      <motion.span
        className="size-[1.6cqw] rounded-full"
        style={{ backgroundColor: bg, boxShadow: shadow }}
        animate={{ opacity: [1, 0.55, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <span className="font-mono text-[max(6px,0.9cqw)] uppercase tracking-[0.15em] text-foreground/40">LIS · SYN</span>
    </div>
  )
}

function Ptt({ boot }: { boot: MotionValue<number> }) {
  const ring = useTransform(boot, [0, 1], ['rgba(47,107,255,0)', 'rgba(47,107,255,0.9)'])
  return (
    <motion.div
      className="flex size-full items-center justify-center rounded-full border-[0.5cqw] bg-[radial-gradient(circle_at_35%_30%,#f4f5f7,#9a9eab)]"
      style={{ borderColor: ring }}
    >
      <span className="font-mono text-[max(7px,1.2cqw)] font-bold tracking-[0.1em] text-background">PTT</span>
    </motion.div>
  )
}

function Pcb({ chip, pins, hole }: { chip: string; pins?: boolean; hole?: boolean }) {
  return (
    <div className="relative flex size-full items-center justify-center rounded-[0.6cqw] border border-cash/40 bg-[#0b1712]">
      <span
        className="absolute inset-[0.5cqw] rounded-[0.3cqw] opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(16,185,129,0.35) 1px, transparent 1px), linear-gradient(0deg, rgba(16,185,129,0.2) 1px, transparent 1px)',
          backgroundSize: '1.6cqw 1.6cqw',
        }}
      />
      {pins && (
        <>
          <span className="absolute inset-x-[1cqw] top-[0.3cqw] h-[0.6cqw] bg-[repeating-linear-gradient(90deg,#c9a24a_0_0.4cqw,transparent_0.4cqw_0.9cqw)]" />
          <span className="absolute inset-x-[1cqw] bottom-[0.3cqw] h-[0.6cqw] bg-[repeating-linear-gradient(90deg,#c9a24a_0_0.4cqw,transparent_0.4cqw_0.9cqw)]" />
        </>
      )}
      {hole && <span className="absolute right-[0.6cqw] top-[0.6cqw] size-[1cqw] rounded-full bg-background ring-1 ring-cash/50" />}
      <span className="relative rounded-[0.3cqw] border border-foreground/10 bg-[#0a0a0d] px-[0.8cqw] py-[0.5cqw] font-mono text-[max(6px,1cqw)] text-foreground/70">
        {chip}
      </span>
    </div>
  )
}

function Speaker() {
  return (
    <div className="flex size-full items-center justify-center rounded-full border border-foreground/15 bg-[radial-gradient(circle,#2a2c34_0%,#121318_45%,#1c1d23_46%,#0b0c10_70%)]">
      <span className="size-[35%] rounded-full bg-[radial-gradient(circle_at_40%_35%,#3a3c46,#101116)] ring-1 ring-foreground/10" />
    </div>
  )
}

function Receipt() {
  return (
    <div className="mx-auto flex h-full w-[84%] flex-col gap-[0.5cqw] bg-foreground px-[1.4cqw] py-[1.2cqw] font-mono text-[max(5px,0.9cqw)] leading-tight text-background [clip-path:polygon(0_6%,4%_0,8%_6%,12%_0,16%_6%,20%_0,24%_6%,28%_0,32%_6%,36%_0,40%_6%,44%_0,48%_6%,52%_0,56%_6%,60%_0,64%_6%,68%_0,72%_6%,76%_0,80%_6%,84%_0,88%_6%,92%_0,96%_6%,100%_0,100%_100%,0_100%)]">
      <p className="pt-[0.6cqw] text-center font-bold tracking-[0.2em]">SHRESTHA KIRANA</p>
      <p className="flex justify-between"><span>Chini 2kg</span><span>240</span></p>
      <p className="flex justify-between"><span>Tel 1L</span><span>320</span></p>
      <p className="flex justify-between"><span>Wai Wai ×10</span><span>250</span></p>
      <p className="flex justify-between border-t border-dashed border-background/40 pt-[0.4cqw] font-bold"><span>TOTAL</span><span>Rs 810</span></p>
    </div>
  )
}
