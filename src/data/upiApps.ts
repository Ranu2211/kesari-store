import type { UpiApp } from '@/types'

export const UPI_APPS: { id: Exclude<UpiApp, 'upi-id'>; name: string; initials: string; color: string }[] = [
  { id: 'gpay', name: 'Google Pay', initials: 'G', color: 'bg-blue-600' },
  { id: 'phonepe', name: 'PhonePe', initials: 'Pe', color: 'bg-violet-700' },
  { id: 'paytm', name: 'Paytm', initials: 'P', color: 'bg-sky-600' },
]

export function getUpiAppName(app: UpiApp): string {
  if (app === 'upi-id') return 'UPI ID'
  return UPI_APPS.find((upiApp) => upiApp.id === app)?.name ?? 'UPI'
}
