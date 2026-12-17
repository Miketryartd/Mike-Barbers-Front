interface SectionHeadingProps {
  eyebrow: string
  title: string
}

export default function SectionHeading({
  eyebrow,
  title,
}: SectionHeadingProps) {
  return (
    <div className="text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
      <h2 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
        {title}
      </h2>
      <div className="mt-4 flex items-center justify-center gap-3">
        <span className="h-px w-12 bg-gold/60" />
        <span className="size-1.5 rotate-45 bg-gold" />
        <span className="h-px w-12 bg-gold/60" />
      </div>
    </div>
  )
}