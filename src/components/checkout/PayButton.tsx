import { Loader2, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { PaymentMethod } from '@/types'
import { formatPrice } from '@/utils/currency'

interface PayButtonProps {
  amount: number
  method: PaymentMethod
  isDisabled: boolean
  isProcessing: boolean
  onPay: () => void
  className?: string
}

export default function PayButton({ amount, method, isDisabled, isProcessing, onPay, className }: PayButtonProps) {
  let label = `Pay ${formatPrice(amount)}`
  if (method === 'cod') label = `Place order · ${formatPrice(amount)}`
  if (isProcessing) label = 'Processing…'

  return (
    <Button
      size="lg"
      className={cn('w-full', className)}
      onClick={onPay}
      // Disabled while processing so a second click can't submit the payment twice.
      disabled={isDisabled || isProcessing}
      aria-busy={isProcessing}
    >
      {isProcessing ? <Loader2 className="animate-spin" /> : <Lock />}
      {label}
    </Button>
  )
}
