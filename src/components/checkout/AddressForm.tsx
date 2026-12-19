import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import type { Address } from '@/types'
import { validateAddress, type AddressErrors, type AddressFormValues } from '@/utils/addressValidation'

interface AddressFormProps {
  onSave: (address: Address) => void
  onCancel: () => void
}

const EMPTY_ADDRESS: AddressFormValues = {
  name: '',
  phone: '',
  line1: '',
  line2: '',
  city: '',
  state: '',
  pincode: '',
  label: 'Home',
}

const ADDRESS_LABELS: Address['label'][] = ['Home', 'Work', 'Other']

export default function AddressForm({ onSave, onCancel }: AddressFormProps) {
  const [values, setValues] = useState<AddressFormValues>(EMPTY_ADDRESS)
  const [errors, setErrors] = useState<AddressErrors>({})

  function updateField(field: keyof AddressFormValues, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }))
    // Clear the error of a field as soon as the customer edits it.
    setErrors((previous) => ({ ...previous, [field]: undefined }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors = validateAddress(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    onSave({ ...values, id: `addr-${Date.now()}` })
  }

  function renderField(
    field: keyof AddressFormValues,
    label: string,
    options: { inputMode?: 'numeric' | 'tel'; maxLength?: number; autoComplete?: string; optional?: boolean } = {},
  ) {
    const error = errors[field]
    const errorId = `${field}-error`

    return (
      <div>
        <Label htmlFor={`address-${field}`} className="mb-1.5">
          {label}
          {options.optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
        </Label>
        <Input
          id={`address-${field}`}
          value={values[field]}
          onChange={(event) => {
            const value = options.inputMode ? event.target.value.replace(/\D/g, '') : event.target.value
            updateField(field, value)
          }}
          inputMode={options.inputMode}
          maxLength={options.maxLength}
          autoComplete={options.autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
        />
        {error && (
          <p id={errorId} className="mt-1 text-xs text-destructive">
            {error}
          </p>
        )}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {renderField('name', 'Full name', { autoComplete: 'name' })}
        {renderField('phone', 'Mobile number', { inputMode: 'tel', maxLength: 10, autoComplete: 'tel-national' })}
      </div>
      {renderField('line1', 'House no., building', { autoComplete: 'address-line1' })}
      {renderField('line2', 'Street, area', { autoComplete: 'address-line2', optional: true })}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {renderField('city', 'City', { autoComplete: 'address-level2' })}
        {renderField('state', 'State', { autoComplete: 'address-level1' })}
        <div className="col-span-2 sm:col-span-1">
          {renderField('pincode', 'Pincode', { inputMode: 'numeric', maxLength: 6, autoComplete: 'postal-code' })}
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Save as</legend>
        <div className="flex gap-2">
          {ADDRESS_LABELS.map((label) => (
            <button
              key={label}
              type="button"
              aria-pressed={values.label === label}
              onClick={() => updateField('label', label)}
              className={cn(
                'h-10 rounded-full border px-4 text-sm font-medium transition-colors',
                values.label === label
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-input bg-card hover:border-foreground',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save & deliver here</Button>
      </div>
    </form>
  )
}
