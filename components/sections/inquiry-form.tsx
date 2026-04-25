'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { CheckCircle2, ShieldCheck } from 'lucide-react'

export function InquiryFormSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    topic: '',
    contactMethod: 'whatsapp',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: '', phone: '', topic: '', contactMethod: 'whatsapp' })
    }, 3000)
  }

  if (isSubmitted) {
    return (
      <section id="inquiry-form" className="px-4 py-16 sm:py-24">
        <div className="section-shell">
          <div className="mx-auto max-w-2xl rounded-[2rem] border border-border/50 bg-card/50 p-8 text-center sm:p-10 fade-up">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/15">
              <CheckCircle2 className="size-7 text-accent" />
            </div>
            <h2 className="mt-6 display-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Message received.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-foreground/70 sm:text-lg">
              You will hear back within 24 hours, one-to-one.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3">
              <p className="text-sm text-foreground/60">
                Prefer to continue over WhatsApp?
              </p>
              <WhatsAppLink
                message={`Hi, I just sent an inquiry and would like to continue the conversation.`}
                className="h-12 px-6 text-sm font-semibold"
              >
                Continue on WhatsApp
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="inquiry-form" className="px-4 py-16 sm:py-24 lg:px-8">
      <div className="section-shell">
        <div className="max-w-2xl mx-auto space-y-8 fade-up">
          <div className="text-center space-y-4">
            <h2 className="display-serif text-4xl font-semibold leading-[0.95] sm:text-5xl lg:text-6xl">
              Write if that feels easier.
            </h2>
            <p className="text-base leading-7 text-foreground/70 sm:text-lg">
              A brief note is all that\'s needed.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 rounded-[2rem] border border-border/50 bg-card/40 p-7 sm:p-8">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">Name</label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="h-11 border-border bg-background/90"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">WhatsApp / Phone</label>
              <Input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 XXXXXXXXXX"
                required
                className="h-11 border-border bg-background/90"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">What you need help with</label>
              <Textarea
                name="topic"
                value={formData.topic}
                onChange={handleChange}
                placeholder="Share what's on your mind..."
                rows={5}
                required
                className="min-h-36 border-border bg-background/90 px-4 py-3 text-base leading-7"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">Preferred contact method</label>
              <select
                name="contactMethod"
                value={formData.contactMethod}
                onChange={handleChange}
                className="h-11 w-full rounded-md border border-border bg-background/90 px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="whatsapp">WhatsApp</option>
                <option value="email">Email</option>
                <option value="phone">Phone Call</option>
              </select>
            </div>

            <Button
              type="submit"
              className="h-14 w-full text-base font-semibold"
            >
              Send your message
            </Button>

            <p className="flex items-center justify-center gap-2 pt-2 text-center text-xs text-foreground/50">
              <ShieldCheck className="size-3.5 text-accent" />
              Private. Used only to reply.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
