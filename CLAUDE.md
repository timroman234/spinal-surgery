# Spinal Surgery México — Project Guide

## What this is

Marketing website for spinalsurgerymexico.com — Dr. Mario Salmon's neurosurgical practice in San Miguel de Allende, Mexico. Target audience: U.S. and Canadian patients seeking spinal surgery at roughly 1/3 the cost of home.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** — config is CSS-only via `@theme {}` in `globals.css`, not `tailwind.config.ts`
- **Fonts:** Archivo (headings) + Source Sans 3 (body) via `next/font/google`
- **Hosting:** Vercel — deploys automatically on push to `main`
- **Repo:** https://github.com/timroman234/spinal-surgery

## Dev commands

```bash
npm run dev      # localhost:3000
npm run build    # production build
npx tsc --noEmit # type check only
```

## Design system

All design tokens live in `src/app/globals.css` inside `@theme {}`:

| Token | Value | Usage |
|-------|-------|-------|
| `navy` | `#0a2440` | Header, nav, dark sections |
| `deep-navy` | `#06182b` | Footer, stats strip |
| `cyan` | `#19a3d6` | Primary CTA, active nav, accents |
| `blue-accent` | `#1c6fb3` | Eyebrows on light sections |
| `red` | `#c4362e` | Video play button |
| `ink` | `#16242f` | Headings on light backgrounds |
| `body` | `#46586a` | Body text |
| `section-bg` | `#f3f6f9` | Alternating light sections |

**Fonts:** `font-heading` = Archivo, `font-sans` = Source Sans 3 (applied globally in `globals.css` — do not set `color` on heading elements globally, it overrides `text-white` in dark sections).

**Responsive breakpoints** are mobile-first. Always write smallest → largest:
```tsx
// ✅ correct
className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
// ❌ wrong — md: overrides at desktop too
className="grid-cols-4 md:grid-cols-2"
```

## Project structure

```
src/
  app/
    layout.tsx               # fonts, Header, Footer, root metadata
    globals.css              # Tailwind @theme tokens + global resets
    page.tsx                 # homepage — sequences all 9 sections
    [route]/page.tsx         # stub pages (consultant, surgeon, etc.)
  components/
    layout/
      Header.tsx             # 'use client' — sticky nav, mobile drawer
      Footer.tsx
    ui/
      Button.tsx             # variant: primary | secondary | outline | outline-dark
      Container.tsx          # max-width wrapper (wide=1128px, default=680px)
      SectionEyebrow.tsx     # uppercase label above headings
      CheckList.tsx          # ✓ checklist with blue-accent ticks
      ProcedureCard.tsx      # bordered card for procedure listings
    video/
      VideoCard.tsx          # 'use client' — YouTube facade (see below)
      VideoGrid.tsx          # responsive 3-col grid
    sections/                # one file per homepage section
  data/
    videos.ts                # video entries (id | null for placeholders)
    procedures.ts            # procedure card data
```

## YouTube facade (critical)

`VideoCard` is the core performance feature. **No iframes load on page load.**

- Shows `img.youtube.com/vi/{id}/maxresdefault.jpg` with `loading="lazy"`
- On `onerror`, falls back to `hqdefault.jpg` using a `data-fb` attribute flag (prevents loop)
- Red 56px play button overlay always visible
- On click → `setLoaded(true)` → replaces with `<iframe autoplay=1>`
- Cards with `id: null` show a striped navy placeholder instead of a thumbnail

Adding a real video: set its `id` in `src/data/videos.ts`. The facade handles the rest.

## Homepage sections (in order)

1. `HeroSection` — radial gradient, 2-col grid, spine X-ray image
2. `StatsStrip` — dark navy, 4-col stats
3. `TestimonialsSection` — 2 rows × 3 video cards
4. `DrSalmonSection` — dark navy, portrait + credentials
5. `CostDifferenceSection` — CSS bar chart (no charting library)
6. `SpaSection` — spa room image + checklist
7. `ProceduresSection` — 4-col card grid
8. `ConciergeSection` — San Miguel photo with floating pill
9. `ConsultationCTA` — centered dark navy, phone + email CTAs

## Key contacts (hardcoded in components)

- **Phone:** 1-772-419-8061
- **Email:** gregorypope@spinalsurgerymexico.com
- **Consultant:** Gregory Pope

## Assets

All images live in `public/images/`. Source originals are in `design/assets/` (gitignored). `next/image` handles optimization automatically; YouTube thumbnails use a plain `<img>` tag so `onError` works without Next.js domain restrictions.

## Routes

| Route | Status |
|-------|--------|
| `/` | Complete — full homepage |
| `/videos` | Complete — full VideoGrid with all 6 cards |
| `/consultant` `/surgeon` `/hospitals` `/recovery` `/blog` `/about` `/contact` | Stub — header/footer only, content TBD |
