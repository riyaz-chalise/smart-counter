import { BookOpen, Keyboard, Mic, Zap } from 'lucide-react'
import { Counter, Reveal, SectionLabel, SpotlightCard } from './motion-helpers'

const stats = [
  {
    value: 923,
    suffix: 'K+',
    label: 'business establishments in Nepal',
    note: 'National Economic Census 2018',
  },
  {
    value: 0,
    suffix: '',
    label: 'keystrokes needed to log a sale, a credit or a stock update',
    note: 'Smart Counter Voice OS',
  },
  {
    value: 12,
    suffix: 'M+',
    label: 'kirana & small retail outlets across South Asia',
    note: 'Industry estimates, India + Nepal + Bangladesh',
  },
]

export function ProblemSection() {
  return (
    <section id="product" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel>The problem</SectionLabel>
          <h2 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tighter text-balance md:text-6xl">
            The world&apos;s busiest counters still run on a{' '}
            <span className="text-muted-foreground">torn notebook.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <SpotlightCard className="h-full p-7">
                <Counter to={s.value} suffix={s.suffix} className="text-5xl font-semibold md:text-6xl" />
                <p className="mt-4 text-lg leading-snug">{s.label}</p>
                <p className="mt-3 font-mono text-xs text-muted-foreground">{s.note}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Reveal>
            <SpotlightCard className="h-full p-7 md:p-9">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Today
              </p>
              <ul className="mt-6 flex flex-col gap-5">
                <Row icon={BookOpen} title="Udharo leaks quietly">
                  Credit is written in pencil, forgotten, disputed. Shops lose real money every month
                  to dues nobody can prove.
                </Row>
                <Row icon={Keyboard} title="POS software assumes a typist">
                  Existing tools demand menus, SKUs and English. Owners serving a queue have no
                  free hands — so the software is abandoned in a week.
                </Row>
              </ul>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.1}>
            <SpotlightCard className="h-full border-primary/30 p-7 md:p-9">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                With Smart Counter
              </p>
              <ul className="mt-6 flex flex-col gap-5">
                <Row icon={Mic} title="Voice is the interface" accent>
                  Shopkeepers already talk all day. We turn that talk into structured books — in the
                  Nepali-English mix they actually speak.
                </Row>
                <Row icon={Zap} title="Hardware removes the friction" accent>
                  One affordable terminal that prints, scans and survives load-shedding. Set up in
                  ten minutes, no laptop, no IT.
                </Row>
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Row({
  icon: Icon,
  title,
  children,
  accent,
}: {
  icon: typeof Mic
  title: string
  children: React.ReactNode
  accent?: boolean
}) {
  return (
    <li className="flex gap-4">
      <span
        className={
          accent
            ? 'flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary'
            : 'flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-muted-foreground'
        }
      >
        <Icon className="size-5" aria-hidden />
      </span>
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-1 leading-relaxed text-muted-foreground">{children}</p>
      </div>
    </li>
  )
}
