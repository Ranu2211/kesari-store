import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '@/app/store'
import { SAVED_ADDRESSES } from '@/data/addresses'
import type { Address, Order, PaymentMethod } from '@/types'

interface CheckoutState {
  addresses: Address[]
  selectedAddressId: string | null
  paymentMethod: PaymentMethod
  /** The order that was just paid for. Read by the success screen. */
  lastOrder: Order | null
}

const initialState: CheckoutState = {
  addresses: SAVED_ADDRESSES,
  selectedAddressId: SAVED_ADDRESSES[0].id,
  paymentMethod: 'upi',
  lastOrder: null,
}

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    selectAddress(state, action: PayloadAction<string>) {
      state.selectedAddressId = action.payload
    },

    /** Saves a new address and makes it the delivery address. */
    addAddress(state, action: PayloadAction<Address>) {
      state.addresses.push(action.payload)
      state.selectedAddressId = action.payload.id
    },

    setPaymentMethod(state, action: PayloadAction<PaymentMethod>) {
      state.paymentMethod = action.payload
    },

    placeOrder(state, action: PayloadAction<Order>) {
      state.lastOrder = action.payload
    },

    /** Called from "Continue Shopping". Saved addresses are kept. */
    resetCheckout(state) {
      state.paymentMethod = 'upi'
      state.lastOrder = null
    },
  },
})

export const { selectAddress, addAddress, setPaymentMethod, placeOrder, resetCheckout } =
  checkoutSlice.actions

export default checkoutSlice.reducer

/* -------------------------------- Selectors ------------------------------- */

export const selectAddresses = (state: RootState) => state.checkout.addresses

export const selectSelectedAddress = (state: RootState) => {
  const { addresses, selectedAddressId } = state.checkout
  return addresses.find((address) => address.id === selectedAddressId) ?? null
}

export const selectPaymentMethod = (state: RootState) => state.checkout.paymentMethod

export const selectLastOrder = (state: RootState) => state.checkout.lastOrder
