import { describe, expect, it } from 'vitest'
import { addLine, cleanCart, getTotals, MAX_QTY, setQty } from './cart'

const tee = { slug: 'heavy-cotton-tee', size: 'M', qty: 1 } // $42

describe('cart', () => {
  it('stacks the same size and keeps other sizes apart', () => {
    let cart = addLine([], tee.slug, 'M')
    cart = addLine(cart, tee.slug, 'M')
    cart = addLine(cart, tee.slug, 'L')
    expect(cart).toEqual([
      { ...tee, qty: 2 },
      { ...tee, size: 'L' },
    ])
  })

  it('removes a line at zero and stops at the maximum', () => {
    expect(setQty([tee], tee.slug, 'M', 0)).toEqual([])
    expect(setQty([tee], tee.slug, 'M', 99)[0].qty).toBe(MAX_QTY)
  })

  it('charges shipping under $95 only', () => {
    expect(getTotals([{ ...tee, qty: 2 }])).toEqual({ count: 2, subtotal: 84, shipping: 8, total: 92 })
    expect(getTotals([{ ...tee, qty: 3 }])).toEqual({ count: 3, subtotal: 126, shipping: 0, total: 126 })
    expect(getTotals([]).total).toBe(0)
  })

  it('throws away saved lines that no longer make sense', () => {
    const saved = [tee, { ...tee, slug: 'gone' }, { ...tee, size: 'XXL' }, { ...tee, qty: -1 }, null]
    expect(cleanCart(saved)).toEqual([tee])
    expect(cleanCart('nonsense')).toEqual([])
    // XS is sold out in this one
    expect(cleanCart([{ slug: 'cable-knit-cardigan', size: 'XS', qty: 1 }])).toEqual([])
  })
})
