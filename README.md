# Ata Yıldız Group Tanıtım Sitesi

Bu depo, Ata Yıldız Group için hazırlanmış yedi sayfalı (Anasayfa, Projeler, Biz Kimiz, İletişim ve üç hizmet sayfası) tek sayfa uygulamasını (SPA) barındırır. Proje React ve Vite ile geliştirilmiştir; içerik ve stiller tamamen statik olup kolayca özelleştirilebilir.

## Özellikler
- ⚛️ **React + Vite** mimarisi ile hızlı geliştirme ve üretim derlemesi
- 🌐 `react-router-dom` ile sayfalar arasında istemci tarafı yönlendirme
- 🧭 Adrese göre dil seçen `react-i18next` kurulumu (Türkçe, İngilizce ve Arapça JSON içerikleri; Arapçada sağdan sola yerleşim)
- 🎨 Sayfa bazlı CSS modülerliği (`src/styles`) ile özelleştirilebilir tasarım
- 📱 Mobil uyumluluk odaklı bileşenler ve başlık navigasyonu

## Gereksinimler
- Node.js 18+ (Vite 5 ile uyumlu bir sürüm)
- npm 9+ (veya uyumlu bir paket yöneticisi)

## Kurulum ve Çalıştırma
1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
2. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```
   - Varsayılan adres: <http://localhost:5173/>
3. Üretim derlemesi almak için:
   ```bash
   npm run build
   ```
4. Derlenmiş çıktıyı yerel olarak ön izlemek için:
   ```bash
   npm run preview
   ```

## Proje Yapısı
```
├── public/
│   └── logo.pdf          # Şirket logosunu ekleyin veya güncelleyin
├── src/
│   ├── components/
│   │   └── Header.jsx    # Site genelinde kullanılan üst menü
│   ├── pages/            # Her rota için sayfa bileşenleri
│   │   ├── Anasayfa.jsx
│   │   ├── BizKimiz.jsx
│   │   ├── Hizmet.jsx    # Üç hizmet sayfasının ortak şablonu
│   │   ├── Iletisim.jsx
│   │   └── Projeler.jsx
│   ├── locales/
│   │   ├── en/common.json
│   │   └── tr/common.json
│   ├── styles/
│   │   ├── anasayfa.css
│   │   ├── bizkimiz.css
│   │   ├── common.css
│   │   ├── iletisim.css
│   │   └── projeler.css
│   ├── App.jsx           # Router ve sayfa bileşenleri
│   ├── i18n.js           # Uluslararasılaştırma yapılandırması
│   └── main.jsx          # React giriş noktası
└── vite.config.js        # Vite yapılandırması
```

## İçerik ve Yerelleştirme
- Metin içerikleri `src/locales/tr/common.json` ve `src/locales/en/common.json` dosyalarından yüklenir.
- Dil adresten belirlenir: Türkçe `/`, İngilizce `/en`, Arapça `/ar`. Sayfa adresleri `src/routes.js` içindedir.
- Yeni dil için JSON dosyasını oluşturun, `src/i18n.js` içindeki `resources` ve `src/routes.js` içindeki `PATHS` alanlarına ekleyin.
- Google başlıkları ve açıklamaları JSON dosyalarındaki `seo` bölümündedir.

## Dağıtım
- `npm run build` her sayfayı her dilde hazır HTML olarak `dist/` altına yazar, `sitemap.xml` ve `robots.txt` üretir (`scripts/prerender.mjs`).
- Site adresi Vercel'de kendiliğinden alınır; başka yerde `SITE_URL=https://alanadi.com` ile verin.
- Vercel, Netlify veya herhangi bir statik barındırma hizmeti ile dağıtılabilir.
- Vercel için örnek yapılandırma `vercel.json` dosyasında bulunmaktadır.

## Lisans
Bu projenin lisans bilgisi belirtilmemiştir. Bir lisans kullanmayı düşünüyorsanız uygun bir lisans dosyası (`LICENSE`) ekleyebilirsiniz.
