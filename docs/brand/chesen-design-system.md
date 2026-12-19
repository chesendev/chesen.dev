---
title: "chesen. — Kişisel marka ve tasarım sistemi"
author: Mehdi Osmanoğlu
version: "1.0.2"
date: 2026-12-17
status: donduruldu
tags: [chesen, branding, design-system]
---

# chesen.

*Swiss typography, contour lines, and a single accent color.*

**Mehdi Osmanoğlu · chesen.dev · Görsel kimlik rehberi v1.0.2**

Bu belge chesen.dev, GitHub, LinkedIn ve Chesen projelerinde ortak görsel dili tanımlar. LinkedIn kartı onaylanan ilk uygulamadır. Diğer yüzeyler için aşağıdaki düzenler başlangıç önerileridir. Slogan bir yaratıcı yön önerisidir. Her yüzeyde kullanılması gerekmez.

Bu depodaki kopya kısaltılmıştır, tam sürüm yazardadır.

Bu rehber yavaş değişen marka kararlarını tutar. chesen.dev'e özgü dosya, kod ve kabul adımları ayrı belgededir: `chesen-dev-uygulama-plani.md`.

## 01 / Kimlik

**Set the chesen. wordmark above a mountain panorama on a terracotta background.** Keep a clear gap between the letters and the ridgeline so the name stays legible at small sizes.

The reader should notice the **chesen.** wordmark first, then the terracotta dot, then the fine contour lines. Use a single mark for small profile images. Reserve the full panorama for wide covers.

| Referans | Benimsediğimiz özellik | Chesen'daki karşılığı |
| --- | --- | --- |
| Swiss International Style (Müller-Brockmann, *Grid Systems*; Ruder, *Typography*) | Izgara, sola hizalama, tek vurgu, boşluk ve ağırlıkla hiyerarşi | 12 sütunlu asimetrik ızgara, sola yaslı başlıklar, tema başına tek vurgu rengi |
| [RETINAA](https://retinaa.ch/work/new-swiss-passport) | Landscape as a compositional element | Contour lines follow the slope of the ridge and balance the asymmetric layout. |
| [Swiss Typefaces](https://www.swisstypefaces.com/read/swiss-passport/) | Harf biçimi, aralık ve ağırlıkla hiyerarşi | Sıkı dizilmiş küçük harfli logo, açık ve okunaklı başlıklar |
| [Vercel](https://vercel.com/) | Teknik içeriği öne çıkaran bilgi yoğunluğu | Kolay taranan proje listeleri, kısa etiketler, ölçülü etkileşimler. Görünümü (Geist, koyu cam kartlar, gradyan ağlar) alınmaz. |
| Topographic illustration | Depth through line spacing | Group the contours along the lower edge and leave the area around the wordmark clear. |

Referanslardan kompozisyon ilkelerini al. İsviçre haçı, pasaport ibareleri ve başka markaların logoları Chesen kimliğine ait değildir.

## 02 / İsim, imza ve alan adları

- **chesen.** görsel imzadır. Tamamı küçük harfli yazılır. Sonundaki nokta dolu dairedir.
- **chesen.dev** alan adıdır. Sonuna ikinci nokta eklenmez. Bağlantı olarak kullanıldığında metin seçilebilir ve tıklanabilir kalır.
- **Mehdi Osmanoğlu** CV, yazı künyesi ve profesyonel profillerde kullanılır. Türkçe karakterleri koru.
- **M.** kişisel imza için alternatif bir işarettir. Tek, akıcı, hafif açılı bir çizgi ve küçük renkli nokta kullan. Logo ve imzayı aynı köşeye sıkıştırma.

Logo çevresinde en az küçük “e” harfinin yarı yüksekliği kadar boşluk bırak. Dar alanlarda önce logonun okunurluğunu kontrol et. Favicon için noktalı küçük “c” monogramını dene. Özel **chesen.** logosunu metin fontuyla yeniden dizme.

### Logo varyantları

| Varyant | Zemin | Harfler | Nokta | Kullanım |
| --- | --- | --- | --- | --- |
| Açık | Krem | Charcoal | Terracotta | Site açık tema, CV, belgeler |
| Koyu | Charcoal | Krem | Şeftali | Site koyu tema, koyu GitHub kapakları |
| Sticker | Terracotta veya görsel | Charcoal | Terracotta | LinkedIn kartı, fiziksel sticker |

**Sticker varyantı konturla vardır.** Krem kontur harflerin ve noktanın tamamını çevreler. Terracotta ile charcoal arasındaki kontrast 1,74:1'dir ve terracotta nokta terracotta zeminde kaybolur. Kontur olmadan bu varyantı kullanma. Kontur kalınlığı için başlangıç değeri harf gövdesi kalınlığının yarısıdır. Telefon önizlemesinde %100 ölçekte doğrula.

### Alan adları

| Alan | Görev |
| --- | --- |
| **chesen.dev** | Tek kanonik adres. CV, e-posta imzası, LinkedIn ve GitHub bağlantıları buraya gider. |
| mehdiosmanoglu.com | 301 ile chesen.dev'e yönlenir. Adıyla arama yapan işverenleri yakalar. |
| osmanog.lu | 301 ile chesen.dev'e yönlenir. İleride kısa bağlantı alanı olarak ayrılabilir. |

Yönlendirilen alanlarda ayrı içerik yayınlama. Aynı içeriğin üç adreste görünmesi tutarlılığı ve arama sıralamasını böler.

## 03 / Renk

| Ad | HEX | Görev |
| --- | --- | --- |
| Deep Terracotta | `#78260C` | Marka zemini, açık temada bağlantı ve imza noktası |
| Warm Peach | `#FFE0C9` | Koyu temada vurgu, seçili durum, ikincil yüzey |
| Soft Cream | `#FFF3E8` | Açık tema zemini, koyu yüzeylerde yazı, sticker konturu |
| Charcoal | `#191919` | Gövde metni, teknik çizimler, koyu tema zemini |

**Ölçülmüş eşleşmeler.** Krem üzerine charcoal 16,1:1, terracotta üzerine krem 9,2:1, charcoal üzerine şeftali 14,0:1, terracotta üzerine şeftali 8,1:1. Terracotta ile charcoal 1,74:1, şeftali ile krem 1,15:1. Bu iki çifti küçük yazıda ve anlam taşıyan ince çizgilerde kullanma.

### Türetilmiş tonlar

Yeni renk ekleme. Gereken her ara tonu mürekkep (ink) ile zemini (paper) `color-mix(in srgb, …)` ile karıştırarak üret.

| Rol | Token | Karışım | Kontrast (açık · koyu) | Kural |
| --- | --- | --- | --- | --- |
| İkincil metin | `--color-muted` | ink %70 | 6,25:1 · 8,40:1 | Tarih, açıklama, meta bilgi |
| Anlam taşıyan sınır | `--color-rule-2` | ink %50 | 3,30:1 · 4,89:1 | Form alanı, seçili satır |
| Ayraç | `--color-rule` | ink %15 | dekoratif | 1 px yatay çizgiler, tablo satırları |

Token adları chesen.dev'deki `app/tokens.css` ile aynıdır. Diğer yüzeyler de bu adları kullanır.

Hiyerarşiyi önce boyut, ağırlık ve boşlukla kur. Ton gerekiyorsa yukarıdaki karışımları kullan. Ink %60 ve altını metinde kullanma. Açık temada %60 4,48:1, %40 2,48:1 kalır.

### Vurgu disiplini

- Tema başına bir vurgu var: açık temada terracotta, koyu temada şeftali.
- Vurgu yalnızca bağlantıda, aktif durumda, odak halkasında ve imza noktasında görünür. Başlıklar ve gövde ink rengindedir.
- Terracotta panel sayfa başına en fazla bir kez kullanılır (chesen.dev'de Contact bandı). Üzerindeki metin, bağlantı ve odak halkası iki temada da kremdir. Açık temanın terracotta odak halkası terracotta panelde görünmez.
- İçerikte gradyan yok. Tek istisna chesen.dev'in arka plan katmanıdır (Backdrop): Liquid Glass kontrollerinin kırdığı ışık kaynağıdır. Yalnızca terracotta ve şeftali ailesinde, düşük opaklıkta, içeriğin arkasında kalır.
- Açık sayfanın ortasına süs amaçlı koyu bölüm ekleme.

```css
:root {
  --terracotta: #78260C;
  --peach: #FFE0C9;
  --cream: #FFF3E8;
  --charcoal: #191919;
  color-scheme: dark;
  --color-paper: var(--charcoal);
  --color-ink: var(--cream);
  --color-accent: var(--peach);
  --color-accent-ink: var(--charcoal);
  --color-muted: color-mix(in srgb, var(--color-ink) 70%, var(--color-paper));
  --color-rule-2: color-mix(in srgb, var(--color-ink) 50%, var(--color-paper));
  --color-rule: color-mix(in srgb, var(--color-ink) 15%, var(--color-paper));
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
}
:root[data-backdrop="daylight"] {
  color-scheme: light;
  --color-paper: var(--cream);
  --color-ink: var(--charcoal);
  --color-accent: var(--terracotta);
  --color-accent-ink: var(--cream);
}
.panel-terracotta {
  --color-paper: var(--terracotta);
  --color-ink: var(--cream);
  --color-accent: var(--cream);
  --color-muted: color-mix(in srgb, var(--color-ink) 70%, var(--color-paper));
  --color-rule-2: color-mix(in srgb, var(--color-ink) 50%, var(--color-paper));
  --color-rule: color-mix(in srgb, var(--color-ink) 15%, var(--color-paper));
}
```

`color-scheme`, kaydırma çubuklarının ve yerel form kontrollerinin temaya uymasını sağlar. Türetilmiş tonlar `:root` üzerinde tanımlı olduğu için tema değişince güncellenir. Alt öğeler hesaplanmış değeri miras alır, bu yüzden terracotta panelde aynı üç satır yeniden yazılır. Panelde ikincil metin 5,33:1 kalır.

## 04 / Tipografi ve düzen

### Aileler

**Host Grotesk tek ana ailedir.** Başlık, gövde ve arayüz aynı aileyi kullanır. Schibsted Grotesk kaldırılır. Geist'e geçilmez. Kişisel ifade anlarında Instrument Serif yerine Switzer Italic kullanılır.

| Rol | Aile | Ölçü, ağırlık ve satır yüksekliği |
| --- | --- | --- |
| Ana başlık | Host Grotesk | `clamp(2.5rem, 6vw, 5.25rem)`, 600, 1.05, harf aralığı −0.035em |
| Bölüm başlığı | Host Grotesk | 24–36 px, 600, 1.15 |
| Gövde | Host Grotesk | 16–18 px, 400, 1.55, en çok 68ch |
| Menü ve düğmeler | Host Grotesk | 14 px, 500, 1.3 |
| Sıra numarası, tarih ve kod | Martian Mono | 13–15 px, 400–500, 1.45 |
| Kişisel ifade ve “say hello.” | Switzer Italic | 300–400, 1.12, sayfada en fazla iki kullanım |

**Gerekçe.** Host Grotesk canlı sitede zaten başlık fontu. 300–800 arası değişken ağırlığı ve Latin Extended desteği var. Türkçe ve Kurmancî karakterleri kapsar. Geist bu dönemde Next.js ve Vercel şablonlarının varsayılan görünümüdür ve kimliği nötrleştirir. Vurgu fontu kullanıcı kararıyla Switzer oldu. Switzer de grotesk olduğu için vurgu farkı aileyle değil, italik biçim ve daha ince ağırlıkla kurulur. Host Grotesk ile Switzer aynı satırda düz biçimde yan yana kullanılmaz.

### Kurallar

- En fazla üç ağırlık kullan: 400, 500, 600. 700 yok.
- Mono yalnızca veri içindir: tarih, sıra numarası, kod, komut. “Teknik görünsün” diye başlıkta veya gövdede mono kullanma. Martian Mono geniş kalırsa `wdth` eksenini daralt.
- Üç nokta yerine `…` karakterini kullan. Tırnak ve kesmeler kıvrık olsun: “ ” ve ’.
- Tablolarda ve tarih sütunlarında `font-variant-numeric: tabular-nums` kullan.
- Başlıklarda `text-wrap: balance`, gövdede `text-wrap: pretty` kullan.
- Değer ile birim arasına ve `⌘ K` gibi kısayollara bölünmez boşluk koy.
- Üst etiket (eyebrow) ve harf aralığı açılmış büyük harfli etiket kullanılmaz. Hiyerarşi boyut, ağırlık ve boşlukla kurulur. CSS ile büyük harfe çevrilen Türkçe metin olursa `lang="tr"` gerekir. Aksi halde “izmir” “IZMIR” olur, “İZMİR” olmaz. Sayfa dili içeriğe göre `en`, `tr` veya `ku` olarak ayarlanır.
- Suisse Int'l gibi lisanslı aileler kapsam dışındadır. Deneme sürümleri yayında kullanılmaz.
- Switzer, ITF Free Font License ile gelir. Kendi siteni için barındırma serbesttir. Dosyaları herkese açık bir depoda paylaşmak, alt kümelemek veya biçimini dönüştürmek yasaktır. chesen.dev deposu herkese açık olduğu için Switzer Fontshare API üzerinden yüklenir ve font dosyaları depoya girmez.

### Izgara ve boşluk

- 12 sütunlu ızgarayı asimetrik kullan. Açılış 7 + 5. Varsayılan 50/50 bölme yok.
- Başlıklar ve açılış sola hizalıdır. Ortalanmış açılış bloğu kullanılmaz. LinkedIn kartı bir sayfa değil, kart olduğu için bu kuralın dışındadır.
- Tüm boşluklar mevcut boşluk ölçeğinden gelir. Ham piksel değeri yazma. Yeni değer gerekirse 8 px'in katını seç.
- Bölümün alt boşluğu üst boşluğundan biraz fazla olsun. Göz bunu dengeli algılar.
- Bölümleri ve tablo satırlarını 1 px `--color-rule` ile ayır. Kalın kenarlık ve gölge kullanma.
- İçerik kutularında köşe yarıçapı 0–8 px olsun. Kapsül ve daire biçimleri etkileşimli öğelere ayrılır: navigasyon, düğmeler ve cam kontroller. Etiketler ve rozetler düz kalır. Kapsül biçimli bir etiket düğme gibi okunur.

### Ekran genişliğine göre yerleşim

| Genişlik | Izgara | Davranış |
| --- | --- | --- |
| 60rem üstü | 12 sütun | Açılış 7 + 5. Menü tek satır, proje adı ve teknoloji ayrı sütunlarda. |
| 40rem üstü ile 60rem arası | 8 sütun, 24 px kenar | Tanıtım ve now alt alta. Uzun proje adının altına teknoloji satırı geçebilir. |
| 40rem ve altı | 4 sütun, 16 px kenar | Önce tanıtım ve iletişim, sonra now. Sığmayan bağlantıları tek menüde topla. Dokunma alanı en az 44 × 44 px. |

## 05 / Motifler

| Motif | Çizim ilkesi | Uygun yer |
| --- | --- | --- |
| Mountain contours | Draw a single group of contour lines that enter from one edge and never cross. | Website hero, GitHub banner, presentation cover |
| Yörünge | Az sayıda meridyen, tek eğik elips ve bir düğüm noktası | Sistemler, bağlantılar ve teknoloji projeleri |
| Terracotta nokta | Logodaki daireyi bir kez tekrarla | İmza, terminal imleci, yörünge düğümü |
| Teknik piktogram | Tutarlı çizgi ağırlığı, az parça, açık iç boşluk | Proje ikonu, sticker, navigasyon |

Bir yüzeyde bir ana motif seç. Serbest çizilmiş topoğrafyayı gerçek bir bölgenin ölçülmüş haritası gibi sunma.

### Signature motif · Mountain panorama

Alçak ve uzun bir silüet çiz. Soldaki daha küçük zirveden ortada bir vadiye in, sağda daha yüksek bir sırtla yüksel. Dağların içindeki ince şeftali çizgiler yamaçların yönünü izlesin. Terracotta dolgu arka planla bütünleşsin. Motif küçüldüğünde önce çizgi sayısını azalt, iki zirve arasındaki farkı koru.

Keep the wall silhouette, orbital sphere, and developer icons in the separate sticker set. The two-element layout applies only to the digital card.

## 06 / Hareket ve cam

- Arayüz geçişleri 120–220 ms sürer, giriş animasyonları en çok 420 ms.
- Yalnızca opaklık ve en çok 4 px yer değiştirme kullan. Tüm geçişlerde tek eğri: `--ease-out`.
- Bağlantı alt çizgisi ve odak halkası gibi küçük geri bildirimlere öncelik ver.
- Hareket azaltma tercihinde her şey geçişsiz açılır.
- Renk tek başına bir durumun tek göstergesi olmasın.
- Kaydırma ve imleç tarayıcının kendi davranışında kalır.

**Cam yalnızca etkileşimli kontrollerde kullanılır.** chesen.dev'de bu iş Liquid Glass UI kitiyle yapılır: navigasyon sekmeleri, ⌘K, tema düğmesi, eylem düğmeleri, akordeon, bildirim. İçerik kartları ve metin blokları düz zemindedir. Kitin dosyaları düzenlenmez. Renk yalnızca `--glass-tint`, prop ve `className` ile verilir. Yedek görünüm ve hareket azaltma kitin kendi davranışıdır.

Cam üzerindeki metin, arkadan krem, şeftali, terracotta veya charcoal geçtiğinde de en az 4,5:1 kalmalıdır. İkincil metin bu sınıra yakın düşer, bu yüzden cam kontrollerde ikincil metin rengi kullanma.

## 07 / Sınırlar

Aşağıdakiler bu sistemin dışında kalır:

- Mor-mavi gradyanlar, neon hacker temaları, içerik kartlarında cam, aşırı yuvarlatılmış kartlar
- Sürekli dönen küreler, nabız atan düğmeler, logo kalabalığı
- Yumuşak kaydırma kütüphaneleri, özel imleç, film grain, chesen.dev Backdrop'ı dışında ışık katmanı
- Yan yana üç eşit kartlı özellik satırı, ortalanmış açılış bloğu
- Arayüzde ve metinlerde emoji
- “Seamless”, “elevate”, “unleash” gibi kalıp pazarlama sözcükleri. Metin somut olsun ya da hiç olmasın.

Teknik ayrıntılar metnin okunmasını engellediğinde önce dekorasyonu azalt.

## 08 / Yüzeyler

### chesen.dev

**Swiss düzen ve Liquid Glass kontroller.** Sayfayı yazı boyutları, hizalama ve boşluklarla kur. Cam yalnızca etkileşimli kontrollerdedir. Arka plan katmanı terracotta ve şeftali ailesindedir.

- **Üst menü** — Sol üstte chesen. imzası. work / about / contact sekmeleri, ⌘K ve tema düğmesi cam kontrollerdir.
- **Açılış** — Solda “computer science student, year one” ve Java / Spring Boot tanıtımı, sağda numaralı now listesi. Listeyi düz zeminde, 1 px ayraçlarla tut.
- **Work ve About** — Açılır proje detaylarını, log ve stack tablolarını koru. Tarihleri ve sıra numaralarını aynı dikey çizgide hizala.
- **Contact** — Place the mountain panorama along the bottom of the single terracotta band below the greeting and email link. Keep the contours clear of the text and hide the decorative SVG from screen readers.

Dosya değişiklikleri, sıra ve kabul kontrolleri `chesen-dev-uygulama-plani.md` içindedir. Depodaki `AGENTS.md`, Hallmark kuralları ve Liquid Glass kit kuralları bu rehberle birlikte bağlayıcıdır. Çakışmada depo kuralı geçerlidir ve çakışma rehbere sürüm notuyla işlenir.

### GitHub

Place **chesen.** on the left of the profile README cover and crop the mountain panorama along the lower right edge. Below the cover, use live text for the introduction and three featured projects. Explain what each project does and how to try it. Publish the cover once all three projects work and have documentation. Keep the same alignment on repository covers, changing only the project name and motif. Check both themes and provide alt text for the images.

### LinkedIn

#### Dijital kart · Onaylanan yerleşim

Kartın arka yüzünde yalnızca iki öğe kullan. Ölçüler onaylanan ekran görüntüsündeki kart alanından yaklaşık olarak alınmıştır.

| Öğe | Yerleşim ve görünüm |
| --- | --- |
| Zemin | Düz terracotta `#78260C`. Üst alan boş kalır. |
| **chesen.** | Sticker varyantı (bkz. 02). Kartın yatay ve dikey merkezinde, düz, kart genişliğinin yaklaşık %37'si. |
| Mountain panorama | Center the artwork along the bottom edge at approximately 95% of the card width. The highest peak should reach about 20% of the card height. |
| Boşluk | Logo ile en yüksek zirve arasında kart yüksekliğinin yaklaşık %20'si kadar açık alan kalır. |

Kartın arkasına ek yazı, slogan, QR kod veya başka sticker yerleştirme. Telefon önizlemesinde iki “e” harfinin içini, sondaki noktanın krem konturunu ve dağların köşelerde nasıl kesildiğini kontrol et.

**Kesim notu.** Bu kartta iki sticker da parlak yeşil zemin üzerinden başarıyla ayrıldı. Otomatik kesim şeffaf PNG'yi algılamazsa bu yöntemi dene. Yeşil yalnızca geçici üretim zeminidir. Son görselde kenarlarda yeşil iz kalıp kalmadığını kontrol et.

#### Profil banner'ı · Öneri

Keep the terracotta field wide. Leave the lower left corner clear for the profile photo. Align the wordmark with the visible area and extend the contour lines along the lower right edge. Check desktop and mobile crops separately.

### Diğer yüzeyler

| Alan | İlk uygulama |
| --- | --- |
| CV | Tek sütun, seçilebilir metin, charcoal gövde, terracotta bölüm başlıkları |
| E-posta | İsim, rol ve chesen.dev bağlantısı. Görseller kapalıyken de okunur. |
| Obsidian | Açık ve koyu tema değişkenleri, vurgulu iç bağlantılar, sade kod blokları |
| Sunum | Bir slaytta bir ana fikir, teknik şekillerde ortak çizgi ağırlığı |

## 09 / Ortak kaynak ve bakım

### Önce kaynak dosyalar

Tek bir ana SVG yoksa her yüzey elle yeniden çizilir ve zamanla birbirinden kayar. Yeni bir yüzeye geçmeden önce şu sırayla tamamla:

1. Logo ana SVG'si, üç varyantla: açık, koyu, sticker.
2. Mountain panorama SVGs for wide and narrow layouts. Use fewer contour lines in the smaller version.
3. Noktalı “c” favicon'u: 16, 32 ve 180 px önizlemeleriyle.

### Depo yapısı

Önerilen GitHub deposu **chesen-design-system**.

| Yol | İçerik |
| --- | --- |
| `README.md` | Bu rehber ve sürüm geçmişi |
| `tokens/` | Renk, yazı, boşluk ve hareket değerleri |
| `assets/marks/` | Logo varyantları, M imzası, monogram |
| `assets/motifs/` | Mountain panorama and orbital illustrations |
| `templates/` | GitHub, LinkedIn, CV, sunum ve video şablonları |
| `examples/` | Onaylanmış uygulamaların küçük önizlemeleri |
| `prompts/` | Göreve özgü üretim metinleri, marka rehberinden ayrı tutulur |

Yüzeye özgü uygulama planları bu depoda değil, ilgili projenin deposunda issue veya PR açıklaması olarak yaşar ve iş bitince kapanır.

### AI araçlarıyla çalışma

ChatGPT, Claude, Gemini ve Codex ile çalışırken güncel rehberi ve ilgili SVG'leri bağlam olarak ver. Hazır Swiss design skill'lerini doğrudan kurma. Kendi fontlarını, paletlerini ve efektlerini dayatırlar, bu rehberle çakışırlar (bkz. Ek A). Gerekirse ileride bu rehberden Chesen'e özgü bir skill türet.

### Sürüm politikası

v1.0 donduruldu. Değişiklik yalnızca gerçek bir yüzey uygulanırken çıkan somut bir sorun için yapılır ve sürüm notuyla kaydedilir. Yeni renk, font veya motif denemesi bu sürümde açılmaz. Bir sonraki gözden geçirme chesen.dev uygulaması tamamlandıktan ve GitHub'da öne çıkan üç proje hazır olduktan sonra yapılır.

### Yayın öncesi kontrol

- [ ] İsim, alan adı ve Türkçe/Kürtçe karakterler doğru mu?
- [ ] İlk bakışta ana öğe belli mi?
- [ ] Zemine uygun logo varyantı mı kullanıldı? Sticker varyantında kontur tam mı?
- [ ] Telefon boyutunda ve iki temada metin okunuyor mu?
- [ ] Büyük harfe çevrilen Türkçe metinde `lang="tr"` var mı?
- [ ] Motifler ve yazı tipleri için kullanım hakları uygun mu?
- [ ] Görseller yüklenmediğinde temel bilgi erişilebilir mi?
- [ ] Kullanılan sürüm ve onaylanan varlıklar kayıtlı mı?

## 10 / Sürüm geçmişi

- **v1.0.2 · 17 Aralık 2026** — Vurgu fontu Instrument Serif yerine Switzer Italic oldu. Switzer Fontshare API ile yüklenir, dosyaları depoya girmez. Suisse Int'l deneme sürümü lisans nedeniyle reddedildi.
- **v1.0.1 · 17 Aralık 2026** — chesen.dev deposu okundu ve rehber yayındaki sisteme uyarlandı. Token adları `app/tokens.css` ile eşleşti. Cam kuralı Liquid Glass UI kitine göre yeniden yazıldı. Backdrop gradyanı tek istisna oldu. Üst etiket, depodaki Hallmark kuralı nedeniyle kaldırıldı.
- **v1.0 · 17 Aralık 2026** — Rehber donduruldu. Uygulama adımları ayrı plana taşındı. Geist geçişi iptal edildi; Host Grotesk tek ana aile oldu, Schibsted Grotesk kaldırıldı. Sticker logo varyantı ve alan adı stratejisi tanımlandı. İkincil metin, sınır ve ayraç tonları ölçülmüş kontrastla eklendi. Terracotta panel ve tipografik ayrıntı kuralları eklendi. İki Swiss design skill'i incelendi (Ek A).
- **v0.3 · 17 Aralık 2026** — Canlı site ve depo incelendi. Web tipografisi, iki tema, ortak cam navigasyon, hareket ve ekran ölçüleri için uygulama önerileri eklendi.
- **v0.2 · 17 Aralık 2026** — The two-element LinkedIn card established the mountain panorama as the primary motif. The website and banner guidelines now follow that composition.
- **v0.1 · 17 Aralık 2026** — Marka dili, renkler, tipografi ve motif koleksiyonu tanımlandı.

## Ek A / Swiss design skill değerlendirmesi

İncelenen depolar: [zeke/swiss-design-skill](https://github.com/zeke/swiss-design-skill) ve [peterhadorn/swiss-design-skill](https://github.com/peterhadorn/swiss-design-skill). İkisi de MIT lisanslı. İkisi de genel bir Swiss web görünümü üretir, kişisel bir markayı korumak için yazılmamıştır. Bu yüzden ilkeler alındı, hazır değerler alınmadı.

| Kural | Kaynak | Karar | Chesen'deki karşılığı |
| --- | --- | --- | --- |
| Hiyerarşi için yeni renk tonu ekleme | zeke | Uyarlandı | ink %70 karışım. %40 opaklık açık temada 2,48:1 kaldığı için metinde kullanılmaz. |
| Tek vurgu rengi | ikisi | Alındı | Tema başına bir vurgu |
| Sola hizalı, asimetrik ızgara | peter | Zaten vardı | Açılış 7 + 5 |
| Bir grotesk, bir serif, veri için mono | peter | Uyarlandı | Host Grotesk, Martian Mono ve vurgu için Switzer Italic (kullanıcı kararı). Schibsted çıkar. |
| Vercel şablon estetiğinden kaçınma | peter | Alındı | Geist geçişi iptal |
| En fazla üç ağırlık | peter | Alındı | 400, 500, 600 |
| Kapsül ve daire yalnızca etkileşimde | peter | Alındı | Etiketler düz |
| Üst etiket (eyebrow) | peter | Alınmadı | Depodaki Hallmark kuralı aralıklı büyük harf etiketi yasaklıyor |
| …, kıvrık tırnak, tabular-nums, balance/pretty, bölünmez boşluk | ikisi | Alındı | 04 / Kurallar |
| `color-scheme` ve `theme-color` | ikisi | Alındı | Token'lar ve uygulama planı |
| 1 px ayraçlar, gölge yok | peter | Alındı | `--color-rule` |
| Tonları `color-mix` ile türetme | peter | Alındı | `in srgb`, ölçülmüş değerlerle |
| Cam yalnızca kontrollerde | peter | Uyarlandı | Liquid Glass UI kiti, içerik kartlarında cam yok |
| IBM Plex Sans, stone paleti, İsviçre kırmızısı | zeke | Alınmadı | Chesen'in kendi paleti ve fontu var |
| Başlıklarda 300 ağırlık | zeke | Alınmadı | İki depo bu konuda çelişiyor. 600 korunuyor. |
| Lenis, özel imleç, film grain | peter | Alınmadı | Erişilebilirlik, performans ve “ölçülü hareket” ilkesiyle çelişir |
| Ortam ışık katmanı | peter | Zaten vardı | chesen.dev Backdrop'ı. Terracotta ve şeftali ailesine çekilir. |
| Ok-daire CTA | peter | Alınmadı | Sitede satış odaklı bir eylem yok, iletişim bağlantısı yeterli |
| 400 ms geçişler, özel eğriler | peter | Uyarlandı | Arayüzde 120–220 ms, girişte en çok 420 ms. Tek eğri: `--ease-out`. |
| `de-CH` tireleme | peter | Uyarlandı | Sayfa dili `en`, `tr`, `ku`. Başlıklarda tireleme kapalı. |
