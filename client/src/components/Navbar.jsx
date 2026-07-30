import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { PhoneIcon, MailIcon, FacebookIcon, InstagramIcon } from './icons'
import Magnetic from './Magnetic'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Flower Designs', to: '/flower-designs' },
  { label: 'Wedding & Events', to: '/events' },
  { label: 'Workshops', to: '/workshops' },
  { label: 'About', to: '/about' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 inset-x-0 z-50">
      {/* Utility bar */}
      <div className="bg-plum-deep text-ivory/85 text-xs md:text-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-5">
            <a href="tel:07515737158" className="flex items-center gap-1.5 hover:text-gold-light transition-colors">
              <PhoneIcon className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>07515 737158</span>
            </a>
            <a
              href="mailto:happypetalsleics@gmail.com"
              className="hidden sm:flex items-center gap-1.5 hover:text-gold-light transition-colors"
            >
              <MailIcon className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>happypetalsleics@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="Facebook" className="hover:text-gold-light transition-colors">
              <FacebookIcon className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-gold-light transition-colors">
              <InstagramIcon className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Nav band */}
      <div
        className={`transition-all duration-300 bg-gradient-to-r from-blush via-blush-light to-blush ${
          scrolled ? 'shadow-premium' : ''
        }`}
      >
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-2.5">
          <Link to="/" className="flex items-center gap-3 group">
            <span className="relative">
              <span className="absolute inset-0 rounded-full bg-gold/0 group-hover:bg-gold/30 blur-md transition-all duration-500 group-hover:animate-pulse-glow" />
              <img
                src="/images/logo.png"
                alt="Happy Petals"
                className="relative h-14 w-14 md:h-16 md:w-16 rounded-full object-cover ring-2 ring-ivory/70 shadow-md group-hover:scale-105 group-hover:ring-ivory transition-all duration-300"
              />
            </span>
            <div className="hidden sm:block leading-tight">
              <p className="font-display text-lg text-plum-deep font-semibold tracking-wide">Happy Petals</p>
              <p className="font-script text-sm text-plum-deep/70 -mt-1">bespoke floral designs</p>
            </div>
          </Link>

          <ul className="hidden md:flex items-center gap-8 font-body text-[15px] text-plum-deep/90">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `relative py-1 transition-colors hover:text-plum-deep after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:bg-gold-dark after:transition-all after:duration-300 ${
                      isActive ? 'font-semibold text-plum-deep after:w-full' : 'after:w-0 hover:after:w-full'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Magnetic strength={0.25}>
                <a
                  href="#get-in-touch"
                  className="rounded-full bg-plum-deep text-ivory font-medium px-5 py-2 shadow-sm hover:bg-plum-dark transition-colors"
                >
                  Send Request
                </a>
              </Magnetic>
            </li>
          </ul>

          <button
            aria-label="Toggle menu"
            className="md:hidden text-plum-deep"
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {open && (
          <div className="md:hidden bg-blush-dark/95 backdrop-blur px-5 sm:px-6 py-5 flex flex-col gap-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  isActive ? 'font-semibold text-plum-deep' : 'text-plum-deep/80'
                }
              >
                {l.label}
              </NavLink>
            ))}
            <a
              href="#get-in-touch"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full bg-plum-deep text-ivory font-medium px-5 py-2.5"
            >
              Send Request
            </a>
          </div>
        )}
      </div>
    </header>
  )
}
