import { money } from '../../lib/money'

export const Price = ({ price, was }: { price: number; was?: number }) => {
  if (!was) return <span className="tabular-nums">{money(price)}</span>

  return (
    <span className="tabular-nums">
      <span className="sr-only">Now </span>
      <span className="font-medium text-oxblood">{money(price)}</span>{' '}
      <span className="sr-only">was </span>
      <s className="text-ash">{money(was)}</s>
    </span>
  )
}
