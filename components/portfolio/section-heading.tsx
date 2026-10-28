export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
}: {
  id: string
  index: string
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="mb-12 max-w-2xl md:mb-16">
      <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-cyan">
        <span className="text-muted-foreground">{index}</span>
        <span className="h-px w-8 bg-cyan/50" />
        {eyebrow}
      </p>
      <h2 id={id} className="font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">{description}</p>
      )}
    </div>
  )
}
