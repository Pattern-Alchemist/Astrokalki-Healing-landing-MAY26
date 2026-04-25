export function WhoIsThisForSection() {
  return (
    <section className="px-4 py-20 sm:py-32">
      <div className="section-shell">
        <div className="space-y-8">
          <div className="space-y-3">
            <span className="eyebrow">Who it is for</span>
            <h2 className="display-serif max-w-3xl text-4xl font-semibold leading-[0.95] text-foreground sm:text-5xl lg:text-6xl">
              This space is for visitors who want clarity, not spectacle.
            </h2>
            <p className="max-w-2xl text-base leading-7 text-foreground/72 sm:text-lg sm:leading-8">
              The page should tell people quickly whether the experience matches their need and their temperament.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="surface-strong rounded-[1.9rem] p-7 sm:p-8">
              <h3 className="display-serif text-2xl font-semibold text-foreground sm:text-[2rem]">
                This is a fit if you want:
              </h3>
              <ul className="mt-6 space-y-4">
                {[
                  'Grounded guidance that does not talk down to you',
                  'A private exchange that respects your pace',
                  'Help naming what feels confusing or heavy',
                  'A clear next step instead of vague reassurance',
                  'A page that feels calm on first glance',
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 h-5 w-5 rounded-full bg-primary/10 text-center text-sm font-semibold leading-5 text-primary">
                      ✓
                    </span>
                    <span className="text-sm leading-7 text-foreground/78 sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface rounded-[1.9rem] p-7 sm:p-8">
              <h3 className="display-serif text-2xl font-semibold text-foreground sm:text-[2rem]">
                This is not a fit if you want:
              </h3>
              <ul className="mt-6 space-y-4">
                {[
                  'Instant answers with no context',
                  'A substitute for medical or crisis support',
                  'Someone else to do the inner work for you',
                  'A high-drama, emotionally manipulative tone',
                  'A page full of noise before any value appears',
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 h-5 w-5 rounded-full bg-secondary/10 text-center text-sm font-semibold leading-5 text-secondary">
                      —
                    </span>
                    <span className="text-sm leading-7 text-foreground/72 sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-[1.8rem] border border-border/70 bg-background/80 px-6 py-6 text-center">
            <p className="text-base leading-7 text-foreground/72 sm:text-lg">
              If you are here to be honest and move carefully, the experience is built for you.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
