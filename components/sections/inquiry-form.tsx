'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { CheckCircle2, CircleHelp, ShieldCheck } from 'lucide-react'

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
      <section id="inquiry-form" className="px-4 py-20 sm:py-32">
        <div className="section-shell">
          <div className="mx-auto max-w-3xl rounded-[2rem] border border-border/70 bg-[linear-gradient(180deg,rgba(255,251,246,0.98),rgba(243,235,226,0.98))] p-8 text-center shadow-[0_25px_80px_-45px_rgba(44,24,8,0.35)] sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 className="size-8" />
            </div>
            <h2 className="mt-6 display-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Your message is in.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-foreground/72 sm:text-lg sm:leading-8">
              The form has been received. The next reply should feel direct and personal.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { label: 'Name', value: formData.name || 'Shared' },
                { label: 'Contact', value: formData.contactMethod === 'email' ? 'Email' : 'WhatsApp' },
                { label: 'Topic', value: formData.topic ? 'Provided' : 'Shared' },
              ].map((item) => (
                <div key={item.label} className="rounded-[1.3rem] border border-border/70 bg-background/80 px-4 py-4 text-left">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">{item.label}</p>
                  <p className="mt-2 text-sm font-medium text-foreground">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <WhatsAppLink
                message={`Hi, I just sent an inquiry form and would like to continue.`}
                className="h-12 px-6 text-base font-semibold"
              >
                Continue on WhatsApp
              </WhatsAppLink>
              <div className="flex items-center gap-2 text-sm text-foreground/60">
                <ShieldCheck className="size-4 text-primary" />
                Private response flow
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="inquiry-form" className="px-4 py-20 sm:py-32">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="eyebrow">Prefer to write first?</span>
              <h2 className="display-serif max-w-xl text-4xl font-semibold leading-[0.95] text-foreground sm:text-5xl lg:text-6xl">
                Send a note if that feels easier than WhatsApp.
              </h2>
              <p className="max-w-lg text-base leading-7 text-foreground/72 sm:text-lg sm:leading-8">
                The form is intentionally light. It collects the minimum needed to keep the response personal and useful.
              </p>
            </div>

            <div className="surface-strong rounded-[1.8rem] p-6">
              <div className="flex items-center gap-3">
                <CircleHelp className="size-5 text-primary" />
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  How to write it
                </p>
              </div>
              <div className="mt-5 space-y-3">
                {[
                  'Name and contact are enough to begin',
                  'The topic can be short and incomplete',
                  'I will respond in the chosen contact method',
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-border/70 bg-background/80 px-4 py-3 text-sm text-foreground/74">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="surface-strong space-y-5 rounded-[2rem] border border-border/70 p-6 sm:p-8">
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

            <p className="flex items-center justify-center gap-2 pt-2 text-center text-xs text-foreground/55">
              <ShieldCheck className="size-3.5 text-primary" />
              Your information stays private and is used only to reply.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
