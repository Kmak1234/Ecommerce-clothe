import type { Product } from '../../data/products'
import { ProductCard } from './ProductCard'

export const ProductGrid = ({ products }: { products: Product[] }) => {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 lg:grid-cols-4">
      {products.map((product) => (
        <li key={product.slug}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}
