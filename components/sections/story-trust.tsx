'use client'

import { WhatsAppLink } from '@/components/whatsapp-link'
import { Quote, Sparkles, ShieldCheck, Leaf } from 'lucide-react'

const milestones = [
  { value: '12+ years', label: 'of private client work' },
  { value: '1:1 only', label: 'no public broadcasts' },
  { value: 'Quiet tone', label: 'no pressure, no theatrics' },
]

export function StoryTrustSection() {
  return (
    <section className="px-4 py-20 sm:py-32">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="order-2 space-y-6 lg:order-1">
            <div className="space-y-3 fade-up">
              <span className="eyebrow">Why this feels different</span>
              <h2 className="display-serif max-w-2xl text-4xl font-semibold leading-[0.95] text-foreground sm:text-5xl lg:text-6xl">
                The guidance is grounded because the story behind it is grounded.
              </h2>
              <p className="max-w-xl text-base leading-7 text-foreground/72 sm:text-lg sm:leading-8">
                AstroKalki is intentionally personal. The experience should feel composed, private, and human from the first screen to the first message.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 fade-up-delay-1">
              {milestones.map((item) => (
                <div key={item.label} className="surface rounded-[1.5rem] p-4">
                  <p className="text-xl font-semibold text-foreground">{item.value}</p>
                  <p className="mt-1 text-sm leading-6 text-foreground/62">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="surface-strong rounded-[1.8rem] p-6 sm:p-7 fade-up-delay-2">
              <div className="flex items-center gap-3">
                <Quote className="size-5 text-primary" />
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  My approach
                </span>
              </div>
              <p className="mt-5 display-serif text-2xl leading-tight text-foreground sm:text-[2rem]">
                I don&apos;t try to impress people. I try to make the first step feel clear enough to take.
              </p>
              <p className="mt-4 max-w-xl text-sm leading-6 text-foreground/68 sm:text-base">
                That means fewer distractions, less noise, and a more deliberate experience around trust, privacy, and emotional safety.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <WhatsAppLink
                message="Hi, I would like to talk about what I am carrying right now."
                className="h-14 px-7 text-base font-semibold"
              >
                Start talking
              </WhatsAppLink>
              <div className="surface flex h-14 items-center gap-3 rounded-full px-5 text-sm text-foreground/70">
                <ShieldCheck className="size-4 text-primary" />
                Private. Calm. One-to-one.
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 fade-up-delay-1">
            <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-[linear-gradient(180deg,rgba(255,250,244,0.96),rgba(243,235,226,0.98))] p-5 shadow-[0_30px_90px_-45px_rgba(44,24,8,0.45)] sm:p-7">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(203,120,67,0.12),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(57,85,67,0.10),transparent_24%)]" />
              <div className="relative grid gap-5">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                      In practice
                    </p>
                    <p className="text-sm text-foreground/70">
                      The page should feel like a quiet room, not a funnel.
                    </p>
                  </div>
                  <div className="rounded-full border border-border/70 bg-background/80 px-3 py-2 text-xs font-medium text-foreground/65">
                    Trust first
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-[1.05fr_0.95fr]">
                  <div className="rounded-[1.6rem] bg-[linear-gradient(180deg,rgba(47,67,55,0.98),rgba(72,100,80,0.92))] p-5 text-primary-foreground shadow-[0_24px_50px_-30px_rgba(16,35,22,0.8)]">
                    <Sparkles className="size-5 text-accent" />
                    <p className="mt-6 display-serif text-3xl leading-tight sm:text-4xl">
                      A premium interface should reduce anxiety, not add to it.
                    </p>
                    <p className="mt-4 text-sm leading-6 text-primary-foreground/75">
                      That principle shapes the typography, spacing, input patterns, and the way each section opens into the next.
                    </p>
                  </div>

                  <div className="space-y-4 rounded-[1.6rem] border border-border/70 bg-background/82 p-5 backdrop-blur">
                    <div className="flex items-center gap-3">
                      <Leaf className="size-4 text-primary" />
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                        Experience signals
                      </p>
                    </div>
                    <div className="space-y-3">
                      {[
                        'Editorial spacing, not cramped blocks',
                        'Warm surfaces, not sterile panels',
                        'Clear CTAs, never pushy copies',
                      ].map((item) => (
                        <div key={item} className="flex items-center gap-3 rounded-2xl bg-muted/45 px-4 py-3 text-sm text-foreground/75">
                          <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 border-t border-border/70 pt-5 sm:grid-cols-3">
                  {[
                    { label: 'Tone', value: 'Quiet confidence' },
                    { label: 'Structure', value: 'Simple first, deep second' },
                    { label: 'Outcome', value: 'User feels oriented' },
                  ].map((item) => (
                    <div key={item.label} className="rounded-2xl border border-border/70 bg-background/72 px-4 py-4">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="mt-2 text-sm font-medium text-foreground/85">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
