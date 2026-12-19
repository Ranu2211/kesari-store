import { Lock } from 'lucide-react'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { CardDetails } from '@/types'
import { detectCardType, formatCardNumber, formatExpiry, getCardErrors } from '@/utils/paymentValidation'

interface CardPaymentFormProps {
  card: CardDetails
  onChange: (card: CardDetails) => void
}

type CardField = keyof CardDetails

export default function CardPaymentForm({ card, onChange }: CardPaymentFormProps) {
  // Fields the customer has left at least once. Errors are only shown for these.
  const [touchedFields, setTouchedFields] = useState<Partial<Record<CardField, boolean>>>({})

  const errors = getCardErrors(card)
  const cardType = detectCardType(card.number)

  function markTouched(field: CardField) {
    setTouchedFields((previous) => ({ ...previous, [field]: true }))
  }

  function getVisibleError(field: CardField): string | undefined {
    return touchedFields[field] ? errors[field] : undefined
  }

  function renderError(field: CardField) {
    const error = getVisibleError(field)
    if (!error) return null
    return (
      <p id={`card-${field}-error`} className="mt-1 text-xs text-destructive">
        {error}
      </p>
    )
  }

  function errorProps(field: CardField) {
    const error = getVisibleError(field)
    return {
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `card-${field}-error` : undefined,
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1.5 flex h-6 items-center justify-between gap-2">
          <Label htmlFor="card-number">Card number</Label>
          {cardType && (
            <span
              aria-live="polite"
              className="rounded-md bg-foreground px-2 py-0.5 text-[11px] font-bold tracking-wide text-background"
            >
              <span className="sr-only">Detected card type: </span>
              {cardType}
            </span>
          )}
        </div>
          <Input
            id="card-number"
            value={card.number}
            onChange={(event) => onChange({ ...card, number: formatCardNumber(event.target.value) })}
            onBlur={() => markTouched('number')}
            inputMode="numeric"
            placeholder="1234 5678 9012 3456"
            maxLength={19}
            autoComplete="off"
            className="font-mono tracking-wide"
            {...errorProps('number')}
          />
        {renderError('number')}
      </div>

      <div>
        <Label htmlFor="card-name" className="mb-1.5">
          Name on card
        </Label>
        <Input
          id="card-name"
          value={card.holderName}
          onChange={(event) => onChange({ ...card, holderName: event.target.value })}
          onBlur={() => markTouched('holderName')}
          placeholder="As printed on the card"
          autoComplete="off"
          {...errorProps('holderName')}
        />
        {renderError('holderName')}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="card-expiry" className="mb-1.5">
            Expiry (MM/YY)
          </Label>
          <Input
            id="card-expiry"
            value={card.expiry}
            onChange={(event) => onChange({ ...card, expiry: formatExpiry(event.target.value) })}
            onBlur={() => markTouched('expiry')}
            inputMode="numeric"
            placeholder="MM/YY"
            maxLength={5}
            autoComplete="off"
            className="font-mono"
            {...errorProps('expiry')}
          />
          {renderError('expiry')}
        </div>
        <div>
          <Label htmlFor="card-cvv" className="mb-1.5">
            CVV
          </Label>
          <Input
            id="card-cvv"
            type="password"
            value={card.cvv}
            onChange={(event) => onChange({ ...card, cvv: event.target.value.replace(/\D/g, '').slice(0, 3) })}
            onBlur={() => markTouched('cvv')}
            inputMode="numeric"
            placeholder="•••"
            maxLength={3}
            autoComplete="off"
            className="font-mono"
            {...errorProps('cvv')}
          />
          {renderError('cvv')}
        </div>
      </div>

      <p className="flex items-start gap-2 rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground">
        <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        <span>
          Demo checkout — card details are never stored or sent anywhere. Try test card{' '}
          <span className="font-mono font-semibold text-foreground">4111 1111 1111 1111</span> with any future
          expiry and any 3-digit CVV.
        </span>
      </p>
    </div>
  )
}
