import Image from 'next/image'
import { Reveal, SectionLabel } from './motion-helpers'

const roadmap = [
  {
    phase: 'Phase 1',
    title: 'Own the kirana counter',
    body: 'Voice khata + SC-1 terminal across Kathmandu Valley, then every major city in Nepal.',
    status: 'In progress',
  },
  {
    phase: 'Phase 2',
    title: 'Restaurants, hotels, chains',
    body: 'Table orders, kitchen tickets and multi-branch sync for hospitality operators.',
    status: '2027',
  },
  {
    phase: 'Phase 3',
    title: 'The neighborhood credit network',
    body: 'Verified ledgers become credit scores — working-capital loans and BNPL for shops and their customers.',
    status: '2028',
  },
  {
    phase: 'Phase 4',
    title: 'South Asian commerce rails',
    body: 'Distributor ordering, supply-chain intelligence and expansion into India and Bangladesh.',
    status: '2029+',
  },
]

export function FounderVision() {
  return (
    <section id="vision" className="px-4 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <SectionLabel>Founder &amp; vision</SectionLabel>
          <div className="relative mt-6 aspect-[4/5] overflow-hidden rounded-3xl border border-border">
            <Image
              src="/images/founder-riyaz.jpeg"
              alt="Riyaz, founder and CEO of Smart Counter"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-background/70 p-6 backdrop-blur-md">
              <p className="text-xl font-bold">Riyaz</p>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Founder &amp; CEO
              </p>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col justify-center">
          <Reveal>
            <blockquote className="text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl">
              “I grew up watching shopkeepers lose money to a notebook. Nobody built software
              for how they actually work — so I&apos;m building the operating system they deserve.”
            </blockquote>
            <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
              Riyaz is an execution-obsessed builder who designed Smart Counter from the counter
              up: sitting in shops, recording real conversations, and shipping weekly. The mission
              is simple — give every neighborhood shop in South Asia the tools of a modern retailer,
              and connect them into one commerce and credit network.
            </p>
          </Reveal>

          <ol className="mt-10 flex flex-col">
            {roadmap.map((r, i) => (
              <Reveal key={r.phase} delay={i * 0.08}>
                <li className="grid grid-cols-[auto_1fr] gap-5 border-t border-border py-5">
                  <span className="flex flex-col items-center pt-1">
                    <span
                      className={
                        i === 0
                          ? 'size-3 rounded-full bg-primary ring-4 ring-primary/20'
                          : 'size-3 rounded-full border border-muted-foreground'
                      }
                      aria-hidden
                    />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold">
                        <span className="mr-2 font-mono text-xs text-muted-foreground">{r.phase}</span>
                        {r.title}
                      </p>
                      <span className={i === 0 ? 'font-mono text-xs text-cash' : 'font-mono text-xs text-muted-foreground'}>
                        {r.status}
                      </span>
                    </div>
                    <p className="mt-1.5 leading-relaxed text-muted-foreground">{r.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
