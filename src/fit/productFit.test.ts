import { describe, expect, it } from 'vitest'
import { findProduct, ONE_SIZE, products } from '../data/products'
import { cleanProfile, getFit, sizeChart } from './productFit'

const product = (slug: string) => findProduct(slug)!

describe('product fit', () => {
  it('skips a sold out size and offers the next one', () => {
    const coat = product('belted-wool-coat') // L is sold out
    const fit = getFit(coat, { coat: { chest: sizeChart(coat).L.chest } })
    expect(fit?.sizes[0].size).toBe('L')
    expect(fit?.pick?.size).toBe('M')
  })

  it('picks nothing when every size is far off', () => {
    const fit = getFit(product('leather-biker-jacket'), { coat: { chest: 80 } })
    expect(fit?.sizes).toHaveLength(5)
    expect(fit?.pick).toBeUndefined()
  })

  it('does not compare coats with trousers, or bags with anything', () => {
    expect(getFit(product('camel-wrap-coat'), { bottom: { waist: 37 } })).toBeNull()
    expect(getFit(product('day-backpack'), { coat: { chest: 55 } })).toBeNull()
  })

  it('has measurements for everything that comes in sizes', () => {
    expect(products.filter((p) => !p.medium && p.sizes[0] !== ONE_SIZE)).toEqual([])
  })

  it('drops saved measurements that make no sense', () => {
    const saved = { coat: { chest: 55, shoulders: 4000, waist: 40, sleeve: '61' }, top: { chest: -1 }, hat: { chest: 50 } }
    expect(cleanProfile(saved)).toEqual({ coat: { chest: 55 } })
    expect(cleanProfile(null)).toEqual({})
    expect(cleanProfile('nonsense')).toEqual({})
  })
})
