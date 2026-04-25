'use client'

import { useState } from 'react'
import { ChevronDown, MessageCircleQuestion, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'What kind of issues can I talk to you about?',
    answer: 'Anything related to emotional pain, relationships, life clarity, self-worth, work conflicts, spiritual disconnection, or feeling stuck. If it\'s causing you inner heaviness, we can explore it together.',
  },
  {
    question: 'Is this therapy?',
    answer: 'No. This is personal, grounded guidance based on lived experience. If you need clinical mental health support, I recommend working with a licensed therapist alongside our conversations.',
  },
  {
    question: 'Is this confidential?',
    answer: 'Yes, absolutely. Our conversations are private and between us. I do not share anything you tell me.',
  },
  {
    question: 'How do conversations happen?',
    answer: 'Everything happens through WhatsApp. You message me when it feels right, and I respond personally. There are no session times or rigid schedules—just real conversation when you need it.',
  },
  {
    question: 'Do I need to prepare anything before messaging?',
    answer: 'No. Just message when you are ready. You don\'t need to explain everything perfectly. Start with what feels most pressing, and we\'ll explore from there.',
  },
  {
    question: 'What if I don\'t know how to explain my problem?',
    answer: 'That\'s normal. Most people come to me feeling confused about what they\'re experiencing. My job is to help you find clarity, not to judge how clearly you can explain it.',
  },
  {
    question: 'Can I message directly on WhatsApp first?',
    answer: 'Yes. Feel free to message directly. I prefer genuine, unfiltered first contact over formal applications.',
  },
  {
    question: 'Do you guarantee results?',
    answer: 'No. Real change depends on your openness, willingness to be honest, and commitment to doing your own work. I guide; you choose what to do with the guidance.',
  },
  {
    question: 'Is this spiritual or practical?',
    answer: 'Both. I help you find grounded truth—what\'s actually real for you—and connect it to practical next steps. It\'s not mystical; it\'s rooted in reality and lived wisdom.',
  },
]

function FAQItem({ question, answer, isOpen, onToggle }: { question: string; answer: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className="w-full text-left focus-visible:outline-none"
      aria-expanded={isOpen}
    >
      <div className={cn(
        'border-b border-border/30 px-6 py-6 transition-colors group sm:px-8',
        isOpen ? 'bg-muted/40' : 'hover:bg-muted/30'
      )}>
        <div className="flex items-start justify-between gap-4">
          <h3 className="display-serif pr-4 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
            {question}
          </h3>
          <ChevronDown
            className={cn(
              'w-6 h-6 text-foreground/40 flex-shrink-0 transition-all duration-300 mt-1 group-hover:text-primary',
              isOpen && 'transform rotate-180'
            )}
          />
        </div>
        {isOpen && (
          <div className="mt-4 max-w-3xl text-sm leading-7 text-foreground/74 sm:text-base">
            {answer}
          </div>
        )}
      </div>
    </button>
  )
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="px-4 py-20 sm:py-32">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="eyebrow">FAQ</span>
              <h2 className="display-serif max-w-xl text-4xl font-semibold leading-[0.95] text-foreground sm:text-5xl lg:text-6xl">
                Common questions, answered plainly.
              </h2>
              <p className="max-w-lg text-base leading-7 text-foreground/72 sm:text-lg sm:leading-8">
                These questions remove uncertainty before the first message. If the fit feels right, the next step stays simple.
              </p>
            </div>

            <div className="surface-strong rounded-[1.8rem] p-6">
              <div className="flex items-center gap-3">
                <MessageCircleQuestion className="size-5 text-primary" />
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  What this section does
                </p>
              </div>
              <p className="mt-4 text-sm leading-7 text-foreground/68 sm:text-base">
                It removes friction by answering the questions a careful visitor will ask before starting a private conversation.
              </p>
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-border/70 bg-background/80 px-4 py-4 text-sm text-foreground/72">
                <ShieldCheck className="size-4 text-secondary" />
                Clear answers build trust faster than long claims.
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[1.9rem] border border-border/70 bg-card shadow-[0_24px_60px_-40px_rgba(44,24,8,0.28)]">
            {faqs.map((faq, idx) => (
              <FAQItem
                key={idx}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === idx}
                onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
