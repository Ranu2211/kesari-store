import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router'
import { useAppSelector } from '@/app/hooks'
import { selectCartCount } from '@/features/cart/cartSlice'

export default function Header() {
  const cartCount = useAppSelector(selectCartCount)

  const bagLabel = cartCount === 1 ? 'Shopping bag, 1 item' : `Shopping bag, ${cartCount} items`

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-baseline gap-1.5 rounded-md" aria-label="Kesari home">
          <span className="font-display text-2xl font-semibold tracking-tight">Kesari</span>
          <span className="size-1.5 rounded-full bg-primary transition-transform group-hover:scale-150" />
        </Link>

        <Link
          to="/bag"
          aria-label={bagLabel}
          className="relative flex size-11 items-center justify-center rounded-full transition-colors hover:bg-muted"
        >
          <ShoppingBag className="size-5" strokeWidth={1.75} />
          {cartCount > 0 && (
            <span
              key={cartCount}
              className="absolute top-1 right-0.5 flex h-5 min-w-5 animate-in items-center justify-center rounded-full bg-primary px-1 text-[11px] font-semibold text-primary-foreground zoom-in-50"
            >
              {cartCount > 99 ? '99+' : cartCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  )
}
