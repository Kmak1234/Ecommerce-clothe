import { useEffect, useState, type ReactNode } from 'react'
import { findProduct } from '../data/products'
import { cleanProfile } from '../fit/productFit'
import type { Unit } from '../fit/units'
import { addLine, cleanCart, setQty } from './cart'
import { StoreContext } from './useStore'

function load(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage is full or blocked, the shop still works until the tab closes
  }
}

function loadWishlist() {
  const saved = load('cein-wishlist')
  return Array.isArray(saved) ? saved.filter((slug): slug is string => !!findProduct(slug)) : []
}

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState(() => cleanCart(load('cein-cart')))
  const [wishlist, setWishlist] = useState(loadWishlist)
  const [fit, setFit] = useState(() => cleanProfile(load('cein-fit')))
  const [unit, setUnit] = useState<Unit>(() => (load('cein-unit') === 'in' ? 'in' : 'cm'))
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => save('cein-cart', cart), [cart])
  useEffect(() => save('cein-wishlist', wishlist), [wishlist])
  useEffect(() => save('cein-fit', fit), [fit])
  useEffect(() => save('cein-unit', unit), [unit])

  return (
    <StoreContext.Provider
      value={{
        cart,
        addToCart: (slug, size) => {
          setCart((current) => addLine(current, slug, size))
          setCartOpen(true)
        },
        changeQty: (slug, size, qty) => setCart((current) => setQty(current, slug, size, qty)),
        emptyCart: () => setCart((current) => (current.length ? [] : current)),
        wishlist,
        toggleWish: (slug) =>
          setWishlist((current) =>
            current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug],
          ),
        fit,
        setFit,
        unit,
        setUnit,
        cartOpen,
        setCartOpen,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}
