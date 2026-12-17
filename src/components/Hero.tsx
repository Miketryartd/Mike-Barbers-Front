import { Link } from 'react-router'
import heroImg from '../assets/images/Barbershop Portrait with Neon Style.png'

const stats = [
  { value: '10+', label: 'Years' },
  { value: '5k+', label: 'Happy Clients' },
  { value: '4.9', label: 'Rating' },
]

export default function Hero() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden">
      <img
        src={heroImg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/80 to-ink/20" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-ink to-transparent" />

      <div className="relative mx-auto w-full max-w-6xl px-6 py-24">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">
          Est. 2026 · Premium Barbershop
        </p>

        <h1 className="mt-4 max-w-2xl font-display text-5xl font-bold leading-tight sm:text-7xl">
          Sharp cuts.
          <span className="block text-gold">Clean fades.</span>
        </h1>

        <p className="mt-6 max-w-md text-lg text-white/70">
          Old school craft, modern style. Walk in looking tired, walk out
          looking like a headline.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to="/booking"
            className="bg-gold px-8 py-3 text-sm font-semibold uppercase tracking-widest text-black transition-colors hover:bg-white"
          >
            Book Now
          </Link>
          <a
            href="#services"
            className="border border-white/30 px-8 py-3 text-sm uppercase tracking-widest transition-colors hover:border-gold hover:text-gold"
          >
            Our Services
          </a>
        </div>

        <dl className="mt-16 flex gap-10 border-t border-white/10 pt-8">
          {stats.map(stat => (
            <div key={stat.label}>
              <dt className="font-display text-3xl font-bold text-gold">
                {stat.value}
              </dt>
              <dd className="text-xs uppercase tracking-widest text-white/50">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}