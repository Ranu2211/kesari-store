import { Minus, Plus } from 'lucide-react'

interface QuantitySelectorProps {
  quantity: number
  max: number
  onChange: (quantity: number) => void
  /** Used in the button labels, e.g. "Decrease quantity of Blue Gingham Shirt" */
  itemName: string
}

export default function QuantitySelector({ quantity, max, onChange, itemName }: QuantitySelectorProps) {
  const buttonClass =
    'flex size-9 items-center justify-center rounded-full transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent'

  return (
    <div className="inline-flex items-center rounded-full border border-input bg-card">
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(quantity - 1)}
        disabled={quantity <= 1}
        aria-label={`Decrease quantity of ${itemName}`}
      >
        <Minus className="size-3.5" />
      </button>
      <span className="w-7 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        <span className="sr-only">Quantity </span>
        {quantity}
      </span>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(quantity + 1)}
        disabled={quantity >= max}
        aria-label={`Increase quantity of ${itemName}`}
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  )
}
