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
import KazaEkrani from './KazaEkrani';
import KurallarEkrani from './KurallarEkrani';
import LevhalarEkrani from './LevhalarEkrani';
import TestEkrani from './TestEkrani';

type Sekme = 'ozet' | 'kaza' | 'kavsak' | 'kurallar' | 'cezalar' | 'levhalar' | 'test';

const SEKMELER: { id: Sekme; ad: string; mobilAd: string; ikon: string }[] = [
  {
    id: 'ozet',
    ad: 'Özet',
    mobilAd: 'Özet',
    ikon: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z',
  },
  {
    id: 'kaza',
    ad: 'Kaza Anı',
    mobilAd: 'Kaza',
    ikon: 'M12 9v4m0 4h.01M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z',
  },
  {
    id: 'kavsak',
    ad: 'Kavşak',
    mobilAd: 'Kavşak',
    ikon: 'M12 3v18M3 12h18M9 6l3-3 3 3M18 9l3 3-3 3',
  },
  {
    id: 'kurallar',
    ad: 'Kurallar',
    mobilAd: 'Kural',
    ikon: 'M9 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 4h.01M12 12h.01M12 17h.01',
  },
  {
    id: 'cezalar',
    ad: 'Cezalar',
    mobilAd: 'Ceza',
    ikon: 'M12 3 4 7v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Zm0 6v4m0 3.5h.01',
  },
  {
    id: 'levhalar',
    ad: 'Levhalar',
    mobilAd: 'Levha',
    ikon: 'M4 6h16M4 12h16M4 18h10',
  },
  {
    id: 'test',
    ad: 'Test',
    mobilAd: 'Test',
    ikon: 'M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  },
];

function ilkSekme(): Sekme {
  if (typeof window === 'undefined') return 'ozet';
  const h = window.location.hash.replace('#', '') as Sekme;
  return SEKMELER.some((s) => s.id === h) ? h : 'ozet';
}

const POPULER_ARAMALAR = [
  'Kaza anı',
  'Göbek',
  'Ambulans',
  'Sarı ışık',
  'Yokuş',
  'Radar',
  'Fahri müfettiş',
  'Çekici',
  'Hararet',
  'Çocuk koltuğu',
] as const;

export default function Uygulama() {
  const [sekme, setSekme] = useState<Sekme>(ilkSekme);
  const [ozetAlt, setOzetAlt] = useState<'kritik' | 'hiyerarsi' | 'kisayol'>('kritik');
  const [kavsakAlt, setKavsakAlt] = useState<'simulator' | 'suzgec' | 'ambulans'>('simulator');
  const [kazaBolum, setKazaBolum] = useState<string | undefined>(undefined);
  const [kuralBolum, setKuralBolum] = useState<string | undefined>(undefined);
  const [cezaBolum, setCezaBolum] = useState<string | undefined>(undefined);
  const [koyu, setKoyu] = useState(false);
  const [arama, setArama] = useState('');
  const [aramaAcik, setAramaAcik] = useState(false);
  const [modalArama, setModalArama] = useState('');
  const [seciliSenaryo, setSeciliSenaryo] = useState<string | undefined>(undefined);
  const [acikLevhaId, setAcikLevhaId] = useState<string | undefined>(undefined);

  useEffect(() => {
    setKoyu(document.documentElement.dataset.tema === 'koyu');
    const hashDinle = () => setSekme(ilkSekme());
    const tusDinle = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setAramaAcik((v) => !v);
      } else if (e.key === 'Escape') {
        setAramaAcik(false);
      }
    };
    window.addEventListener('hashchange', hashDinle);
    window.addEventListener('keydown', tusDinle);
    return () => {
      window.removeEventListener('hashchange', hashDinle);
      window.removeEventListener('keydown', tusDinle);
    };
  }, []);

  const sekmeDegistir = (yeni: Sekme, hedefId?: string) => {
    setSekme(yeni);
    setArama('');
    setAramaAcik(false);
    setModalArama('');
    if (typeof window !== 'undefined') {
      history.replaceState(null, '', `#${yeni}`);
    }
    if (yeni === 'kavsak') {
      if (hedefId === 'ambulans') {
        setKavsakAlt('ambulans');
      } else if (hedefId === 'suzgec') {
        setKavsakAlt('suzgec');
      } else {
        setKavsakAlt('simulator');
        if (hedefId) setSeciliSenaryo(hedefId);
      }
    } else if (yeni === 'kaza' && hedefId) {
      setKazaBolum(hedefId);
    } else if (yeni === 'levhalar' && hedefId) {
      setAcikLevhaId(hedefId);
    } else if (yeni === 'kurallar' && hedefId) {
      setKuralBolum(hedefId);
    } else if (yeni === 'cezalar' && hedefId) {
      setCezaBolum(hedefId);
    }
    requestAnimationFrame(() => window.scrollTo(0, 0));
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

  const aramaSonuclari: AramaSonucu[] = herSeydeAra(arama, 10);
  const modalSonuclari: AramaSonucu[] = herSeydeAra(modalArama, 12);

  return (
    <div class="kabuk">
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

          <div class="ust-eylemler">
            <button
              type="button"
              class="ara-dugme"
              onClick={() => setAramaAcik(true)}
              aria-label="Sitede ara"
              title="Her yerde ara (Ctrl+K)"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" stroke-linecap="round" />
              </svg>
              <span>Ara</span>
            </button>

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
        </div>
      </header>

      <main class="ana-alan">
        {sekme === 'ozet' && (
          <div class="bolum-yigin">
            <section class="hero">
              <span class="etiket ana">2918 Sayılı Karayolları Trafik Kanunu</span>
              <h1>Trafikte Kafa Karıştıran Her Kural, Tek Bakışta Net.</h1>
              <p class="soluk">
                Kavşakta kim önce geçer, ambulansa fermuar nasıl açılır, yaya hakları çizgi yoksa
                geçerli mi, yanıp sönen sarı ışık ve radar/ceza hakların neler?
              </p>

              <div class="hero-arama">
                <label class="gizli" for="genel-ara">
                  Trafik kurallarında ve levhalarda ara
                </label>
                <input
                  id="genel-ara"
                  type="search"
                  class="girdi"
                  placeholder="Ara… (ambulans, radar, göbek, FTM)"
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
                  class="dugme acil-dugme"
                  onClick={() => sekmeDegistir('kaza', 'adimlar')}
                >
                  Kaza Anı Rehberi
                </button>
                <button
                  type="button"
                  class="dugme"
                  onClick={() => sekmeDegistir('kavsak', 'kontrolsuz-sag')}
                >
                  Kavşak Simülatörü →
                </button>
                <button
                  type="button"
                  class="dugme ikincil"
                  onClick={() => sekmeDegistir('cezalar')}
                >
                  Radar, FTM & Ceza Hakları
                </button>
                <button type="button" class="dugme kucuk" onClick={() => sekmeDegistir('test')}>
                  20 Soruluk Test
                </button>
              </div>
            </section>

            {/* Ana Sayfa Alt Sekmeleri — Sayfa aşağı uzamaz! */}
            <div class="ust-mod-cubugu">
              <div class="mod-anahtar" role="tablist" aria-label="Ana sayfa sekmeleri">
                <button
                  type="button"
                  role="tab"
                  aria-selected={ozetAlt === 'kritik'}
                  class={`mod-secim ${ozetAlt === 'kritik' ? 'aktif' : ''}`}
                  onClick={() => setOzetAlt('kritik')}
                >
                  En Çok Karıştırılanlar (8)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={ozetAlt === 'hiyerarsi'}
                  class={`mod-secim ${ozetAlt === 'hiyerarsi' ? 'aktif' : ''}`}
                  onClick={() => setOzetAlt('hiyerarsi')}
                >
                  Öncelik Sırası (1–5)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={ozetAlt === 'kisayol'}
                  class={`mod-secim ${ozetAlt === 'kisayol' ? 'aktif' : ''}`}
                  onClick={() => setOzetAlt('kisayol')}
                >
                  Araçlar & Kısayollar
                </button>
              </div>
            </div>

            {ozetAlt === 'kritik' && (
              <section class="bolum">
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
            )}

            {ozetAlt === 'hiyerarsi' && (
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
            )}

            {ozetAlt === 'kisayol' && (
              <section class="ikili-izgara">
                <button
                  type="button"
                  class="gecis-kart"
                  onClick={() => sekmeDegistir('cezalar')}
                >
                  <span class="etiket tehlike">2026 Güncel · İtiraz Rehberi</span>
                  <strong>Radar, Fahri Müfettiş & Park Cezası Hakların</strong>
                  <small class="soluk">
                    Yeni 9 kademeli hız cezası, kalibrasyon/levha şartı, çekici kuralları ve UYAP
                    dilekçesi.
                  </small>
                </button>
                <button
                  type="button"
                  class="gecis-kart"
                  onClick={() => sekmeDegistir('kurallar', 'isik-bolumu')}
                >
                  <span class="etiket uyari">Canlı Lamba</span>
                  <strong>Sarı & Kırmızı Işık Simülatörü</strong>
                  <small class="soluk">Fasılalı yanıp sönen ışıkların anlamını canlı gör.</small>
                </button>
                <button
                  type="button"
                  class="gecis-kart"
                  onClick={() => sekmeDegistir('levhalar', 'gosterge:')}
                >
                  <span class="etiket ana">43 Levha + 20 Gösterge Işığı</span>
                  <strong>Trafik Levhaları & Araç Arıza Işıkları</strong>
                  <small class="soluk">
                    KGM yol levhaları, motor/yağ/hararet/ABS/DPF gösterge ışıkları ve hızlı levha
                    oyunu.
                  </small>
                </button>
                <button type="button" class="gecis-kart" onClick={() => sekmeDegistir('test')}>
                  <span class="etiket basari">20 Soru + Yanlışlarım</span>
                  <strong>Senaryo Testi</strong>
                  <small class="soluk">Gerçek trafik tuzakları ve sürücü haklarıyla bilgini ölç.</small>
                </button>
              </section>
            )}
          </div>
        )}

        {sekme === 'kaza' && (
          <div class="bolum-yigin">
            <div class="sayfa-giris">
              <span class="etiket tehlike">Acil Durum Rehberi · Sakin Kal, Haklarını Koru</span>
              <h1>Kaza Anında Ne Yapılır?</h1>
            </div>
            <KazaEkrani aktifBolum={kazaBolum} />
          </div>
        )}

        {sekme === 'kavsak' && (
          <div class="bolum-yigin">
            <div class="sayfa-giris">
              <span class="etiket ana">KTK Madde 57 & 71 · Kavşak & Acil Durum</span>
              <h1>Kavşakta Kim Önce Geçer?</h1>
            </div>

            {/* Kavşak Alt Sekmeleri — Aşağı uzamadan temiz geçiş */}
            <div class="ust-mod-cubugu">
              <div class="mod-anahtar" role="tablist" aria-label="Kavşak sekmeleri">
                <button
                  type="button"
                  role="tab"
                  aria-selected={kavsakAlt === 'simulator'}
                  class={`mod-secim ${kavsakAlt === 'simulator' ? 'aktif' : ''}`}
                  onClick={() => setKavsakAlt('simulator')}
                >
                  Canlı Simülatör (12)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={kavsakAlt === 'suzgec'}
                  class={`mod-secim ${kavsakAlt === 'suzgec' ? 'aktif' : ''}`}
                  onClick={() => setKavsakAlt('suzgec')}
                >
                  6 Adımlık Karar Süzgeci
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={kavsakAlt === 'ambulans'}
                  class={`mod-secim ${kavsakAlt === 'ambulans' ? 'aktif' : ''}`}
                  onClick={() => setKavsakAlt('ambulans')}
                >
                  Ambulans & Kırmızı Işık
                </button>
              </div>
            </div>

            {kavsakAlt === 'simulator' && (
              <KavsakSim seciliId={seciliSenaryo} onSecimDegisti={setSeciliSenaryo} />
            )}

            {kavsakAlt === 'suzgec' && (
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
            )}

            {kavsakAlt === 'ambulans' && (
              <section class="kutu" id="ambulans-rehber">
                <span class="etiket tehlike">KTK Madde 71 · Hayati Kurallar</span>
                <h2>Ambulans Gelince Ne Yapılır? (Geçiş Üstünlüğü Sırası ve Kırmızı Işık)</h2>
                <p>
                  Geçiş üstünlüğü yalnızca <strong>görev halindeyken</strong> ve{' '}
                  <strong>duyulur + görünür uyarı (siren ve tepe lambası) açıkken</strong>{' '}
                  geçerlidir. Sireni kapalı bir ambulans veya polis aracı trafikte normal araç
                  statüsündedir.
                </p>

                <h3>1. Geçiş Üstünlüğüne Sahip Araçların Kendi Aralarındaki Sırası</h3>
                <ol class="hiyerarsi-liste">
                  {GECIS_USTUNLUGU_SIRASI.map((g) => (
                    <li key={g.sira} class="hiyerarsi-satir">
                      <span
                        class={`hiyerarsi-no ${
                          g.sira <= 2 ? 'tehlike' : g.sira === 3 ? 'ana' : 'soluk'
                        }`}
                      >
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
                      <strong>15 gün içinde</strong> e-Devlet / UYAP Vatandaş Portalı üzerinden
                      Sulh Ceza Hakimliği’ne “Zorunluluk Hali” dilekçesi ver. Kamera kaydı
                      incelenip ceza iptal edilir.
                    </p>
                  </div>
                </div>
              </section>
            )}
          </div>
        )}

        {sekme === 'kurallar' && (
          <div class="bolum-yigin">
            <div class="sayfa-giris">
              <span class="etiket uyari">Işıklar · Yaya · Polis · Çizgiler · Park · Hız</span>
              <h1>Temel Trafik Kuralları</h1>
            </div>
            <KurallarEkrani
              aktifBolum={kuralBolum}
              onCezalaraGit={() => sekmeDegistir('cezalar', 'hiz-ceza-hesap')}
            />
          </div>
        )}

        {sekme === 'cezalar' && (
          <div class="bolum-yigin">
            <div class="sayfa-giris">
              <span class="etiket tehlike">2026 KTK m. 51 · Radar · FTM · Park & Çekici · UYAP</span>
              <h1>Trafik Cezaları ve Sürücü Hakları</h1>
            </div>
            <CezalarEkrani aktifBolum={cezaBolum} />
          </div>
        )}

        {sekme === 'levhalar' && (
          <div class="bolum-yigin">
            <div class="sayfa-giris">
              <span class="etiket ana">43 KGM Yol Levhası · 20 Araç Gösterge Arıza Işığı</span>
              <h1>Levhalar ve Gösterge Işıkları</h1>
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
              <span class="etiket basari">Etkileşimli Bilgi Testi · 20 Soru</span>
              <h1>Trafik Kurallarına Ne Kadar Hakimsin?</h1>
            </div>
            <TestEkrani />
          </div>
        )}
      </main>

      {/* Her Sayfadan Açılan Evrensel Arama Modalı (Ctrl+K) */}
      {aramaAcik && (
        <div
          class="modal-perde"
          role="dialog"
          aria-modal="true"
          aria-label="Sitede ara"
          onClick={() => setAramaAcik(false)}
        >
          <div class="modal-kutu arama-modal" onClick={(e) => e.stopPropagation()}>
            <div class="modal-ust">
              <strong>Hızlı Arama (Kural · Kavşak · Ceza · Levha · Gösterge)</strong>
              <button
                type="button"
                class="kapat-dugme"
                onClick={() => setAramaAcik(false)}
                aria-label="Aramayı kapat"
              >
                ✕
              </button>
            </div>
            <input
              type="search"
              class="girdi"
              autoFocus
              placeholder="Ne arıyorsun? (yokuş, göbek, radar, hararet, FTM…)"
              value={modalArama}
              onInput={(e) => setModalArama((e.target as HTMLInputElement).value)}
            />
            {modalArama.trim().length < 2 ? (
              <div class="bolum">
                <small class="soluk">Sık arananlar:</small>
                <div class="filtre-satiri">
                  {POPULER_ARAMALAR.map((p) => (
                    <button
                      key={p}
                      type="button"
                      class="cip"
                      onClick={() => setModalArama(p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            ) : modalSonuclari.length === 0 ? (
              <p class="soluk kucuk-metin">
                “{modalArama}” için sonuç bulunamadı. Başka bir kelime dene (ör. göbek, yokuş,
                ambulans, hararet).
              </p>
            ) : (
              <div class="arama-sonuclar modal-sonuc-liste">
                {modalSonuclari.map((sonuc) => (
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
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <footer class="alt-bilgi">
        <p>
          <strong>{UYGULAMA.ad}</strong> · 2918 sayılı Karayolları Trafik Kanunu ve KGM
          standartları esas alınarak bilgilendirme amaçlı hazırlanmıştır.
        </p>
        <div class="alt-yazar" aria-label="Geliştirici bağlantıları">
          <strong>Muhammed AK</strong>
          <span class="alt-baglantilar">
            <a href="https://www.instagram.com/muhammmedak" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href="https://www.linkedin.com/in/muhammed-ak" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/Ryleak" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </span>
        </div>
      </footer>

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
              <span>{s.mobilAd}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
