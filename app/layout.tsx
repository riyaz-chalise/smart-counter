import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Smart Counter — The Voice-First Operating System for Retail',
  description:
    'Smart Counter is an AI-native, voice-first POS and business OS for kirana stores, restaurants and hotels in Nepal. Speak in Nepali or English — udharo, inventory and profit update instantly.',
  generator: 'v0.app',
  openGraph: {
    title: 'Smart Counter — Speak. Sell. Grow.',
    description:
      'The voice-first POS and modular smart terminal built for South Asian retail.',
    images: ['/images/terminal-hero.png'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#050507',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrains.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
