export function DisclaimerSection() {
  return (
    <section className="px-4 py-16 sm:py-24">
      <div className="section-shell">
        <div className="mx-auto max-w-4xl rounded-[1.8rem] border border-border/70 bg-background/85 px-6 py-8 shadow-[0_18px_50px_-35px_rgba(44,24,8,0.25)] sm:px-8 sm:py-10">
          <h3 className="display-serif text-2xl font-semibold text-foreground">
            Important clarification
          </h3>

          <div className="mt-5 space-y-4 text-sm leading-7 text-foreground/70 sm:text-base">
            <p>
              <span className="font-semibold text-foreground">This is personal spiritual guidance, not medical, legal, or psychological treatment.</span> I am not a licensed therapist, psychiatrist, or medical professional.
            </p>

            <p>
              This work is not intended for emergencies, mental health crises, or situations that require immediate professional intervention. If you are in crisis, contact local emergency services or a qualified professional right away.
            </p>

            <p>
              <span className="font-semibold text-foreground">Results are not guaranteed.</span> Outcomes depend on your openness, honesty, circumstances, and the choices you make after the conversation.
            </p>

            <p>
              By reaching out, you acknowledge that you are seeking personal spiritual guidance and understand the limits of this service.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
