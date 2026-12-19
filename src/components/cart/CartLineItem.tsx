import { Trash2 } from 'lucide-react'
import { useAppDispatch } from '@/app/hooks'
import QuantitySelector from '@/components/common/QuantitySelector'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  changeSize,
  MAX_QUANTITY_PER_ITEM,
  removeFromCart,
  updateQuantity,
} from '@/features/cart/cartSlice'
import type { CartItem } from '@/types'
import { formatPrice } from '@/utils/currency'
import { calculateDiscountPercent } from '@/utils/pricing'

interface CartLineItemProps {
  item: CartItem
}

export default function CartLineItem({ item }: CartLineItemProps) {
  const dispatch = useAppDispatch()
  const { product, size, quantity } = item

  const sizeSelectId = `size-${product.id}-${size}`
  const discountPercent = calculateDiscountPercent(product.mrp, product.price)

  function handleQuantityChange(newQuantity: number) {
    dispatch(updateQuantity({ productId: product.id, size, quantity: newQuantity }))
  }

  function handleSizeChange(newSize: string) {
    dispatch(changeSize({ productId: product.id, currentSize: size, newSize }))
  }

  function handleRemove() {
    dispatch(removeFromCart({ productId: product.id, size }))
  }

  return (
    <li className="flex gap-4 py-5 first:pt-0 last:pb-0 sm:gap-5">
      <div className="h-32 w-26 shrink-0 overflow-hidden rounded-xl bg-tile sm:h-36 sm:w-29">
        <img src={product.image} alt={product.name} className="size-full object-contain p-2 mix-blend-multiply" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              {product.brand}
            </p>
            <h3 className="mt-0.5 font-sans text-sm leading-snug sm:text-base">{product.name}</h3>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            aria-label={`Remove ${product.name}, size ${size}, from bag`}
            className="-mt-2 -mr-2 flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="size-4" />
          </button>
        </div>

        <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
          <span className="font-semibold">{formatPrice(product.price)}</span>
          <s className="text-xs text-muted-foreground">{formatPrice(product.mrp)}</s>
          <span className="text-xs font-semibold text-primary">{discountPercent}% off</span>
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-3">
          <div className="flex items-center gap-1.5">
            <label htmlFor={sizeSelectId} className="text-sm text-muted-foreground">
              Size
            </label>
            <Select value={size} onValueChange={handleSizeChange}>
              <SelectTrigger id={sizeSelectId} size="sm" className="min-w-20 rounded-full bg-card px-3 font-medium">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {product.sizes.map((sizeOption) => (
                  <SelectItem key={sizeOption} value={sizeOption}>
                    {sizeOption}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <QuantitySelector
            quantity={quantity}
            max={MAX_QUANTITY_PER_ITEM}
            onChange={handleQuantityChange}
            itemName={product.name}
          />
        </div>

        {quantity > 1 && (
          <p className="mt-2 text-xs text-muted-foreground">
            {quantity} × {formatPrice(product.price)} ={' '}
            <span className="font-semibold text-foreground">{formatPrice(product.price * quantity)}</span>
          </p>
        )}
      </div>
    </li>
  )
}
