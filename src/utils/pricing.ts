import type { CartItem, Coupon, PriceSummary } from '@/types'
import { getCouponIneligibilityReason } from './couponValidation'

export const FREE_DELIVERY_THRESHOLD = 999
export const DELIVERY_FEE = 49

export function calculateDiscountPercent(mrp: number, price: number): number {
  if (mrp <= 0) return 0
  return Math.round(((mrp - price) / mrp) * 100)
}

export function calculateItemCount(items: CartItem[]): number {
  return items.reduce((count, item) => count + item.quantity, 0)
}

export function calculateTotalMrp(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.product.mrp * item.quantity, 0)
}

/** Sum of selling prices — what the items cost before coupon and delivery. */
export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.product.price * item.quantity, 0)
}

/** Raw discount a coupon gives on an amount. Does not check eligibility. */
export function calculateCouponDiscount(coupon: Coupon, subtotal: number): number {
  let discount: number

  if (coupon.type === 'flat') {
    discount = coupon.value
  } else {
    discount = Math.round((subtotal * coupon.value) / 100)
    if (coupon.maxDiscount !== undefined) {
      discount = Math.min(discount, coupon.maxDiscount)
    }
  }

  // A coupon can never make the items cost less than zero.
  return Math.min(discount, subtotal)
}

/** Free delivery on orders of ₹999 and above, ₹49 otherwise. */
export function calculateDeliveryFee(subtotal: number): number {
  if (subtotal === 0) return 0
  return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE
}

/**
 * The single source of truth for every number shown in the bag,
 * checkout and success screens.
 *
 * If the applied coupon stops being eligible (for example the customer
 * removed items), its discount simply becomes 0 until the bag qualifies again.
 */
export function getPriceSummary(items: CartItem[], appliedCoupon: Coupon | null): PriceSummary {
  const itemCount = calculateItemCount(items)
  const totalMrp = calculateTotalMrp(items)
  const subtotal = calculateSubtotal(items)
  const productDiscount = totalMrp - subtotal

  let couponDiscount = 0
  if (appliedCoupon) {
    const reason = getCouponIneligibilityReason(appliedCoupon, { items, subtotal })
    if (reason === null) {
      couponDiscount = calculateCouponDiscount(appliedCoupon, subtotal)
    }
  }

  const deliveryFee = calculateDeliveryFee(subtotal)
  const amountToFreeDelivery =
    subtotal > 0 && subtotal < FREE_DELIVERY_THRESHOLD ? FREE_DELIVERY_THRESHOLD - subtotal : 0

  const totalPayable = subtotal - couponDiscount + deliveryFee

  return {
    itemCount,
    totalMrp,
    productDiscount,
    subtotal,
    couponDiscount,
    deliveryFee,
    amountToFreeDelivery,
    totalPayable,
  }
}
