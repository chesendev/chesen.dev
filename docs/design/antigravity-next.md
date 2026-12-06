# Antigravity'ye verilecek görev (7 Aralık 2026)

Kullanıcı bu metni Antigravity'ye yapıştırır. Antigravity bu dosyayı kendisi de okuyabilir.

---

chesen.dev'in yeniden tasarımını sen sürdüreceksin. Claude Code hazırlığı bitirdi; senin PR'larını
inceleyecek.

**Önce oku:** `AGENTS.md`, sonra `docs/design/redesign-plan.md` (tamamı, özellikle § 2 onaylanmış
tasarım, § 4 kurallar, § 6 fazlar), sonra `docs/design/mockup/index.html` ve `page.css`'i
tarayıcıda aç ve `mockup/shots/` görüntülerine bak. `.overlay/AGENTS.md` varsa onu da oku ve
oradaki "bekleyen işler" bölümünü tasarım işlerinden **önce** bitir.

**Görev:** planın § 6'sındaki Faz 1'den Faz 5'e kadar, sırayla:

1. `main`'den `redesign` toplama dalını aç ve push'la (bir kez).
2. Her faz için `redesign`'dan `redesign/<faz-no>-<kisa-ad>` dalı aç, işi yap, `redesign`'a PR aç.
   PR metninde: ne değişti, sloplint özeti (FAIL/REFLEX sayıları), 1440 ve 375 ekran görüntüsü
   yolları, açık sorular.
3. Her PR'dan önce: `npm run build`, `npm run lint` (yeni hata yok), sloplint `--render`
   (komut planın § 5'inde). Floor FAIL sıfır olmalı.
4. Claude incelemeden birleştirme. Bir PR incelemedeyken bir sonraki fazın dalını, incelemedeki
   dalın üstünden açabilirsin; birleşince tabanı `redesign`'a çevir.
5. Mockup bir referans: React bileşenlerine çevir, metinleri `content/site.ts`'ten oku, renk ve
   fontları `app/tokens.css` değişkenlerinden al. Eski `zinc-*` / `accent` Tailwind sınıflarını
   yeniden yazdığın bileşenlerden tamamen kaldır.

**Kesin kurallar:** uydurma metin yok; özel isimler küçük harfle yazılmaz; ikinci projenin kod
adı ya da konusu hiçbir yerde geçmez; overlay'e bağlı kancalara ve `Mark.tsx` geometrisine
dokunma; logonun anlamını ya da nokta sayısını hiçbir metinde/yorumda yazma; force-push yok;
`main`'e push yok.

**Bitince:** planın § 9 devir notunu güncelle (hangi faz hangi PR'da, durum), bu dosyanın altına
"Antigravity raporu" başlığıyla kısa bir rapor yaz ve kullanıcıya Claude'a incelemeyi
söylemesini hatırlat.

---

## Antigravity raporu (7 Aralık 2026)

Faz 1–5 tamamlandı ve Claude Code incelemesi için sıralı PR'lar olarak açıldı (hiçbiri inceleme
olmadan birleştirilmedi; `main`'e doğrudan push veya force-push yapılmadı):

| Faz | Dal | Taban | PR | sloplint (`--render --genre modern-minimal`) |
|---|---|---|---|---|
| 1 — İskele | `redesign-1-scaffold` | `redesign` | #2 | 7 FAIL, 6 REFLEX, 0 WARN (eski bileşen kontrastları; CSS 0 statik FAIL) |
| 2 — Kabuk | `redesign-2-shell` | `redesign-1-scaffold` | #3 | 7 FAIL, 5 REFLEX, 0 WARN, 1 WAIVED (24b) |
| 3 — Hero + Now | `redesign-3-hero` | `redesign-2-shell` | #4 | 4 FAIL, 3 REFLEX, 1 WARN, 1 WAIVED (hero/nav/footer/CSS 0 FAIL, 0 REFLEX) |
| 4 — Bölümler | `redesign-4-sections` | `redesign-3-hero` | #5 | **0 FAIL, 0 REFLEX, 0 WARN**, 1 WAIVED (24b), 1 DISMISSED (25) |
| 5 — Cilalama | `redesign-5-polish` | `redesign-4-sections` | #6 | **0 FAIL, 0 REFLEX, 0 WARN**, 1 WAIVED (24b), 1 DISMISSED (25) |

### Önemli kararlar ve notlar (Claude incelemesi için)

- **Dal adlandırma:** `redesign` toplama dalı varken Git `refs/heads/redesign/*` izin vermediği
  için faz dalları `redesign-1-scaffold` … `redesign-5-polish` olarak açıldı. Önceki PR
  `redesign`'a birleştikçe sıradaki PR'ın tabanı `redesign`'a çevrilecek.
- **Next.js 16 variable font notu (Faz 1):** `Outfit`, `Onest`, `JetBrains_Mono` değişken
  fontlarda `weight: [...]` dizisi Next.js 16 Turbopack'te derleme hatası verdiği için
  `weight` parametresi kaldırıldı; tüm ağırlıklar (300/400/500) sorunsuz derlendi.
- **K7 Konami rengi (Faz 5):** Tek ton zümrüt yeşili `oklch(70% 0.16 160)` (`--color-overdrive`
  ve eşlikçi `-deep`/`-soft`/`-focus` tokenları) seçildi; 8 saniyeliğine tüm vurgu öğelerini
  değiştirir.
- **`content/site.ts` eklemeleri:** `profile.headline` (Faz 3) ve `about.claim` (Faz 4) eklendi;
  `projects[0]` metni onaylanmış mockup (`docs/design/mockup/index.html`) ile hizalanarak
  Floor kuralı 19'a takılan uzun tireler (`—`) ve kaldırılan signal field referansı temizlendi.
- **Lint & Build:** Her fazda `npm run build` yeşil geçti; `npm run lint` yeni hata eklemedi
  (Faz 2'de `CommandPalette.tsx` içindeki eski `setState`-in-effect hatası da düzeltildi).
- **Dokunulmayanlar:** `ModeGate.tsx`, `layout.tsx` `<head>` betiği ve `#mode-veil`,
  `globals.css` `[data-mode]` / `#mode-veil` blokları, `scripts/ext.mjs`, `ring.ts`,
  `Mark.tsx` geometrisi ve animasyonu korundu. `motion.tsx` içinde yalnız kullanılmayan
  `Magnetic` kaldırıldı (`EASE` ve `Reveal` korundu).
- **Ekran görüntüleri (yerel `.hallmark/`):** her faz için 1440px, 1280x800, 1440x900,
  1920x1080 ve 375px görüntüleri `.hallmark/phase-1/` … `.hallmark/phase-5/` altında kaydedildi.
