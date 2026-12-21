import { Link } from 'react-router-dom'
import hero from '../assets/editorial/hero.jpg'
import rail from '../assets/editorial/rail.jpg'
import readyToGo from '../assets/editorial/ready-to-go.png'
import smartChic from '../assets/editorial/smart-chic.png'
import { ProductGrid } from '../components/ProductCard/ProductGrid'
import { categories, products } from '../data/products'
import { usePageTitle } from '../lib/usePageTitle'

// the edit names are already printed on these photos
const editPhotos = [
  { edit: 'smart-chic', image: smartChic, label: 'Shop The Smart Chic' },
  { edit: 'ready-to-go', image: readyToGo, label: 'Shop Ready To Go' },
]

export const Home = () => {
  usePageTitle()

  const newIn = products.filter((p) => p.isNew).slice(0, 4)

  return (
    <>
      <section className="relative bg-[#c6c4c2]">
        <img
          src={hero}
          alt="Woman in a ribbed camel roll neck carrying a tan leather bag"
          className="aspect-[4/3] w-full object-cover object-[35%_0] md:aspect-[1400/712] md:max-h-[820px]"
        />
        {/* the right side of the photo is empty, so the text sits there on wide screens */}
        <div className="wrap py-8 md:absolute md:inset-y-0 md:left-[64%] md:mx-0 md:flex md:w-[36%] md:flex-col md:items-start md:justify-center md:px-0 md:pr-10">
          <h1 className="text-4xl lg:text-6xl">Knitwear for the cold months</h1>
          <p className="mt-4 max-w-xs text-lg">Alpaca, wool and heavy cotton in colours that go with what you own.</p>
          <Link to="/shop?category=knitwear" className="btn mt-7">
            Shop knitwear
          </Link>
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
          <Link key={item.edit} to={`/shop?edit=${item.edit}`} className="group overflow-hidden outline-offset-[-4px]">
            <img
              src={item.image}
              alt={item.label}
              loading="lazy"
              className="w-full transition-transform duration-700 group-hover:scale-[1.02]"
            />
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
