# chesen.dev: Hallmark ile yeniden tasarım (Ultraviolet, turuncu)

Başlangıç: 7 Aralık 2026. Plan bu dosyada; her faz ayrı bir dal ve ayrı bir PR. Kodu
**Antigravity** yazar, **Claude Code** PR'ları inceler (kullanıcı ikisini de çalıştırır; ortak
kanal GitHub'dır). Yeni oturum: önce `git pull`, sonra § 9 (devir notu), sonra sıradaki faz.

Antigravity'ye verilen son prompt: [`antigravity-next.md`](antigravity-next.md).

## 1. Amaç

Ziyaretçi siteye girip birkaç saniye içinde şunu anlamalı: **Mehdi (Chesen), Dokuz Eylül
Üniversitesi Bilgisayar Bilimleri birinci sınıf öğrencisi (2025 to 2030); C#/.NET backend
öğreniyor, hedefi fintech ve yapay zekâ entegrasyonu; öğrendiğini açıkta yapıyor.** Sayfanın tek
eylemi: e-posta yazmak.

Eski sitenin sorunları (Hallmark önce kaydı): öğrenme yolu 10–12 px mono bir listeye gömülü;
About ve Now ekranın yarısını boş bırakıyor; 7 yerde kontrast 4.5:1'in altında; aralıklı büyük
harfli etiketler ve "01 · 02" numaraları şablon gibi duruyor. Floor 11 FAIL, Reflex 5.

## 2. Onaylanmış tasarım (kullanıcı, 7 Aralık 2026)

**Görsel referans:** [`mockup/`](mockup/) klasöründeki statik sayfa (`index.html`, `page.css`,
`tokens.css`, `base.css`). Tarayıcıda açılır; React'a çevrilecek olan budur. Kullanıcının
onayladığı ekran görüntüleri: `mockup/shots/`.

- **Tema:** Hallmark **Ultraviolet**, `night` renk yolu. Mor vurgu kullanıcı isteğiyle
  **turuncuya** çevrildi (`oklch(72% 0.17 52)`), zemin sıcak siyah (`oklch(15% 0.008 55)`).
  Değerler `mockup/tokens.css`'te. İkinci bir renk yok.
- **Fontlar:** başlık ve kontroller Outfit 500 (rakamlar 300), metin Onest 400, kod JetBrains
  Mono. `next/font/google` ile yüklenir.
- **Küçük harf kuralı:** yalnız özel isim içermeyen başlıklarda ve nav/düğmelerde
  (`computer science student, year one`, `now`, `stack`, `log`, `say hello.`). **Özel isimler
  normal yazılır** (Dokuz Eylül, Languages, proje adları). Kullanıcı küçük harfli isimleri
  çirkin buldu; bu kural bağlayıcıdır.
- **Nav:** ortada yüzen hap. Solda halka logosu (`app/components/Mark.tsx`, `aria-label="Home"`,
  zaten yazılı ve test edildi; yalnız `--mark-*` renk değişkenleri yeni temaya bağlanır), sonra
  `work`, `about`, `contact` (`content/site.ts` → `nav`), sağda ⌘K düğmesi.
- **Hero (Stage):** solda başlık `computer science student, year one`, altında küçük okul
  satırı (`profile.education`), alt satır (`profile.subline`), iki düğme (`email me` dolu
  turuncu, `github` çerçeveli). Sağda **now kartı**: `now` başlığı, `nowUpdated` etiketi,
  `now` listesi 01–04 turuncu numaralarla. Yıl yıl tablo **yok**.
- **Bildiri:** koyu panel içinde tek büyük cümle: "fundamentals practiced daily, not collected
  as résumé keywords." (`about.paragraphs`'tan).
- **Work:** `projects` dizisi. Sol sütunda proje adı (büyük), varsa `status` rozeti, teknolojiler
  hap olarak (`stack` dizgesi ` · ` ile bölünür), varsa bağlantı. Sağda problem / approach /
  learned satırları. `learned === "TODO"` ise görünür bir TODO işareti (kullanıcı yazacak).
- **Log + stack:** solda `about.log` (yıl + kayıt), sağda `about.stack` tablosu (ilk satır
  turuncu) ve altında Languages paneli (iki sütun).
- **Footer (statement):** `say hello.` çok büyük; altında e-posta adresi büyük turuncu link +
  `copy` düğmesi (mevcut kopyalama mantığı korunur); GitHub, LinkedIn; en altta
  `© yıl isim. {colophon}`.
- **Kalanlar:** ⌘K paleti (`CommandPalette.tsx`), konsol selamı ve konami (`Fx.tsx`), metadata,
  JSON-LD, sitemap, robots, OG görseli (renkleri yeni temaya).
- **Bırakılanlar:** sinyal alanı (`SignalField.tsx`), sarı #FEBD11, Instrument Serif, Geist.

## 3. Kararlar

| No | Soru | Karar |
|---|---|---|
| K1 | Tema | Ultraviolet, night, turuncu vurgu (Almanac reddedildi) |
| K2 | Kalanlar | ⌘K paleti, gizli sürprizler |
| K3 | İş bölümü | Antigravity yazar, Claude inceler |
| K4 | Projeler | chesen.dev + ikinci proje (metin kullanıcının; `learned` kullanıcı yazacak) |
| K5 | Sınıf | 2026/27 birinci sınıf; arka plandaki hikâye siteye girmez |
| K6 | Dil | İngilizce |
| K7 | Konami | turuncu yerine başka tek bir renk (ör. `oklch(70% 0.16 160)` yeşil); Faz 5'te seç, PR'da yaz |
| K8 | Okul satırı | "Dokuz Eylül University, Computer Science, 2025 to 2030" (Hallmark kurallarını geçen hâli) |

## 4. Kurallar

- **Uydurma yok.** Sayı, ders adı, not, alıntı, logo, proje eklenmez. Her metin
  `content/site.ts`'ten gelir; bileşen metin sahibi olmaz. Yeni metin gerekiyorsa kullanıcıya
  sorulur.
- **Gizlilik:** ikinci proje private bir repoda; **kod adı ve veri setinin konusu hiçbir dosyada,
  commit mesajında ya da PR metninde geçmez.** Sitedeki metni neyse o.
- **Dokunulmayanlar:** `ModeGate.tsx`, `layout.tsx` içindeki `<head>` betiği ve `#mode-veil`,
  `globals.css` içindeki `[data-mode]` blokları, `scripts/ext.mjs`, workflow'daki overlay
  adımları, `app/components/ring.ts`. Bunlar isteğe bağlı private bir overlay'e bağlı;
  overlay'in içeriğini public dosyalarda, commit'lerde, PR'larda ya da loglarda anma.
- `Mark.tsx`: geometrisine ve animasyonuna dokunma. Logonun ne anlama geldiğini ya da nokta
  sayısını hiçbir metinde, `alt`/`title`/`aria-label`'da veya yorumda yazma; `aria-label` "Home".
- Her faz kendi dalında (`redesign/<faz>`), kendi PR'ında. Birleştirmeden önce: `npm run build`
  ve `npm run lint` (yeni hata eklenmez; `CommandPalette.tsx:131` ve `ModeGate.tsx:27`'deki
  setState-in-effect hataları eskiden beri var), sloplint'te Floor FAIL artmaz. Claude inceler;
  engel yoksa Antigravity birleştirir. **Force-push yok.**
- Next.js 16: kod yazmadan önce `node_modules/next/dist/docs/` (AGENTS.md).
- Hallmark Floor her dosyada: token dışında renk/font yok, `transition: all` yok, yalnız
  `transform`/`opacity` animasyonu, her etkileşimli öğede `:focus-visible`, her animasyonda
  `prefers-reduced-motion`, eyebrow ve aralıklı büyük harf etiket yok, orta noktayla
  birleştirilmiş bilgi satırı ve metinde tire yok.

## 5. Hallmark araçları (bu bilgisayar)

Skill: `~/.agents/skills/hallmark` (`SKILL.md`, `references/themes/ultraviolet.md`,
`references/gates.md`). Render için iki ortam değişkeni gerekir:

```bash
export CHROME_PATH="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
export HALLMARK_PUPPETEER="C:/Users/Mehdi/AppData/Roaming/npm/node_modules/hyperframes"
npx next dev -p 3456   # ayrı terminalde
node ~/.agents/skills/hallmark/scripts/sloplint.mjs app/globals.css app/tokens.css --genre modern-minimal --render --url http://localhost:3456/
```

Önce kaydı `.hallmark/before.json` (git dışı); son süpürmede `--kept` ile karşılaştır.
`globals.css` değişikliği dev sunucuda görünmezse `.next/` klasörünü sil ve sunucuyu yeniden
başlat.

## 6. Fazlar

| Faz | İş | Sahip | Dosyalar |
|---|---|---|---|
| 0 | Önce kaydı, plan, mockup, içerik düzeltmeleri, halka logosu, overlay | Claude | bitti |
| 1 | İskele: `app/tokens.css` (mockup'tan), Tailwind v4 `@theme` eşlemesi, fontlar (Outfit, Onest, JetBrains Mono), Hallmark damgası `globals.css` başında, `--mark-*` değişkenleri yeni temaya | Antigravity | `app/tokens.css`, `app/globals.css`, `app/layout.tsx` (yalnız font satırları) |
| 2 | Kabuk: yüzen hap nav, statement footer + e-posta kopyalama, ⌘K paletinin yeni görünümü | Antigravity | `Nav.tsx`, `Contact.tsx`, `CommandPalette.tsx` |
| 3 | Hero + now kartı; hero incelemesi (1280 x 800'de başlık, cümle, düğme görünür) | Antigravity | `Hero.tsx`, `Now.tsx` (karta dönüşür), `page.tsx` |
| 4 | Bildiri, Work, Log + Stack + Languages | Antigravity | `About.tsx`, `Work.tsx`, `Section.tsx`, yeni `Stack.tsx` |
| 5 | Gizli sürprizler (konami rengi K7) ve 404 yeni görünümde; `SignalField.tsx` ve kullanılmayan `motion.tsx` parçaları kaldırılır; OG görseli renkleri | Antigravity | `Fx.tsx`, `not-found.tsx`, `SignalField.tsx`, `motion.tsx`, `opengraph-image.tsx` |
| 6 | Süpürme (`--kept`), `.hallmark/compare.html`, Claude'un kabul turu | ikisi | — |
| 7 | Yayın: `main`'e birleşince Pages kendisi yayınlar | kullanıcı onayı | — |

Her faz bir öncekinin üstüne kurulur (1 → 2 → 3 → 4 → 5); paralel çalışma yok.

## 7. Kabul ölçütleri

- 1280 x 800'de ilk ekranda: başlık, okul satırı, alt satır, `email me`, now kartı.
- 375 px'te taşma yok; now kartı başlığın altına iner.
- sloplint: Floor 0 FAIL; Reflex ya düzeltilmiş ya gerekçesiyle damgada.
- `--kept`: önce kaydındaki her link korunmuş (Now bağlantısı kullanıcı kararıyla kalktı).
- ⌘K, konami, e-posta kopyalama çalışıyor; logo geçişi bozulmamış.
- `npm run build` temiz; `.overlay/` yokken de build geçiyor.

## 8. Riskler

- Tailwind v4 `@theme` ile Hallmark token adları çakışabilir: eşleme Faz 1'de tek yerde yapılır.
- Eski bileşenler Tailwind sınıflarıyla yazılı; yeni tasarım `tokens.css` değişkenlerini kullanır.
  Bir bileşen yeniden yazılırken eski `zinc-*`/`accent` sınıfları tamamen gider; karışık kalmaz.
- `main`'e birleşen her faz canlıya çıkar. Faz 1–5 bitene kadar yarım tasarımın yayına çıkmaması
  için fazlar `redesign` adlı bir toplama dalına birleşir; `redesign` → `main` PR'ı Faz 7'dir.

## 9. Devir notu

| Faz | Durum | PR |
|---|---|---|
| 0 | bitti (Claude) | doğrudan `main` |
| 1 | incelemede (Antigravity → Claude) | #2 (`redesign-1-scaffold` → `redesign`) |
| 2 | incelemede (Antigravity → Claude) | #3 (`redesign-2-shell` → `redesign-1-scaffold`) |
| 3 | incelemede (Antigravity → Claude) | #4 (`redesign-3-hero` → `redesign-2-shell`) |
| 4 | incelemede (Antigravity → Claude) | #5 (`redesign-4-sections` → `redesign-3-hero`) |
| 5 | incelemede (Antigravity → Claude) | #6 (`redesign-5-polish` → `redesign-4-sections`) |
| 6–7 | sırada (inceleme ve birleştirme sonrası) | — |

Not: `redesign` toplama dalı açıkken Git `refs/heads/redesign/*` oluşturmaya izin vermediği için
faz dalları tireli adlandırıldı (`redesign-1-scaffold` … `redesign-5-polish`). PR'lar sıralı
yığınlandı; önceki PR `redesign`'a birleştikçe sıradaki PR'ın tabanı `redesign`'a çevrilir.

Ortam: dev sunucu `npx next dev -p 3456` (3456 meşgulse `-p 3457`). `.overlay/` (git dışı) isteğe
bağlı private overlay'in klonudur; varsa `npm run dev`/`build` onu uygular, yoksa stub yazar.
Ayrıntısı ve operasyon adımları overlay'in kendi `AGENTS.md` dosyasında.
