import type { ReactNode } from 'react'
import PriceBreakdown from '@/components/cart/PriceBreakdown'
import type { CartItem, PriceSummary } from '@/types'
import { formatPrice } from '@/utils/currency'

interface OrderSummaryProps {
  items: CartItem[]
  summary: PriceSummary
  couponCode: string | null
  /** Pay button (desktop only) */
  children?: ReactNode
}

export default function OrderSummary({ items, summary, couponCode, children }: OrderSummaryProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <h2 className="text-lg font-semibold">Order summary</h2>

      <ul className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
        {items.map((item) => (
          <li key={`${item.product.id}-${item.size}`} className="flex gap-3">
            <div className="h-16 w-13 shrink-0 rounded-lg bg-tile">
              <img src={item.product.image} alt="" className="size-full object-contain p-1 mix-blend-multiply" />
            </div>
            <div className="min-w-0 flex-1 text-sm">
              <p className="line-clamp-1 font-medium">{item.product.name}</p>
              <p className="text-xs text-muted-foreground">
                Size {item.size} · Qty {item.quantity}
              </p>
            </div>
            <p className="text-sm font-semibold tabular-nums">
              {formatPrice(item.product.price * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <div className="my-5 border-t border-dashed border-border" />

      <PriceBreakdown summary={summary} couponCode={couponCode} />

      {children}
    </div>
  )
}
