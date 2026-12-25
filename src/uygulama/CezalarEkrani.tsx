import { useEffect, useState } from 'preact/hooks';
import {
  FAHRI_MUFETTIS_HAKLARI,
  HIZ_CEZA_KADEMELERI,
  ITIRAZ_ADIMLARI,
  ORNEK_DILEKCE_TASLAGI,
  PARK_CEKICI_HAKLARI,
  RADAR_HAKLARI,
  hizCezasiHesapla,
} from '../lib/cezalar';

export type CezaAltSekme =
  | 'hiz-ceza-hesap'
  | 'radar-haklari'
  | 'ftm-haklari'
  | 'cekici-haklari'
  | 'itiraz-rehberi';

const CEZA_SEKMELERI: { id: CezaAltSekme; ad: string }[] = [
  { id: 'hiz-ceza-hesap', ad: '2026 Hız Cezası' },
  { id: 'radar-haklari', ad: 'Radar İptal Şartları' },
  { id: 'ftm-haklari', ad: 'Fahri Müfettiş' },
  { id: 'cekici-haklari', ad: 'Park & Çekici' },
  { id: 'itiraz-rehberi', ad: 'UYAP İtiraz & Dilekçe' },
];

interface Props {
  aktifBolum?: string | undefined;
}

export default function CezalarEkrani({ aktifBolum }: Props = {}) {
  const [altSekme, setAltSekme] = useState<CezaAltSekme>('hiz-ceza-hesap');
  const [yolTuru, setYolTuru] = useState<'sehirIci' | 'sehirDisi'>('sehirIci');
  const [hizSiniri, setHizSiniri] = useState(50);
  const [olculenHiz, setOlculenHiz] = useState(65);
  const [kopyalandi, setKopyalandi] = useState(false);

  useEffect(() => {
    if (aktifBolum && CEZA_SEKMELERI.some((c) => c.id === aktifBolum)) {
      setAltSekme(aktifBolum as CezaAltSekme);
    }
  }, [aktifBolum]);

  const sonuc = hizCezasiHesapla(yolTuru, hizSiniri, olculenHiz);

  const yolTuruSec = (tur: 'sehirIci' | 'sehirDisi') => {
    setYolTuru(tur);
    if (tur === 'sehirIci') {
      setHizSiniri(50);
      setOlculenHiz(65);
    } else {
      setHizSiniri(110);
      setOlculenHiz(132);
    }
  };

  const dilekceKopyala = async () => {
    try {
      await navigator.clipboard.writeText(ORNEK_DILEKCE_TASLAGI);
      setKopyalandi(true);
      window.setTimeout(() => setKopyalandi(false), 2400);
    } catch {
      setKopyalandi(false);
    }
  };

  return (
    <div class="bolum-yigin">
      {/* Gerçek Alt Sekmeler — Aşağı uzamadan tek tıkla geçiş */}
      <div class="filtre-satiri" role="tablist" aria-label="Ceza ve haklar sekmeleri">
        {CEZA_SEKMELERI.map((s) => (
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

      {altSekme === 'hiz-ceza-hesap' && (
        <section id="hiz-ceza-hesap" class="kutu">
          <span class="etiket tehlike">KTK Madde 51 · 2026 Güncel (7574 Sayılı Kanun)</span>
          <h2>Yeni 9 Kademeli Hız Cezası Sistemi (Eski %10 Sistemi Kalktı!)</h2>
          <p class="soluk">
            Eski %10 – %30 – %50 yüzde sistemi kaldırıldı. Artık hız sınırının tam olarak kaç km/s
            aşıldığına bakılır: <strong>Şehir içi 6 km/s</strong>,{' '}
            <strong>şehir dışı 11 km/s</strong> aşımla ceza başlar.
          </p>

          <div class="hesap-kutu">
            <div class="mod-anahtar" role="tablist" aria-label="Yol türü">
              <button
                type="button"
                role="tab"
                aria-selected={yolTuru === 'sehirIci'}
                class={`mod-secim ${yolTuru === 'sehirIci' ? 'aktif' : ''}`}
                onClick={() => yolTuruSec('sehirIci')}
              >
                Yerleşim İçi (50 / 70)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={yolTuru === 'sehirDisi'}
                class={`mod-secim ${yolTuru === 'sehirDisi' ? 'aktif' : ''}`}
                onClick={() => yolTuruSec('sehirDisi')}
              >
                Şehir Dışı / Otoyol (90–140)
              </button>
            </div>

            <div class="ikili-not">
              <div class="alt-kart">
                <label for="sinir-sec">
                  <strong>Yoldaki Hız Sınırı:</strong>{' '}
                  <span class="buyuk-sayi">{hizSiniri} km/s</span>
                </label>
                <div class="filtre-satiri">
                  {(yolTuru === 'sehirIci' ? [30, 50, 70, 82] : [90, 110, 130, 140]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      class={`cip ${hizSiniri === s ? 'secili' : ''}`}
                      onClick={() => {
                        setHizSiniri(s);
                        if (olculenHiz < s) setOlculenHiz(s + 15);
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div class="alt-kart">
                <label for="olculen-hiz">
                  <strong>Ölçülen Hızın:</strong>{' '}
                  <span class="buyuk-sayi">{olculenHiz} km/s</span>
                </label>
                <input
                  id="olculen-hiz"
                  type="range"
                  min={hizSiniri}
                  max={hizSiniri + 85}
                  step={1}
                  value={olculenHiz}
                  class="kaydirici"
                  onInput={(e) => setOlculenHiz(Number((e.target as HTMLInputElement).value))}
                />
                <small class="soluk">
                  Hız sınırını <strong>+{sonuc.asimKm} km/s</strong> aştın.
                </small>
              </div>
            </div>

            {sonuc.cezaVar && sonuc.kademe ? (
              <div class="makro-izgara">
                <div class="makro-kart">
                  <span>Kademe</span>
                  <strong>{sonuc.kademe.kademe}. Kademe</strong>
                  <small>+{sonuc.asimKm} km/s aşım</small>
                </div>
                <div class="makro-kart tehlike">
                  <span>İdari Para Cezası</span>
                  <strong>{sonuc.kademe.tutarTl.toLocaleString('tr-TR')} TL</strong>
                  <small>Brüt ceza tutarı</small>
                </div>
                <div class="makro-kart">
                  <span>%25 İndirimli (30 Gün)</span>
                  <strong>{sonuc.indirimliTutarTl.toLocaleString('tr-TR')} TL</strong>
                  <small>Ödesen de itiraz edebilirsin</small>
                </div>
                <div
                  class={`makro-kart ${sonuc.kademe.ehliyetElKoyma !== 'Yok' ? 'tehlike' : ''}`}
                >
                  <span>Ehliyet İşlemi</span>
                  <strong>{sonuc.kademe.ehliyetElKoyma}</strong>
                  <small>KTK Madde 51</small>
                </div>
              </div>
            ) : (
              <div class="not-kutu basari">
                <strong>Ceza Sınırı Altında!</strong>
                <p>
                  {yolTuru === 'sehirIci'
                    ? 'Yerleşim yeri içinde +5 km/s’ye kadar (6 km/s altı) hız cezası kesilmez.'
                    : 'Yerleşim yeri dışında +10 km/s’ye kadar (11 km/s altı) hız cezası kesilmez.'}
                </p>
              </div>
            )}
          </div>

          <div class="tablo-kapsa">
            <table class="hiz-tablo">
              <thead>
                <tr>
                  <th>Kademe</th>
                  <th>Yerleşim İçi Aşım</th>
                  <th>Şehir Dışı Aşım</th>
                  <th>Ceza Tutarı</th>
                  <th>%25 İndirimli</th>
                  <th>Ehliyet El Koyma</th>
                </tr>
              </thead>
              <tbody>
                {HIZ_CEZA_KADEMELERI.map((k) => (
                  <tr key={k.kademe}>
                    <td>
                      <strong>{k.kademe}</strong>
                    </td>
                    <td>{k.sehirIciAsim}</td>
                    <td>{k.sehirDisiAsim}</td>
                    <td>
                      <strong>{k.tutarTl.toLocaleString('tr-TR')} TL</strong>
                    </td>
                    <td>{Math.round(k.tutarTl * 0.75).toLocaleString('tr-TR')} TL</td>
                    <td>{k.ehliyetElKoyma}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {altSekme === 'radar-haklari' && (
        <section id="radar-haklari" class="kutu">
          <span class="etiket ana">Sürücü Hakları · Radar Denetimi</span>
          <h2>Radar Cezasında Haklı Olabilirsin: 4 Kritik Hukuki Şart</h2>
          <p class="soluk">
            Hız cezası yediğinde körlemesine ödemeden önce şu 4 şartın sağlanıp sağlanmadığını
            mutlaka kontrol et:
          </p>

          <div class="kart-izgara ikili-izgara">
            {RADAR_HAKLARI.map((r) => (
              <article key={r.id} class="alt-kart">
                <div class="alt-kart-ust">
                  <strong>{r.baslik}</strong>
                  <span class={`etiket kucuk ${r.vurgu}`}>{r.etiket}</span>
                </div>
                <p class="soluk kucuk-metin">{r.ozet}</p>
                <ul class="madde-liste kucuk-metin">
                  {r.maddeler.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
                <p class="uyari-satir">
                  <strong>Not:</strong> {r.gercekNot}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {altSekme === 'ftm-haklari' && (
        <section id="ftm-haklari" class="kutu">
          <span class="etiket uyari">{FAHRI_MUFETTIS_HAKLARI.ktk}</span>
          <h2>{FAHRI_MUFETTIS_HAKLARI.baslik}</h2>
          <div class="cevap-serit">{FAHRI_MUFETTIS_HAKLARI.ozet}</div>

          <div class="ikili-not">
            <div class="not-kutu ana">
              <strong>Hangi Yetkileri Var?</strong>
              <ul class="madde-liste kucuk-metin">
                {FAHRI_MUFETTIS_HAKLARI.yetkiliOldugu.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div class="not-kutu tehlike">
              <strong>Neleri KESİNLİKLE Yapamazlar?</strong>
              <ul class="madde-liste kucuk-metin">
                {FAHRI_MUFETTIS_HAKLARI.yetkiliOlmadigi.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>

          <h3>Haksız Fahri Müfettiş Cezasında İstenen Deliller ve İptal Yolları</h3>
          <ul class="madde-liste">
            {FAHRI_MUFETTIS_HAKLARI.iptalYollari.map((y) => (
              <li key={y}>{y}</li>
            ))}
          </ul>
          <div class="not-kutu uyari">
            <strong>Pratik Tavsiye</strong>
            <p>{FAHRI_MUFETTIS_HAKLARI.durustNot}</p>
          </div>
        </section>
      )}

      {altSekme === 'cekici-haklari' && (
        <section id="cekici-haklari" class="kutu">
          <span class="etiket tehlike">{PARK_CEKICI_HAKLARI.ktk}</span>
          <h2>{PARK_CEKICI_HAKLARI.baslik}</h2>
          <p>{PARK_CEKICI_HAKLARI.ozet}</p>

          <div class="ikili-not">
            <div class="alt-kart">
              <strong>Aracın Çekilebileceği 6 Kritik Yer</strong>
              <ul class="madde-liste kucuk-metin">
                {PARK_CEKICI_HAKLARI.cekilebilecekYerler.map((y) => (
                  <li key={y}>{y}</li>
                ))}
              </ul>
            </div>
            <div class="alt-kart kenar-basari">
              <strong>Sürücü Olarak Hakların</strong>
              <ul class="madde-liste kucuk-metin">
                {PARK_CEKICI_HAKLARI.surucuHaklari.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {altSekme === 'itiraz-rehberi' && (
        <section id="itiraz-rehberi" class="kutu">
          <span class="etiket basari">15 Gün İtiraz · 30 Gün %25 İndirim</span>
          <h2>Haksız Ceza Yediğini Düşünüyorsan Adım Adım Ne Yapmalısın?</h2>

          <ol class="hiyerarsi-liste">
            {ITIRAZ_ADIMLARI.map((a) => (
              <li key={a.adim} class="hiyerarsi-satir">
                <span class="hiyerarsi-no ana">{a.adim}</span>
                <div>
                  <strong>{a.baslik}</strong>
                  <p class="soluk kucuk-metin">{a.detay}</p>
                </div>
              </li>
            ))}
          </ol>

          <div class="alt-kart">
            <div class="alt-kart-ust">
              <strong>Örnek Sulh Ceza Hakimliği İtiraz Dilekçesi Taslağı</strong>
              <button type="button" class="dugme kucuk" onClick={dilekceKopyala}>
                {kopyalandi ? '✓ Kopyalandı!' : 'Dilekçeyi Kopyala'}
              </button>
            </div>
            <pre class="dilekce-onizleme">{ORNEK_DILEKCE_TASLAGI}</pre>
            <p class="soluk kucuk-metin">
              Bilgilendirme amaçlı taslaktır; kendi somut olayına göre düzenleyip tebliğden itibaren
              15 gün içinde UYAP Vatandaş Portalı (e-imza/mobil imza ile) veya Adliye Ön Bürosu’ndan
              verebilirsin.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
