export type AracTuru =
  | 'otomobil'
  | 'kamyonet'
  | 'traktor'
  | 'bisiklet'
  | 'tramvay'
  | 'ambulans'
  | 'itfaiye'
  | 'polis'
  | 'yaya';

export type KavsakTipi = 'dortyol' | 'donel' | 'fermuar-2' | 'fermuar-3' | 'tramvay' | 'mulk';

export interface SenaryoArac {
  id: string;
  etiket: string;
  ad: string;
  tur: AracTuru;
  renk: string;
  /** 0-100 viewBox (320x320) koordinatları */
  baslangic: { x: number; y: number; aci: number };
  bitis: { x: number; y: number; aci: number };
  /** Dönüş / göbek / fermuar ara noktası */
  ara?: { x: number; y: number; aci: number };
  /** 1 = ilk geçer, 0 = fermuar kenara açılan araç veya kilitlenme */
  sira: number;
  yonAciklama: string;
  neden: string;
}

export interface KavsakLevha {
  tip: 'dur' | 'yolver' | 'anayol' | 'donel' | 'yaya';
  x: number;
  y: number;
}

export interface KavsakSenaryosu {
  id: string;
  kategori: 'kavsak' | 'acil' | 'yaya';
  baslik: string;
  kisaBaslik: string;
  etiket: string;
  tip: KavsakTipi;
  ktkMadde: string;
  soru: string;
  kisaCevap: string;
  aciklama: string;
  sikHata: string;
  altinKural: string;
  levhalar?: KavsakLevha[];
  araclar: SenaryoArac[];
}

export const KAVSAK_SENARYOLARI: KavsakSenaryosu[] = [
  {
    id: 'kontrolsuz-sag',
    kategori: 'kavsak',
    baslik: 'Kontrolsüz 4 Yol: Sağdakine Yol Ver',
    kisaBaslik: '4 Yol · Sağdaki Araç',
    etiket: 'En Sık Sorulan',
    tip: 'dortyol',
    ktkMadde: 'KTK Madde 57/c-2',
    soru: 'Levha, ışık ve polis yok. Üç otomobil de düz gidiyor. Hangi sırayla geçerler?',
    kisaCevap: '1) B (sağı boş) → 2) A (B geçince sağı boşalır) → 3) C',
    aciklama:
      'Kontrolsüz (ışıksız ve levhasız) eşdeğer bir kavşakta iki motorlu araç karşılaştığında soldaki araç, sağından gelen araca yol vermek zorundadır. Önce sağı tamamen boş olan araç geçer; o geçtikten sonra sağı boşalan diğer araç sırayı alır.',
    sikHata:
      '“Ben daha geniş yoldayım” veya “Ben daha hızlıyım” diyerek sağdan gelen araca yol vermemek. Ana yol levhası yoksa bütün kollar eşit sayılır.',
    altinKural: 'Sağı boş olan ilk geçer.',
    araclar: [
      {
        id: 'b',
        etiket: 'B',
        ad: 'B Otomobili (Doğu)',
        tur: 'otomobil',
        renk: '#16a34a',
        baslangic: { x: 256, y: 132, aci: 180 },
        bitis: { x: 52, y: 132, aci: 180 },
        sira: 1,
        yonAciklama: 'Düz gidiyor (sağı boş)',
        neden: 'Kuzey kolunda araç olmadığı için B aracının sağı tamamen boştur; ilk o geçer.',
      },
      {
        id: 'a',
        etiket: 'A',
        ad: 'A Otomobili (Güney)',
        tur: 'otomobil',
        renk: '#2563eb',
        baslangic: { x: 188, y: 256, aci: -90 },
        bitis: { x: 188, y: 52, aci: -90 },
        sira: 2,
        yonAciklama: 'Düz gidiyor (sağında B var)',
        neden: 'Başta sağında B vardı; B geçip yolu boşaltınca ikinci sırada A geçer.',
      },
      {
        id: 'c',
        etiket: 'C',
        ad: 'C Otomobili (Batı)',
        tur: 'otomobil',
        renk: '#ea580c',
        baslangic: { x: 64, y: 188, aci: 0 },
        bitis: { x: 268, y: 188, aci: 0 },
        sira: 3,
        yonAciklama: 'Düz gidiyor (sağında A var)',
        neden: 'Sağındaki A geçmeden kavşağa giremez; en son C geçer.',
      },
    ],
  },
  {
    id: 'dortlu-kilit',
    kategori: 'kavsak',
    baslik: '4 Yolda 4 Araç Aynı Anda Gelirse?',
    kisaBaslik: '4 Araç Kilitlenmesi',
    etiket: 'Kafa Karıştıran',
    tip: 'dortyol',
    ktkMadde: 'KTK Madde 57 + Trafik Nezaketi',
    soru: 'Dört koldan dört otomobil tam aynı anda geldi ve hepsi düz gidiyor. Hepsinin sağında araç var! Kim geçer?',
    kisaCevap: 'Mekanik öncelik kilitlenir: Bir sürücü el işaretiyle yol verir, sonra sağdaki araç zinciri çalışır.',
    aciklama:
      'Her aracın sağında başka bir araç olduğu için “sağdaki geçer” kuralı matematiksel bir döngüye girer. Kanunda bu nadir eşitlik için özel bir üstünlük yoktur. Sürücülerden biri göz teması kurup el işaretiyle (veya selektörsüz açık bekleme ile) karşıdakine yol verir. İlk araç geçtiği anda onun solundaki aracın sağı boşalır ve standart sağdakine yol verme kuralı zincirleme devam eder.',
    sikHata:
      'Gaza basıp kavşağın ortasına atlamak veya korna çalarak hak iddia etmek. Kaza olursa tüm taraflar dikkatsizlikten kusur paylaşabilir.',
    altinKural: 'Göz teması + bir sürücünün yol vermesi kilidi açar.',
    araclar: [
      {
        id: 'a',
        etiket: 'A',
        ad: 'A Otomobili (Yol Verilen)',
        tur: 'otomobil',
        renk: '#16a34a',
        baslangic: { x: 188, y: 256, aci: -90 },
        bitis: { x: 188, y: 52, aci: -90 },
        sira: 1,
        yonAciklama: 'B’nin işaretiyle ilk hareket eden',
        neden: 'Sağındaki B sürücüsü el işaretiyle yol verince kilit açılır ve ilk A geçer.',
      },
      {
        id: 'd',
        etiket: 'D',
        ad: 'D Otomobili (Batı)',
        tur: 'otomobil',
        renk: '#2563eb',
        baslangic: { x: 64, y: 188, aci: 0 },
        bitis: { x: 268, y: 188, aci: 0 },
        sira: 2,
        yonAciklama: 'A geçince sağı boşaldı',
        neden: 'A kavşağı terk edince D’nin sağı boşalır; ikinci sırada D geçer.',
      },
      {
        id: 'c',
        etiket: 'C',
        ad: 'C Otomobili (Kuzey)',
        tur: 'otomobil',
        renk: '#9333ea',
        baslangic: { x: 132, y: 64, aci: 90 },
        bitis: { x: 132, y: 268, aci: 90 },
        sira: 3,
        yonAciklama: 'D geçince sağı boşaldı',
        neden: 'D geçince C’nin sağı boşalır; üçüncü sırada C geçer.',
      },
      {
        id: 'b',
        etiket: 'B',
        ad: 'B Otomobili (Yol Veren)',
        tur: 'otomobil',
        renk: '#ea580c',
        baslangic: { x: 256, y: 132, aci: 180 },
        bitis: { x: 52, y: 132, aci: 180 },
        sira: 4,
        yonAciklama: 'Kilidi açan sürücü',
        neden: 'C geçtikten sonra yolu tamamen açılır ve güvenle kavşaktan geçer.',
      },
    ],
  },
  {
    id: 'donel-kavsak',
    kategori: 'kavsak',
    baslik: 'Dönel Kavşak (Göbek): Kim Öncelikli?',
    kisaBaslik: 'Dönel Kavşak (Göbek)',
    etiket: 'Türkiye’nin #1 Hatası',
    tip: 'donel',
    ktkMadde: 'KTK Madde 57/b-6',
    soru: 'Dönel kavşağa girmek üzeresin; solundan göbeğin içinde dönen bir araç geliyor. Kim önce geçer?',
    kisaCevap: '1) A (Göbek içinde dönen araç) → 2) B (Kavşağa girmek isteyen araç)',
    aciklama:
      'Kanun son derece nettir: “Dönel kavşağa gelen sürücüler, dönel kavşak içindeki araçlara ilk geçiş hakkını vermek zorundadır.” Ada içinde dönen araç senin SOLUNDAN gelse bile öncelik tamamen onundur. Dönel kavşaklarda “sağdan gelen geçer” kuralı UYGULANMAZ!',
    sikHata:
      '“Ben sağdayım, göbekteki bana yol versin” diyerek ada içine dalmak. Bu, Türkiye’de dönel kavşak kazalarının bir numaralı sebebidir.',
    altinKural: 'Göbekteki (ada içindeki) araç her zaman önceliklidir.',
    levhalar: [
      { tip: 'donel', x: 160, y: 160 },
      { tip: 'yolver', x: 222, y: 248 },
    ],
    araclar: [
      {
        id: 'a',
        etiket: 'A',
        ad: 'A Otomobili (Göbek İçi)',
        tur: 'otomobil',
        renk: '#16a34a',
        baslangic: { x: 112, y: 196, aci: 40 },
        ara: { x: 214, y: 176, aci: -75 },
        bitis: { x: 188, y: 44, aci: -90 },
        sira: 1,
        yonAciklama: 'Ada etrafında dönüyor',
        neden: 'KTK 57/b-6 gereği dönel kavşak içinde seyreden aracın mutlak ilk geçiş hakkı vardır.',
      },
      {
        id: 'b',
        etiket: 'B',
        ad: 'B Otomobili (Kavşağa Giren)',
        tur: 'otomobil',
        renk: '#2563eb',
        baslangic: { x: 188, y: 274, aci: -90 },
        ara: { x: 214, y: 212, aci: -60 },
        bitis: { x: 222, y: 162, aci: -90 },
        sira: 2,
        yonAciklama: 'Göbeğe girmek istiyor',
        neden: 'Göbekteki A geçmeden kavşağa giremez; A göbekten çıkınca güvenle katılır.',
      },
    ],
  },
  {
    id: 'sola-donus',
    kategori: 'kavsak',
    baslik: 'Düz Giden vs Sola Dönen Araç',
    kisaBaslik: 'Düz Giden vs Sola Dönen',
    etiket: 'Temel Kural',
    tip: 'dortyol',
    ktkMadde: 'KTK Madde 53 & 57',
    soru: 'Karşılıklı iki araç aynı anda kavşağa geliyor. A düz gidiyor, B sola dönüyor. Kim önce geçer?',
    kisaCevap: '1) A (Düz giden) → 2) B (Sola dönen)',
    aciklama:
      'Kavşakta dönüş yapan sürücüler, doğru geçmekte olan (düz giden) araçlara her zaman yol vermek zorundadır. Sola dönen B aracı, karşı şeridi keseceği için karşıdan gelen düz giden A aracının (ve varsa sağa dönen araçların) geçmesini kavşak girişinde bekler.',
    sikHata:
      'Yeşil ışık yanar yanmaz gaza basıp karşıdan düz gelen aracın önünü keserek sola dönmeye çalışmak.',
    altinKural: 'Dönen, düz gidene her zaman yol verir.',
    araclar: [
      {
        id: 'a',
        etiket: 'A',
        ad: 'A Otomobili (Düz Giden)',
        tur: 'otomobil',
        renk: '#16a34a',
        baslangic: { x: 132, y: 64, aci: 90 },
        bitis: { x: 132, y: 268, aci: 90 },
        sira: 1,
        yonAciklama: 'Doğru geçiyor (Düz)',
        neden: 'Şeridini koruyarak düz ilerlediği için dönüş yapan araca karşı önceliklidir.',
      },
      {
        id: 'b',
        etiket: 'B',
        ad: 'B Otomobili (Sola Dönen)',
        tur: 'otomobil',
        renk: '#ea580c',
        baslangic: { x: 188, y: 256, aci: -90 },
        ara: { x: 180, y: 152, aci: -135 },
        bitis: { x: 52, y: 132, aci: 180 },
        sira: 2,
        yonAciklama: 'Sola dönüyor',
        neden: 'Karşıdan gelen düz araç A’nın yolunu kestiği için bekler, A geçince sola döner.',
      },
    ],
  },
  {
    id: 'anayol-taliyol',
    kategori: 'kavsak',
    baslik: 'Ana Yol – Tali Yol (Levhalı Kavşak)',
    kisaBaslik: 'Ana Yol · Tali Yol',
    etiket: 'Levha Önceliği',
    tip: 'dortyol',
    ktkMadde: 'KTK Madde 57/b-1',
    soru: 'B aracı sağdan geliyor ama önünde DUR (veya Yol Ver) levhası var. A ise Ana Yolda. Kim geçer?',
    kisaCevap: '1) A (Ana yoldaki araç) → 2) B (Tali yoldaki araç — sağdan gelse bile bekler!)',
    aciklama:
      'Levhalar, kontrolsüz kavşak kuralını (sağdaki geçer) devre dışı bırakır! Tali yoldan ana yola çıkan sürücüler (önünde ters üçgen “Yol Ver” veya sekizgen “DUR” levhası bulunanlar), ana yoldan gelen araçlara her iki yönden de ilk geçiş hakkını vermek zorundadır.',
    sikHata:
      '“Ama ben sağdan geliyorum!” diyerek DUR veya Yol Ver levhasını görmezden gelmek.',
    altinKural: 'Levha, sağdaki araç kuralını ezer: Ana yol her zaman önceliklidir.',
    levhalar: [
      { tip: 'anayol', x: 224, y: 234 },
      { tip: 'dur', x: 234, y: 96 },
    ],
    araclar: [
      {
        id: 'a',
        etiket: 'A',
        ad: 'A Otomobili (Ana Yol)',
        tur: 'otomobil',
        renk: '#16a34a',
        baslangic: { x: 188, y: 256, aci: -90 },
        bitis: { x: 188, y: 52, aci: -90 },
        sira: 1,
        yonAciklama: 'Ana yolda düz gidiyor',
        neden: 'Sarı baklava “Ana Yol” levhasına sahip yolda olduğu için tali yoldakilere karşı önceliklidir.',
      },
      {
        id: 'b',
        etiket: 'B',
        ad: 'B Otomobili (Tali Yol)',
        tur: 'otomobil',
        renk: '#dc2626',
        baslangic: { x: 256, y: 132, aci: 180 },
        bitis: { x: 52, y: 132, aci: 180 },
        sira: 2,
        yonAciklama: 'Tali yolda (DUR levhası)',
        neden: 'Sağdan gelse bile DUR levhası önünde mutlak duruş yapar ve ana yoldaki A’ya yol verir.',
      },
    ],
  },
  {
    id: 'traktor-bisiklet',
    kategori: 'kavsak',
    baslik: 'Sağdan Traktör veya Bisiklet Gelirse?',
    kisaBaslik: 'Traktör & Bisiklet İstisnası',
    etiket: 'Kimsenin Bilmediği',
    tip: 'dortyol',
    ktkMadde: 'KTK 57/c-1 & KTY Madde 109',
    soru: 'Kontrolsüz kavşakta otomobilin SAĞINDAN traktör, solundan bisiklet geliyor. Kim ilk geçer?',
    kisaCevap: '1) A (Otomobil) → 2) B (Traktör) → 3) C (Bisiklet)',
    aciklama:
      'Çoğu sürücünün bilmediği kritik kanun istisnası! Kontrolsüz kavşakta: (1) Motorsuz araçlar (bisiklet, at arabası) tüm motorlu araçlara yol verir. (2) Lastik tekerlekli traktörler ve iş makineleri ise diğer standart motorlu araçlara (otomobil, kamyonet, otobüs, motosiklet) yol vermek zorundadır — SAĞDAN GELSE BİLE!',
    sikHata:
      'Traktör veya bisiklet sağdan geldiği için “sağdaki geçer” kuralıyla önce onların geçeceğini sanmak.',
    altinKural: 'Otomobil > Traktör / İş Makinesi > Motorsuz Araç (sağda olsalar bile!).',
    araclar: [
      {
        id: 'a',
        etiket: 'A',
        ad: 'A Otomobili (Motorlu)',
        tur: 'otomobil',
        renk: '#16a34a',
        baslangic: { x: 188, y: 256, aci: -90 },
        bitis: { x: 188, y: 52, aci: -90 },
        sira: 1,
        yonAciklama: 'Standart motorlu taşıt',
        neden: 'KTY 109 gereği traktör ve motorsuz araçlar diğer motorlu araçlara yol verir; ilk A geçer.',
      },
      {
        id: 'b',
        etiket: 'B',
        ad: 'B Traktörü (Sağdan)',
        tur: 'traktor',
        renk: '#d97706',
        baslangic: { x: 256, y: 132, aci: 180 },
        bitis: { x: 52, y: 132, aci: 180 },
        sira: 2,
        yonAciklama: 'Lastik tekerlekli traktör',
        neden: 'Otomobile yol verir ama kendisi motorlu olduğu için motorsuz bisikletten önce geçer.',
      },
      {
        id: 'c',
        etiket: 'C',
        ad: 'C Bisikleti (Motorsuz)',
        tur: 'bisiklet',
        renk: '#2563eb',
        baslangic: { x: 64, y: 188, aci: 0 },
        bitis: { x: 268, y: 188, aci: 0 },
        sira: 3,
        yonAciklama: 'Motorsuz araç',
        neden: 'KTK 57/c-1 gereği motorsuz araçlar tüm motorlu araçlara yol verir; en son C geçer.',
      },
    ],
  },
  {
    id: 'tramvay',
    kategori: 'kavsak',
    baslik: 'Tramvaylı Kavşakta Geçiş Hakkı',
    kisaBaslik: 'Tramvay Önceliği',
    etiket: 'Raylı Sistem',
    tip: 'tramvay',
    ktkMadde: 'KTK Madde 57/b-2 & f',
    soru: 'Aksine bir işaret veya polis yok. Ray üzerinde ilerleyen tramvay ile sağından gelen otomobil karşılaşırsa kim geçer?',
    kisaCevap: '1) T (Tramvay) → 2) A (Otomobil)',
    aciklama:
      'Aksine bir trafik işareti veya görevli talimatı bulunmadıkça bütün kavşaklarda ray üzerinde doğru geçmekte olan tramvayların ilk geçiş hakkı vardır. Tramvay ağır kütlesi ve rayda fren mesafesinin uzunluğu nedeniyle ani duramaz.',
    sikHata:
      'Otomobilin tramvayın sağında kaldığını düşünüp tramvayın önüne atlamak.',
    altinKural: 'Görevli acil araç hariç, doğru giden tramvay her araca göre önceliklidir.',
    araclar: [
      {
        id: 't',
        etiket: 'T',
        ad: 'Tramvay (Ray Üzerinde)',
        tur: 'tramvay',
        renk: '#dc2626',
        baslangic: { x: 64, y: 160, aci: 0 },
        bitis: { x: 274, y: 160, aci: 0 },
        sira: 1,
        yonAciklama: 'Ray üzerinde doğru geçiyor',
        neden: 'KTK 57/b-2 gereği doğru geçmekte olan tramvay ilk geçiş hakkına sahiptir.',
      },
      {
        id: 'a',
        etiket: 'A',
        ad: 'A Otomobili',
        tur: 'otomobil',
        renk: '#2563eb',
        baslangic: { x: 188, y: 258, aci: -90 },
        bitis: { x: 188, y: 52, aci: -90 },
        sira: 2,
        yonAciklama: 'Tramvay hattını kesiyor',
        neden: 'Tramvay kavşağı tamamen geçene kadar bekler, sonra yoluna devam eder.',
      },
    ],
  },
  {
    id: 'acil-siralama',
    kategori: 'acil',
    baslik: 'Ambulans, İtfaiye ve Polis Aynı Kavşakta!',
    kisaBaslik: 'Ambulans vs İtfaiye vs Polis',
    etiket: 'Geçiş Üstünlüğü',
    tip: 'dortyol',
    ktkMadde: 'KTK Madde 71 (CİPS)',
    soru: 'Üçü de siren ve tepe lambaları açık şekilde görev halinde aynı kavşağa girdi. Hangi sırayla geçerler?',
    kisaCevap: '1) Ambulans → 2) İtfaiye → 3) Polis → 4) Sivil Otomobil',
    aciklama:
      'KTK Madde 71 geçiş üstünlüğüne sahip araçların kendi aralarındaki sırasını kesin olarak belirler: 1. Cankurtaran (Ambulans / acil hasta), 2. İtfaiye ve orman yangın araçları, 3. Polis/Jandarma (zabıta), 4. Trafik görevli araçları, 5. AFAD / sivil savunma. Önemli şart: Bu hak sadece GÖREV HALİNDE ve sesli + ışıklı uyarı (siren + çakar) açıkken geçerlidir!',
    sikHata:
      'Sireni ve tepe lambası kapalı (görev dışı) resmi araçların geçiş üstünlüğüne sahip olduğunu sanmak veya polisin ambulanstan önce geçtiğini düşünmek.',
    altinKural: 'Ezber kodu C-İ-P-S: Cankurtaran (1) → İtfaiye (2) → Polis (3) → Sivil Savunma (4).',
    araclar: [
      {
        id: 'amb',
        etiket: '112',
        ad: 'Ambulans (Cankurtaran)',
        tur: 'ambulans',
        renk: '#dc2626',
        baslangic: { x: 64, y: 188, aci: 0 },
        bitis: { x: 268, y: 188, aci: 0 },
        sira: 1,
        yonAciklama: '1. Sıra · İnsan hayatı önceliği',
        neden: 'KTK Madde 71 listesinin 1. sırasındadır; tüm araçlardan önce geçer.',
      },
      {
        id: 'itf',
        etiket: '110',
        ad: 'İtfaiye Aracı',
        tur: 'itfaiye',
        renk: '#ea580c',
        baslangic: { x: 188, y: 256, aci: -90 },
        bitis: { x: 188, y: 52, aci: -90 },
        sira: 2,
        yonAciklama: '2. Sıra · Yangın müdahale',
        neden: 'Ambulanstan sonra, polis ve diğer tüm araçlardan önce geçer.',
      },
      {
        id: 'pol',
        etiket: '155',
        ad: 'Polis Aracı',
        tur: 'polis',
        renk: '#1d4ed8',
        baslangic: { x: 256, y: 132, aci: 180 },
        bitis: { x: 52, y: 132, aci: 180 },
        sira: 3,
        yonAciklama: '3. Sıra · Asayiş / takip',
        neden: 'Ambulans ve itfaiyeden sonra, sivil araçlardan önce geçer.',
      },
      {
        id: 'siv',
        etiket: 'A',
        ad: 'Sivil Otomobil',
        tur: 'otomobil',
        renk: '#64748b',
        baslangic: { x: 132, y: 64, aci: 90 },
        bitis: { x: 132, y: 268, aci: 90 },
        sira: 4,
        yonAciklama: '4. Sıra · Bekler',
        neden: 'Geçiş üstünlüğüne sahip tüm görevli araçlar geçene kadar kavşak dışında bekler.',
      },
    ],
  },
  {
    id: 'fermuar-sistemi',
    kategori: 'acil',
    baslik: 'Fermuar Sistemi: 3 Şeritli Yolda Ambulansa Yol Açma',
    kisaBaslik: 'Fermuar Sistemi (3 Şerit)',
    etiket: 'Hayat Kurtarır',
    tip: 'fermuar-3',
    ktkMadde: 'KTK Madde 71 & Emniyet Fermuar Sistemi',
    soru: '3 şeritli yoğun trafikte arkadan sirenli ambulans geliyor. Orta şeritteki sürücü sola mı sağa mı yanaşmalı?',
    kisaCevap: 'En sol şerit SOLA, orta ve sağ şerit SAĞA yanaşır! Koridor daima en sol şerit ile orta şerit arasında açılır.',
    aciklama:
      'İki şeritli yolda sol şerit sola, sağ şerit sağa açılır. Üç veya daha fazla şeritli yollarda ise kural çok nettir: Sadece EN SOL şeritteki araçlar sola yanaşır; ORTA ve SAĞ şeritteki tüm araçlar SAĞA yanaşır. Böylece herkesin tahmin edebileceği tek ve kesintisiz bir yaşam koridoru oluşur.',
    sikHata:
      'Orta şeritteyken sola kaçmaya çalışmak, emniyet şeridine girip kapatmak veya ambulans geçtikten sonra hemen peşine takılmak (çok tehlikeli ve cezalıdır!).',
    altinKural: 'Sağ el kuralı: Başparmak (en sol) sola, diğer parmaklar (orta + sağ) sağa!',
    araclar: [
      {
        id: 'sol1',
        etiket: 'S1',
        ad: 'Sol Şerit Aracı',
        tur: 'otomobil',
        renk: '#64748b',
        baslangic: { x: 100, y: 175, aci: -90 },
        bitis: { x: 74, y: 175, aci: -90 },
        sira: 1,
        yonAciklama: 'Sola yanaşır',
        neden: 'En sol şeritte olduğu için mümkün olduğunca sol bariyere yanaşır.',
      },
      {
        id: 'ort1',
        etiket: 'O1',
        ad: 'Orta Şerit Aracı',
        tur: 'otomobil',
        renk: '#2563eb',
        baslangic: { x: 160, y: 175, aci: -90 },
        bitis: { x: 194, y: 175, aci: -90 },
        sira: 1,
        yonAciklama: 'Sağa yanaşır',
        neden: '3 şeritli yolda orta şerit mutlaka SAĞA yanaşarak sol-orta arasında koridor açar.',
      },
      {
        id: 'sag1',
        etiket: 'G1',
        ad: 'Sağ Şerit Aracı',
        tur: 'kamyonet',
        renk: '#475569',
        baslangic: { x: 220, y: 175, aci: -90 },
        bitis: { x: 246, y: 175, aci: -90 },
        sira: 1,
        yonAciklama: 'En sağa yanaşır',
        neden: 'Orta şeride yer açmak için en sağ kenara yanaşır.',
      },
      {
        id: 'amb',
        etiket: '112',
        ad: '112 Ambulans',
        tur: 'ambulans',
        renk: '#dc2626',
        baslangic: { x: 134, y: 282, aci: -90 },
        bitis: { x: 134, y: 38, aci: -90 },
        sira: 2,
        yonAciklama: 'Açılan koridordan hızla geçer',
        neden: 'En sol şerit ile orta şerit arasında açılan güvenli koridordan duraksamadan ilerler.',
      },
    ],
  },
  {
    id: 'donuste-yaya',
    kategori: 'yaya',
    baslik: 'Çizgisiz Kavşak Dönüşünde Yaya Hakları',
    kisaBaslik: 'Dönüşte Yaya (Çizgisiz)',
    etiket: 'Kritik Yaya Kuralı',
    tip: 'dortyol',
    ktkMadde: 'KTK Madde 53 & 74',
    soru: 'Sağa dönüyorsun. Döndüğün sokakta yaya geçidi çizgisi veya levhası yok ama bir yaya karşıya geçiyor. Kim geçer?',
    kisaCevap: '1) Y (Yaya) → 2) A (Sağa dönen otomobil — durup yol vermek zorunda!)',
    aciklama:
      'Yaya önceliği SADECE beyaz çizgili yaya geçitlerinde geçerli değildir! KTK Madde 53 ve 74 uyarınca sağa veya sola dönüş yapan her sürücü, girdiği yolun kavşak ağzından karşıya geçmekte olan (veya geçmek üzere olan) yayalara — çizgi veya levha olmasa bile — durarak ilk geçiş hakkını vermek zorundadır.',
    sikHata:
      '“Burada yaya geçidi çizgisi yok, yol benim!” diyerek yayaya korna çalmak veya üzerine sürmek.',
    altinKural: 'Sağa ya da sola dönerken girdiği yoldaki yaya her zaman önceliklidir.',
    araclar: [
      {
        id: 'yaya',
        etiket: 'Y',
        ad: 'Karşıya Geçen Yaya',
        tur: 'yaya',
        renk: '#16a34a',
        baslangic: { x: 230, y: 204, aci: -90 },
        bitis: { x: 230, y: 116, aci: -90 },
        sira: 1,
        yonAciklama: 'Kavşak kolundan karşıya geçiyor',
        neden: 'KTK Madde 53 ve 74 gereği dönüş yapan araçlara karşı yaya ilk geçiş hakkına sahiptir.',
      },
      {
        id: 'a',
        etiket: 'A',
        ad: 'A Otomobili (Sağa Dönen)',
        tur: 'otomobil',
        renk: '#2563eb',
        baslangic: { x: 188, y: 258, aci: -90 },
        ara: { x: 194, y: 196, aci: -45 },
        bitis: { x: 274, y: 188, aci: 0 },
        sira: 2,
        yonAciklama: 'Sağa dönüyor (önce durur)',
        neden: 'Yaya geçidi çizgisi olmasa bile dönerken yayanın geçmesini bekler, sonra dönüşünü tamamlar.',
      },
    ],
  },
  {
    id: 'saga-sola-donus',
    kategori: 'kavsak',
    baslik: 'Karşılıklı İki Araç: Biri Sağa, Biri Sola Dönüyor',
    kisaBaslik: 'Sağa vs Sola Dönüş',
    etiket: 'Sık Karıştırılan',
    tip: 'dortyol',
    ktkMadde: 'KTK Madde 53 & 57',
    soru: 'Karşılıklı iki araç aynı anda aynı yola girmek istiyor: A sağa dönüyor, B sola dönüyor. Kim önce geçer?',
    kisaCevap: '1) A (Sağa dönen) → 2) B (Sola dönen)',
    aciklama:
      'Sağa dönen araç dar kavisle kendi şeridinden doğrudan yola katılır; sola dönen araç ise karşı şeridi keserek geniş kavis çizer. Bu yüzden kanuna göre sola dönen araç, karşıdan gelip düz gidenlere VE sağa dönenlere ilk geçiş hakkını vermek zorundadır.',
    sikHata:
      'Sola dönerken karşıdan sağa dönen aracı beklemeyip aynı şeride girmeye çalışmak.',
    altinKural: 'Sağa dönen her zaman sola dönenden önce geçer.',
    araclar: [
      {
        id: 'a',
        etiket: 'A',
        ad: 'A Otomobili (Sağa Dönen)',
        tur: 'otomobil',
        renk: '#16a34a',
        baslangic: { x: 132, y: 64, aci: 90 },
        ara: { x: 124, y: 124, aci: 135 },
        bitis: { x: 34, y: 132, aci: 180 },
        sira: 1,
        yonAciklama: 'Dar kavisle sağa dönüyor',
        neden: 'Karşı şeridi kesmeden dar kavisle döndüğü için ilk geçiş hakkı A aracınındır.',
      },
      {
        id: 'b',
        etiket: 'B',
        ad: 'B Otomobili (Sola Dönen)',
        tur: 'otomobil',
        renk: '#ea580c',
        baslangic: { x: 188, y: 256, aci: -90 },
        ara: { x: 176, y: 152, aci: -135 },
        bitis: { x: 90, y: 132, aci: 180 },
        sira: 2,
        yonAciklama: 'Geniş kavisle sola dönüyor',
        neden: 'Karşıdan gelen ve sağa dönen A’nın geçmesini bekler, ardından A’nın gerisinden sola dönüşünü tamamlar.',
      },
    ],
  },
  {
    id: 'mulk-cikisi',
    kategori: 'kavsak',
    baslik: 'Otopark / Akaryakıt İstasyonu Çıkışı (Sağdan Çıksa Bile!)',
    kisaBaslik: 'Otopark & Benzinlik Çıkışı',
    etiket: 'Geçiş Yolu İstisnası',
    tip: 'mulk',
    ktkMadde: 'KTK Madde 57/b-7',
    soru: 'B aracı sağındaki akaryakıt istasyonundan (veya otoparktan) ana yola çıkıyor. Sağdan çıktığı için öncelik onun mu?',
    kisaCevap: '1) A (Karayolundaki araç) → 2) B (Otopark/benzinlikten çıkan araç — sağdan çıksa bile bekler!)',
    aciklama:
      'Akaryakıt istasyonu, otopark, site veya fabrika girişleri “geçiş yolu” sayılır. KTK 57/b-7’ye göre bir mülkten veya geçiş yolundan karayoluna çıkan sürücü — SAĞDAN ÇIKSA BİLE — karayolundaki tüm araçlara ve kaldırımdaki yayalara yol vermek zorundadır. Aynı kural bölünmemiş yoldan bölünmüş yola çıkanlar için de geçerlidir (KTK 57/b-4).',
    sikHata:
      'Benzinlikten veya site kapısından çıkarken “ben sağdayım” diyerek yoldaki aracın önüne atlamak. Kaza halinde mülkten çıkan araç asli kusurlu sayılır.',
    altinKural: 'Otopark, site ve benzinlikten çıkan herkes karayoluna yol verir.',
    araclar: [
      {
        id: 'a',
        etiket: 'A',
        ad: 'A Otomobili (Karayolunda)',
        tur: 'otomobil',
        renk: '#16a34a',
        baslangic: { x: 188, y: 262, aci: -90 },
        bitis: { x: 188, y: 46, aci: -90 },
        sira: 1,
        yonAciklama: 'Karayolunda seyrediyor',
        neden: 'Karayolu trafiği, mülkten/geçiş yolundan çıkan araçlara göre mutlak önceliklidir.',
      },
      {
        id: 'b',
        etiket: 'B',
        ad: 'B Otomobili (Benzinlik / Otopark)',
        tur: 'otomobil',
        renk: '#dc2626',
        baslangic: { x: 264, y: 164, aci: 180 },
        ara: { x: 204, y: 158, aci: -135 },
        bitis: { x: 188, y: 108, aci: -90 },
        sira: 2,
        yonAciklama: 'Geçiş yolundan çıkıyor',
        neden: 'Sağ taraftan çıksa bile karayolundaki A geçmeden yola katılamaz; A geçince arkasından katılır.',
      },
    ],
  },
];
