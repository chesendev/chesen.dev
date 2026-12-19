# Project Decisions

Record consequential decisions only. Keep superseded records. Cite repository evidence for historical entries. Allowed statuses: `Proposed`, `Accepted`, `Rejected`, `Superseded`, `Deprecated`.

## ADR-001 — Static Next.js 16 export with typed single-source content
- **Date:** 2026-12-07 (verified against source 2026-12-19)
- **Status:** Accepted
- **Scope:** Application architecture, content management, and deployment (`chesen.dev`)
- **Context:** The portfolio is hosted on GitHub Pages with no runtime Node server and must keep all public copy auditable in one place while supporting an optional local-only display layer without leaking private files into Git.
- **Decision:** Use Next.js 16 App Router configured with `output: "export"`, `trailingSlash: true`, and `images.unoptimized: true`; centralize all public copy and links in `content/site.ts`; run `scripts/ext.mjs` before `dev`/`build` to write a no-op stub when no local overlay exists; deploy from `main` via `.github/workflows/nextjs.yml`.
- **Alternatives considered:** Server-rendered hosting; scattering copy across JSX components.
- **Rationale:** Static export matches GitHub Pages cleanly and guarantees zero server operational overhead; single-source `content/site.ts` simplifies review and privacy audits.
- **Consequences:** Every merge to `main` publishes directly to production; HTTP 301 redirects for secondary domains (`mehdiosmanoglu.com`, `osmanog.lu`) must be configured at DNS/registrar level rather than in Next.js.
- **Related files:** `next.config.ts`, `content/site.ts`, `scripts/ext.mjs`, `AGENTS.md`, `.github/workflows/nextjs.yml`.

## ADR-002 — Liquid Glass interactive controls under Hallmark design constraints
- **Date:** 2026-12-11 (verified against source 2026-12-19)
- **Status:** Accepted
- **Scope:** UI system, typography, accessibility, and motion
- **Context:** After the initial Ultraviolet redesign (PRs #2–#9), the site adopted the Liquid Glass UI kit for interactive controls while retaining strict Hallmark Floor quality gates and Host Grotesk / Schibsted Grotesk / Martian Mono typography.
- **Decision:** Keep `components/liquid-glass/` unmodified as vendor kit code; apply glass treatment to interactive controls and the featured Now card while preserving token-driven styling, `:focus-visible` rings, `prefers-reduced-motion`, and keyboard navigation (`⌘K` / `Ctrl+K`).
- **Alternatives considered:** Forking kit internals; applying glass panels to every content section.
- **Rationale:** Preserves upgradeability of the kit and keeps page readability and contrast high (measured ≥ 7.46:1 across sampled text in both themes).
- **Consequences:** Kit styling adjustments are constrained to CSS tokens, props, and `className`.
- **Related files:** `components/liquid-glass/`, `app/globals.css`, `app/tokens.css`, `docs/design/redesign-plan.md`, `docs/design/glass-plan.md`.

## ADR-003 — Brand v1 Phase 1 terracotta palette and Contact panorama band
- **Date:** 2026-12-17 (PR #31, merge `3dc613d`)
- **Status:** Superseded by ADR-004 (active theme on `main` since PR #32 `5fb934c`)
- **Scope:** Visual palette, Contact section footer band, and brand SVG artwork
- **Context:** Brand guide v1.0.2 (`docs/brand/chesen-design-system.md`) defined a terracotta/peach/cream/charcoal palette, Switzer Italic accent, and a bottom mountain panorama band in `Contact.tsx`.
- **Decision:** PR #31 mapped color tokens to the terracotta palette (`7467885`), synced `theme-color` (`71751c6`), switched accent font to Switzer Italic (`e62a4f6`), replaced favicon with the site mark (`e071e60`), and added the Contact panorama band (`d37ccc1`).
- **Rationale:** Aligned the site with the initial v1.0.2 brand specification.
- **Consequences:** The next day, PR #32 (`59d57ea` / `5fb934c`) replaced the terracotta theme and removed the Contact panorama rendering in favor of responsive dark/light contour backdrop WebPs, leaving `public/brand/mountain-panorama*.svg` currently unreferenced by runtime JSX and `docs/brand/chesen-dev-uygulama-plani.md` out of sync with `main`.
- **Related files:** `docs/brand/chesen-design-system.md`, `docs/brand/chesen-dev-uygulama-plani.md`, `app/components/Contact.tsx`, `public/brand/mountain-panorama.svg`, `public/brand/mountain-panorama-small.svg`.
- **Superseded by:** ADR-004 (for active runtime palette/backdrop).

## ADR-004 — Responsive contour backdrop theme with neutral public asset naming and privacy hygiene
- **Date:** 2026-12-18 (PR #32 `5fb934c`) · Local naming/privacy update 2026-12-19
- **Status:** Proposed (runtime theme is on `main`; naming/privacy/path cleanup is uncommitted and awaits owner review)
- **Scope:** Theme tokens, `public/brand/` asset names, public docs, and privacy compliance
- **Context:** PR #32 introduced responsive desktop/mobile WebP contour backdrops (`ember` dark and `daylight` light) with high-contrast tokens. The subsequent public-repository privacy review identified personal rationales, region-specific asset filenames, and local Windows username paths in tracked design docs.
- **Decision:** Keep the exact visual output (byte-identical WebPs and identical SVG paths) while renaming assets and CSS variables to neutral descriptors (`backdrop-*.webp`, `mountain-panorama*.svg`, `--backdrop-image`, `--backdrop-opacity`), updating public copy/comments to neutral professional wording, and replacing username-containing local paths in `docs/design/claude-code-next.md` and `docs/design/redesign-plan.md` with `%USERPROFILE%`.
- **Alternatives considered:** Leaving personal rationale and local machine paths in public docs; rewriting Git history immediately without approval.
- **Rationale:** Preserves design fidelity while meeting public-repository privacy rules; avoids destructive Git history rewrites without explicit owner approval.
- **Consequences:** Historical commits (`f9d8eea`..`5fb934c`) remain in Git history unless the owner explicitly approves a separate history cleanup.
- **Related files:** `app/tokens.css`, `app/globals.css`, `content/site.ts`, `public/brand/backdrop-*.webp`, `public/brand/mountain-panorama*.svg`, `docs/brand/chesen-design-system.md`, `docs/brand/chesen-dev-uygulama-plani.md`, `docs/design/claude-code-next.md`, `docs/design/redesign-plan.md`.
- **Supersedes:** ADR-003 (active palette and Contact band).
