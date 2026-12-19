---
title: "chesen.dev — Marka v1.0.1 uygulama planı"
author: Mehdi Osmanoğlu
date: 2026-12-17
rehber: chesen-design-system.md v1.0.2
---

# chesen.dev · Marka uygulama planı

Bu belge, marka rehberinin chesen.dev'e uygulanmasını adım adım tarif eder. Rehber yavaş değişen kararları tutar. Bu plan iş bitince kapanır.

Depodaki `AGENTS.md`, `docs/design/redesign-plan.md` § 4–5 (Hallmark) ve Liquid Glass kit kuralları bu planla birlikte bağlayıcıdır. Çakışmada depo kuralı geçerlidir.

## Kapsam ve sıra

| Faz | Adım | Durum |
| --- | --- | --- |
| 1 · Şimdi | 1. Renk token'ları ve köşe yarıçapı | Yapılacak |
| 1 · Şimdi | 2. Backdrop ve cam tonu | Yapılacak |
| 1 · Şimdi | 3. `theme-color` | Yapılacak |
| 1 · Şimdi | 4. Contact band and mountain panorama | Pending approval of the SVG artwork |
| 1 · Şimdi | 5. Vurgu fontu: Switzer | Yapılacak |
| 1 · Depo dışı | 6. Alan adı yönlendirmeleri | Kullanıcı yapar |
| 2 · Ertelendi | 7. Font sadeleştirme | Koşula bağlı |

**Faz 2'nin koşulu:** Java / Spring Boot projesi yayında ve GitHub'da öne çıkan üç proje hazır.

## Faz 1

### 1 · Renk token'ları ve köşe yarıçapı

Yalnızca `app/tokens.css` değişir. Token adları korunur, değerler değişir. Bileşen dosyalarına yeni renk yazılmaz.

| Token | Koyu (ember) | Açık (daylight) |
| --- | --- | --- |
| `--color-paper` | charcoal `#191919` | krem `#FFF3E8` |
| `--color-paper-2` | ink %6 karışım | ink %6 karışım |
| `--color-paper-3` | ink %12 karışım | ink %12 karışım |
| `--color-ink` | krem | charcoal |
| `--color-ink-2` | ink %85 karışım | ink %85 karışım |
| `--color-muted` | ink %70 karışım | ink %70 karışım |
| `--color-rule` | ink %15 karışım | ink %15 karışım |
| `--color-rule-2` | ink %50 karışım | ink %50 karışım |
| `--color-accent` | şeftali `#FFE0C9` | terracotta `#78260C` |
| `--color-accent-deep` | accent %85 + ink | accent %85 + ink |
| `--color-accent-soft` | accent %18 + paper | accent %18 + paper |
| `--color-accent-ink` | charcoal | krem |
| `--color-focus` | şeftali | terracotta |
| `--radius-card` | 8px | 8px |

- Karışımlar `color-mix(in srgb, A x%, B)` ile yazılır.
- Karışım token'ları hem `:root` hem `[data-backdrop="daylight"]` bloğunda yeniden yazılır, çünkü özel özellikler tanımlandıkları yerde çözülür.
- `--color-error`, `--color-success`, overdrive yeşilleri ve baskı bloğu olduğu gibi kalır. Bu renklerin yeni zeminde kontrastı ölçülür, 4,5:1'in altındaysa yalnızca açıklığı ayarlanır.
- `--mark-*` token'ları yeni paletten beslenmeye devam eder. `Mark.tsx`'e dokunulmaz.
- Keep the accent description in `--why-orange` consistent with the console, command palette, and footer copy in `content/site.ts`. Ask the site owner before changing this copy.

**Kabul:** İki temada her metin ve zemin çifti ölçüldü, ana metin en az 4,5:1, anlam taşıyan sınır en az 3:1. `globals.css` ve bileşenlerde token dışında renk kalmadı.

### 2 · Backdrop ve cam tonu

- `--backdrop-blob-*` değerleri terracotta ve şeftali ailesine çekilir. Opaklık bugünkü seviyenin altında kalır.
- `--backdrop-type` yeni ink ile yeniden yazılır.
- Cam kontrollerin tonu gerekiyorsa yalnızca `--glass-tint` ile verilir. `components/liquid-glass/` düzenlenmez.

**Kabul:** Cam kontrollerdeki metin, arkadan en açık ve en koyu leke geçerken de 4,5:1'i koruyor. Hareket azaltma tercihinde arka plan duruyor.

### 3 · `theme-color`

- Mobil tarayıcı çubuğu temaya uymalı: koyu temada `#191919`, açık temada `#FFF3E8`.
- `layout.tsx` içindeki `<head>` betiklerine dokunulmaz. Önce Next.js 16 belgelerine bakılır (`node_modules/next/dist/docs/`). Varsayılan değer `viewport` dışa aktarımıyla verilir. Tema değiştikçe `app/lib/theme.ts` içindeki `applyTheme` meta etiketini günceller.

**Kabul:** Telefonda tarayıcı çubuğu ilk açılışta ve tema düğmesine basınca doğru renge geçiyor.

### 4 · Contact band and mountain panorama

- Review `public/brand/mountain-panorama.svg` and the simplified `public/brand/mountain-panorama-small.svg` against section 05 of the guide. Use the LinkedIn card as a reference if available. Present the artwork for approval before integration.
- Onaydan sonra `Contact.tsx` içindeki alt bölüm sayfanın tek terracotta bandı olur. Bant içinde metin, bağlantı ve odak halkası krem kalır.
- Align the panorama with the bottom edge of the band and keep it clear of the text. Set `aria-hidden="true"` and `focusable="false"` on the decorative SVG.
- 320 px genişlikte iki zirve de görünür. Görünmüyorsa küçük sürüm kullanılır.
- Metinler `content/site.ts`'ten gelir. Yeni metin gerekirse kullanıcıya sorulur.

**Kabul:** Bant sayfadaki tek terracotta alan. Ekran okuyucu SVG'yi atlıyor. Dar ekranda zirveler kesilmiyor.

### 5 · Vurgu fontu: Switzer

- Instrument Serif'in yerini Switzer Italic alır. Kapsam yalnızca `--font-accent` kullanan yerlerdir.
- Switzer, ITF Free Font License ile gelir. Depo herkese açık olduğu için font dosyaları depoya eklenmez. Font, Fontshare'in kendi gömme koduyla (Fontshare API) yüklenir. Yalnızca gerekli ağırlık ve italikler istenir, `display=swap` kullanılır.
- `layout.tsx` içinde `Instrument_Serif` içe aktarımı, tanımı ve `className`'deki değişkeni kaldırılır. `<head>` betiklerine dokunulmaz. Gömme bağlantısı betiklerden ayrı eklenir ya da `globals.css` içinde yüklenir.
- `--font-accent: "Switzer", var(--font-host-grotesk), sans-serif;` Baskı bloğundaki Georgia yedeği kalır.
- Vurgu anlarında `font-style: italic` ve 300–400 ağırlık kullanılır.
- Test the full set of greeting languages and the glyphs `Çç Ğğ İı Öö Şş Üü Êê Îî Ûû ·`. Stop and report missing glyphs before proceeding.

**Kabul:** Depoda Switzer dosyası yok. “say hello.” ve diğer vurgu anları Switzer Italic ile görünüyor. Font yüklenmezse yedek düzgün. CLS artmadı.

### 6 · Alan adı yönlendirmeleri (depo dışı)

Site GitHub Pages'te statik export olarak yayında. GitHub Pages bir depo için tek özel alan adı kabul eder ve statik export'ta yönlendirme kuralı çalışmaz. Bu yüzden mehdiosmanoglu.com ve osmanog.lu yönlendirmesi depoda değil, alan adı tarafında kurulur.

- Hedef: iki alan da kalıcı (301) olarak `https://chesen.dev` adresine, yol korunarak yönlenir.
- Kayıt firmasının URL yönlendirmesi HTTPS sunmuyorsa, alanın DNS'i HTTPS'li yönlendirme kuralı destekleyen bir sağlayıcıya taşınır.

**Kabul:**

```sh
curl -sI https://mehdiosmanoglu.com/ | grep -iE "^(HTTP|location)"
curl -sI http://osmanog.lu/ | grep -iE "^(HTTP|location)"
```

İki komut da `301` ve `chesen.dev` adresini göstermeli.

## Faz 2 · Ertelendi

### 7 · Font sadeleştirme

- `layout.tsx`'te Host Grotesk bugün yalnızca `weight: "700"` ile yükleniyor. `weight` satırı kaldırılır, değişken font tüm ağırlıklarla gelir.
- `--font-body` ve `--font-ui` Host Grotesk'e bağlanır. Schibsted Grotesk yüklemesi, sınıfı ve token'daki yedeği kaldırılır. Switzer vurgu olarak kalır.
- `--display-weight` 700'den 600'e iner. Sitede 400, 500 ve 600 dışında ağırlık kalmaz.
- Başlıklarda `text-wrap: balance`, gövdede `text-wrap: pretty`, tarih ve tablolarda `tabular-nums`.

**Acceptance.** Compare heading wraps at the same viewport width and check for layout shifts. Verify that `Çç Ğğ İı Öö Şş Üü Êê Îî Ûû ·` renders correctly at each weight.

## Her faz sonunda kabul kontrolü

1. `npm run build` ve `npm run lint` geçiyor. Yeni lint hatası eklenmedi.
2. Hallmark sloplint'te Floor FAIL sayısı artmadı (`redesign-plan.md` § 5).
3. 320, 390, 768, 1024 ve 1440 px genişliklerde iki tema kontrol edildi. %200 yakınlaştırmada yatay taşma, kesilen metin veya menü altında gizlenen başlık yok.
4. Tab, Enter, Escape ve ⌘K ile gezinti, hareket azaltma ve baskı önizlemesi kontrol edildi.
5. Ölçülen kontrastlar ve ekran görüntüleri PR açıklamasına eklendi.

## Sonraki iş

Profil README'deki ember ve daylight görselleri eski turuncu paletle üretildi. Site birleştikten sonra aynı paletle yenilenir (`chesendev/chesendev`).
