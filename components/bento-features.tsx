import { Languages, ShieldCheck, WifiOff, QrCode, Users, Receipt } from 'lucide-react'
import { Counter, Reveal, SectionLabel, SpotlightCard, Waveform } from './motion-helpers'

export function BentoFeatures() {
  return (
    <section className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel>Everything at the counter</SectionLabel>
          <h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tighter text-balance md:text-6xl">
            Small shop. Enterprise-grade engine.
          </h2>
        </Reveal>

        <div className="mt-12 grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-4 md:grid-cols-6">
          <Reveal className="md:col-span-4">
            <SpotlightCard className="flex h-full flex-col justify-between p-7">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Languages className="size-5" aria-hidden />
                <span className="font-mono text-xs uppercase tracking-[0.2em]">Code-switch native</span>
              </div>
              <div>
                <Waveform bars={64} className="h-16 w-full" />
                <p className="mt-6 text-2xl font-bold tracking-tight md:text-3xl text-balance">
                  Understands “dui kilo chini ra ek packet milk” the first time.
                </p>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal className="md:col-span-2" delay={0.08}>
            <SpotlightCard className="flex h-full flex-col justify-between p-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Command to ledger
              </p>
              <div>
                <p className="font-mono text-6xl font-semibold text-cash">{'<1s'}</p>
                <p className="mt-2 text-muted-foreground">target voice-to-entry latency</p>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal className="md:col-span-2">
            <Tile icon={WifiOff} title="Offline-first">
              Sells through outages and bad signal. Syncs the second you are back.
            </Tile>
          </Reveal>
          <Reveal className="md:col-span-2" delay={0.06}>
            <Tile icon={QrCode} title="QR payments built in">
              Fonepay, eSewa and Khalti QR on the customer display — auto-matched to the bill.
            </Tile>
          </Reveal>
          <Reveal className="md:col-span-2" delay={0.12}>
            <Tile icon={Users} title="Staff, without the stress">
              Voice-ID per helper, shift cash-up, and an owner-only profit view.
            </Tile>
          </Reveal>

          <Reveal className="md:col-span-3">
            <Tile icon={ShieldCheck} title="Bank-grade records">
              Encrypted, timestamped, tamper-evident books — the foundation for credit scoring the
              shops that formal finance has never seen.
            </Tile>
          </Reveal>
          <Reveal className="md:col-span-3" delay={0.06}>
            <SpotlightCard className="flex h-full items-end justify-between gap-6 p-7">
              <div>
                <Receipt className="size-5 text-muted-foreground" aria-hidden />
                <p className="mt-4 text-xl font-semibold">Set up in minutes</p>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Unbox, plug in, say your shop&apos;s name.
                </p>
              </div>
              <Counter to={10} suffix=" min" className="shrink-0 text-5xl font-semibold" />
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Tile({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof WifiOff
  title: string
  children: React.ReactNode
}) {
  return (
    <SpotlightCard className="flex h-full flex-col justify-between p-7">
      <Icon className="size-5 text-muted-foreground" aria-hidden />
      <div>
        <p className="mt-6 text-xl font-semibold">{title}</p>
        <p className="mt-2 leading-relaxed text-muted-foreground">{children}</p>
      </div>
    </SpotlightCard>
  )
}
