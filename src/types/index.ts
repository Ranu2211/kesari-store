export type Category = 'Shirts' | 'Dresses' | 'Footwear'

export interface Product {
  id: string
  brand: string
  name: string
  category: Category
  image: string
  /** Maximum retail price (shown with a strikethrough) */
  mrp: number
  /** Price the customer actually pays */
  price: number
  /** Available sizes, e.g. ["S", "M", "L"] or ["UK 4", "UK 5"] */
  sizes: string[]
}

export interface CartItem {
  product: Product
  size: string
  quantity: number
}

export type CouponType = 'flat' | 'percentage'

export interface Coupon {
  code: string
  title: string
  description: string
  type: CouponType
  /** Rupees for a flat coupon, percent for a percentage coupon */
  value: number
  /** Upper limit for percentage coupons */
  maxDiscount?: number
  minOrderValue: number
  /** ISO date (YYYY-MM-DD). The coupon is valid until the end of this day. */
  expiresOn: string
  /** If set, the bag must contain at least one product from this category */
  requiredCategory?: Category
}

export interface PriceSummary {
  itemCount: number
  totalMrp: number
  productDiscount: number
  /** Total of selling prices, before coupon and delivery */
  subtotal: number
  couponDiscount: number
  deliveryFee: number
  /** How much more to spend for free delivery (0 when already free) */
  amountToFreeDelivery: number
  totalPayable: number
}

export interface Address {
  id: string
  name: string
  phone: string
  line1: string
  line2: string
  city: string
  state: string
  pincode: string
  label: 'Home' | 'Work' | 'Other'
}

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'cod'

export type UpiApp = 'gpay' | 'phonepe' | 'paytm' | 'upi-id'

export interface UpiDetails {
  app: UpiApp | null
  upiId: string
}

export interface CardDetails {
  holderName: string
  /** Stored formatted, e.g. "4111 1111 1111 1111" */
  number: string
  /** MM/YY */
  expiry: string
  cvv: string
}

export type CardType = 'Visa' | 'Mastercard' | 'RuPay'

export interface Bank {
  code: string
  name: string
  shortName: string
  popular: boolean
}

/** Snapshot of a completed order, shown on the success screen. */
export interface Order {
  id: string
  placedAt: string
  estimatedDelivery: string
  items: CartItem[]
  summary: PriceSummary
  couponCode: string | null
  /** Human readable, e.g. "UPI · Google Pay" or "Visa card ending 1111" */
  paymentLabel: string
  paymentMethod: PaymentMethod
  address: Address
}
