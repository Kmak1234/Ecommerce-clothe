import { Link } from 'react-router'
import hero from '../assets/editorial/hero.jpg'
import rail from '../assets/editorial/rail.jpg'
import readyToGo from '../assets/editorial/ready-to-go.jpg'
import smartChic from '../assets/editorial/smart-chic.jpg'
import { ProductGrid } from '../components/ProductCard/ProductGrid'
import { categories, edits, products } from '../data/products'
import { usePageTitle } from '../lib/usePageTitle'

const editPhotos = [
  { edit: 'smart-chic', image: smartChic },
  { edit: 'ready-to-go', image: readyToGo },
] as const

export const Home = () => {
  usePageTitle()

  const newIn = products.filter((p) => p.isNew).slice(0, 4)

  return (
    <>
      <section className="relative">
        <img
          src={hero}
          alt="Woman in a camel roll neck jumper in front of an olive green wall"
          className="aspect-[4/3] w-full object-cover object-[35%_0] md:aspect-[1400/712] md:max-h-[820px]"
        />
        {/* on wide screens the text sits on the empty right side of the photo */}
        <div className="wrap py-8 md:absolute md:right-10 md:top-1/2 md:mx-0 md:w-[32%] md:max-w-md md:-translate-y-1/2 md:bg-white md:p-8">
          <h1 className="text-4xl lg:text-5xl">Start with clothes that already fit</h1>
          <p className="mt-4 max-w-xs text-lg">Measure a few things you own and see how every piece here compares, size by size.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to="/fit" className="btn">
              Add your clothes
            </Link>
            <Link to="/shop" className="link py-2">
              Browse the shop
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap mt-16 md:mt-24">
        <div className="mb-7 flex items-baseline justify-between gap-4">
          <h2 className="text-3xl md:text-4xl">What to wear now</h2>
          <Link to="/shop?show=new" className="link shrink-0">
            All new arrivals
          </Link>
        </div>
        <ProductGrid products={newIn} />
      </section>

      <section aria-label="Edits" className="mt-20 grid md:mt-28 md:grid-cols-2">
        {editPhotos.map((item) => (
          <Link key={item.edit} to={`/shop?edit=${item.edit}`} className="group relative overflow-hidden outline-offset-[-4px]">
            <img
              src={item.image}
              alt=""
              loading="lazy"
              className="w-full transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-5 left-5 bg-white px-4 py-2 font-display text-xl font-medium group-hover:underline md:bottom-8 md:left-10">
              {edits[item.edit]}
            </span>
          </Link>
        ))}
      </section>

      <section className="wrap mt-20 grid items-center gap-10 md:mt-28 md:grid-cols-[2fr_3fr] md:gap-20">
        <img
          src={rail}
          alt="Blouses and dresses in white and rust on a clothes rail"
          loading="lazy"
          className="aspect-[4/5] w-full object-cover"
        />
        <div>
          <h2 className="sr-only">Shop by category</h2>
          <ul>
            {Object.entries(categories).map(([key, label]) => (
              <li key={key} className="border-b border-line">
                <Link
                  to={`/shop?category=${key}`}
                  className="flex items-baseline justify-between py-4 font-display text-2xl font-medium tracking-tight transition-[padding] hover:pl-3 md:py-5 lg:text-4xl"
                >
                  {label}
                  <span className="font-sans text-base font-normal text-ash">
                    {products.filter((p) => p.category === key).length}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
