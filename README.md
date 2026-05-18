# ANATU HOME ESTATE

A premium, modern real estate platform built with Next.js 15+, TypeScript, Tailwind CSS, Supabase, and Framer Motion.

## Features

- **Premium UI** — Editorial luxury design with charcoal, gold, and navy palette
- **Property Listings** — Grid/list views, advanced filters, map integration, pagination
- **Property Details** — Image gallery, mortgage calculator, schedule viewing, similar properties
- **User Auth** — Email/password authentication via Supabase (demo mode without credentials)
- **Saved Properties** — Local storage fallback or Supabase sync when authenticated
- **Inquiry System** — Contact forms with Resend email notifications
- **Dashboard** — User profile, saved properties, inquiry tracking
- **Admin Panel** — Property, lead, user, blog, and settings management
- **SEO** — Metadata API, OpenGraph, Twitter cards on all pages
- **Responsive** — Mobile-first design with glass morphism navigation

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui patterns |
| Animation | Framer Motion |
| Backend | Supabase (Auth, Postgres, Storage, RLS) |
| Forms | React Hook Form + Zod |
| Email | Resend |
| Maps | Google Maps API |
| Icons | Lucide React |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
RESEND_API_KEY=
APP_BASE_URL=http://localhost:3000
```

The app runs in **demo mode** without Supabase credentials, using built-in mock data.

### Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run the migration in `supabase/migrations/001_initial_schema.sql`
3. Add your URL and keys to `.env.local`
4. Set a user's role to `admin` in the `profiles` table for admin access

## Project Structure

```
app/                  # Next.js App Router pages
components/           # UI, layout, home, property components
lib/                  # Utilities, Supabase clients, constants
hooks/                # Custom React hooks
services/             # Data fetching and email services
types/                # TypeScript interfaces
data/                 # Mock data for demo mode
supabase/             # Database migrations and RLS policies
```

## Routes

### Public
`/`, `/properties`, `/properties/[slug]`, `/buy`, `/sell`, `/rent`, `/luxury`, `/agents`, `/about`, `/contact`, `/blog`, `/blog/[slug]`, `/saved`, `/auth/login`, `/auth/signup`

### Dashboard
`/dashboard`, `/dashboard/profile`, `/dashboard/saved-properties`, `/dashboard/inquiries`

### Admin
`/admin`, `/admin/properties`, `/admin/leads`, `/admin/users`, `/admin/blog`, `/admin/settings`

## Deployment

Deploy to Vercel:

```bash
npm run build
```

Compatible with VPS deployment via `npm run build && npm start`.

## Contact

**Anatu Alhassan**
- Email: Anetualhassan111@gmail.com
- Phone: 0542913883
- Location: Accra, Ghana
