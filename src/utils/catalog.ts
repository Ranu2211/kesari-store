import type { Category, Product } from '@/types'
import { calculateDiscountPercent } from './pricing'

export type CategoryFilter = Category | 'All'

export type PriceRange = 'all' | 'under-1500' | '1500-2500' | 'above-2500'

export type SortOption = 'recommended' | 'price-low-high' | 'price-high-low' | 'discount-high-low'

export const PRICE_RANGE_OPTIONS: { value: PriceRange; label: string }[] = [
  { value: 'all', label: 'Any price' },
  { value: 'under-1500', label: 'Under ₹1,500' },
  { value: '1500-2500', label: '₹1,500 – ₹2,500' },
  { value: 'above-2500', label: 'Above ₹2,500' },
]

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price-low-high', label: 'Price: Low to High' },
  { value: 'price-high-low', label: 'Price: High to Low' },
  { value: 'discount-high-low', label: 'Discount: High to Low' },
]

function isInPriceRange(price: number, range: PriceRange): boolean {
  switch (range) {
    case 'all':
      return true
    case 'under-1500':
      return price < 1500
    case '1500-2500':
      return price >= 1500 && price <= 2500
    case 'above-2500':
      return price > 2500
  }
}

export function filterProducts(
  products: Product[],
  category: CategoryFilter,
  priceRange: PriceRange,
): Product[] {
  return products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category
    return matchesCategory && isInPriceRange(product.price, priceRange)
  })
}

/** Returns a new sorted array; the original list is never mutated. */
export function sortProducts(products: Product[], sortBy: SortOption): Product[] {
  const sorted = [...products]

  switch (sortBy) {
    case 'price-low-high':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-high-low':
      return sorted.sort((a, b) => b.price - a.price)
    case 'discount-high-low':
      return sorted.sort(
        (a, b) => calculateDiscountPercent(b.mrp, b.price) - calculateDiscountPercent(a.mrp, a.price),
      )
    case 'recommended':
      return sorted
  }
}
