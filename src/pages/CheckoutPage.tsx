import { ArrowLeft, Banknote, CircleAlert, CreditCard, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import AddressSection from '@/components/checkout/AddressSection'
import CardPaymentForm from '@/components/checkout/CardPaymentForm'
import NetBankingForm from '@/components/checkout/NetBankingForm'
import OrderSummary from '@/components/checkout/OrderSummary'
import PayButton from '@/components/checkout/PayButton'
import PaymentMethodSelector from '@/components/checkout/PaymentMethodSelector'
import ProcessingOverlay from '@/components/checkout/ProcessingOverlay'
import UpiPaymentForm from '@/components/checkout/UpiPaymentForm'
import MobileActionBar from '@/components/common/MobileActionBar'
import { selectCartItems, selectPriceSummary } from '@/features/cart/cartSlice'
import {
  placeOrder,
  selectPaymentMethod,
  selectSelectedAddress,
  setPaymentMethod,
} from '@/features/checkout/checkoutSlice'
import { selectAppliedCoupon } from '@/features/coupons/couponSlice'
import type { CardDetails, PaymentMethod, UpiDetails } from '@/types'
import { formatPrice } from '@/utils/currency'
import { createOrder, getPaymentLabel } from '@/utils/order'
import { COD_LIMIT, isCodAvailable, isPaymentValid } from '@/utils/paymentValidation'

const EMPTY_UPI: UpiDetails = { app: null, upiId: '' }
const EMPTY_CARD: CardDetails = { holderName: '', number: '', expiry: '', cvv: '' }
const PAYMENT_PROCESSING_TIME_MS = 2000

const PAYMENT_HINTS: Record<PaymentMethod, string> = {
  upi: 'Choose a UPI app or enter a valid UPI ID to continue.',
  card: 'Fill in valid card details to continue.',
  netbanking: 'Select your bank to continue.',
  cod: 'Cash on Delivery is not available for this order.',
}

export default function CheckoutPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const items = useAppSelector(selectCartItems)
  const summary = useAppSelector(selectPriceSummary)
  const appliedCoupon = useAppSelector(selectAppliedCoupon)
  const selectedAddress = useAppSelector(selectSelectedAddress)
  const paymentMethod = useAppSelector(selectPaymentMethod)

  // Payment details stay in local state only: they are never put in Redux or LocalStorage.
  const [upi, setUpi] = useState<UpiDetails>(EMPTY_UPI)
  const [card, setCard] = useState<CardDetails>(EMPTY_CARD)
  const [bankCode, setBankCode] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  if (items.length === 0) {
    return <Navigate to="/bag" replace />
  }

  const codAvailable = isCodAvailable(summary.totalPayable)
  const paymentDetailsValid = isPaymentValid({
    method: paymentMethod,
    upi,
    card,
    bankCode,
    totalPayable: summary.totalPayable,
  })
  const canPay = selectedAddress !== null && paymentDetailsValid

  let payBlockedReason: string | null = null
  if (!selectedAddress) payBlockedReason = 'Add a delivery address to continue.'
  else if (!paymentDetailsValid) payBlockedReason = PAYMENT_HINTS[paymentMethod]

  function handlePaymentSubmit() {
    // Guard against double clicks and invalid forms, even if the button is somehow enabled.
    if (isProcessing || !canPay || !selectedAddress) return

    setIsProcessing(true)

    // Simulate the time a payment gateway would take to respond.
    window.setTimeout(() => {
      const order = createOrder({
        items,
        summary,
        couponCode: summary.couponDiscount > 0 && appliedCoupon ? appliedCoupon.code : null,
        paymentMethod,
        paymentLabel: getPaymentLabel(paymentMethod, upi, card, bankCode),
        address: selectedAddress,
      })
      dispatch(placeOrder(order))

      // Wipe sensitive fields as soon as the payment is done.
      setCard(EMPTY_CARD)
      setUpi(EMPTY_UPI)

      // replace: pressing Back on the success screen should not return to the payment form.
      navigate('/success', { replace: true })
    }, PAYMENT_PROCESSING_TIME_MS)
  }

  function renderPaymentForm() {
    switch (paymentMethod) {
      case 'upi':
        return <UpiPaymentForm upi={upi} onChange={setUpi} />
      case 'card':
        return <CardPaymentForm card={card} onChange={setCard} />
      case 'netbanking':
        return <NetBankingForm bankCode={bankCode} onChange={setBankCode} />
      case 'cod':
        if (!codAvailable) {
          return (
            <p className="flex items-start gap-2 text-sm text-destructive">
              <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              Cash on Delivery is only available for orders below {formatPrice(COD_LIMIT)}. Please choose another
              payment method.
            </p>
          )
        }
        return (
          <p className="flex items-start gap-2 text-sm text-muted-foreground">
            <Banknote className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            Pay {formatPrice(summary.totalPayable)} in cash when your order is delivered.
          </p>
        )
    }
  }

  const payButtonProps = {
    amount: summary.totalPayable,
    method: paymentMethod,
    isDisabled: !canPay,
    isProcessing,
    onPay: handlePaymentSubmit,
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-32 sm:px-6 lg:px-8 lg:pb-16">
      <Link
        to="/bag"
        className="inline-flex h-10 items-center gap-1.5 rounded-full pr-3 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" /> Back to bag
      </Link>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Checkout</h1>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-10">
        <div className="space-y-6">
          <AddressSection />

          <section aria-labelledby="payment-heading" className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h2 id="payment-heading" className="flex items-center gap-2 text-lg font-semibold">
              <CreditCard className="size-5 text-primary" aria-hidden="true" /> Payment method
            </h2>
            <div className="mt-4">
              <PaymentMethodSelector
                method={paymentMethod}
                onMethodChange={(method) => dispatch(setPaymentMethod(method))}
                isCodAvailable={codAvailable}
              />
            </div>
            <div className="mt-5 rounded-xl border border-border p-4 sm:p-5">{renderPaymentForm()}</div>
          </section>

          <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="size-4" aria-hidden="true" />
            This is a demo store. Payments are simulated and no real money is charged.
          </p>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Order summary">
          <OrderSummary items={items} summary={summary} couponCode={appliedCoupon?.code ?? null}>
            <div className="mt-5 hidden lg:block">
              <PayButton {...payButtonProps} />
              {payBlockedReason && (
                <p className="mt-2 text-center text-xs text-muted-foreground">{payBlockedReason}</p>
              )}
            </div>
          </OrderSummary>
        </aside>
      </div>

      <MobileActionBar amount={summary.totalPayable} amountLabel={payBlockedReason ?? 'Total payable'}>
        <PayButton {...payButtonProps} className="w-auto shrink-0" />
      </MobileActionBar>

      {isProcessing && <ProcessingOverlay amount={summary.totalPayable} />}
    </div>
  )
}
