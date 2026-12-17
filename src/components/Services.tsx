import { Link } from 'react-router'
import SectionHeading from './SectionHeading'

interface Service {
  name: string
  description: string
  price: string
}

const services: Service[] = [
  {
    name: 'Classic Haircut',
    description: 'Scissor or clipper cut, finished with a clean neckline.',
    price: '₱500',
  },
  {
    name: 'Skin Fade',
    description: 'Precision blend from skin to length, sharp edges included.',
    price: '₱1500',
  },
  {
    name: 'Beard Trim',
    description: 'Shaped, lined up and conditioned with hot towel finish.',
    price: '₱300',
  },
  {
    name: 'Hot Towel Shave',
    description: 'The full straight razor experience, the old school way.',
    price: '₱550',
  },
]

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="What We Do" title="Our Services" />

        <div className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <article
              key={service.name}
              className="group bg-ink p-8 transition-colors hover:bg-white/[0.04]"
            >
              <span className="font-display text-3xl text-gold/50 transition-colors group-hover:text-gold">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-6 font-display text-xl font-bold">
                {service.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {service.description}
              </p>
              <p className="mt-6 text-sm uppercase tracking-widest text-gold">
                {service.price}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/booking"
            className="inline-block border border-gold px-8 py-3 text-sm uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-black"
          >
            Book an Appointment
          </Link>
        </div>
      </div>
    </section>
  )
}