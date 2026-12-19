import { CheckCircle2, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Coupon } from '@/types'
import { formatPrice } from '@/utils/currency'
import { formatDate } from '@/utils/date'

interface CouponCardProps {
  coupon: Coupon
  /** Why the coupon can't be used right now. null means it is available. */
  unavailableReason: string | null
  /** How much this coupon would save on the current bag */
  potentialSaving: number
  isApplied: boolean
  onApply: (code: string) => void
}

function getDiscountHeadline(coupon: Coupon): string {
  return coupon.type === 'flat' ? formatPrice(coupon.value) : `${coupon.value}%`
}

export default function CouponCard({
  coupon,
  unavailableReason,
  potentialSaving,
  isApplied,
  onApply,
}: CouponCardProps) {
  const isAvailable = unavailableReason === null

  return (
    <li
      className={cn(
        'relative flex overflow-hidden rounded-2xl border bg-card',
        isApplied ? 'border-success ring-1 ring-success' : 'border-border',
      )}
    >
      {/* Left "ticket stub" with the headline discount */}
      <div
        className={cn(
          'flex w-20 shrink-0 flex-col items-center justify-center px-2 text-center sm:w-24',
          isAvailable ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
        )}
      >
        <span className="font-display text-xl leading-none font-semibold sm:text-2xl">
          {getDiscountHeadline(coupon)}
        </span>
        <span className="mt-1 text-[11px] font-semibold tracking-widest uppercase">off</span>
      </div>

      {/* Perforation between the stub and the details */}
      <div aria-hidden="true" className="relative w-0 border-l-2 border-dashed border-border">
        <span className="absolute -top-2 -left-2 size-4 rounded-full bg-background" />
        <span className="absolute -bottom-2 -left-2 size-4 rounded-full bg-background" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <span
            className={cn(
              'inline-block rounded-md border border-dashed px-2 py-0.5 font-mono text-xs font-semibold tracking-wider',
              isAvailable ? 'border-primary/50 text-primary' : 'border-input text-muted-foreground',
            )}
          >
            {coupon.code}
          </span>
          <h3 className="mt-2 font-sans text-base font-semibold">{coupon.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{coupon.description}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            Min. order {formatPrice(coupon.minOrderValue)} · Valid till {formatDate(coupon.expiresOn)}
          </p>

          {isAvailable && !isApplied && potentialSaving > 0 && (
            <p className="mt-2 text-sm font-semibold text-success">
              You'll save {formatPrice(potentialSaving)}
            </p>
          )}

          {!isAvailable && (
            <p className="mt-2 flex items-start gap-1.5 text-sm font-medium text-amber-800">
              <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              {unavailableReason}
            </p>
          )}
        </div>

        {isAvailable && (
          <div className="shrink-0">
            {isApplied ? (
              <span className="inline-flex h-9 items-center gap-1.5 text-sm font-semibold text-success">
                <CheckCircle2 className="size-4" aria-hidden="true" /> Applied
              </span>
            ) : (
              <Button
                size="sm"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                onClick={() => onApply(coupon.code)}
                aria-label={`Apply coupon ${coupon.code}`}
              >
                Apply
              </Button>
            )}
          </div>
        )}
      </div>
    </li>
  )
}
