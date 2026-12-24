import { Link } from 'react-router'
import type { Product } from '../../data/products'
import { getFit } from '../../fit/productFit'
import { useStore } from '../../store/useStore'
import { HeartButton } from '../HeartButton/HeartButton'
import { Price } from './Price'
import { QuickAdd } from './QuickAdd'

export const ProductCard = ({ product }: { product: Product }) => {
  const { fit } = useStore()
  const match = getFit(product, fit)

  return (
    <article className="group relative">
      <div className="relative">
        <div className="aspect-[4/5] overflow-hidden bg-mist">
          <img
            src={product.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <QuickAdd product={product} />
      </div>
      <h3 className="mt-3 font-sans text-base font-normal tracking-normal">
        {/* the after element stretches the link over the whole card */}
        <Link to={`/product/${product.slug}`} className="after:absolute after:inset-0 group-hover:underline">
          {product.name}
        </Link>
      </h3>
      <p className="text-ash">{product.colour}</p>
      <p className="mt-1">
        <Price price={product.price} was={product.was} />
      </p>
      {match && (
        <p className="mt-1 text-sm">
          {match.pick ? `${match.pick.fit === 'good' ? 'Fits you' : 'Close to your fit'} in ${match.pick.size}` : 'Not in your size'}
        </p>
      )}
      <HeartButton product={product} className="absolute right-2 top-2 z-[1]" />
    </article>
  )
}
