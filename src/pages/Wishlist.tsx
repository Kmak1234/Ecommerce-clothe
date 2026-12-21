import { Link } from 'react-router-dom'
import { ProductGrid } from '../components/ProductCard/ProductGrid'
import { products } from '../data/products'
import { usePageTitle } from '../lib/usePageTitle'
import { useStore } from '../store/useStore'

export const Wishlist = () => {
  usePageTitle('Saved items')
  const { wishlist } = useStore()
  const saved = products.filter((p) => wishlist.includes(p.slug))

  return (
    <div className="wrap pt-10 md:pt-14">
      <h1 className="mb-8 text-4xl md:text-5xl">Saved items</h1>
      {saved.length > 0 ? (
        <ProductGrid products={saved} />
      ) : (
        <>
          <p className="text-ash">Tap the heart on anything you like and it will wait for you here.</p>
          <Link to="/shop" className="btn mt-6">
            Browse the shop
          </Link>
        </>
      )}
    </div>
  )
}
