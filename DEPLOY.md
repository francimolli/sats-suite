# Deploy

Sats Suite is a static SPA (Vite + React, client-side routing). Any static host
works, but deep links (`/dashboard`, `/academy/backup-seed`, `/verify`) require a
**catch-all rewrite to `index.html`** — the configs below handle that.

```bash
npm install
npm run build     # outputs to dist/ (also writes dist/404.html for SPA fallback)
```

## Option A — Vercel (recommended, zero-config)
`vercel.json` is included (rewrites all routes to `index.html`).
1. Import the repo on vercel.com.
2. Framework preset: **Vite**. Build: `npm run build`. Output: `dist`.
3. Deploy.

## Option B — Netlify
`netlify.toml` and `public/_redirects` are included (SPA fallback).
1. New site from Git on netlify.com.
2. Build: `npm run build`. Publish directory: `dist`.
3. Deploy.

## Option C — GitHub Pages
Static, no server rewrites — the included `postbuild` step copies
`index.html` → `404.html` so deep links fall back correctly.
- **Custom domain or user/org page** (served at root): just publish `dist/`. Works as-is.
- **Project page** (`user.github.io/REPO/`, served under a sub-path): also set the
  base path, or routing will break:
  - `vite build --base=/REPO/`
  - add `basename="/REPO"` to `<BrowserRouter>` in `src/main.tsx`.
  To avoid this, prefer a custom domain or Vercel/Netlify.

## After deploy — set the real domain

Open Graph previews need the production URL:

1. In `index.html`, make the image absolute (and add `og:url`):
   ```html
   <meta property="og:url" content="https://your-domain.tld/" />
   <meta property="og:image" content="https://your-domain.tld/og.png" />
   <meta name="twitter:image" content="https://your-domain.tld/og.png" />
   ```
2. In `src/pages/Verify.tsx`, set `REPO_URL` to the real repository.
3. Regenerate the OG image anytime with `npm run og`.

Validate the preview with the Open Graph / Twitter Card debuggers before sharing.
