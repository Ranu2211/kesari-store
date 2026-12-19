import { Banknote, CreditCard, Landmark, Smartphone, type LucideIcon } from 'lucide-react'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { cn } from '@/lib/utils'
import type { PaymentMethod } from '@/types'
import { formatPrice } from '@/utils/currency'
import { COD_LIMIT } from '@/utils/paymentValidation'

interface PaymentOption {
  id: PaymentMethod
  title: string
  subtitle: string
  icon: LucideIcon
}

const PAYMENT_OPTIONS: PaymentOption[] = [
  { id: 'upi', title: 'UPI', subtitle: 'Google Pay, PhonePe, Paytm or UPI ID', icon: Smartphone },
  { id: 'card', title: 'Credit / Debit card', subtitle: 'Visa, Mastercard and RuPay', icon: CreditCard },
  { id: 'netbanking', title: 'Net Banking', subtitle: 'All major Indian banks', icon: Landmark },
  { id: 'cod', title: 'Cash on Delivery', subtitle: 'Pay when your order arrives', icon: Banknote },
]

interface PaymentMethodSelectorProps {
  method: PaymentMethod
  onMethodChange: (method: PaymentMethod) => void
  isCodAvailable: boolean
}

export default function PaymentMethodSelector({
  method,
  onMethodChange,
  isCodAvailable,
}: PaymentMethodSelectorProps) {
  return (
    <RadioGroup
      value={method}
      onValueChange={(value) => onMethodChange(value as PaymentMethod)}
      aria-label="Payment method"
      className="grid gap-3 sm:grid-cols-2"
    >
      {PAYMENT_OPTIONS.map((option) => {
        const isSelected = option.id === method
        const isDisabled = option.id === 'cod' && !isCodAvailable
        const Icon = option.icon

        return (
          <div
            key={option.id}
            className={cn(
              'rounded-xl border transition-colors',
              isSelected ? 'border-primary bg-saffron-soft/40 ring-1 ring-primary' : 'border-border bg-card',
              isDisabled && 'bg-muted/50',
            )}
          >
            <label
              htmlFor={`payment-${option.id}`}
              className={cn(
                'flex items-center gap-3 p-4',
                isDisabled ? 'cursor-not-allowed' : 'cursor-pointer',
              )}
            >
              <RadioGroupItem value={option.id} id={`payment-${option.id}`} disabled={isDisabled} />
              <span
                className={cn(
                  'flex size-10 shrink-0 items-center justify-center rounded-full',
                  isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className={cn('block text-sm font-semibold', isDisabled && 'text-muted-foreground')}>
                  {option.title}
                </span>
                <span className="block text-xs text-muted-foreground">
                  {isDisabled
                    ? `Not available on orders of ${formatPrice(COD_LIMIT)} or more`
                    : option.subtitle}
                </span>
              </span>
            </label>

          </div>
        )
      })}
    </RadioGroup>
  )
}
