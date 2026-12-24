import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import bag from '../../assets/logo/Bag.svg'
import heart from '../../assets/logo/Heart.svg'
import logo from '../../assets/logo/Logo.svg'
import magnifier from '../../assets/logo/MagnifyingGlass.svg'
import { getTotals } from '../../store/cart'
import { useStore } from '../../store/useStore'
import { SearchBar } from './SearchBar'

const links = [
  { to: '/shop', label: 'Shop' },
  { to: '/shop?show=new', label: 'New arrivals' },
  { to: '/shop?show=sale', label: 'Sale' },
  { to: '/fit', label: 'My fit' },
  { to: '/journal', label: 'Journal' },
]

const iconButton = 'flex h-11 min-w-11 items-center justify-center gap-1 px-2 hover:bg-mist'

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()
  const { cart, setCartOpen } = useStore()
  const { count } = getTotals(cart)

  // close the menu and search after going to another page
  const [lastPage, setLastPage] = useState(location.key)
  if (location.key !== lastPage) {
    setLastPage(location.key)
    setMenuOpen(false)
    setSearchOpen(false)
  }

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
              className={iconButton}
              aria-label="Search"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <img src={magnifier} alt="" className="h-5 w-5" />
            </button>
            <Link to="/saved" className={iconButton} aria-label="Saved items">
              <img src={heart} alt="" className="h-5 w-5" />
            </Link>
            <button
              type="button"
              className={iconButton}
              aria-label={`Open bag, ${count} ${count === 1 ? 'item' : 'items'}`}
              onClick={() => setCartOpen(true)}
            >
              <img src={bag} alt="" className="h-5 w-5" />
              {count > 0 && <span className="text-sm font-medium tabular-nums">{count}</span>}
            </button>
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
        {searchOpen && <SearchBar />}
        {menuOpen && (
          <nav aria-label="Main" className="wrap flex flex-col border-t border-line py-4 text-lg md:hidden">
            {navLinks}
          </nav>
        )}
      </header>
    </>
  )
}
