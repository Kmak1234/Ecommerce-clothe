import { Link } from 'react-router-dom'
import hero from '../assets/editorial/hero.jpg'
import { usePageTitle } from '../lib/usePageTitle'

export const Home = () => {
  usePageTitle()

  return (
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
  )
}
