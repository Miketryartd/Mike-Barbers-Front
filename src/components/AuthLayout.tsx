import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router'
import AuthCarousel from './AuthCarousel'

interface AuthLayoutProps {
  eyebrow: string
  title: string
  children: ReactNode
}

const navLinks = [
  { to: '/home', label: 'Home' },
  { to: '/booking', label: 'Booking' },
  { to: '/faq', label: 'FAQ' },
]

export default function AuthLayout({
  eyebrow,
  title,
  children,
}: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen bg-ink text-white lg:grid-cols-[1fr_minmax(28rem,30%)]">
      <div className="relative hidden lg:block">
        <AuthCarousel />
      </div>

      <div className="flex flex-col bg-[radial-gradient(ellipse_at_top,rgba(201,162,75,0.14),transparent_55%)]">
        <div className="h-2 bg-[repeating-linear-gradient(45deg,#b91c1c_0_12px,#fff_12px_24px,#1d4ed8_24px_36px,#fff_36px_48px)]" />

        <header className="flex items-center justify-between border-b border-white/10 px-8 py-4">
          <Link to="/" className="font-display text-lg font-bold tracking-wide">
            Mike <span className="text-gold">Barbers</span>
          </Link>

          <nav>
            <ul className="flex gap-5">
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
          </nav>
        </header>

        <div className="flex flex-1 items-center justify-center p-8">
          <div className="w-full max-w-md border border-t-2 border-white/10 border-t-gold bg-white/[0.03] p-8 shadow-2xl shadow-black/50">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-gold">
                {eyebrow}
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold">{title}</h1>

              <div className="mt-4 flex items-center justify-center gap-3">
                <span className="h-px w-12 bg-gold/60" />
                <span className="size-1.5 rotate-45 bg-gold" />
                <span className="h-px w-12 bg-gold/60" />
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-5">{children}</div>
          </div>
        </div>

        <footer className="px-8 pb-6 text-center text-xs uppercase tracking-widest text-white/30">
          © 2026 Mike Barbers
        </footer>
      </div>
    </div>
  )
}