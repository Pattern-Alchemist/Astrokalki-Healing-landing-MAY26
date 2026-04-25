import { HeroSection } from '@/components/sections/hero'
import { PainRecognitionSection } from '@/components/sections/pain-recognition'
import { StoryTrustSection } from '@/components/sections/story-trust'
import { HowIHelpSection } from '@/components/sections/how-i-help'
import { WhatWeTalkAboutSection } from '@/components/sections/what-we-talk-about'
import { WhatsAppSupportSection } from '@/components/sections/whatsapp-support'
import { WhoIsThisForSection } from '@/components/sections/who-is-this-for'
import { TrustStripSection } from '@/components/sections/trust-strip'
import { FAQSection } from '@/components/sections/faq'
import { FinalCTASection } from '@/components/sections/final-cta'
import { InquiryFormSection } from '@/components/sections/inquiry-form'
import { DisclaimerSection } from '@/components/sections/disclaimer'
import { StickyCTABar } from '@/components/sections/sticky-cta-bar'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <TrustStripSection />
      <PainRecognitionSection />
      <StoryTrustSection />
      <HowIHelpSection />
      <WhatWeTalkAboutSection />
      <WhatsAppSupportSection />
      <WhoIsThisForSection />
      <FAQSection />
      <FinalCTASection />
      <InquiryFormSection />
      <DisclaimerSection />
      <StickyCTABar />
    </main>
  )
}
