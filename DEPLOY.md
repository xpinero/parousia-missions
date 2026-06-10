# Deploying Parousia Mission

## Quick start (local)

The app lives in the `parousia-missions/` subfolder. From there:

```bash
cd parousia-missions
npm install
npm run dev
```

Or from the workspace root:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to `/en`.

If port 3000 shows the wrong site, stop other dev servers (`lsof -i :3000`) and restart.

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_DONATE_URL` | External donation link (PayPal, GoFundMe, etc.) |
| `NEXT_PUBLIC_FORMSPREE_ID` | Formspree form ID for the contact form |

## Deploy to Vercel

1. Push the repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo
3. Set the root directory to `parousia-missions` if the repo contains the parent folder
4. Add environment variables in Vercel project settings
5. Deploy

## Custom domain (parousiamission.org)

1. In Vercel → Project → **Settings** → **Domains**, add `parousiamission.org` and `www.parousiamission.org`
2. At your domain registrar, update DNS:

   | Type | Name | Value |
   |------|------|-------|
   | A | `@` | `76.76.21.21` |
   | CNAME | `www` | `cname.vercel-dns.com` |

3. Wait for DNS propagation (up to 48 hours, usually minutes)
4. Vercel will provision HTTPS automatically

## Adding news posts

Create a markdown file in `content/news/{locale}/your-slug.md`:

```markdown
---
title: "Your Post Title"
date: "2025-01-15"
excerpt: "A short summary for the listing page."
---

Your post content here. Supports **markdown**.
```

Add the same slug in both `en/` and `am/` folders for bilingual posts.

## Adding a new language

1. Add the locale to `i18n/routing.ts`
2. Create `messages/{locale}.json`
3. Add news content in `content/news/{locale}/`
