'use client'

import { WhatsAppLink } from '@/components/whatsapp-link'
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react'

export function FinalCTASection() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:py-36">
      <div className="absolute inset-0 pointer-events-none opacity-80">
        <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(57,85,67,0.12),transparent)]" />
        <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-accent/12 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="section-shell relative">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[2.25rem] border border-border/70 bg-[linear-gradient(180deg,rgba(49,67,55,0.98),rgba(35,48,40,0.98))] shadow-[0_35px_120px_-55px_rgba(20,30,25,0.9)]">
          <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-7 p-7 text-primary-foreground sm:p-10 lg:p-12">
              <div className="space-y-4">
                <span className="eyebrow text-primary-foreground/65">Final invitation</span>
                <h2 className="display-serif max-w-2xl text-4xl font-semibold leading-[0.95] sm:text-5xl lg:text-6xl">
                  One message is enough to begin.
                </h2>
                <p className="max-w-xl text-base leading-7 text-primary-foreground/74 sm:text-lg sm:leading-8">
                  You do not need the perfect wording. The page should make the first step feel calm, private, and obvious.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <WhatsAppLink
                  message="Hi, I would like to begin with a private conversation."
                  className="h-14 px-7 text-base font-semibold"
                >
                  Talk privately on WhatsApp
                </WhatsAppLink>
                <div className="surface flex h-14 items-center gap-3 rounded-full border-white/10 bg-white/[0.06] px-5 text-sm text-primary-foreground/75">
                  <ArrowRight className="size-4 text-accent" />
                  The first step stays simple
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  'No long setup',
                  'No public posting',
                  'A private response',
                ].map((item) => (
                  <div key={item} className="rounded-[1.4rem] border border-white/10 bg-white/[0.07] px-4 py-4 text-sm text-primary-foreground/76">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 bg-white/5 p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
              <div className="flex items-center gap-3">
                <Sparkles className="size-5 text-accent" />
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-foreground/65">
                  What this page should leave behind
                </p>
              </div>

              <div className="mt-7 space-y-4">
                {[
                  { icon: ShieldCheck, title: 'Trust', text: 'The experience feels private and steady, not performative.' },
                  { icon: Sparkles, title: 'Clarity', text: 'Visitors know the next step without scanning for it.' },
                  { icon: ArrowRight, title: 'Momentum', text: 'One action is obvious, which reduces hesitation.' },
                ].map((item) => (
                  <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] px-4 py-4 backdrop-blur">
                    <div className="flex items-start gap-3">
                      <div className="rounded-full bg-white/10 p-2">
                        <item.icon className="size-4 text-accent" />
                      </div>
                      <div>
                        <p className="font-medium text-primary-foreground">{item.title}</p>
                        <p className="mt-1 text-sm leading-6 text-primary-foreground/72">{item.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
