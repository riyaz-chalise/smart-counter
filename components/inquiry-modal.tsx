'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Mail, MessageCircle, X } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { ease } from './motion-helpers'

const FOUNDER_EMAIL = 'founderriyaz@gmail.com'
const FOUNDER_WHATSAPP = '9779803800080'

export function InquiryModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const titleId = useId()
  const firstField = useRef<HTMLInputElement>(null)
  const [name, setName] = useState('')
  const [fund, setFund] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const t = setTimeout(() => firstField.current?.focus(), 50)
    return () => {
      window.removeEventListener('keydown', onKey)
      clearTimeout(t)
    }
  }, [open, onClose])

  function compose() {
    return `Hi Riyaz,\n\nName: ${name.trim()}\nFund / Company: ${fund.trim()}\n\n${message.trim()}`
  }

  function validate() {
    if (!name.trim() || !fund.trim() || message.trim().length < 10) {
      setError('Please add your name, fund or company, and a short message.')
      return false
    }
    setError('')
    return true
  }

  function sendEmail(e: FormEvent) {
    e.preventDefault()
    if (!validate()) return
    const subject = encodeURIComponent(`Smart Counter investment inquiry — ${fund.trim()}`)
    window.location.href = `mailto:${FOUNDER_EMAIL}?subject=${subject}&body=${encodeURIComponent(compose())}`
  }

  function sendWhatsApp() {
    if (!validate()) return
    window.open(
      `https://wa.me/${FOUNDER_WHATSAPP}?text=${encodeURIComponent(compose())}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  const field =
    'w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none'

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-background/70 p-4 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="glass w-full max-w-lg rounded-3xl p-6 md:p-8"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.45, ease }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 id={titleId} className="text-2xl font-bold tracking-tight">
                  Investor inquiry
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Goes straight to Riyaz — no gatekeepers.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex size-9 items-center justify-center rounded-full hover:bg-secondary"
                aria-label="Close inquiry form"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={sendEmail} className="mt-6 flex flex-col gap-4" noValidate>
              <label className="flex flex-col gap-1.5 text-sm">
                Your name
                <input
                  ref={firstField}
                  className={field}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  autoComplete="name"
                  required
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm">
                Fund / company
                <input
                  className={field}
                  value={fund}
                  onChange={(e) => setFund(e.target.value)}
                  maxLength={120}
                  autoComplete="organization"
                  required
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm">
                Message
                <textarea
                  className={`${field} min-h-28 resize-y`}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={1500}
                  placeholder="Stage, check size, or the partnership you have in mind"
                  required
                />
              </label>
              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground"
                >
                  <Mail className="size-4" aria-hidden /> Send via email
                </button>
                <button
                  type="button"
                  onClick={sendWhatsApp}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border px-5 py-3 font-semibold hover:bg-secondary"
                >
                  <MessageCircle className="size-4" aria-hidden /> Send via WhatsApp
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
