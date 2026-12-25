import { useState } from 'preact/hooks';
import { TEST_SORULARI, type TestSorusu } from '../lib/testSorulari';

const KATEGORILER = ['Tümü', 'Kavşak', 'Acil Durum', 'Yaya', 'Işıklar', 'Levha & Park', 'Yol & Hız'] as const;

export default function TestEkrani() {
  const [kategori, setKategori] = useState<(typeof KATEGORILER)[number]>('Tümü');
  const [indeks, setIndeks] = useState(0);
  const [secilen, setSecilen] = useState<number | null>(null);
  const [cevaplar, setCevaplar] = useState<Record<string, number>>({});
  const [bitti, setBitti] = useState(false);

  const sorular: TestSorusu[] =
    kategori === 'Tümü'
      ? TEST_SORULARI
      : TEST_SORULARI.filter((s) => s.kategori === kategori);

  const soru = sorular[indeks] ?? sorular[0]!;

  const sifirla = (yeniKat: (typeof KATEGORILER)[number] = kategori) => {
    setKategori(yeniKat);
    setIndeks(0);
    setSecilen(null);
    setCevaplar({});
    setBitti(false);
  };

  const cevapla = (secenekIdx: number) => {
    if (secilen !== null) return;
    setSecilen(secenekIdx);
    setCevaplar((prev) => ({ ...prev, [soru.id]: secenekIdx }));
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
      </div>

      {bitti ? (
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
              : 'Yanlış yaptığın soruları aşağıdan tek bakışta gözden geçirebilir ve tekrar deneyebilirsin.'}
          </p>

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

          <button type="button" class="dugme" onClick={() => sifirla(kategori)}>
            Testi Yeniden Başlat
          </button>
        </section>
      ) : (
        <section class="kutu test-kart">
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
              style={{ width: `${((indeks + (secilen !== null ? 1 : 0)) / sorular.length) * 100}%` }}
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
