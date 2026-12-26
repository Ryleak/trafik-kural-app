<div align="center">

<img src="public/ikon.svg" width="72" alt="Yol Rehberi logosu">

# Yol Rehberi

**Türkiye trafik kuralları, kavşak öncelikleri, kaza anı rehberi, 2026 hız cezaları ve KGM işaret levhaları — sade, reklamsız ve mobil öncelikli.**

[**Rehberi aç →**](https://ryleak.github.io/trafik-kural-app/)

[![Denetle ve Yayımla](https://github.com/Ryleak/trafik-kural-app/actions/workflows/yayin.yml/badge.svg)](https://github.com/Ryleak/trafik-kural-app/actions/workflows/yayin.yml)
![Astro](https://img.shields.io/badge/Astro-statik-1d4ed8)
![Preact](https://img.shields.io/badge/Preact-TypeScript-0f172a)
![Test](https://img.shields.io/badge/Vitest-11%2F11%20ge%C3%A7ti-15803d)

<br>

<img src="docs/kavsak-simulatoru.png" width="860" alt="12 senaryolu canlı Kavşak Simülatörü ve Dönel Kavşak önceliği">

</div>

---

Trafikte en çok kafa karıştıran kuralları — *dönel kavşakta kim geçer, 4 yolda sağdan traktör gelirse ne olur, yanıp sönen sarı ve kırmızı ışık farkı nedir, yaya hakkı sadece çizgide mi, kaza anında neyi fotoğraflamalı ve haksız radar/FTM cezasına nasıl itiraz edilir* — tek bir sade web uygulamasında toplar.

- **Ücretsiz, üyeliksiz ve reklamsız.** Telefonundan ya da bilgisayarından açıp 2 dakikada bakarsın.
- **Her sayfadan anlık arama (`Ctrl+K`).** Günlük dille yazılan eş anlamlıları tanır (`göbek`, `yokuş`, `stajyer`, `dashcam`, `ftm`, `hararet`, `çekici`, `bebek koltuğu`…).
- **Açık ve koyu tema, mobil öncelikli tasarım.** Bütün sayfalar alt sekmelerle düzenlenmiştir; aşağı doğru uzayan yorucu ekranlar yoktur.
- **Gizli ve tarayıcı tabanlı.** Kişisel veri toplamaz; yalnızca tema tercihin ve testteki “Yanlışlarım” havuzun kendi cihazında saklanır.

> [!NOTE]
> İçerik **2918 sayılı Karayolları Trafik Kanunu (KTK)**, **Karayolları Trafik Yönetmeliği (KTY)**, **7574 sayılı Kanun (2026 KTK m. 51)** ve **KGM** standartları esas alınarak bilgilendirme amaçlı hazırlanmıştır; resmi hukuki danışmanlık yerine geçmez.

---

## Neler var?

| Bölüm | Ne anlatır? |
|---|---|
| **Kaza Anı** | İlk 5 dakika, haklı çıkmak için olay yeri delilleri ve araç içi kamera (dashcam), tutanak & imza tuzakları, **kasko ve trafik sigortası hakların** (İMM, ikame araç, hasarsızlık/rücu, değer kaybı, Sigorta Tahkim Komisyonu), sahte avukat/hasar takipçisi uyarısı ve işaretlenebilir fotoğraf listesi. |
| **Kavşak** | **12 senaryolu canlı Kavşak Simülatörü** (`İzle` + araca dokunarak `Kendin Çöz` modu), 6 adımlık kontrolsüz kavşak karar süzgeci ve ambulans/geçiş üstünlüğü (CİPS, 3 şerit fermuar sistemi, kırmızı ışıkta EDS itirazı). |
| **Kurallar** | Canlı yanıp sönen sarı/kırmızı trafik ışığı simülatörü, çizgisiz ve yeşil ışıklı dönüşlerde yaya hakları, SVG trafik polisi hareketleri & düdük kodları, yol çizgileri, durma/duraklama/park & 5 m / 15 m kuralları, hız & takip mesafesi hesaplayıcısı, yokuşta/dar yolda yol verme (KTY m. 106), sinyal/kör nokta, çocuk koltuğu (`150 cm / 36 kg`), suda kızaklama, alkol/aday sürücü ve kış lastiği (`15 Kasım – 15 Nisan`). |
| **Cezalar** | **2026 güncel 9 kademeli hız cezası hesaplayıcısı** (yerleşim içi `+6 km/s`, dışı `+11 km/s`), radar iptal şartları (uyarı levhası, gece görünürlük, kalibrasyon & memur sertifikası, çift radar), **Fahri Trafik Müfettişi (FTM)** sınırları, park & çekici kuralları ve tek tıkla kopyalanabilir **UYAP / Sulh Ceza itiraz dilekçesi**. |
| **Levhalar** | **43 gerçek KGM SVG trafik levhası**, **20 araç gösterge paneli arıza ışığı** (Kırmızı · Sarı · Yeşil/Mavi aciliyet filtresiyle), 10 saniyede şekil/renk kodu rehberi ve seri puanlı **Hızlı Levha Oyunu**. |
| **Test** | Gerçek trafik tuzaklarından oluşan **20 soruluk senaryo testi**; yanlış yapılan sorular otomatik olarak **Yanlışlarım** havuzunda toplanır. |

---

## Ekran Görüntüleri

<table>
  <tr>
    <td><img src="docs/kaza-ani.png" alt="Kaza Anında Ne Yapılır — Haklı Çıkma ve Araç İçi Kamera"></td>
    <td><img src="docs/cezalar.png" alt="2026 9 Kademeli Hız Cezası Hesaplayıcısı ve Sürücü Hakları"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Kaza Anı Rehberi</b> · Delil, Dashcam, Kasko Hakları ve Dolandırıcılık Uyarısı</sub></td>
    <td align="center"><sub><b>Cezalar & Sürücü Hakları</b> · 2026 Hız Cezası Hesaplayıcısı ve UYAP Dilekçesi</sub></td>
  </tr>
</table>

---

<details>
<summary><b>Geliştirme ve Proje Yapısı</b></summary>

<br>

Node.js 22+ gerektirir.

```bash
npm ci
npm run dev      # Yerel geliştirme sunucusu
npm run check    # ESLint + Astro TypeScript + Vitest + Üretim derlemesi
npm run preview  # Derlenen statik siteyi yerelde önizle
```

| Yol | İçerik |
|---|---|
| `src/lib/senaryolar.ts` | 12 kavşak ve acil durum senaryosunun geometri ve geçiş sırası verileri |
| `src/lib/kurallar.ts` | KTK/KTY kuralları, yaya, polis, çizgiler, hız/takip hesabı, kaza & kasko hakları |
| `src/lib/cezalar.ts` | 2026 KTK m. 51 hız cezası hesaplayıcısı, radar/FTM/çekici hakları, UYAP dilekçesi |
| `src/lib/levhalar.ts`, `src/lib/gostergeler.ts` | 43 KGM trafik levhası ve 20 araç gösterge paneli arıza ışığı |
| `src/lib/arama.ts` | Türkçe karakter normalizasyonlu ve eş anlamlı destekli evrensel arama |
| `src/lib/kurallar.test.ts` | Hesaplama, arama, veri bütünlüğü ve kavşak çakışma önleme birim testleri |
| `src/uygulama/` | Preact etkileşimli bileşenleri (`KavsakSim`, `KazaEkrani`, `CezalarEkrani`, `KurallarEkrani`, `LevhalarEkrani`, `TestEkrani`) |

`main` dalına gönderilen her değişiklik `.github/workflows/yayin.yml` üzerinden denetlenir ve otomatik olarak GitHub Pages’e yayımlanır.

</details>
