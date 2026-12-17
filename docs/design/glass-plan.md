# chesen.dev: Liquid Glass sürümü

Başlangıç: 11 Aralık 2026. Önceki yeniden tasarım (Ultraviolet, turuncu) bitti ve yayında; kaydı
[`redesign-plan.md`](redesign-plan.md). Bu plan onun üstüne kurulur: düzen, içerik ve kurallar
aynı kalır, yüzey cama döner.

**Roller:** Kodu **Antigravity** yazar. **Claude Code** planı tutar, her PR'ı inceler ve
kullanıcıya karar sorularını getirir (orkestra). Ortak kanal GitHub'dır. Antigravity'nin görevi:
[`antigravity-next.md`](antigravity-next.md).

## 1. Amaç

Site aynı şeyi söyler (Mehdi "Chesen", Dokuz Eylül Bilgisayar Bilimleri birinci sınıf; Java ve
Spring Boot backend; tek eylem e-posta), ama kontroller gerçek kırılmalı Liquid Glass olur. Cam
süs değil: her cam parça bir iş yapar (kopyala, geç, aç, ara).

## 2. Kit ve skill

- **Kit:** Liquid Glass UI, Bilal Gürşen, MIT ([repo](https://github.com/bilalgursen/liquid-glass),
  [docs](https://liquidglass.onemorethink.dev/docs), Türkçe:
  [/tr/docs](https://liquidglass.onemorethink.dev/tr/docs)). React 19 + Tailwind v4 + WebGL2;
  tek WebGL2 bağlamı, döngü yalnız yay (spring) hareket ederken çalışır.
- **Skill:** [`.claude/skills/liquid-glass/SKILL.md`](../../.claude/skills/liquid-glass/SKILL.md)
  (kitin kendi skill'i, LICENSE ile). Kod yazmadan önce tamamı ve `references/layout.md` okunur;
  her bileşen için `references/components.md`'deki örnek kaynağı izlenir.
- **Kitin kesin kuralları** (skill'den, burada da bağlayıcı):
  1. Kurulum yalnız `npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/<item>.json`
     ile; sürüm yazıldığı gibi, `@latest` değil. Shader yazılmaz, motor yeniden yazılmaz.
  2. `components/liquid-glass/` içindeki dosyalar **düzenlenmez**. Özelleştirme yalnız prop,
     `className` ve `--glass-tint` ile.
  3. `@ui-sdk/core` ve `@ui-sdk/react` beta: kurulumun eklediği tam sürümler sabit kalır.
  4. Fallback, karanlık mod anahtarı ya da hareket koruması bileşenin etrafına eklenmez; kit
     WebGL2 yoksa kendi CSS görünümüne düşer, azaltılmış harekette camı dondurur.
- **Yerleşim:** `tsconfig` zaten `@/* → ./*`. Kit `components/liquid-glass/` (kök) altına
  kurulur; `components.json` buna göre yazılır. `globals.css`'e `@source "../components";`
  eklenir (önceki redesign'da Tailwind'in görmediği klasör yüzünden bir `@source` düzeltmesi
  gerekmişti).
- **İkonlar:** Hugeicons (`@hugeicons/react`, `@hugeicons/core-free-icons`), kitin örnekleriyle
  aynı. `lucide-react` yalnız cam dışındaki eski yerlerde kalabilir; yeni yazılan her yerde
  Hugeicons.

## 3. Deneme: iki zemin × iki font seti (Faz 1)

Kullanıcı iki zemini ayrı ayrı görmek istedi; fontların da güncellenmesini istedi. Faz 1 dört
kombinasyonu aynı build'de, sorgu parametresiyle açılır kurar; kullanıcı seçer, kaybedenler Faz 2'nin
başında silinir.

- `?bg=ember` (varsayılan) / `?bg=daylight`, `?type=kit` (varsayılan) / `?type=current`.
  Parametre `<html>`'e `data-backdrop` ve `data-type` yazar. **`data-mode` kullanılmaz** (overlay'e
  ait).
- **Zemin A, ember:** bugünkü sıcak siyah (`--color-paper`) üstünde yavaş hareket eden 3–4 büyük
  radial gradient lekesi: turuncu vurgu (`oklch(72% 0.17 52)`), koyu amber, kor kırmızısı. Arkada
  sayfa boyunca iri, düşük kontrastlı tipografi (adın ya da `chesen.dev`, `content/site.ts`'ten).
- **Zemin B, daylight:** açık, Apple tarzı. Kırık beyaz zemin, pastel turuncu ve şeftali lekeleri;
  koyu mürekkep. `tokens.css`'e `[data-backdrop="daylight"]` altında açık renk seti
  (`color-scheme: light`), aynı token adlarıyla. Kontrast 4.5:1 her iki zeminde de geçer.
- **Font A, kit:** Cal Sans (başlık), Geist (metin ve kontroller), Geist Mono (kod); üçü OFL,
  `next/font/google`. Bunlar kitin demosunun fontları. Cal Sans Google Fonts'ta tek stil (400);
  yalnız başlıklarda kullanılır. **Doğrula:** başlıkta geçen Türkçe ve Kürtçe harfler (ğ, ş, İ, ı,
  ê, î, û, ç) Cal Sans'ta var mı; yoksa o başlıklar Geist'e düşer, PR'da yaz.
- **Font B, current:** Outfit 500 / Onest 400 / JetBrains Mono (bugünkü).
- **Camın görebildikleri:** arka plan renkleri, linear ve radial gradient, görsel, metin, inline
  SVG, tek gradient maske. **Göremedikleri:** gölge, `::before`/`::after`, conic gradient, CSS
  filter, rotate. Zemin bu yüzden yalnız radial gradient + metinle kurulur; hareket yalnız
  `transform` ile, `prefers-reduced-motion`'da durur. Hareket eden zeminin üstündeki
  `GlassCard`'lar `live` alır.
- **Teslim:** her kombinasyon için 1440 x 900 ilk ekran, 1440 tam sayfa ve 375 tam sayfa ekran
  görüntüsü `.hallmark/glass-1/<bg>-<type>-*.png`; PR metninde dördünün tablosu. Kullanıcı seçer,
  Claude kararı § 5'e yazar.

## 4. Parça parça eşleme

Kitin kuralı: cam kontrollerde, paneller düz. Bir ekranda tek `GlassActionButton`.

| Yer | Bugün | Cam karşılığı | Fiil |
|---|---|---|---|
| Nav hapı | düz hap, linkler | `GlassTabs` (work, about, contact; kaydırınca mercek aktif bölüme kayar, tıklayınca kaydırır) + ⌘K için `GlassButton` (ikon, `aria-label`) | Travel, Press |
| Hero `email me` | dolu turuncu düğme | `GlassActionButton material="tinted"`; `onAction` gerçek `navigator.clipboard.writeText` sözünü döndürür; `pendingLabel`/`successLabel` `content/site.ts`'ten | Merge |
| Hero `github` | çerçeveli düğme | `GlassButton asChild` + `<a>` | Press |
| Now kartı | koyu kart | `GlassCard live` | Hold |
| Bildiri cümlesi | koyu panel | düz panel, iri metin (camın büktüğü zemin metni olarak da iş görür) | — |
| Work | iki sütunlu satırlar | `GlassAccordion` (haplar açılınca problem / approach / learned kartı); `learned === "TODO"` görünür işaret kalır | Expand |
| iMirror durumu | metin rozet | `GlassBadge` tek kelime (ör. "New"); kelime `content/site.ts`'te | Flow |
| Log, stack, languages | tablo ve panel | düz paneller (cam değil) | — |
| Contact başlığı | tıklayınca dil değişir | `GlassTabs` ile en / tr / de / ku; tıklayarak dönme egg'i korunur | Travel |
| E-posta kopyalama bildirimi | `app/lib/toast.ts` | `GlassToaster` kökte bir kez, `toast.success(...)` | Arrive |
| ⌘K paleti | `CommandPalette.tsx` | `GlassSearch` (bkz. Faz 4) | Find |

Satır yükseklikleri kitin tablosundan: nav 40 px satır (`md`), hero düğmeleri 48 px (`lg`).
Cam düğmeler arası en az 8 px (6 px altında birbirine erir).

## 5. Kararlar

| No | Soru | Karar |
|---|---|---|
| G1 | Zemin | **ikisi de** (açık/koyu tema): `ember` = koyu, `daylight` = açık; ilk açılışta `prefers-color-scheme`, nav tema düğmesi ve ⌘K `Toggle theme` ile değiştirilir, `localStorage` (`chesen:theme`) ile saklanır (`?bg=` geçici ekran görüntüsü geçersiz kılma) |
| G2 | Font | **Host Grotesk 700** (başlıklar, `--font-display`), **Schibsted Grotesk** (metin ve kontroller, `--font-body`/`--font-ui`), **Martian Mono** (kod, ⌘K komutları, tarihler, numaralar, stack notları, `--font-mono`), **Instrument Serif italik** (vurgu, `--font-accent`, yalnız bildiri cümlesi ve `say hello.` başlığı); Cal Sans, Geist, Geist Mono kaldırıldı. **17 Aralık 2026:** vurgu fontu Switzer Italic oldu (marka rehberi v1.0.2, `docs/brand/`) |
| G3 | İş bölümü | Antigravity yazar; Claude orkestra eder ve inceler |
| G4 | Ekstralar | ⌘K → GlassSearch, bir `sweepPage` geçişi (yeri yalnız `.overlay/AGENTS.md`'de), GitHub README görsellerinin yenilenmesi: üçü de var |
| G5 | Dil | İngilizce (değişmedi) |
| G6 | Contact dil seçimi | **sekmeler kaldırıldı** (11 Aralık 2026, yayından sonra): dil yalnız `say hello.` başlığına tıklayarak değişir; § 4'teki Contact `GlassTabs` satırı geçersiz |

## 6. Kurallar (önceki plandan devam, ek olarak)

- `AGENTS.md` ve [`redesign-plan.md`](redesign-plan.md) § 4'teki bütün kurallar aynen geçerli:
  uydurma metin yok, özel isimler küçük harf yazılmaz, ikinci projenin kod adı ve konusu hiçbir
  yerde geçmez, overlay kancalarına ve `Mark.tsx` geometrisine dokunulmaz, force-push yok,
  `main`'e push yok.
- Yeni her kelime (düğme etiketleri, `pendingLabel`, `successLabel`, rozet kelimesi, arama
  katmanlarının adları) `content/site.ts`'e girer; yoksa kullanıcıya sorulur.
- **Hallmark:** Floor 0 FAIL. `components/liquid-glass/` kitin dokunulmaz kodu: sloplint bu
  klasörü taramaz (komutta yalnız `app/` dosyaları verilir); kitin kendi renkleri Hallmark
  damgasında "vendored, unedited" gerekçesiyle not edilir. Cam bileşenlere verilen renk sınıfları
  token'dan gelir (`bg-[var(--color-accent)]`), `bg-orange-500` gibi ham Tailwind rengi değil.
- **Erişilebilirlik:** her cam kontrolün `aria-label`'ı ya da görünür etiketi var; klavye ile
  nav, akordeon, arama ve palet kısayolları (⌘K, J K L, konami) çalışır.
- **Performans:** ilk ekran metni WebGL beklemeden görünür (LCP metin); kit yalnız istemcide
  yüklenir, cam bileşenler ilk boyamadan sonra canlanır. 375 px'te yatay taşma yok. Arka plan
  animasyonu sekme görünmezken durur.

## 7. Fazlar

Toplama dalı: `glass` (`docs/glass-plan`'dan; o da `main`'in üstünde). Faz dalları `glass-<no>-<ad>`, PR'lar `glass`'a, sıralı.
`glass` → `main` PR'ı son fazdır; o ana kadar canlı site değişmez.

| Faz | İş | Dosyalar (başlıca) |
|---|---|---|
| 1 | Kit kurulumu (shadcn, `@ui-sdk`, Hugeicons), `components.json`, `@source`; iki zemin ve iki font seti, sorgu parametresiyle; dört kombinasyonun ekran görüntüleri. **Sonunda dur, seçim bekle.** | `components.json`, `components/liquid-glass/**` (kurulum), `app/tokens.css`, `app/globals.css`, `app/layout.tsx` (yalnız font satırları), yeni `app/components/Backdrop.tsx` |
| 2 | Seçilmeyen zemin/fontu sil; nav (`GlassTabs` + ⌘K düğmesi), hero düğmeleri, now kartı | `Nav.tsx`, `Hero.tsx`, `Now.tsx`, `Backdrop.tsx`, `content/site.ts` |
| 3 | Work akordeonu, iMirror rozeti, contact dil sekmeleri, `GlassToaster` ile kopyalama bildirimi; log/stack/languages düz panel olarak yeni zemine uyar | `Work.tsx`, `Contact.tsx`, `About.tsx`, `Stack.tsx`, `app/lib/toast.ts` |
| 4 | ⌘K → `GlassSearch`: katmanlar sections, projects, commands, links; gizli egg komutları (`git blame`, `sudo hire chesen`, `rm -rf /`, `./mvnw spring-boot:run`, `flip`, `discover`, `deutsch`, selamlar) listede görünmez, yalnız tam yazılınca sonuç olur. Mevcut egg davranışları ve kısayollar korunur. Ayrıca `.overlay/AGENTS.md`'deki "glass: sweep" maddesi (varsa) bu fazda yapılır; ayrıntısı public dosyalara, commit'lere ve PR metnine yazılmaz. | `CommandPalette.tsx` (yerini alan bileşen) |
| 5 | 404, OG görseli, print stili, egg'ler (screensaver, birthday, konami) yeni yüzeyde; Hallmark süpürmesi `--kept`, `.hallmark/compare.html`; 375/1440 kontrolü; Lighthouse mobil | `not-found.tsx`, `opengraph-image.tsx`, `eggs/*` |
| 6 | GitHub profil README: `chesendev-glass` (yerel Vite projesi) ile hero ve work görsellerini seçilen tasarımla yeniden üret; `<picture>` + `prefers-color-scheme` ile koyu (ember) ve açık (daylight) sürüm; eksikse bir stack kartı. Ayrı repo: `chesendev/chesendev`, kendi PR'ı | `chesendev/chesendev`: `README.md`, `assets/readme/*` |
| 7 | Yayın: kullanıcı onayıyla `glass` → `main` | — |

Her PR'dan önce: `npm run build`, `npm run lint` (yeni hata yok), sloplint `--render`
(`redesign-plan.md` § 5). PR metninde: ne değişti, sloplint özeti, ekran görüntüsü yolları,
açık sorular.

## 8. Kabul ölçütleri

- 1280 x 800 ilk ekranda: başlık, okul satırı, alt satır, `email me`, now kartı (değişmedi).
- `email me` gerçekten kopyalar, düğme başarıya erir, toast çıkar; panoya erişim reddedilirse
  `mailto:` açılır.
- WebGL2 kapalıyken (Chrome `--disable-webgl`) site eksiksiz okunur ve kullanılır.
- Azaltılmış harekette zemin ve cam durur.
- ⌘K, J K L, konami, tıklayarak dil değiştirme, logo jesti, print-to-CV çalışıyor.
- sloplint Floor 0 FAIL; `--kept` önceki linklerin hepsini korur.
- `npm run build` temiz; `.overlay/` yokken de geçiyor.

## 9. Riskler

- `@ui-sdk` beta: sürümler kilitlenir, güncelleme ayrı PR'da yapılır.
- Kit Next.js'te değil Vite'ta geliştirildi: kurulum sonrası statik export'ta (`out/`) camın
  çalıştığı Faz 1'de doğrulanır.
- Daylight zemininde turuncu metin kontrastı düşük kalabilir: vurgu açık temada koyulaştırılır
  (aynı ton, düşük L), token'da.
- Tek WebGL2 bağlamı ve hareketli zemin mobil pilde yük olabilir: zemin animasyonu yavaş ve
  sekme gizliyken durur; Faz 5'te ölçülür.

## 10. Devir notu

| Faz | Durum | PR |
|---|---|---|
| 0 | plan ve skill yazıldı (Claude) | `docs/glass-plan` |
| 1 | bitti: kit, iki zemin ve iki font denemesi `glass`'a birleştirildi (Antigravity yazdı, Claude inceledi) | #22 → `glass` |
| 2 | bitti: kabuk (GlassTabs + ⌘K + tema düğmesi, ember/daylight tema sistemi, yalnız kit fontları, `resetAfter={3000}`, düşük tint now kartı, sabit `@ui-sdk` sürümleri) `glass`'a birleştirildi (Antigravity yazdı, Claude inceledi) | #23 → `glass` |
| 3 | bitti: bölümler (Work `GlassAccordion` + iMirror `GlassBadge`, Contact dil `GlassTabs`, kökte `GlassToaster` + `toast.success`, düz panellerle log/stack/languages, Hero `GlassActionButton` etiket hizalama) `glass`'a birleştirildi (Antigravity yazdı, Claude inceledi) | #24 → `glass` |
| 4 | bitti: ⌘K → `GlassSearch` (sections/projects/commands/links katmanları, gizli egg komutları tam eşleşmeyle, Escape + odak geri dönüşü, kısayol uyumu) + overlay'deki bekleyen iş `glass`'a birleştirildi (Antigravity yazdı, Claude inceledi) | #25 → `glass` |
| 5 | bitti: cila ve doğrulama (yeni font seti Host Grotesk 700 / Schibsted Grotesk / Martian Mono / Instrument Serif italik, 404, OG görseli, print-to-CV, egg'ler, paket küçültme, now kartından `live` kaldırıldı); Lighthouse mobil (yerel, GPU'suz) medyan: Performance 58, TBT ~10,4 s, CLS 0, LCP 2,26 s. TBT kitin tek seferlik WebGL2 shader derlemesi; kit kuralları yüzünden aşılmadı, ayrıntı #26'da (Antigravity yazdı, Claude Code bitirdi ve inceledi) | #26 → `glass` |
| 6 | bitti: profil README'nin hero ve work kartları yeni tasarımla, ember (koyu) ve daylight (açık) iki sürüm, `<picture>` + `prefers-color-scheme`; stack kartı hero'da (Claude Code) | chesendev/chesendev#7 |
| 7 | bitti: `glass` → `main` yayını, kullanıcı önceden onayladı (11 Aralık 2026); overlay'deki bekleyen iş de aynı anda birleşti; deploy başarılı, canlıda iki tema, ⌘K, tema düğmesi ve e-posta kopyalama doğrulandı. #21'in içeriği bu birleştirmeyle `main`'e girdi (Claude Code) | #27 → `main` |
