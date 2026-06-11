# LinkPulse

Website uptime monitoring SaaS with instant WhatsApp and email alerts.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** + **Tailwind CSS**
- **Supabase** (database + auth)
- **Twilio** (WhatsApp alerts)
- **Resend** (email alerts)
- **Stripe** (payments)
- **Vercel** (deployment + cron jobs)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Run the migration in `supabase/migrations/001_initial_schema.sql` via the SQL Editor
3. Enable Google OAuth (optional) in Authentication → Providers
4. Add your site URL to Authentication → URL Configuration

### 3. Configure environment variables

Copy `.env.example` to `.env.local` and fill in all values:

```bash
cp .env.example .env.local
```

### 4. Set up Stripe

1. Create products for Pro ($9/mo) and Agency ($29/mo) in Stripe Dashboard
2. Copy price IDs to `STRIPE_PRO_PRICE_ID` and `STRIPE_AGENCY_PRICE_ID`
3. Set up webhook endpoint: `https://your-domain.com/api/stripe/webhook`
4. Listen for: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 6. Deploy to Vercel

1. Push to GitHub and import in Vercel
2. Add all environment variables
3. The cron job in `vercel.json` runs every minute to check monitors
4. Set `CRON_SECRET` and configure Vercel Cron to send `Authorization: Bearer <CRON_SECRET>`

## Project Structure

```
src/
├── app/           # Next.js App Router pages & API routes
├── components/    # React components
├── lib/           # Utilities, Supabase, alerts, Stripe
└── types/         # TypeScript types
```

## Features

- 🔍 Uptime monitoring with configurable intervals
- 📧 Email alerts via Resend
- 📱 WhatsApp alerts via Twilio (Pro+)
- 💳 Stripe subscription billing
- 📊 Response time graphs & uptime calendar
- 🌐 Public status pages
- 🔐 Supabase auth with magic link + Google OAuth
