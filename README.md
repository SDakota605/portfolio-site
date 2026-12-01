# portfolio-site

Source for Blake Reimnitz's portfolio: automation, data engineering and AI projects, plus resume and consulting pages.

Built with [Astro](https://astro.build) as a fully static site and deployed on Cloudflare Workers as static assets. The look ("Blueprint Console") is a navy drafting grid with Inter Tight and JetBrains Mono, an ember accent and terminal touches.

## Run it locally

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serves dist/
```

Requires Node 22 or newer.

## Where things live

| What | File |
|---|---|
| Name, email, links, booking link, starting price | `src/data/site.ts` |
| Experience timeline, skills, certifications | `src/data/site.ts` |
| Projects (one Markdown file each) | `src/content/projects/*.md` |
| Project fields and allowed values | `src/content.config.ts` |
| Colors, type, shared styles | `src/styles/global.css` |
| Header, footer, page shell | `src/layouts/Base.astro` |
| Pages | `src/pages/` |
| Images, favicon, resume PDF | `public/` |

## Add or update a project

Create `src/content/projects/<slug>.md`:

```md
---
title: My new project
area: Data engineering          # label on the card
path: ~/projects/my-new-project # terminal-style path on the card
tags: [data]                    # any of: ai, automation, data, infra
status: In progress             # Shipped | In progress | Planned
featured: false                 # true = Home "Featured work" (keep it to 3)
order: 11                       # lower shows first
blurb: One or two sentences on what it does.
shows: what it demonstrates to a hiring manager
stack: Python · Postgres · ...
repo: https://github.com/SDakota605/my-new-project  # optional
pending: "[Write-up coming]"    # optional, shown when there is no link
shot: DASHBOARD · AT LAUNCH     # optional, screenshot placeholder label
caseStudy: false                # true = the Markdown body below becomes /projects/<slug>
---
```

The Home page, the Projects page, its filters and the terminal panel all update from these files. To rotate the featured set, move `featured: true` between projects.

## Deploy (Cloudflare Workers, static assets)

The site deploys as a Worker that serves the built `dist/` folder (`wrangler.jsonc`). That is Cloudflare's recommended path for new static sites; Pages is now its legacy option.

1. Cloudflare dashboard → **Workers & Pages** → **Create application** → **Connect GitHub**, then pick this repo.
2. Build command `npm run build`; deploy command `npx wrangler deploy`.
3. Deploy. Every push to `main` builds and redeploys automatically.
4. Custom domain: Worker → **Settings** → **Domains & Routes** → add the domain. If it's registered at Cloudflare, DNS is set up for you. Then update `site` in `astro.config.mjs` and the sitemap line in `public/robots.txt`.

To deploy by hand: `npm run build && npx wrangler deploy`.

## To do before launch

- [x] `public/resume.pdf` (web copy without phone number; every resume button links here)
- [x] One result line per role in `experience` (`src/data/site.ts`)
- [ ] `bookingLink` and `startingPrice` in `src/data/site.ts`
- [ ] Real screenshots in place of the `[… AT LAUNCH]` placeholders
- [ ] Interest photos and the two `[One line …]` placeholders on the About page
- [x] Custom domain blakereimnitz.com (and www) attached to the Worker
