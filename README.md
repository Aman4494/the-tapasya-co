# The Tapasya Co. 🪷

A premium Ayurvedic wellness e-commerce frontend, built as a capstone project
covering modern React fundamentals: component architecture, client-side
routing, global state via the Context API, custom hooks, and a polished,
animated UI.

**Live concept:** _Rituals for a conscious life._ The Tapasya Co. sells
small-batch Ayurvedic skincare, wellness, aromatherapy, nutrition, and yoga
products, sourced from family farms across India.

---

## ✨ Features

- **Responsive React app** with client-side routing via React Router v6
- **Global state** managed through the Context API — no Redux dependency
  - `CartContext` — add/remove/update items, persisted to `localStorage`
  - `AuthContext` — simulated login/register/logout, persisted to `localStorage`
- **Product catalog** with category filtering, backed by a mock async API
  service (`src/services/api.js`) that mirrors a real REST contract
- **Product detail page** with quantity selector and add-to-cart
- **Cart** — both a slide-in drawer (available on every page) and a
  dedicated `/cart` page
- **Checkout flow** with full client-side form validation (shipping +
  simulated payment) and an order summary sidebar
- **Custom scroll-driven hero animation** — a 50-frame image sequence drawn
  to a `<canvas>` and scrubbed in sync with scroll position, with graceful
  fallback to a static image and full `prefers-reduced-motion` support
- **Scroll-reveal animations** throughout (fade-up, slide-in, scale-in)
  using a reusable `useRevealOnScroll` hook built on `IntersectionObserver`
- **Pinned "sourcing journey" section** — a scrollytelling component showing
  how products go from farm to doorstep
- Loading and error states on every async data fetch

## 🛠️ Tech Stack

- [React 18](https://react.dev/)
- [React Router 6](https://reactrouter.com/)
- [Vite](https://vitejs.dev/) — build tool & dev server
- Plain CSS with CSS custom properties (no framework) — see `src/styles/global.css`
- Context API for state management (no external state library)

## 📁 Project Structure

```
the-tapasya-co/
├── public/
│   ├── images/                  # product photography + hero frame sequence
│   ├── favicon.png
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Navbar/               # site nav, transparent-over-hero + solid-on-scroll
│   │   ├── ProductList/          # category filter pills + grid
│   │   ├── ProductCard/          # individual product card w/ wishlist, quick-add
│   │   ├── Cart/                 # slide-in cart drawer
│   │   ├── Checkout/             # checkout form + validation + order summary
│   │   ├── Hero/                 # scroll-scrubbed canvas hero animation
│   │   ├── Marquee/               # auto-scrolling product showcase rows
│   │   ├── StatsBar/              # animated counters
│   │   ├── BrandStory/            # brand philosophy section
│   │   ├── Journey/                # pinned scroll-driven sourcing story
│   │   ├── Gallery/                # ingredient/lifestyle photo gallery
│   │   ├── Testimonials/
│   │   ├── Newsletter/
│   │   ├── Footer/
│   │   └── Toast/
│   ├── pages/
│   │   ├── Home.js
│   │   ├── ProductDetail.js
│   │   ├── CartPage.js
│   │   └── CheckoutPage.js
│   ├── contexts/
│   │   ├── CartContext.js
│   │   └── AuthContext.js
│   ├── hooks/
│   │   ├── useProducts.js        # useProducts() + useProduct(id)
│   │   ├── useRevealOnScroll.js
│   │   └── useToast.js
│   ├── services/
│   │   └── api.js                # mock product/testimonial/order data + async functions
│   ├── styles/
│   │   └── global.css
│   ├── App.js                    # routes + context providers
│   └── main.jsx                  # Vite/React entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js)

### Installation

```bash
git clone https://github.com/<your-username>/the-tapasya-co.git
cd the-tapasya-co
npm install
```

### Development

```bash
npm run dev
```

This starts the Vite dev server at `http://localhost:5173` with hot module
reloading.

### Production Build

```bash
npm run build
npm run preview   # preview the production build locally
```

The optimized static build is output to `dist/`.

## 🌐 Deployment

This is a static single-page app, so it deploys cleanly to any static host:

**Vercel**
```bash
npm install -g vercel
vercel
```

**Netlify**
- Drag the `dist/` folder (after running `npm run build`) onto
  [app.netlify.com/drop](https://app.netlify.com/drop), or
- Connect the GitHub repo with build command `npm run build` and publish
  directory `dist`.

## 🗺️ Routes

| Path              | Page             | Description                              |
|-------------------|------------------|-------------------------------------------|
| `/`                | Home             | Hero, marquee, catalog, brand story, etc. |
| `/product/:id`     | ProductDetail    | Single product detail + add to cart       |
| `/cart`            | CartPage         | Full-page cart view                       |
| `/checkout`        | CheckoutPage     | Shipping + payment form, order summary    |

## 🧠 State Management Notes

- **CartContext** uses `useReducer` internally for predictable item
  add/remove/quantity updates, and syncs to `localStorage` on every change
  so the cart survives page reloads.
- **AuthContext** simulates authentication without a backend — `login` and
  `register` simply persist a lightweight user object to `localStorage`.
  Swap the internals of `login`/`register`/`logout` in
  `src/contexts/AuthContext.js` for real API calls when a backend is ready.

## 🔌 Swapping in a Real Backend

All data access is isolated in `src/services/api.js`. Every function already
returns a `Promise`, so replacing the mock implementations with real
`fetch()` calls (e.g. to FakeStoreAPI, or a custom backend) requires no
changes to components, hooks, or pages.

## 📄 License

This project was built for educational purposes as part of a frontend
capstone course.

## Live 
https://tapasya-co-1.vercel.app/
