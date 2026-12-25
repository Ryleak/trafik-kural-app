import type { GostergeIsigi } from '../lib/gostergeler';

interface Props {
  isik: GostergeIsigi;
  boyut?: number;
}

function ikonRengi(isik: GostergeIsigi): string {
  if (isik.id === 'uzun-far') return '#3b82f6';
  if (isik.renk === 'kirmizi') return '#ef4444';
  if (isik.renk === 'sari') return '#f59e0b';
  return '#22c55e';
}

function IkonYolu({ id, renk }: { id: string; renk: string }) {
  switch (id) {
    case 'yag-basinci':
      return (
        <g fill="none" stroke={renk} stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 52 L28 44 H54 L70 36 L76 41 L58 60 H26 Z" />
          <path d="M18 52 L14 44 L22 41" />
          <line x1="36" y1="36" x2="48" y2="36" />
          <line x1="42" y1="36" x2="42" y2="44" />
          <path d="M80 49 C80 49 85 56 85 60 A5 5 0 0 1 75 60 C75 56 80 49 80 49 Z" fill={renk} stroke="none" />
        </g>
      );
    case 'hararet':
      return (
        <g fill="none" stroke={renk} stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
          <line x1="50" y1="22" x2="50" y2="56" />
          <circle cx="50" cy="60" r="6" fill={renk} />
          <line x1="50" y1="30" x2="60" y2="30" />
          <line x1="50" y1="39" x2="60" y2="39" />
          <line x1="50" y1="48" x2="60" y2="48" />
          <path d="M22 72 Q30 66 38 72 T54 72 T70 72 T78 72" />
          <path d="M26 80 Q34 75 42 80 T58 80 T74 80" />
        </g>
      );
    case 'fren-sistemi':
      return (
        <g fill="none" stroke={renk} stroke-width="4.5" stroke-linecap="round">
          <circle cx="50" cy="50" r="22" />
          <path d="M21 34 A34 34 0 0 0 21 66" />
          <path d="M79 34 A34 34 0 0 1 79 66" />
          <line x1="50" y1="38" x2="50" y2="53" />
          <circle cx="50" cy="61" r="2.5" fill={renk} stroke="none" />
        </g>
      );
    case 'aku-sarj':
      return (
        <g fill="none" stroke={renk} stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
          <rect x="20" y="34" width="60" height="38" rx="4" />
          <rect x="28" y="26" width="10" height="8" rx="1" />
          <rect x="62" y="26" width="10" height="8" rx="1" />
          <line x1="29" y1="53" x2="41" y2="53" />
          <line x1="59" y1="53" x2="71" y2="53" />
          <line x1="65" y1="47" x2="65" y2="59" />
        </g>
      );
    case 'airbag':
      return (
        <g fill="none" stroke={renk} stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="58" cy="28" r="6" fill={renk} stroke="none" />
          <circle cx="34" cy="40" r="12" />
          <path d="M58 38 L52 58 H70 L74 74" />
          <path d="M56 44 L45 50" />
        </g>
      );
    case 'emniyet-kemeri':
      return (
        <g fill="none" stroke={renk} stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="50" cy="24" r="7" fill={renk} stroke="none" />
          <path d="M36 42 Q50 36 64 42 V72 H36 Z" />
          <line x1="34" y1="38" x2="66" y2="70" stroke="#0f172a" stroke-width="7" />
          <line x1="34" y1="38" x2="66" y2="70" stroke={renk} stroke-width="3.5" />
        </g>
      );
    case 'motor-ariza':
      return (
        <g fill="none" stroke={renk} stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M34 32 H56 M45 32 V40" />
          <path d="M26 42 H64 L70 48 H78 V66 H70 L64 70 H34 L26 62 Z" />
          <line x1="18" y1="46" x2="18" y2="62" />
          <line x1="18" y1="54" x2="26" y2="54" />
        </g>
      );
    case 'abs':
      return (
        <g fill="none" stroke={renk} stroke-width="4" stroke-linecap="round">
          <circle cx="50" cy="50" r="24" />
          <path d="M19 33 A35 35 0 0 0 19 67" />
          <path d="M81 33 A35 35 0 0 1 81 67" />
          <text
            x="50"
            y="56"
            text-anchor="middle"
            fill={renk}
            stroke="none"
            font-size="18"
            font-weight="800"
            font-family="sans-serif"
          >
            ABS
          </text>
        </g>
      );
    case 'esp':
      return (
        <g fill="none" stroke={renk} stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
          <rect x="30" y="24" width="40" height="20" rx="5" />
          <circle cx="38" cy="46" r="3" fill={renk} />
          <circle cx="62" cy="46" r="3" fill={renk} />
          <path d="M36 52 Q26 62 38 72 T34 84" />
          <path d="M64 52 Q54 62 66 72 T62 84" />
        </g>
      );
    case 'lastik-basinc':
      return (
        <g fill="none" stroke={renk} stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M30 28 C20 42 22 64 34 72 H66 C78 64 80 42 70 28" />
          <line x1="36" y1="72" x2="36" y2="79" />
          <line x1="50" y1="72" x2="50" y2="79" />
          <line x1="64" y1="72" x2="64" y2="79" />
          <line x1="50" y1="36" x2="50" y2="54" />
          <circle cx="50" cy="62" r="2.8" fill={renk} stroke="none" />
        </g>
      );
    case 'dpf':
      return (
        <g fill="none" stroke={renk} stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
          <rect x="26" y="34" width="46" height="32" rx="6" />
          <line x1="16" y1="50" x2="26" y2="50" />
          <line x1="72" y1="50" x2="84" y2="50" />
          <circle cx="39" cy="44" r="2.2" fill={renk} stroke="none" />
          <circle cx="49" cy="44" r="2.2" fill={renk} stroke="none" />
          <circle cx="59" cy="44" r="2.2" fill={renk} stroke="none" />
          <circle cx="44" cy="54" r="2.2" fill={renk} stroke="none" />
          <circle cx="54" cy="54" r="2.2" fill={renk} stroke="none" />
        </g>
      );
    case 'yakit-az':
      return (
        <g fill="none" stroke={renk} stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
          <rect x="28" y="24" width="32" height="52" rx="4" />
          <rect x="35" y="32" width="18" height="14" rx="2" />
          <path d="M60 36 L70 44 V66 A5 5 0 0 1 60 66" />
          <line x1="22" y1="76" x2="66" y2="76" />
        </g>
      );
    case 'kizdirma-bujisi':
      return (
        <path
          d="M18 56 H32 C38 56 42 40 36 40 C30 40 34 56 44 56 C54 56 58 40 52 40 C46 40 50 56 60 56 C70 56 72 40 66 40 C60 40 64 56 74 56 H84"
          fill="none"
          stroke={renk}
          stroke-width="4.2"
          stroke-linecap="round"
        />
      );
    case 'direksiyon-eps':
      return (
        <g fill="none" stroke={renk} stroke-width="4" stroke-linecap="round">
          <circle cx="44" cy="50" r="22" />
          <circle cx="44" cy="50" r="5" />
          <line x1="22" y1="48" x2="66" y2="48" />
          <line x1="44" y1="55" x2="44" y2="72" />
          <line x1="78" y1="34" x2="78" y2="54" stroke-width="4.5" />
          <circle cx="78" cy="63" r="2.8" fill={renk} stroke="none" />
        </g>
      );
    case 'fren-balata':
      return (
        <g fill="none" stroke={renk} stroke-width="4.5" stroke-linecap="round">
          <circle cx="50" cy="50" r="22" />
          <path d="M21 34 A34 34 0 0 0 21 66" stroke-dasharray="6 6" />
          <path d="M79 34 A34 34 0 0 1 79 66" stroke-dasharray="6 6" />
        </g>
      );
    case 'cam-suyu':
      return (
        <g fill="none" stroke={renk} stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 36 Q50 22 78 36 L68 70 Q50 62 32 70 Z" />
          <path d="M50 68 V42" />
          <path d="M50 42 Q42 32 34 36" stroke-dasharray="3 5" />
          <path d="M50 42 Q58 32 66 36" stroke-dasharray="3 5" />
        </g>
      );
    case 'kisa-far':
      return (
        <g fill="none" stroke={renk} stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M52 32 C68 32 78 40 78 50 C78 60 68 68 52 68 Z" />
          <line x1="22" y1="42" x2="42" y2="38" />
          <line x1="22" y1="54" x2="42" y2="50" />
          <line x1="22" y1="66" x2="42" y2="62" />
        </g>
      );
    case 'uzun-far':
      return (
        <g fill="none" stroke={renk} stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M52 32 C68 32 78 40 78 50 C78 60 68 68 52 68 Z" />
          <line x1="20" y1="38" x2="42" y2="38" />
          <line x1="20" y1="50" x2="42" y2="50" />
          <line x1="20" y1="62" x2="42" y2="62" />
        </g>
      );
    case 'sis-fari':
      return (
        <g fill="none" stroke={renk} stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M54 32 C70 32 80 40 80 50 C80 60 70 68 54 68 Z" />
          <line x1="20" y1="42" x2="44" y2="38" />
          <line x1="20" y1="54" x2="44" y2="50" />
          <line x1="20" y1="66" x2="44" y2="62" />
          <path d="M32 30 Q38 40 32 50 T32 72" />
        </g>
      );
    case 'hiz-sabitleyici':
      return (
        <g fill="none" stroke={renk} stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M24 64 A28 28 0 1 1 76 64" />
          <line x1="50" y1="58" x2="66" y2="40" />
          <circle cx="50" cy="58" r="4" fill={renk} />
          <path d="M22 32 L32 38" />
        </g>
      );
    default:
      return null;
  }
}

export default function GostergeSvg({ isik, boyut = 62 }: Props) {
  const renk = ikonRengi(isik);
  return (
    <svg
      viewBox="0 0 100 100"
      width={boyut}
      height={boyut}
      class="gosterge-svg"
      role="img"
      aria-label={isik.ad}
    >
      <rect x="4" y="4" width="92" height="92" rx="22" fill="#0f172a" stroke="#334155" stroke-width="2.5" />
      <IkonYolu id={isik.id} renk={renk} />
    </svg>
  );
}
