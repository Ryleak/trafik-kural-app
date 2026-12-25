import { useEffect, useState } from 'preact/hooks';
import {
  LEVHA_KATEGORILERI,
  TRAFIK_LEVHALARI,
  type LevhaKategori,
  type TrafikLevhasi,
} from '../lib/levhalar';
import { turkceNormalize } from '../lib/arama';
import LevhaSvg from './LevhaSvg';

interface Props {
  acikLevhaId?: string | undefined;
  onLevhaKapandi?: (() => void) | undefined;
}

interface LevhaSorusu {
  dogru: TrafikLevhasi;
  secenekler: TrafikLevhasi[];
}

function rastgeleLevhaSorusu(haricId?: string): LevhaSorusu {
  const havuz = TRAFIK_LEVHALARI.filter((l) => l.id !== haricId);
  const dogru = havuz[Math.floor(Math.random() * havuz.length)] ?? TRAFIK_LEVHALARI[0]!;
  const digerleri = TRAFIK_LEVHALARI.filter((l) => l.id !== dogru.id).sort(
    () => Math.random() - 0.5
  );
  const secenekler = [dogru, ...digerleri.slice(0, 3)].sort(() => Math.random() - 0.5);
  return { dogru, secenekler };
}

export default function LevhalarEkrani({ acikLevhaId, onLevhaKapandi }: Props) {
  const [gorunum, setGorunum] = useState<'katalog' | 'sekil' | 'oyun'>('katalog');
  const [kategori, setKategori] = useState<'hepsi' | LevhaKategori>('tanzim');
  const [sorgu, setSorgu] = useState('');
  const [secili, setSecili] = useState<TrafikLevhasi | null>(null);

  const [oyunSorusu, setOyunSorusu] = useState<LevhaSorusu>(() => rastgeleLevhaSorusu());
  const [oyunSecilen, setOyunSecilen] = useState<string | null>(null);
  const [seri, setSeri] = useState(0);
  const [enIyiSeri, setEnIyiSeri] = useState(0);

  useEffect(() => {
    if (!acikLevhaId) return;
    const bulunan = TRAFIK_LEVHALARI.find((l) => l.id === acikLevhaId);
    if (bulunan) {
      setGorunum('katalog');
      setKategori(bulunan.kategori);
      setSecili(bulunan);
    }
  }, [acikLevhaId]);

  useEffect(() => {
    if (!secili) return;
    const tus = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSecili(null);
        onLevhaKapandi?.();
      }
    };
    window.addEventListener('keydown', tus);
    return () => window.removeEventListener('keydown', tus);
  }, [secili, onLevhaKapandi]);

  const temizSorgu = turkceNormalize(sorgu);
  const filtrelenen = TRAFIK_LEVHALARI.filter((l) => {
    if (!temizSorgu && kategori !== 'hepsi' && l.kategori !== kategori) return false;
    if (!temizSorgu) return true;
    const metin = turkceNormalize([l.kod, l.ad, l.ozet, l.neYapmali, ...l.etiketler].join(' '));
    return metin.includes(temizSorgu);
  });

  const kapat = () => {
    setSecili(null);
    onLevhaKapandi?.();
  };

  const oyunCevapla = (levhaId: string) => {
    if (oyunSecilen) return;
    setOyunSecilen(levhaId);
    if (levhaId === oyunSorusu.dogru.id) {
      const yeniSeri = seri + 1;
      setSeri(yeniSeri);
      if (yeniSeri > enIyiSeri) setEnIyiSeri(yeniSeri);
    } else {
      setSeri(0);
    }
  };

  const sonrakiOyun = () => {
    setOyunSorusu(rastgeleLevhaSorusu(oyunSorusu.dogru.id));
    setOyunSecilen(null);
  };

  return (
    <div class="bolum-yigin">
      {/* Alt Sekmeler: Katalog | Şekil & Renk Kodu | Hızlı Levha Oyunu */}
      <div class="ust-mod-cubugu">
        <div class="mod-anahtar" role="tablist" aria-label="Levha ekranı sekmeleri">
          <button
            type="button"
            role="tab"
            aria-selected={gorunum === 'katalog'}
            class={`mod-secim ${gorunum === 'katalog' ? 'aktif' : ''}`}
            onClick={() => setGorunum('katalog')}
          >
            Katalog ({TRAFIK_LEVHALARI.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={gorunum === 'sekil'}
            class={`mod-secim ${gorunum === 'sekil' ? 'aktif' : ''}`}
            onClick={() => setGorunum('sekil')}
          >
            Şekil & Renk Kodu
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={gorunum === 'oyun'}
            class={`mod-secim ${gorunum === 'oyun' ? 'aktif' : ''}`}
            onClick={() => setGorunum('oyun')}
          >
            Hızlı Levha Oyunu
          </button>
        </div>
      </div>

      {gorunum === 'sekil' && (
        <section class="kutu">
          <span class="etiket ana">10 Saniyede Şekil ve Renk Kodu</span>
          <h2>Levhanın Şekli ve Rengi Anlamını Ele Verir</h2>
          <p class="soluk">
            Levhanın içindeki simgeyi ilk kez görsen bile dış şekline bakarak kuralın türünü
            saniyesinde anlarsın:
          </p>
          <div class="sekil-rehberi">
            <div class="sekil-kart">
              <span class="mini-sekil ucgen" aria-hidden="true" />
              <div>
                <strong>Kırmızı Üçgen (T)</strong>
                <small>İleride tehlike var — yavaşla ve dikkatli ol</small>
              </div>
            </div>
            <div class="sekil-kart">
              <span class="mini-sekil kirmizi-daire" aria-hidden="true" />
              <div>
                <strong>Kırmızı Daire (TT)</strong>
                <small>Yasaklama veya hız/dönüş kısıtlaması</small>
              </div>
            </div>
            <div class="sekil-kart">
              <span class="mini-sekil mavi-daire" aria-hidden="true" />
              <div>
                <strong>Mavi Daire (TT)</strong>
                <small>Mecburi yön — ok yönüne uymak zorunlu</small>
              </div>
            </div>
            <div class="sekil-kart">
              <span class="mini-sekil mavi-kare" aria-hidden="true" />
              <div>
                <strong>Mavi / Yeşil Kare (B)</strong>
                <small>Bilgi, yaya geçidi, öncelik ve otoyol yönlendirme</small>
              </div>
            </div>
          </div>
          <div class="ikili-not">
            <div class="not-kutu tehlike">
              <strong>3 Özel Öncelik Şekli (Karıştırma!)</strong>
              <p>
                <strong>Sekizgen = Sadece DUR</strong> · <strong>Ters Üçgen = Sadece YOL VER</strong>{' '}
                · <strong>Sarı Baklava = ANA YOL</strong>.
              </p>
            </div>
            <div class="not-kutu ana">
              <strong>Tek Çizgi vs Çarpı (Park Levhaları)</strong>
              <p>
                Mavi dairede <strong>tek kırmızı çizgi (P-1)</strong> sadece parkı yasaklar (5 dk
                altı yolcu indirme serbest). <strong>Kırmızı çarpı (P-2)</strong> 1 saniye bile
                duraklamayı yasaklar!
              </p>
            </div>
          </div>
        </section>
      )}

      {gorunum === 'oyun' && (
        <section class="kutu levha-oyun-kart">
          <div class="alt-kart-ust">
            <span class="etiket ana">Bu Levhanın Anlamı Nedir?</span>
            <span class="etiket basari">
              Seri: {seri} · En İyi: {enIyiSeri}
            </span>
          </div>

          <div class="modal-levha-govde">
            <LevhaSvg levha={oyunSorusu.dogru} boyut={132} />
            <span class="levha-kod">{oyunSorusu.dogru.kod}</span>
          </div>

          <div class="secenek-liste">
            {oyunSorusu.secenekler.map((s, i) => {
              const dogru = s.id === oyunSorusu.dogru.id;
              const secilenBu = s.id === oyunSecilen;
              let sinif = '';
              if (oyunSecilen) {
                if (dogru) sinif = 'dogru';
                else if (secilenBu) sinif = 'yanlis';
              }
              return (
                <button
                  key={s.id}
                  type="button"
                  disabled={oyunSecilen !== null}
                  class={`secenek-dugme ${sinif}`}
                  onClick={() => oyunCevapla(s.id)}
                >
                  <span class="secenek-harf">{String.fromCharCode(65 + i)}</span>
                  <span>{s.ad}</span>
                </button>
              );
            })}
          </div>

          {oyunSecilen && (
            <>
              <div
                class={`not-kutu ${oyunSecilen === oyunSorusu.dogru.id ? 'basari' : 'tehlike'}`}
                role="status"
              >
                <strong>
                  {oyunSecilen === oyunSorusu.dogru.id
                    ? `Doğru! ${oyunSorusu.dogru.ad}`
                    : `Yanlış — Doğrusu: ${oyunSorusu.dogru.ad}`}
                </strong>
                <p>{oyunSorusu.dogru.neYapmali}</p>
              </div>
              <button type="button" class="dugme" onClick={sonrakiOyun}>
                Sonraki Levha →
              </button>
            </>
          )}
        </section>
      )}

      {gorunum === 'katalog' && (
        <>
          <section class="kutu">
            <div class="arama-satir">
              <label class="gizli" for="levha-ara">
                Levha ara
              </label>
              <input
                id="levha-ara"
                type="search"
                class="girdi"
                placeholder="Levha adı veya kodu… (dur, park, TT-3)"
                value={sorgu}
                onInput={(e) => setSorgu((e.target as HTMLInputElement).value)}
              />
            </div>

            <div class="filtre-satiri" role="tablist" aria-label="Levha kategorileri">
              {LEVHA_KATEGORILERI.map((k) => {
                const adet =
                  k.id === 'hepsi'
                    ? TRAFIK_LEVHALARI.length
                    : TRAFIK_LEVHALARI.filter((l) => l.kategori === k.id).length;
                return (
                  <button
                    key={k.id}
                    type="button"
                    role="tab"
                    aria-selected={kategori === k.id && !temizSorgu}
                    class={`cip ${kategori === k.id && !temizSorgu ? 'secili' : ''}`}
                    onClick={() => {
                      setSorgu('');
                      setKategori(k.id);
                    }}
                  >
                    {k.kisa} ({adet})
                  </button>
                );
              })}
            </div>
          </section>

          {filtrelenen.length === 0 ? (
            <div class="kutu">
              <p class="soluk">Aramana uygun levha bulunamadı. Farklı bir kelime deneyebilirsin.</p>
            </div>
          ) : (
            <div class="levha-izgara">
              {filtrelenen.map((levha) => (
                <button
                  key={levha.id}
                  type="button"
                  class="levha-kart"
                  onClick={() => setSecili(levha)}
                >
                  <LevhaSvg levha={levha} boyut={60} />
                  <span class="levha-kod">{levha.kod}</span>
                  <strong>{levha.ad}</strong>
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {secili && (
        <div
          class="modal-perde"
          role="dialog"
          aria-modal="true"
          aria-labelledby="levha-modal-baslik"
          onClick={kapat}
        >
          <div class="modal-kutu" onClick={(e) => e.stopPropagation()}>
            <div class="modal-ust">
              <span class="etiket ana">{secili.kod}</span>
              <button type="button" class="kapat-dugme" onClick={kapat} aria-label="Kapat">
                ✕
              </button>
            </div>
            <div class="modal-levha-govde">
              <LevhaSvg levha={secili} boyut={116} />
              <h2 id="levha-modal-baslik">{secili.ad}</h2>
              <p>{secili.ozet}</p>
            </div>
            <div class="cevap-serit">
              <strong>Sürücü Ne Yapmalı?</strong> {secili.neYapmali}
            </div>
            {secili.sikHata && (
              <div class="not-kutu tehlike">
                <strong>Sık Yapılan Hata</strong>
                <p>{secili.sikHata}</p>
              </div>
            )}
            <button type="button" class="dugme" onClick={kapat}>
              Anladım
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
