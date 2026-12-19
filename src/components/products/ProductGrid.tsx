import { Skeleton } from '@/components/ui/skeleton'
import type { Product } from '@/types'
import ProductCard from './ProductCard'

const GRID_CLASS = 'grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4'

interface ProductGridProps {
  products: Product[]
}

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <ul className={GRID_CLASS}>
      {products.map((product) => (
        <li key={product.id} className="flex">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}

/** Placeholder cards shown while the catalogue is loading. */
export function ProductGridSkeleton() {
  return (
    <div className={GRID_CLASS} aria-busy="true" aria-label="Loading products">
      {Array.from({ length: 8 }, (_, index) => (
        <div key={index}>
          <Skeleton className="aspect-4/5 rounded-2xl bg-tile" />
          <Skeleton className="mt-3 h-3 w-1/3 bg-tile" />
          <Skeleton className="mt-2 h-4 w-4/5 bg-tile" />
          <Skeleton className="mt-2 h-4 w-1/2 bg-tile" />
          <Skeleton className="mt-3 h-10 w-full rounded-full bg-tile" />
        </div>
      ))}
    </div>
  )
}
