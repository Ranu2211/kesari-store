import { Separator } from '@/components/ui/separator'
import type { PriceSummary } from '@/types'
import { formatPrice } from '@/utils/currency'
import { DELIVERY_FEE } from '@/utils/pricing'

interface PriceBreakdownProps {
  summary: PriceSummary
  couponCode: string | null
}

/** Itemised totals. Used in the bag and on the checkout screen. */
export default function PriceBreakdown({ summary, couponCode }: PriceBreakdownProps) {
  const totalSavings = summary.productDiscount + summary.couponDiscount
  const itemLabel = summary.itemCount === 1 ? '1 item' : `${summary.itemCount} items`

  return (
    <div>
      <h2 className="text-lg font-semibold">
        Price details <span className="font-sans text-sm font-normal text-muted-foreground">({itemLabel})</span>
      </h2>

      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Total MRP</dt>
          <dd className="tabular-nums">{formatPrice(summary.totalMrp)}</dd>
        </div>

        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Discount on MRP</dt>
          <dd className="text-success tabular-nums">− {formatPrice(summary.productDiscount)}</dd>
        </div>

        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">
            Coupon discount
            {couponCode && summary.couponDiscount > 0 && (
              <span className="ml-1.5 rounded bg-success-soft px-1.5 py-0.5 font-mono text-[11px] text-success">
                {couponCode}
              </span>
            )}
          </dt>
          <dd className={summary.couponDiscount > 0 ? 'text-success tabular-nums' : 'text-muted-foreground'}>
            {summary.couponDiscount > 0 ? `− ${formatPrice(summary.couponDiscount)}` : 'Not applied'}
          </dd>
        </div>

        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Delivery fee</dt>
          <dd className="tabular-nums">
            {summary.deliveryFee === 0 ? (
              <>
                <s className="mr-1.5 text-muted-foreground">{formatPrice(DELIVERY_FEE)}</s>
                <span className="font-semibold text-success">FREE</span>
              </>
            ) : (
              formatPrice(summary.deliveryFee)
            )}
          </dd>
        </div>
      </dl>

      <Separator className="my-4" />

      <div className="flex items-baseline justify-between gap-4">
        <span className="font-semibold">Total amount</span>
        <span className="text-xl font-semibold tabular-nums">{formatPrice(summary.totalPayable)}</span>
      </div>

      {totalSavings > 0 && (
        <p className="mt-4 rounded-lg bg-success-soft px-3 py-2 text-center text-sm font-medium text-success">
          You save {formatPrice(totalSavings)} on this order
        </p>
      )}
    </div>
  )
}
