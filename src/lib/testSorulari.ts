export interface TestSorusu {
  id: string;
  kategori: 'Kavşak' | 'Acil Durum' | 'Yaya' | 'Işıklar' | 'Levha & Park' | 'Yol & Hız';
  soru: string;
  secenekler: string[];
  dogruIndeks: number;
  ktk: string;
  aciklama: string;
}

export const TEST_SORULARI: TestSorusu[] = [
  {
    id: 's1',
    kategori: 'Kavşak',
    soru: 'Dönel kavşağa (göbeğe) girmek üzeresin. Tam o anda SOLUNDAN, göbeğin içinde dönmekte olan bir araç geliyor. İlk geçiş hakkı kimindir?',
    secenekler: [
      'Sağda olduğum için benim',
      'Göbek (ada) içinde dönmekte olan aracın',
      'Hangimiz daha hızlıysa onun',
      'Kornayı ilk çalanın',
    ],
    dogruIndeks: 1,
    ktk: 'KTK Madde 57/b-6',
    aciklama:
      'Dönel kavşaklarda “sağdaki geçer” kuralı geçerli DEĞİLDİR! Kanuna göre dönel kavşağa gelen sürücüler, göbek içinde dönmekte olan araçlara (sollarından gelseler bile) her zaman yol vermek zorundadır.',
  },
  {
    id: 's2',
    kategori: 'Kavşak',
    soru: 'Levha ve ışık olmayan (kontrolsüz) 4 yolda otomobilin SAĞINDAN lastik tekerlekli traktör geliyor. İkisi de düz gidiyor. Kim önce geçer?',
    secenekler: [
      'Sağdan geldiği için traktör',
      'Otomobil (traktör diğer motorlu araçlara yol verir)',
      'Ağır olduğu için traktör',
      'İkisi de durur, biri el işareti yapar',
    ],
    dogruIndeks: 1,
    ktk: 'KTY Madde 109',
    aciklama:
      'Kontrolsüz kavşaklarda lastik tekerlekli traktörler ve iş makineleri — sağdan gelseler bile — diğer standart motorlu araçlara (otomobil, motosiklet, kamyonet vb.) yol vermek zorundadır.',
  },
  {
    id: 's3',
    kategori: 'Acil Durum',
    soru: '3 şeritli yoğun trafikte arkadan sirenli ambulans geliyor. ORTA şeritteysen fermuar sistemine göre nereye yanaşmalısın?',
    secenekler: [
      'Sola yanaşırım',
      'Sağa yanaşırım (koridor sol ile orta şerit arasında açılır)',
      'Olduğum şeritte dururum',
      'Dörtlüleri yakıp gaza basarım',
    ],
    dogruIndeks: 1,
    ktk: 'KTK Madde 71 · Fermuar Sistemi',
    aciklama:
      '3 veya daha fazla şeritli yollarda sadece EN SOL şerittekiler sola yanaşır; ORTA ve SAĞ şeritteki tüm araçlar SAĞA yanaşır. Böylece sol ile orta şerit arasında kesintisiz bir yaşam koridoru açılır.',
  },
  {
    id: 's4',
    kategori: 'Acil Durum',
    soru: 'Görev halinde siren ve tepe lambaları açık bir İTFAİYE ile bir POLİS aracı ve bir AMBULANS kavşakta karşılaşırsa geçiş sırası nasıl olur?',
    secenekler: [
      'Polis → Ambulans → İtfaiye',
      'Ambulans → İtfaiye → Polis',
      'İtfaiye → Ambulans → Polis',
      'Sağdan gelen ilk geçer',
    ],
    dogruIndeks: 1,
    ktk: 'KTK Madde 71 (CİPS)',
    aciklama:
      'Geçiş üstünlüğü sırası (CİPS): 1. Cankurtaran (Ambulans), 2. İtfaiye, 3. Polis/Jandarma, 4. Trafik görevli araçları, 5. AFAD. Şart: Görev halinde ve sesli+ışıklı uyarı açık olmalıdır.',
  },
  {
    id: 's5',
    kategori: 'Işıklar',
    soru: 'Kavşakta fasılalı (aralıklı) yanıp sönen SARI ışık ile yanıp sönen KIRMIZI ışık arasındaki fark nedir?',
    secenekler: [
      'İkisi de aynı, dikkatli geçilir',
      'Yanıp sönen sarı = Yol Ver (yavaşla, kontrol et); yanıp sönen kırmızı = DUR (mutlak tam duruş yap)',
      'Yanıp sönen kırmızıda yol kapanmıştır, sabahı beklersin',
      'Yanıp sönen sarıda mutlaka durmak zorundasın',
    ],
    dogruIndeks: 1,
    ktk: 'KTY Madde 26',
    aciklama:
      'Fasılalı sarı ışık “Yol Ver” levhasıyla eşdeğerdir: yavaşlayıp kontrol ederek geçersin. Fasılalı kırmızı ışık ise “DUR” levhasıyla eşdeğerdir: tekerleklerin tamamen durmalı, yolu kontrol edip sonra geçmelisin.',
  },
  {
    id: 's6',
    kategori: 'Yaya',
    soru: 'Sağa dönüyorsun. Girdiğin sokakta yaya geçidi çizgisi veya levhası yok ama bir yaya karşıdan karşıya geçiyor. Ne yapmalısın?',
    secenekler: [
      'Çizgi olmadığı için öncelik benimdir, kornayla uyarırım',
      'Durarak yayaya ilk geçiş hakkını vermek zorundayım',
      'Sadece yaşlı veya çocuksa dururum',
      'Yaya geçidi yoksa sadece yavaşlamam yeterlidir',
    ],
    dogruIndeks: 1,
    ktk: 'KTK Madde 53 & 74',
    aciklama:
      'Yaya hakları sadece çizgili geçitlerle sınırlı değildir! Sağa veya sola dönüş yapan sürücüler, girdikleri yolun kavşak ağzında karşıya geçen veya geçmek üzere olan yayalara — çizgi olmasa bile — durarak yol vermek zorundadır.',
  },
  {
    id: 's7',
    kategori: 'Işıklar',
    soru: 'Kavşakta trafik lambası YEŞİL yanıyor ama kavşak ortasındaki trafik polisi yüzü sana dönük ve kollarını yana açmış duruyor. Ne yaparsın?',
    secenekler: [
      'Yeşil yandığı için geçerim',
      'DURURUM (Polis talimatı ışığın üstündedir ve ön/arka cephe kapalıdır)',
      'Yavaşlayarak dikkatlice geçerim',
      'Sadece sağa dönebilirim',
    ],
    dogruIndeks: 1,
    ktk: 'KTK Madde 47 & KTY Madde 25',
    aciklama:
      'Trafikte en üst otorite trafik polisidir — ışıkları geçersiz kılar! Polisin kolları yana açıkken yalnızca omuz istikametindekiler geçebilir; polisin ön (yüz) ve arka (sırt) tarafındakiler durmak zorundadır.',
  },
  {
    id: 's8',
    kategori: 'Kavşak',
    soru: 'Kontrolsüz 4 kollu kavşağa dört otomobil tam aynı anda geldi ve hepsi düz gidecek. Hepsinin sağında araç var. Kilitlenme nasıl çözülür?',
    secenekler: [
      'En büyük motor hacimli araç geçer',
      'Kuzeyden gelen araç kanunen önceliklidir',
      'Bir sürücü göz teması ve el işaretiyle diğerine yol verir; ardından sağdaki araç kuralı zincirleme çalışır',
      'Dörtlüleri ilk yakan geçer',
    ],
    dogruIndeks: 2,
    ktk: 'KTK Madde 57 + Trafik Nezaketi',
    aciklama:
      'Dört aracın tam aynı anda gelmesi mekanik bir döngü oluşturur. Bir sürücünün nezaketle yol vermesiyle ilk araç geçer, o anda solundaki aracın sağı boşalır ve standart sağdaki araç kuralı hemen devreye girer.',
  },
  {
    id: 's9',
    kategori: 'Acil Durum',
    soru: 'Kırmızı ışıkta en önde beklerken arkadan sirenli ambulans geldi. Kontrollü şekilde dur çizgisini 1-2 m aşıp yol açtın ve EDS ceza yazdı. Ne yapabilirsin?',
    secenekler: [
      'Hiçbir şey yapılmaz, mutlaka ödenir',
      'Tebliğden itibaren 15 gün içinde Sulh Ceza Hakimliği’ne (UYAP’tan online) “Zorunluluk Hali” itirazıyla iptal ettirilebilir',
      'Ambulans şoförüne rücu edilir',
      'Sadece 3 gün içinde itiraz hakkı vardır',
    ],
    dogruIndeks: 1,
    ktk: 'KTK Madde 47 & Kabahatler Kanunu',
    aciklama:
      'Kırmızı ışıkta ambulansa güvenli yer açmak için kontrollü hareket etmek zorunluluk halidir. Otomatik EDS cezası gelirse 15 gün içinde e-Devlet/UYAP üzerinden Sulh Ceza Hakimliği’ne kamera kaydı inceleme talebiyle itiraz edilip iptal ettirilir.',
  },
  {
    id: 's10',
    kategori: 'Yol & Hız',
    soru: 'İki yönlü yolda ortada yan yana iki çizgi var: SENİN şeridine yakın olan DEVAMLI, karşı tarafa yakın olan KESİKLİ. Sollama yapabilir misin?',
    secenekler: [
      'Evet, yanında kesikli çizgi olduğu için serbest',
      'Hayır, bana yakın olan çizgi devamlı olduğu için sollama kesinlikle yasak',
      'Sadece gündüz serbest',
      'Sadece traktörü sollayabilirim',
    ],
    dogruIndeks: 1,
    ktk: 'KTY Yatay İşaretlemeler',
    aciklama:
      'Yan yana çizgilerde kural tek cümledir: “Aracına EN YAKIN olan çizgiye uy!” Sana yakın olan devamlı (düz) çizgiyse senin yönünde görüş kapalıdır ve sollama yasaktır.',
  },
  {
    id: 's11',
    kategori: 'Levha & Park',
    soru: 'Mavi zemin üzerinde TEK kırmızı çapraz çizgili “Park Etmek Yasaktır (P-1)” levhasının altında 2 dakika yolcu indirebilir misin?',
    secenekler: [
      'Hayır, 1 saniye bile durulamaz',
      'Evet, 5 dakikayı geçmeyen yolcu indirme-bindirme “duraklama” sayılır ve tek çizgili levhada serbesttir',
      'Sadece dörtlü yakarsam serbest',
      'Sadece ticari taksilere serbest',
    ],
    dogruIndeks: 1,
    ktk: 'KTK Madde 60 & 61',
    aciklama:
      'Tek kırmızı çizgi (P-1) yalnızca 5 dakikayı aşan park etmeyi yasaklar; kısa süreli duraklama serbesttir. Ancak kırmızı çarpı (X / P-2) varsa duraklama da kesinlikle yasaktır!',
  },
  {
    id: 's12',
    kategori: 'Levha & Park',
    soru: 'Yerleşim yeri içinde otobüs durağı levhasına ve trafik işaret levhalarına en az kaç metre mesafede park/duraklama yasaktır?',
    secenekler: ['5 metre', '10 metre', '15 metre', '25 metre'],
    dogruIndeks: 2,
    ktk: 'KTK Madde 60 & 61',
    aciklama:
      'Yerleşim içinde durak levhalarına (her iki yönden) ve trafik işaret levhalarına (yaklaşım yönünde) 15 metre; kavşaklara, yangın musluklarına ve kamu girişlerine ise 5 metre mesafede yasaktır.',
  },
  {
    id: 's13',
    kategori: 'Yol & Hız',
    soru: 'Türkiye’de otomobiller (M1) için aksine levha yoksa bölünmüş yolda ve KGM otoyolunda azami hız sınırı kaç km/s’tir?',
    secenekler: [
      'Bölünmüş: 90 · Otoyol: 120',
      'Bölünmüş: 110 · Otoyol (KGM): 130 (YİD otoyollar: 140)',
      'Bölünmüş: 100 · Otoyol: 120',
      'Bölünmüş: 120 · Otoyol: 150',
    ],
    dogruIndeks: 1,
    ktk: 'KGM Güncel Hız Sınırları',
    aciklama:
      'Otomobiller için güncel sınırlar: Yerleşim içi 50, şehirlerarası çift yönlü 90, bölünmüş yol 110, KGM otoyolları 130, Yap-İşlet-Devret (YİD) otoyolları 140 km/s’tir.',
  },
  {
    id: 's14',
    kategori: 'Yol & Hız',
    soru: '100 km/s hızla kuru yolda giderken öndeki araçla aranda en az kaç metre takip mesafesi bırakmalısın?',
    secenekler: ['25 metre', '50 metre (hızın yarısı / 2 saniye kuralı)', '75 metre', '100 metre'],
    dogruIndeks: 1,
    ktk: 'KTK Madde 56',
    aciklama:
      'Takip mesafesi en az kilometre cinsinden hızının yarısı kadar metre (100 / 2 = 50 m) yani 2 saniyede gidilen mesafe olmalıdır. Yağışlı ve kaygan yolda bu mesafe artırılmalıdır.',
  },
  {
    id: 's15',
    kategori: 'Kavşak',
    soru: 'Trafik levhasında Mavi kare içinde yukarı BEYAZ ok ve aşağı KIRMIZI ok (B-40) görüyorsun. Daralan yolda geçiş önceliği kimindir?',
    secenekler: [
      'Karşıdan gelenin',
      'Benim (Mavi kare = öncelik sende; Kırmızı daire = sen yol ver)',
      'Ağır vasıtanın',
      'Önce selektör yapanın',
    ],
    dogruIndeks: 1,
    ktk: 'KGM B-40 & TT-3',
    aciklama:
      'En kolay hatırlama yöntemi: Mavi kare bilgi levhası (B-40) geçiş önceliğinin SENDE olduğunu (beyaz ok), kırmızı yuvarlak tanzim levhası (TT-3) ise karşıdan gelene YOL VERMEN gerektiğini (kırmızı ok) gösterir.',
  },
  {
    id: 's16',
    kategori: 'Levha & Park',
    soru: 'Hatalı park ettiğin aracın çekiciye yüklenirken, çekici henüz hareket etmeden olay yerine geldin. Hukuken ne yapılması gerekir?',
    secenekler: [
      'Çekici yine de aracı otoparka götürmek zorundadır',
      'Araç indirilir; yalnızca park idari para cezası yazılır, çekici ve otopark ücreti alınmaz',
      'Hem çekici ücreti hem otopark ücreti nakit ödenir',
      'Hiçbir ceza yazılmaz',
    ],
    dogruIndeks: 1,
    ktk: 'KTK Madde 61 & Uygulama Yönetmeliği',
    aciklama:
      'Çekici aracı yükleyip hareket etmeden önce sürücü gelirse araç çekiciden indirilmek zorundadır. Sürücüye yalnızca hatalı park cezası yazılır; çekici veya otopark bedeli tahsil edilemez.',
  },
  {
    id: 's17',
    kategori: 'Yol & Hız',
    soru: 'Haksız olduğunu düşündüğün bir trafik cezasını %25 indirimden yararlanmak için 15 gün içinde ödedin. Bu durum itiraz hakkını yok eder mi?',
    secenekler: [
      'Evet, ödersen suçu kabul etmiş sayılırsın',
      'Hayır! Kabahatler Kanunu m. 17 gereği indirimli ödeyip yine 15 gün içinde Sulh Ceza’ya itiraz edebilir, kazanırsan paranı geri alırsın',
      'Sadece yarısına itiraz edebilirsin',
      'İtiraz süresi 3 güne düşer',
    ],
    dogruIndeks: 1,
    ktk: 'Kabahatler Kanunu Madde 17',
    aciklama:
      'Cezayı tebliğden itibaren 30 gün içinde %25 indirimle ödemek, 15 günlük yasal itiraz hakkını ortadan kaldırmaz. Sulh Ceza Hakimliği cezayı iptal ederse ödediğin tutarı vergi dairesinden geri alırsın.',
  },
  {
    id: 's18',
    kategori: 'Yol & Hız',
    soru: '2026 güncel KTK Madde 51 düzenlemesine göre yerleşim yeri içinde (50 km/s) ve yerleşim yeri dışında (110 km/s) hız cezası kaç km/s aşımla başlar?',
    secenekler: [
      'Her yerde eski %10 oranıyla',
      'Yerleşim içinde 6 km/s, yerleşim dışında 11 km/s aşım ile başlar',
      'Her yerde 1 km/s aşımla başlar',
      'Her yerde 20 km/s aşımla başlar',
    ],
    dogruIndeks: 1,
    ktk: 'KTK Madde 51 (7574 Sayılı Kanun)',
    aciklama:
      '7574 sayılı Kanun ile eski %10–%30–%50 yüzde sistemi kaldırıldı; doğrudan aşılan km/s bazlı 9 kademeli sisteme geçildi. Yerleşim içinde 6 km/s, yerleşim dışında 11 km/s aşımdan itibaren 2.000 TL’den başlayan kademeler uygulanır.',
  },
  {
    id: 's19',
    kategori: 'Kavşak',
    soru: 'Eğimli (dik yokuşlu) dar bir yolda iki otomobil karşılaştı ve yan yana geçmeleri zor. Hangisi yol vermek zorundadır?',
    secenekler: [
      'Yokuş çıkan araç',
      'Yokuş İNEN araç (çıkana yol verir, gerekirse geri gider)',
      'Daha yeni model olan araç',
      'Selektörü ilk yakan geçer',
    ],
    dogruIndeks: 1,
    ktk: 'KTY Madde 106/b',
    aciklama:
      'Karayolları Trafik Yönetmeliği Madde 106/b gereği eğimli dar yolda yokuş İNEN araç, yokuş ÇIKAN araca yol vermek (sığınma cebine veya sağa yanaşmak, gerekirse geri gitmek) zorundadır.',
  },
  {
    id: 's20',
    kategori: 'Yol & Hız',
    soru: 'Şerit değiştirirken sol sinyalini yaktın. Bu durum yan şeritteki aracın sana yol vermesini zorunlu kılar mı?',
    secenekler: [
      'Evet, sinyal yaktığım için öncelik benimdir',
      'Hayır! Sinyal sadece niyet bildirir; ayna ve omuz bakışıyla şeridin boş olduğunu görüp trafiği tehlikeye atmadan geçebilirsin',
      'Sadece şehir içinde öncelik verir',
      'Sadece sağ şeritten sola geçerken öncelik verir',
    ],
    dogruIndeks: 1,
    ktk: 'KTK Madde 53',
    aciklama:
      'Sinyal vermek geçiş üstünlüğü doğurmaz; diğer sürücülere yalnızca niyetini bildirir. Şerit değiştirme, ayna + sinyal + kör nokta (omuz bakışı) kontrolü yapılarak uygun boşlukta gerçekleştirilir.',
  },
];
