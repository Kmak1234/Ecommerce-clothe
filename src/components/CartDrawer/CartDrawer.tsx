import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { money } from '../../lib/money'
import { FREE_SHIPPING_FROM, getTotals } from '../../store/cart'
import { useStore } from '../../store/useStore'
import { CartLines } from './CartLines'

export const CartDrawer = () => {
  const { cart, cartOpen, setCartOpen } = useStore()
  const dialog = useRef<HTMLDialogElement>(null)
  const { count, subtotal } = getTotals(cart)
  const missing = FREE_SHIPPING_FROM - subtotal
  const close = () => setCartOpen(false)

  // showModal gives us the focus trap and the Esc key for free
  useEffect(() => {
    if (cartOpen) dialog.current?.showModal()
    else dialog.current?.close()
  }, [cartOpen])

  return (
    <dialog
      ref={dialog}
      aria-label="Your bag"
      className="cart-drawer"
      onClose={close}
      onClick={(e) => e.target === dialog.current && close()}
    >
      <div className="flex h-full flex-col">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
          <h2 className="text-xl">Your bag{count > 0 && ` (${count})`}</h2>
          <button type="button" className="-mr-2 h-11 px-2 hover:underline" onClick={close}>
            Close
          </button>
        </div>

        {count === 0 ? (
          <div className="p-5">
            <p className="text-ash">Nothing in here yet.</p>
            <Link to="/shop?show=new" className="btn mt-5" onClick={close}>
              See new arrivals
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5">
              <CartLines />
            </div>
            <div className="shrink-0 border-t border-line p-5">
              <p className="text-ash">
                {missing > 0 ? `Spend ${money(missing)} more for free shipping.` : 'You get free shipping.'}
              </p>
              <p className="mt-2 flex justify-between text-lg font-medium">
                <span>Subtotal</span>
                <span className="tabular-nums">{money(subtotal)}</span>
              </p>
              <Link to="/checkout" className="btn mt-4 w-full" onClick={close}>
                Go to checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}
