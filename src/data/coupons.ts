import type { Coupon } from '@/types'

export const COUPONS: Coupon[] = [
  {
    code: 'FIRST10',
    title: '10% off your first order',
    description: 'Get 10% off, up to ₹150, on any order of ₹499 or more.',
    type: 'percentage',
    value: 10,
    maxDiscount: 150,
    minOrderValue: 499,
    expiresOn: '2027-12-31',
  },
  {
    code: 'WELCOME200',
    title: 'Flat ₹200 off',
    description: 'Flat ₹200 off on orders of ₹999 or more.',
    type: 'flat',
    value: 200,
    minOrderValue: 999,
    expiresOn: '2027-06-30',
  },
  {
    code: 'KESARI15',
    title: '15% off, up to ₹300',
    description: 'Save 15% on orders of ₹1,499 or more. Maximum discount ₹300.',
    type: 'percentage',
    value: 15,
    maxDiscount: 300,
    minOrderValue: 1499,
    expiresOn: '2027-03-31',
  },
  {
    code: 'STEPUP20',
    title: '20% off when you add footwear',
    description:
      'Save 20%, up to ₹400, on orders of ₹1,999 or more that include at least one pair of footwear.',
    type: 'percentage',
    value: 20,
    maxDiscount: 400,
    minOrderValue: 1999,
    expiresOn: '2027-04-30',
    requiredCategory: 'Footwear',
  },
  {
    code: 'BIGBAG500',
    title: 'Flat ₹500 off on big bags',
    description: 'Flat ₹500 off on orders of ₹3,999 or more.',
    type: 'flat',
    value: 500,
    minOrderValue: 3999,
    expiresOn: '2027-05-31',
  },
  {
    code: 'FESTIVE25',
    title: '25% off festive edit',
    description: 'Save 25%, up to ₹750, on orders of ₹2,499 or more.',
    type: 'percentage',
    value: 25,
    maxDiscount: 750,
    minOrderValue: 2499,
    expiresOn: '2026-11-15',
  },
]

export function findCouponByCode(code: string): Coupon | undefined {
  const normalisedCode = code.trim().toUpperCase()
  return COUPONS.find((coupon) => coupon.code === normalisedCode)
}
