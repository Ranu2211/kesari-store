import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { BANKS, POPULAR_BANKS } from '@/data/banks'
import { cn } from '@/lib/utils'

interface NetBankingFormProps {
  bankCode: string | null
  onChange: (bankCode: string) => void
}

export default function NetBankingForm({ bankCode, onChange }: NetBankingFormProps) {
  return (
    <div>
      <p id="popular-banks-label" className="mb-3 text-sm font-medium">
        Popular banks
      </p>
      <div className="grid grid-cols-3 gap-2" role="group" aria-labelledby="popular-banks-label">
        {POPULAR_BANKS.map((bank) => (
          <button
            key={bank.code}
            type="button"
            aria-pressed={bankCode === bank.code}
            aria-label={bank.name}
            onClick={() => onChange(bank.code)}
            className={cn(
              'flex h-20 flex-col items-center justify-center gap-1.5 rounded-xl border px-1 text-xs font-medium transition-colors',
              bankCode === bank.code ? 'border-primary bg-saffron-soft/60' : 'border-border hover:border-foreground/40',
            )}
          >
            <span
              aria-hidden="true"
              className="flex size-8 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-secondary-foreground"
            >
              {bank.shortName.slice(0, 3).toUpperCase()}
            </span>
            {bank.shortName}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <Label htmlFor="all-banks" className="mb-1.5">
          Or choose from all banks
        </Label>
        <Select value={bankCode ?? ''} onValueChange={onChange}>
          <SelectTrigger id="all-banks" className="w-full bg-card">
            <SelectValue placeholder="Select your bank" />
          </SelectTrigger>
          <SelectContent className="max-h-72">
            {BANKS.map((bank) => (
              <SelectItem key={bank.code} value={bank.code}>
                {bank.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
