# Project Roadmap

Source-verified against `main` (`5fb934c`) and local working tree on 2026-12-19. Detailed historical plans live in `docs/design/redesign-plan.md`, `docs/design/glass-plan.md`, and `docs/brand/chesen-dev-uygulama-plani.md`.

## Completed (verified in `main` at `5fb934c`)
- Static Next.js 16 export pipeline to GitHub Pages (`.github/workflows/nextjs.yml`, `next.config.ts`).
- Liquid Glass interactive navigation, command palette (`⌘K`/`Ctrl+K`), theme toggle, toast notifications, and Hallmark accessibility/motion baseline (PRs #22–#26).
- Generated metadata suite: `favicon.ico`, `icon.svg`, `opengraph-image`, `robots.txt`, `sitemap.xml`, Person JSON-LD, and synced `theme-color` meta.
- Responsive dark (`ember`) and light (`daylight`) contour backdrop themes with separate desktop and mobile portrait WebP assets (PR #32).

## In review (local uncommitted changes — awaiting owner approval)
- Neutral public asset and CSS token renaming (`backdrop-*.webp`, `mountain-panorama*.svg`, `--backdrop-image`, `--backdrop-opacity`), verified byte-identical for WebPs and geometry-identical for SVGs.
- Public copy/doc privacy sanitization (`content/site.ts`, `app/tokens.css`, `app/globals.css`, `docs/brand/*`) and removal of username-containing local Windows paths (`docs/design/claude-code-next.md`, `docs/design/redesign-plan.md`).
- Isolated default Turbopack build (`8/8` static pages, 8 `.woff2` fonts), `tsc --noEmit` (0 errors), `npm run lint` (0 new errors), and 6-viewport × 2-theme Edge browser verification.
- Project memory baseline (`GEMINI.md`, `HANDOFF.md`, `DECISIONS.md`, `ROADMAP.md`).

## Open / Pending owner decisions
1. **Publication workflow:** Decide whether to commit local changes onto a new feature branch + PR (recommended by `AGENTS.md`) rather than pushing directly to `main`, since `main` triggers immediate GitHub Pages deployment. Ensure untracked `.hallmark/` is not staged.
2. **Unused SVG assets:** `public/brand/mountain-panorama.svg` and `public/brand/mountain-panorama-small.svg` are currently unreferenced in runtime JSX after PR #32 removed the Contact band. Decide whether to keep them as brand assets, re-integrate them, or remove them.
3. **Plan reconciliation:** `docs/brand/chesen-dev-uygulama-plani.md` still marks Phase 1 steps 1–5 as "Yapılacak" even though PR #31 implemented them and PR #32 later shifted the active theme. Reconcile the doc once the preferred long-term palette (contour backdrop vs. terracotta v1.0.2) is confirmed.
4. **Accessibility follow-up:** Perform a live screen-reader walkthrough (NVDA or VoiceOver), which cannot be automated in headless Edge.
5. **Contextual privacy & Git history:** Review `eggs.birthday` in `content/site.ts` and decide whether historical commits (`f9d8eea`..`5fb934c`) should remain as-is or undergo an approved history cleanup.
6. **External domain redirects (out-of-repo):** Configure HTTPS 301 redirects for `mehdiosmanoglu.com` and `osmanog.lu` → `https://chesen.dev`.

## Deferred (conditional)
- **Phase 2 font simplification** (`docs/brand/chesen-dev-uygulama-plani.md` § 7 — consolidating to variable Host Grotesk + accent font): deferred until the Java/Spring Boot portfolio project and three featured GitHub projects are published.
- **GitHub profile artwork refresh (`chesendev/chesendev`):** Refresh the four profile README PNG cards once the final `chesen.dev` palette is locked.
