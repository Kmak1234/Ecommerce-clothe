import { describe, expect, it } from 'vitest'
import { chartFromMedium, compare, rankSizes } from './fit'

const chart = chartFromMedium({ chest: 54, shoulders: 43, sleeve: 61 }, ['S', 'M', 'L'])

describe('fit', () => {
  it('grades the other sizes from the medium', () => {
    expect(chart.S).toEqual({ chest: 51.5, shoulders: 41.8, sleeve: 60.2 })
    expect(chart.M).toEqual({ chest: 54, shoulders: 43, sleeve: 61 })
    expect(chart.L).toEqual({ chest: 56.5, shoulders: 44.2, sleeve: 61.8 })
  })

  it('puts the closest size first', () => {
    expect(rankSizes({ chest: 56, shoulders: 44, sleeve: 62 }, chart).map((s) => s.size)).toEqual(['L', 'M', 'S'])
  })

  it('goes for the looser size when two are equally far off', () => {
    expect(rankSizes({ chest: 52 }, { A: { chest: 50 }, B: { chest: 54 } })[0].size).toBe('B')
  })

  it('judges a size by its worst measurement', () => {
    const fit = (chest: number, sleeve: number) => rankSizes({ chest: 54, sleeve: 61 }, { M: { chest, sleeve } })[0].fit
    expect(fit(56, 61)).toBe('good')
    expect(fit(54, 64)).toBe('close')
    expect(fit(54, 66)).toBe('off')
  })

  it('only compares what both garments have', () => {
    expect(compare({ chest: 54, waist: 40 }, { chest: 53.5, sleeve: 61 })).toEqual([
      { measure: 'chest', cm: -0.5, steps: -0.25 },
    ])
    expect(rankSizes({ waist: 40 }, chart)).toEqual([])
    expect(rankSizes({}, chart)).toEqual([])
  })
})
