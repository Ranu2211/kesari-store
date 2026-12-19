import { SearchX, Truck, Ticket } from 'lucide-react'
import { useEffect, useState } from 'react'
import EmptyState from '@/components/common/EmptyState'
import { CategoryFilterChips, PriceRangeFilter } from '@/components/products/ProductFilters'
import ProductGrid, { ProductGridSkeleton } from '@/components/products/ProductGrid'
import SortDropdown from '@/components/products/SortDropdown'
import { Button } from '@/components/ui/button'
import { fetchProducts } from '@/data/products'
import type { Product } from '@/types'
import {
  filterProducts,
  sortProducts,
  type CategoryFilter,
  type PriceRange,
  type SortOption,
} from '@/utils/catalog'

export default function ProductListingPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const [category, setCategory] = useState<CategoryFilter>('All')
  const [priceRange, setPriceRange] = useState<PriceRange>('all')
  const [sortBy, setSortBy] = useState<SortOption>('recommended')

  // Load the catalogue once when the page opens.
  useEffect(() => {
    let isCancelled = false

    fetchProducts().then((loadedProducts) => {
      if (isCancelled) return
      setProducts(loadedProducts)
      setIsLoading(false)
    })

    return () => {
      isCancelled = true
    }
  }, [])

  const visibleProducts = sortProducts(filterProducts(products, category, priceRange), sortBy)

  function handleClearFilters() {
    setCategory('All')
    setPriceRange('all')
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-3xl bg-secondary px-6 py-10 text-secondary-foreground sm:px-10 sm:py-14">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-16 size-72 rounded-full bg-primary/90 blur-0 sm:size-96"
        />
        <div
          aria-hidden="true"
          className="absolute -right-4 -bottom-28 size-56 rounded-full border-[28px] border-secondary-foreground/10 sm:size-72"
        />
        <div className="relative max-w-xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-secondary-foreground/70 uppercase">
            The Winter Edit
          </p>
          <h1 className="mt-3 text-4xl leading-[1.05] font-semibold sm:text-5xl">
            Easy pieces for <em className="font-normal">long, golden</em> days.
          </h1>
          <ul className="mt-6 flex flex-col gap-2 text-sm text-secondary-foreground/85 sm:flex-row sm:gap-6">
            <li className="flex items-center gap-2">
              <Truck className="size-4" aria-hidden="true" /> Free delivery on ₹999+
            </li>
            <li className="flex items-center gap-2">
              <Ticket className="size-4" aria-hidden="true" /> 10% off with code FIRST10
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="catalogue-heading" className="mt-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="catalogue-heading" className="text-2xl font-semibold sm:text-3xl">
              Shop the collection
            </h2>
            <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">
              {isLoading ? 'Loading styles…' : `${visibleProducts.length} styles`}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <PriceRangeFilter priceRange={priceRange} onPriceRangeChange={setPriceRange} />
            <SortDropdown value={sortBy} onChange={setSortBy} />
          </div>
        </div>

        <div className="mt-5 mb-8">
          <CategoryFilterChips category={category} onCategoryChange={setCategory} />
        </div>

        {isLoading && <ProductGridSkeleton />}

        {!isLoading && visibleProducts.length === 0 && (
          <EmptyState
            icon={SearchX}
            title="No styles match these filters"
            description="Try a different category or price range to see more of the collection."
            action={
              <Button variant="outline" onClick={handleClearFilters}>
                Clear filters
              </Button>
            }
          />
        )}

        {!isLoading && visibleProducts.length > 0 && <ProductGrid products={visibleProducts} />}
      </section>
    </div>
  )
}
