import { Link } from 'react-router-dom'
import { categories } from '../../data/products'

export const Footer = () => {
  return (
    <footer className="mt-24 bg-mist">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1fr_auto] md:gap-24">
        <div className="max-w-sm">
          <p className="font-display text-xl font-medium">Buy it once, wear it for years.</p>
          <p className="mt-3 text-ash">
            Cein is a demo shop. You can click through everything, but no payment is taken and nothing gets shipped.
          </p>
        </div>
        <nav aria-label="Categories">
          <ul className="space-y-1">
            {Object.entries(categories).map(([key, label]) => (
              <li key={key}>
                <Link to={`/shop?category=${key}`} className="inline-block py-1 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
