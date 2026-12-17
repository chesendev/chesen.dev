<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# chesen.dev: ajanlar için brifing

Bu dosya repoda çalışan her ajan içindir (Antigravity, Claude Code ve diğerleri). Başlamadan
önce sırayla oku:

1. `docs/design/glass-plan.md`: süren Liquid Glass sürümü; kararlar, fazlar, devir notu.
2. `docs/design/antigravity-next.md`: Antigravity'ye verilen son görev.
3. `docs/design/redesign-plan.md`: yayındaki tasarımın kaydı ve kuralları (§ 4, § 5 hâlâ geçerli).
4. `docs/design/mockup/`: yayındaki tasarımın statik hâli.
5. `.claude/skills/liquid-glass/SKILL.md`: Liquid Glass UI kitinin skill'i (cam bileşen yazmadan önce).
6. `docs/brand/chesen-design-system.md`: marka rehberi (renk, tipografi, motif, sınırlar).
7. `docs/brand/chesen-dev-uygulama-plani.md`: rehberin bu depodaki uygulama planı.
8. `.overlay/AGENTS.md` (varsa; git dışı, private): overlay'in notları ve bekleyen işler.

## Proje tek cümlede

Mehdi "Chesen" Osmanoğlu'nun kişisel sitesi: Next.js 16 (App Router, statik export), TypeScript,
Tailwind CSS v4; GitHub Pages'e `.github/workflows/nextjs.yml` ile yayınlanır (`main`'e her push
canlıya çıkar).

## Komutlar

```bash
npm run dev     # önce scripts/ext.mjs çalışır, sonra next dev
npm run build   # önce scripts/ext.mjs, sonra statik export → out/
npm run lint
```

## Kurallar

- **İçerik tek dosyada:** her kelime ve link `content/site.ts`'te. Bileşen metin sahibi olmaz.
  Sayı, ders, alıntı, logo, proje uydurulmaz; yeni metin gerekirse kullanıcıya sorulur.
- **Gizlilik:** private projelerin kod adı ya da konusu hiçbir dosyada, commit mesajında, PR
  metninde veya logda geçmez. İsteğe bağlı private overlay'in (`.overlay/`, `scripts/ext.mjs`,
  `app/ext/`) içeriği public tarafta anılmaz; ona bağlı kancalara (`ModeGate.tsx`, `layout.tsx`
  `<head>` betiği, `globals.css` `[data-mode]` blokları, workflow'daki overlay adımları,
  `app/components/ring.ts`, `app/components/Mark.tsx` geometrisi) dokunulmaz.
- **Dal ve PR:** her iş kendi dalında ve PR'ında; `main`'e doğrudan push yok, force-push yok.
  Bir ajan yazar, diğeri inceler; inceleme engel bırakmadıysa yazan birleştirir.
- **Commit:** Conventional Commits (`feat:`, `fix:`, `refactor:`, `ci:`, `docs:`).
- **Tasarım:** Hallmark (skill: `~/.agents/skills/hallmark`). Ayrıntılar ve sloplint komutu
  `redesign-plan.md` § 5'te. Cam bileşenler: Liquid Glass UI skill'i; `components/liquid-glass/`
  kitin kodudur, düzenlenmez.
