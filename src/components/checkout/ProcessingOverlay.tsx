import { Loader2, ShieldCheck } from 'lucide-react'
import { formatPrice } from '@/utils/currency'

interface ProcessingOverlayProps {
  amount: number
}

/** Full-screen cover shown while the (simulated) payment is in progress. */
export default function ProcessingOverlay({ amount }: ProcessingOverlayProps) {
  return (
    <div
      role="status"
      aria-live="assertive"
      className="fixed inset-0 z-50 flex animate-in items-center justify-center bg-background/85 p-6 backdrop-blur-sm fade-in"
    >
      <div className="w-full max-w-sm rounded-3xl border border-border bg-card p-8 text-center shadow-xl">
        <Loader2 className="mx-auto size-10 animate-spin text-primary" aria-hidden="true" />
        <p className="mt-5 font-display text-xl font-semibold">Processing your payment</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Securely confirming {formatPrice(amount)}. Please don't close or refresh this page.
        </p>
        <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <ShieldCheck className="size-3.5" aria-hidden="true" /> Simulated payment — no real money is charged
        </p>
      </div>
    </div>
  )
}
