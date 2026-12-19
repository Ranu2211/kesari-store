import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CATEGORIES } from '@/data/products'
import { cn } from '@/lib/utils'
import { PRICE_RANGE_OPTIONS, type CategoryFilter, type PriceRange } from '@/utils/catalog'

interface ProductFiltersProps {
  category: CategoryFilter
  onCategoryChange: (category: CategoryFilter) => void
  priceRange: PriceRange
  onPriceRangeChange: (priceRange: PriceRange) => void
}

const CATEGORY_OPTIONS: CategoryFilter[] = ['All', ...CATEGORIES]

export function CategoryFilterChips({
  category,
  onCategoryChange,
}: Pick<ProductFiltersProps, 'category' | 'onCategoryChange'>) {
  return (
    <div
      role="group"
      aria-label="Filter by category"
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0"
    >
      {CATEGORY_OPTIONS.map((option) => {
        const isActive = option === category
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isActive}
            onClick={() => onCategoryChange(option)}
            className={cn(
              'h-10 shrink-0 rounded-full border px-5 text-sm font-medium transition-colors',
              isActive
                ? 'border-foreground bg-foreground text-background'
                : 'border-input bg-card hover:border-foreground',
            )}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}

export function PriceRangeFilter({
  priceRange,
  onPriceRangeChange,
}: Pick<ProductFiltersProps, 'priceRange' | 'onPriceRangeChange'>) {
  return (
    <div className="flex items-center gap-2">
      <Label htmlFor="price-filter" className="shrink-0 text-muted-foreground">
        Price
      </Label>
      <Select value={priceRange} onValueChange={(value) => onPriceRangeChange(value as PriceRange)}>
        <SelectTrigger id="price-filter" className="w-full min-w-40 rounded-full bg-card px-4 sm:w-44">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {PRICE_RANGE_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
