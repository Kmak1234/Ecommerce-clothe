import { Link } from 'react-router-dom'
import { findProduct } from '../../data/products'
import { money } from '../../lib/money'
import { MAX_QTY } from '../../store/cart'
import { useStore } from '../../store/useStore'

const step = 'h-11 w-11 text-lg hover:bg-mist disabled:text-ash/40 disabled:hover:bg-transparent'

export const CartLines = () => {
  const { cart, changeQty, setCartOpen } = useStore()

  return (
    <ul className="divide-y divide-line">
      {cart.map(({ slug, size, qty }) => {
        const product = findProduct(slug)
        if (!product) return null

        return (
          <li key={slug + size} className="flex gap-4 py-5">
            <img src={product.image} alt="" className="h-28 w-[90px] shrink-0 bg-mist object-cover" />
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex justify-between gap-3">
                <Link to={`/product/${slug}`} className="hover:underline" onClick={() => setCartOpen(false)}>
                  {product.name}
                </Link>
                <span className="tabular-nums">{money(product.price * qty)}</span>
              </div>
              <p className="text-ash">
                {product.colour}, {size}
              </p>
              <div className="mt-auto flex items-center justify-between pt-2">
                <div className="flex items-center border border-line">
                  <button
                    type="button"
                    className={step}
                    disabled={qty === 1}
                    aria-label={`One less ${product.name}`}
                    onClick={() => changeQty(slug, size, qty - 1)}
                  >
                    −
                  </button>
                  <span className="w-7 text-center tabular-nums" aria-label={`Quantity ${qty}`}>
                    {qty}
                  </span>
                  <button
                    type="button"
                    className={step}
                    disabled={qty === MAX_QTY}
                    aria-label={`One more ${product.name}`}
                    onClick={() => changeQty(slug, size, qty + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="link h-11"
                  aria-label={`Remove ${product.name}, ${size}`}
                  onClick={() => changeQty(slug, size, 0)}
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
