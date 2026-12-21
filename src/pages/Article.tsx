import { Link, useParams } from 'react-router-dom'
import { articles } from '../data/journal'
import { usePageTitle } from '../lib/usePageTitle'
import { NotFound } from './NotFound'

export const Article = () => {
  const { slug } = useParams()
  const article = articles.find((a) => a.slug === slug)
  usePageTitle(article?.title)
  if (!article) return <NotFound />

  return (
    <article className="wrap grid gap-10 pt-10 md:grid-cols-[2fr_3fr] md:gap-16 md:pt-14">
      <img src={article.image} alt={article.alt} className="aspect-[4/5] w-full object-cover" />
      <div className="max-w-[62ch]">
        <Link to="/journal" className="link text-ash">
          Journal
        </Link>
        <h1 className="mt-4 text-4xl md:text-5xl">{article.title}</h1>
        <p className="mt-5 text-xl">{article.intro}</p>
        <div className="mt-8 space-y-5 text-lg leading-relaxed">
          {article.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
    </article>
  )
}
