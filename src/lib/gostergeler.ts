export type GostergeRenk = 'kirmizi' | 'sari' | 'bilgi';

export interface GostergeIsigi {
  id: string;
  ad: string;
  renk: GostergeRenk;
  aciliyet: string;
  ozet: string;
  neYapmali: string;
  etiketler: string[];
}

export const GOSTERGE_RENKLERI: {
  id: 'hepsi' | GostergeRenk;
  ad: string;
  kisa: string;
  aciklama: string;
}[] = [
  { id: 'hepsi', ad: 'Tümü', kisa: 'Tümü', aciklama: 'Tüm araç gösterge paneli ışıkları' },
  {
    id: 'kirmizi',
    ad: 'Kırmızı · Acil Dur!',
    kisa: 'Kırmızı (Acil)',
    aciklama: 'Ciddi güvenlik veya ağır motor hasarı riski — güvenli yerde derhal dur!',
  },
  {
    id: 'sari',
    ad: 'Sarı · Dikkat / Servis',
    kisa: 'Sarı (Uyarı)',
    aciklama: 'Bir sistemde uyarı veya arıza var — dikkatli sür ve en kısa sürede kontrol ettir.',
  },
  {
    id: 'bilgi',
    ad: 'Yeşil & Mavi · Bilgi',
    kisa: 'Yeşil / Mavi',
    aciklama: 'Arıza değildir; ilgili aydınlatma veya sürüş destek sisteminin açık olduğunu gösterir.',
  },
];

export const GOSTERGE_ISIKLARI: GostergeIsigi[] = [
  // ========================
  // KIRMIZI — ACİL DUR!
  // ========================
  {
    id: 'yag-basinci',
    ad: 'Motor Yağ Basıncı Düşük',
    renk: 'kirmizi',
    aciliyet: 'DERHAL DUR & MOTORU KAPAT',
    ozet: 'Motor yağı seviyesi kritik derecede azalmış veya yağ pompası basınç üretmiyor.',
    neYapmali:
      'Sürüşe kesinlikle devam etme! En yakın güvenli noktada durup motoru hemen kapat. Yağsız çalışmaya devam ederse motor saniyeler içinde ağır hasar (yatak sarma) görür.',
    etiketler: ['yağ', 'yağdanlık', 'motor yağı', 'kırmızı', 'gösterge'],
  },
  {
    id: 'hararet',
    ad: 'Motor Hararet (Aşırı Isınma)',
    renk: 'kirmizi',
    aciliyet: 'DERHAL DUR · KAPAĞI AÇMA',
    ozet: 'Motor soğutma suyu aşırı ısınmış veya su seviyesi kritik düzeyde düşmüş.',
    neYapmali:
      'Güvenli bir yere çekip motoru durdur ve soğumasını bekle. Motor sıcakken radyatör/genleşme kabı kapağını ASLA açma — kaynar su fışkırıp ağır yanığa yol açar.',
    etiketler: ['hararet', 'termometre', 'sıcaklık', 'soğutma suyu', 'radyatör'],
  },
  {
    id: 'fren-sistemi',
    ad: 'Fren Sistemi / El Freni Uyarısı',
    renk: 'kirmizi',
    aciliyet: 'EL FRENİ İNİKSE SÜRME!',
    ozet: 'El freni çekili kalmış olabilir; el freni tamamen inik olduğu hâlde yanıyorsa fren hidroliği düşmüş veya fren sisteminde arıza vardır.',
    neYapmali:
      'Önce el frenini kontrol et. Sönmezse fren performansı ciddi biçimde düşebilir — aracı kullanmaya devam etmeden çekici/servis desteği al.',
    etiketler: ['fren', 'el freni', 'hidrolik', 'ünlem', 'kırmızı'],
  },
  {
    id: 'aku-sarj',
    ad: 'Akü / Şarj Sistemi (Alternatör)',
    renk: 'kirmizi',
    aciliyet: 'ŞARJ OLMUYOR · SERVİSE GİT',
    ozet: 'Alternatör (şarj dinamosu) veya kayış arızası nedeniyle akü şarj edilmiyor; araç sadece aküdeki mevcut enerjiyle gidiyor.',
    neYapmali:
      'Klima, müzik, ısıtma gibi gereksiz elektrik tüketimini kapat ve durmadan en yakın servise ulaş. Akü biterse araç yolda stop eder ve tekrar çalışmaz.',
    etiketler: ['akü', 'şarj', 'alternatör', 'dinamo', 'elektrik'],
  },
  {
    id: 'airbag',
    ad: 'Airbag (Hava Yastığı) Arızası',
    renk: 'kirmizi',
    aciliyet: 'GÜVENLİK RİSKİ · SERVİS',
    ozet: 'Hava yastığı veya emniyet kemeri gergi sisteminde sensör/bağlantı arızası tespit edildi.',
    neYapmali:
      'Araç yürür ama olası bir çarpışmada hava yastıkları açılmayabilir. Gecikmeden yetkili serviste kontrol ettir.',
    etiketler: ['airbag', 'hava yastığı', 'güvenlik'],
  },
  {
    id: 'emniyet-kemeri',
    ad: 'Emniyet Kemeri Takılı Değil',
    renk: 'kirmizi',
    aciliyet: 'KEMERİNİ TAK',
    ozet: 'Sürücü veya yolcu koltuğunda emniyet kemeri takılmamış.',
    neYapmali:
      'Hem can güvenliği hem yasal zorunluluk gereği harekete geçmeden tüm koltuklarda kemerini tak.',
    etiketler: ['kemer', 'emniyet kemeri'],
  },

  // ========================
  // SARI / TURUNCU — DİKKAT / SERVİS
  // ========================
  {
    id: 'motor-ariza',
    ad: 'Motor Arıza Lambası (Check Engine)',
    renk: 'sari',
    aciliyet: 'SABİTSE SERVİS · YANIP SÖNERSE DUR',
    ozet: 'Motor yönetimi, ateşleme, egzoz/emisyon veya sensörlerden biri arıza kodu üretti.',
    neYapmali:
      'Sabit yanıyorsa aracı zorlamadan en kısa sürede serviste arıza kodunu okut. Eğer YANIP SÖNÜYORSA ciddi tekleme ve katalizör hasarı riski vardır — hızı düşür ve güvenli yerde dur!',
    etiketler: ['motor ışığı', 'check engine', 'motor arıza', 'sarı'],
  },
  {
    id: 'abs',
    ad: 'ABS Fren Sistemi Uyarısı',
    renk: 'sari',
    aciliyet: 'DİKKATLİ SÜR · SERVİS',
    ozet: 'Kilitlenmeyi önleyici ABS sensörü veya beyninde arıza var; standart frenler çalışmaya devam eder.',
    neYapmali:
      'Ani frende tekerlekler kilitlenip kayabilir. Takip mesafeni artır, sert frenden kaçın ve en kısa sürede servise göster.',
    etiketler: ['abs', 'fren', 'kayma'],
  },
  {
    id: 'esp',
    ad: 'ESP / ESC (Elektronik Denge)',
    renk: 'sari',
    aciliyet: 'YANIP SÖNERSE AKTİF · SABİTSE ARIZA',
    ozet: 'Kaygan zeminde yanıp sönmesi sistemin aracı yolda tutmak için devreye girdiğini gösterir (normal). Sabit yanıyorsa sistem kapatılmış veya arızalıdır.',
    neYapmali:
      'Yanıp sönerken gazı hafifçe kesip hızını azalt. Sabit yanıyorsa ESP düğmesinden yanlışlıkla kapatıp kapatmadığını kontrol et; hâlâ yanıyorsa servise git.',
    etiketler: ['esp', 'esc', 'kaygan', 'denge', 'patinaj'],
  },
  {
    id: 'lastik-basinc',
    ad: 'Lastik Basıncı Düşük (TPMS)',
    renk: 'sari',
    aciliyet: 'LASTİKLERİ KONTROL ET',
    ozet: 'Bir veya birden fazla lastikte hava basıncı düşmüş ya da lastik çivi/patlak nedeniyle hava kaçırıyor.',
    neYapmali:
      'Sert manevradan kaçınarak ilk akaryakıt istasyonunda 4 lastiğin basıncını kapı içindeki fabrika değerine göre kontrol et.',
    etiketler: ['lastik', 'basınç', 'tpms', 'patlak', 'hava'],
  },
  {
    id: 'dpf',
    ad: 'Dizel Partikül Filtresi (DPF)',
    renk: 'sari',
    aciliyet: 'FİLTRE DOLU · REJENERASYON',
    ozet: 'Özellikle kısa mesafe şehir içi kullanımda dizel egzoz partikül filtresi kurumla dolmuş.',
    neYapmali:
      'Kullanım kılavuzuna uygun olarak çevre yolunda sabit orta devirde (genellikle 2.000–2.500 devir, 15–20 dk) sürüş yaparak temizlenmesini sağla; sönmezse servise git.',
    etiketler: ['dpf', 'partikül', 'dizel', 'egzoz'],
  },
  {
    id: 'yakit-az',
    ad: 'Yakıt Seviyesi Düşük (Rezerv)',
    renk: 'sari',
    aciliyet: 'YAKIT AL',
    ozet: 'Depoda genellikle 50–80 km civarında yedek yakıt kalmıştır.',
    neYapmali:
      'Depo dibindeki tortuların yakıt pompasına ve enjektörlere zarar vermemesi için yakıtı tamamen bitirmeden ikmal yap.',
    etiketler: ['yakıt', 'benzin', 'mazot', 'depo'],
  },
  {
    id: 'kizdirma-bujisi',
    ad: 'Kızdırma Bujisi (Dizel Ön Isıtma)',
    renk: 'sari',
    aciliyet: 'SÖNMESİNİ BEKLE · SÜRÜŞTE ARIZA',
    ozet: 'Soğuk havalarda dizel motorun rahat çalışması için ön ısıtma yapıldığını gösterir.',
    neYapmali:
      'Kontağı açtığında ışık sönene kadar marşa basma. Eğer sürüş sırasında yanıp sönüyorsa motor/enjeksiyon arızası vardır — servise başvur.',
    etiketler: ['kızdırma bujisi', 'yay işareti', 'dizel', 'ısıtma'],
  },
  {
    id: 'direksiyon-eps',
    ad: 'Elektrikli Direksiyon (EPS)',
    renk: 'sari',
    aciliyet: 'DİREKSİYON SERTLEŞEBİLİR',
    ozet: 'Elektrik destekli direksiyon sisteminde arıza veya düşük voltaj tespit edildi.',
    neYapmali:
      'Direksiyon normale göre çok ağırlaşabilir. Güvenli bir yerde durup kontağı kapatıp yeniden aç; ışık sönmezse dikkatlice servise git.',
    etiketler: ['direksiyon', 'eps', 'hidrolik'],
  },
  {
    id: 'fren-balata',
    ad: 'Fren Balatası Aşınmış',
    renk: 'sari',
    aciliyet: 'BALATALARI DEĞİŞTİR',
    ozet: 'Fren balataları minimum kalınlık sınırına yaklaşmış.',
    neYapmali:
      'Fren disklerini çizip daha büyük masraf ve fren zayıflığı doğurmadan en kısa sürede balataları yenilet.',
    etiketler: ['balata', 'fren balatası'],
  },
  {
    id: 'cam-suyu',
    ad: 'Cam Yıkama Suyu Azaldı',
    renk: 'sari',
    aciliyet: 'SU TAMAMLA',
    ozet: 'Ön cam silecek suyu haznesi bitmek üzere.',
    neYapmali:
      'Yağışlı veya çamurlu yolda görüş kaybı yaşamamak için kışın antifrizli cam suyu ekle.',
    etiketler: ['cam suyu', 'silecek'],
  },

  // ========================
  // YEŞİL / MAVİ — BİLGİ
  // ========================
  {
    id: 'kisa-far',
    ad: 'Kısa Farlar Açık (Yeşil)',
    renk: 'bilgi',
    aciliyet: 'BİLGİ · NORMAL SÜRÜŞ',
    ozet: 'Yakını gösteren farların (kısa far) yandığını gösterir.',
    neYapmali:
      'Gece, tünel, yağışlı ve görüşün azaldığı havalarda yakılır. Normal bir bilgi göstergesidir.',
    etiketler: ['kısa far', 'yeşil', 'far'],
  },
  {
    id: 'uzun-far',
    ad: 'Uzun Farlar Açık (Mavi)',
    renk: 'bilgi',
    aciliyet: 'KARŞIDAN ARAÇ GELİNCE KAPAT',
    ozet: 'Uzağı gösteren farların (uzun far) açık olduğunu bildiren tek mavi göstergedir.',
    neYapmali:
      'Karşıdan araç gelirken, öndeki aracı takip ederken ve aydınlatması yeterli şehir içi yollarda göz kamaştırmamak için mutlaka kısaya indir (KTK m. 64).',
    etiketler: ['uzun far', 'mavi', 'far'],
  },
  {
    id: 'sis-fari',
    ad: 'Sis Farları Açık',
    renk: 'bilgi',
    aciliyet: 'AÇIK HAVADA YAKMAK YASAK',
    ozet: 'Ön (yeşil) veya arka (sarı/turuncu) sis lambalarının açık olduğunu bildirir.',
    neYapmali:
      'Yalnızca sis, kar ve şiddetli yağmurda kullan. Açık havada sis farı yakmak KTK m. 64 gereği yasaktır (para cezası + 15 ceza puanı).',
    etiketler: ['sis farı', 'sis', 'ceza'],
  },
  {
    id: 'hiz-sabitleyici',
    ad: 'Hız Sabitleyici (Cruise Control)',
    renk: 'bilgi',
    aciliyet: 'SİSTEM AKTİF',
    ozet: 'Aracın ayarladığın hızı otomatik koruduğunu gösterir.',
    neYapmali:
      'Frene veya debriyaja dokunduğunda sistem anında devreden çıkar. Yağışlı ve kaygan yollarda kullanılması önerilmez.',
    etiketler: ['cruise control', 'hız sabitleyici', 'yeşil'],
  },
];
