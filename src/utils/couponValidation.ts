import { findCouponByCode } from '@/data/coupons'
import type { CartItem, Coupon } from '@/types'
import { formatDate } from './date'
import { formatPrice } from './currency'

/** What coupon rules need to know about the bag. */
export interface CouponCartContext {
  items: CartItem[]
  /** Total of selling prices (before coupon and delivery) */
  subtotal: number
}

export type CouponValidationResult =
  | { isValid: true; coupon: Coupon }
  | { isValid: false; error: string }

export function isCouponExpired(coupon: Coupon, today = new Date()): boolean {
  // A coupon is usable until the very end of its expiry day.
  const endOfExpiryDay = new Date(`${coupon.expiresOn}T23:59:59`)
  return today > endOfExpiryDay
}

/**
 * Checks a coupon's own rules against the current bag.
 * Returns a customer-facing reason when the coupon can't be used, or null when it can.
 */
export function getCouponIneligibilityReason(
  coupon: Coupon,
  cart: CouponCartContext,
  today = new Date(),
): string | null {
  if (isCouponExpired(coupon, today)) {
    return `This coupon expired on ${formatDate(coupon.expiresOn)}.`
  }

  if (cart.items.length === 0) {
    return 'Add items to your bag to use this coupon.'
  }

  if (cart.subtotal < coupon.minOrderValue) {
    const shortfall = coupon.minOrderValue - cart.subtotal
    return `Add ${formatPrice(shortfall)} more to unlock this coupon.`
  }

  if (coupon.requiredCategory) {
    const hasRequiredCategory = cart.items.some(
      (item) => item.product.category === coupon.requiredCategory,
    )
    if (!hasRequiredCategory) {
      return `Add at least one item from ${coupon.requiredCategory} to use this coupon.`
    }
  }

  return null
}

/**
 * Full validation used when the customer tries to apply a coupon,
 * either by typing a code or tapping "Apply" on a coupon card.
 */
export function validateCoupon(
  code: string,
  cart: CouponCartContext,
  appliedCouponCode: string | null,
): CouponValidationResult {
  const trimmedCode = code.trim()

  if (trimmedCode === '') {
    return { isValid: false, error: 'Please enter a coupon code.' }
  }

  const coupon = findCouponByCode(trimmedCode)
  if (!coupon) {
    return { isValid: false, error: `"${trimmedCode.toUpperCase()}" is not a valid coupon code.` }
  }

  if (appliedCouponCode === coupon.code) {
    return { isValid: false, error: `${coupon.code} is already applied to your bag.` }
  }

  if (appliedCouponCode) {
    return {
      isValid: false,
      error: `${appliedCouponCode} is already applied. Only one coupon can be used per order — remove it first.`,
    }
  }

  const reason = getCouponIneligibilityReason(coupon, cart)
  if (reason) {
    return { isValid: false, error: reason }
  }

  return { isValid: true, coupon }
}
