'use client'

import { Check, Copy, Mail, MessageCircle, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import { Counter, Reveal, SectionLabel, SpotlightCard } from './motion-helpers'
import { InquiryModal } from './inquiry-modal'

export const FOUNDER = {
  name: 'Riyaz',
  phoneDisplay: '+977 9803800080',
  phoneTel: '+9779803800080',
  whatsapp: '9779803800080',
  email: 'founderriyaz@gmail.com',
}

const pillars = [
  {
    title: 'Hardware + SaaS',
    body: 'Terminal sold near cost to win the counter. Recurring revenue from the Voice OS subscription and add-on modules.',
  },
  {
    title: 'Payments & credit take-rate',
    body: 'QR payments and, later, working-capital lending on top of the most accurate small-business ledger in the region.',
  },
  {
    title: 'Street-level distribution',
    body: 'Shop-to-shop referrals and distributor partnerships. One converted street converts the next.',
  },
]

export function InvestorRelations() {
  const [copied, setCopied] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(FOUNDER.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${FOUNDER.email}`
    }
  }

  return (
    <section id="investors" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel>Investor relations</SectionLabel>
          <h2 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tighter text-balance md:text-6xl">
            The counter is the wedge. <span className="text-primary">The network is the company.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Reveal>
            <SpotlightCard className="h-full p-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">TAM · South Asia (est.)</p>
              <Counter to={12} prefix="$" suffix="B+" className="mt-4 block text-5xl font-semibold" />
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Retail software, payments and SME credit for 12M+ offline outlets.
              </p>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.08}>
            <SpotlightCard className="h-full p-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">SAM · Nepal</p>
              <Counter to={923} suffix="K" className="mt-4 block text-5xl font-semibold" />
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Business establishments, overwhelmingly micro and small, almost all undigitized.
              </p>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.16}>
            <SpotlightCard className="h-full p-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Revenue model</p>
              <p className="mt-4 text-5xl font-semibold">
                <span className="font-mono">3</span>
                <span className="ml-2 text-2xl text-muted-foreground">engines</span>
              </p>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Hardware margin, subscription ARR, and transaction take-rate.
              </p>
            </SpotlightCard>
          </Reveal>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div className="glass flex h-full flex-col gap-6 rounded-3xl p-7 md:p-9">
              {pillars.map((p) => (
                <div key={p.title} className="border-b border-border pb-6 last:border-0 last:pb-0">
                  <p className="text-lg font-semibold">{p.title}</p>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative h-full overflow-hidden rounded-3xl border border-primary/40 bg-card p-7 md:p-9">
              <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" aria-hidden />
              <div className="relative">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                  Direct founder line
                </p>
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-balance md:text-3xl">
                  For investment &amp; strategic talks
                </h3>
                <p className="mt-2 text-muted-foreground">
                  No gatekeepers. Reach {FOUNDER.name}, Founder &amp; CEO, directly.
                </p>

                <div className="mt-7 flex flex-col gap-3">
                  <ContactRow
                    icon={Phone}
                    label="Phone"
                    value={FOUNDER.phoneDisplay}
                    href={`tel:${FOUNDER.phoneTel}`}
                  />
                  <ContactRow
                    icon={MessageCircle}
                    label="WhatsApp"
                    value={FOUNDER.phoneDisplay}
                    href={`https://wa.me/${FOUNDER.whatsapp}?text=${encodeURIComponent('Hi Riyaz, I would like to discuss investing in Smart Counter.')}`}
                    external
                  />
                  <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/60 p-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary">
                      <Mail className="size-4" aria-hidden />
                    </span>
                    <a href={`mailto:${FOUNDER.email}`} className="min-w-0 flex-1">
                      <span className="block text-xs text-muted-foreground">Email</span>
                      <span className="block truncate font-mono text-sm hover:text-primary">{FOUNDER.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-3 py-2 text-xs transition-colors hover:bg-secondary"
                      aria-label="Copy email address"
                    >
                      {copied ? <Check className="size-3.5 text-cash" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
                      <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
                >
                  <Send className="size-4" aria-hidden />
                  Send a quick inquiry
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <InquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  )
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: typeof Phone
  label: string
  value: string
  href: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group flex items-center gap-3 rounded-2xl border border-border bg-background/60 p-3 transition-colors hover:border-primary/50"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="size-4" aria-hidden />
      </span>
      <span>
        <span className="block text-xs text-muted-foreground">{label}</span>
        <span className="block font-mono text-sm">{value}</span>
      </span>
    </a>
  )
}
