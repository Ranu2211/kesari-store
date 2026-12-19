import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '@/app/store'
import { selectAppliedCoupon } from '@/features/coupons/couponSlice'
import type { CartItem, Product } from '@/types'
import { calculateItemCount, getPriceSummary } from '@/utils/pricing'

export const MAX_QUANTITY_PER_ITEM = 10

interface CartState {
  items: CartItem[]
}

const initialState: CartState = {
  items: [],
}

/** A bag line is identified by its product AND size: "M" and "L" of one shirt are two lines. */
function findItemIndex(items: CartItem[], productId: string, size: string): number {
  return items.findIndex((item) => item.product.id === productId && item.size === size)
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<{ product: Product; size: string }>) {
      const { product, size } = action.payload
      const index = findItemIndex(state.items, product.id, size)

      if (index === -1) {
        state.items.push({ product, size, quantity: 1 })
        return
      }

      const existingItem = state.items[index]
      existingItem.quantity = Math.min(existingItem.quantity + 1, MAX_QUANTITY_PER_ITEM)
    },

    removeFromCart(state, action: PayloadAction<{ productId: string; size: string }>) {
      const { productId, size } = action.payload
      state.items = state.items.filter(
        (item) => !(item.product.id === productId && item.size === size),
      )
    },

    updateQuantity(
      state,
      action: PayloadAction<{ productId: string; size: string; quantity: number }>,
    ) {
      const { productId, size, quantity } = action.payload
      const index = findItemIndex(state.items, productId, size)
      if (index === -1) return

      // Quantity stays between 1 and the max. Removing is a separate action.
      state.items[index].quantity = Math.min(Math.max(quantity, 1), MAX_QUANTITY_PER_ITEM)
    },

    changeSize(
      state,
      action: PayloadAction<{ productId: string; currentSize: string; newSize: string }>,
    ) {
      const { productId, currentSize, newSize } = action.payload
      if (currentSize === newSize) return

      const currentIndex = findItemIndex(state.items, productId, currentSize)
      if (currentIndex === -1) return

      const currentItem = state.items[currentIndex]
      const duplicateIndex = findItemIndex(state.items, productId, newSize)

      // The new size is not in the bag yet: just switch the size.
      if (duplicateIndex === -1) {
        currentItem.size = newSize
        return
      }

      // The new size is already in the bag: merge both lines into one.
      const duplicateItem = state.items[duplicateIndex]
      duplicateItem.quantity = Math.min(
        duplicateItem.quantity + currentItem.quantity,
        MAX_QUANTITY_PER_ITEM,
      )
      state.items.splice(currentIndex, 1)
    },

    clearCart(state) {
      state.items = []
    },
  },
})

export const { addToCart, removeFromCart, updateQuantity, changeSize, clearCart } =
  cartSlice.actions

export default cartSlice.reducer

/* -------------------------------- Selectors ------------------------------- */

export const selectCartItems = (state: RootState) => state.cart.items

export const selectCartCount = (state: RootState) => calculateItemCount(state.cart.items)

/**
 * Price breakdown for the current bag + applied coupon.
 * createSelector memoises the result, so it is only recalculated
 * when the items or the coupon actually change.
 */
export const selectPriceSummary = createSelector(
  [selectCartItems, selectAppliedCoupon],
  (items, coupon) => getPriceSummary(items, coupon),
)
