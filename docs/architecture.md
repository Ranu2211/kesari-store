# Architecture and data flow

This note explains how the app is put together and how data moves from a click to the screen and into storage. Paths are relative to `src/`.

## Layers

| Layer | Folder | What it does |
| --- | --- | --- |
| Pages | `pages/` | Build each screen out of components. They read from Redux and hold short-lived form state. |
| Components | `components/` | Display data and pass user actions up through callbacks or `dispatch`. |
| State | `features/*/…Slice.ts` | Redux slices: the shared state, the reducers that change it, and the selectors that read it. |
| Rules | `utils/` | Plain TypeScript functions for pricing and validation, with no React or Redux code. |
| Data | `data/` | Mock products, coupons, banks, UPI apps and saved addresses. |

## How the app starts

1. `main.tsx` renders `<Provider store={store}>` around `<BrowserRouter>` around `<App />`. Any component can then reach the store through `useAppSelector` and `useAppDispatch` (`app/hooks.ts`).
2. `app/store.ts` combines the `cart`, `coupon` and `checkout` reducers. It calls `loadPersistedState()` and passes the result as `preloadedState`, so the bag from the previous visit is back before the first render.
3. `App.tsx` defines the routes. Every route sits inside `<AppLayout>`, which renders the header, an `<Outlet />` for the current page, and the footer.

| Path | Page |
| --- | --- |
| `/` | `ProductListingPage` |
| `/bag` | `BagPage` |
| `/coupons` | `CouponsPage` |
| `/checkout` | `CheckoutPage` (redirects to `/bag` if the bag is empty) |
| `/success` | `PaymentSuccessPage` (redirects to `/` if no order has been placed) |

## Redux slices

**`cartSlice`** holds `items: CartItem[]`, where each item is `{ product, size, quantity }`. A bag line is identified by product ID **and** size.
- `addToCart`: adds a new line, or adds 1 to the quantity if that product and size is already in the bag (the maximum is 10).
- `removeFromCart`, `updateQuantity` (keeps the quantity between 1 and 10), `clearCart`.
- `changeSize`: switches the size of a line. If the new size is already in the bag, the two lines merge.
- Selectors: `selectCartItems`, `selectCartCount`, and `selectPriceSummary` (memoised with `createSelector`, built from the items and the applied coupon).

**`couponSlice`** holds only `appliedCode`. `applyCoupon(code)` and `removeCoupon()` record what the customer decided. Validation happens *before* dispatching. `selectAppliedCoupon` looks the code up in `data/coupons.ts`.

**`checkoutSlice`** holds the saved addresses, the selected address ID, the payment method (`upi | card | netbanking | cod`) and `lastOrder`. Its actions are `selectAddress`, `addAddress`, `setPaymentMethod`, `placeOrder` and `resetCheckout`.

## Add to Bag, step by step

```text
ProductCard ──click "Add to Bag"──▶ VariantSelector (size dialog)
                                         │ customer picks a size, clicks "Add size M to Bag"
                                         ▼
                              onConfirm(selectedSize)            VariantSelector.tsx:34
                                         ▼
                              handleAddToBag(size)               ProductCard.tsx:25
                                         ▼
                 dispatch(addToCart({ product, size }))          ProductCard.tsx:26
                                         ▼
                              cartSlice reducer addToCart        cartSlice.ts:26
                     (push a new line, or quantity + 1 for the same product + size)
                                         ▼
                              store updates ──────────────┐
                                         ▼                ▼
        useAppSelector(selectCartCount)      store.subscribe → savePersistedState
        Header.tsx:7 → badge shows new count   store.ts:22 → localStorage["kesari-store"]
                                         ▼
        BagPage reads selectCartItems / selectPriceSummary (BagPage.tsx:16-17)
        the next time it renders, so the line and the totals are already up to date
```

1. **`ProductCard`** keeps one piece of local UI state, `isSizePickerOpen`. The "Add to Bag" button only opens the size dialog, so nothing can be added without a size.
2. **`VariantSelector`** keeps the chosen size in its own `useState`. Its confirm button stays disabled until a size is picked. On confirm it calls `onConfirm(selectedSize)`, which is `ProductCard`'s `handleAddToBag`.
3. **`handleAddToBag`** gets `dispatch` from `useAppDispatch()`, dispatches `addToCart({ product, size })` and shows a toast with a "View bag" link.
4. The **`addToCart` reducer** looks for a line with the same product and size. If none exists it adds one with quantity 1. Otherwise it raises the quantity by 1, up to 10. Immer lets the reducer change `state` directly while still producing a new, immutable state.
5. The **store** notifies subscribers:
   - `Header` uses `useAppSelector(selectCartCount)`. The count changed, so the header re-renders and the badge animates.
   - The `store.subscribe` listener in `store.ts` calls `savePersistedState`, which writes `cart`, `coupon` and `checkout` to LocalStorage.
6. When the customer opens **`/bag`**, `BagPage` reads `selectCartItems` and `selectPriceSummary`. Both come from the same store, so the bag shows exactly what the header counted.

## Pricing

Everything goes through `getPriceSummary(items, appliedCoupon)` in `utils/pricing.ts`:

```text
totalMrp        = Σ mrp × quantity
subtotal        = Σ price × quantity
productDiscount = totalMrp − subtotal
couponDiscount  = 0 if the coupon fails its rules for this bag
                  otherwise flat value, or percentage capped at maxDiscount (never more than subtotal)
deliveryFee     = 0 if the bag is empty or subtotal ≥ ₹999, otherwise ₹49
totalPayable    = subtotal − couponDiscount + deliveryFee
```

`selectPriceSummary` wraps this function with `createSelector`. The bag, the checkout and the saved order all show the same numbers, and they are only recalculated when the items or the coupon change.

## Applying a coupon

`CouponsPage.handleApplyCoupon(code)` → `validateCoupon(code, { items, subtotal }, appliedCode)` in `utils/couponValidation.ts`. It checks, in order: the code is not empty, the code exists, the coupon is not already applied, no other coupon is applied, the coupon has not expired, the bag is not empty, the minimum order is met, and the bag contains the required category. If any check fails, the function returns a message, which is shown inline (typed code) or as a toast (Apply button on a card). If all checks pass, the page dispatches `applyCoupon`, shows a success toast and goes to `/bag`.

## Simulated payment

`CheckoutPage` keeps `upi`, `card` and `bankCode` in `useState`, so they never reach Redux or LocalStorage. On every render it works out:

- `isPaymentValid(...)` from `utils/paymentValidation.ts`, which checks the UPI ID format, the card (16 digits, a supported network, the Luhn checksum, a future expiry, a 3-digit CVV), that a bank is selected, or the COD limit;
- `canPay`, which is true when an address is selected and the payment details are valid.

`handlePaymentSubmit` (CheckoutPage.tsx:72):
1. Returns immediately if a payment is already processing or the form is invalid.
2. Sets `isProcessing`. This disables the Pay button and shows `ProcessingOverlay`.
3. After 2 seconds (`window.setTimeout`, which stands in for a gateway):
   - builds an `Order` with `createOrder`. The order holds a snapshot of the items and totals and only a payment *label* such as "Visa card ending 1111";
   - dispatches `placeOrder(order)`;
   - clears the card and UPI fields;
   - navigates to `/success` with `replace: true`.

`PaymentSuccessPage` reads `selectLastOrder`. **Continue Shopping** dispatches `clearCart()`, `removeCoupon()` and `resetCheckout()`, then navigates to `/`.

## Persistence

`utils/storage.ts`:
- `loadPersistedState()` reads `localStorage["kesari-store"]`. If the data can't be parsed or is missing a slice, it returns `undefined`, and each slice falls back to its initial state.
- `savePersistedState(state)` writes the three slices. A `try/catch` handles storage that is full or blocked (for example in private browsing), and the app keeps working without saving.
