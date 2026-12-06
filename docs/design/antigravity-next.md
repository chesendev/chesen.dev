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
