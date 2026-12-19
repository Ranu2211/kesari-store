import { Navigate, Route, Routes } from 'react-router'
import { Toaster } from 'sonner'
import AppLayout from '@/components/layout/AppLayout'
import BagPage from '@/pages/BagPage'
import CheckoutPage from '@/pages/CheckoutPage'
import CouponsPage from '@/pages/CouponsPage'
import PaymentSuccessPage from '@/pages/PaymentSuccessPage'
import ProductListingPage from '@/pages/ProductListingPage'

export default function App() {
  return (
    <>
      <Routes>
        {/* AppLayout renders the header and footer around every screen */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<ProductListingPage />} />
          <Route path="/bag" element={<BagPage />} />
          <Route path="/coupons" element={<CouponsPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/success" element={<PaymentSuccessPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>

      <Toaster position="top-center" richColors closeButton />
    </>
  )
}
