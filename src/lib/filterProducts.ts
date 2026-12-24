import { categories, edits, type Product } from '../data/products'

export type Filters = {
  category: string
  edit: string
  show: string
  size: string
  sort: string
  // '1' shows only what fits, see Shop.tsx
  fits: string
  q: string
}

export function readFilters(params: URLSearchParams): Filters {
  const get = (key: string) => params.get(key) ?? ''
  return {
    category: get('category') in categories ? get('category') : '',
    edit: get('edit') in edits ? get('edit') : '',
    show: get('show'),
    size: get('size'),
    sort: get('sort'),
    fits: get('fits'),
    q: get('q').trim(),
  }
}

export function filterProducts(products: Product[], filters: Filters) {
  const words = filters.q.toLowerCase().split(/\s+/).filter(Boolean)

  const matches = products.filter((p) => {
    if (filters.category && p.category !== filters.category) return false
    if (filters.edit && p.edit !== filters.edit) return false
    if (filters.show === 'new' && !p.isNew) return false
    if (filters.show === 'sale' && !p.was) return false
    if (filters.size && (!p.sizes.includes(filters.size) || p.soldOut?.includes(filters.size))) return false

    // every word has to show up somewhere, so "black bag" finds the black bag
    const text = `${p.name} ${p.colour} ${p.fabric} ${categories[p.category]}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })

  if (filters.sort === 'price-low') matches.sort((a, b) => a.price - b.price)
  if (filters.sort === 'price-high') matches.sort((a, b) => b.price - a.price)
  return matches
}
