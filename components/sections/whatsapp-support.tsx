'use client'

import { WhatsAppLink } from '@/components/whatsapp-link'
import { Clock3, MessageSquareMore, ShieldCheck, Sparkles } from 'lucide-react'

const quickMessages = [
  {
    emoji: '💔',
    text: 'I want to talk about relationship pain',
    message: 'Hi, I need guidance regarding a relationship issue.',
  },
  {
    emoji: '😔',
    text: 'I feel emotionally stuck or lost',
    message: 'Hi, I feel emotionally stuck and would like guidance.',
  },
  {
    emoji: '🌀',
    text: 'I\'m confused about my life direction',
    message: 'Hi, I feel lost in life and would like clarity.',
  },
  {
    emoji: '⚖️',
    text: 'I\'m struggling with work and values',
    message: 'Hi, I am going through work-related stress and integrity conflict.',
  },
]

export function WhatsAppSupportSection() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:py-36">
      <div className="absolute inset-0 pointer-events-none opacity-60">
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="section-shell relative">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[2.25rem] border border-border/70 bg-[linear-gradient(180deg,rgba(255,251,246,0.96),rgba(244,236,227,0.96))] shadow-[0_30px_100px_-45px_rgba(44,24,8,0.42)]">
          <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-7 p-6 sm:p-10 lg:p-12">
              <div className="space-y-4">
                <span className="eyebrow">Direct contact</span>
                <h2 className="display-serif max-w-2xl text-4xl font-semibold leading-[0.95] text-foreground sm:text-5xl lg:text-6xl">
                  You do not need perfect wording to begin.
                </h2>
                <p className="max-w-xl text-base leading-7 text-foreground/72 sm:text-lg sm:leading-8">
                  A short message is enough. The experience is designed so the first step feels clean, private, and easy to take on mobile.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <WhatsAppLink
                  message="Hi"
                  className="h-14 px-7 text-base font-semibold"
                >
                  Chat on WhatsApp
                </WhatsAppLink>
                <div className="surface flex h-14 items-center gap-3 rounded-full px-5 text-sm text-foreground/70">
                  <ShieldCheck className="size-4 text-primary" />
                  Private first contact
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {quickMessages.map((msg) => (
                  <WhatsAppLink
                    key={msg.text}
                    message={msg.message}
                    className="group surface rounded-[1.4rem] border border-border/70 p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary/30"
                  >
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      Suggested opening
                    </p>
                    <p className="mt-3 text-base leading-6 text-foreground/80 group-hover:text-foreground">
                      {msg.text}
                    </p>
                  </WhatsAppLink>
                ))}
              </div>
            </div>

            <div className="border-t border-border/70 bg-[linear-gradient(180deg,rgba(43,61,50,0.98),rgba(66,87,72,0.94))] p-6 text-primary-foreground sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-foreground/60">
                    What to expect
                  </p>
                  <p className="text-sm text-primary-foreground/75">Structured, private, one-to-one.</p>
                </div>
                <Sparkles className="size-5 text-accent" />
              </div>

              <div className="mt-8 space-y-3">
                {[
                  { icon: ShieldCheck, title: 'Private by default', text: 'The tone stays calm and the space stays one-to-one.' },
                  { icon: MessageSquareMore, title: 'A real reply', text: 'No generic flow. Your first message gets read as context.' },
                  { icon: Clock3, title: 'Low-friction entry', text: 'A short “Hi” is enough to begin when you are ready.' },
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

              <p className="mt-8 text-sm leading-6 text-primary-foreground/68">
                If you are not sure how to begin, send the shortest version of the truth you can manage.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
