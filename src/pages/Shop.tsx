import { Link, useSearchParams } from 'react-router'
import { ProductGrid } from '../components/ProductCard/ProductGrid'
import { categories, edits, products, sizeOrder, type Category, type Edit } from '../data/products'
import { getFit } from '../fit/productFit'
import { filterProducts, readFilters, type Filters } from '../lib/filterProducts'
import { usePageTitle } from '../lib/usePageTitle'
import { useStore } from '../store/useStore'

function pageHeading(filters: Filters) {
  if (filters.q) return `Results for "${filters.q}"`
  if (filters.edit) return edits[filters.edit as Edit]
  if (filters.show === 'new') return 'New arrivals'
  if (filters.show === 'sale') return 'Sale'
  if (filters.category) return categories[filters.category as Category]
  return 'Shop all'
}

const chip =
  'inline-flex min-h-11 items-center border px-4 transition-colors border-line hover:border-ink ' +
  'aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white'

export const Shop = () => {
  // filters live in the url so they survive a refresh and can be shared
  const [params, setParams] = useSearchParams()
  const filters = readFilters(params)
  const { fit } = useStore()
  const hasFit = Object.keys(fit).length > 0
  const matches = filterProducts(products, filters)
  const results = filters.fits ? matches.filter((product) => getFit(product, fit)?.pick) : matches
  const heading = pageHeading(filters)
  usePageTitle(heading)

  const setFilter = (key: keyof Filters, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  return (
    <div className="wrap pt-10 md:pt-14">
      <h1 className="text-4xl md:text-5xl">{heading}</h1>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Category">
        <button type="button" className={chip} aria-pressed={!filters.category} onClick={() => setFilter('category', '')}>
          Everything
        </button>
        {Object.entries(categories).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={chip}
            aria-pressed={filters.category === key}
            onClick={() => setFilter('category', key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-line py-3">
        <p role="status" className="mr-auto text-ash">
          {results.length} {results.length === 1 ? 'piece' : 'pieces'}
        </p>
        {hasFit ? (
          <button
            type="button"
            className={chip}
            aria-pressed={!!filters.fits}
            onClick={() => setFilter('fits', filters.fits ? '' : '1')}
          >
            Fits me
          </button>
        ) : (
          <Link to="/fit" className="link py-2">
            Show what fits me
          </Link>
        )}
        <label className="flex items-center gap-2">
          Size
          <select className="h-11 bg-white pr-1 font-medium" value={filters.size} onChange={(e) => setFilter('size', e.target.value)}>
            <option value="">Any</option>
            {sizeOrder.map((size) => (
              <option key={size}>{size}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2">
          Sort
          <select className="h-11 bg-white pr-1 font-medium" value={filters.sort} onChange={(e) => setFilter('sort', e.target.value)}>
            <option value="">Featured</option>
            <option value="price-low">Price, low to high</option>
            <option value="price-high">Price, high to low</option>
          </select>
        </label>
      </div>

      <div className="mt-8">
        {results.length > 0 ? (
          <ProductGrid products={results} />
        ) : (
          <div className="py-16">
            <h2 className="text-2xl">Nothing matches that</h2>
            <p className="mt-2 text-ash">
              {filters.fits
                ? 'We can only compare the kinds of clothes you have measured. Add more under My fit, or look at everything.'
                : 'Try another size or category, or start again from the full shop.'}
            </p>
            <Link to="/shop" className="btn mt-6">
              Clear filters
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
