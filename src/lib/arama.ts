import { KAVSAK_SENARYOLARI } from './senaryolar';
import {
  INCE_DETAY_KURALLARI,
  KRITIK_KURALLAR,
  POLIS_HAREKETLERI,
  TRAFIK_ISIGI_MODLARI,
  YAYA_KURALLARI,
  YOL_CIZGILERI,
} from './kurallar';
import { TRAFIK_LEVHALARI } from './levhalar';

export interface AramaSonucu {
  id: string;
  tur: 'Kavşak' | 'Kural' | 'Işık' | 'Yaya' | 'Polis' | 'Çizgi' | 'Levha';
  baslik: string;
  ozet: string;
  sekme: 'ozet' | 'kavsak' | 'kurallar' | 'levhalar';
  hedefId?: string | undefined;
}

export function turkceNormalize(metin: string): string {
  return metin
    .toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i')
    .replaceAll('İ', 'i')
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ş', 's')
    .replaceAll('ö', 'o')
    .replaceAll('ç', 'c')
    .replace(/\s+/g, ' ')
    .trim();
}

export function herSeydeAra(sorgu: string, limit = 10): AramaSonucu[] {
  const temiz = turkceNormalize(sorgu);
  if (temiz.length < 2) return [];

  const kelimeler = temiz.split(' ').filter(Boolean);
  const eslesir = (alanlar: string[]): boolean => {
    const birlesik = turkceNormalize(alanlar.join(' '));
    return kelimeler.every((k) => birlesik.includes(k));
  };

  const sonuclar: AramaSonucu[] = [];

  for (const s of KAVSAK_SENARYOLARI) {
    if (eslesir([s.baslik, s.kisaBaslik, s.soru, s.kisaCevap, s.aciklama, s.ktkMadde, s.etiket])) {
      sonuclar.push({
        id: `senaryo-${s.id}`,
        tur: 'Kavşak',
        baslik: s.baslik,
        ozet: s.kisaCevap,
        sekme: 'kavsak',
        hedefId: s.id,
      });
    }
  }

  for (const k of KRITIK_KURALLAR) {
    if (eslesir([k.baslik, k.soru, k.netCevap, k.ktk])) {
      sonuclar.push({
        id: `kritik-${k.id}`,
        tur: 'Kural',
        baslik: k.baslik,
        ozet: k.netCevap,
        sekme: k.hedefSekme,
        hedefId: k.hedefBolum,
      });
    }
  }

  for (const m of TRAFIK_ISIGI_MODLARI) {
    if (eslesir([m.ad, m.kisaEtiket, m.levhaKarsiligi, m.neYapmali, m.detay])) {
      sonuclar.push({
        id: `isik-${m.id}`,
        tur: 'Işık',
        baslik: m.ad,
        ozet: `${m.levhaKarsiligi} · ${m.neYapmali}`,
        sekme: 'kurallar',
        hedefId: 'isik-bolumu',
      });
    }
  }

  for (const y of YAYA_KURALLARI) {
    if (eslesir([y.baslik, y.durum, y.kural, y.yanlisBilinen, y.ktk])) {
      sonuclar.push({
        id: `yaya-${y.baslik}`,
        tur: 'Yaya',
        baslik: y.baslik,
        ozet: y.kural,
        sekme: 'kurallar',
        hedefId: 'yaya-bolumu',
      });
    }
  }

  for (const p of POLIS_HAREKETLERI) {
    if (eslesir([p.ad, p.anlam, p.aciklama, p.duduk ?? ''])) {
      sonuclar.push({
        id: `polis-${p.id}`,
        tur: 'Polis',
        baslik: p.ad,
        ozet: p.anlam,
        sekme: 'kurallar',
        hedefId: 'polis-bolumu',
      });
    }
  }

  for (const c of YOL_CIZGILERI) {
    if (eslesir([c.ad, c.sollama, c.aciklama])) {
      sonuclar.push({
        id: `cizgi-${c.id}`,
        tur: 'Çizgi',
        baslik: c.ad,
        ozet: `${c.sollama} — ${c.aciklama}`,
        sekme: 'kurallar',
        hedefId: 'cizgi-bolumu',
      });
    }
  }

  for (const d of INCE_DETAY_KURALLARI) {
    if (eslesir([d.baslik, d.ozet, d.ktk, ...d.maddeler])) {
      sonuclar.push({
        id: `detay-${d.id}`,
        tur: 'Kural',
        baslik: d.baslik,
        ozet: d.ozet,
        sekme: 'kurallar',
        hedefId: 'detay-bolumu',
      });
    }
  }

  for (const l of TRAFIK_LEVHALARI) {
    if (eslesir([l.kod, l.ad, l.ozet, l.neYapmali, l.sikHata ?? '', ...l.etiketler])) {
      sonuclar.push({
        id: `levha-${l.id}`,
        tur: 'Levha',
        baslik: `${l.ad} (${l.kod})`,
        ozet: l.ozet,
        sekme: 'levhalar',
        hedefId: l.id,
      });
    }
  }

  return sonuclar.slice(0, limit);
}
