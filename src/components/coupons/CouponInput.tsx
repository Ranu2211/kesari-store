import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface CouponInputProps {
  /** Tries to apply the code. Returns an error message, or null on success. */
  onApply: (code: string) => string | null
}

export default function CouponInput({ onApply }: CouponInputProps) {
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(onApply(code))
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-border bg-card p-4 sm:p-5">
      <Label htmlFor="coupon-code" className="text-sm font-semibold">
        Have a coupon code?
      </Label>
      <div className="mt-3 flex gap-2">
        <Input
          id="coupon-code"
          value={code}
          onChange={(event) => {
            setCode(event.target.value.toUpperCase())
            setError(null)
          }}
          placeholder="Enter coupon code"
          autoComplete="off"
          spellCheck={false}
          aria-invalid={error !== null}
          aria-describedby={error ? 'coupon-code-error' : undefined}
          className="font-mono tracking-wider uppercase placeholder:font-sans placeholder:tracking-normal placeholder:normal-case"
        />
        <Button type="submit" className="h-11 px-6" variant="secondary">
          Apply
        </Button>
      </div>
      {error && (
        <p id="coupon-code-error" role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </form>
  )
}
