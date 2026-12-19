/** Animated tick: the circle pops in, a ripple spreads out and the check mark is drawn. */
export default function SuccessAnimation() {
  return (
    <div className="relative mx-auto size-24" aria-hidden="true">
      <span className="success-ripple absolute inset-0 rounded-full bg-success/30" />
      <div className="success-badge relative flex size-24 items-center justify-center rounded-full bg-success shadow-lg shadow-success/30">
        <svg viewBox="0 0 48 48" className="size-12" fill="none">
          <path
            className="success-tick"
            d="M13 25 L21 33 L36 16"
            stroke="white"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  )
}
