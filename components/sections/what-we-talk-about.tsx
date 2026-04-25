'use client'

import { WhatsAppLink } from '@/components/whatsapp-link'
import { ArrowRight, Sparkles } from 'lucide-react'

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
    <section className="px-4 py-16 sm:py-24 lg:px-8">
      <div className="section-shell">
        <div className="max-w-4xl space-y-12 fade-up">
          <div className="text-center space-y-4">
            <h2 className="display-serif max-w-2xl mx-auto text-4xl font-semibold leading-[0.95] sm:text-5xl lg:text-6xl">
              Common openings.
            </h2>
            <p className="max-w-xl mx-auto text-base leading-7 text-foreground/72 sm:text-lg sm:leading-8">
              Pick what feels closest. The conversation grows from there.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 fade-up-delay-1">
            {categories.map((category) => (
              <div
                key={category.title}
                className="group rounded-[1.8rem] border border-border/60 bg-card/40 p-6 text-left transition-all duration-300 hover:border-accent/40 hover:shadow-[0_20px_50px_-25px_rgba(44,24,8,0.25)] cursor-pointer"
              >
                <h3 className="text-lg font-semibold leading-tight text-foreground group-hover:text-accent transition-colors mb-2">
                  {category.title}
                </h3>
                <p className="text-sm leading-6 text-foreground/70 mb-4">
                  {category.description}
                </p>
                <WhatsAppLink
                  message={category.message}
                  className="text-xs font-semibold text-accent hover:text-primary transition-colors"
                >
                  Start conversation
                </WhatsAppLink>
              </div>
            ))}
          </div>

          <div className="text-center flex flex-col items-center gap-4 fade-up-delay-2">
            <p className="text-sm text-foreground/60">
              Not sure which one fits?
            </p>
            <WhatsAppLink
              message="Hi, I am not sure where to start, but I would like to talk."
              className="h-12 px-6 text-sm font-semibold"
            >
              Just say hi
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  )
}
