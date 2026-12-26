# PaulQjizz Storefront — Foundation & Contracts

- **Repo**: `/home/antigravity/paulqjizz-store`
- **Stack**: Vite 5 + React 18 (JS/JSX) + Tailwind CSS v3 + `lucide-react` + `qrcode.react`
- **Language**: Vietnamese UI (`src/i18n/vi.js` exporting `t`, structured by section namespace for future `zh`/`en` expansion)
- **Visual Style**: "Cyber-Cosmic", page rhythm **Dark → Light → Dark**
  - Fonts: `font-outfit` (`Outfit` 300/400/600/700) default, `font-serif` (`Cormorant Garamond` italic 300/400) for Hero description
  - Brand: `PaulQjizz` with lucide `Bot` icon + blue `CircleCheck` verified tick
  - Palette (arbitrary Tailwind values): `#0c0e1a` (hero/products bg), `#15182b` (card overlay), `#141624` (payment bg), `#1c1f33` (payment card), `#0f111e` (footer), `#1ea1f1` (QR blue), `#f59e0b` (crypto amber)

## File Ownership

| Owner | Files |
|---|---|
| `scaffold` | `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/index.css`, `src/data/*`, `src/lib/*`, `src/context/*`, `src/i18n/vi.js`, `docs/*` |
| `ui-top` | `src/components/Navbar.jsx`, `Hero.jsx`, `CosmicCanvas.jsx`, `Products.jsx`, `ProductCard.jsx` |
| `ui-bottom` | `src/components/Payment.jsx`, `About.jsx`, `Testimonials.jsx`, `Contact.jsx`, `Footer.jsx` |
| `modals` | `src/components/modals/CheckoutModal.jsx`, `LoginModal.jsx`, `AdminPanel.jsx` |

> Workers must not edit files owned by `scaffold` (or another worker). Request contract or i18n additions via `@scaffold` on the board.

## Shared Contracts

### `src/index.css`
- `html { scroll-behavior: smooth; }`
- Utility/animation classes (always emitted): `.text-glow-white`, `.text-glow-color`, `.animate-aesthetic-float`, `.flash-glow-active`, `.nav-glow`, `.neon-card-bg`, `.no-scrollbar`

### `src/data/config.js`
- `BRAND`: `{ name: 'PaulQjizz', telegram: 'mmjj55u', telegramUrl: 'https://t.me/mmjj55u', email: 'support@paulqjizz.com' }`
- `WALLETS`: array of `{ network, chain, token, address }` for `TRC20`, `BEP20`, `ERC20`
- `DEFAULT_WALLET`: `'BEP20'`
- `RATES`: `{ VND_PER_USD: 25500, VND_PER_CNY: 3500 }`
- `ADMIN_PASSWORD`: `'admin123'`
- `COUPONS`: `{ PQ10: 0.1, PAULQ15: 0.15 }`
- `QR_PAYLOAD`: string for QRCode fallback; `QR_IMAGE`: `null` (when non-null, render `<img>` instead of `<QRCodeSVG>`)

### `src/data/products.js`
- `PRODUCTS`: 6 items (`gemini-ultra`, `claude-5x`, `claude-20x`, `cursor-ultra` with `featured: true`, `gpt-pro-5x`, `gpt-pro-25x`). Each has `{ id, name, shortName, desc, badge, featured?, image, accent: { name, btn, ring, text, bg }, sold, features, variants: [{ id, label, price }] }`.
- Helpers: `getProduct(id)`, `getVariant(product, variantId)`, `formatVND(vnd)`, `toUSD(vnd)` (returns rounded 2-dp number), `toCNY(vnd)` (returns rounded 2-dp number), `formatUSD(usd)`, `formatCNY(cny)`.

### `src/lib/store.js`
- `getOrders()`, `saveOrder(order)` (auto-fills `id`, `status: 'pending'`, `createdAt` if omitted), `updateOrderStatus(id, status)`
- `getUser()`, `setUser(user)`, `logout()`
- `getTodayCount()`, `genTrxId()` (`TRX-` + 9 uppercase alphanumeric chars)

### `src/context/AppContext.jsx`
- `AppProvider` wraps `<App />` in `src/main.jsx`.
- `useApp()` returns:
  `{ user, login, logout, checkout, openCheckout, closeCheckout, loginOpen, setLoginOpen, adminOpen, setAdminOpen, orders, refreshOrders, todayCount }`
  - `checkout`: `null | { product, variantId, qty }`
  - `openCheckout(product, variantId, qty = 1)`
  - After `saveOrder` or `updateOrderStatus`, call `refreshOrders()` so `orders` and `todayCount` update across Footer and AdminPanel.

### `src/lib/scroll.js`
- `NAV_OFFSET = 80`
- `scrollToId(id)`: smooth-scrolls to `#<id>` minus navbar offset
- `flashProduct(productId)`: smooth-scrolls `#product-<productId>` to center and toggles `.flash-glow-active` for 2500ms

### Page Composition & Section IDs (`src/App.jsx`)
Order: `Navbar` → `<main>` (`Hero` `#home`, `Products` `#products`, `Payment` `#payment`, `About` `#about`, `Testimonials` `#testimonials`, `Contact` `#contact`) → `Footer` → `CheckoutModal`, `LoginModal`, `AdminPanel`.
Product cards MUST render `id={`product-${product.id}`}` so `flashProduct(product.id)` works.
