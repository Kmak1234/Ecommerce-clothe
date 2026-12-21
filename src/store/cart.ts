import { findProduct } from '../data/products'

export type CartLine = { slug: string; size: string; qty: number }

export const FREE_SHIPPING_FROM = 95
export const SHIPPING = 8
export const MAX_QTY = 10

const sameLine = (a: CartLine, slug: string, size: string) => a.slug === slug && a.size === size

export function addLine(cart: CartLine[], slug: string, size: string): CartLine[] {
  const existing = cart.find((line) => sameLine(line, slug, size))
  if (existing) return setQty(cart, slug, size, existing.qty + 1)
  return [...cart, { slug, size, qty: 1 }]
}

// setting the quantity to 0 removes the line
export function setQty(cart: CartLine[], slug: string, size: string, qty: number): CartLine[] {
  if (qty < 1) return cart.filter((line) => !sameLine(line, slug, size))
  return cart.map((line) => (sameLine(line, slug, size) ? { ...line, qty: Math.min(qty, MAX_QTY) } : line))
}

export function getTotals(cart: CartLine[]) {
  const count = cart.reduce((sum, line) => sum + line.qty, 0)
  const subtotal = cart.reduce((sum, line) => sum + (findProduct(line.slug)?.price ?? 0) * line.qty, 0)
  const shipping = count === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING
  return { count, subtotal, shipping, total: subtotal + shipping }
}

// a saved cart can be out of date, so drop anything we no longer sell
export function cleanCart(saved: unknown): CartLine[] {
  if (!Array.isArray(saved)) return []
  return saved.filter((line): line is CartLine => {
    const product = findProduct(line?.slug)
    return (
      !!product &&
      product.sizes.includes(line.size) &&
      !product.soldOut?.includes(line.size) &&
      Number.isInteger(line.qty) &&
      line.qty > 0 &&
      line.qty <= MAX_QTY
    )
  })
}
