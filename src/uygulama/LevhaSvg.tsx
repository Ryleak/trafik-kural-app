import type { TrafikLevhasi } from '../lib/levhalar';

interface Props {
  levha: TrafikLevhasi;
  boyut?: number;
}

function Sembol({ id }: { id: string }) {
  switch (id) {
    case 'dur':
      return (
        <text
          x="50"
          y="59"
          text-anchor="middle"
          fill="#ffffff"
          font-size="25"
          font-weight="800"
          font-family="sans-serif"
          letter-spacing="1"
        >
          DUR
        </text>
      );
    case 'yol-ver':
      return null;
    case 'ana-yol':
      return null;
    case 'ana-yol-sonu':
      return (
        <g stroke="#0f172a" stroke-width="4.5">
          <line x1="28" y1="68" x2="68" y2="28" />
          <line x1="34" y1="74" x2="74" y2="34" />
          <line x1="22" y1="62" x2="62" y2="22" />
        </g>
      );
    case 'karsidan-gelene-yol-ver':
      return (
        <g>
          {/* Senin yönün: kırmızı yukarı ok */}
          <path d="M38 68 V34 M30 42 L38 32 L46 42" fill="none" stroke="#dc2626" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
          {/* Karşı yön: siyah aşağı ok */}
          <path d="M62 32 V66 M54 58 L62 68 L70 58" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
        </g>
      );
    case 'girisi-olmayan-yol':
      return (
        <g>
          <circle cx="50" cy="50" r="44" fill="#dc2626" />
          <rect x="20" y="42" width="60" height="16" rx="2.5" fill="#ffffff" />
        </g>
      );
    case 'tasit-trafigine-kapali':
      return null;
    case 'sola-donulmez':
      return (
        <g>
          <path d="M62 70 V48 Q62 38 52 38 H34 M42 30 L32 38 L42 46" fill="none" stroke="#0f172a" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" stroke-width="7.5" />
        </g>
      );
    case 'saga-donulmez':
      return (
        <g>
          <path d="M38 70 V48 Q38 38 48 38 H66 M58 30 L68 38 L58 46" fill="none" stroke="#0f172a" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" stroke-width="7.5" />
        </g>
      );
    case 'u-donusu-yapilmaz':
      return (
        <g>
          <path d="M62 70 V42 A12 12 0 0 0 38 42 V62 M30 54 L38 64 L46 54" fill="none" stroke="#0f172a" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" stroke-width="7.5" />
        </g>
      );
    case 'sollama-yasak':
      return (
        <g>
          {/* Sol: kırmızı araç */}
          <rect x="23" y="42" width="22" height="16" rx="4" fill="#dc2626" />
          <rect x="26" y="56" width="5" height="6" rx="1" fill="#dc2626" />
          <rect x="37" y="56" width="5" height="6" rx="1" fill="#dc2626" />
          {/* Sağ: siyah araç */}
          <rect x="55" y="42" width="22" height="16" rx="4" fill="#0f172a" />
          <rect x="58" y="56" width="5" height="6" rx="1" fill="#0f172a" />
          <rect x="69" y="56" width="5" height="6" rx="1" fill="#0f172a" />
        </g>
      );
    case 'hiz-siniri-50':
      return (
        <text x="50" y="62" text-anchor="middle" fill="#0f172a" font-size="34" font-weight="800" font-family="sans-serif">
          50
        </text>
      );
    case 'korna-yasak':
      return (
        <g>
          <path d="M28 53 H44 L64 41 V61 L44 49 H28 Z" fill="#0f172a" />
          <circle cx="69" cy="51" r="4" fill="#0f172a" />
          <line x1="24" y1="24" x2="76" y2="76" stroke="#dc2626" stroke-width="7.5" />
        </g>
      );
    case 'yasaklama-sonu':
      return (
        <g>
          <circle cx="50" cy="50" r="44" fill="#ffffff" stroke="#0f172a" stroke-width="4" />
          <line x1="26" y1="74" x2="74" y2="26" stroke="#0f172a" stroke-width="5" />
          <line x1="20" y1="68" x2="68" y2="20" stroke="#0f172a" stroke-width="4" />
          <line x1="32" y1="80" x2="80" y2="32" stroke="#0f172a" stroke-width="4" />
        </g>
      );
    case 'ileri-mecburi':
      return (
        <path d="M50 74 V28 M34 44 L50 26 L66 44" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
      );
    case 'saga-mecburi':
      return (
        <path d="M26 50 H72 M56 34 L74 50 L56 66" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
      );
    case 'ada-etrafi':
      return (
        <g fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M35 34 A22 22 0 1 0 65 34" />
          <path d="M55 28 L66 34 L58 44" />
          <path d="M40 24 L32 34 L43 38" />
        </g>
      );
    case 'mecburi-bisiklet':
      return (
        <g fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="33" cy="60" r="10" />
          <circle cx="67" cy="60" r="10" />
          <path d="M33 60 L47 43 H61 L67 60 M47 43 L52 60 M42 38 H50" />
        </g>
      );

    // TEHLİKE UYARI (ÜÇGEN İÇİ)
    case 'kontrolsuz-kavsak':
      return (
        <g stroke="#0f172a" stroke-width="6.5" stroke-linecap="round">
          <line x1="38" y1="53" x2="62" y2="75" />
          <line x1="62" y1="53" x2="38" y2="75" />
        </g>
      );
    case 'anayol-taliyol-kavsak':
      return (
        <g>
          <path d="M50 38 V78" stroke="#0f172a" stroke-width="7.5" stroke-linecap="round" />
          <path d="M43 46 L50 36 L57 46" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
          <line x1="34" y1="62" x2="66" y2="62" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round" />
        </g>
      );
    case 'donel-kavsak-yaklasim':
      return (
        <g fill="none" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="50" cy="63" r="12" stroke-dasharray="18 7" />
          <path d="M58 54 L62 62 L54 62" />
        </g>
      );
    case 'isikli-isaret':
      return (
        <g>
          <rect x="42" y="38" width="16" height="40" rx="4" fill="#0f172a" />
          <circle cx="50" cy="46" r="4.2" fill="#ef4444" />
          <circle cx="50" cy="58" r="4.2" fill="#facc15" />
          <circle cx="50" cy="70" r="4.2" fill="#22c55e" />
        </g>
      );
    case 'yaya-gecidi-uyari':
      return (
        <g>
          <circle cx="50" cy="44" r="4.5" fill="#0f172a" />
          <path d="M50 49 V62 M43 55 L57 54 M50 62 L44 72 M50 62 L56 72" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
          <line x1="33" y1="77" x2="67" y2="77" stroke="#0f172a" stroke-width="3.5" stroke-dasharray="6 4" />
        </g>
      );
    case 'okul-gecidi-uyari':
      return (
        <g>
          <circle cx="44" cy="46" r="4" fill="#0f172a" />
          <path d="M44 51 V64 M39 57 L50 56 M44 64 L39 74 M44 64 L49 74" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round" />
          <circle cx="58" cy="51" r="3.4" fill="#0f172a" />
          <path d="M58 55 V66 M53 60 L63 59 M58 66 L54 74 M58 66 L62 74" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        </g>
      );
    case 'saga-viraj':
      return (
        <path d="M44 76 V56 Q44 48 52 46 L60 44 M54 39 L62 44 L56 51" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      );
    case 'sola-viraj':
      return (
        <path d="M56 76 V56 Q56 48 48 46 L40 44 M46 39 L38 44 L44 51" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      );
    case 'kaygan-yol':
      return (
        <g>
          <rect x="40" y="44" width="20" height="12" rx="3" fill="#0f172a" />
          <path d="M42 58 Q36 66 44 74 M58 58 Q64 66 56 74" fill="none" stroke="#0f172a" stroke-width="3.8" stroke-linecap="round" />
        </g>
      );
    case 'kasisli-kopru':
      return (
        <path d="M28 73 H38 Q50 55 62 73 H72" fill="#0f172a" />
      );
    case 'daralan-kaplama':
      return (
        <g fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M38 76 V62 L44 52 V42" />
          <path d="M62 76 V62 L56 52 V42" />
        </g>
      );
    case 'iki-yonlu-trafik':
      return (
        <g fill="none" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M43 74 V48 M38 54 L43 46 L48 54" />
          <path d="M57 48 V74 M52 68 L57 76 L62 68" />
        </g>
      );
    case 'yol-calismasi':
      return (
        <g>
          <circle cx="52" cy="46" r="4" fill="#0f172a" />
          <path d="M50 51 L45 64 L54 74 M48 55 L38 66" stroke="#0f172a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M30 75 Q37 64 45 75 Z" fill="#0f172a" />
        </g>
      );
    case 'kontrolsuz-demiryolu':
      return (
        <g>
          <rect x="34" y="56" width="32" height="12" rx="2" fill="#0f172a" />
          <rect x="52" y="48" width="12" height="10" fill="#0f172a" />
          <rect x="38" y="48" width="5" height="9" fill="#0f172a" />
          <circle cx="40" cy="72" r="3.5" fill="#0f172a" />
          <circle cx="50" cy="72" r="3.5" fill="#0f172a" />
          <circle cx="60" cy="72" r="3.5" fill="#0f172a" />
        </g>
      );
    case 'dikkat-tehlike':
      return (
        <g>
          <rect x="46.5" y="40" width="7" height="23" rx="3.5" fill="#0f172a" />
          <circle cx="50" cy="72" r="4.2" fill="#0f172a" />
        </g>
      );

    // BİLGİ & PARK
    case 'park-yeri':
      return (
        <text x="50" y="68" text-anchor="middle" fill="#ffffff" font-size="52" font-weight="800" font-family="sans-serif">
          P
        </text>
      );
    case 'yaya-gecidi-bilgi':
      return (
        <g>
          <polygon points="50,18 82,76 18,76" fill="#ffffff" />
          <circle cx="50" cy="40" r="5" fill="#0f172a" />
          <path d="M50 46 V60 M42 53 L58 51 M50 60 L43 71 M50 60 L57 71" stroke="#0f172a" stroke-width="4.2" stroke-linecap="round" />
        </g>
      );
    case 'okul-gecidi-bilgi':
      return (
        <g>
          <polygon points="50,18 82,76 18,76" fill="#ffffff" />
          <circle cx="44" cy="44" r="4.2" fill="#0f172a" />
          <path d="M44 49 V62 M39 55 L50 54 M44 62 L39 71 M44 62 L49 71" stroke="#0f172a" stroke-width="3.8" stroke-linecap="round" />
          <circle cx="58" cy="49" r="3.5" fill="#0f172a" />
          <path d="M58 53 V64 M54 58 L63 57 M58 64 L54 71 M58 64 L62 71" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        </g>
      );
    case 'onceligi-olan-yon':
      return (
        <g>
          {/* Senin yönün: kalın beyaz yukarı ok */}
          <path d="M60 76 V26 M48 38 L60 24 L72 38" fill="none" stroke="#ffffff" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
          {/* Karşı yön: kırmızı aşağı ok */}
          <path d="M36 28 V68 M28 60 L36 70 L44 60" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
        </g>
      );
    case 'tek-yon':
      return (
        <path d="M50 76 V26 M34 42 L50 24 L66 42" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
      );
    case 'otoyol-baslangic':
      return (
        <g fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round">
          <line x1="36" y1="78" x2="45" y2="24" />
          <line x1="64" y1="78" x2="55" y2="24" />
          <line x1="22" y1="48" x2="78" y2="48" stroke-width="7" />
        </g>
      );
    case 'hastane':
      return (
        <text x="50" y="68" text-anchor="middle" fill="#ffffff" font-size="52" font-weight="800" font-family="sans-serif">
          H
        </text>
      );
    case 'cikmaz-yol':
      return (
        <g>
          <rect x="44" y="34" width="12" height="46" fill="#ffffff" />
          <rect x="30" y="22" width="40" height="14" rx="2" fill="#dc2626" />
        </g>
      );
    default:
      return null;
  }
}

export default function LevhaSvg({ levha, boyut = 68 }: Props) {
  const { sekil, id, ad } = levha;

  return (
    <svg
      viewBox="0 0 100 100"
      width={boyut}
      height={boyut}
      class="levha-svg"
      role="img"
      aria-label={ad}
    >
      {sekil === 'ucgen' && (
        <polygon
          points="50,9 93,86 7,86"
          fill="#ffffff"
          stroke="#dc2626"
          stroke-width="9"
          stroke-linejoin="round"
        />
      )}

      {sekil === 'ters-ucgen' && (
        <polygon
          points="8,14 92,14 50,89"
          fill="#ffffff"
          stroke="#dc2626"
          stroke-width="10"
          stroke-linejoin="round"
        />
      )}

      {sekil === 'sekizgen' && (
        <polygon
          points="32,8 68,8 92,32 92,68 68,92 32,92 8,68 8,32"
          fill="#dc2626"
          stroke="#ffffff"
          stroke-width="3.5"
        />
      )}

      {sekil === 'baklava' && (
        <g>
          <polygon points="50,6 94,50 50,94 6,50" fill="#ffffff" stroke="#0f172a" stroke-width="3" />
          <polygon points="50,20 80,50 50,80 20,50" fill="#facc15" />
        </g>
      )}

      {sekil === 'kirmizi-daire' && id !== 'girisi-olmayan-yol' && id !== 'yasaklama-sonu' && (
        <circle cx="50" cy="50" r="41" fill="#ffffff" stroke="#dc2626" stroke-width="10" />
      )}

      {sekil === 'mavi-daire' && (
        <circle cx="50" cy="50" r="44" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5" />
      )}

      {sekil === 'park-yasak' && (
        <g>
          <circle cx="50" cy="50" r="41" fill="#1d4ed8" stroke="#dc2626" stroke-width="10" />
          <line x1="22" y1="22" x2="78" y2="78" stroke="#dc2626" stroke-width="9.5" />
        </g>
      )}

      {sekil === 'duraklama-yasak' && (
        <g>
          <circle cx="50" cy="50" r="41" fill="#1d4ed8" stroke="#dc2626" stroke-width="10" />
          <line x1="22" y1="22" x2="78" y2="78" stroke="#dc2626" stroke-width="9.5" />
          <line x1="78" y1="22" x2="22" y2="78" stroke="#dc2626" stroke-width="9.5" />
        </g>
      )}

      {sekil === 'mavi-kare' && (
        <rect x="8" y="8" width="84" height="84" rx="10" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5" />
      )}

      {sekil === 'yesil-kare' && (
        <rect x="8" y="8" width="84" height="84" rx="10" fill="#15803d" stroke="#ffffff" stroke-width="2.5" />
      )}

      <Sembol id={id} />
    </svg>
  );
}
