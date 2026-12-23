import { useEffect } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { money } from '../lib/money'
import { usePageTitle } from '../lib/usePageTitle'
import { useStore } from '../store/useStore'

export const ThankYou = () => {
  usePageTitle('Thank you')
  const order = useLocation().state as { name: string; count: number; total: number } | null
  const { emptyCart } = useStore()

  // empty the bag here, not on checkout, so checkout never shows an empty bag on the way out
  useEffect(() => {
    if (order) emptyCart()
  }, [order, emptyCart])

  // someone opened this page without ordering anything
  if (!order) return <Navigate to="/" replace />

  return (
    <div className="wrap py-20">
      <h1 className="text-4xl md:text-5xl">Thank you, {order.name}</h1>
      <p className="mt-4 max-w-md text-lg">
        That was {order.count} {order.count === 1 ? 'piece' : 'pieces'} for {money(order.total)}. Since this is a demo,
        nothing was charged and nothing will be shipped.
      </p>
      <Link to="/shop" className="btn mt-8">
        Keep browsing
      </Link>
    </div>
  )
}
