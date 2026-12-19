import { ArrowLeft, TicketPercent, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import CouponCard from '@/components/coupons/CouponCard'
import CouponInput from '@/components/coupons/CouponInput'
import { Button } from '@/components/ui/button'
import { COUPONS } from '@/data/coupons'
import { selectCartItems, selectPriceSummary } from '@/features/cart/cartSlice'
import { applyCoupon, removeCoupon, selectAppliedCouponCode } from '@/features/coupons/couponSlice'
import { getCouponIneligibilityReason, validateCoupon } from '@/utils/couponValidation'
import { formatPrice } from '@/utils/currency'
import { calculateCouponDiscount } from '@/utils/pricing'

export default function CouponsPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const items = useAppSelector(selectCartItems)
  const summary = useAppSelector(selectPriceSummary)
  const appliedCouponCode = useAppSelector(selectAppliedCouponCode)

  const cart = { items, subtotal: summary.subtotal }

  // Split coupons into available / unavailable, keeping the reason for the latter.
  const couponsWithStatus = COUPONS.map((coupon) => ({
    coupon,
    unavailableReason: getCouponIneligibilityReason(coupon, cart),
    potentialSaving: calculateCouponDiscount(coupon, summary.subtotal),
  }))
  const availableCoupons = couponsWithStatus.filter((entry) => entry.unavailableReason === null)
  const unavailableCoupons = couponsWithStatus.filter((entry) => entry.unavailableReason !== null)

  /**
   * Shared by the manual code input and the "Apply" buttons on coupon cards.
   * Returns an error message, or null when the coupon was applied.
   */
  function handleApplyCoupon(code: string): string | null {
    const result = validateCoupon(code, cart, appliedCouponCode)
    if (!result.isValid) return result.error

    const { coupon } = result
    dispatch(applyCoupon(coupon.code))
    toast.success(`${coupon.code} applied`, {
      description: `You save ${formatPrice(calculateCouponDiscount(coupon, summary.subtotal))} on this order.`,
    })
    navigate('/bag')
    return null
  }

  function handleApplyFromCard(code: string) {
    const error = handleApplyCoupon(code)
    if (error) toast.error(error)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 pb-16 sm:px-6">
      <Link
        to="/bag"
        className="inline-flex h-10 items-center gap-1.5 rounded-full pr-3 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" /> Back to bag
      </Link>

      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Coupons & offers</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Your bag value is <span className="font-semibold text-foreground">{formatPrice(summary.subtotal)}</span>.
        One coupon can be used per order.
      </p>

      <div className="mt-6 space-y-4">
        <CouponInput onApply={handleApplyCoupon} />

        {appliedCouponCode && (
          <div className="flex items-center gap-3 rounded-2xl border border-success/30 bg-success-soft p-4">
            <TicketPercent className="size-5 shrink-0 text-success" aria-hidden="true" />
            <p className="flex-1 text-sm">
              <span className="font-mono font-semibold">{appliedCouponCode}</span> is currently applied. Remove it
              to use a different coupon.
            </p>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => dispatch(removeCoupon())}
              aria-label={`Remove coupon ${appliedCouponCode}`}
            >
              <X /> Remove
            </Button>
          </div>
        )}
      </div>

      <section aria-labelledby="available-heading" className="mt-10">
        <h2 id="available-heading" className="text-xl font-semibold">
          Available for your bag <span className="font-sans text-sm text-muted-foreground">({availableCoupons.length})</span>
        </h2>
        {availableCoupons.length === 0 ? (
          <p className="mt-3 rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            No coupons can be used on your bag right now. Check the offers below to see what unlocks them.
          </p>
        ) : (
          <ul className="mt-4 space-y-4">
            {availableCoupons.map((entry) => (
              <CouponCard
                key={entry.coupon.code}
                coupon={entry.coupon}
                unavailableReason={null}
                potentialSaving={entry.potentialSaving}
                isApplied={entry.coupon.code === appliedCouponCode}
                onApply={handleApplyFromCard}
              />
            ))}
          </ul>
        )}
      </section>

      {unavailableCoupons.length > 0 && (
        <section aria-labelledby="unavailable-heading" className="mt-10">
          <h2 id="unavailable-heading" className="text-xl font-semibold">
            Unavailable <span className="font-sans text-sm text-muted-foreground">({unavailableCoupons.length})</span>
          </h2>
          <ul className="mt-4 space-y-4">
            {unavailableCoupons.map((entry) => (
              <CouponCard
                key={entry.coupon.code}
                coupon={entry.coupon}
                unavailableReason={entry.unavailableReason}
                potentialSaving={0}
                isApplied={false}
                onApply={handleApplyFromCard}
              />
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
