import { useEffect, useState } from 'preact/hooks';
import {
  KASKO_SIGORTA_HAKLARI,
  KAZA_ANI_REHBERI,
  KAZA_DELIL_REHBERI,
  KAZA_DOLANDIRICI_UYARISI,
  KAZA_KONTROL_LISTESI,
  KAZA_TUTANAK_KONTROL,
} from '../lib/kurallar';

export type KazaAltSekme = 'adimlar' | 'delil' | 'tutanak' | 'sigorta' | 'dolandirici' | 'kontrol';

const KAZA_SEKMELERI: { id: KazaAltSekme; ad: string }[] = [
  { id: 'adimlar', ad: 'İlk 5 Dakika' },
  { id: 'delil', ad: 'Haklı Çıkma & Kamera' },
  { id: 'tutanak', ad: 'Tutanak & İmza' },
  { id: 'sigorta', ad: 'Kasko & Sigorta Hakların' },
  { id: 'dolandirici', ad: 'Sahte Avukat Uyarısı' },
  { id: 'kontrol', ad: 'Fotoğraf Listesi' },
];

interface Props {
  aktifBolum?: string | undefined;
}

export default function KazaEkrani({ aktifBolum }: Props = {}) {
  const [altSekme, setAltSekme] = useState<KazaAltSekme>('adimlar');
  const [isaretli, setIsaretli] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (aktifBolum && KAZA_SEKMELERI.some((k) => k.id === aktifBolum)) {
      setAltSekme(aktifBolum as KazaAltSekme);
    }
  }, [aktifBolum]);

  const degistir = (idx: number) => {
    setIsaretli((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const tamamlanan = KAZA_KONTROL_LISTESI.filter((_, i) => isaretli[i]).length;

  return (
    <div class="bolum-yigin">
      {/* Alt Sekmeler */}
      <div class="filtre-satiri" role="tablist" aria-label="Kaza anı rehberi sekmeleri">
        {KAZA_SEKMELERI.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={altSekme === s.id}
            class={`cip ${altSekme === s.id ? 'secili' : ''}`}
            onClick={() => setAltSekme(s.id)}
          >
            {s.ad}
          </button>
        ))}
      </div>

      {/* 1. İLK 5 DAKİKA — ADIM ADIM */}
      {altSekme === 'adimlar' && (
        <section class="kutu">
          <div class="cevap-serit">
            <strong>Özet Kural:</strong> Sakin ol, panik yapma. Karşı tarafı dinleyip körlemesine
            imza atma — tutanak hukuken bağlayıcıdır. Ne yapacağını bilmiyorsan{' '}
            <strong>112’yi (Polis/Jandarma)</strong> ara. Sonradan arayan tanımadığın
            sigorta/avukat telefonlarına kanma; <strong>sadece kendi sigorta/kaskona danış.</strong>
          </div>

          <ol class="hiyerarsi-liste">
            {KAZA_ANI_REHBERI.map((k) => (
              <li key={k.adim} class="hiyerarsi-satir">
                <span class={`hiyerarsi-no ${k.vurgu}`}>{k.adim}</span>
                <div class="kaza-govde">
                  <strong>{k.baslik}</strong>
                  <p class="soluk kucuk-metin">{k.ozet}</p>
                  <ul class="madde-liste kucuk-metin">
                    {k.maddeler.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* 2. HAKLI ÇIKMAK İÇİN DELİLLER & ARAÇ İÇİ KAMERA */}
      {altSekme === 'delil' && (
        <section class="kutu">
          <span class="etiket basari">Kusur İspatı · Levha, Çizgi, Sinyal ve Kamera</span>
          <h2>Kaza Anında Haklı Çıkmak İçin Nelere Bakmalısın?</h2>
          <div class="cevap-serit">
            <strong>Kritik Tavsiye:</strong> Sadece hasarlı kaportayı değil; karşı tarafın geldiği
            yöndeki <strong>levhaları, yol çizgilerini, ışıkları ve araç eksiklerini</strong>{' '}
            fotoğrafla. İmkanın varsa <strong>mutlaka ön-arka araç içi kamera (dashcam)</strong>{' '}
            taktır — en kesin kanıt kameradır!
          </div>
          <div class="kart-izgara ikili-izgara">
            {KAZA_DELIL_REHBERI.map((d) => (
              <article key={d.id} class="alt-kart">
                <div class="alt-kart-ust">
                  <strong>{d.baslik}</strong>
                  <span class={`etiket kucuk ${d.vurgu}`}>{d.ktk}</span>
                </div>
                <p class="soluk kucuk-metin">{d.ozet}</p>
                <ul class="madde-liste kucuk-metin">
                  {d.maddeler.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 3. TUTANAK & İMZA TUZAKLARI */}
      {altSekme === 'tutanak' && (
        <section class="kutu">
          <span class="etiket tehlike">Kaza Tespit Tutanağı · Hukuki Uyarı</span>
          <h2>Tutanak Tutarken En Sık Yapılan Hatalar ve Hakların</h2>
          <div class="kart-izgara ikili-izgara">
            {KAZA_TUTANAK_KONTROL.map((t) => (
              <article key={t.baslik} class="alt-kart">
                <strong>{t.baslik}</strong>
                <p class="soluk kucuk-metin">{t.detay}</p>
              </article>
            ))}
          </div>

          <div class="not-kutu tehlike">
            <strong>Kendi Aranızda Tutanak Tutulmayacak 6 Zorunlu Polis Hali</strong>
            <ul class="madde-liste kucuk-metin">
              {KAZA_ANI_REHBERI[3]!.maddeler.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 3. KASKO & TRAFİK SİGORTASI HAKLARIN */}
      {altSekme === 'sigorta' && (
        <section class="kutu">
          <span class="etiket ana">Sigortalı Sürücü Hakları · Kasko & Trafik</span>
          <h2>Kaskon ve Sigortan Varsa Bilmen Gereken Tüm Hakların</h2>
          <div class="kart-izgara ikili-izgara">
            {KASKO_SIGORTA_HAKLARI.map((h) => (
              <article key={h.id} class="alt-kart">
                <div class="alt-kart-ust">
                  <strong>{h.baslik}</strong>
                  <span class={`etiket kucuk ${h.vurgu}`}>{h.ktk}</span>
                </div>
                <p class="soluk kucuk-metin">{h.ozet}</p>
                <ul class="madde-liste kucuk-metin">
                  {h.maddeler.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 4. SAHTE AVUKAT / SİGORTA DOLANDIRICILIĞI */}
      {altSekme === 'dolandirici' && (
        <section class="kutu">
          <span class="etiket tehlike">Kaza Sonrası Telefon Tuzağına Dikkat</span>
          <h2>Sizi Arayan Tanımadığınız Avukat ve Hasar Firmalarına Kanmayın!</h2>
          <div class="cevap-serit">{KAZA_DOLANDIRICI_UYARISI.ozet}</div>

          <div class="ikili-not">
            <div class="not-kutu tehlike">
              <strong>Asla Yapma!</strong>
              <ul class="madde-liste kucuk-metin">
                {KAZA_DOLANDIRICI_UYARISI.aslaYapma.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div class="not-kutu basari">
              <strong>Doğru ve Güvenli Yol</strong>
              <ul class="madde-liste kucuk-metin">
                {KAZA_DOLANDIRICI_UYARISI.dogruYol.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 4. İNTERAKTİF KAZA YERİ KONTROL LİSTESİ & ACİL NUMARALAR */}
      {altSekme === 'kontrol' && (
        <section class="kutu">
          <div class="alt-kart-ust">
            <div>
              <span class="etiket ana">Olay Yeri Kontrol Listesi</span>
              <h2>Hiçbir Detayı Atlamadan İşaretle</h2>
            </div>
            <span class={`etiket ${tamamlanan === KAZA_KONTROL_LISTESI.length ? 'basari' : 'uyari'}`}>
              {tamamlanan} / {KAZA_KONTROL_LISTESI.length} tamam
            </span>
          </div>

          <div class="kontrol-liste">
            {KAZA_KONTROL_LISTESI.map((madde, i) => (
              <label key={madde} class={`kontrol-satir ${isaretli[i] ? 'tamam' : ''}`}>
                <input
                  type="checkbox"
                  checked={Boolean(isaretli[i])}
                  onChange={() => degistir(i)}
                />
                <span>{madde}</span>
              </label>
            ))}
          </div>

          <div class="ikili-not">
            <a href="tel:112" class="dugme acil-dugme">
              112 Acil Çağrı (Polis · Jandarma · Ambulans)
            </a>
            <button
              type="button"
              class="dugme ikincil"
              onClick={() => setIsaretli({})}
            >
              Listeyi Sıfırla
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
