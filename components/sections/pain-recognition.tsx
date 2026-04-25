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
    <section id="pain-recognition" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="section-shell">
        <div className="max-w-4xl space-y-12">
          <div className="text-center space-y-4 fade-up">
            <h2 className="display-serif max-w-3xl mx-auto text-4xl font-semibold leading-[0.95] sm:text-5xl lg:text-6xl">
              What you carry quietly.
            </h2>
            <p className="max-w-2xl mx-auto text-base leading-7 text-foreground/72 sm:text-lg sm:leading-8">
              These burdens are more common than you might think. You&apos;re not alone.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 fade-up-delay-1">
            {painPoints.map((point, idx) => (
              <div
                key={idx}
                className="group relative rounded-[1.8rem] border border-border/60 bg-card/50 p-6 transition-all duration-300 hover:border-accent/40 hover:shadow-[0_20px_50px_-25px_rgba(44,24,8,0.25)]"
              >
                <p className="text-base leading-7 text-foreground/80">{point}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center fade-up-delay-2">
            <WhatsAppLink
              message="Hi, I feel emotionally stuck and would like guidance."
              className="h-12 px-6 text-sm font-semibold"
            >
              Begin here
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  )
}
