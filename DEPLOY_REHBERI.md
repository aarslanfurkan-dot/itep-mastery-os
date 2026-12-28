# iTEP Mastery OS — 1 Dakikada Canlıya Alma & Kurumsal Erişim Rehberi

Bu klasör (`itep-mastery-os`) %100 statik, **Zero-CDN**, **Zero-Telemetry** ve `noindex, nofollow` korumalıdır.

## 1. En Sorunsuz Yol: Kendi Alan Adında Gizli Klasör (Önerilen)
Halihazırda SSL sertifikalı `gokturkperde.com` sunucun (cPanel / FTP / Dosya Yöneticisi) üzerinden:
1. `public_html` içine `itep-lab` adında bir klasör aç.
2. `itep-mastery-os` içindeki **tüm dosya ve alt klasörleri** (`index.html`, `styles.css`, `manifest.json`, `sw.js`, `data/`, `js/`) buraya yükle.
3. Erişim adresi: `https://gokturkperde.com/itep-lab/`
4. İlk girişte üst menüden **Sync / Yedek → Yerel 4 Haneli PIN** ayarlayabilirsin.

## 2. Ücretsiz Alternatif A: GitHub Pages (Çoğu Kurumsal Ağda Açık)
1. GitHub'da yeni bir repo aç (örn. `itep-os`) ve klasör içeriğini yükle.
2. **Settings → Pages → Branch: `main` / `(root)` → Save**.
3. ~1 dakika içinde `https://<kullanici-adin>.github.io/itep-os/` adresinden yayına girer.

## 3. Ücretsiz Alternatif B: Netlify Drop (Sürükle-Bırak)
1. `https://app.netlify.com/drop` sayfasını aç.
2. `itep-mastery-os` klasörünü doğrudan tarayıcıya sürükle-bırak.
*(Not: Bazı kurumsal güvenlik duvarları `.netlify.app` alt alan adını engelleyebilir; önce şirket tarayıcısında test et.)*

## 4. iPhone / iPad'e Uygulama (PWA) Olarak Kurma
- **Safari** ile linki aç → alttaki **Paylaş** ikonuna dokun → **Ana Ekrana Ekle**.
- Artık çevrimdışı da çalışan tam ekran uygulama olarak açılır.

## 5. Cihazlar Arası Senkronizasyon (iPhone ↔ Lenovo ↔ Şirket PC)
- Üst menüdeki **Sync / Yedek → Sync Kodunu Kopyala** butonuna bas.
- Kodu WhatsApp (Kendine Mesaj) veya Apple Notlar üzerinden diğer cihaza gönder → **Kodu Yükle** de.
- Kurumsal PC'de mikrofon/hoparlör kapalıysa üst menüden **Sessiz Ofis** modunu açman yeterli.
