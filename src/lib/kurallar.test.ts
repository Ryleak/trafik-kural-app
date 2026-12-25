import { describe, expect, it } from 'vitest';
import { herSeydeAra, turkceNormalize } from './arama';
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
    expect(yuz.yuzdeOnTolerans).toBe(110);
    expect(yuz.islakDurmaMetre).toBeGreaterThan(yuz.kuruDurmaMetre);
  });

  it('tehlikeli madde taşıyan araçlar için en az 50 metre uygular', () => {
    expect(takipMesafesiHesapla(60).tehlikeliMaddeMetre).toBe(50);
    expect(takipMesafesiHesapla(120).tehlikeliMaddeMetre).toBe(60);
  });
});

describe('Türkçe arama motoru', () => {
  it('Türkçe karakterleri normalize eder (İ/ı/ş/ğ/ö/ü/ç)', () => {
    expect(turkceNormalize('IŞIKLI Kavşak Çağrısı')).toBe('isikli kavsak cagrisi');
  });

  it('ambulans, sarı ışık, göbek ve traktör aramalarında doğru sonuç döner', () => {
    expect(herSeydeAra('ambulans').length).toBeGreaterThan(0);
    expect(herSeydeAra('sari isik').some((r) => r.sekme === 'kurallar')).toBe(true);
    expect(herSeydeAra('gobek').some((r) => r.hedefId === 'donel-kavsak')).toBe(true);
    expect(herSeydeAra('traktor').some((r) => r.hedefId === 'traktor-bisiklet')).toBe(true);
    expect(herSeydeAra('reflektor').some((r) => r.hedefId === 'detay-bolumu')).toBe(true);
  });
});

describe('Veri bütünlüğü', () => {
  it('tüm kavşak senaryolarında benzersiz id ve geçerli geçiş sırası bulunur', () => {
    const idler = new Set(KAVSAK_SENARYOLARI.map((s) => s.id));
    expect(idler.size).toBe(KAVSAK_SENARYOLARI.length);
    expect(KAVSAK_SENARYOLARI.length).toBeGreaterThanOrEqual(10);
    for (const s of KAVSAK_SENARYOLARI) {
      expect(s.araclar.length).toBeGreaterThanOrEqual(2);
      expect(s.araclar.some((a) => a.sira === 1)).toBe(true);
    }
  });

  it('tüm trafik levhaları benzersiz id ve koda sahiptir', () => {
    expect(TRAFIK_LEVHALARI.length).toBeGreaterThanOrEqual(38);
    expect(new Set(TRAFIK_LEVHALARI.map((l) => l.id)).size).toBe(TRAFIK_LEVHALARI.length);
    expect(new Set(TRAFIK_LEVHALARI.map((l) => l.kod)).size).toBe(TRAFIK_LEVHALARI.length);
  });

  it('tüm test soruları 4 seçenekli ve geçerli doğru indekse sahiptir', () => {
    expect(TEST_SORULARI.length).toBeGreaterThanOrEqual(15);
    for (const q of TEST_SORULARI) {
      expect(q.secenekler.length).toBe(4);
      expect(q.dogruIndeks).toBeGreaterThanOrEqual(0);
      expect(q.dogruIndeks).toBeLessThan(4);
    }
  });

  it('temel kural listeleri eksiksizdir', () => {
    expect(ONCELIK_HIYERARSISI).toHaveLength(5);
    expect(KRITIK_KURALLAR).toHaveLength(6);
    expect(GECIS_USTUNLUGU_SIRASI).toHaveLength(7);
    expect(TRAFIK_ISIGI_MODLARI).toHaveLength(6);
    expect(HIZ_SINIRLARI.length).toBeGreaterThanOrEqual(6);
    expect(INCE_DETAY_KURALLARI.length).toBeGreaterThanOrEqual(4);
  });
});
