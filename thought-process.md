# Thought process

## Design direction

The brief asked for an original store that looks like a real product, not a dashboard. I created **Kesari** (Hindi for saffron), a contemporary Indian everyday-wear label, and took the visual system from that name:

- **Palette:** a warm ivory background, near-black text and a single deep-saffron accent (`#c2410c`) used only for primary actions and discounts. That shade passes 4.5:1 contrast with white text. Green is reserved for money the customer saves (discounts, free delivery, success), so the colours carry meaning.
- **Typography:** Fraunces, a soft serif, for headings, and Geist for interface text. The serif makes it feel like a fashion label; the sans keeps prices and forms easy to read.
- **Product photography:** the photos have white backgrounds. They sit on a warm beige tile with `mix-blend-multiply`, so the white disappears and the catalogue looks consistent.
- **Shape language:** pill-shaped buttons and chips, cards with 16–24px corners, and almost no shadows. The coupon cards are drawn as tickets (a coloured stub, a dashed perforation and notches) so they don't look like every other card.
- **Motion** is used only where it explains something: the bag count pops when it changes, the free-delivery bar fills, and the success tick draws itself. All of it respects `prefers-reduced-motion`.

On mobile, the main action (Checkout or Pay) and the total sit in a bar pinned to the bottom of the screen. On desktop they move into a sticky side panel. That covers the "summary always visible" requirement without building two different screens.

## Technical decisions

**One function owns the numbers.** `getPriceSummary(items, coupon)` in `utils/pricing.ts` computes MRP, product discount, coupon discount, delivery fee, the amount left for free delivery, and the total. The bag, the checkout and the saved order all use it through the memoised `selectPriceSummary` selector, so the screens can never disagree.

**Redux stores facts; totals are worked out when needed.** The cart slice stores `{ product, size, quantity }` lines and the coupon slice stores only the applied code. Totals are never stored. Reducers stay short and only record what happened. All rules (validation, pricing) live in plain functions in `utils/`, which are easy to read and test without React.

**Coupons are re-checked every time totals are calculated.** A coupon that was valid when applied can stop qualifying if the customer removes items. Instead of silently removing it, the bag keeps it applied, explains why it is inactive ("Add ₹100 more…"), and gives the discount back once the bag qualifies again.

**Validation returns messages, not just true/false.** `validateCoupon`, `validateUpiId`, `validateCardNumber` and the others return the text to show the customer. Components don't build error messages themselves, and every error case has a specific explanation.

**Sensitive data never leaves the component.** UPI IDs and card details live in `useState` inside `CheckoutPage`. Redux only holds the *type* of payment method. The saved order keeps only a label such as "Visa card ending 1111". The form fields are cleared after payment and use `autoComplete="off"`, so the browser doesn't offer to save the demo card.

**Persistence stays small.** `store.subscribe` writes the `cart`, `coupon` and `checkout` slices to LocalStorage, and `loadPersistedState` reads them back as the store's `preloadedState`. I didn't add a persistence library, because about 40 lines that anyone can read in one sitting were enough.

**Double payment is prevented in two places.** The Pay button is disabled while processing, and `handlePaymentSubmit` returns early if a payment is already running. After payment, the app goes to `/success` with `replace`, so pressing Back doesn't land on a payment form that is still filled in.

## Why this stack

- **Redux Toolkit** was required. Its `createSlice` and Immer remove most of Redux's boilerplate, and `createSelector` gives memoised derived data, which suits the pricing summary well.
- **shadcn/ui** gives accessible Radix primitives (Dialog, Select, RadioGroup) as source code inside the project. That made it possible to change sizes, radii and colours to match the brand instead of overriding a library theme.
- **Tailwind v4** keeps styling next to the markup, and the design tokens are defined once as CSS variables in `index.css`.
- **No form library.** The forms are small, and the rules are a few functions in `paymentValidation.ts`. React Hook Form or Zod would have added a concept to learn without removing much code.

## Trade-offs

- **Free delivery starts at ₹999 inclusive.** The brief says "above ₹999". Charging delivery on an order of exactly ₹999 felt wrong, so the rule is `subtotal >= 999` and the interface says "₹999+". It is a single constant if this should change.
- **The delivery threshold and coupon minimums use the bag value after product discounts but before the coupon.** Otherwise applying a coupon could add a delivery fee back, which customers find confusing.
- **The bag stores a copy of each product** instead of only its ID. This keeps lookups and persistence simple. The downside is that a price change in the catalogue wouldn't update a bag that is already saved. A real app would re-check prices against the server at checkout.
- **Coupon expiry uses the device clock.** Coupons have fixed dates, and one coupon is deliberately already expired.
- **UPI app payments (Google Pay, PhonePe, Paytm) count as valid as soon as an app is picked,** because in a real flow the customer approves the payment inside that app.

## With more time

- Add automated tests in the repository: unit tests for `pricing`, `couponValidation` and `paymentValidation`, plus a Playwright test of the whole journey. I checked the journey end to end in a browser during development, but that script is not committed.
- Split the code by route with `React.lazy`. The bundle is about 170 kB gzipped and could load less on the listing page.
- Add a product detail page, server-side price checks, real address lookup by pincode, and a proper keyboard pattern (arrow keys) for the size picker.
- Add a dark theme. The design tokens are already CSS variables.
