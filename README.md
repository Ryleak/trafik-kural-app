# Yol Rehberi · Türkiye Trafik Kuralları, Kavşak Öncelikleri ve İşaret Levhaları

2918 sayılı **Karayolları Trafik Kanunu (KTK)**, **Karayolları Trafik Yönetmeliği (KTY)** ve **KGM** standartlarını sade, anlaşılır ve mobil öncelikli bir arayüzle sunan etkileşimli trafik rehberi.

**Canlı site:** <https://ryleak.github.io/trafik-kural-app/>

## Neler Var?

- **İnteraktif Kavşak Simülatörü (12 Senaryo · İzle + Kendin Çöz):** Kontrolsüz 4 yolda sağdaki araç, 4 aracın aynı anda gelmesi (kilitlenme), dönel kavşak (göbek) önceliği, düz giden vs sola dönen, sağa vs sola dönen, ana yol–tali yol, otopark/benzinlik çıkışı (geçiş yolu), traktör/iş makinesi/bisiklet istisnası, tramvay, ambulans–itfaiye–polis (CİPS) karşılaşması, 3 şeritli yolda fermuar sistemi ve çizgisiz kavşak dönüşünde yaya hakkı. **Kendin Çöz** modunda haritadaki araçlara sırayla dokunarak anlık geri bildirimle pratik yapabilirsin.
- **Canlı Trafik Işığı Simülatörü:** Fasılalı (yanıp sönen) sarı (= Yol Ver) ve fasılalı kırmızı (= DUR) ışıklar ile sabit/oklu ışıkların gerçek animasyonlu gösterimi.
- **Yaya Hakları, Trafik Polisi, Yol Çizgileri & Park Kuralları:** Çizgisiz kavşak dönüşlerinde ve yeşil ışıkta dönüşte yaya önceliği, polis hareketleri ve düdük kodları, yan yana çizgilerde sollama kuralı, 5 dk duraklama sınırı ve 5 m / 15 m / 100 m yasak mesafeleri.
- **Güncel Hız Sınırları & Takip Mesafesi Hesaplayıcı:** Araç sınıflarına göre hız tablosu, %10 radar toleransı ve hız kaydırıcısıyla anlık takip / kuru-ıslak duruş mesafesi.
- **İnce Detaylar:** 30 m / 150 m reflektör kuralı, kaza tespit tutanağı vs polisin zorunlu olduğu haller, alkol promil sınırları (0.50 / 0.20), aday sürücü 75 puan kuralı, güncel kış lastiği dönemi (15 Kasım – 15 Nisan), sivil araçla acil hasta taşıma, sis farı ve sol şerit işgali.
- **Trafik İşaret Levhaları (43 KGM SVG Levha + Hızlı Levha Oyunu):** Tehlike Uyarı (T), Trafik Tanzim (TT), Durma & Park (P) ve Bilgi (B) levhaları — anlık arama, detay açıklamaları ve seri puanlı levha tanıma oyunu.
- **Trafik Cezaları ve Sürücü Hakları (2026 Güncel):** 7574 sayılı Kanun ile güncellenen **9 kademeli hız cezası hesaplayıcısı** (şehir içi +6 km/s, şehir dışı +11 km/s), gizli radar/uyarı levhası, gece görünürlük, kalibrasyon ve memur sertifikası şartları, **Fahri Trafik Müfettişi (FTM)** sınırları ve delil itirazı, hatalı park & çekici hakları (sürücü gelirse indirme zorunluluğu), 15 günlük itiraz + 30 günlük %25 indirimle ödeyip itiraz hakkı ve tek tıkla kopyalanabilir **Sulh Ceza Hakimliği / UYAP dilekçe taslağı**.
- **18 Soruluk Senaryo Testi + Yanlışlarım Havuzu:** KTK madde dayanaklı anlık açıklamalar ve yanlış yapılan soruları otomatik kaydedip tekrar çözdüren akıllı havuz.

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
