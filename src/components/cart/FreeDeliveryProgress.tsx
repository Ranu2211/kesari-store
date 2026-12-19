import { Truck } from 'lucide-react'
import { formatPrice } from '@/utils/currency'
import { FREE_DELIVERY_THRESHOLD } from '@/utils/pricing'

interface FreeDeliveryProgressProps {
  subtotal: number
  amountToFreeDelivery: number
}

export default function FreeDeliveryProgress({ subtotal, amountToFreeDelivery }: FreeDeliveryProgressProps) {
  const qualifies = amountToFreeDelivery === 0
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100))

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <p className="flex items-center gap-2 text-sm">
        <Truck className={qualifies ? 'size-4 text-success' : 'size-4 text-primary'} aria-hidden="true" />
        {qualifies ? (
          <span>
            <span className="font-semibold text-success">Yay! You get free delivery</span> on this order.
          </span>
        ) : (
          <span>
            Add <span className="font-semibold">{formatPrice(amountToFreeDelivery)}</span> more for{' '}
            <span className="font-semibold">free delivery</span>
          </span>
        )}
      </p>
      <div
        role="progressbar"
        aria-label="Progress towards free delivery"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressPercent}
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ${qualifies ? 'bg-success' : 'bg-primary'}`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  )
}
