# Architecture

How this site is put together and why. Read this before changing structure. For how to write code in it, see
[codingguidelines.md](./codingguidelines.md). For the security model, see [../SECURITY.md](../SECURITY.md).

## At a glance

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack), React 18.3, TypeScript (strict) |
| Styling | Tailwind CSS 3 driven by CSS variables, Framer Motion for motion |
| Content | Typed TypeScript modules in `src/lib/`. No database, no CMS |
| Rendering | Statically generated where possible. Interactive pieces are client components |
| Hosting | Vercel, production domain `talhaatif.tech` |
| Analytics | Vercel Analytics and PostHog (proxied through `/ingest`) |
| Package manager | pnpm 10 with install scripts disabled |

The site is a content site. Almost every change is "add or edit typed data", so the data shape matters more than the
components.

## Routes

The design is called "The Engineering Record": three kinds of content (work, writing, decisions) and two pages about the
author. Light theme by default, dark behind a switch.

| Route | File | Notes |
|---|---|---|
| `/` | `src/app/page.tsx` | Short introduction, then writing beside the newsletter box, the biggest results, decisions, work, projects, what I am doing now, and contact |
| `/work`, `/work/[slug]` | `src/app/work/` | Case studies from `src/lib/work/` |
| `/decisions`, `/decisions/[id]` | `src/app/decisions/` | Decision records from `src/lib/decisions/` |
| `/writing`, `/writing/[slug]`, `/writing/topic/[topic]` | `src/app/writing/` | Articles from `src/lib/articles/`, topics in `src/lib/writing.ts` |
| `/writing/[slug]/og`, `/writing/feed.xml` | `src/app/writing/` | Share image and RSS |
| `/about`, `/about/experience`, `/about/open-source` | `src/app/about/` | Jobs in `src/lib/experience.ts` |
| `/contact` | `src/app/contact/` | Three intents, one form |
| `/r/[slug]` | `src/app/r/[slug]/page.tsx` | Unlisted outreach pages (`noindex`), data in `src/lib/outreach/` |
| `/api/contact` | `src/app/api/contact/route.ts` | Sends mail through Nodemailer using `SMTP_*` env vars |
| `/llms.txt`, `/sitemap.xml`, `/robots.txt` | `src/app/` | Built from the same data |

Old `/projects/*`, `/writing/*` and `/open-source` links redirect in `next.config.js`.

## Data model

Content lives in code so it is type-checked and reviewed like code.

```
src/lib/
  work/          one case study per file (what the work pages show)
  decisions/     decision records (DR-001 and up)
  articles/      one file per article + types + index
  writing.ts     plain topic names for articles and what they link to
  experience.ts  jobs, education, awards
  capabilities.ts  "What I do" and the AI work on the home page
  impact.ts      countries, companies, business impact and people skills
  evidence.ts    the Measured / Shipped / Design goal labels
  projects/      older long project data; still used for outreach cards and the Intimec layer table
  outreach/      one file per company page
  opensource/    merged pull requests
  search.ts      builds the search index at build time
  now.ts         what I am doing at the moment, shown on the home page
  site.ts, seo.ts
```

- **Every number carries a label** (`evidence.ts`). Use "measured" only when there is a before and after with a method.
  Add the method to the "How I measure" table on `/about`.
- **A new case study** is a file in `src/lib/work/` plus a line in `index.ts`.
- **A new decision** is one object in `src/lib/decisions/`. The last option in `options` is the chosen one.
- **Articles** are typed block lists (`h2`, `h3`, `p`, `ul`, `ol`, `code`, `callout`, `jargon`, `diagram`, `figure`, `image`, `simulation`,
  `table`, `metrics`). `ArticleBody` renders them and `Inline` handles `code`, **bold** and links.
- **Legacy.** `src/lib/projects.ts` is not imported. Do not edit it.

## UI structure

```
src/components/
  site/        header, search, shared pieces (Section, PageHead, Evidence), lists, system map, contact panel
  articles/    article body, writing browser, contents list, reading progress, copy button, summarize with AI,
               event diagrams (SVG) and the order flow simulation used by the event-driven article
  outreach/    OutreachTemplate
  FeedLatencyDemo.tsx  interactive feed replay on the Cunocovo case study
```

- Design tokens (paper, ink, rule, signal, amber) and component classes (`.wrap`, `.split`, `.sec`, `.card`, `.ev`,
  `.btn`) are in `globals.css`. Fonts are Newsreader, IBM Plex Sans and IBM Plex Mono through `next/font`.
- Light is the default. A saved dark choice is applied before paint by a small script in `layout.tsx`.
- Search and the mobile menu use the native `dialog` element (focus trap and Escape come with it).

## Client-side behaviours worth knowing

- **Writing browser** syncs search, topic and sort to the URL with `history.replaceState`, restoring them after
  hydration so a filtered view can be shared.
- **Reading progress** listens to scroll events directly (no `requestAnimationFrame` throttle, so it also updates in
  background panes).
- **Feed latency demo** is timed with `setInterval` and `performance.now()` (wall clock), so a throttled tab still ends on
  the correct value. It respects `prefers-reduced-motion`.

## Build, security and delivery pipeline

```
developer machine                      GitHub                         Vercel
-----------------                      ------                         ------
pre-commit: tripwire, ClamAV, audit -> push -> Actions "security" -----> build gate
pre-push:   tripwire, ClamAV (all)                 |                       (tripwire runs first)
                                                   +- tripwire (tree + every branch tip)
                                                   +- ClamAV (tree + installed deps)
                                                   +- Gitleaks (secrets, full history)
                                                   +- OSV-Scanner + pnpm audit
                                                   +- Semgrep
                                                   +- lint + build (no install scripts)
                                                   +- security-gate (single required check)
```

- `pnpm dev` and `pnpm build` run `scripts/security/check-repo.mjs` first, so a poisoned commit fails before it can run
  or deploy.
- Dependencies install with `--ignore-scripts`. Only `sharp`, `core-js` and `unrs-resolver` may run build scripts.
- `.npmrc` refuses packages published in the last three days.
- Every GitHub Action is pinned to a full commit SHA. Dependabot proposes updates.
- Accepted advisories live in `osv-scanner.toml` and `package.json` (`pnpm.auditConfig`), each with a reason and an
  expiry. Remove them when a fixed version exists.

## Environment

| Variable | Used by | Notes |
|---|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | `/api/contact` | Set in Vercel. Never commit |
| `KIT_API_KEY`, `KIT_FORM_ID` | `/api/subscribe` | Newsletter sign ups go to a Kit form. Set in Vercel, never commit. With neither set, the form only works as a preview in development |
| PostHog keys | `instrumentation-client.ts`, `posthog-server.ts` | Public project key is expected in the client |

Secrets belong in Vercel project settings, never in the repo. Gitleaks scans full history in CI.

## Known gaps

- Branch protection cannot be enabled while the repo is private on a free plan. `scripts/security/enable-branch-protection.sh`
  is ready for when that changes.
  Canonical URLs, the sitemap and the RSS feed use it. Decide which host is canonical before changing it.
- `src/lib/projects.ts` is dead code kept for now.

## Search engines

- `SITE_URL` is `https://www.talhaatif.tech`. Every canonical address, sitemap entry and share card is built from it.
- Give each new page its metadata with `pageMeta` from `src/lib/seo.ts`. The root layout sets no canonical on purpose,
  so a page can never inherit the home page's address by mistake.
- Structured data: Person and WebSite in the layout, ProfilePage on About, TechArticle on articles, and breadcrumbs on
  case studies, decisions and articles.
- The default share image is `public/covers/home.jpg`. Each article has its own cover in `public/covers/`, set with `cover` in the article file. Articles without a cover fall back to the generated `/writing/[slug]/og` image.
