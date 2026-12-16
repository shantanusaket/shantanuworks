# AUDIT_REPORT.md — ShantanuWorks (Phase 0)

Date: 2026-12-16
Basis: source dump of `app/`, `components/`, `lib/`, `supabase/schema.sql`, configs, plus `lint`, `tsc` and `build` output from the owner's machine.
Not yet seen: `public/` (images, `brand/video`), `README.md`, `cloudflare-docs/*.md`, the live site, Cloudflare dashboard settings, the uncommitted diff in `components/HeroShowcase.tsx`. Items marked (verify) depend on these.

Legend: P0 = broken or blocks shipping. P1 = important. P2 = optional.

## Current state in one paragraph

Next.js 14.2.35 (App Router), React 18, Tailwind 3, Supabase for content, leads, invoices and admin, an optional Claude-powered chat widget ("Guruji"), 24 routes. `tsc --noEmit` is clean. `next build` succeeds, but only because type-checking and linting are switched off in `next.config.mjs`. Lint cannot run at all. There is no Cloudflare adapter and no `wrangler` config in the repo, and the API routes are written for a Node server.

## P0 — broken or blocks a real deployment

| # | Finding | Evidence | Fix |
|---|---------|----------|-----|
| P0-1 | **No Cloudflare build path.** No `@opennextjs/cloudflare`, no `wrangler.jsonc`, no deploy script. `api/contact` and `api/guruji` set `runtime = "nodejs"`; `opengraph-image.tsx` sets `runtime = "edge"`. | package.json, route files | Add the OpenNext Cloudflare adapter + `wrangler.jsonc`; remove the `edge` export; build in Cloudflare/GitHub CI (the adapter is not fully supported on Windows). |
| P0-2 | **Next 14 is at end of support for the Cloudflare adapter** (Cloudflare/Vercel docs: Next 14 support sunsets Q1 2026). | package.json `next ^14.2.15` | Upgrade to Next 15 (latest minor). Needs async `params`, `searchParams`, `cookies()`, `headers()` in 6 files (listed below). |
| P0-3 | **Safety nets hide errors.** `typescript.ignoreBuildErrors` and `eslint.ignoreDuringBuilds` are `true`. Build log says "Skipping validation of types / Skipping linting". | next.config.mjs, build log | Remove both. `tsc` already passes, so types are safe to enforce. |
| P0-4 | **Lint is broken.** `eslint.config.mjs` is ESLint-9 flat config for `eslint-config-next@16` (and imports `eslint/config`), but the project has Next 14 and no eslint installed. `next lint` goes interactive and fails with ERESOLVE. | out5-lint | Pick one set: eslint 8 + `eslint-config-next@14` + `.eslintrc.json` now; migrate with the Next 15 step. Delete `eslint.config.mjs`. |
| P0-5 | **Leads depend on one free-tier service.** `/api/contact` returns 503 if Supabase is unreachable. Supabase free projects can pause after a period of inactivity (verify current rule in your dashboard). The form has no email fallback. | api/contact/route.ts | Add a zero-cost fallback: on failure the form shows a pre-filled `mailto:` and WhatsApp link, and optionally posts to FormSubmit. Add a keep-alive (GitHub Actions cron, free). |
| P0-6 | **Stray nested project in the repo root.** `shantanuworks-site-v7/` (untracked) is inside the project; `tsconfig.json` includes `**/*.ts(x)`, so it is type-checked and can confuse tooling. Old `*.zip` files sit in the root too. | git status, tsconfig | Move it out of the repo; add to `.gitignore` and `tsconfig.exclude`. |
| P0-7 | **Uncommitted change** in `components/HeroShowcase.tsx` and untracked `cloudflare-docs/`. | git status | Commit or stash before any edits so every change is reviewable. |
| P0-8 | **Worker size limit (verify).** Cloudflare Workers Free allows a compressed Worker of 3 MiB. Next + React + Supabase client + unused `tsparticles` may not fit. | Cloudflare docs | Remove unused deps (below), build once, read the size. If it exceeds 3 MiB, fall back to: static public pages on Pages + small Workers for `/api/*` and admin. |

Files needing async-API changes for Next 15: `app/admin/(panel)/[resource]/page.tsx`, `app/contact/page.tsx`, `app/insights/[slug]/page.tsx` (2 places), `app/pay/[token]/page.tsx`, `app/admin/actions.ts` (`headers()`), `lib/supabase/server.ts` (`cookies()`).

## P1 — important

**Conversion**
- P1-1 Offer does not match the brief. Current services: Data Intelligence, AI, Digital Products & Platforms, Automation, Presentations & Reports, Consulting. Target: Dashboard Development, Data Analytics, AI Solutions, Automation Systems, Websites, MVP Development. Update `lib/defaults.ts` and the Supabase `services` rows (Supabase overrides defaults).
- P1-2 Home hero is a 5-slide auto-rotating carousel plus a blob-loaded video. The three-second message (what / who / why / how to start) is not stated in one place. Replace with a static hero: one headline, one sentence, two CTAs (WhatsApp / Start a project), a 3-step "how to start" strip.
- P1-3 Home intro copy ("Technology should do more than function...") is abstract. Replace with concrete outcomes per service.
- P1-4 No "Work / Demos" page. Add one (see Trust).

**Trust (no fake content)**
- Good: grep found no invented clients, testimonials, metrics or awards in the code. The Guruji system prompt also forbids inventing them.
- P1-5 "Who we support" under Industries reads like a client list. Rename to "Who we build for".
- P1-6 `about/founder-team.jpg` alt text describes a "Founder leading a discussion". (verify) Confirm it is a real photo of you; if it is stock or generated, label it or replace it. About page also has no named person; add your name, location and what you have actually built.
- P1-7 SDGVIEW appears as "Featured platform — coming soon". Keep honest labelling: "In development".

**Lead capture and abuse**
- P1-8 Rate limiting is an in-memory `Map`, which does nothing on Workers (each request may hit a fresh isolate). Use Cloudflare Turnstile (free) on the contact form and verify the token in `/api/contact`.
- P1-9 `ipOf()` reads `x-forwarded-for`; on Cloudflare use `cf-connecting-ip`.
- P1-10 Social links default to generic platform home pages (`linkedin.com/`, `x.com/`...). Hide each icon until its env var holds a real URL.
- P1-11 Public contact email defaults to `sdgviewads@gmail.com` (SDGVIEW-branded). Confirm that is the address you want on ShantanuWorks.

**Zero-cost compliance**
- P1-12 `ANTHROPIC_API_KEY` is a paid API. Leave it empty in production; Guruji then answers from the knowledge base. Do not mention AI-generated replies in the UI unless the key is set. `RESEND_API_KEY` is optional and has a free tier; leave empty unless needed.
- P1-13 `next/image` optimisation on Workers needs Cloudflare Images. To avoid any billing surface: pre-compress images to WebP/AVIF in the repo and set `images.unoptimized: true`.
- P1-14 Supabase and Cloudflare are free-tier only; keep service-role key out of the client (it is server-only today — good).

**Admin security**
- P1-15 Admin uses email + password. For a laptop-only, passkey-style gate at ₹0: put Cloudflare Access (free for up to 50 users, email one-time PIN) in front of `/admin/*` and enable Supabase TOTP MFA. Keep the existing server-side allow-list check.

**Design**
- P1-16 Too many accent colours: `btn-cyan`, `btn-pink`, `btn-amber`, `btn-green`, `btn-violet`, `theme-vivid`, five hero glow colours. Reduce to one primary, one neutral, one accent.

**Accessibility**
- P1-17 Hero auto-advances every 6 seconds with no visible pause control (WCAG 2.2.2). Removing the carousel (P1-2) fixes it.
- P1-18 Contrast and focus states not yet measured. Will run axe/Lighthouse after build.

**SEO**
- P1-19 Page-level `openGraph` overrides replace the layout's `openGraph` (type, siteName, url are lost). Add them back per page via a helper.
- P1-20 JSON-LD has only Organization and WebSite. Add `ProfessionalService` with `areaServed`, and `Service` entries.
- P1-21 Sitemap uses `new Date()` for every page; use real dates so crawlers are not told everything changes every build.
- P1-22 Target keywords are not in titles/H1s. Add naturally (dashboard development, data analytics, AI solutions, automation, website and MVP development, India).

## P2 — optional

- P2-1 `tsconfig` has `strict: false` and about 21 `: any`. Turn on `strict` after P0 is green.
- P2-2 Unused dependencies: `tsparticles` and `react-tsparticles` (no imports found). Remove. Dead component `components/Navbar.tsx` (not imported).
- P2-3 `AGENTS.md` and `tsconfig` (`.next/dev/types`) are leftovers from a Next 16 scaffold; delete the stale lines.
- P2-4 Language picker lists 15 languages; confirm page copy is actually translated, or reduce to the languages that are.
- P2-5 `README` and `.env.example` still mention Vercel in places (e.g. rate-limit comment); update to Cloudflare.

## Recommended order of work

1. Batch 1 (config only, no behaviour change): commit/stash, ignore v7, fix tsconfig, fix ESLint, drop unused deps, remove build ignore flags, `images.unoptimized`.
2. Batch 2: Next 15 + async APIs + OpenNext Cloudflare + `wrangler.jsonc` + GitHub Actions deploy.
3. Batch 3: contact flow (Turnstile, mailto/WhatsApp/FormSubmit fallback, `cf-connecting-ip`, keep-alive).
4. Batch 4: homepage, services, process, work/demos page, honest copy.
5. Batch 5: SEO, schema, sitemap, OG.
6. Batch 6: design tidy-up, accessibility, Lighthouse run and fixes.
7. Batch 7: admin hardening via Cloudflare Access + MFA; zero-cost verification.

## What the build already does well

Security headers and CSP are present; admin routes are re-checked server-side (`requireAdmin`); service-role client is `server-only`; RLS is enabled on every table; contact form has a honeypot and timing check; skip-to-content link exists; fonts use `next/font`; per-page canonicals are set; reduced-motion is respected by the carousel.
