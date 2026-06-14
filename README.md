# Kanka — Luxury Women's Fashion (React)

A React + Supabase e-commerce site built with the original Claude Design React stack.
Products are loaded live from a Supabase Postgres database — edit a product in Supabase and the site updates on next refresh.

## Stack

- **Frontend:** React 18 (via CDN, no build step required)
- **Styling:** Inline styles + Google Fonts (Cormorant Garamond + Jost)
- **Compiler:** Babel Standalone (runs JSX in-browser)
- **Backend:** Supabase (Postgres + REST API)
- **No build tools:** Just open `index.html` via a local server

## File Structure

```
kanka-react/
├── index.html          # Entry point — loads everything
├── data.js             # Supabase config + live data loader
├── app.jsx             # Root app + router + cart state
├── components.jsx      # Shared UI (Navbar, Footer, ProductCard, icons…)
├── home.jsx            # Home page
├── listing.jsx         # Product listing with filters
├── detail.jsx          # Product detail page
├── cart.jsx            # Shopping cart
├── checkout.jsx        # Checkout flow
└── other.jsx           # About + Contact pages
```

## Running Locally

You need a local web server (you can't just double-click `index.html` — browsers block fetch from `file://` URLs).

### Option 1 — VS Code Live Server (recommended)
1. Install the "Live Server" extension (by Ritwick Dey)
2. Right-click `index.html` → "Open with Live Server"
3. Opens at `http://127.0.0.1:5500`

### Option 2 — Python
```bash
python3 -m http.server 3000
```
Open `http://localhost:3000`

### Option 3 — Node
```bash
npx serve . -p 3000
```

## Supabase Configuration

The Supabase URL and publishable key are set in `data.js` (top of the file):

```js
const SUPABASE_URL = "https://eyjpkpvhnepcwuttvynt.supabase.co";
const SUPABASE_KEY = "sb_publishable_MMkVUS3aRLv-iSmCZBaWHQ_a2Nt4sTc";
```

The publishable key is safe to commit — it only grants read access to public tables via Row-Level Security policies.

### Database Tables Used

- `products` — name, price, category, tags, description, rating
- `product_images` — multiple photos per product
- `product_colors` — name + hex code per color option
- `product_variants` — color + size combinations with stock counts
- `discount_codes` — promo codes (KANKA10 is seeded)
- (Also ready for use: `customers`, `addresses`, `orders`, `order_items`, `cart_items`)

## Testing the Live Connection

1. Start your local server and open the site
2. Open browser DevTools console (F12). Look for:
   ```
   [Kanka] ✓ Loaded 12 products from Supabase
   ```
3. Edit any product name in the Supabase Table Editor
4. Refresh the page — the new name appears instantly

## Next Steps

This project covers Mission 1 (database) + Mission 2 (live data) of the launch plan.
Remaining missions:

3. Customer accounts (sign up / login via Supabase Auth)
4. Persistent cart (synced to `cart_items` table when logged in)
5. Razorpay payment integration
6. Order confirmation emails (Resend)
7. Admin panel (product + order management)
8. Shiprocket shipping integration
9. Legal pages (Terms, Privacy, Refunds, Shipping)
10. Deploy to Vercel + custom domain

## Production Build Notes

For production, you'll want to:
1. Replace Babel Standalone with a real build step (Vite or webpack)
2. Move secrets out of the public bundle (use env vars)
3. Deploy to Vercel/Netlify — both serve static files for free
4. Add a `service_role` key for server-side admin operations (NEVER ship to client)

## Credits

- Original design system: Claude Design
- Backend: Supabase
- Photography: Unsplash (placeholder — replace with real product shots before launch)
