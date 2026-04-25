const steps = [
  {
    number: '01',
    title: 'Begin simply',
    description: 'Open WhatsApp and send the first line that feels true. No polished explanation is required.',
  },
  {
    number: '02',
    title: 'The context gets shaped',
    description: 'The conversation is held gently, so the core issue becomes visible without pressure or performance.',
  },
  {
    number: '03',
    title: 'Patterns become legible',
    description: 'We look at what keeps repeating, what the signal is, and what actually needs your attention.',
  },
  {
    number: '04',
    title: 'You leave with direction',
    description: 'The point is not just comfort. It is a next step that feels clean, usable, and real.',
  },
]

export function HowIHelpSection() {
  return (
    <section className="px-4 py-20 sm:py-32">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="space-y-6">
            <div className="space-y-3 fade-up">
              <span className="eyebrow">How it works</span>
              <h2 className="display-serif max-w-xl text-4xl font-semibold leading-[0.95] text-foreground sm:text-5xl lg:text-6xl">
                A small sequence, designed to feel calm from the first step.
              </h2>
              <p className="max-w-lg text-base leading-7 text-foreground/72 sm:text-lg sm:leading-8">
                The process is intentionally short. You should not have to decode a complicated workflow just to ask for help.
              </p>
            </div>

            <div className="surface-strong rounded-[1.8rem] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                What the user gets
              </p>
              <div className="mt-5 space-y-3">
                {[
                  'A clear first message path',
                  'A response that feels personally read',
                  'A conversation anchored in practical direction',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-background/75 px-4 py-3 text-sm text-foreground/75">
                    <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="surface group relative overflow-hidden rounded-[1.8rem] border border-border/70 p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="absolute right-4 top-4 text-6xl font-serif font-semibold text-primary/8">
                  {step.number}
                </div>
                <div className="relative space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                      {step.number}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      Step {index + 1}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <h3 className="display-serif text-2xl font-semibold leading-tight text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-7 text-foreground/68 sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
