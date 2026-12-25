export interface HizCezaKademesi {
  kademe: number;
  sehirIciAsim: string;
  sehirDisiAsim: string;
  sehirIciMin: number;
  sehirIciMax: number;
  sehirDisiMin: number;
  sehirDisiMax: number;
  tutarTl: number;
  ehliyetElKoyma: string;
}

/**
 * 7574 sayılı Kanun ile güncellenen KTK Madde 51 (2026) 9 kademeli hız sınırı aşımı tablosu.
 * Eski %10 / %30 / %50 yüzde sistemi kaldırılmış, doğrudan aşılan km/s bazlı sisteme geçilmiştir.
 */
export const HIZ_CEZA_KADEMELERI: HizCezaKademesi[] = [
  {
    kademe: 1,
    sehirIciAsim: '6 – 10 km/s',
    sehirDisiAsim: '11 – 15 km/s',
    sehirIciMin: 6,
    sehirIciMax: 10,
    sehirDisiMin: 11,
    sehirDisiMax: 15,
    tutarTl: 2000,
    ehliyetElKoyma: 'Yok',
  },
  {
    kademe: 2,
    sehirIciAsim: '11 – 15 km/s',
    sehirDisiAsim: '16 – 20 km/s',
    sehirIciMin: 11,
    sehirIciMax: 15,
    sehirDisiMin: 16,
    sehirDisiMax: 20,
    tutarTl: 4000,
    ehliyetElKoyma: 'Yok',
  },
  {
    kademe: 3,
    sehirIciAsim: '16 – 20 km/s',
    sehirDisiAsim: '21 – 25 km/s',
    sehirIciMin: 16,
    sehirIciMax: 20,
    sehirDisiMin: 21,
    sehirDisiMax: 25,
    tutarTl: 6000,
    ehliyetElKoyma: 'Yok',
  },
  {
    kademe: 4,
    sehirIciAsim: '21 – 25 km/s',
    sehirDisiAsim: '26 – 30 km/s',
    sehirIciMin: 21,
    sehirIciMax: 25,
    sehirDisiMin: 26,
    sehirDisiMax: 30,
    tutarTl: 8000,
    ehliyetElKoyma: 'Yok',
  },
  {
    kademe: 5,
    sehirIciAsim: '26 – 35 km/s',
    sehirDisiAsim: '31 – 40 km/s',
    sehirIciMin: 26,
    sehirIciMax: 35,
    sehirDisiMin: 31,
    sehirDisiMax: 40,
    tutarTl: 12000,
    ehliyetElKoyma: 'Yok',
  },
  {
    kademe: 6,
    sehirIciAsim: '36 – 45 km/s',
    sehirDisiAsim: '41 – 50 km/s',
    sehirIciMin: 36,
    sehirIciMax: 45,
    sehirDisiMin: 41,
    sehirDisiMax: 50,
    tutarTl: 15000,
    ehliyetElKoyma: 'Yok',
  },
  {
    kademe: 7,
    sehirIciAsim: '46 – 55 km/s',
    sehirDisiAsim: '51 – 60 km/s',
    sehirIciMin: 46,
    sehirIciMax: 55,
    sehirDisiMin: 51,
    sehirDisiMax: 60,
    tutarTl: 20000,
    ehliyetElKoyma: '30 gün geri alma',
  },
  {
    kademe: 8,
    sehirIciAsim: '56 – 65 km/s',
    sehirDisiAsim: '61 – 70 km/s',
    sehirIciMin: 56,
    sehirIciMax: 65,
    sehirDisiMin: 61,
    sehirDisiMax: 70,
    tutarTl: 25000,
    ehliyetElKoyma: '60 gün geri alma',
  },
  {
    kademe: 9,
    sehirIciAsim: '66 km/s ve üzeri',
    sehirDisiAsim: '71 km/s ve üzeri',
    sehirIciMin: 66,
    sehirIciMax: 999,
    sehirDisiMin: 71,
    sehirDisiMax: 999,
    tutarTl: 30000,
    ehliyetElKoyma: '90 gün geri alma',
  },
];

export interface HizCezaSonucu {
  asimKm: number;
  cezaVar: boolean;
  kademe?: HizCezaKademesi;
  indirimliTutarTl: number;
}

export function hizCezasiHesapla(
  yolTuru: 'sehirIci' | 'sehirDisi',
  hizSiniri: number,
  olculenHiz: number
): HizCezaSonucu {
  const asimKm = Math.max(0, Math.round(olculenHiz - hizSiniri));
  const bulunan = HIZ_CEZA_KADEMELERI.find((k) =>
    yolTuru === 'sehirIci'
      ? asimKm >= k.sehirIciMin && asimKm <= k.sehirIciMax
      : asimKm >= k.sehirDisiMin && asimKm <= k.sehirDisiMax
  );
  if (!bulunan) {
    return { asimKm, cezaVar: false, indirimliTutarTl: 0 };
  }
  return {
    asimKm,
    cezaVar: true,
    kademe: bulunan,
    indirimliTutarTl: Math.round(bulunan.tutarTl * 0.75),
  };
}

export interface HakMaddesi {
  id: string;
  baslik: string;
  etiket: string;
  vurgu: 'ana' | 'tehlike' | 'uyari' | 'basari';
  ozet: string;
  maddeler: string[];
  gercekNot: string;
}

export const RADAR_HAKLARI: HakMaddesi[] = [
  {
    id: 'radar-uyari-levhasi',
    baslik: 'Gizli Radar / Uyarı Levhası Olmadan Ceza',
    etiket: 'Yargıtay Emsal İlkesi',
    vurgu: 'tehlike',
    ozet: 'Yargıtay, devletin vatandaşa “tuzak kuramayacağını”, hız denetiminin amacının can güvenliği ve önceden bilgilendirme olduğunu vurgular.',
    maddeler: [
      'Güzergahta önceden sürücüyü uyaran “Radar Hız Kontrolü / EDS” levhası bulunmadan ağaç arkasına veya köprü altına gizlenerek kesilen cezalar Sulh Ceza Hakimliklerince iptal edilebilmektedir.',
      'Eski iç yönergelerde geçen “3 km / 500 m” gibi sabit mesafe şartları güncel yönergelerde esnetilmiştir; ancak mahkeme somut olayda sürücünün uyarılıp uyarılmadığına ve denetimin şeffaflığına bakar.',
      'İtirazda o güzergahta levha olmadığını gösteren fotoğraf veya araç kamerası kaydı çok güçlü delildir.',
    ],
    gercekNot:
      'Önemli dürüstlük notu: Yol girişinde genel EDS / Radar levhası varsa “tam ekip aracının 500 m önünde ayrı tabela yoktu” savunması her mahkemede tek başına yeterli olmayabilir.',
  },
  {
    id: 'radar-gece-aydinlatma',
    baslik: 'Gece Karanlığında Radar ve Görünürlük Şartı',
    etiket: 'Denetim Yönergesi',
    vurgu: 'uyari',
    ozet: 'Trafik denetimi yapan ekip aracının ve personelin sürücüler tarafından fark edilebilir olması esastır.',
    maddeler: [
      'Gece karanlığında hiçbir yol aydınlatması olmayan, ekip otosunun ve uyarı levhasının fark edilmesinin imkansız olduğu noktalarda gizlenerek yapılan mobil radar uygulamaları itiraz gerekçesidir.',
      'Gece yapılan sabit veya gezici denetimlerde yansıtıcı işaret, tepe lambası veya aydınlatma bulunmaması şeffaflık ve sürüş güvenliği ilkesine aykırı kabul edilebilir.',
    ],
    gercekNot:
      'Dilekçede ölçüm saati, yolun aydınlatma durumu ve mümkünse o kesimin gece görüntüsü belirtilmelidir.',
  },
  {
    id: 'radar-kalibrasyon-sertifika',
    baslik: 'Cihazın Kalibrasyon Belgesi ve Memurun Sertifikası',
    etiket: 'En Güçlü Teknik İtiraz',
    vurgu: 'ana',
    ozet: 'Her radar cihazı yasal periyodik muayeneden geçmek, cihazı kullanan memur ise eğitim sertifikasına sahip olmak zorundadır.',
    maddeler: [
      'Hız İhlal Tespit Donanımları Muayene Yönetmeliği gereği radar cihazlarının yıllık metrolojik kalibrasyon/muayene belgesi bulunmalıdır.',
      'Ölçümü yapan trafik personelinin ilgili radar cihazını kullanmaya yetkili olduğunu gösteren resmi eğitim sertifikası olmalıdır.',
      'İtiraz dilekçende mahkemeden Emniyet’ten şu 3 belgeyi istemesini talep et: (1) Radar cihazının güncel kalibrasyon belgesi, (2) Görevli memurun radar kullanım sertifikası, (3) İhlale ait net fotoğraf/video kaydı.',
    ],
    gercekNot:
      'Kalibrasyon süresi dolmuş bir cihazla yapılan ölçüm hukuken geçersiz sayılır ve ceza iptal edilir.',
  },
  {
    id: 'radar-ust-uste',
    baslik: 'Kısa Mesafede Üst Üste (Çift) Radar Cezası',
    etiket: 'Aynı Eyleme Çift Ceza Yasağı',
    vurgu: 'basari',
    ozet: 'Sürücüye hızını düşürmesi için makul zaman ve mesafe tanınmadan aynı güzergahta ardı ardına kesilen cezalar itiraza açıktır.',
    maddeler: [
      'Örneğin birkaç dakika ve birkaç kilometre arayla aynı kesintisiz sürüş sırasında iki ayrı radardan ceza geldiyse, “tek fiile tek ceza” ilkesi gereği ikinci cezanın iptali talep edilebilir.',
      'Her iki cezanın tarih, saat ve kilometre konumlarını karşılaştıran özet tablo dilekçeye mutlaka eklenmelidir.',
    ],
    gercekNot:
      'Uzun aralıklarla farklı ilçe/güzergahlarda hız sınırını tekrar aşmak ayrı ihlal sayılır; bu savunma kısa aralı kesintisiz sürüşler için geçerlidir.',
  },
];

export const FAHRI_MUFETTIS_HAKLARI = {
  baslik: 'Fahri Trafik Müfettişi (FTM) Cezaları: Hakkı Var mı, Ne Delil İstenir?',
  ktk: 'KTK Ek Madde 6 & Kabahatler Kanunu m. 25',
  ozet: 'Evet, valilikçe görevlendirilen Fahri Trafik Müfettişlerinin belirli trafik ihlalleri için tespit tutanağı düzenleme yetkisi vardır. Ancak bu yetki sınırsız ve denetimsiz değildir!',
  yetkiliOldugu: [
    'Kırmızı ışık ihlali, şerit izleme/değiştirme, emniyet şeridi ihlali, hatalı park, seyir halinde cep telefonu, emniyet kemeri ve yaya geçidi gibi gözlemlenebilir ihlaller için tutanak düzenleyip en geç 1 hafta içinde trafik birimine bildirirler.',
  ],
  yetkiliOlmadigi: [
    'Hız ölçümü (radar) ve alkol/uyuşturucu ölçümü gibi teknik cihaz gerektiren konularda ceza yazamazlar.',
    'Sürücüyü durdurma, kimlik/ehliyet sorma veya araç arama yetkileri KESİNLİKLE yoktur.',
  ],
  iptalYollari: [
    'Somut delil (fotoğraf / video) eksikliği: Mevzuatta müfettişe açık fotoğraf zorunluluğu yazmasa da Kabahatler Kanunu m. 25 gereği ispat yükü idarededir. Güncel Sulh Ceza Hakimlikleri ve Kamu Denetçiliği Kurumu (KDK) kararları, “şüpheden sanık yararlanır” ilkesiyle fotoğraf/video bulunmayan soyut tutanakları iptal edebilmektedir.',
    'Yer / zaman çelişkisi: Ceza saatinde aracının başka yerde olduğunu kanıtlayan HGS/OGS geçişi, otopark fişi, akaryakıt POS slipi, site/işyeri kamerası veya konum geçmişi sunarsan ceza kesin iptal olur.',
    'Plaka / araç marka-renk uyuşmazlığı: Tutanakta yazan araç tipi, renk veya yer bilgisinde çelişki varsa hemen itiraz et.',
  ],
  durustNot:
    'Mahkemeler arası içtihat farklılıkları olabildiği için sadece “fotoğraf yok” demek yerine varsa o saatteki HGS/POS/kamera kaydını ve yer-zaman çelişkilerini mutlaka birlikte sun.',
} as const;

export const PARK_CEKICI_HAKLARI = {
  baslik: 'Hatalı Park ve Araç Çekme (Otopark) Kuralları',
  ktk: 'KTK Madde 61 & İçişleri Bakanlığı Genelgesi',
  ozet: 'Her hatalı park eden araç çekiciyle götürülemez! Aracın çekilebilmesi için trafiği veya güvenliği fiilen tehlikeye düşürmesi gerekir.',
  cekilebilecekYerler: [
    'Yangın musluklarının (hidrantların) önü',
    'Otobüs, tramvay ve taksi durakları',
    'Yaya kaldırımları, yaya ve okul geçitleri',
    'Hastane, okul, kamu kurumu ve bina/garaj giriş-çıkışları (geçiş yolu önü)',
    'Engelli sürücüler için ayrılmış park alanları',
    'Çift sıra park ederek başka aracın çıkışını veya trafik akışını tıkama',
  ],
  surucuHaklari: [
    'Sürücü çekici hareket etmeden gelirse: Çekici aracı İNDİRMEK ZORUNDADIR! Yalnızca park idari para cezası kesilir; çekici veya otopark ücreti alınamaz.',
    'Levhasız / görünmeyen işaret: Park yasağı levhası yoksa, ağaç/direk tarafından tamamen kapatılmışsa veya 5 m / 15 m sınırı dışındaysan olay yerinin geniş açılı fotoğrafını çekip 15 günde Sulh Ceza’ya itiraz et.',
    'Haksız çekici / fahiş otopark ücreti: Otoparkta gün arttıkça masraf büyüyeceği için önce resmi makbuz alarak aracı teslim al; ardından belediye/UKOME tarifesine aykırılık veya haksız çekme için Tüketici Hakem Heyeti’ne veya idare mahkemesine iade başvurusu yap.',
  ],
} as const;

export const ITIRAZ_ADIMLARI = [
  {
    adim: 1,
    baslik: '15 Günlük Hak Düşürücü Süreyi Kontrol Et',
    detay:
      'İtiraz süresi, cezanın yüzüne yazıldığı gün (plakaya yazıldıysa PTT/e-Devlet tebliğ tarihinden itibaren) 15 gündür. 15 gün geçerse itiraz hakkı düşer.',
  },
  {
    adim: 2,
    baslik: '%25 İndirimli Ödeyip Yine de İtiraz Edebilirsin!',
    detay:
      'Kabahatler Kanunu m. 17 gereği cezayı tebliğden itibaren 1 ay (30 gün) içinde %25 indirimle ödemek, itiraz hakkını ORTADAN KALDIRMAZ. İtirazı kazanırsan ödediğin parayı vergi dairesinden geri alırsın.',
  },
  {
    adim: 3,
    baslik: 'Delillerini Topla (Fotoğraf, Dekont, Kayıt)',
    detay:
      'Ceza tutanağı, tebligat zarfı/e-Devlet ekran görüntüsü, ruhsat, ehliyet, varsa ödeme dekontu, olay yeri fotoğrafları, HGS/POS kaydı veya kamera görüntüsü talep metnini hazırla.',
  },
  {
    adim: 4,
    baslik: 'UYAP (Online) veya Adliye Ön Bürodan Başvur',
    detay:
      'e-İmza veya Mobil İmza varsa e-Devlet → UYAP Vatandaş Portal → Dava Açılış İşlemleri → İdari Para Cezasına İtiraz (Sulh Ceza Hakimliği) üzerinden evden başvurabilirsin. Yoksa doğrudan en yakın Adliye Nöbetçi Sulh Ceza Hakimliği Ön Bürosu’na ücretsiz dilekçe verebilirsin.',
  },
] as const;

export const ORNEK_DILEKCE_TASLAGI = `... NÖBETÇİ SULH CEZA HÂKİMLİĞİNE

İTİRAZ EDEN       : [Ad Soyad] (T.C. Kimlik No: [11 Haneli No])
ADRES             : [Açık Adresiniz]
PLAKA             : [34 ABC 123]

İTİRAZ EDİLEN     : [İl/İlçe] Trafik Denetleme Şube Müdürlüğü
TUTANAK TARİH/NO  : [Tarih] · Seri/Sıra No: [Tutanak No]
TEBLİĞ TARİHİ     : [Tebliğ Tarihi]

KONU              : Hukuka aykırı olarak düzenlenen trafik idari para cezasının iptali talebidir.

AÇIKLAMALAR       :
1. Sahibi olduğum [Plaka] plakalı araç hakkında [Tarih] tarihinde [Kural Maddesi] gerekçesiyle idari para cezası düzenlenmiştir.
2. [Buraya kendi gerekçenizi seçip bırakın:]
   - (Radar için) Denetim yapılan güzergahta önceden sürücüleri bilgilendiren radar uyarı levhası bulunmamaktadır. Ayrıca ölçümü yapan cihazın güncel kalibrasyon/muayene belgesi ile görevli personelin radar kullanım sertifikasının ve net ihlal kaydının Emniyetten celbini talep ediyorum.
   - (Fahri Müfettiş için) Tutanakta iddia edilen ihlali ispatlayan hiçbir fotoğraf veya video delili bulunmamaktadır. 5326 sayılı Kabahatler Kanunu m. 25 gereği ispat yükü idarededir; soyut beyana dayalı cezanın iptali gerekir.
   - (Ambulansa yol verme için) Arkadan gelen görevli 112 ambulansına yol açmak amacıyla zorunluluk hali kapsamında kontrollü hareket edilmiştir; kavşak EDS görüntülerinin celbiyle durum netleşecektir.
   - (Hatalı park için) Aracın bulunduğu noktada park yasağı levhası bulunmamakta / görünmemekte ve trafik akışını engelleyen bir durum söz konusu değildir.

SONUÇ VE TALEP    :
Yukarıda arz edilen nedenlerle, hukuka aykırı olarak düzenlenen idari para cezasının İPTALİNE (indirimli ödeme yapıldıysa ödenen tutarın iadesine) karar verilmesini saygıyla arz ve talep ederim.

Tarih : [GG.AA.YYYY]
İmza  : [Ad Soyad]

EKLER :
1. Trafik İdari Para Cezası Tutanağı ve Tebligat Belgesi
2. Araç Ruhsatı ve Sürücü Belgesi Fotokopisi
3. Varsa Ödeme Dekontu ve Delil Fotoğrafları / Kayıtlar`;
