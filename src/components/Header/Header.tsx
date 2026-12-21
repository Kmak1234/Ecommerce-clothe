import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../../assets/logo/Logo.svg'

const links = [
  { to: '/shop', label: 'Shop' },
  { to: '/shop?show=new', label: 'New arrivals' },
  { to: '/shop?show=sale', label: 'Sale' },
]

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  // close the mobile menu after going to another page
  useEffect(() => setMenuOpen(false), [location])

  // NavLink ignores the query string, and half of our links only differ there
  const show = new URLSearchParams(location.search).get('show')
  const here = location.pathname + (show ? `?show=${show}` : '')

  const navLinks = links.map((link) => (
    <Link
      key={link.to}
      to={link.to}
      aria-current={here === link.to ? 'page' : undefined}
      className="py-2 decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
    >
      {link.label}
    </Link>
  ))

  return (
    <>
      <p className="bg-ink px-5 py-3 text-center text-sm text-white">
        Free U.S. shipping on orders of $95 or more.
      </p>
      <header className="sticky top-0 z-20 border-b border-line bg-white">
        <div className="wrap flex h-16 items-center gap-10">
          <Link to="/" className="shrink-0">
            <img src={logo} alt="Cein home" className="h-5" />
          </Link>
          <nav aria-label="Main" className="hidden gap-8 md:flex">
            {navLinks}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              className="h-11 px-2 md:hidden"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav aria-label="Main" className="wrap flex flex-col border-t border-line py-4 text-lg md:hidden">
            {navLinks}
          </nav>
        )}
      </header>
    </>
  )
}
