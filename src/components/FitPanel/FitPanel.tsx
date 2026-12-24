import { Link } from 'react-router'
import type { Product } from '../../data/products'
import { measureNames, measures, type Difference } from '../../fit/fit'
import { garmentOf, garments, getFit, sizeChart, type ProductFit } from '../../fit/productFit'
import { formatLength, type Unit } from '../../fit/units'
import { useStore } from '../../store/useStore'

function describe({ measure, cm }: Difference, unit: Unit) {
  const amount = formatLength(Math.abs(cm), unit)
  if (amount === '0') return 'Same as yours'
  const words = measures[measure].kind === 'width' ? ['narrower', 'wider'] : ['shorter', 'longer']
  return `${amount} ${unit} ${words[cm < 0 ? 0 : 1]}`
}

function headline({ garment, sizes, pick }: ProductFit) {
  const { yours } = garments[garment]
  const [best] = sizes
  if (!pick) return best.fit === 'off' ? `No size is close to ${yours}` : `${best.size} is closest to ${yours}, but it is sold out`
  if (pick !== best) return `${best.size} is closest to ${yours}, but it is sold out. ${pick.size} is the next best`
  return pick.fit === 'good' ? `${pick.size} fits like ${yours}` : `${pick.size} is closest to ${yours}`
}

// the grey band is where you would not notice the difference
const Scale = ({ steps }: { steps: number }) => {
  const position = 50 + (Math.max(-3, Math.min(3, steps)) / 3) * 48
  return (
    <span aria-hidden="true" className="relative block h-4 border-x border-line">
      <span className="absolute inset-y-0 left-[34%] w-[32%] bg-stone" />
      <span className="absolute inset-x-0 top-1/2 h-px bg-line" />
      <span
        className={`absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full ${Math.abs(steps) > 1 ? 'bg-oxblood' : 'bg-ink'}`}
        style={{ left: `${position}%` }}
      />
    </span>
  )
}

type Props = { product: Product; size: string; onPick: (size: string) => void }

export const FitPanel = ({ product, size, onPick }: Props) => {
  const { fit, unit } = useStore()
  const garment = garmentOf(product)
  if (!garment) return null

  const match = getFit(product, fit)
  const chart = sizeChart(product)
  const columns = measureNames.filter((measure) => product.medium?.[measure] !== undefined)
  const shown = match && (match.sizes.find((s) => s.size === size) ?? match.pick ?? match.sizes[0])

  return (
    <section aria-label="Fit" className="mt-6 border border-line p-4">
      {match && shown ? (
        <>
          <p className="font-medium">{headline(match)}</p>
          <p className="mt-3 text-sm text-ash">Size {shown.size} next to yours</p>
          <dl className="mt-2 space-y-2 text-sm">
            {shown.differences.map((difference) => (
              <div key={difference.measure} className="grid grid-cols-[5rem_1fr_7.5rem] items-center gap-3">
                <dt>{measures[difference.measure].label}</dt>
                <dd className="order-last text-right tabular-nums">{describe(difference, unit)}</dd>
                <dd aria-hidden="true">
                  <Scale steps={difference.steps} />
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-3 flex flex-wrap gap-x-5">
            {match.pick && match.pick.size !== size && (
              <button type="button" className="link py-2" onClick={() => onPick(match.pick!.size)}>
                Choose {match.pick.size}
              </button>
            )}
            <Link to="/fit" className="link py-2">
              Edit my fit
            </Link>
          </div>
        </>
      ) : (
        <>
          <p className="font-medium">Not sure about the size?</p>
          <p className="mt-1 text-ash">Compare it with something you already own and like the fit of.</p>
          <Link to="/fit" className="link mt-1 inline-block py-2">
            Add your clothes
          </Link>
        </>
      )}
      <details className="mt-2 border-t border-line pt-3">
        <summary className="cursor-pointer py-1">All measurements</summary>
        <div className="overflow-x-auto">
          <table className="mt-2 w-full text-left text-sm tabular-nums">
            <caption className="pb-2 text-left text-ash">The garment lying flat, in {unit === 'cm' ? 'centimetres' : 'inches'}</caption>
            <thead>
              <tr className="border-b border-line">
                <th className="py-2 pr-3 font-medium">Size</th>
                {columns.map((measure) => (
                  <th key={measure} className="py-2 pr-3 font-medium">
                    {measures[measure].label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {product.sizes.map((option) => (
                <tr key={option}>
                  <th className="py-1.5 pr-3 font-normal">{option}</th>
                  {columns.map((measure) => (
                    <td key={measure} className="py-1.5 pr-3">
                      {formatLength(chart[option][measure]!, unit)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  )
}
