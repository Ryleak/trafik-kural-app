import { describe, expect, it } from 'vitest';
import { herSeydeAra, turkceNormalize } from './arama';
import {
  FAHRI_MUFETTIS_HAKLARI,
  HIZ_CEZA_KADEMELERI,
  ITIRAZ_ADIMLARI,
  PARK_CEKICI_HAKLARI,
  RADAR_HAKLARI,
  hizCezasiHesapla,
} from './cezalar';
import { GOSTERGE_ISIKLARI } from './gostergeler';
import {
  GECIS_USTUNLUGU_SIRASI,
  HIZ_SINIRLARI,
  INCE_DETAY_KURALLARI,
  KRITIK_KURALLAR,
  ONCELIK_HIYERARSISI,
  TRAFIK_ISIGI_MODLARI,
  takipMesafesiHesapla,
} from './kurallar';
import { TRAFIK_LEVHALARI } from './levhalar';
import { KAVSAK_SENARYOLARI } from './senaryolar';
import { TEST_SORULARI } from './testSorulari';

describe('Takip mesafesi ve durma hesabı', () => {
  it('KTK Madde 56 hızın yarısı kuralını doğru hesaplar', () => {
    const yuz = takipMesafesiHesapla(100);
    expect(yuz.enAzTakipMetre).toBe(50);
    expect(yuz.islakDurmaMetre).toBeGreaterThan(yuz.kuruDurmaMetre);
  });

  it('tehlikeli madde taşıyan araçlar için en az 50 metre uygular', () => {
    expect(takipMesafesiHesapla(60).tehlikeliMaddeMetre).toBe(50);
    expect(takipMesafesiHesapla(120).tehlikeliMaddeMetre).toBe(60);
  });
});

describe('2026 KTK Madde 51 hız cezası kademeleri', () => {
  it('yerleşim yerinde 5 km/s aşımda ceza kesmez, 6 km/s ile 1. kademe başlar', () => {
    expect(hizCezasiHesapla('sehirIci', 50, 55).cezaVar).toBe(false);
    const ilk = hizCezasiHesapla('sehirIci', 50, 56);
    expect(ilk.cezaVar).toBe(true);
    expect(ilk.kademe?.kademe).toBe(1);
    expect(ilk.kademe?.tutarTl).toBe(2000);
    expect(ilk.indirimliTutarTl).toBe(1500);
  });

  it('şehir dışında 10 km/s aşımda ceza kesmez, 51 km/s aşımda 30 gün ehliyet geri alır', () => {
    expect(hizCezasiHesapla('sehirDisi', 110, 120).cezaVar).toBe(false);
    const agir = hizCezasiHesapla('sehirDisi', 110, 165);
    expect(agir.cezaVar).toBe(true);
    expect(agir.kademe?.kademe).toBe(7);
    expect(agir.kademe?.tutarTl).toBe(20000);
    expect(agir.kademe?.ehliyetElKoyma).toContain('30');
  });

  it('9 kademeli tablo eksiksizdir', () => {
    expect(HIZ_CEZA_KADEMELERI).toHaveLength(9);
  });
});

describe('Türkçe arama motoru', () => {
  it('Türkçe karakterleri normalize eder (İ/ı/ş/ğ/ö/ü/ç)', () => {
    expect(turkceNormalize('IŞIKLI Kavşak Çağrısı')).toBe('isikli kavsak cagrisi');
  });

  it('ambulans, sarı ışık, göbek, traktör, radar, fahri müfettiş ve çekici aramalarında sonuç döner', () => {
    expect(herSeydeAra('ambulans').length).toBeGreaterThan(0);
    expect(herSeydeAra('sari isik').some((r) => r.sekme === 'kurallar')).toBe(true);
    expect(herSeydeAra('gobek').some((r) => r.hedefId === 'donel-kavsak')).toBe(true);
    expect(herSeydeAra('traktor').some((r) => r.hedefId === 'traktor-bisiklet')).toBe(true);
    expect(herSeydeAra('reflektor').some((r) => r.hedefId === 'detay-bolumu')).toBe(true);
    expect(herSeydeAra('kalibrasyon').some((r) => r.sekme === 'cezalar' && r.hedefId === 'radar-haklari')).toBe(true);
    expect(herSeydeAra('fahri mufettis').some((r) => r.sekme === 'cezalar' && r.hedefId === 'ftm-haklari')).toBe(true);
    expect(herSeydeAra('cekici').some((r) => r.sekme === 'cezalar' && r.hedefId === 'cekici-haklari')).toBe(true);
    expect(herSeydeAra('uyap').some((r) => r.sekme === 'cezalar' && r.hedefId === 'itiraz-rehberi')).toBe(true);
    expect(herSeydeAra('hararet').some((r) => r.sekme === 'levhalar' && r.hedefId === 'gosterge:hararet')).toBe(true);
    expect(herSeydeAra('dpf').some((r) => r.sekme === 'levhalar' && r.hedefId === 'gosterge:dpf')).toBe(true);
    expect(herSeydeAra('yokus').some((r) => r.sekme === 'kurallar' && r.hedefId === 'surus-bolumu')).toBe(true);
    expect(herSeydeAra('bebek koltugu').some((r) => r.sekme === 'kurallar' && r.hedefId === 'surus-bolumu')).toBe(true);
    expect(herSeydeAra('aquaplaning').some((r) => r.sekme === 'kurallar' && r.hedefId === 'surus-bolumu')).toBe(true);
    expect(herSeydeAra('stajyer').some((r) => r.sekme === 'kurallar')).toBe(true);
    expect(herSeydeAra('kaza tutanak').some((r) => r.sekme === 'kaza')).toBe(true);
    expect(herSeydeAra('sahte avukat').some((r) => r.sekme === 'kaza' && r.hedefId === 'dolandirici')).toBe(true);
    expect(herSeydeAra('ikame arac').some((r) => r.sekme === 'kaza' && r.hedefId === 'sigorta')).toBe(true);
    expect(herSeydeAra('tahkim').some((r) => r.sekme === 'kaza' && r.hedefId === 'sigorta')).toBe(true);
    expect(herSeydeAra('dashcam').some((r) => r.sekme === 'kaza' && r.hedefId === 'delil')).toBe(true);
  });
});

describe('Veri bütünlüğü', () => {
  it('tüm kavşak senaryolarında benzersiz id ve geçerli geçiş sırası bulunur', () => {
    const idler = new Set(KAVSAK_SENARYOLARI.map((s) => s.id));
    expect(idler.size).toBe(KAVSAK_SENARYOLARI.length);
    expect(KAVSAK_SENARYOLARI.length).toBe(12);
    for (const s of KAVSAK_SENARYOLARI) {
      expect(s.araclar.length).toBeGreaterThanOrEqual(2);
      expect(s.araclar.some((a) => a.sira === 1)).toBe(true);
      // Başlangıçtan bitişe tüm adımlarda hiçbir iki araç üst üste binmemeli (>= 42 px)
      const maxAdim = Math.max(...s.araclar.map((a) => a.sira));
      for (let adim = 0; adim <= maxAdim; adim++) {
        for (let i = 0; i < s.araclar.length; i++) {
          for (let j = i + 1; j < s.araclar.length; j++) {
            const a = s.araclar[i]!;
            const b = s.araclar[j]!;
            const pa = adim >= a.sira ? a.bitis : a.baslangic;
            const pb = adim >= b.sira ? b.bitis : b.baslangic;
            const mesafe = Math.hypot(pa.x - pb.x, pa.y - pb.y);
            expect(mesafe, `${s.id} adım ${adim}: ${a.id} ile ${b.id} çakışıyor`).toBeGreaterThanOrEqual(42);
          }
        }
      }
    }
  });

  it('tüm trafik levhaları benzersiz id ve koda sahiptir', () => {
    expect(TRAFIK_LEVHALARI.length).toBeGreaterThanOrEqual(38);
    expect(new Set(TRAFIK_LEVHALARI.map((l) => l.id)).size).toBe(TRAFIK_LEVHALARI.length);
    expect(new Set(TRAFIK_LEVHALARI.map((l) => l.kod)).size).toBe(TRAFIK_LEVHALARI.length);
  });

  it('tüm test soruları 4 seçenekli ve geçerli doğru indekse sahiptir', () => {
    expect(TEST_SORULARI.length).toBe(20);
    for (const q of TEST_SORULARI) {
      expect(q.secenekler.length).toBe(4);
      expect(q.dogruIndeks).toBeGreaterThanOrEqual(0);
      expect(q.dogruIndeks).toBeLessThan(4);
    }
  });

  it('temel kural ve ceza hakları listeleri eksiksizdir', () => {
    expect(ONCELIK_HIYERARSISI).toHaveLength(5);
    expect(KRITIK_KURALLAR).toHaveLength(8);
    expect(GECIS_USTUNLUGU_SIRASI).toHaveLength(7);
    expect(TRAFIK_ISIGI_MODLARI).toHaveLength(6);
    expect(HIZ_SINIRLARI.length).toBeGreaterThanOrEqual(6);
    expect(INCE_DETAY_KURALLARI.length).toBe(6);
    expect(RADAR_HAKLARI).toHaveLength(4);
    expect(FAHRI_MUFETTIS_HAKLARI.iptalYollari.length).toBeGreaterThanOrEqual(3);
    expect(PARK_CEKICI_HAKLARI.surucuHaklari.length).toBeGreaterThanOrEqual(3);
    expect(ITIRAZ_ADIMLARI).toHaveLength(4);
    expect(GOSTERGE_ISIKLARI).toHaveLength(20);
    expect(new Set(GOSTERGE_ISIKLARI.map((g) => g.id)).size).toBe(20);
  });
});
