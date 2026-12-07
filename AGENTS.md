# Open Bench — agent notes

## Stack

- TanStack Start (SPA mode) + React + Vite + Tailwind v4
- The homepage is static copy in `src/lib/` (`home-copy`, `city`, `milestones`, `benefits`, `partners`). Routes do not query Supabase.
- `src/integrations/supabase/client.ts` is a lazy client. The first property access throws if `VITE_SUPABASE_URL` or `VITE_SUPABASE_PUBLISHABLE_KEY` is missing. Do not import it from the current routes unless those variables are set.
- GitHub Pages is supposed to serve the `gh-pages` branch. As of 2026-12-07 that branch is still the 2026-11-25 ledger build, because `.github/workflows/deploy-pages.yml` force-pushes and the `gh-pages` ruleset rejects force-pushes. See the README.

## Do

- Keep the Pages build client-side. `src/server.ts` is for local `vite dev` only.
- Edit user-facing copy in `src/lib/`, and keep `bun run test` (Vitest) passing.
- Install with Bun (`bun install --frozen-lockfile`). The workflow pins Bun 1.4.5. There is no npm lockfile.
- Put secrets in GitHub Actions secrets or a local `.env`. Never commit `.env`.
- Prefer `@/` imports and file-based routes under `src/routes/`.

## Don't

- Add a public ledger, space voting, or crowdfunding CTA on the homepage. Milestone title and description text must not match gofundme, crowdfund, ledger, suggest, vote, garage, or shed.
- Treat the root meta description in `__root.tsx` (`donation-funded`) as the homepage description. Prerendered `/` uses `homeCopy`.
- Reintroduce Lovable packages, `.lovable/`, or a Cloudflare Worker-only deploy path unless asked.
- Force-push or rewrite published history on the default branch.
- Add marketplace Actions to `.github/workflows/deploy-pages.yml`. The org allows actions owned by `the-adub-squeeze` only. This workflow is shell-only on purpose.
