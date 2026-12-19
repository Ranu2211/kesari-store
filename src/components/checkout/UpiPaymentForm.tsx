import { AtSign } from 'lucide-react'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { UPI_APPS } from '@/data/upiApps'
import { cn } from '@/lib/utils'
import type { UpiApp, UpiDetails } from '@/types'
import { validateUpiId } from '@/utils/paymentValidation'

interface UpiPaymentFormProps {
  upi: UpiDetails
  onChange: (upi: UpiDetails) => void
}

const tileClass =
  'flex h-20 flex-col items-center justify-center gap-1.5 rounded-xl border text-xs font-medium transition-colors'

export default function UpiPaymentForm({ upi, onChange }: UpiPaymentFormProps) {
  // Only show the UPI ID error after the customer has left the field.
  const [isUpiIdTouched, setIsUpiIdTouched] = useState(false)

  const upiIdError = upi.app === 'upi-id' && isUpiIdTouched ? validateUpiId(upi.upiId) : null

  function handleAppSelect(app: UpiApp) {
    onChange({ ...upi, app })
  }

  return (
    <div>
      <p className="mb-3 text-sm font-medium" id="upi-app-label">
        Pay using
      </p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-labelledby="upi-app-label">
        {UPI_APPS.map((app) => (
          <button
            key={app.id}
            type="button"
            aria-pressed={upi.app === app.id}
            onClick={() => handleAppSelect(app.id)}
            className={cn(
              tileClass,
              upi.app === app.id ? 'border-primary bg-saffron-soft/60' : 'border-border hover:border-foreground/40',
            )}
          >
            <span
              aria-hidden="true"
              className={cn('flex size-8 items-center justify-center rounded-full text-xs font-bold text-white', app.color)}
            >
              {app.initials}
            </span>
            {app.name}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={upi.app === 'upi-id'}
          onClick={() => handleAppSelect('upi-id')}
          className={cn(
            tileClass,
            upi.app === 'upi-id' ? 'border-primary bg-saffron-soft/60' : 'border-border hover:border-foreground/40',
          )}
        >
          <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-full bg-foreground text-background">
            <AtSign className="size-4" />
          </span>
          Enter UPI ID
        </button>
      </div>

      {upi.app && upi.app !== 'upi-id' && (
        <p className="mt-4 rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
          After you tap Pay, approve the payment request in your app. (Simulated — no request is actually sent.)
        </p>
      )}

      {upi.app === 'upi-id' && (
        <div className="mt-4">
          <Label htmlFor="upi-id" className="mb-1.5">
            UPI ID
          </Label>
          <Input
            id="upi-id"
            value={upi.upiId}
            onChange={(event) => onChange({ ...upi, upiId: event.target.value.trim() })}
            onBlur={() => setIsUpiIdTouched(true)}
            placeholder="yourname@okhdfcbank"
            autoComplete="off"
            spellCheck={false}
            autoCapitalize="none"
            aria-invalid={upiIdError ? true : undefined}
            aria-describedby="upi-id-hint"
          />
          <p id="upi-id-hint" className={cn('mt-1 text-xs', upiIdError ? 'text-destructive' : 'text-muted-foreground')}>
            {upiIdError ?? 'Format: name@bank, for example aanya@okicici'}
          </p>
        </div>
      )}
    </div>
  )
}
