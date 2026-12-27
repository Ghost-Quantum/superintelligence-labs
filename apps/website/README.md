# Superintelligence Labs — Website

Production static landing page. Zero build step, zero dependencies,
no secrets, no analytics, no cookies. Demo data is labeled as
simulation; test/risk-check numbers are the real repo values
(177 tests passing offline, 18 structured risk checks).

## Run locally

```bash
cd apps/website
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy

Any static host. Vercel: import the repo, set Root Directory to
`apps/website`, framework preset "Other", no build command.
`vercel.json` adds security headers. Deployment itself is a
founder-gated publish step.

## Structure

- `index.html` — semantic sections, SEO + Open Graph metadata
- `styles.css` — design system (#0b0f14 / #00d9ff, Inter + JetBrains Mono)
- `app.js` — mobile nav, counters, sparklines, canvas globe,
  gate simulation, architecture explorer, validated contact form
  (opens mail client, stores nothing)
