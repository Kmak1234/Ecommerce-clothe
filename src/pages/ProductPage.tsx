import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { HeartButton } from '../components/HeartButton/HeartButton'
import { Price } from '../components/ProductCard/Price'
import { ProductGrid } from '../components/ProductCard/ProductGrid'
import { categories, findProduct, ONE_SIZE, products, type Product } from '../data/products'
import { usePageTitle } from '../lib/usePageTitle'
import { useStore } from '../store/useStore'
import { NotFound } from './NotFound'

const BuyForm = ({ product }: { product: Product }) => {
  const { addToCart } = useStore()
  const oneSize = product.sizes[0] === ONE_SIZE
  const [size, setSize] = useState(oneSize ? ONE_SIZE : '')
  const [error, setError] = useState(false)

  return (
    <form
      className="mt-8"
      onSubmit={(e) => {
        e.preventDefault()
        if (size) addToCart(product.slug, size)
        else setError(true)
      }}
    >
      {!oneSize && (
        <fieldset aria-describedby={error ? 'size-error' : undefined}>
          <legend className="font-medium">Size</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((option) => {
              const soldOut = product.soldOut?.includes(option)
              return (
                <label key={option} className="relative">
                  <input
                    type="radio"
                    name="size"
                    value={option}
                    checked={size === option}
                    disabled={soldOut}
                    onChange={() => {
                      setSize(option)
                      setError(false)
                    }}
                    className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
                  />
                  <span className="flex h-12 min-w-14 items-center justify-center border border-ash/50 px-3 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-hover:border-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-disabled:border-line peer-disabled:text-ash peer-disabled:line-through">
                    {option}
                    {soldOut && <span className="sr-only"> sold out</span>}
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>
      )}
      {error && (
        <p id="size-error" role="alert" className="mt-3 text-oxblood">
          Pick a size first.
        </p>
      )}
      <div className="mt-6 flex gap-2">
        <button type="submit" className="btn flex-1">
          Add to bag
        </button>
        <HeartButton product={product} className="!h-12 !w-12 border border-ash/50" />
      </div>
    </form>
  )
}

export const ProductPage = () => {
  const product = findProduct(useParams().slug)
  usePageTitle(product?.name)
  if (!product) return <NotFound />

  // things from other categories, starting with the same edit
  const goesWith = products
    .filter((p) => p.category !== product.category)
    .sort((a, b) => Number(b.edit === product.edit) - Number(a.edit === product.edit))
    .slice(0, 4)

  return (
    <>
      <div className="grid md:grid-cols-[3fr_2fr]">
        <div className="flex items-center justify-center bg-mist md:min-h-[640px]">
          <img
            src={product.image}
            alt={`${product.name} in ${product.colour.toLowerCase()}`}
            className={
              product.smallImage
                ? 'w-full max-w-[380px] py-10 mix-blend-multiply'
                : 'aspect-[4/5] max-h-[860px] w-full object-cover'
            }
          />
        </div>
        <div className="px-5 py-8 md:px-10 md:py-14 lg:px-16">
          <div className="max-w-md md:sticky md:top-28">
            <Link to={`/shop?category=${product.category}`} className="link text-ash">
              {categories[product.category]}
            </Link>
            <h1 className="mt-4 text-3xl lg:text-4xl">{product.name}</h1>
            <p className="mt-3 text-lg">
              <Price price={product.price} was={product.was} />
            </p>
            <p className="mt-6 leading-relaxed">{product.description}</p>
            {/* the key resets the chosen size when jumping between products */}
            <BuyForm key={product.slug} product={product} />
            <dl className="mt-10 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t border-line pt-6">
              <dt className="text-ash">Colour</dt>
              <dd>{product.colour}</dd>
              <dt className="text-ash">Fabric</dt>
              <dd>{product.fabric}</dd>
              <dt className="text-ash">Shipping</dt>
              <dd>Free in the U.S. from $95, otherwise $8</dd>
            </dl>
          </div>
        </div>
      </div>
      <section className="wrap mt-20">
        <h2 className="mb-7 text-3xl">Goes well with</h2>
        <ProductGrid products={goesWith} />
      </section>
    </>
  )
}
