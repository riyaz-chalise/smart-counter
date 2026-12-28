'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const bars = [
  { x: 13, h: 3 },
  { x: 16, h: 7 },
  { x: 19, h: 10 },
  { x: 22, h: 6 },
  { x: 25, h: 3.5 },
]

export function LogoMark({
  size = 36,
  animated = false,
  className,
}: {
  size?: number
  animated?: boolean
  className?: string
}) {
  const ease = [0.16, 1, 0.3, 1] as const
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={cn('shrink-0', className)}
      aria-hidden
    >
      <motion.rect
        width="40"
        height="40"
        rx="11"
        className="fill-primary"
        initial={animated ? { scale: 0.4, opacity: 0 } : false}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease }}
        style={{ transformOrigin: '20px 20px' }}
      />
      <motion.rect
        x="13.5"
        y="6.5"
        width="13"
        height="11"
        rx="1.5"
        className="fill-foreground"
        initial={animated ? { y: 9 } : false}
        animate={{ y: 6.5 }}
        transition={{ duration: 0.7, delay: 1.0, ease }}
      />
      <motion.rect
        x="8.5"
        y="13.5"
        width="23"
        height="19"
        rx="4.5"
        className="fill-primary stroke-foreground"
        strokeWidth="2.4"
        initial={animated ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease: 'easeInOut' }}
      />
      {bars.map((b, i) => (
        <motion.rect
          key={b.x}
          x={b.x}
          width="2"
          rx="1"
          className="fill-foreground"
          initial={animated ? { height: 0.5, y: 21.75 } : false}
          animate={
            animated
              ? { height: [0.5, b.h, b.h * 0.55, b.h], y: [21.75, 22 - b.h / 2, 22 - b.h * 0.275, 22 - b.h / 2] }
              : { height: b.h, y: 22 - b.h / 2 }
          }
          transition={{ duration: 0.9, delay: 0.7 + i * 0.06, ease }}
        />
      ))}
      <motion.circle
        cx="27.5"
        cy="28.5"
        r="1.4"
        className="fill-cash"
        initial={animated ? { opacity: 0, scale: 0 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 1.25, ease }}
        style={{ transformOrigin: '27.5px 28.5px' }}
      />
    </svg>
  )
}

export function Logo({
  className,
  size = 36,
  showTagline = false,
}: {
  className?: string
  size?: number
  showTagline?: boolean
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark size={size} />
      <span className="flex flex-col leading-none">
        <span className="text-base font-extrabold tracking-tight">
          Smart <span className="text-primary">Counter</span>
        </span>
        {showTagline && (
          <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Speak · Sell · Grow
          </span>
        )}
      </span>
    </span>
  )
}
