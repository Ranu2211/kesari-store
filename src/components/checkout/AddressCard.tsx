import type { Address } from '@/types'

interface AddressCardProps {
  address: Address
}

/** Read-only display of one address. */
export default function AddressCard({ address }: AddressCardProps) {
  return (
    <div className="min-w-0 text-sm">
      <p className="flex flex-wrap items-center gap-2">
        <span className="font-semibold">{address.name}</span>
        <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
          {address.label}
        </span>
      </p>
      <p className="mt-1 text-muted-foreground">
        {address.line1}
        {address.line2 && `, ${address.line2}`}
      </p>
      <p className="text-muted-foreground">
        {address.city}, {address.state} – {address.pincode}
      </p>
      <p className="mt-1 text-muted-foreground">Mobile: {address.phone}</p>
    </div>
  )
}
