import { useEffect, useState } from 'preact/hooks';
import { TEST_SORULARI, type TestSorusu } from '../lib/testSorulari';

const KATEGORILER = [
  'Tümü',
  'Kavşak',
  'Acil Durum',
  'Yaya',
  'Işıklar',
  'Levha & Park',
  'Yol & Hız',
] as const;

const HATA_ANAHTARI = 'yol-rehberi-hatalar-v1';

function kayitliHatalariOku(): string[] {
  try {
    const ham = localStorage.getItem(HATA_ANAHTARI);
    if (!ham) return [];
    const parsed = JSON.parse(ham);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export default function TestEkrani() {
  const [kategori, setKategori] = useState<(typeof KATEGORILER)[number] | 'Hatalarım'>('Tümü');
  const [hatalar, setHatalar] = useState<string[]>([]);
  const [indeks, setIndeks] = useState(0);
  const [secilen, setSecilen] = useState<number | null>(null);
  const [cevaplar, setCevaplar] = useState<Record<string, number>>({});
  const [bitti, setBitti] = useState(false);

  useEffect(() => {
    setHatalar(kayitliHatalariOku());
  }, []);

  const hataGuncelle = (yeniListe: string[]) => {
    setHatalar(yeniListe);
    try {
      localStorage.setItem(HATA_ANAHTARI, JSON.stringify(yeniListe));
    } catch {
      // Depolama kapalıysa yoksay.
    }
  };

  const sorular: TestSorusu[] =
    kategori === 'Hatalarım'
      ? TEST_SORULARI.filter((s) => hatalar.includes(s.id))
      : kategori === 'Tümü'
        ? TEST_SORULARI
        : TEST_SORULARI.filter((s) => s.kategori === kategori);

  const soru = sorular[indeks] ?? sorular[0];

  const sifirla = (yeniKat: (typeof KATEGORILER)[number] | 'Hatalarım' = kategori) => {
    setKategori(yeniKat);
    setIndeks(0);
    setSecilen(null);
    setCevaplar({});
    setBitti(false);
  };

  const cevapla = (secenekIdx: number) => {
    if (secilen !== null || !soru) return;
    setSecilen(secenekIdx);
    setCevaplar((prev) => ({ ...prev, [soru.id]: secenekIdx }));

    if (secenekIdx !== soru.dogruIndeks) {
      if (!hatalar.includes(soru.id)) {
        hataGuncelle([...hatalar, soru.id]);
      }
    } else if (hatalar.includes(soru.id)) {
      hataGuncelle(hatalar.filter((id) => id !== soru.id));
    }
  };

  const ilerle = () => {
    if (indeks + 1 >= sorular.length) {
      setBitti(true);
      return;
    }
    setIndeks(indeks + 1);
    setSecilen(null);
  };

  const dogruSayisi = sorular.filter((s) => cevaplar[s.id] === s.dogruIndeks).length;
  const oran = sorular.length > 0 ? Math.round((dogruSayisi / sorular.length) * 100) : 0;

  return (
    <div class="bolum-yigin">
      <div class="filtre-satiri" role="tablist" aria-label="Test kategorisi">
        {KATEGORILER.map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={kategori === k}
            class={`cip ${kategori === k ? 'secili' : ''}`}
            onClick={() => sifirla(k)}
          >
            {k}
          </button>
        ))}
        {hatalar.length > 0 && (
          <button
            type="button"
            role="tab"
            aria-selected={kategori === 'Hatalarım'}
            class={`cip cip-tehlike ${kategori === 'Hatalarım' ? 'secili' : ''}`}
            onClick={() => sifirla('Hatalarım')}
          >
            Yanlışlarım ({hatalar.length})
          </button>
        )}
      </div>

      {!soru ? (
        <section class="kutu">
          <span class="etiket basari">Tebrikler!</span>
          <h2>Yanlış havuzun tertemiz!</h2>
          <p class="soluk">
            Tekrar etmen gereken yanlış soru kalmadı. Tüm testten yeniden kendini sınayabilirsin.
          </p>
          <button type="button" class="dugme" onClick={() => sifirla('Tümü')}>
            Tüm Sorulara Dön
          </button>
        </section>
      ) : bitti ? (
        <section class="kutu test-sonuc">
          <span class={`etiket ${oran >= 80 ? 'basari' : oran >= 55 ? 'uyari' : 'tehlike'}`}>
            {oran >= 85
              ? 'Trafik Uzmanı'
              : oran >= 65
                ? 'Güvenli Sürücü'
                : 'Tekrar Etmekte Fayda Var'}
          </span>
          <h2 class="buyuk-baslik">
            {sorular.length} soruda {dogruSayisi} doğru (%{oran})
          </h2>
          <p class="soluk">
            {oran === 100
              ? 'Kusursuz! En çok karıştırılan kavşak, ambulans, yaya ve ışık kurallarının hepsine hakimsin.'
              : 'Yanlış yaptığın sorular otomatik olarak “Yanlışlarım” havuzuna kaydedildi. İstediğin an sadece onları tekrar çözebilirsin.'}
          </p>

          <div class="hero-eylemler">
            {hatalar.length > 0 && (
              <button type="button" class="dugme" onClick={() => sifirla('Hatalarım')}>
                Sadece Yanlışlarımı Çöz ({hatalar.length})
              </button>
            )}
            <button type="button" class="dugme ikincil" onClick={() => sifirla('Tümü')}>
              Testi Yeniden Başlat
            </button>
          </div>

          <div class="sonuc-ozet-liste">
            {sorular.map((s, i) => {
              const kullaniciCevabi = cevaplar[s.id];
              const dogruMu = kullaniciCevabi === s.dogruIndeks;
              return (
                <div key={s.id} class={`alt-kart ${dogruMu ? 'kenar-basari' : 'kenar-tehlike'}`}>
                  <div class="alt-kart-ust">
                    <strong>
                      {i + 1}. {s.kategori} · {s.ktk}
                    </strong>
                    <span class={`etiket kucuk ${dogruMu ? 'basari' : 'tehlike'}`}>
                      {dogruMu ? 'Doğru' : 'Yanlış'}
                    </span>
                  </div>
                  <p>{s.soru}</p>
                  {!dogruMu && (
                    <p class="soluk kucuk-metin">
                      <strong>Doğru cevap:</strong> {s.secenekler[s.dogruIndeks]}
                    </p>
                  )}
                  <p class="soluk kucuk-metin">{s.aciklama}</p>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        <section key={`${kategori}-${soru.id}`} class="kutu test-kart">
          <div class="test-ust">
            <span class="etiket ana">
              {soru.kategori} · {soru.ktk}
            </span>
            <span class="soluk kucuk-metin">
              Soru {indeks + 1} / {sorular.length}
            </span>
          </div>

          <div class="ilerleme-cubuk" aria-hidden="true">
            <div
              class="ilerleme-dolgu"
              style={{
                width: `${((indeks + (secilen !== null ? 1 : 0)) / sorular.length) * 100}%`,
              }}
            />
          </div>

          <h2 class="test-soru-metni">{soru.soru}</h2>

          <div class="secenek-liste">
            {soru.secenekler.map((metin, i) => {
              const isDogru = i === soru.dogruIndeks;
              const isSecili = i === secilen;
              let durumSinifi = '';
              if (secilen !== null) {
                if (isDogru) durumSinifi = 'dogru';
                else if (isSecili) durumSinifi = 'yanlis';
              }
              return (
                <button
                  key={i}
                  type="button"
                  disabled={secilen !== null}
                  class={`secenek-dugme ${durumSinifi}`}
                  onClick={() => cevapla(i)}
                >
                  <span class="secenek-harf">{String.fromCharCode(65 + i)}</span>
                  <span>{metin}</span>
                </button>
              );
            })}
          </div>

          {secilen !== null && (
            <div
              class={`not-kutu ${secilen === soru.dogruIndeks ? 'basari' : 'tehlike'}`}
              role="status"
            >
              <strong>
                {secilen === soru.dogruIndeks
                  ? 'Doğru cevap!'
                  : `Yanlış — Doğru seçenek ${String.fromCharCode(65 + soru.dogruIndeks)}`}
              </strong>
              <p>{soru.aciklama}</p>
            </div>
          )}

          {secilen !== null && (
            <button type="button" class="dugme" onClick={ilerle}>
              {indeks + 1 >= sorular.length ? 'Sonucu Gör' : 'Sonraki Soru →'}
            </button>
          )}
        </section>
      )}
    </div>
  );
}
