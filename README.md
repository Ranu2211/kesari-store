# Kesari — a responsive shopping experience

Kesari is a made-up Indian fashion label. This project is a complete shopping flow for it, built as the Quickeee frontend engineering assignment:

**Product Listing → Shopping Bag → Coupons → Shopping Bag → Checkout & Payment → Payment Success**

Everything runs in the browser. Products, coupons, banks and addresses are local mock data, and the payment is simulated. No real payment gateway is called.

**Live demo:** _add the deployment URL here_

![Product listing on desktop](docs/screenshots/desktop-1-product-listing.png)

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | React 19 + TypeScript, built with Vite |
| Styling | Tailwind CSS v4 with shadcn/ui components (Radix primitives), customised to the Kesari theme |
| Global state | Redux Toolkit + React Redux (`cart`, `coupon` and `checkout` slices) |
| Routing | React Router |
| Icons | Lucide React |
| Notifications | Sonner (toasts) |
| Persistence | LocalStorage, written from a `store.subscribe` listener |

## Features

**Product listing**
- 14 products in 3 categories, each with an image, brand, name, selling price, MRP (struck through) and discount %.
- Sort by price (low to high or high to low) or by discount (high to low).
- Filter by category and by price range, with an empty state when nothing matches.
- Choosing a size is required before an item goes in the bag.
- The header shows a live bag count.
- Skeleton cards appear while products load.

**Shopping bag**
- Change the size of an item in the bag. If that size is already in the bag, the two lines merge.
- Quantity stepper (1–10) and a remove button for each item.
- The price breakdown shows Total MRP, Discount on MRP, Coupon discount, Delivery fee and the Total.
- Delivery is free from ₹999. Below that it costs ₹49, and a progress bar shows how much more is needed for free delivery.
- If the bag drops below an applied coupon's rules, the coupon is shown as inactive and its discount is not counted. The discount comes back automatically once the bag qualifies again.

**Coupons**
- 6 coupons, both flat (e.g. ₹200 off) and percentage with a cap (e.g. 15% off, up to ₹300).
- Coupons are split into Available and Unavailable. Each unavailable coupon gives a reason, such as "Add ₹240 more to unlock this coupon" or "This coupon expired on 15 Nov 2026".
- You can type a code by hand. Every code is checked: it must exist, must not be expired, the bag must meet the minimum order, the bag must qualify (one coupon needs a footwear item), and no other coupon can already be applied.
- Only one coupon can be used at a time. Applying one returns you to the bag, which shows the new totals.

**Checkout & payment**
- A saved address is selected by default. You can switch to another saved address or add a new one (the form is validated).
- On desktop the order summary sits in a sticky side panel. On mobile and tablet a bar pinned to the bottom of the screen keeps the total and the Pay button visible.
- **UPI:** Google Pay, PhonePe, Paytm, or a typed UPI ID (format is validated).
- **Card:** the number is grouped in fours, expiry is MM/YY, plus CVV. Visa, Mastercard and RuPay are detected, and the number is checked with the Luhn checksum.
- **Net Banking:** quick picks for popular banks, plus a list of all banks.
- **Cash on Delivery:** only for orders below ₹5,000. Above that it is disabled and the reason is shown.
- The Pay button shows the exact amount. It stays disabled until the selected method is valid. While the payment runs, a processing overlay appears and repeat clicks are blocked.

**Payment success**
- An animated tick (it respects the reduced-motion setting), the order ID, amount, payment method, date and time, estimated delivery, delivery address and the list of items.
- **Continue Shopping** empties the bag, removes the coupon, resets checkout and goes back to the listing.

**App-wide**
- The bag, coupon and last order survive a page refresh (LocalStorage).
- Card numbers, CVV and UPI IDs are kept only in the checkout page's local component state, so they never reach Redux or storage.
- Prices use Indian formatting (₹1,299 / ₹12,499).
- Layouts are responsive from 360px to 1440px.
- Accessibility basics: labelled inputs, visible focus rings, a skip link, tap targets of at least 40px, and `aria-live` regions for totals and errors.

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # start the dev server at http://localhost:5173
```

### Other commands

```bash
npm run build      # type-check (tsc -b) and build to dist/
npm run preview    # serve the production build locally
npm run lint       # run oxlint
```

### Test payment details

All payment data is fake. You can use:

| Method | Value |
| --- | --- |
| Visa | `4111 1111 1111 1111` |
| Mastercard | `5555 5555 5555 4444` |
| RuPay | `6521 0000 0000 0007` |
| Expiry / CVV | any future month, e.g. `12/29`, and any 3 digits |
| UPI ID | `aanya@okhdfcbank` |

## Project structure

```text
src/
├── app/            store.ts (configureStore + persistence), hooks.ts (typed hooks)
├── features/       cart/, coupons/, checkout/ — one Redux slice each, with selectors
├── components/
│   ├── layout/     AppLayout, Header, Footer
│   ├── common/     EmptyState, QuantitySelector, MobileActionBar
│   ├── products/   ProductCard, ProductGrid, ProductFilters, SortDropdown, VariantSelector
│   ├── cart/       CartLineItem, PriceBreakdown, FreeDeliveryProgress, AppliedCouponCard
│   ├── coupons/    CouponCard, CouponInput
│   ├── checkout/   AddressSection, AddressForm, PaymentMethodSelector, UPI/Card/NetBanking forms,
│   │               OrderSummary, PayButton, ProcessingOverlay
│   ├── success/    SuccessAnimation
│   └── ui/         shadcn/ui components
├── pages/          one component per screen
├── data/           products, coupons, banks, UPI apps, saved addresses
├── utils/          pricing, couponValidation, paymentValidation, addressValidation,
│                   catalog (filter/sort), order, currency, date, storage
└── types/          shared TypeScript types
```

[docs/architecture.md](docs/architecture.md) explains how data moves through the app. [thought-process.md](thought-process.md) explains the design and technical decisions.

## Deployment

The app is a static single-page app, so any static host works. `vercel.json` and `public/_redirects` are included so that refreshing a deep link such as `/bag` loads the app instead of a 404 page.

**Vercel**
1. Push the repository to GitHub.
2. On vercel.com, choose **Add New → Project** and import the repository.
3. Vercel detects Vite: build command `npm run build`, output directory `dist`. Click **Deploy**.

**Netlify**
1. Choose **Add new site → Import an existing project** and pick the repository.
2. Set the build command to `npm run build` and the publish directory to `dist`, then deploy.

## Screenshots

Desktop (1440px) and mobile (360px) screenshots of every screen are in [`docs/screenshots`](docs/screenshots).

| Screen | Desktop | Mobile |
| --- | --- | --- |
| Product listing | [view](docs/screenshots/desktop-1-product-listing.png) | [view](docs/screenshots/mobile-1-product-listing.png) |
| Shopping bag | [view](docs/screenshots/desktop-2b-bag-with-coupon.png) | [view](docs/screenshots/mobile-2b-bag-with-coupon.png) |
| Empty bag | [view](docs/screenshots/desktop-2c-empty-bag.png) | [view](docs/screenshots/mobile-2c-empty-bag.png) |
| Coupons | [view](docs/screenshots/desktop-3-coupons.png) | [view](docs/screenshots/mobile-3-coupons.png) |
| Checkout | [view](docs/screenshots/desktop-4-checkout.png) | [view](docs/screenshots/mobile-4c-checkout-sticky-bar.png) |
| Payment success | [view](docs/screenshots/desktop-5-payment-success.png) | [view](docs/screenshots/mobile-5-payment-success.png) |

## Credits

Product images come from the [DummyJSON](https://dummyjson.com) demo catalogue and are used only for demonstration. All brand names in the store are fictional.
