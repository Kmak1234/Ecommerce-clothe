import { useState } from 'react'
import { Link } from 'react-router'
import { products } from '../data/products'
import { measures, type Measure } from '../fit/fit'
import { cleanProfile, garmentNames, garmentOf, garments, getFit, type FitProfile, type Garment } from '../fit/productFit'
import { editableLength, fromCm, toCm, type Unit } from '../fit/units'
import { usePageTitle } from '../lib/usePageTitle'
import { useStore } from '../store/useStore'

// what is typed in the fields, by "garment-measure"
type Draft = Record<string, string>

const fieldName = (garment: Garment, measure: Measure) => `${garment}-${measure}`

const eachField = <T,>(use: (garment: Garment, measure: Measure) => T) =>
  garmentNames.flatMap((garment) => garments[garment].measures.map((measure) => use(garment, measure)))

function toDraft(fit: FitProfile, unit: Unit): Draft {
  return Object.fromEntries(
    eachField((garment, measure) => {
      const cm = fit[garment]?.[measure]
      return [fieldName(garment, measure), cm === undefined ? '' : editableLength(cm, unit)]
    }),
  )
}

function toProfile(draft: Draft, unit: Unit): FitProfile {
  const profile: Record<string, Record<string, number>> = {}
  eachField((garment, measure) => {
    const typed = draft[fieldName(garment, measure)]
    if (typed) (profile[garment] ??= {})[measure] = toCm(Number(typed), unit)
  })
  return cleanProfile(profile)
}

export const FitPage = () => {
  usePageTitle('My fit')
  const { fit, setFit, unit, setUnit } = useStore()
  const [draft, setDraft] = useState(() => toDraft(fit, unit))
  const [saved, setSaved] = useState(false)

  const comparable = products.filter((product) => {
    const garment = garmentOf(product)
    return garment && fit[garment]
  })
  const fitting = comparable.filter((product) => getFit(product, fit)?.pick)

  const changeUnit = (next: Unit) => {
    if (next === unit) return
    // convert what is typed already, saved or not
    setDraft(
      Object.fromEntries(
        Object.entries(draft).map(([name, typed]) => [name, typed && editableLength(toCm(Number(typed), unit), next)]),
      ),
    )
    setUnit(next)
  }

  return (
    <div className="wrap pt-10 md:pt-14">
      <h1 className="text-4xl md:text-5xl">My fit</h1>
      <p className="mt-4 max-w-[60ch] text-lg">
        Take something you own and like the fit of, lay it flat with the buttons done up, and measure it. One garment is
        enough to start, and you can skip any field.
      </p>
      <p className="mt-2 max-w-[60ch] text-ash">Your measurements stay in this browser. They are not sent anywhere.</p>

      <form
        className="mt-8"
        onSubmit={(e) => {
          e.preventDefault()
          setFit(toProfile(draft, unit))
          setSaved(true)
        }}
      >
        <fieldset className="flex items-center gap-5">
          <legend className="sr-only">Unit</legend>
          {(['cm', 'in'] as const).map((option) => (
            <label key={option} className="flex min-h-11 cursor-pointer items-center gap-2">
              <input type="radio" name="unit" className="h-4 w-4 accent-ink" checked={unit === option} onChange={() => changeUnit(option)} />
              {option === 'cm' ? 'Centimetres' : 'Inches'}
            </label>
          ))}
        </fieldset>

        <div className="mt-6 grid gap-10 md:grid-cols-3 md:gap-8">
          {garmentNames.map((garment) => (
            <fieldset key={garment} className="min-w-0 border-t border-ink pt-4">
              <legend className="float-left mb-4 w-full font-display text-2xl font-medium tracking-tight">{garments[garment].label}</legend>
              <div className="clear-both grid gap-4">
                {garments[garment].measures.map((measure) => {
                  const name = fieldName(garment, measure)
                  const { label, how, min, max } = measures[measure]
                  return (
                    <div key={name}>
                      <label htmlFor={name}>
                        {label} <span className="text-ash">({unit})</span>
                      </label>
                      <p id={`${name}-how`} className="mb-1.5 text-sm text-ash">
                        {how}
                      </p>
                      <input
                        id={name}
                        type="number"
                        inputMode="decimal"
                        step="any"
                        min={Math.ceil(fromCm(min, unit))}
                        max={Math.floor(fromCm(max, unit))}
                        aria-describedby={`${name}-how`}
                        className="field"
                        value={draft[name]}
                        onChange={(e) => {
                          setDraft({ ...draft, [name]: e.target.value })
                          setSaved(false)
                        }}
                      />
                    </div>
                  )
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="submit" className="btn">
            Save my fit
          </button>
          {Object.keys(fit).length > 0 && (
            <button
              type="button"
              className="link py-2"
              onClick={() => {
                setFit({})
                setDraft(toDraft({}, unit))
                setSaved(false)
              }}
            >
              Delete my measurements
            </button>
          )}
        </div>
        <div role="status" className="mt-6">
          {saved && comparable.length === 0 && <p>Nothing to compare yet. Fill in at least one field.</p>}
          {saved && comparable.length > 0 && (
            <p className="bg-mist p-4 text-lg">
              {fitting.length} of {comparable.length} pieces come in a size close to yours.{' '}
              {fitting.length > 0 && (
                <Link to="/shop?fits=1" className="link">
                  See what fits
                </Link>
              )}
            </p>
          )}
        </div>
      </form>
    </div>
  )
}
