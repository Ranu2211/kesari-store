import type { Bank } from '@/types'

export const BANKS: Bank[] = [
  { code: 'SBI', name: 'State Bank of India', shortName: 'SBI', popular: true },
  { code: 'HDFC', name: 'HDFC Bank', shortName: 'HDFC', popular: true },
  { code: 'ICICI', name: 'ICICI Bank', shortName: 'ICICI', popular: true },
  { code: 'AXIS', name: 'Axis Bank', shortName: 'Axis', popular: true },
  { code: 'KOTAK', name: 'Kotak Mahindra Bank', shortName: 'Kotak', popular: true },
  { code: 'PNB', name: 'Punjab National Bank', shortName: 'PNB', popular: true },
  { code: 'BOB', name: 'Bank of Baroda', shortName: 'BoB', popular: false },
  { code: 'CANARA', name: 'Canara Bank', shortName: 'Canara', popular: false },
  { code: 'UNION', name: 'Union Bank of India', shortName: 'Union', popular: false },
  { code: 'IDFC', name: 'IDFC FIRST Bank', shortName: 'IDFC', popular: false },
  { code: 'INDUSIND', name: 'IndusInd Bank', shortName: 'IndusInd', popular: false },
  { code: 'YES', name: 'Yes Bank', shortName: 'Yes', popular: false },
  { code: 'FEDERAL', name: 'Federal Bank', shortName: 'Federal', popular: false },
  { code: 'IDBI', name: 'IDBI Bank', shortName: 'IDBI', popular: false },
  { code: 'INDIAN', name: 'Indian Bank', shortName: 'Indian', popular: false },
  { code: 'BOI', name: 'Bank of India', shortName: 'BOI', popular: false },
]

export const POPULAR_BANKS = BANKS.filter((bank) => bank.popular)

export function findBankByCode(code: string): Bank | undefined {
  return BANKS.find((bank) => bank.code === code)
}
