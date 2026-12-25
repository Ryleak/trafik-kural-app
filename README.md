# Yol Rehberi · Türkiye Trafik Kuralları, Kavşak Öncelikleri ve İşaret Levhaları

2918 sayılı **Karayolları Trafik Kanunu (KTK)**, **Karayolları Trafik Yönetmeliği (KTY)** ve **KGM** standartlarını sade, anlaşılır ve mobil öncelikli bir arayüzle sunan etkileşimli trafik rehberi.

**Canlı site:** <https://ryleak.github.io/trafik-kural-app/>

## Neler Var?

- **İnteraktif Kavşak Simülatörü (10 Senaryo):** Kontrolsüz 4 yolda sağdaki araç, 4 aracın aynı anda gelmesi (kilitlenme), dönel kavşak (göbek) önceliği, düz giden vs sola dönen, ana yol–tali yol, traktör/iş makinesi/bisiklet istisnası, tramvay, ambulans–itfaiye–polis (CİPS) karşılaşması, 3 şeritli yolda fermuar sistemi ve çizgisiz kavşak dönüşünde yaya hakkı.
- **Canlı Trafik Işığı Simülatörü:** Fasılalı (yanıp sönen) sarı (= Yol Ver) ve fasılalı kırmızı (= DUR) ışıklar ile sabit/oklu ışıkların gerçek animasyonlu gösterimi.
- **Yaya Hakları, Trafik Polisi, Yol Çizgileri & Park Kuralları:** Çizgisiz kavşak dönüşlerinde yaya önceliği, polis hareketleri ve düdük kodları, yan yana çizgilerde sollama kuralı, 5 dk duraklama sınırı ve 5 m / 15 m / 100 m yasak mesafeleri.
- **Güncel Hız Sınırları & Takip Mesafesi Hesaplayıcı:** Araç sınıflarına göre hız tablosu, %10 radar toleransı ve hız kaydırıcısıyla anlık takip / kuru-ıslak duruş mesafesi.
- **İnce Detaylar:** 30 m / 150 m reflektör kuralı, kaza tespit tutanağı vs polisin zorunlu olduğu haller, alkol promil sınırları (0.50 / 0.20), aday sürücü 75 puan kuralı, sis farı ve sol şerit işgali.
- **Trafik İşaret Levhaları (40+ KGM SVG Levha):** Tehlike Uyarı (T), Trafik Tanzim (TT), Durma & Park (P) ve Bilgi (B) levhaları — anlık arama ve detay açıklamaları.
- **15 Soruluk Senaryo Testi:** KTK madde dayanaklı anlık açıklamalarla kendini sınama.

## Teknolojiler

- **Astro** (statik üretim) + **Preact** + **TypeScript**
- **Vitest** (birim testleri) + **ESLint** + **Prettier**
- **GitHub Actions → GitHub Pages** otomatik yayın

## Yerel Geliştirme

```bash
npm ci
npm run dev
npm run check
```
