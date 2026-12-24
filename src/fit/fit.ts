// Finds the closest size by comparing a garment with one that already fits you.
// Everything is in centimetres, with the garment lying flat.
// This file imports nothing, so you can copy it into another shop.

export const measures = {
  chest: { label: 'Chest', how: 'Armpit to armpit', kind: 'width', tolerance: 2, min: 30, max: 85, grade: 2.5 },
  shoulders: { label: 'Shoulders', how: 'Seam to seam across the back', kind: 'width', tolerance: 1.5, min: 28, max: 70, grade: 1.2 },
  sleeve: { label: 'Sleeve', how: 'Shoulder seam to cuff', kind: 'length', tolerance: 2, min: 35, max: 85, grade: 0.8 },
  waist: { label: 'Waist', how: 'Straight across the waistband', kind: 'width', tolerance: 1.5, min: 25, max: 75, grade: 2.5 },
  hips: { label: 'Hips', how: 'Across the widest part', kind: 'width', tolerance: 2, min: 32, max: 85, grade: 2.5 },
  inseam: { label: 'Inseam', how: 'Crotch seam to hem', kind: 'length', tolerance: 3, min: 40, max: 100, grade: 0.5 },
} as const

export type Measure = keyof typeof measures
export type Measurements = Partial<Record<Measure, number>>
export type SizeChart = Record<string, Measurements>

export type Difference = {
  measure: Measure
  // how much bigger the garment is than yours, negative when it is smaller
  cm: number
  // the same number in tolerances, so -1 to 1 feels the same as yours
  steps: number
}

export type SizeFit = {
  size: string
  fit: 'good' | 'close' | 'off'
  differences: Difference[]
}

export const measureNames = Object.keys(measures) as Measure[]

export function compare(mine: Measurements, garment: Measurements): Difference[] {
  return measureNames.flatMap((measure) => {
    const a = mine[measure]
    const b = garment[measure]
    if (a === undefined || b === undefined) return []
    const cm = Math.round((b - a) * 10) / 10
    return [{ measure, cm, steps: cm / measures[measure].tolerance }]
  })
}

// too tight can't be worn and too loose often can, so tight counts double
const penalty = (differences: Difference[]) =>
  differences.reduce((sum, { steps }) => sum + steps ** 2 * (steps < 0 ? 2 : 1), 0)

// all sizes, closest first, or nothing when there is no measurement in common
export function rankSizes(mine: Measurements, chart: SizeChart): SizeFit[] {
  return Object.entries(chart)
    .map(([size, garment]): SizeFit => {
      const differences = compare(mine, garment)
      const worst = Math.max(...differences.map((d) => Math.abs(d.steps)))
      return { size, differences, fit: worst <= 1 ? 'good' : worst <= 2 ? 'close' : 'off' }
    })
    .filter((result) => result.differences.length > 0)
    .sort((a, b) => penalty(a.differences) - penalty(b.differences))
}

// works out a full chart from the medium, using the usual step between sizes
export function chartFromMedium(medium: Measurements, sizes: string[]): SizeChart {
  const order = ['XS', 'S', 'M', 'L', 'XL']
  return Object.fromEntries(
    sizes.map((size) => {
      const steps = order.indexOf(size) - order.indexOf('M')
      const graded = measureNames.flatMap((measure) => {
        const cm = medium[measure]
        return cm === undefined ? [] : [[measure, Math.round((cm + steps * measures[measure].grade) * 10) / 10]]
      })
      return [size, Object.fromEntries(graded)]
    }),
  )
}
