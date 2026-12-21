import type { Product } from '../../data/products'
import { useStore } from '../../store/useStore'

export const HeartButton = ({ product, className = '' }: { product: Product; className?: string }) => {
  const { wishlist, toggleWish } = useStore()
  const saved = wishlist.includes(product.slug)

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Save ${product.name}`}
      onClick={() => toggleWish(product.slug)}
      className={`flex h-11 w-11 items-center justify-center bg-white/90 hover:bg-white ${className}`}
    >
      <svg
        viewBox="0 0 14 14"
        aria-hidden="true"
        className={`h-5 w-5 ${saved ? 'fill-oxblood stroke-oxblood' : 'fill-none stroke-ink'}`}
      >
        <path
          strokeLinejoin="round"
          d="M7 11.8S1.3 8.75 1.3 5.14a2.95 2.95 0 0 1 5.7-1.2 2.95 2.95 0 0 1 5.7 1.2C12.7 8.75 7 11.8 7 11.8Z"
        />
      </svg>
    </button>
  )
}
