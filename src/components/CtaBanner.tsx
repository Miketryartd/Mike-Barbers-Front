import { Link } from 'react-router'

export default function CtaBanner() {
  return (
    <section className="bg-gold py-20 text-black">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center">
        <h2 className="font-display text-4xl font-bold sm:text-5xl">
          Your chair is waiting.
        </h2>
        <p className="max-w-md text-black/70">
          Walk-ins are welcome, but booking guarantees your spot.
        </p>
        <Link
          to="/booking"
          className="bg-ink px-8 py-3 text-sm font-semibold uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-ink"
        >
          Book Now
        </Link>
      </div>
    </section>
  )
}