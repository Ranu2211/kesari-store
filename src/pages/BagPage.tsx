import { ArrowRight, ShoppingBag } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { useAppSelector } from '@/app/hooks'
import AppliedCouponCard from '@/components/cart/AppliedCouponCard'
import CartLineItem from '@/components/cart/CartLineItem'
import FreeDeliveryProgress from '@/components/cart/FreeDeliveryProgress'
import PriceBreakdown from '@/components/cart/PriceBreakdown'
import EmptyState from '@/components/common/EmptyState'
import MobileActionBar from '@/components/common/MobileActionBar'
import { Button } from '@/components/ui/button'
import { selectCartItems, selectPriceSummary } from '@/features/cart/cartSlice'
import { selectAppliedCoupon } from '@/features/coupons/couponSlice'

export default function BagPage() {
  const navigate = useNavigate()
  const items = useAppSelector(selectCartItems)
  const summary = useAppSelector(selectPriceSummary)
  const appliedCoupon = useAppSelector(selectAppliedCoupon)

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <EmptyState
          icon={ShoppingBag}
          title="Your bag is empty"
          description="Looks like you haven't added anything yet. Explore the collection and find something you love."
          action={
            <Button size="lg" asChild>
              <Link to="/">Continue shopping</Link>
            </Button>
          }
        />
      </div>
    )
  }

  const itemLabel = summary.itemCount === 1 ? '1 item' : `${summary.itemCount} items`

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 pb-32 sm:px-6 lg:px-8 lg:pb-16">
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="text-3xl font-semibold sm:text-4xl">
          Your bag <span className="font-sans text-base font-normal text-muted-foreground">({itemLabel})</span>
        </h1>
        <Link to="/" className="hidden text-sm font-medium text-primary underline-offset-4 hover:underline sm:block">
          Continue shopping
        </Link>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px] lg:gap-10">
        <div className="space-y-4">
          <FreeDeliveryProgress subtotal={summary.subtotal} amountToFreeDelivery={summary.amountToFreeDelivery} />
          <ul className="divide-y divide-border rounded-2xl border border-border bg-card p-4 sm:p-6">
            {items.map((item) => (
              <CartLineItem key={`${item.product.id}-${item.size}`} item={item} />
            ))}
          </ul>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start" aria-label="Order summary">
          <AppliedCouponCard coupon={appliedCoupon} items={items} summary={summary} />
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <PriceBreakdown summary={summary} couponCode={appliedCoupon?.code ?? null} />
            <Button size="lg" className="mt-5 hidden w-full lg:flex" onClick={() => navigate('/checkout')}>
              Proceed to checkout <ArrowRight />
            </Button>
          </div>
        </aside>
      </div>

      <MobileActionBar amount={summary.totalPayable} amountLabel="Total amount">
        <Button size="lg" onClick={() => navigate('/checkout')}>
          Checkout <ArrowRight />
        </Button>
      </MobileActionBar>
    </div>
  )
}
