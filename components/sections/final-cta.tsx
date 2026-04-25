'use client'

import { WhatsAppLink } from '@/components/whatsapp-link'

export function FinalCTASection() {
  return (
    <section className="relative overflow-hidden px-4 py-16 sm:py-24">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl rounded-[2.25rem] border border-border/50 bg-gradient-to-br from-primary/95 to-primary/90 p-8 text-primary-foreground space-y-8 fade-up">
          <div className="space-y-4">
            <h2 className="display-serif max-w-2xl text-4xl font-semibold leading-[0.95] sm:text-5xl">
              Begin now.
            </h2>
            <p className="max-w-xl text-base leading-7 text-primary-foreground/80 sm:text-lg">
              One message starts everything. No perfect wording needed. Send it when you&apos;re ready.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center fade-up-delay-1">
            <WhatsAppLink
              message="Hi, I would like to begin with a private conversation."
              className="h-14 px-7 text-base font-semibold bg-white text-primary hover:bg-white/90"
            >
              Begin on WhatsApp
            </WhatsAppLink>
            <p className="text-sm text-primary-foreground/70">
              Private. One-to-one. 24-hour response.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
