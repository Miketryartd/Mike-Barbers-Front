import SectionHeading from './SectionHeading'

interface Testimonial {
  quote: string
  name: string
  since: string
}

const testimonials: Testimonial[] = [
  {
    quote:
      'Best fade I have ever had. I walked in tired and walked out feeling brand new.',
    name: 'Marcus T.',
    since: 'Client since 2024',
  },
  {
    quote:
      'The hot towel shave alone is worth the trip. Clean shop, great conversation.',
    name: 'Daniel R.',
    since: 'Client since 2025',
  },
  {
    quote:
      'Booked online, no waiting, and the cut was exactly what I showed in the photo.',
    name: 'Jason L.',
    since: 'Client since 2025',
  },
]

export default function Testimonials() {
  return (
    <section className="border-y border-white/10 bg-white/[0.02] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Kind Words" title="What Clients Say" />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map(item => (
            <figure key={item.name} className="border border-white/10 p-8">
              <span className="font-display text-6xl leading-none text-gold">
                “
              </span>
              <blockquote className="mt-2 text-white/80">
                {item.quote}
              </blockquote>
              <figcaption className="mt-6">
                <p className="text-sm font-semibold uppercase tracking-widest">
                  {item.name}
                </p>
                <p className="text-xs text-white/40">{item.since}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}