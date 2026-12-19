import { ChevronRight, CircleAlert, TicketPercent, X } from 'lucide-react'
import { Link } from 'react-router'
import { useAppDispatch } from '@/app/hooks'
import { removeCoupon } from '@/features/coupons/couponSlice'
import type { CartItem, Coupon, PriceSummary } from '@/types'
import { getCouponIneligibilityReason } from '@/utils/couponValidation'
import { formatPrice } from '@/utils/currency'

interface AppliedCouponCardProps {
  coupon: Coupon | null
  items: CartItem[]
  summary: PriceSummary
}

/**
 * Shows the applied coupon with a remove button, or a link to the
 * coupons screen when nothing is applied.
 */
export default function AppliedCouponCard({ coupon, items, summary }: AppliedCouponCardProps) {
  const dispatch = useAppDispatch()

  if (!coupon) {
    return (
      <Link
        to="/coupons"
        className="flex items-center gap-3 rounded-2xl border border-dashed border-primary/40 bg-saffron-soft/60 p-4 transition-colors hover:border-primary hover:bg-saffron-soft"
      >
        <TicketPercent className="size-5 shrink-0 text-primary" aria-hidden="true" />
        <span className="flex-1">
          <span className="block text-sm font-semibold">Apply coupon</span>
          <span className="block text-xs text-muted-foreground">See offers available on your bag</span>
        </span>
        <ChevronRight className="size-4 text-muted-foreground" aria-hidden="true" />
      </Link>
    )
  }

  // The coupon stays applied, but it only gives a discount while the bag qualifies.
  const ineligibilityReason = getCouponIneligibilityReason(coupon, { items, subtotal: summary.subtotal })

  return (
    <div
      className={
        ineligibilityReason
          ? 'rounded-2xl border border-amber-300 bg-amber-50 p-4'
          : 'rounded-2xl border border-success/30 bg-success-soft p-4'
      }
    >
      <div className="flex items-start gap-3">
        {ineligibilityReason ? (
          <CircleAlert className="mt-0.5 size-5 shrink-0 text-amber-700" aria-hidden="true" />
        ) : (
          <TicketPercent className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
        )}

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">
            <span className="font-mono">{coupon.code}</span> applied
          </p>
          {ineligibilityReason ? (
            <p className="mt-0.5 text-xs text-amber-800">{ineligibilityReason}</p>
          ) : (
            <p className="mt-0.5 text-xs text-success">You save {formatPrice(summary.couponDiscount)}</p>
          )}
          <Link to="/coupons" className="mt-2 inline-block text-xs font-semibold text-primary underline-offset-4 hover:underline">
            View all coupons
          </Link>
        </div>

        <button
          type="button"
          onClick={() => dispatch(removeCoupon())}
          className="-mt-1.5 -mr-1.5 flex h-9 items-center gap-1 rounded-full px-3 text-xs font-semibold text-foreground/80 transition-colors hover:bg-foreground/5"
          aria-label={`Remove coupon ${coupon.code}`}
        >
          <X className="size-3.5" aria-hidden="true" /> Remove
        </button>
      </div>
    </div>
  )
}
