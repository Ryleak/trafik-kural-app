import {
  FAHRI_MUFETTIS_HAKLARI,
  ITIRAZ_ADIMLARI,
  PARK_CEKICI_HAKLARI,
  RADAR_HAKLARI,
} from './cezalar';
import { GOSTERGE_ISIKLARI } from './gostergeler';
import { KAVSAK_SENARYOLARI } from './senaryolar';
import {
  INCE_DETAY_KURALLARI,
  KASKO_SIGORTA_HAKLARI,
  KAZA_ANI_REHBERI,
  KAZA_DELIL_REHBERI,
  KRITIK_KURALLAR,
  POLIS_HAREKETLERI,
  SURUS_PRATIGI_KURALLARI,
  TRAFIK_ISIGI_MODLARI,
  YAYA_KURALLARI,
  YOL_CIZGILERI,
} from './kurallar';
import { TRAFIK_LEVHALARI } from './levhalar';

export interface AramaSonucu {
  id: string;
  tur: 'Kavşak' | 'Kaza' | 'Kural' | 'Işık' | 'Yaya' | 'Polis' | 'Çizgi' | 'Levha' | 'Gösterge' | 'Ceza & Hak';
  baslik: string;
  ozet: string;
  sekme: 'ozet' | 'kaza' | 'kavsak' | 'kurallar' | 'cezalar' | 'levhalar';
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

const ES_ANLAMLILAR: Record<string, string[]> = {
  gobek: ['donel', 'ada'],
  donel: ['gobek', 'ada'],
  stop: ['dur'],
  dur: ['stop'],
  lamba: ['isik', 'trafik'],
  isik: ['lamba', 'far'],
  yokus: ['egimli', 'rampa', 'inen', 'cikan'],
  egimli: ['yokus', 'rampa'],
  stajyer: ['aday', '75'],
  aday: ['stajyer'],
  bebek: ['cocuk', 'koltuk', '150'],
  cocuk: ['bebek', 'koltuk', 'okul'],
  cekici: ['otopark', 'cekme', 'hatali park'],
  otopark: ['cekici', 'park', 'mulk'],
  ftm: ['fahri', 'mufettis'],
  mufettis: ['fahri', 'ftm'],
  telefon: ['cep'],
  kizaklama: ['aquaplaning', 'yagmur', 'kaygan'],
  aquaplaning: ['kizaklama', 'yagmur'],
  hararet: ['isinma', 'radyator', 'termometre'],
  ariza: ['gosterge', 'motor', 'check engine'],
  kaza: ['tutanak', 'hasar', 'carpisma', 'kasko', 'sigorta', 'avukat'],
  tutanak: ['kaza', 'imza', 'polis'],
  avukat: ['kaza', 'dolandirici', 'deger kaybi', 'sigorta'],
  kasko: ['kaza', 'sigorta', 'tutanak'],
  sigorta: ['kaza', 'kasko', 'tutanak', 'deger kaybi'],
  kamera: ['dashcam', 'mobese', 'kayit', 'delil'],
  dashcam: ['kamera', 'kayit', 'delil'],
};

export function herSeydeAra(sorgu: string, limit = 12): AramaSonucu[] {
  const temiz = turkceNormalize(sorgu);
  if (temiz.length < 2) return [];

  const kelimeler = temiz.split(' ').filter(Boolean);
  const eslesir = (alanlar: string[]): boolean => {
    const birlesik = turkceNormalize(alanlar.join(' '));
    return kelimeler.every((k) => {
      if (birlesik.includes(k)) return true;
      const esler = ES_ANLAMLILAR[k];
      return esler ? esler.some((e) => birlesik.includes(e)) : false;
    });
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

  for (const k of KAZA_ANI_REHBERI) {
    if (eslesir([k.baslik, k.ozet, ...k.maddeler, 'kaza anı', 'tutanak', 'sahte avukat', 'kasko', 'değer kaybı'])) {
      const hedef =
        k.adim === 3 || k.adim === 4 ? 'tutanak' : k.adim === 5 ? 'dolandirici' : 'adimlar';
      sonuclar.push({
        id: `kaza-${k.adim}`,
        tur: 'Kaza',
        baslik: `Kaza Anı (${k.adim}. Adım): ${k.baslik}`,
        ozet: k.ozet,
        sekme: 'kaza',
        hedefId: hedef,
      });
    }
  }

  for (const d of KAZA_DELIL_REHBERI) {
    if (
      eslesir([
        d.baslik,
        d.ozet,
        d.ktk,
        ...d.maddeler,
        'dashcam',
        'araç içi kamera',
        'haklı çıkmak',
        'delil',
        'görgü tanığı',
      ])
    ) {
      sonuclar.push({
        id: `kaza-delil-${d.id}`,
        tur: 'Kaza',
        baslik: d.baslik,
        ozet: d.ozet,
        sekme: 'kaza',
        hedefId: 'delil',
      });
    }
  }

  for (const h of KASKO_SIGORTA_HAKLARI) {
    if (
      eslesir([
        h.baslik,
        h.ozet,
        h.ktk,
        ...h.maddeler,
        'ikame araç',
        'imm',
        'hasarsızlık',
        'tahkim',
        'değer kaybı',
        'rücu',
      ])
    ) {
      sonuclar.push({
        id: `sigorta-${h.id}`,
        tur: 'Kaza',
        baslik: h.baslik,
        ozet: h.ozet,
        sekme: 'kaza',
        hedefId: 'sigorta',
      });
    }
  }

  for (const s of SURUS_PRATIGI_KURALLARI) {
    if (eslesir([s.baslik, s.ozet, s.ktk, ...s.maddeler])) {
      sonuclar.push({
        id: `surus-${s.id}`,
        tur: 'Kural',
        baslik: s.baslik,
        ozet: s.ozet,
        sekme: 'kurallar',
        hedefId: 'surus-bolumu',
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

  for (const r of RADAR_HAKLARI) {
    if (eslesir([r.baslik, r.etiket, r.ozet, r.gercekNot, ...r.maddeler, 'radar', 'hız cezası', '3 km'])) {
      sonuclar.push({
        id: `ceza-${r.id}`,
        tur: 'Ceza & Hak',
        baslik: r.baslik,
        ozet: r.ozet,
        sekme: 'cezalar',
        hedefId: 'radar-haklari',
      });
    }
  }

  if (
    eslesir([
      FAHRI_MUFETTIS_HAKLARI.baslik,
      FAHRI_MUFETTIS_HAKLARI.ozet,
      FAHRI_MUFETTIS_HAKLARI.durustNot,
      ...FAHRI_MUFETTIS_HAKLARI.iptalYollari,
      'fahri trafik müfettişi',
      'ftm',
    ])
  ) {
    sonuclar.push({
      id: 'ceza-ftm',
      tur: 'Ceza & Hak',
      baslik: FAHRI_MUFETTIS_HAKLARI.baslik,
      ozet: FAHRI_MUFETTIS_HAKLARI.ozet,
      sekme: 'cezalar',
      hedefId: 'ftm-haklari',
    });
  }

  if (
    eslesir([
      PARK_CEKICI_HAKLARI.baslik,
      PARK_CEKICI_HAKLARI.ozet,
      ...PARK_CEKICI_HAKLARI.surucuHaklari,
      ...PARK_CEKICI_HAKLARI.cekilebilecekYerler,
      'çekici',
      'otopark cezası',
    ])
  ) {
    sonuclar.push({
      id: 'ceza-cekici',
      tur: 'Ceza & Hak',
      baslik: PARK_CEKICI_HAKLARI.baslik,
      ozet: PARK_CEKICI_HAKLARI.ozet,
      sekme: 'cezalar',
      hedefId: 'cekici-haklari',
    });
  }

  for (const a of ITIRAZ_ADIMLARI) {
    if (eslesir([a.baslik, a.detay, 'uyap', 'itiraz', 'sulh ceza', 'dilekçe', 'yüzde 25'])) {
      sonuclar.push({
        id: `itiraz-${a.adim}`,
        tur: 'Ceza & Hak',
        baslik: a.baslik,
        ozet: a.detay,
        sekme: 'cezalar',
        hedefId: 'itiraz-rehberi',
      });
      break;
    }
  }

  for (const g of GOSTERGE_ISIKLARI) {
    if (eslesir([g.ad, g.aciliyet, g.ozet, g.neYapmali, ...g.etiketler, 'gösterge paneli', 'arıza ışığı'])) {
      sonuclar.push({
        id: `gosterge-${g.id}`,
        tur: 'Gösterge',
        baslik: g.ad,
        ozet: `${g.aciliyet} · ${g.ozet}`,
        sekme: 'levhalar',
        hedefId: `gosterge:${g.id}`,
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
