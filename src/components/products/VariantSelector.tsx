import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import type { Product } from '@/types'
import { formatPrice } from '@/utils/currency'

interface VariantSelectorProps {
  product: Product
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (size: string) => void
}

/** Size picker shown before a product can be added to the bag. */
export default function VariantSelector({ product, open, onOpenChange, onConfirm }: VariantSelectorProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null)

  function handleOpenChange(isOpen: boolean) {
    // Start fresh every time the picker is opened again.
    if (!isOpen) setSelectedSize(null)
    onOpenChange(isOpen)
  }

  function handleConfirm() {
    if (!selectedSize) return
    onConfirm(selectedSize)
    handleOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="gap-5 sm:max-w-md">
        <DialogHeader className="flex-row items-center gap-4 text-left">
          <div className="size-20 shrink-0 rounded-xl bg-tile">
            <img src={product.image} alt="" className="size-full object-contain p-2 mix-blend-multiply" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              {product.brand}
            </p>
            <DialogTitle className="font-sans text-base leading-snug font-medium">
              {product.name}
            </DialogTitle>
            <p className="mt-1 text-sm font-semibold">{formatPrice(product.price)}</p>
          </div>
        </DialogHeader>

        <fieldset>
          <legend className="mb-3 text-sm font-semibold">Select size</legend>
          <DialogDescription className="sr-only">
            Choose a size to add {product.name} to your bag.
          </DialogDescription>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => {
              const isSelected = size === selectedSize
              return (
                <button
                  key={size}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    'h-11 min-w-12 rounded-full border px-4 text-sm font-medium transition-colors',
                    isSelected
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-input bg-card hover:border-foreground',
                  )}
                >
                  {size}
                </button>
              )
            })}
          </div>
        </fieldset>

        <DialogFooter className="flex-col gap-2 sm:flex-col">
          <Button size="lg" className="w-full" disabled={!selectedSize} onClick={handleConfirm}>
            {selectedSize ? `Add size ${selectedSize} to Bag` : 'Add to Bag'}
          </Button>
          {!selectedSize && (
            <p className="text-center text-xs text-muted-foreground">Please choose a size to continue.</p>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
