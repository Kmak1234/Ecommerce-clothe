import { useEffect, useState, type ReactNode } from 'react'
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

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState(() => cleanCart(load('cein-cart')))
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => save('cein-cart', cart), [cart])

  return (
    <StoreContext.Provider
      value={{
        cart,
        addToCart: (slug, size) => {
          setCart((current) => addLine(current, slug, size))
          setCartOpen(true)
        },
        changeQty: (slug, size, qty) => setCart((current) => setQty(current, slug, size, qty)),
        emptyCart: () => setCart([]),
        cartOpen,
        setCartOpen,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}
