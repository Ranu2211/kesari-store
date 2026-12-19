import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { SORT_OPTIONS, type SortOption } from '@/utils/catalog'

interface SortDropdownProps {
  value: SortOption
  onChange: (value: SortOption) => void
}

export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="flex items-center gap-2">
      <Label htmlFor="sort-products" className="shrink-0 text-muted-foreground">
        Sort
      </Label>
      <Select value={value} onValueChange={(newValue) => onChange(newValue as SortOption)}>
        <SelectTrigger id="sort-products" className="w-full min-w-48 rounded-full bg-card px-4 sm:w-52">
          <SelectValue />
        </SelectTrigger>
        <SelectContent align="end">
          {SORT_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
