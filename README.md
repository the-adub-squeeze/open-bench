# Open Bench

A free community makerspace in Colorado Springs, built by an LLC partnering with a mission-aligned 501(c)(3) — not crowdfunding.

`main` renders that partnership homepage. The GitHub Pages site does not. See [Publish is blocked](#publish-is-blocked).

## Homepage

`src/routes/index.tsx` is the only page. It renders, in order:

1. Poster and milestones — `src/components/milestones.tsx`, data in `src/lib/milestones.ts`
2. Partnership benefits — `src/lib/benefits.ts`
3. Outreach list — `src/lib/partners.ts`
4. "Once the doors open" — the four cards are inline in `index.tsx`

Shared strings are `src/lib/home-copy.ts`. City labels are `src/lib/city.ts`: `CITY` is `Colorado Springs, Colorado`, `CITY_SHORT` is `Colorado Springs`. The same product status is summarized in `roadmap.md`.

### Where to edit

| Change | File | What the tests lock |
| --- | --- | --- |
| Milestone steps | `src/lib/milestones.ts` | Ids stay `site-live`, `partner-outreach`, `llc-nonprofit-terms`, `shared-shop`, `doors-open`, in that order. Only `partner-outreach` is `current`. Statuses run done, then current, then upcoming. Titles and descriptions must not match `/gofundme\|crowdfund\|ledger\|suggest\|vote\|garage\|shed/`. |
| Titles, hero, footer, CTAs | `src/lib/home-copy.ts` | Title and description include `Colorado Springs, Colorado`. Hero and footer say not crowdfunding. Description mentions a 501(c)(3) partnership. There must be no `gofundmeLabel`, `ledgerLabel`, or `suggestLabel`. CTAs stay `See mutual benefits` and `View 501(c)(3) list`. |
| City label | `src/lib/city.ts` | `CITY` is `Colorado Springs, Colorado`. `CITY_SHORT` is `Colorado Springs`. |
| Benefit cards | `src/lib/benefits.ts` | Include sides `llc`, `nonprofit`, and `both`, and scopes `federal` and `colorado`. Every `sourceUrl` starts with `http`. `BENEFITS_DISCLAIMER` matches `/not tax/`. |
| Nonprofit list | `src/lib/partners.ts` | At least 8 orgs. Every `outreach` is `not_contacted`. Every `website` starts with `http`. Every `city` matches `/Colorado Springs\|Green Mountain/i`. |

`BENEFITS_DISCLAIMER` is printed under the benefit cards. It is an educational summary for outreach conversations, not tax, legal, or accounting advice.

A `bun run build` with `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, and `VITE_SUPABASE_PROJECT_ID` unset prerenders `/` with:

- Title: `Open Bench — free community makerspace partnerships in Colorado Springs, Colorado`
- Description: `Open Bench is an LLC building a free community makerspace in Colorado Springs, Colorado by partnering with mission-aligned 501(c)(3) organizations — not crowdfunding.`

## Local development

The deploy workflow installs Bun 1.4.5 and installs from `bun.lock`. There is no `package-lock.json`.

```sh
bun install --frozen-lockfile
bun run dev
```

`vite.config.ts` listens on port 3000 and sets `base` from `PAGES_BASE`, default `/open-bench/`. Open `http://localhost:3000/open-bench/`. A request to `http://localhost:3000/` does not load the app.

Current routes do not read Supabase, so this dev server does not need a `.env`.

```sh
bun run build
bun run preview
bun run test
bun run lint
```

`bun run build` is `vite build` plus `scripts/prepare-pages.mjs`. That script copies `dist/client/index.html` to `dist/client/404.html` and writes `dist/client/.nojekyll`. GitHub Pages has no SPA rewrite, so `404.html` is what boots the client router on a refresh. `.nojekyll` keeps underscore asset paths from being dropped.

| Script | What it does |
| --- | --- |
| `bun run dev` | Vite dev server on port 3000 |
| `bun run build` | Static SPA in `dist/client`, plus `404.html` and `.nojekyll` |
| `bun run preview` | Preview the production build |
| `bun run test` | Vitest |
| `bun run lint` | ESLint |

## GitHub Pages

Workflow: `.github/workflows/deploy-pages.yml`, on push to `main` and `workflow_dispatch`.

The job uses shell steps only. This org rejects actions that `the-adub-squeeze` does not own, so do not add `actions/*` or other marketplace actions. The job installs Bun 1.4.5, builds with `PAGES_BASE=/open-bench/`, checks that `dist/client/index.html`, `404.html`, and `.nojekyll` exist and that `index.html` references `assets/`, then publishes `dist/client` as a new orphan commit on `gh-pages` via `git push --force`.

Pages → Build and deployment → Source must be **Deploy from a branch**, branch `gh-pages`, folder `/ (root)`. The project URL is `https://the-adub-squeeze.github.io/open-bench/`.

If that URL renders this README as a web page, Pages is still building `main` with Jekyll. Point Source at `gh-pages` and re-run the workflow.

### Publish is blocked

The production build on `main` succeeds. Publishing it does not.

On 2026-12-02, [Actions run 46964312797](https://github.com/the-adub-squeeze/open-bench/actions/runs/46964312797) for commit `c3aa82f` (the partnership homepage) compiled the SPA, passed the shell check, and failed on the push:

```
GH013: Repository rule violations found for refs/heads/gh-pages.
Cannot force-push to this branch
```

The job creates that commit with `git init` in an empty directory, so the update cannot be a fast-forward. The ruleset on `gh-pages` rejects the force-push: https://github.com/the-adub-squeeze/open-bench/rules?ref=refs/heads/gh-pages

Re-running the workflow will build again and fail at the same push until an admin allows the Actions token to force-push `gh-pages`, or the workflow is changed so the update is one the rule allows.

What is actually served was checked on 2026-12-07. `https://the-adub-squeeze.github.io/open-bench/` was last modified 2026-11-25, from the last successful publish [run 45690436312](https://github.com/the-adub-squeeze/open-bench/actions/runs/45690436312) (commit `91593ddb`). That document head is still:

- Title: `Open Bench — a free makerspace, funded in the open`
- Description: `Donate toward a free community makerspace. Every dollar is logged on a public ledger, and the community picks the building.`

`main` no longer has that page.

The workflow still passes `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, and `VITE_SUPABASE_PROJECT_ID` from Actions Variables, falling back to Secrets. The homepage build does not need them.

## Supabase

`@supabase/supabase-js` is still installed. `src/integrations/supabase/client.ts` exports `supabase` as a lazy proxy. The first property access throws if `VITE_SUPABASE_URL` or `VITE_SUPABASE_PUBLISHABLE_KEY` is missing (`Missing Supabase environment variable(s): ...`).

Nothing under `src/routes/` imports that client. `src/start.ts` registers `attachSupabaseAuth` as function middleware. That middleware calls `supabase.auth.getSession()` when a server function runs in the browser. Pages ships the SPA shell only (`spa.prerender` in `vite.config.ts`, output `/index.html`, `crawlLinks: false`). `src/server.ts` exists for local `vite dev` and is not the Pages artifact.

`drizzle/schema.ts` is an empty generated stub. `.env.example` still names the `VITE_SUPABASE_*` variables. Copy it to `.env` only when you are about to use the client. Do not commit `.env`.

## Pitfalls

- **Pages shows the November ledger site.** The December 2 force-push was rejected. The live HTML is the 2026-11-25 artifact, not a stale copy of `main`.
- **Wrong local URL.** The Vite base is `/open-bench/`.
- **Old root description.** `src/routes/__root.tsx` still sets a default meta description of `A free, donation-funded community makerspace.` The prerendered `index.html` for `/` uses `homeCopy` instead, so that sentence is not in the built document head. It is still in the root route module.
- **Using `supabase` with no env.** The proxy throws on first use.
- **Marking a nonprofit as contacted.** `outreach` is the literal type `"not_contacted"`, and `partners.test.ts` requires every row to stay that way. A real status change has to update the type and the test together.
- **Marketplace actions in the deploy workflow.** The org policy rejects them. Keep the shell-only job.

## Stack

TanStack Start in SPA mode, React, Vite, Tailwind v4, Vitest. Routes are files in `src/routes/`. Conventions are in `src/routes/README.md`. `src/routeTree.gen.ts` is generated; do not edit it by hand. `src/router.tsx` sets `basepath` from `import.meta.env.BASE_URL` with the trailing slash removed.
