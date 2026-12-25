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

export default function LevhalarEkrani({ acikLevhaId, onLevhaKapandi }: Props) {
  const [kategori, setKategori] = useState<'hepsi' | LevhaKategori>('hepsi');
  const [sorgu, setSorgu] = useState('');
  const [secili, setSecili] = useState<TrafikLevhasi | null>(null);

  useEffect(() => {
    if (!acikLevhaId) return;
    const bulunan = TRAFIK_LEVHALARI.find((l) => l.id === acikLevhaId);
    if (bulunan) setSecili(bulunan);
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
    if (kategori !== 'hepsi' && l.kategori !== kategori) return false;
    if (!temizSorgu) return true;
    const metin = turkceNormalize([l.kod, l.ad, l.ozet, l.neYapmali, ...l.etiketler].join(' '));
    return metin.includes(temizSorgu);
  });

  const kapat = () => {
    setSecili(null);
    onLevhaKapandi?.();
  };

  return (
    <div class="bolum-yigin">
      {/* 10 Saniyede Şekil Rehberi */}
      <section class="kutu">
        <span class="etiket ana">10 Saniyede Şekil ve Renk Kodu</span>
        <h2>Levhanın Şekli Anlamını Ele Verir</h2>
        <div class="sekil-rehberi">
          <div class="sekil-kart">
            <span class="mini-sekil ucgen" aria-hidden="true" />
            <div>
              <strong>Kırmızı Üçgen</strong>
              <small>İleride tehlike var, yavaşla</small>
            </div>
          </div>
          <div class="sekil-kart">
            <span class="mini-sekil kirmizi-daire" aria-hidden="true" />
            <div>
              <strong>Kırmızı Daire</strong>
              <small>Yasaklama veya hız kısıtlaması</small>
            </div>
          </div>
          <div class="sekil-kart">
            <span class="mini-sekil mavi-daire" aria-hidden="true" />
            <div>
              <strong>Mavi Daire</strong>
              <small>Mecburi yön (uymak zorunlu)</small>
            </div>
          </div>
          <div class="sekil-kart">
            <span class="mini-sekil mavi-kare" aria-hidden="true" />
            <div>
              <strong>Mavi / Yeşil Kare</strong>
              <small>Bilgi, geçit ve otoyol yönlendirme</small>
            </div>
          </div>
        </div>
      </section>

      {/* Arama ve kategori filtresi */}
      <section class="kutu">
        <div class="arama-satir">
          <label class="gizli" for="levha-ara">
            Levha ara
          </label>
          <input
            id="levha-ara"
            type="search"
            class="girdi"
            placeholder="Levha adı veya kodu ara… (ör. dur, yaya, park, TT-3)"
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
                aria-selected={kategori === k.id}
                class={`cip ${kategori === k.id ? 'secili' : ''}`}
                onClick={() => setKategori(k.id)}
              >
                {k.kisa} ({adet})
              </button>
            );
          })}
        </div>
      </section>

      {/* Levha Kart Izgarası */}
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
              <LevhaSvg levha={levha} boyut={66} />
              <span class="levha-kod">{levha.kod}</span>
              <strong>{levha.ad}</strong>
            </button>
          ))}
        </div>
      )}

      {/* Detay Modalı */}
      {secili && (
        <div class="modal-perde" role="dialog" aria-modal="true" aria-labelledby="levha-modal-baslik" onClick={kapat}>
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
