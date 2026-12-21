import { expect, it } from 'vitest'
import { products } from '../data/products'
import { filterProducts, readFilters } from './filterProducts'

const search = (query: string) => filterProducts(products, readFilters(new URLSearchParams(query)))

it('matches every search word in any order', () => {
  expect(search('q=bag black').map((p) => p.slug)).toEqual(['concertina-phone-bag'])
})

it('hides items that are sold out in the chosen size', () => {
  expect(search('category=knitwear&size=XS')).toEqual([])
  expect(search('category=knitwear&size=S')).toHaveLength(1)
})

it('sorts by price without touching the original list', () => {
  const first = products[0]
  const prices = search('sort=price-low').map((p) => p.price)
  expect(prices).toEqual([...prices].sort((a, b) => a - b))
  expect(products[0]).toBe(first)
})

it('ignores a category that does not exist', () => {
  expect(search('category=hats')).toHaveLength(products.length)
})
