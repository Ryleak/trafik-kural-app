import { useEffect, useState } from 'preact/hooks';
import {
  KAVSAK_SENARYOLARI,
  type KavsakLevha,
  type KavsakSenaryosu,
  type SenaryoArac,
} from '../lib/senaryolar';

interface Props {
  seciliId?: string | undefined;
  onSecimDegisti?: ((id: string) => void) | undefined;
}

function aracPozisyonu(
  arac: SenaryoArac,
  adim: number,
  araFaz: boolean
): { x: number; y: number; aci: number; gecti: boolean; aktif: boolean } {
  if (adim >= arac.sira) {
    if (adim === arac.sira && araFaz && arac.ara) {
      return { ...arac.ara, gecti: false, aktif: true };
    }
    return { ...arac.bitis, gecti: true, aktif: adim === arac.sira };
  }
  return { ...arac.baslangic, gecti: false, aktif: false };
}

function MiniLevha({ levha }: { levha: KavsakLevha }) {
  const { tip, x, y } = levha;
  if (tip === 'dur') {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <polygon
          points="-7,-14 7,-14 14,-7 14,7 7,14 -7,14 -14,7 -14,-7"
          fill="#dc2626"
          stroke="#ffffff"
          stroke-width="2"
        />
        <text
          x="0"
          y="3.5"
          text-anchor="middle"
          fill="#ffffff"
          font-size="8"
          font-weight="800"
          font-family="sans-serif"
        >
          DUR
        </text>
      </g>
    );
  }
  if (tip === 'yolver') {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <polygon
          points="-13,-10 13,-10 0,13"
          fill="#ffffff"
          stroke="#dc2626"
          stroke-width="3.5"
          stroke-linejoin="round"
        />
      </g>
    );
  }
  if (tip === 'anayol') {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <polygon points="0,-14 14,0 0,14 -14,0" fill="#ffffff" stroke="#0f172a" stroke-width="1.5" />
        <polygon points="0,-9.5 9.5,0 0,9.5 -9.5,0" fill="#facc15" />
      </g>
    );
  }
  if (tip === 'donel') {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <circle r="15" fill="#1d4ed8" stroke="#ffffff" stroke-width="2" />
        <path
          d="M-6,-2 A6,6 0 1,0 4,-5 M2,-8 L5,-5 L1,-2"
          fill="none"
          stroke="#ffffff"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
    );
  }
  return null;
}

function AracSekli({ arac, aktif }: { arac: SenaryoArac; aktif: boolean }) {
  if (arac.tur === 'yaya') {
    return (
      <g>
        <circle r="11" fill={arac.renk} stroke="#ffffff" stroke-width="2" />
        <circle cx="0" cy="-3.5" r="3" fill="#ffffff" />
        <path
          d="M-4,5 C-3,1 3,1 4,5"
          fill="none"
          stroke="#ffffff"
          stroke-width="2.2"
          stroke-linecap="round"
        />
      </g>
    );
  }

  if (arac.tur === 'bisiklet') {
    return (
      <g>
        <rect x="-15" y="-7" width="30" height="14" rx="7" fill={arac.renk} stroke="#ffffff" stroke-width="1.8" />
        <line x1="-9" y1="0" x2="9" y2="0" stroke="#ffffff" stroke-width="2" />
        <circle cx="-9" cy="0" r="3" fill="none" stroke="#ffffff" stroke-width="1.8" />
        <circle cx="9" cy="0" r="3" fill="none" stroke="#ffffff" stroke-width="1.8" />
      </g>
    );
  }

  if (arac.tur === 'tramvay') {
    return (
      <g>
        <rect x="-32" y="-12" width="64" height="24" rx="6" fill={arac.renk} stroke="#ffffff" stroke-width="2" />
        <rect x="-24" y="-8" width="14" height="16" rx="2" fill="rgba(255,255,255,0.28)" />
        <rect x="-6" y="-8" width="14" height="16" rx="2" fill="rgba(255,255,255,0.28)" />
        <rect x="12" y="-8" width="12" height="16" rx="2" fill="rgba(255,255,255,0.4)" />
        <text
          x="0"
          y="3.5"
          text-anchor="middle"
          fill="#ffffff"
          font-size="9"
          font-weight="800"
          font-family="sans-serif"
        >
          TRAMVAY
        </text>
      </g>
    );
  }

  if (arac.tur === 'traktor') {
    return (
      <g>
        <rect x="-17" y="-11" width="34" height="22" rx="4" fill={arac.renk} stroke="#ffffff" stroke-width="1.8" />
        <rect x="-15" y="-13" width="11" height="4" rx="1.5" fill="#0f172a" />
        <rect x="-15" y="9" width="11" height="4" rx="1.5" fill="#0f172a" />
        <rect x="6" y="-12" width="7" height="3" rx="1" fill="#0f172a" />
        <rect x="6" y="9" width="7" height="3" rx="1" fill="#0f172a" />
        <rect x="-10" y="-7" width="12" height="14" rx="2" fill="rgba(255,255,255,0.3)" />
      </g>
    );
  }

  const acil = arac.tur === 'ambulans' || arac.tur === 'itfaiye' || arac.tur === 'polis';
  const genislik = acil || arac.tur === 'kamyonet' ? 40 : 34;
  const yukseklik = acil || arac.tur === 'kamyonet' ? 22 : 20;

  return (
    <g>
      {aktif && (
        <rect
          x={-genislik / 2 - 4}
          y={-yukseklik / 2 - 4}
          width={genislik + 8}
          height={yukseklik + 8}
          rx="9"
          fill="none"
          stroke="#facc15"
          stroke-width="2.2"
          opacity="0.9"
        />
      )}
      <rect
        x={-genislik / 2}
        y={-yukseklik / 2}
        width={genislik}
        height={yukseklik}
        rx="6"
        fill={arac.tur === 'ambulans' ? '#ffffff' : arac.renk}
        stroke={arac.tur === 'ambulans' ? '#dc2626' : '#ffffff'}
        stroke-width="2"
      />
      {/* Ön cam (sağ taraf yön = 0 derece) */}
      <rect
        x={genislik / 2 - 11}
        y={-yukseklik / 2 + 3}
        width="6"
        height={yukseklik - 6}
        rx="2"
        fill={arac.tur === 'ambulans' ? '#1e293b' : 'rgba(255,255,255,0.45)'}
      />
      {/* Farlar */}
      <circle cx={genislik / 2 - 1} cy={-yukseklik / 2 + 4} r="1.8" fill="#fef08a" />
      <circle cx={genislik / 2 - 1} cy={yukseklik / 2 - 4} r="1.8" fill="#fef08a" />
      {arac.tur === 'ambulans' && (
        <g>
          <rect x="-9" y="-2" width="10" height="4" fill="#dc2626" />
          <rect x="-6" y="-5" width="4" height="10" fill="#dc2626" />
          <circle cx="3" cy="-5" r="2.8" fill="#3b82f6" class="cakar-mavi" />
          <circle cx="3" cy="5" r="2.8" fill="#ef4444" class="cakar-kirmizi" />
        </g>
      )}
      {arac.tur === 'polis' && (
        <g>
          <rect x="-3" y="-6" width="5" height="6" rx="1" fill="#3b82f6" class="cakar-mavi" />
          <rect x="-3" y="0" width="5" height="6" rx="1" fill="#ef4444" class="cakar-kirmizi" />
        </g>
      )}
      {arac.tur === 'itfaiye' && (
        <g>
          <line x1="-14" y1="-4" x2="2" y2="-4" stroke="#ffffff" stroke-width="1.8" />
          <line x1="-14" y1="4" x2="2" y2="4" stroke="#ffffff" stroke-width="1.8" />
          <circle cx="4" cy="0" r="3" fill="#ef4444" class="cakar-kirmizi" />
        </g>
      )}
    </g>
  );
}

function YolZemini({ senaryo, adim }: { senaryo: KavsakSenaryosu; adim: number }) {
  if (senaryo.tip === 'fermuar-3') {
    return (
      <g>
        <rect x="0" y="0" width="320" height="320" fill="#1e293b" />
        {/* Yeşil kenar bantları */}
        <rect x="0" y="0" width="48" height="320" fill="#14532d" opacity="0.55" />
        <rect x="272" y="0" width="48" height="320" fill="#14532d" opacity="0.55" />
        {/* Kenar çizgileri */}
        <line x1="56" y1="0" x2="56" y2="320" stroke="#ffffff" stroke-width="3" />
        <line x1="264" y1="0" x2="264" y2="320" stroke="#ffffff" stroke-width="3" />
        {/* 3 şerit ayırıcı kesikli çizgiler */}
        <line x1="126" y1="0" x2="126" y2="320" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="14 12" />
        <line x1="194" y1="0" x2="194" y2="320" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="14 12" />
        {/* Açılan acil koridor vurgusu */}
        <rect
          x="112"
          y="0"
          width="44"
          height="320"
          fill="#22c55e"
          opacity={adim >= 1 ? 0.24 : 0.06}
          style={{ transition: 'opacity 0.4s ease' }}
        />
        <text
          x="134"
          y="22"
          text-anchor="middle"
          fill="#86efac"
          font-size="10"
          font-weight="700"
          font-family="sans-serif"
        >
          YAŞAM KORİDORU
        </text>
        <text x="88" y="308" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">
          ← SOLA
        </text>
        <text x="160" y="308" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">
          SAĞA →
        </text>
        <text x="230" y="308" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">
          SAĞA →
        </text>
      </g>
    );
  }

  if (senaryo.tip === 'donel') {
    return (
      <g>
        <rect x="0" y="0" width="320" height="320" fill="#334155" />
        {/* Çim köşeler */}
        <rect x="0" y="0" width="106" height="106" rx="18" fill="#14532d" opacity="0.5" />
        <rect x="214" y="0" width="106" height="106" rx="18" fill="#14532d" opacity="0.5" />
        <rect x="0" y="214" width="106" height="106" rx="18" fill="#14532d" opacity="0.5" />
        <rect x="214" y="214" width="106" height="106" rx="18" fill="#14532d" opacity="0.5" />
        {/* Yol kolları */}
        <rect x="106" y="0" width="108" height="320" fill="#1e293b" />
        <rect x="0" y="106" width="320" height="108" fill="#1e293b" />
        {/* Dönel kavşak dış dairesi */}
        <circle cx="160" cy="160" r="82" fill="#1e293b" stroke="#64748b" stroke-width="2" />
        {/* Şerit kesikli çizgi çemberi */}
        <circle
          cx="160"
          cy="160"
          r="62"
          fill="none"
          stroke="#cbd5e1"
          stroke-width="2"
          stroke-dasharray="10 10"
          opacity="0.7"
        />
        {/* Orta ada (göbek) */}
        <circle cx="160" cy="160" r="40" fill="#15803d" stroke="#ffffff" stroke-width="3" />
        {/* Kol ayırıcı çizgiler */}
        <line x1="160" y1="0" x2="160" y2="78" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="10 10" />
        <line x1="160" y1="242" x2="160" y2="320" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="10 10" />
        <line x1="0" y1="160" x2="78" y2="160" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="10 10" />
        <line x1="242" y1="160" x2="320" y2="160" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="10 10" />
        {/* Yol ver üçgen dişleri */}
        <line x1="164" y1="244" x2="210" y2="244" stroke="#ffffff" stroke-width="3.5" stroke-dasharray="6 5" />
      </g>
    );
  }

  return (
    <g>
      <rect x="0" y="0" width="320" height="320" fill="#334155" />
      {/* Kaldırımlar / köşe adaları */}
      <rect x="0" y="0" width="102" height="102" rx="14" fill="#14532d" opacity="0.48" />
      <rect x="218" y="0" width="102" height="102" rx="14" fill="#14532d" opacity="0.48" />
      <rect x="0" y="218" width="102" height="102" rx="14" fill="#14532d" opacity="0.48" />
      <rect x="218" y="218" width="102" height="102" rx="14" fill="#14532d" opacity="0.48" />
      {/* Asfalt 4 yol */}
      <rect x="102" y="0" width="116" height="320" fill="#1e293b" />
      <rect x="0" y="102" width="320" height="116" fill="#1e293b" />
      {/* Şerit çizgileri */}
      <line x1="160" y1="0" x2="160" y2="96" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="10 10" />
      <line x1="160" y1="224" x2="160" y2="320" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="10 10" />
      <line x1="0" y1="160" x2="96" y2="160" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="10 10" />
      <line x1="224" y1="160" x2="320" y2="160" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="10 10" />
      {/* Dur çizgileri */}
      <line x1="164" y1="220" x2="212" y2="220" stroke="#ffffff" stroke-width="2.5" opacity="0.7" />
      <line x1="108" y1="100" x2="156" y2="100" stroke="#ffffff" stroke-width="2.5" opacity="0.7" />
      <line x1="100" y1="164" x2="100" y2="212" stroke="#ffffff" stroke-width="2.5" opacity="0.7" />
      <line x1="220" y1="108" x2="220" y2="156" stroke="#ffffff" stroke-width="2.5" opacity="0.7" />

      {/* Tramvay rayları */}
      {senaryo.tip === 'tramvay' && (
        <g>
          <line x1="0" y1="152" x2="320" y2="152" stroke="#94a3b8" stroke-width="3" />
          <line x1="0" y1="168" x2="320" y2="168" stroke="#94a3b8" stroke-width="3" />
          <line
            x1="0"
            y1="160"
            x2="320"
            y2="160"
            stroke="#64748b"
            stroke-width="14"
            stroke-dasharray="3 9"
            opacity="0.45"
          />
        </g>
      )}
    </g>
  );
}

export default function KavsakSim({ seciliId, onSecimDegisti }: Props) {
  const [filtre, setFiltre] = useState<'hepsi' | 'kavsak' | 'acil' | 'yaya'>('hepsi');
  const [aktifId, setAktifId] = useState<string>(seciliId || KAVSAK_SENARYOLARI[0]!.id);
  const [adim, setAdim] = useState(0);
  const [araFaz, setAraFaz] = useState(false);
  const [oynuyor, setOynuyor] = useState(false);

  useEffect(() => {
    if (seciliId && KAVSAK_SENARYOLARI.some((s) => s.id === seciliId)) {
      setAktifId(seciliId);
      setFiltre('hepsi');
      setAdim(0);
      setAraFaz(false);
      setOynuyor(false);
    }
  }, [seciliId]);

  const liste =
    filtre === 'hepsi'
      ? KAVSAK_SENARYOLARI
      : KAVSAK_SENARYOLARI.filter((s) => s.kategori === filtre);

  const senaryo = KAVSAK_SENARYOLARI.find((s) => s.id === aktifId) ?? KAVSAK_SENARYOLARI[0]!;
  const maxAdim = Math.max(...senaryo.araclar.map((a) => a.sira));

  // Otomatik adım adım oynatma
  useEffect(() => {
    if (!oynuyor) return;
    if (adim >= maxAdim && !araFaz) {
      const bitis = window.setTimeout(() => setOynuyor(false), 1200);
      return () => window.clearTimeout(bitis);
    }
    const sure = araFaz ? 650 : 1250;
    const t = window.setTimeout(() => {
      if (araFaz) {
        setAraFaz(false);
      } else {
        const sonraki = adim + 1;
        const araVar = senaryo.araclar.some((a) => a.sira === sonraki && a.ara);
        setAdim(sonraki);
        setAraFaz(araVar);
      }
    }, sure);
    return () => window.clearTimeout(t);
  }, [oynuyor, adim, araFaz, maxAdim, senaryo]);

  const senaryoSec = (id: string) => {
    setAktifId(id);
    setAdim(0);
    setAraFaz(false);
    setOynuyor(false);
    onSecimDegisti?.(id);
  };

  const sonrakiAdim = () => {
    setOynuyor(false);
    if (adim >= maxAdim) {
      setAdim(0);
      setAraFaz(false);
      return;
    }
    const sonraki = adim + 1;
    const araVar = senaryo.araclar.some((a) => a.sira === sonraki && a.ara);
    setAdim(sonraki);
    if (araVar) {
      setAraFaz(true);
      window.setTimeout(() => setAraFaz(false), 550);
    } else {
      setAraFaz(false);
    }
  };

  const baslatDurdur = () => {
    if (oynuyor) {
      setOynuyor(false);
      return;
    }
    if (adim >= maxAdim) {
      setAdim(0);
      setAraFaz(false);
    }
    setOynuyor(true);
  };

  const siraliAraclar = [...senaryo.araclar].sort((a, b) => a.sira - b.sira);

  return (
    <section class="sim-kapsayici" aria-label="İnteraktif Kavşak Simülatörü">
      {/* Filtre ve senaryo seçici */}
      <div class="filtre-satiri" role="tablist" aria-label="Senaryo kategorisi">
        {(
          [
            ['hepsi', `Tümü (${KAVSAK_SENARYOLARI.length})`],
            ['kavsak', 'Kavşaklar'],
            ['acil', 'Ambulans & Acil'],
            ['yaya', 'Yaya Önceliği'],
          ] as const
        ).map(([kod, ad]) => (
          <button
            key={kod}
            type="button"
            role="tab"
            aria-selected={filtre === kod}
            class={`cip ${filtre === kod ? 'secili' : ''}`}
            onClick={() => {
              setFiltre(kod);
              const ilk =
                kod === 'hepsi'
                  ? KAVSAK_SENARYOLARI[0]
                  : KAVSAK_SENARYOLARI.find((s) => s.kategori === kod);
              if (ilk && !liste.some((x) => x.id === aktifId)) senaryoSec(ilk.id);
            }}
          >
            {ad}
          </button>
        ))}
      </div>

      <div class="senaryo-serit" aria-label="Kavşak senaryoları">
        {liste.map((s) => (
          <button
            key={s.id}
            type="button"
            class={`senaryo-secim ${s.id === senaryo.id ? 'aktif' : ''}`}
            onClick={() => senaryoSec(s.id)}
          >
            <span class="senaryo-etiket">{s.etiket}</span>
            <strong>{s.kisaBaslik}</strong>
          </button>
        ))}
      </div>

      {/* Ana simülatör ızgarası (mobilde alt alta, masaüstünde yan yana) */}
      <div class="sim-izgara">
        <div class="sim-sahne-kutu">
          <div class="sim-ust-bilgi">
            <span class="etiket ana">{senaryo.ktkMadde}</span>
            <span class="adim-gosterge">
              Adım {adim} / {maxAdim}
            </span>
          </div>

          <div class="svg-cerceve">
            <svg
              viewBox="0 0 320 320"
              class="kavsak-svg"
              role="img"
              aria-label={`${senaryo.baslik} kavşak çizimi`}
            >
              <YolZemini senaryo={senaryo} adim={adim} />

              {senaryo.levhalar?.map((l, i) => (
                <MiniLevha key={i} levha={l} />
              ))}

              {/* Yaya çizgisiz notu */}
              {senaryo.id === 'donuste-yaya' && (
                <text
                  x="266"
                  y="108"
                  text-anchor="middle"
                  fill="#fde047"
                  font-size="9"
                  font-weight="700"
                >
                  ÇİZGİ YOK!
                </text>
              )}

              {senaryo.araclar.map((arac) => {
                const pos = aracPozisyonu(arac, adim, araFaz);
                return (
                  <g
                    key={arac.id}
                    class="arac-grup"
                    style={{
                      transform: `translate(${pos.x}px, ${pos.y}px) rotate(${pos.aci}deg)`,
                    }}
                  >
                    <AracSekli arac={arac} aktif={pos.aktif} />
                    {/* Araç etiketi ve geçiş sırası (düz dursun diye ters döndürülür) */}
                    <g style={{ transform: `rotate(${-pos.aci}deg)` }}>
                      <circle
                        cx="0"
                        cy="-18"
                        r="10"
                        fill={pos.gecti || pos.aktif ? '#16a34a' : '#0f172a'}
                        stroke="#ffffff"
                        stroke-width="1.5"
                      />
                      <text
                        x="0"
                        y="-14.5"
                        text-anchor="middle"
                        fill="#ffffff"
                        font-size="9.5"
                        font-weight="800"
                        font-family="sans-serif"
                      >
                        {arac.etiket}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Kontrol çubuğu */}
          <div class="sim-kontroller">
            <button type="button" class="dugme" onClick={baslatDurdur}>
              {oynuyor ? 'Durdur' : adim >= maxAdim ? 'Tekrar Oynat' : 'Animasyonu Oynat'}
            </button>
            <button type="button" class="dugme ikincil" onClick={sonrakiAdim}>
              {adim >= maxAdim ? 'Başlangıç' : 'Adım Adım →'}
            </button>
            {adim > 0 && (
              <button
                type="button"
                class="dugme kucuk"
                onClick={() => {
                  setOynuyor(false);
                  setAdim(0);
                  setAraFaz(false);
                }}
              >
                Sıfırla
              </button>
            )}
          </div>
        </div>

        {/* Sağ panel: Soru, Kesin Cevap ve Adım Sırası */}
        <div class="sim-detay-kutu">
          <div class="kutu">
            <span class="etiket uyari">{senaryo.etiket}</span>
            <h2 class="buyuk-baslik">{senaryo.baslik}</h2>
            <p class="soru-metni">{senaryo.soru}</p>
            <div class="cevap-serit">
              <strong>Kesin Sıra:</strong> {senaryo.kisaCevap}
            </div>
            <p>{senaryo.aciklama}</p>
          </div>

          <div class="kutu">
            <h3>Geçiş Sırası ve Sebebi</h3>
            <ol class="sira-listesi">
              {siraliAraclar.map((a) => {
                const suAnAktif = adim === a.sira;
                const tamam = adim > a.sira;
                return (
                  <li
                    key={a.id}
                    class={`sira-oge ${suAnAktif ? 'aktif' : ''} ${tamam ? 'tamam' : ''}`}
                    onClick={() => {
                      setOynuyor(false);
                      setAdim(a.sira);
                      setAraFaz(false);
                    }}
                  >
                    <span class="sira-rozet" style={{ background: a.renk }}>
                      {a.sira}
                    </span>
                    <div>
                      <strong>
                        {a.ad} <span class="soluk">({a.yonAciklama})</span>
                      </strong>
                      <p class="soluk kucuk-metin">{a.neden}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div class="ikili-not">
            <div class="not-kutu basari">
              <strong>Altın Kural</strong>
              <p>{senaryo.altinKural}</p>
            </div>
            <div class="not-kutu tehlike">
              <strong>Sık Yapılan Hata</strong>
              <p>{senaryo.sikHata}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
