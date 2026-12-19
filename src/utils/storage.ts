import type { RootState } from '@/app/store'

const STORAGE_KEY = 'kesari-store'

/**
 * Reads the saved bag, coupon and checkout state from LocalStorage.
 * Returns undefined when nothing is saved or the data is unreadable,
 * so the store falls back to each slice's initial state.
 */
export function loadPersistedState(): RootState | undefined {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === null) return undefined

    const state = JSON.parse(saved) as RootState
    if (!Array.isArray(state.cart?.items) || !state.coupon || !state.checkout) {
      return undefined
    }
    return state
  } catch {
    return undefined
  }
}

/**
 * Saves the state to LocalStorage.
 * Card numbers, CVV and UPI IDs never reach Redux (they live in the
 * checkout form's local state), so nothing sensitive is written here.
 */
export function savePersistedState(state: RootState): void {
  try {
    const stateToSave: RootState = {
      cart: state.cart,
      coupon: state.coupon,
      checkout: state.checkout,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave))
  } catch {
    // Storage can be full or blocked (e.g. private mode). The app still works without it.
  }
}
