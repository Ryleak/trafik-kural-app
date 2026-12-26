import { useEffect, useState } from 'preact/hooks';
import {
  HIZ_SINIRLARI,
  INCE_DETAY_KURALLARI,
  KAZA_ANI_REHBERI,
  PARK_MESAFELERI,
  POLIS_HAREKETLERI,
  SOLLAMA_YASAK_YERLER,
  SURUS_PRATIGI_KURALLARI,
  YAYA_KURALLARI,
  YOL_CIZGILERI,
  takipMesafesiHesapla,
  type YolCizgisi,
} from '../lib/kurallar';
import TrafikIsigiSim from './TrafikIsigiSim';

export type KuralAltSekme =
  | 'isik-bolumu'
  | 'yaya-bolumu'
  | 'polis-bolumu'
  | 'cizgi-bolumu'
  | 'park-bolumu'
  | 'hiz-bolumu'
  | 'surus-bolumu'
  | 'kaza-bolumu'
  | 'detay-bolumu';

const KURAL_SEKMELERI: { id: KuralAltSekme; ad: string }[] = [
  { id: 'isik-bolumu', ad: 'Sarı & Kırmızı Işık' },
  { id: 'yaya-bolumu', ad: 'Yaya Hakları' },
  { id: 'polis-bolumu', ad: 'Trafik Polisi' },
  { id: 'cizgi-bolumu', ad: 'Yol Çizgileri' },
  { id: 'park-bolumu', ad: 'Park & 5m / 15m' },
  { id: 'hiz-bolumu', ad: 'Hız & Takip' },
  { id: 'surus-bolumu', ad: 'Yokuş, Sinyal & Sürüş' },
  { id: 'kaza-bolumu', ad: 'Kaza Anı (Panik Yapma!)' },
  { id: 'detay-bolumu', ad: 'Alkol, Far & Kış' },
];

function CizgiOnizleme({ tip }: { tip: YolCizgisi['tip'] }) {
  return (
    <svg viewBox="0 0 180 64" class="cizgi-svg" aria-hidden="true">
      <rect width="180" height="64" rx="10" fill="#1e293b" />
      <text x="12" y="20" fill="#94a3b8" font-size="9" font-weight="700">
        KARŞI ŞERİT ←
      </text>
      <text x="12" y="54" fill="#e2e8f0" font-size="9" font-weight="700">
        SENİN ŞERİDİN →
      </text>

      {tip === 'kesikli' && (
        <line x1="8" y1="32" x2="172" y2="32" stroke="#ffffff" stroke-width="4" stroke-dasharray="16 12" />
      )}
      {tip === 'devamli' && <line x1="8" y1="32" x2="172" y2="32" stroke="#ffffff" stroke-width="4.5" />}
      {tip === 'karma-solla' && (
        <g>
          <line x1="8" y1="28" x2="172" y2="28" stroke="#ffffff" stroke-width="3.5" />
          <line x1="8" y1="36" x2="172" y2="36" stroke="#22c55e" stroke-width="3.5" stroke-dasharray="14 10" />
        </g>
      )}
      {tip === 'karma-yasak' && (
        <g>
          <line x1="8" y1="28" x2="172" y2="28" stroke="#ffffff" stroke-width="3.5" stroke-dasharray="14 10" />
          <line x1="8" y1="36" x2="172" y2="36" stroke="#ef4444" stroke-width="3.5" />
        </g>
      )}
      {tip === 'cift-devamli' && (
        <g>
          <line x1="8" y1="28" x2="172" y2="28" stroke="#ffffff" stroke-width="3.5" />
          <line x1="8" y1="36" x2="172" y2="36" stroke="#ffffff" stroke-width="3.5" />
        </g>
      )}
      {tip === 'sari-kenar' && (
        <g>
          <line x1="8" y1="32" x2="172" y2="32" stroke="#facc15" stroke-width="4" stroke-dasharray="16 10" />
          <line x1="8" y1="59" x2="172" y2="59" stroke="#facc15" stroke-width="4" />
        </g>
      )}
    </svg>
  );
}

function PolisSvg({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 80 80" width="60" height="60" class="polis-svg" aria-hidden="true">
      <rect width="80" height="80" rx="14" fill="var(--yuz2)" />
      <circle cx="40" cy="24" r="7.5" fill="var(--yazi)" />
      <rect x="31" y="14" width="18" height="4.5" rx="2" fill="var(--ana)" />
      <rect x="33" y="34" width="14" height="22" rx="4" fill="var(--ana)" />
      <line x1="36.5" y1="56" x2="36.5" y2="70" stroke="var(--yazi)" stroke-width="4" stroke-linecap="round" />
      <line x1="43.5" y1="56" x2="43.5" y2="70" stroke="var(--yazi)" stroke-width="4" stroke-linecap="round" />

      {id === 'omuz-acik' && (
        <g stroke="var(--yazi)" stroke-width="4.5" stroke-linecap="round">
          <line x1="12" y1="39" x2="33" y2="39" />
          <line x1="47" y1="39" x2="68" y2="39" />
        </g>
      )}
      {id === 'tek-kol-yukari' && (
        <g stroke="var(--yazi)" stroke-width="4.5" stroke-linecap="round">
          <line x1="47" y1="38" x2="54" y2="12" />
          <line x1="33" y1="39" x2="26" y2="54" />
        </g>
      )}
      {id === 'yavaslat' && (
        <g stroke="var(--yazi)" stroke-width="4.5" stroke-linecap="round">
          <line x1="47" y1="39" x2="66" y2="46" />
          <line x1="33" y1="39" x2="26" y2="54" />
          <path d="M62 35 V55 M58 51 L62 56 L66 51" fill="none" stroke="var(--uyari)" stroke-width="2.5" />
        </g>
      )}
      {id === 'hizlandir' && (
        <g stroke="var(--yazi)" stroke-width="4.5" stroke-linecap="round">
          <line x1="47" y1="39" x2="64" y2="39" />
          <line x1="64" y1="39" x2="56" y2="25" />
          <line x1="33" y1="39" x2="26" y2="54" />
          <path d="M52 24 L46 28 L52 32" fill="none" stroke="var(--basari)" stroke-width="2.5" />
        </g>
      )}
      {id === 'saga-cek' && (
        <g stroke="var(--yazi)" stroke-width="4.5" stroke-linecap="round">
          <line x1="47" y1="39" x2="67" y2="48" />
          <line x1="33" y1="39" x2="26" y2="54" />
          <circle cx="69" cy="49" r="3.5" fill="var(--tehlike)" stroke="none" />
        </g>
      )}
    </svg>
  );
}

interface Props {
  aktifBolum?: string | undefined;
  onCezalaraGit?: (() => void) | undefined;
}

export default function KurallarEkrani({ aktifBolum, onCezalaraGit }: Props = {}) {
  const [altSekme, setAltSekme] = useState<KuralAltSekme>('isik-bolumu');
  const [hiz, setHiz] = useState(90);
  const takip = takipMesafesiHesapla(hiz);

  useEffect(() => {
    if (aktifBolum && KURAL_SEKMELERI.some((k) => k.id === aktifBolum)) {
      setAltSekme(aktifBolum as KuralAltSekme);
    }
  }, [aktifBolum]);

  return (
    <div class="bolum-yigin">
      {/* Gerçek Alt Sekmeler — Sayfa aşağı uzamaz, seçtiğin konu anında açılır */}
      <div class="filtre-satiri" role="tablist" aria-label="Kural sekmeleri">
        {KURAL_SEKMELERI.map((s) => (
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

      {altSekme === 'isik-bolumu' && (
        <section id="isik-bolumu">
          <TrafikIsigiSim />
        </section>
      )}

      {altSekme === 'yaya-bolumu' && (
        <section id="yaya-bolumu" class="kutu">
          <span class="etiket basari">KTK Madde 74 & 53 · Çok Karıştırılan</span>
          <h2>Yaya Hakları Sadece Yaya Geçidi Çizgisinde mi?</h2>
          <div class="cevap-serit">
            <strong>Kesin Cevap: HAYIR!</strong> Yaya geçidi çizgisi ve okul geçidi dışında, sağa
            veya sola dönüş yaparken girdiğin yolun kavşak ağzında karşıya geçen yayaya{' '}
            <strong>çizgi veya levha olmasa bile</strong> durarak yol vermek zorundasın.
          </div>

          <div class="kart-izgara ikili-izgara">
            {YAYA_KURALLARI.map((y) => (
              <article key={y.baslik} class="alt-kart">
                <div class="alt-kart-ust">
                  <strong>{y.baslik}</strong>
                  <span class="etiket kucuk">{y.ktk}</span>
                </div>
                <p class="soluk kucuk-metin">{y.durum}</p>
                <p>{y.kural}</p>
                <p class="uyari-satir">
                  <strong>Dikkat:</strong> {y.yanlisBilinen}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {altSekme === 'polis-bolumu' && (
        <section id="polis-bolumu" class="kutu">
          <span class="etiket ana">KTY Madde 25 · En Üst Otorite</span>
          <h2>Trafik Polisi Hareketleri ve Düdük İşaretleri</h2>
          <p class="soluk">
            Trafik polisi, kırmızı ışık dahil tüm işaretlerin üstündedir. Kolların açısına bakarak
            saniyesinde karar ver:
          </p>

          <div class="kart-izgara ikili-izgara">
            {POLIS_HAREKETLERI.map((p) => (
              <div key={p.id} class="polis-satir">
                <PolisSvg id={p.id} />
                <div>
                  <strong>{p.ad}</strong>
                  <div class="vurgu-satir">{p.anlam}</div>
                  <p class="soluk kucuk-metin">{p.aciklama}</p>
                  {p.duduk && <span class="etiket uyari">{p.duduk}</span>}
                </div>
              </div>
            ))}
          </div>

          <div class="ikili-not">
            <div class="not-kutu ana">
              <strong>Kısa Düdük (Tek / Aralıklı)</strong>
              <p>Uyarma, dikkat çekme veya seri geçiş desteği.</p>
            </div>
            <div class="not-kutu tehlike">
              <strong>Uzun Düdük (Tek / Güçlü)</strong>
              <p>DUR talimatı! Derhal güvenli şekilde dur.</p>
            </div>
          </div>
        </section>
      )}

      {altSekme === 'cizgi-bolumu' && (
        <section id="cizgi-bolumu" class="kutu">
          <span class="etiket ana">Yatay İşaretlemeler</span>
          <h2>Yol Çizgileri ve Sollama Kuralları</h2>
          <p class="soluk">
            Yan yana iki çizgi gördüğünde aklında tek kural tut:{' '}
            <strong>Aracına en yakın olan çizgiye uy.</strong>
          </p>

          <div class="kart-izgara ikili-izgara">
            {YOL_CIZGILERI.map((c) => (
              <article key={c.id} class="alt-kart">
                <CizgiOnizleme tip={c.tip} />
                <div class="alt-kart-ust">
                  <strong>{c.ad}</strong>
                  <span
                    class={`etiket kucuk ${
                      c.izin === 'serbest' ? 'basari' : c.izin === 'yasak' ? 'tehlike' : 'uyari'
                    }`}
                  >
                    {c.sollama}
                  </span>
                </div>
                <p class="soluk kucuk-metin">{c.aciklama}</p>
              </article>
            ))}
          </div>

          <div class="not-kutu tehlike">
            <strong>Sollamanın Kesinlikle Yasak Olduğu 7 Yer</strong>
            <ul class="madde-liste">
              {SOLLAMA_YASAK_YERLER.map((yer) => (
                <li key={yer}>{yer}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {altSekme === 'park-bolumu' && (
        <section id="park-bolumu" class="kutu">
          <span class="etiket uyari">KTK Madde 60 & 61</span>
          <h2>Durma, Duraklama ve Park Etme Farkı + 5m / 15m Kuralı</h2>

          <div class="uclu-izgara">
            <div class="alt-kart">
              <span class="etiket ana">Zorunluluk</span>
              <strong>Durma</strong>
              <p class="soluk kucuk-metin">
                Kırmızı ışık, trafik polisi, trafik sıkışıklığı veya kaza nedeniyle mecburiyetten
                durmaktır.
              </p>
            </div>
            <div class="alt-kart">
              <span class="etiket uyari">En Çok 5 Dakika</span>
              <strong>Duraklama</strong>
              <p class="soluk kucuk-metin">
                Yolcu indirmek-bindirmek veya kısa yük almak için kendi isteğinle durmaktır.{' '}
                <strong>5 dakikayı geçerse park sayılır.</strong>
              </p>
            </div>
            <div class="alt-kart">
              <span class="etiket tehlike">5 Dakika Üstü</span>
              <strong>Park Etme</strong>
              <p class="soluk kucuk-metin">
                Aracı uzun süreli bırakmaktır. Motorun çalışması veya içinde sürücü bulunması park
                etme durumunu değiştirmez.
              </p>
            </div>
          </div>

          <div class="not-kutu tehlike">
            <strong>Büyük Yanılgı: “Dörtlüleri Yaktım!”</strong>
            <p>
              Çift sıra (park etmiş aracın yol tarafına) veya duraklama yasağı olan yerde dörtlü
              ikaz lambalarını yakmak parkı ya da duraklamayı yasal hale GETİRMEZ.
            </p>
          </div>

          <h3>5 Metre ve 15 Metre Yasak Mesafeleri</h3>
          <div class="ikili-izgara">
            {PARK_MESAFELERI.map((m) => (
              <div key={m.yer} class="mesafe-satir">
                <span class="mesafe-rozet">{m.mesafe}</span>
                <div>
                  <strong>{m.yer}</strong>
                  <small class="soluk">{m.disi}</small>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {altSekme === 'hiz-bolumu' && (
        <section id="hiz-bolumu" class="kutu">
          <span class="etiket ana">KGM Güncel Hız Sınırları & KTK Madde 56</span>
          <h2>Hız Sınırları ve İnteraktif Takip Mesafesi</h2>

          <div class="hesap-kutu">
            <div class="hesap-ust">
              <label for="hiz-kaydirici">
                <strong>Seyir Hızın:</strong> <span class="buyuk-sayi">{hiz} km/s</span>
              </label>
              <button
                type="button"
                class="etiket uyari tikla-etiket"
                onClick={() => onCezalaraGit?.()}
              >
                2026 KTK m. 51 Hız Cezasını Hesapla →
              </button>
            </div>
            <input
              id="hiz-kaydirici"
              type="range"
              min={30}
              max={140}
              step={10}
              value={hiz}
              class="kaydirici"
              onInput={(e) => setHiz(Number((e.target as HTMLInputElement).value))}
            />
            <div class="makro-izgara">
              <div class="makro-kart">
                <span>En Az Takip (Hız/2)</span>
                <strong>{takip.enAzTakipMetre} m</strong>
                <small>2 saniye kuralı</small>
              </div>
              <div class="makro-kart">
                <span>Tepkime (1 sn)</span>
                <strong>{takip.tepkimeMetre} m</strong>
                <small>Frene basana kadar</small>
              </div>
              <div class="makro-kart">
                <span>Kuru Zemin Duruş</span>
                <strong>~{takip.kuruDurmaMetre} m</strong>
                <small>Tepkime + fren</small>
              </div>
              <div class="makro-kart tehlike">
                <span>Islak Zemin Duruş</span>
                <strong>~{takip.islakDurmaMetre} m</strong>
                <small>Yağmurda mesafeyi aç!</small>
              </div>
            </div>
          </div>

          <h3>Araç Sınıfına Göre Güncel Hız Sınırları (km/s)</h3>
          <div class="tablo-kapsa">
            <table class="hiz-tablo">
              <thead>
                <tr>
                  <th>Araç Sınıfı</th>
                  <th>Şehir İçi</th>
                  <th>Çift Yönlü</th>
                  <th>Bölünmüş</th>
                  <th>Otoyol (KGM)</th>
                  <th>Otoyol (YİD)</th>
                </tr>
              </thead>
              <tbody>
                {HIZ_SINIRLARI.map((satir) => (
                  <tr key={satir.arac}>
                    <td>
                      <strong>{satir.arac}</strong>
                    </td>
                    <td>{satir.sehirIci}</td>
                    <td>{satir.ciftYonlu}</td>
                    <td>{satir.bolunmus}</td>
                    <td>{satir.otoyolKgm}</td>
                    <td>
                      <strong>{satir.otoyolYid}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p class="soluk kucuk-metin">
            Not: Yol üzerindeki sabit veya elektronik hız levhası tablodan farklı bir sınır
            gösteriyorsa her zaman levha geçerlidir.
          </p>
        </section>
      )}

      {altSekme === 'surus-bolumu' && (
        <section id="surus-bolumu" class="kutu">
          <span class="etiket ana">Yeni Başlayandan Profesyonele · Günlük Sürüş Kuralları</span>
          <h2>Yokuşta Yol Verme, Sinyal, Kör Nokta, Çocuk Koltuğu ve Yağmur</h2>
          <div class="kart-izgara ikili-izgara">
            {SURUS_PRATIGI_KURALLARI.map((s) => (
              <article key={s.id} class="alt-kart">
                <div class="alt-kart-ust">
                  <strong>{s.baslik}</strong>
                  <span class={`etiket kucuk ${s.vurgu}`}>{s.ktk}</span>
                </div>
                <p class="soluk kucuk-metin">{s.ozet}</p>
                <ul class="madde-liste kucuk-metin">
                  {s.maddeler.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}

      {altSekme === 'kaza-bolumu' && (
        <section id="kaza-bolumu" class="kutu">
          <span class="etiket tehlike">Acil Durum Rehberi · Panik Yapma!</span>
          <h2>Allah Korusun, Kaza Anında Adım Adım Ne Yapmalısın?</h2>
          <div class="cevap-serit">
            <strong>Altın Öğüt:</strong> Sakin ol. Karşı tarafı dinleyip körlemesine imza atma —
            tutanak bağlayıcıdır! Bilmiyorsan <strong>112’yi (Polis/Jandarma)</strong> ara. Sonradan
            arayan tanımadığın “sigorta / avukat / hasar” telefonlarına kanma;{' '}
            <strong>sadece kendi sigorta/kaskona danış.</strong>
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

      {altSekme === 'detay-bolumu' && (
        <section id="detay-bolumu" class="kutu">
          <span class="etiket tehlike">Sürücünün Bilmesi Gereken İnce Detaylar</span>
          <h2>Reflektör, Kaza Anı, Alkol, Aday Sürücü, Far ve Kış Lastiği</h2>
          <div class="kart-izgara ikili-izgara">
            {INCE_DETAY_KURALLARI.map((d) => (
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
    </div>
  );
}
