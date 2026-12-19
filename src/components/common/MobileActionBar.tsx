import type { ReactNode } from 'react'
import { formatPrice } from '@/utils/currency'

interface MobileActionBarProps {
  amount: number
  amountLabel: string
  children: ReactNode
}

/**
 * Bar pinned to the bottom of the screen on mobile and tablet, so the total
 * and the main action stay visible while scrolling. Hidden on desktop,
 * where the summary panel is shown beside the content instead.
 */
export default function MobileActionBar({ amount, amountLabel, children }: MobileActionBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgb(31_26_23/0.25)] backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{amountLabel}</p>
          <p className="text-lg font-semibold tabular-nums">{formatPrice(amount)}</p>
        </div>
        {children}
      </div>
    </div>
  )
}
