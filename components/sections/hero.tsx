'use client'

import { WhatsAppLink } from '@/components/whatsapp-link'
import { Button } from '@/components/ui/button'
import { ArrowRight, BadgeCheck, Sparkles, MessageSquareQuote } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="section-shell">
        <div className="noise-layer relative overflow-hidden rounded-[2rem] border border-border/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.86),rgba(248,243,236,0.94))] shadow-[0_30px_120px_-40px_rgba(44,24,8,0.45)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(203,120,67,0.12),transparent_28%),radial-gradient(circle_at_top_right,rgba(57,85,67,0.10),transparent_24%),linear-gradient(180deg,transparent,rgba(255,255,255,0.2))]" />
          <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl float-slow" />
          <div className="absolute -right-10 top-20 h-96 w-96 rounded-full bg-accent/10 blur-3xl float-slow" />

          <div className="relative grid items-center gap-10 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-12 lg:py-16">
            <div className="order-2 space-y-8 lg:order-1">
              <div className="space-y-4 fade-up">
                <span className="eyebrow">Private guidance, with presence</span>
                <h1 className="display-serif max-w-4xl text-5xl font-semibold leading-[0.92] text-foreground sm:text-6xl lg:text-7xl xl:text-8xl">
                  A calmer place to begin when life feels loud.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-foreground/72 sm:text-lg sm:leading-8">
                  AstroKalki is designed as a refined first step: a private conversation space for relationship pain,
                  emotional heaviness, and the kind of clarity that arrives when the interface gets out of the way.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center fade-up-delay-1">
                <WhatsAppLink
                  message="Hi, I would like a private conversation."
                  className="h-14 px-7 text-base font-semibold"
                >
                  Start the conversation
                </WhatsAppLink>
                <Button
                  variant="outline"
                  className="h-14 px-7 text-base font-semibold"
                  onClick={() => {
                    const element = document.getElementById('pain-recognition')
                    element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                >
                  Explore the flow
                  <ArrowRight className="size-4" />
                </Button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 fade-up-delay-2">
                {[
                  'Private WhatsApp replies',
                  'Grounded, lived guidance',
                  'No formal performance required',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-border/70 bg-background/70 px-4 py-4 text-sm text-foreground/70 backdrop-blur"
                  >
                    <BadgeCheck className="mb-3 size-4 text-primary" />
                    <span className="leading-6">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2 fade-up-delay-1">
              <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(245,237,229,0.96))] p-5 shadow-[0_30px_80px_-40px_rgba(44,24,8,0.45)] sm:p-7">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(203,120,67,0.14),transparent_26%),radial-gradient(circle_at_80%_10%,rgba(62,90,69,0.12),transparent_24%)]" />
                <div className="relative grid gap-5">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">
                        Welcome
                      </p>
                      <p className="text-sm text-foreground/70">A first contact that feels composed, not exposed.</p>
                    </div>
                    <div className="rounded-full border border-border/80 bg-background/80 px-3 py-2 text-xs font-medium text-foreground/65">
                      01 / 04
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-[0.95fr_1.05fr]">
                    <div className="rounded-[1.6rem] bg-[linear-gradient(180deg,rgba(47,67,55,0.96),rgba(72,100,80,0.92))] p-5 text-primary-foreground shadow-[0_24px_50px_-30px_rgba(16,35,22,0.8)]">
                      <MessageSquareQuote className="size-5 text-accent" />
                      <p className="mt-6 display-serif text-3xl leading-tight sm:text-4xl">
                        You do not need the perfect words.
                      </p>
                      <p className="mt-4 text-sm leading-6 text-primary-foreground/75">
                        The first message can be simple. The structure around it is what makes the experience feel safe.
                      </p>
                    </div>

                    <div className="space-y-4 rounded-[1.6rem] border border-border/70 bg-background/80 p-5 backdrop-blur">
                      <div className="flex items-center gap-3">
                        <Sparkles className="size-4 text-primary" />
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                          What visitors feel
                        </p>
                      </div>
                      <div className="space-y-3">
                        {[
                          'Private, not performative',
                          'Direct, not overwhelming',
                          'Human, not ceremonial',
                        ].map((item) => (
                          <div key={item} className="flex items-center gap-3 rounded-2xl bg-muted/50 px-4 py-3 text-sm text-foreground/75">
                            <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-3 border-t border-border/70 pt-5 sm:grid-cols-3">
                    {[
                      { label: 'Privacy', value: 'Confidential conversation' },
                      { label: 'Tone', value: 'Grounded and calm' },
                      { label: 'Action', value: 'WhatsApp in one tap' },
                    ].map((item) => (
                      <div key={item.label} className="rounded-2xl border border-border/70 bg-background/70 px-4 py-4">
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
      </div>
    </section>
  )
}
