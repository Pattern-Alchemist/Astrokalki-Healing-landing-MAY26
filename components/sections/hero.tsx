'use client'

import { WhatsAppLink } from '@/components/whatsapp-link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="section-shell">
        <div className="grid gap-12 items-center lg:grid-cols-2 lg:gap-16">
          {/* Text Column */}
          <div className="space-y-8 fade-up">
            <div className="space-y-6">
              <h1 className="display-serif max-w-2xl text-5xl font-semibold leading-[0.92] text-foreground sm:text-6xl lg:text-7xl">
                A calm place to begin.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-foreground/72 sm:text-lg sm:leading-8">
                AstroKalki is a private conversation space for the emotional weight you carry quietly. One message starts everything. The rest unfolds at your pace.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center fade-up-delay-1">
              <WhatsAppLink
                message="Hi, I would like to begin with a private conversation."
                className="h-14 px-7 text-base font-semibold"
              >
                Begin on WhatsApp
              </WhatsAppLink>
              <Button
                variant="outline"
                className="h-14 px-7 text-base font-semibold"
                onClick={() => {
                  const element = document.getElementById('pain-recognition')
                  element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
              >
                Learn more
                <ArrowRight className="size-4" />
              </Button>
            </div>

            <div className="text-sm text-foreground/60 fade-up-delay-2">
              <p>Private. Grounded. One-to-one. No formal performance required.</p>
            </div>
          </div>

          {/* Image Column */}
          <div className="relative fade-up-delay-1">
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-[0_40px_100px_-20px_rgba(44,24,8,0.35)]">
              <Image
                src="/hero-sanctuary.jpg"
                alt="A warm sanctuary space for private guidance"
                width={600}
                height={700}
                className="w-full h-auto object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
