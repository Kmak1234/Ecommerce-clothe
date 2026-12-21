import { Link } from 'react-router-dom'
import { articles } from '../data/journal'
import { usePageTitle } from '../lib/usePageTitle'

export const Journal = () => {
  usePageTitle('Journal')

  return (
    <div className="wrap pt-10 md:pt-14">
      <h1 className="text-4xl md:text-5xl">Journal</h1>
      <ul className="mt-10 grid gap-12 md:grid-cols-3 md:gap-5">
        {articles.map((article) => (
          <li key={article.slug} className="group relative">
            <img src={article.image} alt="" className="aspect-[4/5] w-full object-cover" />
            <h2 className="mt-4 text-2xl">
              <Link to={`/journal/${article.slug}`} className="after:absolute after:inset-0 group-hover:underline">
                {article.title}
              </Link>
            </h2>
            <p className="mt-2 max-w-sm text-ash">{article.intro}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
