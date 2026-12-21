import { Link } from 'react-router-dom'
import { usePageTitle } from '../lib/usePageTitle'

export const NotFound = () => {
  usePageTitle('Page not found')

  return (
    <div className="wrap py-24">
      <h1 className="text-4xl">We can't find that page</h1>
      <p className="mt-3 text-ash">The link may be old, or the item is no longer in the shop.</p>
      <Link to="/shop" className="btn mt-8">
        Browse the shop
      </Link>
    </div>
  )
}
