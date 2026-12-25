import { useEffect, useState } from 'preact/hooks';
import { herSeydeAra, type AramaSonucu } from '../lib/arama';
import {
  GECIS_USTUNLUGU_SIRASI,
  KONTROLSUZ_SUZGEC,
  KRITIK_KURALLAR,
  ONCELIK_HIYERARSISI,
} from '../lib/kurallar';
import { UYGULAMA } from '../lib/kimlik';
import { yol } from '../lib/yol';
import CezalarEkrani from './CezalarEkrani';
import KavsakSim from './KavsakSim';
import KurallarEkrani from './KurallarEkrani';
import LevhalarEkrani from './LevhalarEkrani';
import TestEkrani from './TestEkrani';

type Sekme = 'ozet' | 'kavsak' | 'kurallar' | 'levhalar' | 'test';

const SEKMELER: { id: Sekme; ad: string; ikon: string }[] = [
  { id: 'ozet', ad: 'Özet', ikon: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z' },
  {
    id: 'kavsak',
    ad: 'Kavşak',
    ikon: 'M12 3v18M3 12h18M9 6l3-3 3 3M18 9l3 3-3 3',
  },
  {
    id: 'kurallar',
    ad: 'Kurallar',
    ikon: 'M9 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 4h.01M12 12h.01M12 17h.01',
  },
  {
    id: 'levhalar',
    ad: 'Levhalar',
    ikon: 'M12 3 22 20H2L12 3Zm0 7v4m0 3.5h.01',
  },
  {
    id: 'test',
    ad: 'Test',
    ikon: 'M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  },
];

function ilkSekme(): Sekme {
  if (typeof window === 'undefined') return 'ozet';
  const h = window.location.hash.replace('#', '') as Sekme;
  return SEKMELER.some((s) => s.id === h) ? h : 'ozet';
}

export default function Uygulama() {
  const [sekme, setSekme] = useState<Sekme>(ilkSekme);
  const [kurallarAlt, setKurallarAlt] = useState<'temel' | 'cezalar'>('temel');
  const [koyu, setKoyu] = useState(false);
  const [arama, setArama] = useState('');
  const [seciliSenaryo, setSeciliSenaryo] = useState<string | undefined>(undefined);
  const [acikLevhaId, setAcikLevhaId] = useState<string | undefined>(undefined);
  const [bekleyenBolum, setBekleyenBolum] = useState<string | undefined>(undefined);

  useEffect(() => {
    setKoyu(document.documentElement.dataset.tema === 'koyu');
    const hashDinle = () => setSekme(ilkSekme());
    window.addEventListener('hashchange', hashDinle);
    return () => window.removeEventListener('hashchange', hashDinle);
  }, []);

  useEffect(() => {
    if (!bekleyenBolum) return;
    const t = window.setTimeout(() => {
      const el = document.getElementById(bekleyenBolum);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
      setBekleyenBolum(undefined);
    }, 90);
    return () => window.clearTimeout(t);
  }, [sekme, kurallarAlt, bekleyenBolum]);

  const sekmeDegistir = (yeni: Sekme, hedefId?: string) => {
    setSekme(yeni);
    setArama('');
    if (typeof window !== 'undefined') {
      history.replaceState(null, '', `#${yeni}`);
    }
    if (yeni === 'kavsak' && hedefId) {
      setSeciliSenaryo(hedefId);
      requestAnimationFrame(() => window.scrollTo(0, 0));
    } else if (yeni === 'levhalar' && hedefId) {
      setAcikLevhaId(hedefId);
      requestAnimationFrame(() => window.scrollTo(0, 0));
    } else if (yeni === 'kurallar' && hedefId) {
      if (hedefId.startsWith('cezalar:')) {
        setKurallarAlt('cezalar');
        const altBolum = hedefId.slice('cezalar:'.length);
        if (altBolum) setBekleyenBolum(altBolum);
        else requestAnimationFrame(() => window.scrollTo(0, 0));
      } else {
        setKurallarAlt('temel');
        setBekleyenBolum(hedefId);
      }
    } else {
      requestAnimationFrame(() => window.scrollTo(0, 0));
    }
  };

  const temaDegistir = () => {
    const yeni = !koyu;
    setKoyu(yeni);
    document.documentElement.dataset.tema = yeni ? 'koyu' : 'acik';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', yeni ? '#0b1120' : '#f6f7f9');
    try {
      localStorage.setItem('trafik-rehberi-tema', yeni ? 'koyu' : 'acik');
    } catch {
      // Depolama kapalıysa yoksay.
    }
  };

  const aramaSonuclari: AramaSonucu[] = herSeydeAra(arama, 8);

  return (
    <div class="kabuk">
      {/* Üst Başlık & Masaüstü Gezinti */}
      <header class="ust-cubuk">
        <div class="ust-ic">
          <button
            type="button"
            class="marka"
            onClick={() => sekmeDegistir('ozet')}
            aria-label="Ana sayfaya dön"
          >
            <img src={yol('ikon.svg')} width={32} height={32} alt="" />
            <span>
              <strong>{UYGULAMA.ad}</strong>
              <small>2918 KTK · Türkiye Trafik Rehberi</small>
            </span>
          </button>

          <nav class="masaustu-menu" aria-label="Ana menü">
            {SEKMELER.map((s) => (
              <button
                key={s.id}
                type="button"
                class={`menu-oge ${sekme === s.id ? 'aktif' : ''}`}
                aria-current={sekme === s.id ? 'page' : undefined}
                onClick={() => sekmeDegistir(s.id)}
              >
                {s.ad}
              </button>
            ))}
          </nav>

          <button
            type="button"
            class="ikon-dugme"
            onClick={temaDegistir}
            aria-label={koyu ? 'Açık temaya geç' : 'Koyu temaya geç'}
            title={koyu ? 'Açık tema' : 'Koyu tema'}
          >
            {koyu ? (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" stroke-linecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Ana İçerik */}
      <main class="ana-alan">
        {sekme === 'ozet' && (
          <div class="bolum-yigin">
            {/* Hero & Hızlı Arama */}
            <section class="hero">
              <span class="etiket ana">2918 Sayılı Karayolları Trafik Kanunu</span>
              <h1>Trafikte Kafa Karıştıran Her Kural, Tek Bakışta Net.</h1>
              <p class="soluk">
                Kavşakta kim önce geçer, ambulansa fermuar nasıl açılır, yaya hakları çizgi yoksa
                geçerli mi, yanıp sönen sarı ışık ne demek? Animasyonlu kavşaklar ve gerçek KGM
                levhalarıyla sade, anlaşılır rehber.
              </p>

              <div class="hero-arama">
                <label class="gizli" for="genel-ara">
                  Trafik kurallarında ve levhalarda ara
                </label>
                <input
                  id="genel-ara"
                  type="search"
                  class="girdi"
                  placeholder="Kural, radar, levha ara… (ambulans, göbek, FTM)"
                  value={arama}
                  onInput={(e) => setArama((e.target as HTMLInputElement).value)}
                />
                {arama.trim().length >= 2 && (
                  <div class="arama-sonuclar" role="region" aria-label="Arama sonuçları">
                    {aramaSonuclari.length === 0 ? (
                      <p class="soluk kucuk-metin">
                        “{arama}” için sonuç bulunamadı. Farklı bir kelime dene.
                      </p>
                    ) : (
                      aramaSonuclari.map((sonuc) => (
                        <button
                          key={sonuc.id}
                          type="button"
                          class="arama-satir-dugme"
                          onClick={() => sekmeDegistir(sonuc.sekme, sonuc.hedefId)}
                        >
                          <span class="etiket kucuk ana">{sonuc.tur}</span>
                          <div>
                            <strong>{sonuc.baslik}</strong>
                            <small class="soluk">{sonuc.ozet}</small>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>

              <div class="hero-eylemler">
                <button
                  type="button"
                  class="dugme"
                  onClick={() => sekmeDegistir('kavsak', 'kontrolsuz-sag')}
                >
                  Kavşak Simülatörünü Aç →
                </button>
                <button
                  type="button"
                  class="dugme ikincil"
                  onClick={() => sekmeDegistir('kurallar', 'cezalar:')}
                >
                  Radar, FTM & Ceza Hakları
                </button>
                <button type="button" class="dugme kucuk" onClick={() => sekmeDegistir('test')}>
                  18 Soruda Kendini Sına
                </button>
              </div>
            </section>

            {/* En Çok Karıştırılan 8 Kritik Kural */}
            <section class="bolum">
              <div class="bolum-baslik-satir">
                <div>
                  <h2>En Çok Karıştırılan 8 Kritik Kural ve Sürücü Hakkı</h2>
                  <p class="soluk">
                    Sürücülerin günlük hayatta en sık tereddüt ettiği konular — doğrudan net cevaplar.
                  </p>
                </div>
              </div>

              <div class="kart-izgara ikili-izgara">
                {KRITIK_KURALLAR.map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    class="kritik-kart"
                    onClick={() => sekmeDegistir(k.hedefSekme, k.hedefBolum)}
                  >
                    <div class="alt-kart-ust">
                      <span class={`etiket kucuk ${k.vurgu}`}>{k.ktk}</span>
                      <span class="ok-metin">İncele →</span>
                    </div>
                    <h3>{k.baslik}</h3>
                    <p class="soluk kucuk-metin">{k.soru}</p>
                    <p class="kritik-cevap">{k.netCevap}</p>
                  </button>
                ))}
              </div>
            </section>

            {/* Altın Öncelik Piramidi */}
            <section class="kutu">
              <span class="etiket tehlike">Trafikte Çatışma Çözücü</span>
              <h2>Trafikte Altın Öncelik Hiyerarşisi (1’den 5’e)</h2>
              <p class="soluk">
                İki kural birbiriyle çelişirse (örneğin yeşil ışık yanıyor ama trafik polisi dur
                diyor), üst basamaktaki her zaman alttakini geçersiz kılar:
              </p>

              <ol class="hiyerarsi-liste">
                {ONCELIK_HIYERARSISI.map((b) => (
                  <li key={b.sira} class="hiyerarsi-satir">
                    <span class={`hiyerarsi-no ${b.renkSinifi}`}>{b.sira}</span>
                    <div>
                      <strong>{b.baslik}</strong>
                      <p>{b.ozet}</p>
                      <small class="soluk">{b.ornek}</small>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Hızlı Geçiş Kartları */}
            <section class="ikili-izgara">
              <button type="button" class="gecis-kart" onClick={() => sekmeDegistir('kurallar', 'cezalar:')}>
                <span class="etiket tehlike">2026 Güncel · İtiraz Rehberi</span>
                <strong>Radar, Fahri Müfettiş & Park Cezası Hakların</strong>
                <small class="soluk">Yeni 9 kademeli hız cezası, kalibrasyon/levha şartı, çekici kuralları ve UYAP dilekçesi.</small>
              </button>
              <button type="button" class="gecis-kart" onClick={() => sekmeDegistir('kurallar', 'isik-bolumu')}>
                <span class="etiket uyari">Canlı Lamba</span>
                <strong>Sarı & Kırmızı Işık Simülatörü</strong>
                <small class="soluk">Fasılalı yanıp sönen ışıkların anlamını canlı gör.</small>
              </button>
              <button type="button" class="gecis-kart" onClick={() => sekmeDegistir('levhalar')}>
                <span class="etiket ana">43 Levha + Oyun</span>
                <strong>Trafik İşaret Levhaları</strong>
                <small class="soluk">KGM standartlarına uygun şekil, renk, kod rehberi ve hızlı levha oyunu.</small>
              </button>
              <button type="button" class="gecis-kart" onClick={() => sekmeDegistir('test')}>
                <span class="etiket basari">18 Soru + Yanlışlarım</span>
                <strong>Senaryo Testi</strong>
                <small class="soluk">Gerçek trafik tuzakları ve sürücü haklarıyla bilgini ölç.</small>
              </button>
            </section>
          </div>
        )}

        {sekme === 'kavsak' && (
          <div class="bolum-yigin">
            <div class="sayfa-giris">
              <span class="etiket ana">KTK Madde 57 & 71 · Canlı Simülatör</span>
              <h1>Kavşakta Kim Önce Geçer?</h1>
              <p class="soluk">
                12 gerçek senaryodan istediğini seç, animasyonu oynat veya adım adım ilerle. Her
                aracın neden önce geçtiğini kanun maddesiyle gör.
              </p>
            </div>

            <KavsakSim seciliId={seciliSenaryo} onSecimDegisti={setSeciliSenaryo} />

            {/* 6 Adımlık Karar Süzgeci */}
            <section class="kutu">
              <span class="etiket ana">Pratik Zihin Haritası</span>
              <h2>Kontrolsüz Kavşakta 6 Adımlık Karar Süzgeci</h2>
              <p class="soluk">
                Işık ve polis olmayan bir kavşağa geldiğinde sırayla şu 6 soruyu sor:
              </p>
              <ol class="hiyerarsi-liste">
                {KONTROLSUZ_SUZGEC.map((s) => (
                  <li key={s.adim} class="hiyerarsi-satir">
                    <span class="hiyerarsi-no ana">{s.adim}</span>
                    <div>
                      <strong>{s.baslik}</strong>
                      <p class="soluk">{s.aciklama}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Ambulans ve Geçiş Üstünlüğü Tam Rehberi */}
            <section class="kutu" id="ambulans-rehber">
              <span class="etiket tehlike">KTK Madde 71 · Hayati Kurallar</span>
              <h2>Ambulans Gelince Ne Yapılır? (Geçiş Üstünlüğü Sırası ve Kırmızı Işık)</h2>
              <p>
                Geçiş üstünlüğü yalnızca <strong>görev halindeyken</strong> ve{' '}
                <strong>duyulur + görünür uyarı (siren ve tepe lambası) açıkken</strong> geçerlidir.
                Sireni kapalı bir ambulans veya polis aracı trafikte normal araç statüsündedir.
              </p>

              <h3>1. Geçiş Üstünlüğüne Sahip Araçların Kendi Aralarındaki Sırası</h3>
              <ol class="hiyerarsi-liste">
                {GECIS_USTUNLUGU_SIRASI.map((g) => (
                  <li key={g.sira} class="hiyerarsi-satir">
                    <span class={`hiyerarsi-no ${g.sira <= 2 ? 'tehlike' : g.sira === 3 ? 'ana' : 'soluk'}`}>
                      {g.sira}
                    </span>
                    <div>
                      <strong>{g.arac}</strong>
                      <p class="soluk kucuk-metin">{g.detay}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <h3>2. Kırmızı Işıkta Beklerken Ambulans Gelirse Ne Yapmalısın?</h3>
              <div class="ikili-not">
                <div class="not-kutu basari">
                  <strong>Doğru Hareket</strong>
                  <p>
                    Kavşağın ortasına fırlamadan, sağa veya sola hafifçe kırarak dur çizgisini en
                    fazla 1–2 metre kontrollü şekilde aşıp ambulansa yer aç. Ambulans geçtikten
                    sonra yerinde kalıp yeşil ışığı bekle.
                  </p>
                </div>
                <div class="not-kutu uyari">
                  <strong>EDS Ceza Yazarsa Ne Olur?</strong>
                  <p>
                    Kamera otomatik kırmızı ışık cezası keserse, tebliğ tarihinden itibaren{' '}
                    <strong>15 gün içinde</strong> e-Devlet / UYAP Vatandaş Portalı üzerinden Sulh
                    Ceza Hakimliği’ne “Zorunluluk Hali” dilekçesi ver. Kamera kaydı incelenip ceza
                    iptal edilir.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {sekme === 'kurallar' && (
          <div class="bolum-yigin">
            <div class="sayfa-giris">
              <span class="etiket uyari">
                {kurallarAlt === 'temel'
                  ? 'Işıklar · Yaya · Polis · Çizgiler · Park · Hız'
                  : '2026 KTK m. 51 · Radar · Fahri Müfettiş · Çekici · UYAP'}
              </span>
              <h1>
                {kurallarAlt === 'temel'
                  ? 'Temel Trafik Kuralları'
                  : 'Trafik Cezaları ve Sürücü Hakları'}
              </h1>
              <p class="soluk">
                {kurallarAlt === 'temel'
                  ? 'Yanıp sönen ışıklardan çizgisiz sokaktaki yaya hakkına, polis işaretlerinden 5m / 15m park kurallarına kadar tüm detaylar.'
                  : 'Radar iptal şartları, fahri trafik müfettişi sınırları, çekici kuralları ve adım adım UYAP / Sulh Ceza itiraz rehberi.'}
              </p>
            </div>

            <div class="ust-mod-cubugu">
              <div class="mod-anahtar" role="tablist" aria-label="Kurallar ve cezalar geçişi">
                <button
                  type="button"
                  role="tab"
                  aria-selected={kurallarAlt === 'temel'}
                  class={`mod-secim ${kurallarAlt === 'temel' ? 'aktif' : ''}`}
                  onClick={() => setKurallarAlt('temel')}
                >
                  Temel Kurallar
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={kurallarAlt === 'cezalar'}
                  class={`mod-secim ${kurallarAlt === 'cezalar' ? 'aktif' : ''}`}
                  onClick={() => setKurallarAlt('cezalar')}
                >
                  Cezalar & Haklar (Radar · FTM · Park)
                </button>
              </div>
            </div>

            {kurallarAlt === 'temel' ? (
              <KurallarEkrani
                onCezalaraGit={() => {
                  setKurallarAlt('cezalar');
                  requestAnimationFrame(() => window.scrollTo(0, 0));
                }}
              />
            ) : (
              <CezalarEkrani />
            )}
          </div>
        )}

        {sekme === 'levhalar' && (
          <div class="bolum-yigin">
            <div class="sayfa-giris">
              <span class="etiket ana">KGM Standart İşaretler</span>
              <h1>Trafik İşaret Levhaları</h1>
              <p class="soluk">
                Her levhaya dokunarak sürücünün ne yapması gerektiğini ve en sık yapılan hatayı
                anında gör.
              </p>
            </div>
            <LevhalarEkrani
              acikLevhaId={acikLevhaId}
              onLevhaKapandi={() => setAcikLevhaId(undefined)}
            />
          </div>
        )}

        {sekme === 'test' && (
          <div class="bolum-yigin">
            <div class="sayfa-giris">
              <span class="etiket basari">Etkileşimli Bilgi Testi</span>
              <h1>Trafik Kurallarına Ne Kadar Hakimsin?</h1>
              <p class="soluk">
                Günlük hayatta en çok karıştırılan 18 gerçek senaryo ve sürücü hakkı sorusu. Her
                cevaptan sonra ilgili kanun maddesiyle net açıklama gelir.
              </p>
            </div>
            <TestEkrani />
          </div>
        )}
      </main>

      <footer class="alt-bilgi">
        <p>
          <strong>{UYGULAMA.ad}</strong> · 2918 sayılı Karayolları Trafik Kanunu ve KGM
          standartları esas alınarak bilgilendirme amaçlı hazırlanmıştır.
        </p>
      </footer>

      {/* Mobil Alt Gezinti Çubuğu (Akışta yer kaplar, içeriği kapatmaz) */}
      <nav class="mobil-alt" aria-label="Alt menü">
        <div class="mobil-menu">
          {SEKMELER.map((s) => (
            <button
              key={s.id}
              type="button"
              class={`mobil-oge ${sekme === s.id ? 'aktif' : ''}`}
              aria-current={sekme === s.id ? 'page' : undefined}
              onClick={() => sekmeDegistir(s.id)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={s.ikon} />
              </svg>
              <span>{s.ad}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
