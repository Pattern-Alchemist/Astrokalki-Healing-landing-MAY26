'use client'

import { WhatsAppLink } from '@/components/whatsapp-link'

const painPoints = [
  'You are carrying more than you show to others',
  'Relationships are affecting your sense of safety and peace',
  'Work has become a conflict between survival and personal integrity',
  'You feel emotionally stuck, unsure of your direction',
  'You keep repeating patterns that hurt you',
  'You feel strong outside but deeply lost inside',
]

export function PainRecognitionSection() {
  return (
    <section id="pain-recognition" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="section-shell">
        <div className="surface-strong overflow-hidden rounded-[2rem] px-5 py-8 sm:px-8 sm:py-10">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="space-y-6">
              <span className="eyebrow">What visitors are usually carrying</span>
              <h2 className="display-serif max-w-xl text-4xl font-semibold leading-[0.95] sm:text-5xl lg:text-6xl">
                Seen clearly, without being flattened into a checklist.
              </h2>
              <p className="max-w-xl text-base leading-7 text-foreground/72 sm:text-lg sm:leading-8">
                The page should recognize emotional weight quickly, then move the visitor toward a calmer action.
                That means less repetition, fewer generic cards, and a more composed layout.
              </p>
              <WhatsAppLink
                message="Hi, I feel emotionally stuck and would like guidance."
                className="h-12 px-6 text-sm font-semibold"
              >
                Begin the conversation
              </WhatsAppLink>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {painPoints.map((point, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-[1.6rem] border border-border/70 bg-background/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_50px_-30px_rgba(44,24,8,0.45)]"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      0{idx + 1}
                    </span>
                    <span className="h-2.5 w-2.5 rounded-full bg-accent/80 transition-transform duration-300 group-hover:scale-125" />
                  </div>
                  <p className="text-base leading-7 text-foreground/82">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
