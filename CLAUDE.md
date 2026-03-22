# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start development server (localhost:3000)
npm run build      # Production build
npm run start      # Start production server
npm run lint       # Run ESLint
npm run lint:fix   # Run ESLint with auto-fix
```

There is no test suite configured.

## Architecture

**Stack:** Next.js 15 (App Router), React 19, TypeScript 5, TailwindCSS 3.4, Sanity CMS 3, Framer Motion 11.

### Routing

Uses the Next.js App Router (`app/` directory):

- `app/page.tsx` — Home page with Hero, Snapshot, Features, Skills sections
- `app/blog/page.tsx` — Blog listing (client component, GROQ query with search)
- `app/blog/[slug]/page.tsx` — Individual blog post
- `app/contact/page.tsx` — Contact form (submits to `/api/contact`)
- `app/api/contact/route.ts` — Contact form API, sends email via Nodemailer
- `app/studio/[[...tool]]/page.tsx` — Embedded Sanity Studio CMS interface
- `app/(legal)/` — Route group for terms/privacy pages

### Content (Sanity CMS)

Sanity is the headless CMS. Content is fetched with GROQ queries via `sanity/lib/client.ts`.

**Schema types** (`sanity/schemaTypes/`): `post`, `author`, `category`, `blockContent`

Post fields: `title`, `slug`, `author`, `featured`, `mainImage`, `categories`, `publishedAt`, `body` (Portable Text).

GROQ example: `*[_type == "post"] | order(publishedAt desc)`

The studio is mounted at `/studio` and accessible in development.

### Styling

TailwindCSS with a custom theme (`tailwind.config.js`):
- Custom colors: `blue-primary` (#4895ef), `pink-primary` (#ff6ec7)
- Custom utilities: `glass-card` (glass morphism), `glow-effect`, `bg-grid`, `bg-dot`
- Dark mode via class strategy
- Custom animations: `pulse`, `scroll`

Global styles (scrollbars, glass morphism base) are in `app/globals.css`.

### Client vs Server Components

Blog listing (`app/blog/page.tsx`) is a client component (`"use client"`) that runs GROQ queries on the client side. Most other pages are server components. Components using Framer Motion or browser APIs must be client components.

### Path Aliases

Configured in `tsconfig.json`: `@/*`, `@lib/*`, `@components/*` all resolve from the project root.

## Environment Variables

Required in `.env.local`:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=
NEXT_PUBLIC_SANITY_API_VERSION=   # defaults to 2025-01-05

EMAIL_HOST=
EMAIL_PORT=
EMAIL_SECURE=
EMAIL_USER=
EMAIL_PASS=
```
