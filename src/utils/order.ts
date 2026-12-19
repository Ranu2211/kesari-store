import { findBankByCode } from '@/data/banks'
import { getUpiAppName } from '@/data/upiApps'
import type { Address, CardDetails, CartItem, Order, PaymentMethod, PriceSummary, UpiDetails } from '@/types'
import { addDays } from './date'
import { detectCardType, getDigits } from './paymentValidation'

const DELIVERY_DAYS = 5

/** e.g. "KS-261219-48213" — date of the order plus a random 5-digit number. */
export function generateOrderId(date = new Date()): string {
  const year = String(date.getFullYear()).slice(2)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const randomPart = Math.floor(10000 + Math.random() * 90000)
  return `KS-${year}${month}${day}-${randomPart}`
}

/**
 * Text shown on the success screen. For cards only the last 4 digits are
 * kept — the full number is never stored.
 */
export function getPaymentLabel(
  method: PaymentMethod,
  upi: UpiDetails,
  card: CardDetails,
  bankCode: string | null,
): string {
  switch (method) {
    case 'upi':
      if (upi.app === 'upi-id') return `UPI · ${upi.upiId.trim()}`
      return `UPI · ${upi.app ? getUpiAppName(upi.app) : 'UPI'}`
    case 'card': {
      const digits = getDigits(card.number)
      const cardType = detectCardType(digits) ?? 'Card'
      return `${cardType} card ending ${digits.slice(-4)}`
    }
    case 'netbanking': {
      const bank = bankCode ? findBankByCode(bankCode) : undefined
      return `Net Banking · ${bank?.name ?? 'Bank'}`
    }
    case 'cod':
      return 'Cash on Delivery'
  }
}

interface CreateOrderParams {
  items: CartItem[]
  summary: PriceSummary
  couponCode: string | null
  paymentMethod: PaymentMethod
  paymentLabel: string
  address: Address
}

export function createOrder(params: CreateOrderParams): Order {
  const placedAt = new Date()

  return {
    id: generateOrderId(placedAt),
    placedAt: placedAt.toISOString(),
    estimatedDelivery: addDays(placedAt, DELIVERY_DAYS).toISOString(),
    items: params.items,
    summary: params.summary,
    couponCode: params.couponCode,
    paymentMethod: params.paymentMethod,
    paymentLabel: params.paymentLabel,
    address: params.address,
  }
}
