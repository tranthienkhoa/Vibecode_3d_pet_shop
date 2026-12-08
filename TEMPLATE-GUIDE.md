# Template Reuse Guide — Launch a New 3D Shop in 30 Minutes

Use this repository as a reusable starter template to launch a new niche storefront (e.g. 3D Anime Figurines, 3D Architecture Models, Custom Keycaps, or Pet Keepsakes) by editing configuration and data — no core logic changes required.

---

## 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/3d-pet-shop.git my-new-shop
cd my-new-shop
npm install
```

(Optional) Point git to a brand-new repository:

```bash
git remote remove origin
git remote add origin https://github.com/<your-username>/my-new-shop.git
```

---

## 2. Customize Branding & Copy in `src/config/site.ts`

Open `src/config/site.ts` and update:

- **`siteName` & `logo.text`**: Your new brand name (updates Header, Footer, SEO title, Open Graph).
- **`tagline` & `description`**: Short tagline and meta description.
- **`colors`**: Brand palette (`background`, `foreground`, `card`, `primary`, `primaryHover`, `primaryContainer`, `onPrimaryContainer`, `secondary`, `border`, `sage`). Changes apply globally via CSS variables in `src/app/layout.tsx`.
- **`fonts`**: Heading and body font stacks.
- **`currency`**: `code` (e.g. `"USD"`) and `symbol` (e.g. `"$"`).
- **`contactEmail` & `socialLinks`**: Support email and social URLs shown in the Footer.
- **`heroBadge`, `heroTitle`, `heroDescription`, `heroPrimaryCta`, `heroSecondaryCta`, `heroImage`**: Hero section copy and main banner image.
- **`features`**: 3 highlight cards below the Hero.
- **`catalogTitle`, `catalogSubtitle`, `categories`**: Catalog heading and filter pills.

---

## 3. Replace the 10 Sample Products in Supabase

1. Create a new free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run `supabase-setup.sql` from the project root to create `products`, `custom_orders`, `orders`, `contact_messages`, `newsletter_subscribers`, and RLS policies.
3. Update `src/data/products.ts` with your 10 fallback products (used if Supabase is not configured yet).
4. Once your app is running locally (`npm run dev`), visit `/admin/products` to add, edit, bulk-import, or delete products directly in Supabase.

---

## 4. Upload Product Images & 3D Models to Supabase Storage

1. In Supabase Dashboard → **Storage**, verify the public bucket `product-images` exists (created by `supabase-setup.sql`).
2. In `/admin/products`, use **Upload Image** on any product form to upload `.jpg`, `.png`, or `.webp` photos directly to `product-images` and save their public URLs.
3. Optionally paste `.glb` 3D model URLs into the **Model .glb URL** field so `Viewer3D` renders interactive 360° models with live color switching.

---

## 5. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Required and optional keys:

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anon/public key
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase service role key (server-only, required for `/api/admin/*`)
- `ADMIN_PASSWORD` — Strong password for `/admin`
- `STRIPE_SECRET_KEY` — Stripe Test Mode key (`sk_test_...`)
- `RESEND_API_KEY`, `ADMIN_EMAIL`, `RESEND_FROM_EMAIL` — Email notifications via Resend
- `NEXT_PUBLIC_GA_ID` — Google Analytics 4 measurement ID (`G-...`)
- `NEXT_PUBLIC_SITE_URL` — Production URL for canonical links & Open Graph

---

## 6. Deploy to Vercel

1. Push your new repository to GitHub (`git push -u origin main`).
2. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repository.
3. Add every variable from `.env.local` into **Vercel → Project Settings → Environment Variables**.
4. Click **Deploy** and verify the live URL on desktop and mobile.

---

## 10-Step Launch Checklist

1. [ ] Cloned repository and installed dependencies (`npm install`).
2. [ ] Updated `siteName`, `colors`, `heroTitle`, `heroImage`, `contactEmail`, and `categories` in `src/config/site.ts`.
3. [ ] Created new Supabase project and ran `supabase-setup.sql`.
4. [ ] Filled `.env.local` from `.env.example` with Supabase, Stripe Test, and strong `ADMIN_PASSWORD`.
5. [ ] Verified `npm run build` passes locally.
6. [ ] Replaced sample products via `/admin/products` (or `src/data/products.ts`).
7. [ ] Uploaded real product photos to Supabase Storage `product-images` bucket.
8. [ ] Tested cart, Stripe Test Mode checkout (`4242 4242 4242 4242`), `/track`, and `/custom`.
9. [ ] Ran `npm run test:e2e` to confirm all Playwright end-to-end tests pass.
10. [ ] Deployed to Vercel with all environment variables configured and checked mobile layout.
