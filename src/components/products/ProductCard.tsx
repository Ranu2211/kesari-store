import { ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { useAppDispatch } from '@/app/hooks'
import { Button } from '@/components/ui/button'
import { addToCart } from '@/features/cart/cartSlice'
import type { Product } from '@/types'
import { formatPrice } from '@/utils/currency'
import { calculateDiscountPercent } from '@/utils/pricing'
import VariantSelector from './VariantSelector'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [isSizePickerOpen, setIsSizePickerOpen] = useState(false)

  const discountPercent = calculateDiscountPercent(product.mrp, product.price)

  // Called by VariantSelector once the customer has picked a size.
  function handleAddToBag(size: string) {
    dispatch(addToCart({ product, size }))
    toast.success('Added to bag', {
      description: `${product.name} · Size ${size}`,
      action: { label: 'View bag', onClick: () => navigate('/bag') },
    })
  }

  return (
    <article className="group flex w-full flex-col">
      <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-tile">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="size-full object-contain p-5 mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {discountPercent > 0 && (
          <span className="absolute top-3 left-3 rounded-full bg-card px-2.5 py-1 text-xs font-semibold text-primary shadow-sm">
            {discountPercent}% off
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-1 flex-col px-0.5">
        <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          {product.brand}
        </p>
        <h3 className="mt-1 line-clamp-2 font-sans text-sm leading-snug">{product.name}</h3>

        <p className="mt-2 mb-3 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-semibold">{formatPrice(product.price)}</span>
          <s className="text-xs text-muted-foreground">
            <span className="sr-only">Original price </span>
            {formatPrice(product.mrp)}
          </s>
          <span className="text-xs font-semibold text-primary">({discountPercent}% off)</span>
        </p>

        <Button
          variant="outline"
          className="mt-auto w-full border-foreground/15 group-hover:border-foreground"
          onClick={() => setIsSizePickerOpen(true)}
          aria-label={`Add ${product.name} to bag`}
        >
          <ShoppingBag />
          Add to Bag
        </Button>
      </div>

      <VariantSelector
        product={product}
        open={isSizePickerOpen}
        onOpenChange={setIsSizePickerOpen}
        onConfirm={handleAddToBag}
      />
    </article>
  )
}
