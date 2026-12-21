import type { InputHTMLAttributes } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CartLines } from '../components/CartDrawer/CartLines'
import { money } from '../lib/money'
import { usePageTitle } from '../lib/usePageTitle'
import { getTotals } from '../store/cart'
import { useStore } from '../store/useStore'

const Field = ({ label, className, ...input }: { label: string } & InputHTMLAttributes<HTMLInputElement>) => (
  <label className={`block ${className ?? ''}`}>
    <span className="mb-1.5 block">{label}</span>
    <input required className="field" {...input} />
  </label>
)

export const Checkout = () => {
  usePageTitle('Checkout')
  const { cart, emptyCart } = useStore()
  const navigate = useNavigate()
  const { count, subtotal, shipping, total } = getTotals(cart)

  if (count === 0) {
    return (
      <div className="wrap py-16">
        <h1 className="text-4xl">Your bag is empty</h1>
        <p className="mt-3 text-ash">Add something first, then come back here.</p>
        <Link to="/shop" className="btn mt-6">
          Browse the shop
        </Link>
      </div>
    )
  }

  return (
    <div className="wrap grid gap-12 pt-10 md:pt-14 lg:grid-cols-[1fr_440px] lg:gap-20">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          // a real shop would send the order to a server here
          const name = String(new FormData(e.currentTarget).get('name')).trim()
          navigate('/thank-you', { replace: true, state: { name, count, total } })
          emptyCart()
        }}
      >
        <h1 className="text-4xl md:text-5xl">Checkout</h1>
        <p className="mt-4 bg-mist p-4">
          This is a demo. No payment is taken, and what you type here is not sent or saved.
        </p>

        <h2 className="mt-10 text-2xl">Contact</h2>
        <div className="mt-4 grid gap-4">
          <Field label="Email" name="email" type="email" autoComplete="email" />
        </div>

        <h2 className="mt-10 text-2xl">Delivery</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-6">
          <Field label="Full name" name="name" autoComplete="name" className="sm:col-span-6" />
          <Field label="Street address" name="address" autoComplete="street-address" className="sm:col-span-6" />
          <Field label="City" name="city" autoComplete="address-level2" className="sm:col-span-3" />
          <Field label="State" name="state" autoComplete="address-level1" className="sm:col-span-1" />
          <Field
            label="ZIP code"
            name="zip"
            autoComplete="postal-code"
            inputMode="numeric"
            pattern="\d{5}(-\d{4})?"
            title="5 digits, like 10001"
            className="sm:col-span-2"
          />
        </div>

        <button type="submit" className="btn mt-8 w-full sm:w-auto">
          Place demo order, {money(total)}
        </button>
      </form>

      <section aria-label="Order summary" className="lg:border-l lg:border-line lg:pl-10">
        <h2 className="text-2xl">Your bag</h2>
        <CartLines />
        <dl className="grid grid-cols-2 gap-y-2 border-t border-line pt-5 tabular-nums [&>dd]:text-right">
          <dt>Subtotal</dt>
          <dd>{money(subtotal)}</dd>
          <dt>Shipping</dt>
          <dd>{shipping ? money(shipping) : 'Free'}</dd>
          <dt className="mt-2 text-lg font-medium">Total</dt>
          <dd className="mt-2 text-lg font-medium">{money(total)}</dd>
        </dl>
      </section>
    </div>
  )
}
