# Antigravity'ye verilecek görev (11 Aralık 2026): Liquid Glass, Faz 1

Kullanıcı Antigravity'ye yalnız şunu yazar: **"docs/design/antigravity-next.md'deki görevi yap."**
Önceki görev ve raporu: [`antigravity-redesign-2026-12-07.md`](antigravity-redesign-2026-12-07.md).

---

chesen.dev'in Liquid Glass sürümünü sen yazacaksın. Claude Code planı tuttu; senin PR'larını
inceleyecek ve kullanıcının kararlarını getirecek.

**Önce oku, sırayla:**

1. `AGENTS.md`
2. `docs/design/glass-plan.md` (tamamı)
3. `docs/design/redesign-plan.md` § 4 (kurallar) ve § 5 (Hallmark komutu)
4. `.claude/skills/liquid-glass/SKILL.md` ve `references/layout.md` (tamamı); kurduğun her
   bileşen için `references/components.md`'deki örneğini
5. `.overlay/AGENTS.md` (varsa): bu fazda bir şey yapma, yalnız oku

**Görev: yalnız Faz 1.** Faz 1 bitince **dur**: kullanıcı zemin ve font seçecek.

1. `git fetch origin`, sonra `origin/docs/glass-plan`'dan (bu plan ve skill orada; PR #21 henüz
   birleşmemiş olabilir) `glass` toplama dalını aç ve push'la (bir kez). PR #21'e dokunma.
2. `glass`'dan `glass-1-kit` dalı aç.
3. Kiti kur: `components.json` (kit `components/liquid-glass/` altına, `@/` takma adı mevcut
   `tsconfig`'e uygun), sonra
   `npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/liquid-glass.json`.
   Sürüm yazıldığı gibi. Kurulan dosyaları **düzenleme**. Hugeicons'u ekle.
   `app/globals.css`'e `@source "../components";` ekle; mevcut `@source "../.overlay/app";`
   satırına dokunma.
4. Statik export'ta çalıştığını doğrula: `npm run build`, `out/`'u bir statik sunucuyla aç, bir
   `GlassButton`'ın WebGL2 ile çizildiğini gör (geçici bir test sayfası kullanırsan PR'dan önce sil).
5. Planın § 3'ündeki dört kombinasyonu kur: `?bg=ember|daylight` ve `?type=kit|current`
   parametreleri `<html>`'e `data-backdrop` / `data-type` yazar (**`data-mode` değil**).
   - Yeni `app/components/Backdrop.tsx`: radial gradient lekeleri + iri zemin metni; hareket
     yalnız `transform`, `prefers-reduced-motion`'da durur, sekme gizliyken durur.
   - `app/tokens.css`: `[data-backdrop="daylight"]` açık renk seti, aynı token adlarıyla.
   - `app/layout.tsx`: yalnız font satırları (Cal Sans, Geist, Geist Mono ekle; Outfit, Onest,
     JetBrains Mono kalsın). `<head>` betiğine ve `#mode-veil`'e dokunma.
   - Mevcut bileşenleri bu fazda cama çevirme. Yalnız hero'nun iki düğmesini
     (`GlassActionButton` ve `GlassButton asChild`) ve now kartını (`GlassCard live`) çevir ki
     kombinasyonlarda cam görünsün. Gerekli yeni etiketleri (`pendingLabel`, `successLabel`)
     `content/site.ts`'e koy; metin uydurma, emin değilsen PR'da sor.
6. Ekran görüntüleri: her kombinasyon için 1440 x 900, 1440 tam sayfa, 375 tam sayfa →
   `.hallmark/glass-1/<bg>-<type>-<boyut>.png`.
7. `npm run build`, `npm run lint` (yeni hata yok), sloplint `--render` (yalnız `app/`
   dosyaları; `components/liquid-glass/` taranmaz). Floor 0 FAIL.
8. `glass`'a PR aç. PR metni: ne değişti; dört kombinasyonun tablosu (görüntü yolları);
   sloplint özeti; statik export doğrulaması; açık sorular.

**Kesin kurallar:** `AGENTS.md` ve planın § 6'sı. Özellikle: `components/liquid-glass/`
düzenlenmez; shader yazılmaz; uydurma metin yok; özel isimler küçük harf yazılmaz; ikinci
projenin kod adı ya da konusu hiçbir yerde geçmez; overlay'e bağlı kancalara ve `Mark.tsx`
geometrisine dokunulmaz; logonun anlamı ya da nokta sayısı hiçbir yere yazılmaz; force-push
yok; `main`'e push yok; Claude incelemeden birleştirme yok.

**Bitince:** planın § 10 devir notuna Faz 1 satırını yaz, bu dosyanın altına
"Antigravity raporu" başlığıyla kısa bir rapor ekle ve kullanıcıya şunu söyle: "Claude'a Faz 1
PR'ını incelemesini ve zemin/font seçimini sormasını söyle."
