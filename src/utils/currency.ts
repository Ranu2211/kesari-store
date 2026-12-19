const rupeeFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

/** formatPrice(12499) → "₹12,499" */
export function formatPrice(amount: number): string {
  return rupeeFormatter.format(amount)
}
