import type { CardDetails, CardType, PaymentMethod, UpiDetails } from '@/types'

/** Cash on Delivery is only offered on orders below this amount. */
export const COD_LIMIT = 5000

export function isCodAvailable(totalPayable: number): boolean {
  return totalPayable < COD_LIMIT
}

/* ---------------------------------- UPI ---------------------------------- */

// username@handle, e.g. "aanya.sharma@okhdfcbank" or "9876543210@ybl"
const UPI_ID_PATTERN = /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z][a-zA-Z0-9]{1,63}$/

export function validateUpiId(upiId: string): string | null {
  const value = upiId.trim()
  if (value === '') return 'Enter your UPI ID.'
  if (!value.includes('@')) return 'A UPI ID looks like name@bank, e.g. aanya@okhdfcbank.'
  if (!UPI_ID_PATTERN.test(value)) return 'This UPI ID is not in a valid format.'
  return null
}

export function isUpiPaymentValid(upi: UpiDetails): boolean {
  if (upi.app === null) return false
  if (upi.app === 'upi-id') return validateUpiId(upi.upiId) === null
  // Google Pay / PhonePe / Paytm: the request is approved inside the app.
  return true
}

/* ---------------------------------- Card --------------------------------- */

export function getDigits(value: string): string {
  return value.replace(/\D/g, '')
}

/** "4111111111111111" → "4111 1111 1111 1111" (max 16 digits) */
export function formatCardNumber(value: string): string {
  const digits = getDigits(value).slice(0, 16)
  const groups = digits.match(/.{1,4}/g) ?? []
  return groups.join(' ')
}

/** "1228" → "12/28" (adds the slash as the customer types) */
export function formatExpiry(value: string): string {
  const digits = getDigits(value).slice(0, 4)
  if (digits.length <= 2) return digits
  return `${digits.slice(0, 2)}/${digits.slice(2)}`
}

/**
 * Detects the card network from the leading digits (IIN range).
 * RuPay is checked first because some of its ranges start with digits
 * that other networks also use.
 */
export function detectCardType(cardNumber: string): CardType | null {
  const digits = getDigits(cardNumber)

  if (/^(508|60|65|81|82|353|356)/.test(digits)) return 'RuPay'
  if (/^4/.test(digits)) return 'Visa'
  if (/^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/.test(digits)) return 'Mastercard'

  return null
}

/** Standard checksum used by all card networks to catch typos. */
export function passesLuhnCheck(digits: string): boolean {
  let sum = 0
  let shouldDouble = false

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i])
    if (shouldDouble) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    sum += digit
    shouldDouble = !shouldDouble
  }

  return sum % 10 === 0
}

export function validateCardHolderName(name: string): string | null {
  const value = name.trim()
  if (value === '') return 'Enter the name on your card.'
  if (!/^[a-zA-Z .'-]+$/.test(value)) return 'Name can only contain letters and spaces.'
  if (value.length < 2) return 'Name is too short.'
  return null
}

export function validateCardNumber(cardNumber: string): string | null {
  const digits = getDigits(cardNumber)
  if (digits === '') return 'Enter your card number.'
  if (digits.length !== 16) return 'Card number must be 16 digits.'
  if (detectCardType(digits) === null) return 'We accept Visa, Mastercard and RuPay cards only.'
  if (!passesLuhnCheck(digits)) return 'This card number is not valid. Please check it.'
  return null
}

export function validateExpiry(expiry: string, today = new Date()): string | null {
  if (expiry === '') return 'Enter the expiry date.'

  const match = /^(\d{2})\/(\d{2})$/.exec(expiry)
  if (!match) return 'Use the MM/YY format.'

  const month = Number(match[1])
  const year = 2000 + Number(match[2])
  if (month < 1 || month > 12) return 'Month must be between 01 and 12.'

  // A card is valid until the last day of its expiry month.
  const currentYear = today.getFullYear()
  const currentMonth = today.getMonth() + 1
  if (year < currentYear || (year === currentYear && month < currentMonth)) {
    return 'This card has expired.'
  }

  return null
}

export function validateCvv(cvv: string): string | null {
  if (cvv === '') return 'Enter the CVV.'
  if (!/^\d{3}$/.test(cvv)) return 'CVV must be 3 digits.'
  return null
}

export type CardErrors = Partial<Record<keyof CardDetails, string>>

export function getCardErrors(card: CardDetails): CardErrors {
  const errors: CardErrors = {}

  const holderNameError = validateCardHolderName(card.holderName)
  const numberError = validateCardNumber(card.number)
  const expiryError = validateExpiry(card.expiry)
  const cvvError = validateCvv(card.cvv)

  if (holderNameError) errors.holderName = holderNameError
  if (numberError) errors.number = numberError
  if (expiryError) errors.expiry = expiryError
  if (cvvError) errors.cvv = cvvError

  return errors
}

/* ------------------------------ All methods ------------------------------ */

export interface PaymentFormState {
  method: PaymentMethod
  upi: UpiDetails
  card: CardDetails
  bankCode: string | null
  totalPayable: number
}

/** Decides whether the Pay button can be enabled. */
export function isPaymentValid(payment: PaymentFormState): boolean {
  switch (payment.method) {
    case 'upi':
      return isUpiPaymentValid(payment.upi)
    case 'card':
      return Object.keys(getCardErrors(payment.card)).length === 0
    case 'netbanking':
      return payment.bankCode !== null
    case 'cod':
      return isCodAvailable(payment.totalPayable)
  }
}
