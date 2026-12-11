# Claude Code'a görev: Liquid Glass sürümünü bitir ve yayınla (11 Aralık 2026)

Kullanıcı Claude Code'a yalnız şunu yazar: **"docs/design/claude-code-next.md'deki görevleri sırayla yap."**
Antigravity'nin kotası doldu; Faz 5'in kalanı, Faz 6 ve Faz 7 Claude Code'da. Önce `AGENTS.md` ve
`docs/design/glass-plan.md`'yi oku; kurallar (§ 6) aynen geçerli.

## Durum

| Faz | Durum | PR |
|---|---|---|
| 1–4 | bitti, `glass`'a birleşti | #22, #23, #24, #25 |
| 5 | açık, birleşmedi | #26 (`glass-5-polish` → `glass`) |
| 6 | başlamadı | — |
| 7 | başlamadı; **kullanıcı yayını önceden onayladı** | — |

`glass-5-polish` dalında son iki commit:

- `5e5d304` font değişikliği: Host Grotesk 700 (başlık), Schibsted Grotesk (metin/kontroller),
  Martian Mono (kod, tarih, numara), Instrument Serif italik (yalnız bildiri cümlesi ve
  "say hello."). Cal Sans, Geist, Geist Mono kalktı. Bu, Antigravity'nin yerelde commit'lemeden
  bıraktığı değişikliğin aynısı.
- `a434fbb` now kartındaki `GlassCard`'dan `live` kaldırıldı. `live`, kartın arkasını her karede
  yeniden okuyordu. GPU'suz headless Chrome'da Lighthouse mobil TBT ~162 s'den ~3 s'ye indi.

## Görevler (sırayla)

### 0. Yereli eşitle

Yerel `glass-5-polish` dalında Antigravity'nin commit'lenmemiş font değişiklikleri var (6 dosya).
Bunlar `5e5d304` ile aynı.

1. `git fetch origin`
2. `git diff --ignore-cr-at-eol origin/glass-5-polish~1 -- app docs` ile farkın yalnız satır
   sonları olduğunu doğrula. Fark varsa dur ve kullanıcıya göster.
3. `git stash push -m antigravity-fonts`, sonra `git pull --ff-only`.
4. Sorun çıkmazsa stash'i bırakabilirsin (silme; kullanıcı karar verir).

### 1. Fontları doğrula

- `npm run build` (varsayılan Turbopack, gerçek Google Fonts). Font indirme bir kez düşerse
  yeniden dene.
- Dört fontta ğ, ş, İ, ı, ê, î, û, ç ve büyük hâllerinin bulunduğunu doğrula. `GlassBadge`
  ("New") ve `GlassTabs` metinlerinin taşmadığını kontrol et.
- İki temada (`?bg=ember`, `?bg=daylight`) 1440 x 900, 1440 tam sayfa ve 375 tam sayfa ekran
  görüntüsü al → `.hallmark/glass-5/`.

### 2. Performans

Hedef: Lighthouse mobil Performance ≥ 85, TBT < 600 ms, CLS 0. Ölçümü 3 kez al, medyanı yaz.

- Kalan büyük iş: hidrasyon anında ~2,2 s'lik tek bir uzun görev; kitin motorunun ilk kurulumu
  ve WebGL shader derlemesi. GPU'suz test ortamlarında (PageSpeed dahil) shader derlemesi
  yazılımla yapıldığı için pahalı.
- `components/liquid-glass/` **düzenlenmez**. Denenebilecekler:
  - ilk ekran dışındaki cam bileşenleri (Work `GlassAccordion`, `GlassBadge`, Contact
    `GlassTabs`, `GlassToaster`) ekrana yaklaşınca mount etmek; yerine aynı boyutta yer
    tutucu, layout kayması olmadan;
  - Backdrop'u ekran dışındayken durdurmak.
- Lokal deneme bulgusu: `next/dynamic` ile Work/Contact'ı ayırmak tek başına TBT'yi
  düşürmedi, kullanma.
- Hedefe ulaşılamazsa ölçümle birlikte neyin engel olduğunu PR #26'ya yaz ve devam et. Gerçek
  GPU'lu telefonlarda bu maliyet çok daha düşük; yayını engellemez.

### 3. PR #26'yı bitir

- `npm run lint` (yeni hata yok), sloplint `--render --kept` (Floor 0 FAIL; italik serif için
  REFLEX gelirse kullanıcı kararı olarak damgada gerekçeyle WAIVE).
- Commit'le ve push et; PR #26 metnini güncelle (font, performans, Lighthouse medyanı).
- Gözden geçir: kit dosyaları, overlay kancaları (`ModeGate.tsx`, `layout.tsx`'teki mevcut
  `<head>` betiği ve `#mode-veil`, `[data-mode]` blokları, `ring.ts`, `Mark.tsx`) değişmedi mi;
  public dosyalarda, commit'lerde ve PR metninde overlay ayrıntısı ya da gizli projenin kod
  adı/konusu yok mu.
- PR #26'yı `glass`'a birleştir.

### 4. Faz 6: GitHub profil README (`chesendev/chesendev`)

- Yerel repo: `C:\Users\Mehdi\dev\projects\chesendev`. Görsel üretimi:
  `C:\Users\Mehdi\dev\projects\chesendev-glass` (Vite + kit; `shot.cjs` ekran görüntüsü alır).
- Hero ve work kartlarını yeni sitenin tasarımıyla yeniden üret: yeni fontlar, ember koyu ve
  daylight açık zemin, cam kartlar. İki sürüm (koyu/açık), README'de
  `<picture><source media="(prefers-color-scheme: dark)" …><img …></picture>`. README'de
  stack kartı yoksa ekle.
- Metin: mevcut README ve `alt` metinleriyle aynı içerik (Java + Spring Boot; chesen.dev,
  gizli bilgi grafiği projesi yalnız "A source-based knowledge graph, private" olarak, iMirror).
  Uydurma yok; gizli projenin kod adı ya da konusu yok.
- Kendi dalında PR aç, kendin incele ve birleştir (README yayını kullanıcının onayı kapsamında).

### 5. Faz 7: yayın

- `glass` → `main` PR'ı aç. Metin: fazların özeti ve PR listesi.
- Birleştirmeden önce `glass` üstünde son kez `npm run build` ve 375/1440 iki tema kontrolü.
- Birleştir. Kullanıcı bunu önceden onayladı (11 Aralık 2026).
- `.github/workflows/nextjs.yml` çalışmasını izle; başarılıysa https://chesen.dev'i aç,
  iki temada ilk ekranı, ⌘K'yi, tema düğmesini ve e-posta kopyalamayı kontrol et.
- PR #21 (`docs/glass-plan` → `main`): içeriği `glass` ile birlikte `main`'e girdiyse
  "superseded by the glass merge" notuyla kapat.
- `docs/design/glass-plan.md` § 10 devir notunu güncelle (Faz 5–7 bitti, PR numaraları).

### 6. Bitince

Kullanıcıya kısa bir rapor ver: canlı sitenin durumu, Lighthouse sonuçları, README PR'ı ve
açık kalan bir şey varsa.
