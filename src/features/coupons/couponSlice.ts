import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '@/app/store'
import { findCouponByCode } from '@/data/coupons'

interface CouponState {
  /** Only the code is stored; the coupon details come from the coupon data file. */
  appliedCode: string | null
}

const initialState: CouponState = {
  appliedCode: null,
}

const couponSlice = createSlice({
  name: 'coupon',
  initialState,
  reducers: {
    // Validation happens before dispatching (see utils/couponValidation.ts),
    // so the reducer only records the decision.
    applyCoupon(state, action: PayloadAction<string>) {
      state.appliedCode = action.payload
    },

    removeCoupon(state) {
      state.appliedCode = null
    },
  },
})

export const { applyCoupon, removeCoupon } = couponSlice.actions

export default couponSlice.reducer

/* -------------------------------- Selectors ------------------------------- */

export const selectAppliedCouponCode = (state: RootState) => state.coupon.appliedCode

export const selectAppliedCoupon = (state: RootState) => {
  const code = state.coupon.appliedCode
  if (code === null) return null
  return findCouponByCode(code) ?? null
}
