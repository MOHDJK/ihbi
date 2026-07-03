
# IHBI Foundation — build plan

## 0. Scaffold swap (TanStack Start → Vite + react-router-dom)

Current project is TanStack Start (the source of the current build failure). Replace with the requested stack:

- Remove `src/routes/`, `src/router.tsx`, `src/start.ts`, `src/server.ts`, `src/routeTree.gen.ts`, TanStack route/start packages, the TanStack Vite plugin, the `@lovable.dev/vite-tanstack-config` preset.
- Add: `react-router-dom`, `framer-motion`, `react-hook-form`, `zod`, `@hookform/resolvers`, `@supabase/supabase-js` (already present).
- New entry: `index.html` + `src/main.tsx` mounting `<BrowserRouter>` → `<App />` with a nested `<Layout>` route (Navbar + `<Outlet />` + Footer + floating UPI button + delayed WhatsApp modal) wrapping all pages, plus a `*` 404 route.
- `vite.config.ts` reset to plain `@vitejs/plugin-react` + `@` alias to `src`.
- Keep Tailwind, shadcn/ui components (`src/components/ui/*` reused), `src/lib/utils.ts`, `src/hooks/use-mobile.tsx`.
- Switch Tailwind to v3 config with `tailwind.config.ts` mapping CSS variables from a rewritten `src/index.css`.

## 1. Design system

`src/index.css` + `tailwind.config.ts` theme tokens exactly as specified:
- Cream backgrounds `#faf8f2 / #f3efe4 / #e8e2d4`, ink `#2c2c2a`, primary forest `#1a4d3a` (hover `#0d3a28`), secondary `#2d6b52`, accent mint `#e8f5ef`, hairline mint border `#a3d9be`, muted-foreground `#6b6860`.
- Radii: `0.5rem` default, `0.75rem` for cards. No shadows, no gradients, 1px borders only.
- Fonts via `@fontsource/inter` (400/500) + `@fontsource/jetbrains-mono`, imported in `src/main.tsx`; headings weight 500, tracking `-0.015em`, leading `1.2`; body leading `1.7`; `font-mono` utility for reg./account/IFSC numbers.

## 2. Supabase wiring (standalone, already connected)

The project is already connected to a standalone Supabase project. `.env` already has `VITE_SUPABASE_URL` and a publishable key.
- `src/integrations/supabase/client.ts` — single `createClient()` reading `import.meta.env.VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` (alias the existing publishable key var, or read either).
- Schema delivered as one migration with all 7 tables, RLS, policies, and seed inserts exactly per spec (`contact_submissions`, `newsletter`, `donor_wall`, `donation_pledges`, `courses`, `course_enrollments`, `scholarship_applications`). Migration file is also committed under `supabase/migrations/` so `supabase db push` works locally.

## 3. Edge Functions (Deno, `supabase/functions/<name>/index.ts`)

All writes that touch PII or send email go through these — anon client only reads `courses` and `donor_wall`. Each function: CORS headers, zod validation, service-role Supabase client via `Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')`, Resend via `Deno.env.get('RESEND_API_KEY')` with `// TODO: set via supabase secrets set RESEND_API_KEY=...`.

1. `submit-contact` — insert + Resend notify both trustee emails (reply-to = submitter).
2. `subscribe-newsletter` — require email or whatsapp, insert.
3. `submit-donation-pledge` — insert + internal trustee notify + donor thank-you email.
4. `enroll-free` — re-check `is_active && fee=0 && seats_left>0`, insert, decrement `seats_left` atomically (RPC or transactional update with `seats_left > 0` predicate).
5. `apply-scholarship` — insert.

Client invokes via `supabase.functions.invoke('<name>', { body })`.

## 4. Global layout pieces

- `Navbar` — sticky, `backdrop-blur`, cream/80, seal logo placeholder (circle with monogram) + two-line wordmark, links About / Objectives / Programs / Alumni / Impact / Contact, primary "Donate now" → opens UPI dialog. Mobile: `Sheet` hamburger.
- `Footer` — dark forest bg, cream text, three columns + bottom bar exactly per spec; mono for reg./account/IFSC.
- `UpiDialog` — `Dialog` triggered by Donate buttons + floating bottom-right pill. Shows QR placeholder, UPI ID, account name, A/c + IFSC with copy-to-clipboard buttons, then "I've made a donation" pledge form (RHF + zod) → `submit-donation-pledge`.
- `WhatsappOptInModal` — delayed (~25s, once per session via `sessionStorage`), posts to `subscribe-newsletter`.
- `RegisteredDetailsBlock` — label/value table reused on About + Contact.
- `FadeIn` — `framer-motion` viewport scroll-reveal wrapper.

## 5. Routes & page content

`/` `/about` `/objectives` `/programs` `/programs/:slug` `/alumni` `/impact` `/contact` plus `*` → NotFound. All copy, stat numbers, testimonials, timeline entries, 18 objectives, 6 program cards, trustee names/phones, 4 impact captions, contact subjects list — verbatim from the brief. Impact gallery and trustee photos use neutral cream placeholder tiles for v1.

Per-page notes:
- **Programs detail**: same `PROGRAMS` array keyed by slug; long description, progress bar, beneficiaries, "Donate to this programme" → UPI dialog prefilled with program slug.
- **Alumni**: hand-written success-story cards + live `courses` list from Supabase with category filter; free courses (`fee=0`) show "Enroll" dialog → `enroll-free`; all courses show "Apply for scholarship" → `apply-scholarship`.
- **Contact**: form → `submit-contact`; right column "Reach us" card + WhatsApp button + embedded Google Maps `<iframe>` for the Virar address.
- **Home donor wall**: live `donor_wall` rows where `show_on_wall=true`.

## 6. SEO

Lightweight `<SEO>` component that sets `document.title` + meta description + OG tags per route (no react-helmet — just `useEffect`). Single H1 per page, semantic landmarks, alt text on every image.

## 7. Build order

1. Rip out TanStack scaffold, install deps, create `index.html` + `src/main.tsx` + `App.tsx` with router.
2. Tokens + Tailwind config + global CSS + fonts.
3. `Layout`, `Navbar`, `Footer`, `UpiDialog`, `WhatsappOptInModal`, `RegisteredDetailsBlock`, `FadeIn`, `SEO`, shared `ProgramCard` / `StatBar` / `TestimonialCard`.
4. Pages in order: Home → About → Objectives → Programs (list + detail) → Alumni → Impact → Contact → 404.
5. Supabase migration (7 tables + seeds).
6. Five Edge Functions + deploy. Leave a README note that you must run `supabase secrets set RESEND_API_KEY=...` against your own project before email sends will succeed.

## Open items you'll hand me later

- Real trust seal logo, UPI QR image, About hero photo, 6 trustee photos, 4 Impact field photos.
- `RESEND_API_KEY` set via `supabase secrets set` on your project.
- Final UPI VPA string (account name displayed is "Izharul Haque And Bibi Husan Bano Mission Foundation").
