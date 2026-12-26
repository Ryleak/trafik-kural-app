export interface HiyerarsiBasamagi {
  sira: number;
  baslik: string;
  ozet: string;
  ornek: string;
  renkSinifi: 'tehlike' | 'uyari' | 'ana' | 'basari' | 'soluk';
}

export const ONCELIK_HIYERARSISI: HiyerarsiBasamagi[] = [
  {
    sira: 1,
    baslik: 'Trafik Polisi / Görevlisi',
    ozet: 'Her zaman en üsttedir. Kırmızı ışığı da, levhaları da geçersiz kılar.',
    ornek: 'Işık kırmızı yanıyor ama polis “geç” işareti yapıyorsa geçersin; yeşil yanıyor ama “dur” diyorsa durursun.',
    renkSinifi: 'tehlike',
  },
  {
    sira: 2,
    baslik: 'Işıklı Trafik İşaretleri',
    ozet: 'Polis yoksa lambalar geçerlidir. Levhalardan önceliklidir.',
    ornek: 'Kavşakta “DUR” levhası var ama trafik lambası yeşil yanıyorsa durmadan geçersin (lamba arızalı veya kapalıysa levha devreye girer).',
    renkSinifi: 'uyari',
  },
  {
    sira: 3,
    baslik: 'Trafik İşaret Levhaları',
    ozet: 'Polis ve çalışan ışık yoksa levhalar belirleyicidir.',
    ornek: 'Sağdan araç gelse bile önünde “Ana Yol” levhası varsa ve sağdakinde “Yol Ver / DUR” varsa öncelik senindir.',
    renkSinifi: 'ana',
  },
  {
    sira: 4,
    baslik: 'Yol Çizgileri ve Yer İşaretleri',
    ozet: 'Asfalt üzerindeki oklar, kesikli/devamlı çizgiler ve yaya geçitleri.',
    ornek: 'Şerit okları dönüş zorunluluğunu, devamlı çizgi sollama yasağını bildirir.',
    renkSinifi: 'basari',
  },
  {
    sira: 5,
    baslik: 'Genel Trafik Kuralları',
    ozet: 'Hiçbir işaret yoksa kanunun varsayılan kuralları çalışır.',
    ornek: 'Kontrolsüz 4 yolda sağdaki araç geçer; dönel kavşakta göbek içindeki araç geçer.',
    renkSinifi: 'soluk',
  },
];

export interface KritikKuralOzeti {
  id: string;
  baslik: string;
  soru: string;
  netCevap: string;
  ktk: string;
  hedefSekme: 'kavsak' | 'kurallar' | 'cezalar' | 'levhalar';
  hedefBolum?: string;
  vurgu: 'tehlike' | 'uyari' | 'ana' | 'basari';
}

export const KRITIK_KURALLAR: KritikKuralOzeti[] = [
  {
    id: 'dortyol-sag',
    baslik: '4 Yolda Sağdaki mi Geçer?',
    soru: 'İşaretsiz kavşakta kim kime yol verir?',
    netCevap:
      'İkisi de düz giden eşit motorlu araçsa EVET, sağdaki geçer. Ama sağdaki traktör, iş makinesi veya bisikletse otomobil geçer! 4 araç aynı anda gelirse kilit açılana kadar biri el işaretiyle yol verir.',
    ktk: 'KTK Madde 57/c',
    hedefSekme: 'kavsak',
    hedefBolum: 'kontrolsuz-sag',
    vurgu: 'ana',
  },
  {
    id: 'ambulans',
    baslik: 'Ambulans Gelince Ne Yapılır?',
    soru: 'Kırmızı ışıkta geçilir mi? Fermuar nasıl açılır?',
    netCevap:
      '2 şeritte sol sola, sağ sağa; 3 şeritte sadece EN SOL sola, ORTA ve SAĞ sağa yanaşır. Kırmızı ışıkta 1-2 m kontrollü yer aç, kavşağa fırlama. EDS ceza yazarsa 15 günde UYAP’tan iptal ettirilir.',
    ktk: 'KTK Madde 71',
    hedefSekme: 'kavsak',
    hedefBolum: 'fermuar-sistemi',
    vurgu: 'tehlike',
  },
  {
    id: 'yaya-haklari',
    baslik: 'Yaya Hakları Sadece Çizgide mi?',
    soru: 'Yaya geçidi yoksa yol aracın mı?',
    netCevap:
      'HAYIR! Yaya geçidi ve okul geçidinde mutlak duruş şarttır; ayrıca sağa veya sola dönüş yaparken döndüğün sokakta çizgi olmasa bile karşıya geçen yayaya yol vermek zorundasın.',
    ktk: 'KTK Madde 74 & 53',
    hedefSekme: 'kurallar',
    hedefBolum: 'yaya-bolumu',
    vurgu: 'basari',
  },
  {
    id: 'sari-yanip-sonme',
    baslik: 'Sarı Lamba Yanıp Sönmesi Nedir?',
    soru: 'Durmak zorunlu mu, kırmızı yanıp sönerse ne farkı var?',
    netCevap:
      'Fasılalı (yanıp sönen) SARI = “Yol Ver” levhası: yavaşla, kontrol et, durman gerekmez. Fasılalı KIRMIZI = “DUR” levhası: tekerleklerin tamamen durmalı, yolu kontrol edip sonra geçmelisin.',
    ktk: 'KTY Madde 26',
    hedefSekme: 'kurallar',
    hedefBolum: 'isik-bolumu',
    vurgu: 'uyari',
  },
  {
    id: 'donel-gobek',
    baslik: 'Dönel Kavşakta (Göbekte) Kim Geçer?',
    soru: 'Göbeğe giren sağdaki araç mı, göbekte dönen mi?',
    netCevap:
      'Her zaman GÖBEK İÇİNDE DÖNEN araç önceliklidir! Senin solundan gelse bile göbeğe girmeden ona yol vermek zorundasın. Dönel kavşakta sağdaki araç kuralı çalışmaz.',
    ktk: 'KTK Madde 57/b-6',
    hedefSekme: 'kavsak',
    hedefBolum: 'donel-kavsak',
    vurgu: 'ana',
  },
  {
    id: 'park-duraklama',
    baslik: 'Duraklama, Park ve 5m / 15m Kuralı',
    soru: 'Dörtlü yakıp 2 dk durmak serbest mi?',
    netCevap:
      '5 dakikaya kadar yolcu/yük indirmek duraklamadır; 5 dakikayı geçerse park sayılır. Kavşak ve hidrantlara 5 m, durak ve levhalara 15 m mesafede yasaktır. Çift sırada dörtlü yakmak yasal değildir.',
    ktk: 'KTK Madde 60 & 61',
    hedefSekme: 'kurallar',
    hedefBolum: 'park-bolumu',
    vurgu: 'uyari',
  },
  {
    id: 'radar-haklari-ozet',
    baslik: 'Radar Cezası: Gizli Radar, Kalibrasyon & Yeni Kademeler',
    soru: 'Tabela yoksa veya kalibrasyon geçmişse ceza iptal olur mu?',
    netCevap:
      '2026’da eski %10 sistemi kalktı (şehir içi +6, dışı +11 km/s). Uyarı levhası yoksa, gece görünmezse, cihaz kalibrasyonu veya memurun sertifikası eksikse 15 günde Sulh Ceza’dan iptal istenebilir.',
    ktk: 'KTK Madde 51 · Yargıtay',
    hedefSekme: 'cezalar',
    hedefBolum: 'radar-haklari',
    vurgu: 'tehlike',
  },
  {
    id: 'ftm-cekici-itiraz',
    baslik: 'Fahri Müfettiş, Çekici ve UYAP İtiraz Hakkı',
    soru: 'Fotoğrafsız FTM cezası ve çekiciye karşı hakkın ne?',
    netCevap:
      'Fotoğraf/delil olmayan FTM tutanakları itirazla iptal edilebiliyor. Çekici hareket etmeden gelirsen aracı indirmek zorunda (ücret alınmaz). %25 indirimle ödesen bile 15 günde UYAP’tan itiraz edebilirsin!',
    ktk: 'KTK Ek m. 6 & Kabahatler m. 17',
    hedefSekme: 'cezalar',
    hedefBolum: 'ftm-haklari',
    vurgu: 'basari',
  },
];

export const KONTROLSUZ_SUZGEC = [
  {
    adim: 1,
    baslik: 'Geçiş Üstünlüğü (CİPS)',
    aciklama: 'Görev halinde siren/tepe lambası açık Ambulans, İtfaiye, Polis, AFAD her zaman ilk geçer.',
  },
  {
    adim: 2,
    baslik: 'Tramvay (Raylı Sistem)',
    aciklama: 'Aksine işaret yoksa doğru geçmekte olan tramvay diğer tüm araçlardan önce geçer.',
  },
  {
    adim: 3,
    baslik: 'Dönel Kavşak & Tali Yol',
    aciklama: 'Dönel kavşak içindeki araç, kavşağa girenlere; bölünmüş/ana yoldaki araç, tali yoldan veya mülkten çıkana göre önceliklidir.',
  },
  {
    adim: 4,
    baslik: 'Araç Sınıfı İstisnası',
    aciklama: 'Motorsuz araçlar (bisiklet vb.) tüm motorlulara; lastik tekerlekli traktör ve iş makineleri diğer motorlu araçlara (sağdan gelseler bile!) yol verir.',
  },
  {
    adim: 5,
    baslik: 'Düz Giden vs Dönen',
    aciklama: 'Sağa veya sola dönüş yapan araçlar, doğru geçmekte olan (düz giden) araçlara yol verir. Sola dönen, karşıdan gelen sağa dönene de yol verir.',
  },
  {
    adim: 6,
    baslik: 'Sağdan Gelen Araç',
    aciklama: 'Yukarıdaki tüm şartlar eşitse (ör. iki düz giden otomobil), soldaki araç sağdan gelen araca yol verir.',
  },
] as const;

export const GECIS_USTUNLUGU_SIRASI = [
  { sira: 1, arac: 'Cankurtaran (112 Ambulans)', detay: 'Yaralı veya acil hasta taşıyan araçlar (organ/kan nakli dahil).' },
  { sira: 2, arac: 'İtfaiye ve Orman Yangın Araçları', detay: 'Yangın ve kurtarma görevine giden itfaiye ekipleri.' },
  { sira: 3, arac: 'Zabıta / Kolluk (Polis, Jandarma)', detay: 'Sanık/hükümlü takip eden veya acil asayiş olayına giden kolluk araçları.' },
  { sira: 4, arac: 'Trafik Görevli Araçları', detay: 'Trafik suçu işleyip kaçanı takip eden veya kaza yerine giden trafik polisi.' },
  { sira: 5, arac: 'Afet ve Acil Durum (AFAD)', detay: 'Afet, deprem ve acil kurtarma görevindeki sivil savunma araçları.' },
  { sira: 6, arac: 'Devlet Üst Makam Koruma Araçları', detay: 'Koruma altındaki devlet büyüklerinin eskortlu konvoyları.' },
  { sira: 7, arac: 'Yönetmelikle Belirlenen Özel Görev Araçları', detay: 'Kar/buz mücadele, doğalgaz/elektrik acil müdahale gibi görev araçları.' },
] as const;

export interface TrafikIsigiModu {
  id: string;
  ad: string;
  kisaEtiket: string;
  levhaKarsiligi: string;
  kirmizi: 'kapali' | 'sabit' | 'yanip';
  sari: 'kapali' | 'sabit' | 'yanip';
  yesil: 'kapali' | 'sabit' | 'ok';
  neYapmali: string;
  detay: string;
  uyari?: string;
}

export const TRAFIK_ISIGI_MODLARI: TrafikIsigiModu[] = [
  {
    id: 'fasilali-sari',
    ad: 'Fasılalı (Yanıp Sönen) Sarı Işık',
    kisaEtiket: 'Yanıp Sönen Sarı',
    levhaKarsiligi: 'YOL VER levhası ile aynı anlamdadır',
    kirmizi: 'kapali',
    sari: 'yanip',
    yesil: 'kapali',
    neYapmali: 'Yavaşla, kavşağı dikkatle kontrol et, yol müsaitse durmadan dikkatlice geç.',
    detay:
      'Uyarı ve ikaz ışığıdır. Genellikle gece saatlerinde trafiğin azaldığı kavşaklarda veya tehlikeli geçitlerde yanar. Mutlak duruş gerektirmez; ancak geçiş hakkı olan araç veya yaya varsa yol verirsin.',
    uyari: 'Sık hata: Yeşil ışık gibi tam hız geçmek veya fasılalı kırmızı ile karıştırmak.',
  },
  {
    id: 'fasilali-kirmizi',
    ad: 'Fasılalı (Yanıp Sönen) Kırmızı Işık',
    kisaEtiket: 'Yanıp Sönen Kırmızı',
    levhaKarsiligi: 'DUR levhası ile aynı anlamdadır',
    kirmizi: 'yanip',
    sari: 'kapali',
    yesil: 'kapali',
    neYapmali: 'Önce MUTLAKA tam duruş yap (tekerlekler dursun), sağı solu kontrol et, yol açıksa geç.',
    detay:
      'Yolun kontrolsüz geçişe kapalı olduğunu bildirir. Yavaşlayıp geçmek kural ihlalidir! Tam duruş yaptıktan sonra diğer yönlerden gelen geçiş hakkına sahip araçlara ve yayalara yol verip güvenle hareket edersin.',
    uyari: 'Dikkat: Fasılalı sarıdan farkı, yol boş görünse bile TAM DURUŞ zorunluluğudur.',
  },
  {
    id: 'sabit-kirmizi',
    ad: 'Sabit Kırmızı Işık',
    kisaEtiket: 'Kırmızı',
    levhaKarsiligi: 'Yol trafiğe tamamen kapalıdır',
    kirmizi: 'sabit',
    sari: 'kapali',
    yesil: 'kapali',
    neYapmali: 'Dur çizgisinden veya yaya geçidinden önce tamamen dur ve yeşil yanana kadar bekle.',
    detay:
      'Trafik polisi geç işareti vermedikçe kırmızı ışıkta geçmek kesinlikle yasaktır. Dur çizgisini aşıp yaya geçidinin üzerinde beklemek de ihlal sayılır.',
  },
  {
    id: 'kirmizi-sari',
    ad: 'Kırmızı + Sarı Birlikte',
    kisaEtiket: 'Kırmızı + Sarı',
    levhaKarsiligi: 'Yol trafiğe açılmak üzeredir',
    kirmizi: 'sabit',
    sari: 'sabit',
    yesil: 'kapali',
    neYapmali: 'Henüz hareket etme; vitesi hazırla, aynaları ve kavşakta kalan araç/yayaları kontrol et.',
    detay:
      'Sadece hazırlanma işaretidir. Yeşil ışık tam yanmadan kalkış yapmak kırmızı ışık ihlali ve kaza riski doğurur.',
  },
  {
    id: 'yesil-sonrasi-sari',
    ad: 'Yeşil Sonrası Sabit Sarı Işık',
    kisaEtiket: 'Sabit Sarı',
    levhaKarsiligi: 'Yol trafiğe kapanmak üzeredir',
    kirmizi: 'kapali',
    sari: 'sabit',
    yesil: 'kapali',
    neYapmali: 'Dur çizgisine ulaşmadıysan güvenle yavaşlayıp DUR. Zaten kavşağa girdiysen kavşağı hemen boşalt.',
    detay:
      'Sarı ışık “gaza bas yetiş” ışığı değildir! Emniyetli şekilde durabilecek mesafedeysen durman gerekir; ancak ani fren arkadan çarpma riski yaratacak kadar yakınsan kavşağı dikkatle terk edersin.',
  },
  {
    id: 'oklu-yesil',
    ad: 'Ok İşaretli Yeşil Işık',
    kisaEtiket: 'Oklu Yeşil',
    levhaKarsiligi: 'Yalnızca okun gösterdiği yön serbesttir',
    kirmizi: 'kapali',
    sari: 'kapali',
    yesil: 'ok',
    neYapmali: 'Sadece ok yönünde (ör. sağa veya sola) dönüş yapabilirsin; düz gitmek için ana yeşili bekle.',
    detay:
      'Dönüş şeridinde ayrı oklu lamba varsa o yön ana ışıktan bağımsız yönetilir. Ok kırmızı yanıyorsa ana ışık yeşil olsa bile o yöne dönülemez!',
  },
];

export interface YayaKurali {
  baslik: string;
  durum: string;
  kural: string;
  yanlisBilinen: string;
  ktk: string;
}

export const YAYA_KURALLARI: YayaKurali[] = [
  {
    baslik: 'Işıksız Yaya ve Okul Geçidi',
    durum: 'Trafik lambası veya polis yok, ama yaya geçidi çizgisi/levhası var.',
    kural:
      'Sürücü yaklaşırken hızını azaltır; geçitten geçen VEYA geçmek üzere bekleyen yaya varsa DURARAK ilk geçiş hakkını vermek zorundadır.',
    yanlisBilinen: '“Yaya henüz adım atmadı, ben geçeyim” demek yanlıştır — bekleyen yayaya da durulur.',
    ktk: 'KTK Madde 74',
  },
  {
    baslik: 'Çizgisiz Kavşak Dönüşleri (En Çok Bilinmeyen!)',
    durum: 'Sağa veya sola dönüş yapıyorsun; girdiğin sokakta yaya geçidi çizgisi yok.',
    kural:
      'Dönüş yapan sürücü, girdiği yolun kavşak giriş/çıkışından karşıya geçmekte olan yayalara — çizgi veya levha olmasa bile — durarak yol vermek zorundadır!',
    yanlisBilinen: '“Burada beyaz çizgi yok, yaya beklesin” anlayışı hukuken yanlıştır ve sürücü kusurludur.',
    ktk: 'KTK Madde 53 & 74',
  },
  {
    baslik: 'Yaya Geçidi Yanında Öndeki Aracı Sollama Yasağı',
    durum: 'Yan şeritteki araç yaya geçidi önünde yavaşladı veya durdu.',
    kural:
      'Onun yanından hızla geçmek KESİNLİKLE YASAKTIR! O araç senin göremediğin bir yayaya yol veriyor olabilir; sen de durmalısın.',
    yanlisBilinen: 'Durmuş aracın önünü görmeden yan şeritten basıp geçmek en ölümcül şehir içi kaza sebebidir.',
    ktk: 'KTK Madde 54 & 74',
  },
  {
    baslik: 'Yeşil Işıkta Dönüş Yaparken Yayaya da Yeşil Yanıyorsa!',
    durum: 'Trafik lambası sana yeşil yanıyor; sağa veya sola dönüyorsun ve döndüğün yoldaki yayaya da yeşil yanıyor.',
    kural:
      'Şehir içindeki ışıklı kavşaklarda çok sık görülür: Senin ışığın yeşil olsa bile dönüş yaptığın yönde karşıya geçmekte olan yayaya MUTLAKA DURUP YOL VERMEK zorundasın.',
    yanlisBilinen: '“Bana yeşil yandı, yaya neden geçiyor?” diye kornaya basmak — dönüş yönünde yayaya da aynı anda yeşil yanar ve öncelik yayanındır!',
    ktk: 'KTK Madde 53 & 74',
  },
  {
    baslik: 'Yayanın Kendi Sorumlulukları (100 Metre Kuralı)',
    durum: 'Yaya geçidi, alt/üst geçit veya kavşak 100 metre mesafede mevcut.',
    kural:
      '100 metre içinde yaya geçidi veya kavşak varsa yaya orayı kullanmak zorundadır. Geçit yoksa yaya, yaklaşan araçların mesafe ve hızını gözeterek en kısa yoldan karşıya geçebilir.',
    yanlisBilinen: 'Yaya önceliği, yayanın trafik akarken aniden yola fırlaması anlamına gelmez; iki tarafın da dikkat yükümlülüğü vardır.',
    ktk: 'KTK Madde 68',
  },
];

export interface PolisHareketi {
  id: string;
  ad: string;
  anlam: string;
  aciklama: string;
  duduk?: string;
}

export const POLIS_HAREKETLERI: PolisHareketi[] = [
  {
    id: 'omuz-acik',
    ad: 'Kollar Yana Açık (Omuz İstikameti)',
    anlam: 'Omuz yönündekiler GEÇER, ön ve arkadakiler DURUR',
    aciklama:
      'Polisin sağ ve sol kol istikametindeki (omuz hizasındaki) trafik akışı serbesttir. Polisin yüzüne (önüne) ve sırtına (arkasına) bakan araçlar mutlaka durur.',
  },
  {
    id: 'tek-kol-yukari',
    ad: 'Bir Kol Dik Yukarı Kaldırılmış',
    anlam: 'Bütün yönler için İKAZ (Sarı Işık)',
    aciklama:
      'Kavşak dışındaki tüm araçlar durur. Zaten kavşak içinde bulunan araçlar kavşağı hızla boşaltır. Birazdan trafik yönü değişecektir.',
  },
  {
    id: 'yavaslat',
    ad: 'Kol 45°–90° Aşağı Yukarı Sallanır',
    anlam: 'Trafiği YAVAŞLAT',
    aciklama:
      'Polis akış yönüne cephesi dönük şekilde avuç içi yere bakar vaziyette kolunu omuz hizasından aşağı yukarı yavaşça sallar.',
  },
  {
    id: 'hizlandir',
    ad: 'Kol Dirsekten Kırılıp Kendine Çekilir',
    anlam: 'Trafiği HIZLANDIR / Seri Geç',
    aciklama:
      'Polis akış yönüne yan dönük durur; kolunu yere paralel uzatıp dirsekten yukarı-kendine doğru seri şekilde büker.',
    duduk: 'Kısa ve seri düdük sesiyle desteklenir.',
  },
  {
    id: 'saga-cek',
    ad: 'İşaret Edip Kenarı Gösterme',
    anlam: 'SAĞA (veya SOLA) ÇEK VE DUR',
    aciklama:
      'Polis ilgili aracı eliyle veya ışıklı çubukla işaret ederek yolun sağ/sol kenarına yanaşmasını ve durmasını ister.',
    duduk: 'Uzun, güçlü ve kesiksiz düdük = DUR!',
  },
];

export interface YolCizgisi {
  id: string;
  tip: 'kesikli' | 'devamli' | 'karma-solla' | 'karma-yasak' | 'cift-devamli' | 'sari-kenar';
  ad: string;
  sollama: string;
  izin: 'serbest' | 'yasak' | 'kosullu';
  aciklama: string;
}

export const YOL_CIZGILERI: YolCizgisi[] = [
  {
    id: 'kesikli',
    tip: 'kesikli',
    ad: 'Kesikli Çizgi',
    sollama: 'Kurallara uyarak serbest',
    izin: 'serbest',
    aciklama: 'Görüş açıksa, karşıdan araç gelmiyorsa ve sinyal vererek öndeki araç sollanabilir, şerit değiştirilebilir.',
  },
  {
    id: 'devamli',
    tip: 'devamli',
    ad: 'Devamlı (Düz) Çizgi',
    sollama: 'Kesinlikle yasak',
    izin: 'yasak',
    aciklama: 'Bu çizginin üzerinden geçmek, karşı şeride çıkmak ve sollama yapmak yasaktır. Görüşün tehlikeli olduğu yerlerdedir.',
  },
  {
    id: 'karma-solla',
    tip: 'karma-solla',
    ad: 'Yan Yana Çizgi (Sana Yakın Olan Kesikli)',
    sollama: 'Senin yönün için serbest',
    izin: 'kosullu',
    aciklama: 'Kural çok basit: Aracına EN YAKIN olan çizgiye uy! Sana yakın çizgi kesikli olduğu için görüş uygunsa sollayabilirsin; karşı yön sollayamaz.',
  },
  {
    id: 'karma-yasak',
    tip: 'karma-yasak',
    ad: 'Yan Yana Çizgi (Sana Yakın Olan Devamlı)',
    sollama: 'Senin yönün için yasak',
    izin: 'yasak',
    aciklama: 'Sana yakın olan çizgi düz olduğu için senin şeridinden sollama yasaktır; karşı yön kendi tarafı kesikli olduğu için sollayabilir.',
  },
  {
    id: 'cift-devamli',
    tip: 'cift-devamli',
    ad: 'Çift Devamlı Çizgi',
    sollama: 'İki yön için de yasak (Bölünmüş yol etkisi)',
    izin: 'yasak',
    aciklama: 'Yolu fiziki bariyer gibi ikiye ayırır. Hiçbir yöndeki araç çizgiyi aşıp karşı şeride geçemez.',
  },
  {
    id: 'sari-kenar',
    tip: 'sari-kenar',
    ad: 'Sarı Çizgiler (Yol Kenarı / Çalışma)',
    sollama: 'Geçici düzenleme veya Park Yasağı',
    izin: 'kosullu',
    aciklama: 'Şerit içindeki sarı çizgiler yol yapım/bakım dönemindeki geçici şeritleri gösterir (beyazın önüne geçer). Kaldırım/kenardaki sarı çizgi park ve duraklama yasağını bildirir.',
  },
];

export const SOLLAMA_YASAK_YERLER = [
  'Görüşün yetersiz olduğu tepe üstleri ve dönemeçler (virajlar)',
  'Yaya ve okul geçitlerine yaklaşırken ve geçit üzerinde',
  'Kavşaklarda, kavşak yaklaşımlarında ve demiryolu geçitlerinde',
  'İki yönlü trafiğin kullanıldığı köprü ve tünellerde',
  'Sollama yasağı levhası (TT-27) veya devamlı yol çizgisi bulunan kesimlerde',
  'Öndeki araç zaten başka bir aracı sollamaya başlamışsa veya sola dönüş sinyali vermişse',
  'Arkadan gelen bir araç seni sollamaya geçmişse',
] as const;

export const PARK_MESAFELERI = [
  { mesafe: '5 m', yer: 'Kavşaklar, tüneller, köprüler ve bağlantı yolları (yerleşim içi)', disi: 'Yerleşim dışı: 100 m' },
  { mesafe: '5 m', yer: 'Yangın muslukları (hidrantlar) — her iki yönden', disi: 'Acil itfaiye erişimi' },
  { mesafe: '5 m', yer: 'Kamu binaları, okul, hastane giriş-çıkış kapıları', disi: 'Her iki yönden' },
  { mesafe: '15 m', yer: 'Trafik işaret levhalarına yaklaşım yönünde (yerleşim içi)', disi: 'Yerleşim dışı: 100 m' },
  { mesafe: '15 m', yer: 'Otobüs, tramvay ve taksi durak levhaları (her iki yönden)', disi: 'Durak içi tamamen yasak' },
] as const;

export interface HizSiniriSatiri {
  arac: string;
  sinif: string;
  sehirIci: number;
  ciftYonlu: number;
  bolunmus: number;
  otoyolKgm: number;
  otoyolYid: number;
}

export const HIZ_SINIRLARI: HizSiniriSatiri[] = [
  {
    arac: 'Otomobil (M1)',
    sinif: 'Binek otomobiller',
    sehirIci: 50,
    ciftYonlu: 90,
    bolunmus: 110,
    otoyolKgm: 130,
    otoyolYid: 140,
  },
  {
    arac: 'Minibüs / Otobüs (M2, M3)',
    sinif: 'Yolcu taşıtları',
    sehirIci: 50,
    ciftYonlu: 80,
    bolunmus: 90,
    otoyolKgm: 100,
    otoyolYid: 100,
  },
  {
    arac: 'Panelvan (N1)',
    sinif: 'Azami 3.5 ton yük',
    sehirIci: 50,
    ciftYonlu: 85,
    bolunmus: 100,
    otoyolKgm: 110,
    otoyolYid: 110,
  },
  {
    arac: 'Kamyonet (N1)',
    sinif: 'Açık/kapalı kasa kamyonet',
    sehirIci: 50,
    ciftYonlu: 80,
    bolunmus: 85,
    otoyolKgm: 95,
    otoyolYid: 95,
  },
  {
    arac: 'Kamyon / Çekici (N2, N3)',
    sinif: 'Ağır yük taşıtları',
    sehirIci: 50,
    ciftYonlu: 80,
    bolunmus: 85,
    otoyolKgm: 90,
    otoyolYid: 90,
  },
  {
    arac: 'Motosiklet (L3)',
    sinif: 'İki tekerlekli motorlu',
    sehirIci: 50,
    ciftYonlu: 80,
    bolunmus: 90,
    otoyolKgm: 100,
    otoyolYid: 100,
  },
];

export interface InceDetayKurali {
  id: string;
  baslik: string;
  ktk: string;
  vurgu: 'tehlike' | 'uyari' | 'ana' | 'basari';
  ozet: string;
  maddeler: string[];
}

export const INCE_DETAY_KURALLARI: InceDetayKurali[] = [
  {
    id: 'reflektor-ariza',
    baslik: 'Arıza Anında Reflektör (30 m / 150 m Kuralı)',
    ktk: 'KTY Madde 135',
    vurgu: 'uyari',
    ozet: 'Aracın yolda arızalandığında arkadan gelenlerin seni zamanında görmesi hayat kurtarır.',
    maddeler: [
      'Dörtlü ikaz lambalarını yak, aracı mümkünse emniyet şeridine veya bankete çek.',
      'Normal yolda reflektör diğer sürücüler tarafından en az 150 metreden net görülecek şekilde yerleştirilir.',
      'Viraj (dönemeç) ve tepe üstü gibi görüşün kapalı olduğu yerlerde aracın en az 30’ar metre önüne ve arkasına konur.',
      'Gece araçtan inerken mümkünse fosforlu yelek giy ve yol içinde bekleme, bariyer dışına çık.',
    ],
  },
  {
    id: 'kaza-tutanak-polis',
    baslik: 'Kaza Anında Ne Yapılır? Polisin Zorunlu Olduğu Haller',
    ktk: 'KTK Madde 81 & SBM',
    vurgu: 'tehlike',
    ozet: 'Yalnız maddi hasar varsa ve taraflar anlaşıyorsa polis beklemeden Kaza Tespit Tutanağı doldurulur. Ancak şu hallerde 112 (Polis/Jandarma) çağırmak ZORUNLUDUR:',
    maddeler: [
      'Hafif dahi olsa yaralanma veya ölüm varsa',
      'Sürücülerden birinde alkol, uyuşturucu veya akıl sağlığı şüphesi varsa',
      'Ehliyetsiz, yetersiz sınıf ehliyetli veya 18 yaşından küçük sürücü varsa',
      'Araçlardan birinin Zorunlu Trafik Sigortası yoksa',
      'Kamu malına (elektrik direği, bariyer, trafik levhası) veya üçüncü şahıs mülküne zarar geldiyse',
      'Taraflar kazanın oluş şekli konusunda anlaşamıyorsa (Anlaşmalı maddi hasarda araçları kaldırmadan önce plakalar ve geniş açı fotoğraflanır!).',
    ],
  },
  {
    id: 'alkol-aday',
    baslik: 'Alkol Promil Sınırı ve Aday (Stajyer) Sürücü Kuralları',
    ktk: 'KTK Madde 48 & Ek Madde 17',
    vurgu: 'tehlike',
    ozet: 'Sürücü grubuna göre yasal alkol sınırı değişir; ilk 2 yıllık aday sürücülükte kurallar çok daha katıdır.',
    maddeler: [
      'Hususi otomobil sürücüleri için yasal sınır: 0.50 promil.',
      'Ticari araç (taksi, kamyon, otobüs, minibüs), motosiklet ve resmi araç sürücüleri için sınır: 0.20 promil.',
      'Aday (stajyer) sürücülerde araç fark etmeksizin sınır 0.20 promildir — tek ihlalde ehliyet doğrudan İPTAL edilir.',
      '2 yıllık aday sürede toplam 75 ceza puanına ulaşmak, 3 kez kırmızı ışık veya 3 kez hız/emniyet kemeri/yaya geçidi ihlali yapmak da ehliyeti tamamen iptal ettirir.',
    ],
  },
  {
    id: 'far-sol-serit',
    baslik: 'Sis Farı, Uzun Far ve Sol Şerit İşgali',
    ktk: 'KTK Madde 64 & 46',
    vurgu: 'ana',
    ozet: 'Günlük trafikte en çok gözden kaçan ama hem güvenliği bozan hem ceza puanı yazdıran 3 kural:',
    maddeler: [
      'Sis farları SADECE sis, kar ve şiddetli yağmurda yakılır; açık havada yakmak yasaktır (para cezası + 15 ceza puanı).',
      'Karşıdan araç gelirken, öndeki aracı takip ederken ve aydınlatması yeterli yollarda uzun farları kısaya indir.',
      'Sol şerit yalnızca sollama (geçme) içindir! Sollama bitince sağa geçmemek (sol şeridi sürekli işgal etmek) yasaktır (para cezası + 20 ceza puanı).',
      'Emniyet şeridi sadece arıza ve acil araçlar içindir; yoğun trafikte emniyet şeridine girmek ambulansın yolunu tıkar ve ağır cezalıdır.',
    ],
  },
  {
    id: 'kis-lastigi-zorunlu',
    baslik: 'Kış Lastiği Zorunluluğu (Güncel Tarih: 15 Kasım – 15 Nisan)',
    ktk: 'Ulaştırma Bakanlığı Tebliği',
    vurgu: 'uyari',
    ozet: 'Eski 1 Aralık – 1 Nisan dönemi Resmi Gazete kararıyla 5 aya çıkarıldı.',
    maddeler: [
      'Güncel zorunlu dönem her yıl 15 Kasım – 15 Nisan tarihleri arasıdır (valilikler hava durumuna göre 1’er ay uzatabilir).',
      'Şehirlerarası karayollarında yolcu ve eşya taşıyan tüm ticari araçlarda (otobüs, kamyon, minibüs, kamyonet, çekici, taksi) zorunludur.',
      'Hususi otomobillerde ülke geneli zorunluluk yoktur ancak +7 °C altında kış lastiği fren mesafesini ciddi biçimde kısaltır.',
      'Araçta bulundurulması zorunlu temel ekipmanlar: 2 adet üçgen reflektör, ilk yardım çantası, yangın söndürücü ve stepne/tamir kiti.',
    ],
  },
  {
    id: 'sivil-acil-hasta',
    baslik: 'Sivil Araçla Acil Hasta / Yaralı Taşırsan Ne Olur?',
    ktk: 'KTK Madde 71',
    vurgu: 'basari',
    ozet: 'KTK Madde 71 yalnızca resmi ambulansları değil, “yaralı veya acil hasta taşıyan araçları” da 1. sırada sayar.',
    maddeler: [
      'Gerçek bir acil durumda hastaneye hasta taşırken can ve mal güvenliğini tehlikeye atmadan, dörtlü ve korna/selektörle görünür uyarı vererek ilerlenir.',
      'Ancak bu hak asla körlemesine kırmızı ışıkta fırlamak veya başka bir kazaya yol açmak anlamına gelmez.',
      'Bu süreçte EDS/radar cezası yazılırsa, hastaneden alınan tarih-saatli acil servis giriş raporuyla 15 gün içinde Sulh Ceza Hakimliği’ne başvurularak ceza iptal ettirilebilir.',
    ],
  },
];

export interface KazaAdimi {
  adim: number;
  baslik: string;
  vurgu: 'tehlike' | 'uyari' | 'ana' | 'basari';
  ozet: string;
  maddeler: string[];
}

export const KAZA_ANI_REHBERI: KazaAdimi[] = [
  {
    adim: 1,
    baslik: 'Panik Yapma — Önce Can Güvenliği',
    vurgu: 'tehlike',
    ozet: 'Kaza anında heyecanlanmak çok normaldir; derin bir nefes al ve acele karar verme.',
    maddeler: [
      'Dörtlü ikaz lambalarını yak, el frenini çek ve kontağı kapat.',
      'Normal yolda reflektörü en az 150 metreden görünecek şekilde, viraj/tepe üstünde aracın 30 m önüne-arkasına koy.',
      'Hafif dahi olsa yaralanma varsa araçlara dokunmadan hemen 112’yi ara!',
    ],
  },
  {
    adim: 2,
    baslik: 'Araçları Kımıldatmadan Fotoğraf ve Video Çek',
    vurgu: 'ana',
    ozet: 'Kusur oranını belirleyen en güçlü kanıt, kaza anındaki ilk konum fotoğraflarıdır.',
    maddeler: [
      'Araçları kenara almadan önce en az 4 farklı açıdan fotoğraf/video çek: her iki plaka, yol çizgileri, trafik levhaları ve hasar bölgesi net görünsün.',
      'Yalnızca maddi hasar varsa ve araçlar yürüyorsa fotoğraf çektikten sonra trafiği kapatmamak için araçları güvenli kenara al.',
      'Karşı tarafın Ehliyet, Ruhsat ve Zorunlu Trafik Sigortası poliçesinin net fotoğrafını mutlaka al.',
    ],
  },
  {
    adim: 3,
    baslik: 'Karşı Tarafın Baskısıyla ASLA Körlemesine İmza Atma!',
    vurgu: 'tehlike',
    ozet: 'İmzaladığın Kaza Tespit Tutanağı hukuken BAĞLAYICIDIR — sonradan değiştirmek çok zordur.',
    maddeler: [
      'Karşı taraf “acelem var, şuraya imza at ben hallederim”, “suçu üstlen kaskon öder” veya “tutanak tutmayalım elden vereyim” dese bile ASLA kabul etme!',
      'Krokiyi ve karşı tarafın yazdığı açıklamayı satır satır okumadan, kendi gördüğün gerçeği açıkça yazmadan imzalama.',
      'Tutanak nasıl doldurulur bilmiyorsan, tereddüt ediyorsan veya karşı tarafla anlaşamıyorsan: HİÇ ZORLAMA, hemen 112 (Polis / Jandarma) çağır! Resmi ekip gelip tutanak tutar.',
    ],
  },
  {
    adim: 4,
    baslik: 'Polis / Jandarma Çağırmanın Yasal Olarak ZORUNLU Olduğu Haller',
    vurgu: 'uyari',
    ozet: 'Bu durumlardan biri bile varsa kendi aranızda tutanak tutulmaz, doğrudan 112 aranır:',
    maddeler: [
      'Yaralanma veya ölüm varsa',
      'Karşı sürücüde alkol, uyuşturucu veya akıl sağlığı şüphesi varsa',
      'Sürücü ehliyetsiz, yetersiz sınıf ehliyetli veya 18 yaşından küçükse',
      'Araçlardan birinin Zorunlu Trafik Sigortası yoksa',
      'Elektrik direği, bariyer, trafik levhası gibi kamu malına veya 3. kişi mülküne zarar geldiyse',
      'Taraflar kazanın oluş şekli konusunda anlaşamıyorsa',
    ],
  },
  {
    adim: 5,
    baslik: 'Kaza Sonrası Arayan Sahte Avukat ve Hasar Takipçilerine KANMA!',
    vurgu: 'basari',
    ozet: 'Kazadan kısa süre sonra tanımadığın numaralardan “sigorta / hukuk bürosu / değer kaybı” aramaları gelebilir.',
    maddeler: [
      '“Sigorta şirketinden veya avukatlık ofisinden arıyoruz, aracınızı şu servise çekelim, değer kaybınızı alalım, vekalet verin” diyen tanımadığın kişilere ASLA kanma; kimlik, IBAN, SMS kodu veya vekalet verme!',
      'Tüm süreçte (çekici, servis, ikame araç, tutanak bildirimi) SADECE kendi sigorta acenten / kasko şirketinin resmi çağrı merkezini ara ve onların yönlendirmesiyle hareket et.',
      'Değer kaybı hakkın varsa bunu aracılara komisyon kaptırmadan doğrudan karşı tarafın sigorta şirketine başvurarak ya da bizzat güvendiğin resmi avukatınla takip edebilirsin.',
    ],
  },
];

export const KAZA_TUTANAK_KONTROL = [
  {
    baslik: 'Kusuru Sürücüler Değil, Sigorta / SBM Belirler',
    detay:
      'Karşı taraf “suçu üstlen, kaskon öder” dese bile asla kabul etme. Tutanağa yalnızca olayın gerçek oluş şeklini yaz; kusur oranını (%0 / %50 / %100) Sigorta Bilgi ve Gözetim Merkezi (SBM) belirler.',
  },
  {
    baslik: 'İmzaladığın Tutanak Hukuken Bağlayıcıdır',
    detay:
      'Karşı tarafın yazdığı açıklamayı ve çizdiği krokiyi satır satır okumadan imza atma. Kroki yanlışsa, sokak/şerit/levha eksikse düzeltilmeden imzalama.',
  },
  {
    baslik: 'Bilmiyorsan veya Anlaşamıyorsan 112’yi Ara',
    detay:
      'Tutanak doldurmayı bilmiyorsan, karşı taraf baskı yapıyorsa ya da olayın nasıl olduğunda anlaşamıyorsanız kendi aranızda tutanak tutmak zorunda değilsin — 112 (Polis / Jandarma) çağır.',
  },
  {
    baslik: 'SBM Kusur Oranına 5 İş Günü İtiraz Hakkın Var',
    detay:
      'Tutanak sigorta şirketine iletildikten sonra çıkan kusur oranını e-Devlet “Kaza Tespit Tutanağı Sorgulama” ekranından takip et. Haksız bulursan 5 iş günü içinde yeni fotoğraf/delillerle itiraz edebilirsin.',
  },
] as const;

export const KAZA_DOLANDIRICI_UYARISI = {
  ozet: 'Kazadan saatler sonra tanımadığın numaralardan “sigorta şirketinden / hukuk bürosundan / hasar takip merkezinden arıyoruz” şeklinde aramalar gelebilir. Panik hâlinden faydalanmaya çalışan bu kişilere karşı uyanık ol!',
  aslaYapma: [
    'Tanımadığın, seni telefonla bulan “hasar danışmanı / aracı / sahte avukat” kişilere noter vekaleti verme.',
    'Kendi kasko/sigorta çağrı merkezin dışında arayan çekicilere aracını teslim etme.',
    'Telefonla arayan hiç kimseye e-Devlet şifresi, SMS doğrulama kodu, kimlik fotoğrafı veya IBAN paylaşma.',
    '“Yüzde 30–40 komisyonla değer kaybını hemen alalım” diyerek önüne koyulan boş sözleşmelere imza atma.',
    'Kaza yerinde veya sonrasında “tutanak tutmayalım, tanıdık ustam var hallederiz” diyenlere güvenip tutanaksız ayrılma.',
  ],
  dogruYol: [
    'Tüm çekici, servis, ikame araç ve dosya açılış işlemlerini YALNIZCA kendi sigorta acenten veya kasko şirketinin resmi telefon numarasından yürüt.',
    'Aracında değer kaybı oluştuysa karşı tarafın trafik sigortasına aracısız, doğrudan kendin başvurabilirsin (e-Devlet / SBM üzerinden süreç şeffaftır).',
    'Hukuki destek alacaksan seni rastgele arayanları değil, bizzat tanıdığın veya Türkiye Barolar Birliği levhasından doğruladığın avukatı seç.',
  ],
} as const;

export const KASKO_SIGORTA_HAKLARI: InceDetayKurali[] = [
  {
    id: 'trafik-kasko-imm',
    baslik: 'Trafik Sigortası vs Kasko ve Neden Limitsiz İMM Şart?',
    ktk: 'Temel Güvence',
    vurgu: 'ana',
    ozet: 'İki poliçenin görevi tamamen farklıdır; en büyük tuzak düşük tavan limitidir.',
    maddeler: [
      'Zorunlu Trafik Sigortası (ZMSS): Senin aracını ÖDEMEZ; yalnızca kusurlu olduğunda karşı tarafa verdiğin zararı yasal tavan limite kadar karşılar.',
      'Kasko Sigortası: Kaza, yanma, çalınma ve doğal afetlerde kendi aracının hasarını karşılar.',
      'İMM (İhtiyari Mali Mesuliyet): Lüks bir araca çarptığında trafik sigortası limiti yetmezse aradaki fark cebinden çıkar! Poliçede “Limitsiz İMM” ekli olması seni milyonluk haciz riskinden korur.',
    ],
  },
  {
    id: 'kasko-asistans-ikame',
    baslik: 'Kaskon Varsa: Ücretsiz Çekici, İkame Araç ve Servis Hakkı',
    ktk: 'Poliçe Hakların',
    vurgu: 'basari',
    ozet: 'Kasko primi ödüyorsan kaza anında cebinden para çıkmadan kullanabileceğin haklar:',
    maddeler: [
      'Ücretsiz Çekici & Yol Yardım: Kaza veya arızada sokaktaki tanımadık çekiciyi değil, kendi kasko çağrı merkezini ara; poliçe limitin dahilinde ücretsiz çekici gelir.',
      'İkame Araç Hakkı: Aracın serviste onarımdayken poliçendeki gün sayısı kadar (genellikle 7–15–30 gün) ücretsiz geçici araç talep edebilirsin.',
      'Yetkili Servis & Orijinal Parça: Poliçende “Yetkili Servis” teminatı varsa aracını yetkili serviste orijinal parçayla yaptırma hakkın vardır.',
      'Mini Onarım & Cam Değişimi: Çoğu kasko poliçesinde yılda 1 cam değişimi ve küçük göçük/çizik onarımları hasarsızlık indirimini bozmaz (poliçe şartlarını kontrol et).',
    ],
  },
  {
    id: 'kusursuz-rucu-deger-kaybi',
    baslik: 'Kusursuzsan Hasarsızlığın Bozulmaz + Değer Kaybı & Yattı Parası',
    ktk: 'SBM & Yargıtay',
    vurgu: 'uyari',
    ozet: 'Kazada karşı taraf kusurluysa kendi kaskondan hızlıca onarım yaptırabilir ve tüm haklarını alabilirsin.',
    maddeler: [
      'Hasarsızlık İndirimi Koruması (Rücu): Karşı taraf %100 kusurluysa aracını kendi kaskondan hızlıca yaptırabilirsin; kasko şirketin bedeli karşı tarafın trafik sigortasından rücu (tahsil) ettiği için hasarsızlık indirimin bozulmaz.',
      'Araç Değer Kaybı: Kusursuz veya kısmen kusurluysan, onarım sonrası aracının piyasa değerindeki düşüşü karşı tarafın trafik sigortasından doğrudan kendin (aracıya komisyon vermeden!) talep edebilirsin.',
      'Araç Mahrumiyet Bedeli (Yattı Parası): Trafik sigortası ikame araç vermez; ancak kusurlu taraftan aracından mahrum kaldığın onarım günleri için emsal kira bedeli talep edebilirsin.',
      'Dikkat (Rücu Riski): Alkollü veya ehliyetsiz araç kullanırken yapılan kazalarda sigorta ödediği parayı sürücüden geri (rücu) ister!',
    ],
  },
  {
    id: 'sigorta-tahkim',
    baslik: 'Sigorta Şirketi Hakkını Vermezse: Sigorta Tahkim Komisyonu',
    ktk: 'Hızlı Hukuki Çözüm',
    vurgu: 'tehlike',
    ozet: 'Eksik hasar ödemesi, değer kaybı reddi veya haksız dosya kapamada mahkemede yıllarca beklemek zorunda değilsin.',
    maddeler: [
      'Önce ilgili sigorta şirketine yazılı (e-posta/KEP/iadeli taahhütlü) başvur ve talebini ilet.',
      'Sigorta şirketi 15 gün içinde cevap vermezse veya talebini haksız yere reddederse Sigorta Tahkim Komisyonu’na başvurabilirsin.',
      'Tahkim süreci mahkemelere göre çok daha hızlı ve düşük masraflıdır; verdiği kararlar mahkeme ilamı niteliğinde bağlayıcıdır.',
    ],
  },
];

export const KAZA_DELIL_REHBERI: InceDetayKurali[] = [
  {
    id: 'kaza-levha-cizgi-ihlal',
    baslik: 'Karşı Tarafın İhlallerini Olay Yerinde Fotoğrafla!',
    ktk: 'Kusur İspatı · SBM',
    vurgu: 'tehlike',
    ozet: 'Sadece ezilen tamponu çekme! Karşı tarafın hangi kuralı çiğnediğini gösteren çevre delilleri kusur oranını %100 değiştirir:',
    maddeler: [
      'Trafik levhaları: Karşı tarafın geldiği yönde DUR, Yol Ver, Ters Yön, Sağa/Sola Dönülmez, U Dönüşü Yasak veya Sollama Yasak levhası var mı? Levha ile kaza yerini aynı geniş karede fotoğrafla.',
      'Yol çizgileri: Devamlı (düz) çizgiyi aşarak mı solladı, şerit ihlali mi yaptı, otopark/benzinlikten mi çıktı? Asfalttaki çizgi ve okları net çek.',
      'Kırmızı ışık ve polis kontrolü: Kırmızıda mı geçti? Unutma — yeşil ışık yansa veya polis geç dese bile her sürücü kavşakta dikkat ve özen göstermek zorundadır; kontrolsüz dalmak kusur doğurabilir.',
      'Sinyal ve araç eksikleri: Sinyal vermeden mi şerit değiştirdi? Geceyse farı veya arka stop lambası yanıyor mu, lastikleri veya yükü kurallara uygun mu? Varsa eksikliği mutlaka fotoğrafla/videoya al ve tutanağa yaz.',
    ],
  },
  {
    id: 'arac-ici-kamera-dashcam',
    baslik: 'Kesinlikle Araç İçi Kamera (Dashcam) Edinin!',
    ktk: 'En Güçlü Kanıt',
    vurgu: 'basari',
    ozet: 'Trafikte “ben yeşilde geçtim / hayır sinyal vermedin” tartışmasını saniyesinde bitiren tek kesin çözüm araç içi kameradır.',
    maddeler: [
      'Ön + arka (çift kanallı) bir araç içi kamera; kırmızı ışık, ters yön, devamlı çizgi sollama, sinyal vermeden önüne kırma ve makas ihlallerini tartışmasız kanıtlar.',
      'Hem SBM kusur itirazında hem Sulh Ceza / mahkeme süreçlerinde seni haksız yere %50 veya %100 kusurlu çıkmaktan ve hasarsızlık indirimi kaybetmekten kurtarır.',
      'Kaza anından hemen sonra kamera görüntüsünü telefonuna indir veya hafıza kartını çıkarıp yedekle — sürüşe devam edersen döngüsel kayıt eski görüntünün üzerine yazabilir!',
      'Kendi kameran yoksa olay yerindeki işyeri, apartman, akaryakıt istasyonu ve MOBESE kameralarını hemen tespit et; çoğu işyeri kamerası 7–15 günde silindiği için vakit kaybetme. Olayı gören görgü tanığının da adını ve telefonunu mutlaka al.',
    ],
  },
];

export const KAZA_KONTROL_LISTESI = [
  'Dörtlüleri yaktım, el frenini çektim ve kendimi/yolcuları güvenli alana aldım.',
  'Yaralı olmadığını teyit ettim (yaralı varsa araçlara dokunmadan 112’yi aradım).',
  'Araçları kımıldatmadan en az 4 açıdan fotoğraf/video çektim (plakalar + şerit çizgileri + levhalar + hasar).',
  'Karşı tarafın Ehliyet + Ruhsat + Zorunlu Trafik Sigortası poliçesinin net fotoğraflarını aldım.',
  'Karşı tarafın telefon numarasını doğruladım (çaldırıp kontrol ettim).',
  'Tutanaktaki krokiyi ve yazılan açıklamayı satır satır okuyup teyit ettim (tereddüt varsa 112’yi aradım).',
  'Kendi sigorta acentemi / kasko resmi çağrı merkezimi arayıp bilgi verdim.',
] as const;

export const SURUS_PRATIGI_KURALLARI: InceDetayKurali[] = [
  {
    id: 'yokus-dar-yol',
    baslik: 'Eğimli (Yokuş) ve Dar Yolda Kim Yol Verir?',
    ktk: 'KTY Madde 106',
    vurgu: 'ana',
    ozet: 'İstanbul, İzmir ve dar mahalle yokuşlarında en çok tartışılan kural kanunda tek cümleyle nettir:',
    maddeler: [
      'Eğimli (yokuş) dar yolda İNEN araç, ÇIKAN araca yol vermek zorundadır! Sığınma cebine girer, cep yoksa sağa yanaşıp durur; gerekirse inen araç geri gider.',
      'Düz dar yolda (işaret yoksa) büyük/ağır araç küçüğe yol verir. Öncelik sırası: 1. Otomobil → 2. Minibüs → 3. Kamyonet → 4. Otobüs → 5. Kamyon → 6. Arazi taşıtı → 7. Traktör → 8. İş makinesi → 9. Motorsuz araç.',
      'Örneğin düz dar yolda kamyon ile otomobil karşılaşırsa kamyon otomobile geçiş kolaylığı sağlar.',
    ],
  },
  {
    id: 'sinyal-kor-nokta-otoyol',
    baslik: 'Sinyal, Kör Nokta ve Otoyol Katılımı',
    ktk: 'KTK Madde 53 & 56',
    vurgu: 'uyari',
    ozet: 'Hem yeni başlayanların hem yılların şoförlerinin en sık unuttuğu şerit disiplini:',
    maddeler: [
      'Sinyal vermek sana geçiş üstünlüğü VERMEZ! Sinyal sadece niyet bildirir; şeritteki aracın hızını kesmeden ve onu tehlikeye atmadan geçilir.',
      'Şerit değiştirirken altın sıra: Ayna → Sinyal → Omuz Bakışı (aynanın göstermediği kör noktada motosiklet veya otomobil olabilir).',
      'Otoyol katılım (hızlanma) şeridinde durulmaz; trafik hızına çıkıp fermuar gibi katılınır. Otoyolda çıkışı kaçırırsan ASLA durup geri geri gelme — bir sonraki çıkışı kullan.',
    ],
  },
  {
    id: 'cocuk-koltugu-kemer-telefon',
    baslik: 'Çocuk Oto Koltuğu (150 cm / 36 kg), Arka Kemer ve Telefon',
    ktk: 'KTY Madde 150 & KTK m. 73',
    vurgu: 'tehlike',
    ozet: 'Çocuk güvenliği yaşa değil boy ve kiloya göre belirlenir; emniyet kemeri ön-arka tüm koltuklarda zorunludur.',
    maddeler: [
      'Boyu 150 cm’den kısa ve kilosu 36 kg’dan az çocuklarda boy/kiloya uygun çocuk bağlama sistemi (oto koltuğu) zorunludur.',
      '135–150 cm arası çocuklar arka koltukta yükseltici (booster) ile standart emniyet kemeri kullanabilir. Ön koltuk hava yastığı (airbag) açıkken ters bebek koltuğu KESİNLİKLE takılmaz!',
      'Arka koltukta oturan yolcuların da emniyet kemeri takması zorunludur.',
      'Seyir halinde ve kırmızı ışıkta beklerken bile elde cep telefonu kullanmak yasak ve cezalıdır (eller serbest / araç kiti hariç).',
    ],
  },
  {
    id: 'yagmur-kizaklama-tunel',
    baslik: 'Yağmur, Suda Kızaklama (Aquaplaning) ve Tünel Sürüşü',
    ktk: 'Güvenli Sürüş İlkeleri',
    vurgu: 'basari',
    ozet: 'Zorlu hava ve yol koşullarında refleksle yapılan yanlış hareketler kazaya yol açar:',
    maddeler: [
      'Yağmurun ilk 10–15 dakikası asfaltın EN kaygan anıdır (yüzeydeki yağ ve toz suyla birleşip sabun tabakası oluşturur).',
      'Su birikintisinde direksiyon boşa düşerse (suda kızaklama / aquaplaning): ASLA ani fren yapma ve direksiyonu kırma! Ayağını gazdan çek, direksiyonu düz tut, lastikler yolu tekrar tutana kadar bekle.',
      'Tünele girmeden önce kısa farları aç, güneş gözlüğünü çıkar, takip mesafesini artır; tünel içinde şerit değiştirme ve sollama yapma.',
      'Gündüz bile tünel, sis veya yoğun yağmurda sadece gündüz LED’i değil kısa farlarını yak (arka stop lambaların ancak o zaman yanar!).',
    ],
  },
];

export interface TakipHesabi {
  hiz: number;
  enAzTakipMetre: number;
  tehlikeliMaddeMetre: number;
  tepkimeMetre: number;
  kuruDurmaMetre: number;
  islakDurmaMetre: number;
  yuzdeOnTolerans: number;
}

/**
 * KTK Madde 56 takip mesafesi ve yaklaşık durma mesafesi hesabı.
 * - Takip mesafesi en az hızın yarısı (metre) / 2 saniyelik yol.
 * - Tehlikeli madde taşıyan araçlarda en az 50 m.
 * - Tepkime süresi ~1 sn (~v / 3.6), kuru fren mesafesi ~v^2 / (254 * 0.7), ıslak ~v^2 / (254 * 0.4).
 */
export function takipMesafesiHesapla(hizKmSaat: number): TakipHesabi {
  const hiz = Math.max(10, Math.min(180, Math.round(hizKmSaat)));
  const enAzTakipMetre = Math.round(hiz / 2);
  const tehlikeliMaddeMetre = Math.max(50, enAzTakipMetre);
  const tepkimeMetre = Math.round(hiz / 3.6);
  const kuruFren = Math.round((hiz * hiz) / (254 * 0.7));
  const islakFren = Math.round((hiz * hiz) / (254 * 0.4));
  const yuzdeOnTolerans = Math.floor(hiz * 1.1);

  return {
    hiz,
    enAzTakipMetre,
    tehlikeliMaddeMetre,
    tepkimeMetre,
    kuruDurmaMetre: tepkimeMetre + kuruFren,
    islakDurmaMetre: tepkimeMetre + islakFren,
    yuzdeOnTolerans,
  };
}
