export type Unit = 'cm' | 'in'

const CM_PER_INCH = 2.54

export const fromCm = (cm: number, unit: Unit) => (unit === 'in' ? cm / CM_PER_INCH : cm)
export const toCm = (value: number, unit: Unit) => (unit === 'in' ? value * CM_PER_INCH : value)

// one decimal is as precise as a tape measure gets
export const formatLength = (cm: number, unit: Unit) => String(Math.round(fromCm(cm, unit) * 10) / 10)

// for form fields: inches get a second decimal, so switching units back and forth changes nothing
export const editableLength = (cm: number, unit: Unit) => {
  const precision = unit === 'in' ? 100 : 10
  return String(Math.round(fromCm(cm, unit) * precision) / precision)
}
