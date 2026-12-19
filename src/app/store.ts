import { combineReducers, configureStore } from '@reduxjs/toolkit'
import cartReducer from '@/features/cart/cartSlice'
import checkoutReducer from '@/features/checkout/checkoutSlice'
import couponReducer from '@/features/coupons/couponSlice'
import { loadPersistedState, savePersistedState } from '@/utils/storage'

const rootReducer = combineReducers({
  cart: cartReducer,
  coupon: couponReducer,
  checkout: checkoutReducer,
})

export type RootState = ReturnType<typeof rootReducer>

export const store = configureStore({
  reducer: rootReducer,
  // Restore the bag, coupon and checkout state saved before the last refresh.
  preloadedState: loadPersistedState(),
})

// Save to LocalStorage after every state change.
store.subscribe(() => {
  savePersistedState(store.getState())
})

export type AppDispatch = typeof store.dispatch
