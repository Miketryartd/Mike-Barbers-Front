const hours = [
  { day: 'Mon – Fri', time: '9:00 AM – 8:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 6:00 PM' },
  { day: 'Sunday', time: 'Closed' },
]

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold">
            Mike <span className="text-gold">Barbers</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-white/50">
            Classic cuts and clean shaves, done properly since 2026.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Hours</p>
          <ul className="mt-4 space-y-2 text-sm">
            {hours.map(item => (
              <li key={item.day} className="flex justify-between gap-4">
                <span className="text-white/60">{item.day}</span>
                <span>{item.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Visit</p>
          <address className="mt-4 text-sm not-italic text-white/60">
            Eagle Street
            <br />
            Mabalacat City, San Joaquin, 394
            <br />
            hello@mikebarbers.com
          </address>
        </div>
      </div>

      <p className="mt-12 text-center text-xs uppercase tracking-widest text-white/30">
        © 2026 Mike Barbers
      </p>
    </footer>
  )
}