import { CalendarDays, MapPin } from 'lucide-react'
import { Navigate, useNavigate } from 'react-router'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import SuccessAnimation from '@/components/success/SuccessAnimation'
import { Button } from '@/components/ui/button'
import { clearCart } from '@/features/cart/cartSlice'
import { resetCheckout, selectLastOrder } from '@/features/checkout/checkoutSlice'
import { removeCoupon } from '@/features/coupons/couponSlice'
import { formatPrice } from '@/utils/currency'
import { formatDateTime, formatDeliveryDate } from '@/utils/date'

export default function PaymentSuccessPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const order = useAppSelector(selectLastOrder)

  // Nothing to show if no order was placed (e.g. the page was opened directly).
  if (!order) {
    return <Navigate to="/" replace />
  }

  const isCashOnDelivery = order.paymentMethod === 'cod'

  function handleContinueShopping() {
    // Reset everything so the next visit starts a fresh shopping journey.
    dispatch(clearCart())
    dispatch(removeCoupon())
    dispatch(resetCheckout())
    navigate('/')
  }

  const details = [
    { label: 'Order ID', value: order.id, isMono: true },
    { label: isCashOnDelivery ? 'Amount to pay on delivery' : 'Amount paid', value: formatPrice(order.summary.totalPayable) },
    { label: 'Payment method', value: order.paymentLabel },
    { label: 'Date & time', value: formatDateTime(order.placedAt) },
  ]

  return (
    <div className="mx-auto max-w-2xl px-4 pt-10 pb-16 sm:px-6">
      <div className="text-center">
        <SuccessAnimation />
        <h1 className="mt-6 text-3xl font-semibold sm:text-4xl">
          {isCashOnDelivery ? 'Order placed!' : 'Payment successful!'}
        </h1>
        <p className="mt-2 text-muted-foreground">
          Thank you, {order.address.name.split(' ')[0]}. Your order is confirmed and is being packed with care.
        </p>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex items-center gap-3 bg-success-soft px-5 py-4 sm:px-6">
          <CalendarDays className="size-5 shrink-0 text-success" aria-hidden="true" />
          <p className="text-sm">
            Estimated delivery by{' '}
            <span className="font-semibold text-success">{formatDeliveryDate(order.estimatedDelivery)}</span>
          </p>
        </div>

        <dl className="grid gap-x-6 gap-y-4 p-5 sm:grid-cols-2 sm:p-6">
          {details.map((detail) => (
            <div key={detail.label}>
              <dt className="text-xs text-muted-foreground">{detail.label}</dt>
              <dd className={detail.isMono ? 'mt-0.5 font-mono text-sm font-semibold' : 'mt-0.5 text-sm font-semibold'}>
                {detail.value}
              </dd>
            </div>
          ))}
          <div className="sm:col-span-2">
            <dt className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="size-3" aria-hidden="true" /> Delivering to
            </dt>
            <dd className="mt-0.5 text-sm">
              <span className="font-semibold">{order.address.name}</span>, {order.address.line1}, {order.address.city}{' '}
              – {order.address.pincode}
            </dd>
          </div>
        </dl>

        <div className="border-t border-border p-5 sm:p-6">
          <h2 className="text-base font-semibold">
            Items in this order{' '}
            <span className="font-sans text-sm font-normal text-muted-foreground">({order.summary.itemCount})</span>
          </h2>
          <ul className="mt-4 space-y-3">
            {order.items.map((item) => (
              <li key={`${item.product.id}-${item.size}`} className="flex items-center gap-3">
                <div className="h-14 w-12 shrink-0 rounded-lg bg-tile">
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

          <dl className="mt-5 space-y-1.5 border-t border-dashed border-border pt-4 text-sm">
            {order.summary.productDiscount + order.summary.couponDiscount > 0 && (
              <div className="flex justify-between text-success">
                <dt>
                  Total savings
                  {order.couponCode && <span className="ml-1 font-mono text-xs">(incl. {order.couponCode})</span>}
                </dt>
                <dd className="tabular-nums">
                  {formatPrice(order.summary.productDiscount + order.summary.couponDiscount)}
                </dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Delivery</dt>
              <dd>{order.summary.deliveryFee === 0 ? 'FREE' : formatPrice(order.summary.deliveryFee)}</dd>
            </div>
            <div className="flex justify-between text-base font-semibold">
              <dt>{isCashOnDelivery ? 'To pay on delivery' : 'Total paid'}</dt>
              <dd className="tabular-nums">{formatPrice(order.summary.totalPayable)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <Button size="lg" className="mt-8 w-full sm:mx-auto sm:flex sm:w-72" onClick={handleContinueShopping}>
        Continue shopping
      </Button>
    </div>
  )
}
