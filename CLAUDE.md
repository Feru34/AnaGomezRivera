# CLAUDE.md

@AGENTS.md

## What this is

Personal website of Ana María Gómez Rivera (final-year law student, Universidad de los Andes).
Next.js 16 (App Router, Turbopack) + TypeScript + Tailwind CSS v4, 3-language i18n (es/en/fr),
light/dark via `next-themes`, fully static (SSG). The technical skeleton was copied from
`~/Documents/feliperueda` (Felipe's site); the design is its own.

## Commands

- `npm run dev -- -p 3211` — dev server (3000 is taken by finidian-api, 3210 by Felipe's site)
- `npm run build` — production build; also the full type check
- `npm run lint` — ESLint

## Architecture

- **i18n is hand-rolled.** Routes under `src/app/[locale]/`; `src/proxy.ts` redirects `/` by
  `Accept-Language`. `es.json` is the schema for `Dictionary`: keep `es/en/fr.json` structurally identical.
- **Content split:** language-independent facts (email, LinkedIn, file paths, image sizes) in
  `src/content/profile.ts`; every visible string in the dictionaries. `profile.linkedin` is empty
  until confirmed, and the LinkedIn button is hidden while it is empty.
- **Certifications:** the first dictionary item (tax law diploma) is the one shown with the scanned
  certificate (`certificateImage`). Keep it first. The ID number on the scan is covered on purpose.
- **Design tokens** live in `src/app/globals.css` (`@theme`): noche, marino, oro, oro-claro,
  oro-oscuro (gold text on light, for contrast), papel, tinta, niebla, bruma. Fonts: Marcellus (display)
  and Public Sans (text). Style both modes on every element.
- **Motion:** the only entrance animation is the hero line art (`src/components/ui/line-art.tsx`),
  drawn once via `pathLength=1` + `stroke-dashoffset`; it respects `prefers-reduced-motion`.
  Don't add per-section fade-ins.
- **CV:** `public/assets/docs/cv-ana-maria-gomez-rivera.pdf`, generated from
  `~/Documents/Ana Linkedin/cv/cv-ana-maria-gomez.html`.
- **Domain:** `SITE_URL` in `src/lib/site.ts` (placeholder until the domain is bought).
