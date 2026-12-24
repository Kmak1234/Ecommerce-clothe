import { createContext, useContext } from 'react'
import type { FitProfile } from '../fit/productFit'
import type { Unit } from '../fit/units'
import type { CartLine } from './cart'

export type Store = {
  cart: CartLine[]
  addToCart: (slug: string, size: string) => void
  changeQty: (slug: string, size: string, qty: number) => void
  emptyCart: () => void
  wishlist: string[]
  toggleWish: (slug: string) => void
  fit: FitProfile
  setFit: (fit: FitProfile) => void
  unit: Unit
  setUnit: (unit: Unit) => void
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
}

export const StoreContext = createContext<Store | null>(null)

export function useStore() {
  const store = useContext(StoreContext)
  if (!store) throw new Error('useStore needs a StoreProvider above it')
  return store
}
