import { useState } from 'preact/hooks';
import { TRAFIK_ISIGI_MODLARI } from '../lib/kurallar';

export default function TrafikIsigiSim() {
  const [seciliId, setSeciliId] = useState(TRAFIK_ISIGI_MODLARI[0]!.id);
  const mod = TRAFIK_ISIGI_MODLARI.find((m) => m.id === seciliId) ?? TRAFIK_ISIGI_MODLARI[0]!;

  return (
    <div class="isik-sim kutu">
      <div class="bolum-ust">
        <div>
          <span class="etiket uyari">KTY Madde 26 · Canlı Gösterim</span>
          <h2>Sarı ve Kırmızı Lamba Yanıp Sönmesi Nedir?</h2>
          <p class="soluk">
            Aşağıdaki ışık modlarına dokunarak gerçek yanıp sönme davranışını ve yasal karşılığını gör.
          </p>
        </div>
      </div>

      <div class="filtre-satiri" role="tablist" aria-label="Trafik ışığı modları">
        {TRAFIK_ISIGI_MODLARI.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={m.id === mod.id}
            class={`cip ${m.id === mod.id ? 'secili' : ''}`}
            onClick={() => setSeciliId(m.id)}
          >
            {m.kisaEtiket}
          </button>
        ))}
      </div>

      <div class="isik-izgara">
        {/* Gerçekçi trafik lambası */}
        <div class="lamba-govde" aria-hidden="true">
          <div
            class={`lamba-goz kirmizi ${mod.kirmizi === 'sabit' ? 'acik' : ''} ${
              mod.kirmizi === 'yanip' ? 'fasilali' : ''
            }`}
          />
          <div
            class={`lamba-goz sari ${mod.sari === 'sabit' ? 'acik' : ''} ${
              mod.sari === 'yanip' ? 'fasilali' : ''
            }`}
          />
          <div class={`lamba-goz yesil ${mod.yesil !== 'kapali' ? 'acik' : ''}`}>
            {mod.yesil === 'ok' && (
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#052e16" stroke-width="3">
                <path d="M5 12h14m-6-6 6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            )}
          </div>
        </div>

        {/* Açıklama */}
        <div class="isik-aciklama">
          <span class="etiket ana">{mod.levhaKarsiligi}</span>
          <h3>{mod.ad}</h3>
          <div class="cevap-serit">
            <strong>Ne Yapmalısın?</strong> {mod.neYapmali}
          </div>
          <p>{mod.detay}</p>
          {mod.uyari && (
            <div class="not-kutu tehlike">
              <strong>Kritik Ayrım</strong>
              <p>{mod.uyari}</p>
            </div>
          )}
        </div>
      </div>

      {/* Hızlı karşılaştırma şeridi */}
      <div class="ikili-not">
        <div class="not-kutu uyari">
          <strong>Yanıp Sönen Sarı = YOL VER</strong>
          <p>Durmak zorunda değilsin; hızını azalt, iki yönü kontrol et ve dikkatlice geç.</p>
        </div>
        <div class="not-kutu tehlike">
          <strong>Yanıp Sönen Kırmızı = DUR</strong>
          <p>Yol boş görünse bile tekerlekler tam durmalı! Kontrol ettikten sonra yeniden kalkış yap.</p>
        </div>
      </div>
    </div>
  );
}
