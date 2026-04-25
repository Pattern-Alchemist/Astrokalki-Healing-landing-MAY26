const trustPoints = [
  { title: 'Private by design', description: 'Conversation stays one-to-one, with no public noise.' },
  { title: 'Lived experience', description: 'Guidance is shaped by what has been lived, not just studied.' },
  { title: 'Practical clarity', description: 'The goal is a next step that makes sense in real life.' },
  { title: 'No-pressure pace', description: 'You decide when to begin and how far to go.' },
  { title: 'WhatsApp first', description: 'The interface is a simple doorway into the conversation.' },
  { title: 'Human response', description: 'No canned automation replacing the first reply.' },
]

export function TrustStripSection() {
  return (
    <section className="px-4 pb-4 pt-2 sm:px-6 lg:px-8">
      <div className="section-shell">
        <div className="surface-strong relative overflow-hidden rounded-[2rem] px-5 py-6 sm:px-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(203,120,67,0.08),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(57,85,67,0.08),transparent_25%)]" />
          <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {trustPoints.map((point, idx) => (
              <div key={idx} className="rounded-[1.5rem] border border-border/70 bg-background/75 p-4 transition-transform duration-300 hover:-translate-y-1">
                <div className="mb-4 h-10 w-10 rounded-full border border-border/70 bg-muted/60" />
                <h3 className="font-serif text-lg font-bold text-foreground">{point.title}</h3>
                <p className="mt-2 text-sm leading-6 text-foreground/64">{point.description}</p>
              </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  )
}
