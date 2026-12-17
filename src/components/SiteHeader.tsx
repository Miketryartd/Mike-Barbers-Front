import { Link, NavLink } from 'react-router'

const navLinks = [
  { to: '/home', label: 'Home' },
  { to: '/booking', label: 'Booking' },
  { to: '/faq', label: 'FAQ' },
]

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur">
      <div className="h-2 bg-[repeating-linear-gradient(45deg,#b91c1c_0_12px,#fff_12px_24px,#1d4ed8_24px_36px,#fff_36px_48px)]" />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          to="/home"
          className="font-display text-xl font-bold tracking-wide"
        >
          Mike <span className="text-gold">Barbers</span>
        </Link>

        <nav className="flex items-center gap-8">
          <ul className="hidden gap-8 sm:flex">
            {navLinks.map(link => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `text-xs uppercase tracking-widest transition-colors hover:text-gold ${
                      isActive ? 'text-gold' : 'text-white/60'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link
            to="/login"
            className="border border-gold px-4 py-2 text-xs uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-black"
          >
            Login
          </Link>
        </nav>
      </div>
    </header>
  )
}