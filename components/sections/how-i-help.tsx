const steps = [
  {
    number: '01',
    title: 'Begin simply',
    description: 'Send the first line that feels true. No perfect explanation is required.',
  },
  {
    number: '02',
    title: 'The issue becomes clear',
    description: 'In conversation, the core pattern emerges naturally, without pressure.',
  },
  {
    number: '03',
    title: 'You leave with direction',
    description: 'The outcome is a next step that feels clean, usable, and real to you.',
  },
]

export function HowIHelpSection() {
  return (
    <section className="px-4 py-16 sm:py-24 lg:px-8">
      <div className="section-shell">
        <div className="max-w-4xl space-y-12 fade-up">
          <div className="text-center space-y-4">
            <h2 className="display-serif max-w-2xl mx-auto text-4xl font-semibold leading-[0.95] sm:text-5xl lg:text-6xl">
              How this works.
            </h2>
            <p className="max-w-xl mx-auto text-base leading-7 text-foreground/72 sm:text-lg sm:leading-8">
              A simple conversation that unfolds naturally.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3 fade-up-delay-1">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative rounded-[2rem] border border-border/60 bg-card/40 p-7 space-y-4 hover:border-accent/30 transition-colors duration-300"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent">
                  {step.number}
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold leading-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-6 text-foreground/70">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
