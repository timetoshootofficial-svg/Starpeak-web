# STARPEAK Media — website

Website for STARPEAK Media, an AI advertising agency: homepage, film packages, a free consultation form that hands the visitor over to WhatsApp, and the legal pages.

**Stack:** Next.js 16 (App Router) + React + TypeScript + Tailwind CSS · one Next.js route handler in `src/app/api` · Supabase Postgres (stores enquiries) · Resend (optional email) · hosted on Vercel.

There are no online payments on the site. Prices are shown as a guide; scope and commercial terms are agreed with each client directly.

---

## What's where

| Path | What it is |
| --- | --- |
| `src/config/site.ts` | Brand name, contact email, Instagram, **WhatsApp number**, legal entity details, navigation. **Replace every `[placeholder]`.** |
| `src/app/admin/*` | The admin dashboard at `/admin`: leads and hero films. |
| `src/config/portfolio.ts` | Fallback hero clips, used only until the `hero_films` table exists. |
| `src/config/case-study.ts` | "From Film to Leads" case study. |
| `src/config/services.ts` | Services list, "Why AI" points, hero process steps. |
| `src/shared/config/packages.ts` | The three film packages: names, prices, durations, deliverables. |
| `src/sections/*` | Homepage sections. `Contact.tsx` is the free consultation form. |
| `src/app/*` | Routes: `/`, `/privacy-policy`, `/terms`, `sitemap.xml`, `robots.txt`, `/api/project/inquiry`. |
| `src/legal/*` | Privacy Policy and Terms & Conditions content. |
| `src/lib/server/*` | Server-only code: Supabase, email. Never sent to the browser. |
| `supabase/migrations/*` | Database schema with Row Level Security. |
| `tests/*` | Unit tests for form validation and the enquiry endpoint. |

Brand colours are defined once in `src/app/globals.css` (`--color-espresso`, `--color-cream`).

---

## How the consultation form works

1. The visitor fills in name, brand, WhatsApp number, email, package, timeline and a short brief.
2. The form saves a copy in Supabase (`project_inquiries`), so no lead is lost.
3. It then opens WhatsApp (`wa.me/<number>`) with the whole brief typed in. The visitor presses send, and the chat continues on WhatsApp.

**WhatsApp number:** set `contact.whatsappNumber` in `src/config/site.ts`, or the `NEXT_PUBLIC_WHATSAPP_NUMBER` variable in Vercel (country code + number, digits only, e.g. `919876543210`). Until it is set, the form still saves the enquiry and shows a thank-you message.

---

## Run locally

```bash
npm install
cp .env.example .env.local   # optional for UI work
npm run dev                  # http://localhost:3000
```

```bash
npm test             # unit tests
npm run build        # production build
```

---

## Admin dashboard (`/admin`)

Sign in at https://www.starpeakmedia.com/admin with the password set in Vercel as `ADMIN_PASSWORD` (8+ characters; changing it signs everyone out).

- **Leads:** totals (all, today, last 7 days, not yet contacted) and every consultation form entry, newest first, with a WhatsApp link and a status (New, Contacted, Project agreed, Closed).
- **Hero films:** add a Vimeo or YouTube link, switch each film **Live** or **Off**, reorder, edit the title and category, or delete. Only Live films play in the home page film wall, in this order, and changes show on the live site straight away.

One-time setup: run `supabase/migrations/20261202000000_hero_films.sql` in Supabase → SQL Editor. Until then the home page keeps using `src/config/portfolio.ts`.

Locally, `npm run dev` without Supabase keys shows the admin with demo data that isn't saved.

## Supabase

1. Project in the Mumbai region; run `supabase/migrations/20261126000000_init.sql` in **SQL Editor** (already done for production).
2. `SUPABASE_URL` and the secret / service-role key `SUPABASE_SERVICE_ROLE_KEY` go in Vercel → Settings → Environment Variables. Never in a `NEXT_PUBLIC_` variable, never in the repo.

RLS is on for every table with no public policies, so the public key can't read or write anything. Enquiries are in **Table Editor → `project_inquiries`**.

The migration also created booking and payment tables from an earlier version of the site. They are unused and empty, and can be left as they are.

## Optional: email notifications (Resend)

Set `RESEND_API_KEY`, `EMAIL_FROM` and `TEAM_NOTIFY_EMAIL` to get an email for each new enquiry.

---

## Deploy

Vercel is connected to this GitHub repository: pushing to `main` deploys https://www.starpeakmedia.com. The domain is registered at GoDaddy (A `@` and CNAME `www` point to Vercel).

---

## Before going live — checklist

- [ ] Replace every `[placeholder]` in `src/config/site.ts` (email, Instagram, legal entity, address, jurisdiction, privacy email).
- [ ] Fill the `[placeholders]` in `src/legal/*` and have the pages checked by a legal professional.
- [ ] Replace the placeholder hero clips in `src/config/portfolio.ts`.
