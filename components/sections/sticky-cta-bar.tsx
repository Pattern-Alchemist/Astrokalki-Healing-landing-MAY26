'use client'

import { useState, useEffect } from 'react'
import { X, ShieldCheck } from 'lucide-react'
import { WhatsAppLink } from '@/components/whatsapp-link'

export function StickyCTABar() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA after scrolling 500px
      setIsVisible(window.scrollY > 500)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="mx-auto max-w-6xl rounded-[1.6rem] border border-border/70 bg-[linear-gradient(180deg,rgba(47,67,55,0.98),rgba(35,48,40,0.98))] shadow-[0_30px_90px_-50px_rgba(20,30,25,0.9)] backdrop-blur">
        <div className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="space-y-1">
            <p className="text-base font-semibold text-primary-foreground sm:text-lg">
              Ready to talk?
            </p>
            <p className="hidden text-sm text-primary-foreground/72 sm:flex sm:items-center sm:gap-2">
              <ShieldCheck className="size-4 text-accent" />
              No pressure. Just the first message.
            </p>
          </div>

          <div className="flex w-full gap-3 sm:w-auto sm:flex-shrink-0">
            <WhatsAppLink
              message="Hi, I would like to talk about what I'm going through."
              className="h-12 flex-1 px-6 text-base font-semibold sm:flex-none"
            >
              Chat on WhatsApp
            </WhatsAppLink>
            <button
              onClick={() => setIsVisible(false)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-primary-foreground/80 transition-colors hover:bg-white/[0.12]"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
