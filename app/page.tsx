import { HeroSection } from '@/components/sections/hero'
import { PainRecognitionSection } from '@/components/sections/pain-recognition'
import { HowIHelpSection } from '@/components/sections/how-i-help'
import { WhatWeTalkAboutSection } from '@/components/sections/what-we-talk-about'
import { FAQSection } from '@/components/sections/faq'
import { FinalCTASection } from '@/components/sections/final-cta'
import { InquiryFormSection } from '@/components/sections/inquiry-form'
import { StickyCTABar } from '@/components/sections/sticky-cta-bar'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <PainRecognitionSection />
      <HowIHelpSection />
      <WhatWeTalkAboutSection />
      <FAQSection />
      <FinalCTASection />
      <InquiryFormSection />
      <StickyCTABar />
    </main>
  )
}
