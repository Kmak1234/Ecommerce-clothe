import { expect, it } from 'vitest'
import { editableLength, formatLength, toCm } from './units'

it('survives switching to inches and back', () => {
  for (let mm = 250; mm <= 1000; mm++) {
    const cm = String(mm / 10)
    const inches = editableLength(Number(cm), 'in')
    expect(editableLength(toCm(Number(inches), 'in'), 'cm')).toBe(cm)
  }
})

it('shows one decimal', () => {
  expect(formatLength(56, 'in')).toBe('22')
  expect(formatLength(1.25, 'cm')).toBe('1.3')
})
