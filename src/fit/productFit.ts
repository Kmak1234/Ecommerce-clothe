import type { Product } from '../data/products'
import { chartFromMedium, measures, rankSizes, type Measure, type Measurements, type SizeFit } from './fit'

// coats are cut bigger than shirts, so each kind is compared with its own garment
export const garments = {
  coat: { label: 'Coat or jacket', yours: 'your coat', measures: ['chest', 'shoulders', 'sleeve'] },
  top: { label: 'Jumper or shirt', yours: 'your top', measures: ['chest', 'shoulders', 'sleeve'] },
  bottom: { label: 'Trousers or skirt', yours: 'your trousers or skirt', measures: ['waist', 'hips', 'inseam'] },
} as const satisfies Record<string, { label: string; yours: string; measures: readonly Measure[] }>

export type Garment = keyof typeof garments
export type FitProfile = Partial<Record<Garment, Measurements>>

export const garmentNames = Object.keys(garments) as Garment[]

export function garmentOf(product: Product): Garment | undefined {
  if (!product.medium) return undefined
  if (product.category === 'outerwear') return 'coat'
  if (product.category === 'bottoms') return 'bottom'
  return 'top'
}

export const sizeChart = (product: Product) => chartFromMedium(product.medium ?? {}, product.sizes)

export type ProductFit = {
  garment: Garment
  // closest first, sold out sizes included
  sizes: SizeFit[]
  // the closest size you can buy, if any is close enough
  pick?: SizeFit
}

export function getFit(product: Product, profile: FitProfile): ProductFit | null {
  const garment = garmentOf(product)
  const mine = garment && profile[garment]
  if (!mine) return null

  const sizes = rankSizes(mine, sizeChart(product))
  if (sizes.length === 0) return null
  return { garment, sizes, pick: sizes.find((s) => s.fit !== 'off' && !product.soldOut?.includes(s.size)) }
}

// what is in local storage can be old or edited by hand, so keep only sane numbers
export function cleanProfile(saved: unknown): FitProfile {
  const profile: FitProfile = {}
  for (const garment of garmentNames) {
    const values = (saved as Record<string, Record<string, unknown>> | null)?.[garment]
    const clean: Measurements = {}
    for (const measure of garments[garment].measures) {
      const cm = values?.[measure]
      if (typeof cm === 'number' && cm >= measures[measure].min && cm <= measures[measure].max) clean[measure] = cm
    }
    if (Object.keys(clean).length > 0) profile[garment] = clean
  }
  return profile
}
