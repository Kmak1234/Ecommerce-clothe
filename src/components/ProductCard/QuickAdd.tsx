import { useState } from 'react'
import plus from '../../assets/logo/Plus.svg'
import { ONE_SIZE, type Product } from '../../data/products'
import { useStore } from '../../store/useStore'

export const QuickAdd = ({ product }: { product: Product }) => {
  const [open, setOpen] = useState(false)
  const { addToCart } = useStore()
  const available = product.sizes.filter((size) => !product.soldOut?.includes(size))
  const oneSize = available[0] === ONE_SIZE

  return (
    <div className="absolute inset-x-2 bottom-2 z-[1] flex justify-end">
      {open && (
        <div role="group" aria-label={`Sizes for ${product.name}`} className="flex flex-1 flex-wrap bg-white">
          {available.map((size) => (
            <button
              key={size}
              type="button"
              className="h-11 min-w-9 flex-1 hover:bg-ink hover:text-white"
              onClick={() => {
                addToCart(product.slug, size)
                setOpen(false)
              }}
            >
              {size}
            </button>
          ))}
        </div>
      )}
      <button
        type="button"
        aria-label={oneSize ? `Add ${product.name} to bag` : `Choose a size for ${product.name}`}
        aria-expanded={oneSize ? undefined : open}
        className="flex h-11 w-11 shrink-0 items-center justify-center self-end bg-white/90 hover:bg-white"
        onClick={() => (oneSize ? addToCart(product.slug, ONE_SIZE) : setOpen(!open))}
      >
        <img src={plus} alt="" className={`h-5 w-5 transition-transform ${open ? 'rotate-45' : ''}`} />
      </button>
    </div>
  )
}
