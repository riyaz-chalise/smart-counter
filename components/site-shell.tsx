'use client'

import { useState, type ReactNode } from 'react'
import { Hero } from './hero'
import { IntroSequence } from './intro-sequence'
import { Navbar } from './navbar'
import { SmoothScroll } from './smooth-scroll'

export function SiteShell({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)

  return (
    <SmoothScroll>
      {!ready && <IntroSequence onComplete={() => setReady(true)} />}
      <Navbar visible={ready} />
      <main>
        <Hero ready={ready} />
        {children}
      </main>
    </SmoothScroll>
  )
}
