# Olanipekun Obaloluwa — Portfolio

A personal portfolio for **Olanipekun Obaloluwa**, full-stack developer and Computer
Science student. Editorial, single-page design built with React, TypeScript, Vite,
Tailwind CSS and Framer Motion.

## Stack

- **Vite 7** + **React 19** + **TypeScript**
- **Tailwind CSS v3** for styling
- **Framer Motion** for restrained, in-view motion
- **lucide-react** for icons

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run build    # type-checks, then builds to /dist
npm run preview  # preview the production build locally
```

## Project structure

```
src/
  data/site.ts        All content: copy, projects, skills, contact links
  components/         Navbar, Reveal (motion helpers)
  sections/           Hero, About, Work, Stack, Contact, Footer
  lib/                cn() helper, shared easing
public/
  images/             Portrait
  favicon.svg
  _redirects          SPA fallback for Cloudflare Pages
  _headers            Caching + security headers for Cloudflare Pages
```

### Editing content

Everything human-facing lives in [`src/data/site.ts`](src/data/site.ts) — update copy,
projects, the tech stack, and contact links there without touching layout code.

To swap the portrait, replace `public/images/hero-profile.jpg` (keep the name) or point
`person.portrait` at a new file.

To add a real project screenshot, drop an image in `public/images/` and set the
`image` field on that project in `src/data/site.ts`; a designed placeholder plate is
shown automatically when no image is set.

## Deploying to Cloudflare Pages

This site is a static build (output in `dist/`) and is configured for **Cloudflare
Pages** — no Vercel config is used.

### Option A — Git integration (recommended)

1. Push this project to a GitHub/GitLab repository.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repo and use these build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. Every push to the production branch redeploys automatically.

### Option B — Cloudflare Workers (Static Assets) via Wrangler

The included [`wrangler.toml`](wrangler.toml) uses Workers **Static Assets** (`[assets]`
→ `./dist`), so the site deploys as an assets-only Worker:

```bash
npm run build          # produces dist/
npx wrangler deploy    # uploads dist/ to Cloudflare
```

If you connected the repo through **Workers Builds** (dashboard), set:

- **Build command:** `npm run build`  ← required so `dist/` exists
- **Deploy command:** `npx wrangler deploy`
- **Root directory:** `/`

### Notes for Cloudflare

- `public/_redirects` serves `index.html` for any path (safe for this single-page site).
- `public/_headers` long-caches fingerprinted assets under `/assets/*` and adds basic
  security headers.
- Vite is configured with `base: './'`, so assets resolve correctly on any Pages domain
  or custom domain.
- No server-side runtime is required — this is fully static and runs on Cloudflare's
  edge as-is.

## License

© Olanipekun Obaloluwa. All rights reserved.
