# chesen.dev

Personal site of **Mehdi "Chesen" Osmanoğlu**, computer science student at Dokuz Eylül
University (İzmir, 2025 to 2030). Java and Spring Boot backend at the core.

Live at **[chesen.dev](https://chesen.dev)**. Designed and built from zero, no template.

## Design

- **Contour backdrop.** Topographic line artwork behind the page: deep navy and teal in the
  dark theme, pale blue in the light one, with lighter files for phones.
- **Liquid Glass controls.** Buttons, the project accordion, the command palette, toasts and the
  numbered *now* card are glass that bends the artwork behind it.
- **Type.** Host Grotesk for headings, Schibsted Grotesk for text, Martian Mono for labels.
- **Accessible.** Visible focus rings, full keyboard use, and reduced motion is respected.

## Stack

- **Next.js 16** (App Router, static export) · **React 19** · **TypeScript**
- **Tailwind CSS v4** with CSS custom properties as design tokens · **Framer Motion**
- **Liquid Glass UI** components, vendored in `components/liquid-glass/` · **Hugeicons**
- **GitHub Actions** builds `main` and publishes it to GitHub Pages

## Architecture

| Path | Purpose |
| --- | --- |
| `content/site.ts` | Single source of truth for every word, link and project |
| `app/tokens.css` | Colours, type scale, spacing and motion for both themes |
| `app/globals.css` | Layout and component styles |
| `app/components/` | Page sections, command palette, theme and hidden touches |
| `components/liquid-glass/` | Liquid Glass UI kit, kept unedited |
| `public/brand/` | Backdrop artwork |
| `app/opengraph-image.tsx` · `sitemap.ts` · `robots.ts` · `icon.svg` | Generated metadata |
| `docs/` · `DECISIONS.md` · `ROADMAP.md` | Brand guide, design notes, decisions and plans |

## Commands

```bash
npm install
npm run dev     # develop
npm run lint
npm run build   # static export to out/
```

## Hidden touches

Press ⌘K or Ctrl+K. Try ↑↑↓↓←→←→BA. Open the console and type `chesen.help()`. Print the page.
