# 3D Pet Shop

Custom 3D printed pet figurines web application built with Next.js 15, TypeScript, Tailwind CSS v4, shadcn/ui, React Three Fiber, Stripe (Test Mode), and Supabase.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Configure these in `.env.local` (and in Vercel Project Settings -> Environment Variables):

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`)
- `ADMIN_PASSWORD` (defaults to `admin123` if unset)
- `STRIPE_SECRET_KEY` (Test Mode `sk_test_...`)

## Deployment

- **Vercel URL:** `<add-your-vercel-url-here-after-deploy>`
- Import the repository in [Vercel](https://vercel.com/new), add the environment variables above, and deploy.

## How to reuse this template for a new shop

1. Clone this repository and install dependencies with `npm install`.
2. Edit `src/config/site.ts` to change `siteName`, `tagline`, `colors`, `fonts`, `currency`, `contactEmail`, `socialLinks`, `heroTitle`, `heroDescription`, `features`, and `categories` — no component logic edits needed.
3. Copy `.env.example` to `.env.local` and configure your Supabase, Stripe, Resend, and `ADMIN_PASSWORD` keys.
4. Run `supabase-setup.sql` in your new Supabase project, then manage products and upload images at `/admin/products`.
5. Follow the complete step-by-step instructions and 10-step checklist in [TEMPLATE-GUIDE.md](./TEMPLATE-GUIDE.md).

## Completed Phases

- Phase 0 - Setup
- Phase 1 - Homepage + Catalog
- Phase 2 - Product Detail + 3D Viewer
- Phase 3 - Cart + Checkout Stripe Test
- Phase 4 - Custom Order Form
- Phase 5 - Supabase Database + Admin
- Phase 6 - Deploy + Launch (build & mobile-ready)
