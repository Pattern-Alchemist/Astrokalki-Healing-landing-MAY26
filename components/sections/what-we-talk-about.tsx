'use client'

import { WhatsAppLink } from '@/components/whatsapp-link'
import { MessageCircleMore, ArrowRight, Sparkles } from 'lucide-react'

const categories = [
  {
    title: 'Relationship pain',
    description: 'Heartbreak, confusion, abandonment, disconnection',
    message: 'Hi, I need guidance regarding a relationship issue.',
  },
  {
    title: 'Emotional heaviness',
    description: 'Feeling overwhelmed, stuck, or internally drowning',
    message: 'Hi, I feel emotionally stuck and would like guidance.',
  },
  {
    title: 'Work and integrity',
    description: 'Values conflict, burnout, compromising yourself',
    message: 'Hi, I am going through work-related stress and integrity conflict.',
  },
  {
    title: 'Life confusion',
    description: 'Lost direction, unclear purpose, identity questions',
    message: 'Hi, I feel lost in life and would like clarity.',
  },
  {
    title: 'Repeated patterns',
    description: 'Cycles you can\'t break, lessons you keep learning',
    message: 'Hi, I want to talk about patterns I keep repeating.',
  },
  {
    title: 'Spiritual disconnection',
    description: 'Feeling separated from meaning, purpose, or self',
    message: 'Hi, I feel spiritually disconnected and would like guidance.',
  },
]

export function WhatWeTalkAboutSection() {
  return (
    <section className="px-4 py-20 sm:py-32">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="space-y-6">
            <div className="space-y-3 fade-up">
              <span className="eyebrow">What we talk about</span>
              <h2 className="display-serif max-w-xl text-4xl font-semibold leading-[0.95] text-foreground sm:text-5xl lg:text-6xl">
                Start from the problem, not from a menu.
              </h2>
              <p className="max-w-lg text-base leading-7 text-foreground/72 sm:text-lg sm:leading-8">
                These are the most common openings. Pick the one that feels closest, and the conversation begins with less friction.
              </p>
            </div>

            <div className="surface-strong rounded-[1.8rem] p-6">
              <div className="flex items-center gap-3">
                <MessageCircleMore className="size-5 text-primary" />
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  Best first message
                </p>
              </div>
              <p className="mt-5 display-serif text-2xl leading-tight text-foreground">
                Send the opening line that already feels true. The rest can be shaped together.
              </p>
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-border/70 bg-background/80 px-4 py-4 text-sm text-foreground/70">
                <Sparkles className="size-4 text-secondary" />
                No need to explain everything perfectly.
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {categories.map((category) => (
              <WhatsAppLink
                key={category.title}
                message={category.message}
                className="group relative overflow-hidden rounded-[1.8rem] border border-border/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(245,239,231,0.88))] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_60px_-40px_rgba(44,24,8,0.35)]"
              >
                <div className="absolute right-4 top-4 text-[10rem] font-serif leading-none text-primary/6">
                  •
                </div>
                <div className="relative space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-3">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Sparkles className="size-4" />
                      </div>
                      <h3 className="display-serif text-2xl font-semibold leading-tight text-foreground group-hover:text-primary transition-colors">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm leading-6 text-foreground/68 sm:text-base">
                    {category.description}
                  </p>
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                    Message this topic
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </WhatsAppLink>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[1.8rem] border border-border/70 bg-background/80 px-6 py-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Not sure where to begin?
            </p>
            <p className="mt-2 text-foreground/70">
              Choose the closest topic and I&apos;ll help you narrow it down.
            </p>
          </div>
          <WhatsAppLink
            message="Hi, I am not sure where to start, but I would like to talk."
            className="h-12 px-6 text-base font-semibold"
          >
            Just say hi
          </WhatsAppLink>
        </div>
      </div>
    </section>
  )
}
