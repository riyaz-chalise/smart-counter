'use client'

import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import { useEffect, useRef, type ReactNode, type MouseEvent } from 'react'
import { cn } from '@/lib/utils'

export const ease = [0.16, 1, 0.3, 1] as const

export function Reveal({
  children,
  delay = 0,
  className,
  y = 28,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
      <span className="size-1.5 rounded-full bg-primary" aria-hidden />
      {children}
    </span>
  )
}

export function Counter({
  to,
  prefix = '',
  suffix = '',
  decimals = 0,
  className,
}: {
  to: number
  prefix?: string
  suffix?: string
  decimals?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const value = useMotionValue(0)
  const display = useTransform(value, (v) =>
    `${prefix}${v.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`,
  )

  useEffect(() => {
    if (!inView) return
    const controls = animate(value, to, { duration: 1.8, ease })
    return () => controls.stop()
  }, [inView, to, value])

  return (
    <motion.span ref={ref} className={cn('font-mono tabular-nums', className)}>
      {display}
    </motion.span>
  )
}

export function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  function onMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }
  return (
    <div
      onMouseMove={onMove}
      className={cn(
        'spotlight glass overflow-hidden rounded-3xl transition-colors duration-300 hover:border-foreground/15',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function Waveform({
  active = true,
  bars = 28,
  className,
}: {
  active?: boolean
  bars?: number
  className?: string
}) {
  return (
    <div className={cn('flex h-10 items-center gap-[3px]', className)} aria-hidden>
      {Array.from({ length: bars }).map((_, i) => {
        const center = 1 - Math.abs(i - bars / 2) / (bars / 2)
        return (
          <span
            key={i}
            className="w-[3px] origin-center rounded-full bg-primary"
            style={{
              height: `${30 + center * 70}%`,
              animation: active
                ? `wave ${0.7 + ((i * 37) % 10) / 14}s ease-in-out ${(i % 7) * 0.08}s infinite`
                : 'none',
              transform: active ? undefined : 'scaleY(0.15)',
              opacity: 0.45 + center * 0.55,
              transition: 'transform 400ms ease',
            }}
          />
        )
      })}
    </div>
  )
}
