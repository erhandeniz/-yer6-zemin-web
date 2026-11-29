import type { CalcMode } from "@/lib/costEngine";

/**
 * YER6 HESAP MERKEZİ — araç tanımları
 *
 * Her araç, mevcut `costEngine` motorunu kullanır (yeni bir hesap mantığı
 * yazılmaz). Buradaki veri yalnızca sayfanın metnini, SEO alanlarını ve
 * girdi etiketlerini tanımlar.
 *
 * İLKE: Bu araçlar YAKLAŞIK ÖN DEĞERLENDİRME üretir. Zemin etüdü olmadan
 * kesin metraj veya kesin fiyat iddia edilmez; her sayfada bu uyarı görünür.
 */

export type CalculatorTool = {
  /** URL: /hesaplama/<slug>/ */
  slug: string;
  mode: CalcMode;
  /** Sayfa H1 */
  h1: string;
  /** <title> */
  seoTitle: string;
  metaDescription: string;
  /** H1 altındaki doğrudan cevap (50-100 kelime) */
  directAnswer: string;
  /** Girdi etiketleri — motorun count/depth/diameter alanlarına karşılık gelir */
  labels: {
    count: string;
    depth: string;
    diameter: string;
    countHelp: string;
    depthHelp: string;
    diameterHelp: string;
  };
  /** Varsayılan değerler (gerçekçi bir örnek proje) */
  defaults: { count: number; depth: number; diameter: number };
  /** Hesaplama mantığının açıklaması */
  methodology: string[];
  /** Maliyeti değiştiren faktörler */
  costFactors: string[];
  /** Aracın kapsamadığı, mühendislik gerektiren konular */
  limitations: string[];
  faq: { question: string; answer: string }[];
  /** İlgili hizmet slug'ları (/services/...) */
  relatedServices: string[];
  /** İlgili bilgi merkezi makaleleri (/knowledge/...) */
  relatedArticles: string[];
  /** Yandex & Google için hedef kelimeler */
  keywords: string[];
};

export const CALCULATOR_TOOLS: CalculatorTool[] = [
  {
    slug: "jet-grout-maliyet-hesaplama",
    mode: "jet-grout",
    h1: "Jet Grout Hesaplama ve Metraj Maliyeti 2026",
    seoTitle: "Jet Grout Metraj ve Maliyet Hesaplama 2026 | YER6",
    metaDescription:
      "Ücretsiz jet grout hesaplama aracı: kolon çapı, boyu ve adedine göre metraj, çimento tonajı, makine günü ve 2026 yaklaşık metre maliyetini anında görün.",
    keywords: [
      "jet grout hesaplama",
      "jet grout maliyet hesaplama",
      "jet grout metre fiyatı hesaplama",
      "jet grout metraj hesabı 2026",
      "jet grout çimento hesabı",
      "zemin iyileştirme jet grout hesaplama"
    ],
    directAnswer:
      "Jet grout maliyeti; toplam kolon metresi, kolon çapı, çimento dozajı, zemin türü ve saha koşullarına göre değişir. Bu araç kolon çapı, boyu ve adedini kullanarak toplam imalat metresini, teorik kolon hacmini, çimento tüketimini, tahmini makine gününü ve düşük–olası–yüksek bandında ön maliyeti hesaplar. Sonuç yaklaşık bir ön değerlendirmedir; kesin metraj ve fiyat, zemin etüdü ve projelendirme sonrası belirlenir.",
    labels: {
      count: "Kolon adedi",
      depth: "Kolon boyu (m)",
      diameter: "Kolon çapı (cm)",
      countHelp: "Projede teşkil edilecek toplam jet grout kolonu sayısı.",
      depthHelp: "Bir kolonun ıslah (enjeksiyon) boyu. Delgi boyu daha uzun olabilir.",
      diameterHelp: "Hedeflenen kolon çapı. Zemin türü ve enjeksiyon parametrelerine bağlıdır."
    },
    defaults: { count: 250, depth: 12, diameter: 60 },
    methodology: [
      "Toplam imalat metresi = kolon adedi × kolon boyu",
      "Teorik kolon hacmi = π × (çap/2)² × boy × kolon adedi",
      "Çimento tüketimi, kolon hacmi ve zemin türüne göre dozaj katsayısıyla hesaplanır",
      "Makine günü = toplam metre ÷ günlük üretim kapasitesi (zemin zorluğuna göre düzeltilir)",
      "Mazot tüketimi metre başına ortalama sarfiyattan türetilir",
      "Malzeme kalemleri güncel fiyat kataloğu ve canlı döviz kuruyla güncellenir",
      "Sonuç; malzeme, işçilik, makine, yakıt ve mobilizasyon toplamına genel gider ve kâr eklenerek bulunur"
    ],
    costFactors: [
      "Zemin türü: kohezyonlu zeminlerde aynı çapa ulaşmak daha yüksek enerji ve dozaj gerektirir",
      "Çimento dozajı ve su/çimento oranı",
      "Kolon çapı: hacim çapın karesiyle arttığı için maliyeti en hızlı değiştiren parametredir",
      "Yeraltı suyu ve delgi zorluğu",
      "Saha erişimi ve çalışma alanı genişliği",
      "Mobilizasyon mesafesi",
      "Deneme kolonu ve kalite kontrol testlerinin kapsamı",
      "Çalışma vardiyası ve saha sezonu"
    ],
    limitations: [
      "Kolon çapı zemin etüdü ve deneme kolonu ile doğrulanmadan kesinleşmez",
      "Sıvılaşma azaltımı hedefleniyorsa kolon aralığı ayrı bir analizle belirlenir",
      "Su geçirimsizlik gerekiyorsa bindirme oranı ve perde geometrisi ayrı hesaplanır",
      "Mevcut yapı altında çalışma, imalat sırası ve izleme planı gerektirir"
    ],
    faq: [
      {
        question: "Jet grout metre fiyatı ne kadar?",
        answer:
          "Tek bir metre fiyatı yoktur. Fiyat; kolon çapı, çimento dozajı, zemin türü, toplam metraj, saha erişimi ve test kapsamına göre değişir. Bu araç, girdiğiniz değerlere göre düşük–olası–yüksek bandında bir ön aralık üretir."
      },
      {
        question: "Hesap sonucu kesin fiyat mıdır?",
        answer:
          "Hayır. Ön değerlendirmedir. Kesin metraj ve fiyat; zemin etüdü, projelendirme ve saha keşfi sonrasında verilir. Aracın ürettiği aralık, teklif karşılaştırmasında büyüklük mertebesini görmek içindir."
      },
      {
        question: "Çimento tüketimi nasıl hesaplanıyor?",
        answer:
          "Teorik kolon hacmi hesaplanır ve zemin türüne bağlı dozaj katsayısıyla çarpılır. Gerçek tüketim; enjeksiyon basıncı, çekme hızı ve zeminin yıkanma davranışına göre bundan sapabilir."
      },
      {
        question: "Delgi boyu ile ıslah boyu farklı mı?",
        answer:
          "Evet. Kolon genellikle belirli bir derinlikten itibaren teşkil edilir; üstteki bölüm yalnızca delgi olabilir. Bu araçta girilen değer ıslah (enjeksiyon) boyudur."
      }
    ],
    relatedServices: ["jet-grout", "bina-alti-jet-grout", "zemin-iyilestirme"],
    relatedArticles: ["jet-grout-maliyeti", "jet-grout-nedir", "jet-grout-uygulama-asamalari"]
  },
  {
    slug: "fore-kazik-maliyet-hesaplama",
    mode: "fore-kazik",
    h1: "Fore Kazık Hesaplama ve Metraj Maliyeti 2026",
    seoTitle: "Fore Kazık Metraj ve Maliyet Hesaplama 2026 | YER6",
    metaDescription:
      "Ücretsiz fore kazık hesaplama aracı: çap, boy ve adede göre toplam delgi metresi, beton m³, donatı tonajı ve 2026 ön maliyet bandını anında hesaplayın.",
    keywords: [
      "fore kazık hesaplama",
      "fore kazık maliyet hesaplama",
      "fore kazık metre fiyatı hesaplama",
      "fore kazık metraj hesabı 2026",
      "fore kazık beton donatı hesabı",
      "derin temel fore kazık hesaplama"
    ],
    directAnswer:
      "Fore kazık maliyeti; kazık çapı, boyu, adedi, beton ve donatı miktarı ile delgi zorluğuna göre belirlenir. Bu araç girdiğiniz çap, boy ve adet değerlerinden toplam delgi metresini, beton hacmini, donatı tonajını, tahmini makine gününü ve düşük–olası–yüksek bandında ön maliyeti hesaplar. Sonuç yaklaşıktır; kesin metraj zemin etüdü ve statik proje ile netleşir.",
    labels: {
      count: "Kazık adedi",
      depth: "Kazık boyu (m)",
      diameter: "Kazık çapı (cm)",
      countHelp: "Projede imal edilecek toplam fore kazık sayısı.",
      depthHelp: "Ortalama kazık boyu. Sağlam tabakaya soket boyu dahildir.",
      diameterHelp: "Kazık çapı. Yaygın aralık 60–150 cm'dir."
    },
    defaults: { count: 120, depth: 18, diameter: 80 },
    methodology: [
      "Toplam delgi metresi = kazık adedi × kazık boyu",
      "Teorik beton hacmi = π × (çap/2)² × boy × adet",
      "Beton sarfiyatına saha koşuluna bağlı fire katsayısı eklenir (overbreak)",
      "Donatı tonajı, çapa bağlı ortalama kg/m değerinden türetilir",
      "Makine günü = toplam delgi ÷ günlük delgi kapasitesi (zemin/kaya durumuna göre düzeltilir)",
      "Malzeme fiyatları güncel katalog ve canlı döviz kuruyla güncellenir"
    ],
    costFactors: [
      "Kazık çapı: beton hacmi çapın karesiyle arttığı için en belirleyici parametredir",
      "Zemin/kaya durumu: kaya delgisi hızı düşürür, maliyeti yükseltir",
      "Muhafaza borusu ihtiyacı (göçmeye eğilimli zeminlerde)",
      "Yeraltı suyu ve tremie ile döküm gereksinimi",
      "Donatı kafesi ağırlığı ve ek detayları",
      "Beton sınıfı ve fire oranı",
      "Hafriyat ve spoil bertarafı",
      "Test kapsamı (PIT, CSL, statik yükleme)",
      "Saha erişimi ve mobilizasyon mesafesi"
    ],
    limitations: [
      "Kazık boyu ve çapı statik hesapla belirlenir; bu araç tasarım yapmaz",
      "Kazık aralığı ve grup etkisi hesaba dahil değildir",
      "İksa perdesi olarak çalışacak kazıklarda ankraj/kuşak maliyeti ayrıdır",
      "Kaya delgisi oranı bilinmiyorsa süre tahmini geniş bir bant taşır"
    ],
    faq: [
      {
        question: "Fore kazık metre fiyatı nasıl belirlenir?",
        answer:
          "Çap, boy, toplam metraj, beton sınıfı, donatı yoğunluğu, zemin/kaya durumu, muhafaza ihtiyacı ve test kapsamı birlikte değerlendirilir. Aynı çapta iki proje, zemin farkı nedeniyle belirgin biçimde farklı fiyatlanabilir."
      },
      {
        question: "Beton fire katsayısı nedir?",
        answer:
          "Delgi cidarındaki genişleme (overbreak) nedeniyle sahada teorik hacimden fazla beton harcanır. Bu fark fire katsayısıyla hesaba katılır; gevşek zeminlerde oran yükselir."
      },
      {
        question: "Donatı tonajı nasıl bulunuyor?",
        answer:
          "Kazık çapına bağlı ortalama donatı yoğunluğu (kg/m) ile toplam metre çarpılır. Kesin tonaj, statik projedeki kafes detayına göre belirlenir."
      },
      {
        question: "Kaya çıkarsa maliyet ne kadar artar?",
        answer:
          "Kaya delgisi günlük ilerlemeyi düşürür ve ekipman aşınmasını artırır. Etkisi kayanın dayanımına ve oranına bağlıdır; bu nedenle sahada kaya beklenen projelerde etüt kritik önemdedir."
      }
    ],
    relatedServices: ["fore-kazik", "cfa-kazik", "kazik-yukleme-testleri"],
    relatedArticles: ["fore-kazik-maliyeti", "fore-kazik-nedir", "kazik-yukleme-testi-turleri"]
  },
  {
    slug: "dsm-maliyet-hesaplama",
    mode: "dsm",
    h1: "DSM (Derin Zemin Karıştırma) Hesaplama ve Maliyeti 2026",
    seoTitle: "DSM Metraj ve Maliyet Hesaplama 2026 | YER6",
    metaDescription:
      "Ücretsiz DSM (Deep Soil Mixing) hesaplama aracı: kolon çapı, boyu ve adedine göre toplam metraj, bağlayıcı tüketimi, süre ve 2026 ön maliyet analizi yapın.",
    keywords: [
      "dsm hesaplama",
      "dsm yapan firmalar",
      "dsm firmaları",
      "dsm zemin iyileştirme firmaları",
      "deep soil mixing firmaları",
      "deep soil mixing birim fiyat",
      "dsm birim fiyat",
      "dsm metre fiyatı 2026",
      "dsm maliyet hesaplama",
      "deep soil mixing hesaplama",
      "deep soil mixing zemin iyileştirme",
      "dsm zemin iyileştirme",
      "dsm zemin iyileştirme hesaplama",
      "dsm metraj hesabı 2026"
    ],
    directAnswer:
      "Deep soil mixing (DSM) zemin iyileştirme ve 2026 DSM birim maliyeti; kolon çapı (Ø60–Ø100 cm), boyu, adedi ve çimento dozajına göre değişir. Fabrika, lojistik depo ve organize sanayi bölgelerinde (OSB) DSM, fore kazığa göre %40-50 daha ekonomik olup şantiyede hafriyat ve çamur atığı oluşturmaz. Bu interaktif araç girdiğiniz değerlerden toplam kolon metresini, teorik hacmi, çimento tüketimini, tahmini üretim süresini ve düşük–olası–yüksek bandında ön maliyeti hesaplar.",
    labels: {
      count: "Kolon adedi",
      depth: "Kolon boyu (m)",
      diameter: "Kolon çapı (cm)",
      countHelp: "Grid yerleşimine göre toplam DSM kolon sayısı.",
      depthHelp: "Karıştırma yapılacak ortalama derinlik.",
      diameterHelp: "Karıştırma başlığı çapı. Tipik aralık 60–120 cm'dir."
    },
    defaults: { count: 800, depth: 14, diameter: 80 },
    methodology: [
      "Toplam kolon metresi = kolon adedi × kolon boyu",
      "Teorik hacim = π × (çap/2)² × boy × adet",
      "Bağlayıcı tüketimi, hacim ve zemin türüne bağlı dozaj katsayısıyla hesaplanır",
      "Üretim süresi, DSM ekipmanının günlük metre kapasitesinden türetilir",
      "Fiyatlar güncel katalog ve canlı döviz kuruyla güncellenir"
    ],
    costFactors: [
      "Bağlayıcı dozajı (kg/m³) — maliyetin en büyük kalemi",
      "Zeminin doğal su muhtevası ve ıslak/kuru yöntem seçimi",
      "Hedef dayanım (UCS) seviyesi",
      "Kolon çapı ve grid aralığı (alan değiştirme oranı)",
      "Karıştırma enerjisi ve çekme hızı",
      "Saha büyüklüğü — geniş alanda birim maliyet düşer",
      "Deneme kolonu ve karot/UCS test kapsamı",
      "Mobilizasyon"
    ],
    limitations: [
      "Kolon aralığı ve alan değiştirme oranı tasarım hesabıyla belirlenir",
      "Hedef dayanım laboratuvar karışım tasarımı olmadan varsayılamaz",
      "Çok iri çakıl, blok veya sert kaya içeren zeminlerde DSM uygun olmayabilir",
      "Yük dağıtım tabakası (granüler yastık) maliyeti bu hesaba dahil değildir"
    ],
    faq: [
      {
        question: "DSM mi jet grout mu daha ekonomik?",
        answer:
          "Geniş alanlı platformlarda ve uygun zeminlerde DSM genellikle metre başına daha ekonomiktir. Dar alanda, mevcut yapı altında veya su kesme gerektiğinde jet grout öne çıkar. Karar zemin profiline ve hedefe göre verilir."
      },
      {
        question: "Bağlayıcı dozajı nasıl belirlenir?",
        answer:
          "Laboratuvar karışım tasarımıyla başlanır: saha zemininden alınan numunelerle dozaj-dayanım ilişkisi kurulur. Sahada deneme kolonu ile doğrulanır."
      },
      {
        question: "DSM kolon dayanımı ne olur?",
        answer:
          "Zemin türü, su muhtevası, bağlayıcı tipi/dozajı ve karıştırma enerjisine bağlıdır. Tek bir genel değer verilemez; hedef dayanım projede tanımlanır ve karot/UCS ile doğrulanır."
      }
    ],
    relatedServices: ["dsm", "zemin-iyilestirme"],
    relatedArticles: ["dsm-uygulama-ve-kalite-kontrol", "dsm-nedir", "jet-grout-ve-dsm-farki"]
  },
  {
    slug: "ankraj-maliyet-hesaplama",
    mode: "ankraj",
    h1: "Ankraj Hesaplama ve Metraj Maliyeti 2026",
    seoTitle: "Ankraj Metraj ve Maliyet Hesaplama 2026 | YER6",
    metaDescription:
      "Ücretsiz öngermeli ankraj hesaplama aracı: adet, boy ve çapa göre toplam delgi metresi, çelik halat metrajı, kök enjeksiyonu ve 2026 ön maliyet bandı.",
    keywords: [
      "ankraj hesaplama",
      "ankraj maliyet hesaplama",
      "öngermeli ankraj hesaplama",
      "iksa ankrajı hesaplama",
      "ankraj metre fiyatı 2026"
    ],
    directAnswer:
      "Ankraj maliyeti; ankraj adedi, serbest ve kök boyu, delgi çapı, halat sayısı ve test kapsamına göre belirlenir. Bu araç girdiğiniz değerlerden toplam delgi metresini, halat metrajını, enjeksiyon hacmini, tahmini süreyi ve düşük–olası–yüksek bandında ön maliyeti hesaplar. Ankraj boyları stabilite analiziyle belirlenir; bu araç tasarım yapmaz.",
    labels: {
      count: "Ankraj adedi",
      depth: "Ankraj toplam boyu (m)",
      diameter: "Delgi çapı (cm)",
      countHelp: "İksa projesinde öngörülen toplam ankraj sayısı (tüm kademeler).",
      depthHelp: "Serbest boy + kök boyu toplamı.",
      diameterHelp: "Ankraj delgi çapı. Yaygın aralık 13–20 cm'dir."
    },
    defaults: { count: 180, depth: 20, diameter: 15 },
    methodology: [
      "Toplam delgi metresi = ankraj adedi × ankraj boyu",
      "Enjeksiyon hacmi, delgi çapı ve kök boyundan türetilir",
      "Halat/çubuk metrajı toplam boy üzerinden hesaplanır",
      "Süre, ankraj ünitesinin günlük delgi kapasitesinden bulunur",
      "Germe ve test işçiliği ayrı kalem olarak eklenir",
      "Fiyatlar güncel katalog ve canlı döviz kuruyla güncellenir"
    ],
    costFactors: [
      "Ankraj kapasitesi (halat sayısı)",
      "Serbest ve kök boyu uzunlukları",
      "Delgi çapı ve zemin/kaya zorluğu",
      "Geçici mi kalıcı mı — kalıcı ankrajda korozyon koruması maliyeti artırır",
      "Kuşak kirişi tipi (çelik veya betonarme)",
      "Test adedi (uygunluk, kabul, sürünme)",
      "Kademeli kazı programı ve bekleme süreleri",
      "Komşu parsel izni ve erişim koşulları"
    ],
    limitations: [
      "Serbest ve kök boyu stabilite analiziyle belirlenir; araç tasarım yapmaz",
      "Kuşak kirişi ve perde maliyeti bu hesaba dahil değildir",
      "Komşu parsele ankraj izni alınamazsa alternatif sistem gerekir (payandalı iksa vb.)",
      "Deformasyon izleme maliyeti ayrı değerlendirilir"
    ],
    faq: [
      {
        question: "Ankraj boyu nasıl belirlenir?",
        answer:
          "Serbest boy kayma yüzeyinin arkasındaki sağlam bölgeye ulaşacak şekilde, kök boyu ise tasarım yükünü zemine aktaracak sürtünme direncine göre hesaplanır. İkisi de zemin etüdü ve stabilite analizine dayanır."
      },
      {
        question: "Geçici ve kalıcı ankraj maliyeti neden farklı?",
        answer:
          "Kalıcı ankrajlar yapı ömrü boyunca çalıştığı için çift korozyon koruması, özel kılıf detayları ve daha kapsamlı başlık kapatma gerektirir. Bu, birim maliyeti belirgin biçimde yükseltir."
      },
      {
        question: "Ankraj testi zorunlu mu?",
        answer:
          "Germe sırasında yapılan kabul testi standart uygulamadır ve ankrajın tasarım yükünü taşıdığının tek doğrudan kanıtıdır. Proje başında uygunluk testi de yapılır."
      }
    ],
    relatedServices: ["ankraj", "iksa-sistemleri", "zemin-civisi"],
    relatedArticles: ["ankraj-uygulama-asamalari", "ankraj-nedir", "iksa-sistemi-nasil-secilir"]
  },
  {
    slug: "mini-kazik-maliyet-hesaplama",
    mode: "mini-kazik",
    h1: "Mini Kazık (Mikro Kazık) Hesaplama ve Maliyeti 2026",
    seoTitle: "Mini Kazık Metraj ve Maliyet Hesaplama 2026 | YER6",
    metaDescription:
      "Ücretsiz mini kazık hesaplama aracı: çap, boy ve adede göre toplam delgi metresi, enjeksiyon hacmi, donatı metrajı ve 2026 ön bütçe bandını hesaplayın.",
    keywords: [
      "mini kazık hesaplama",
      "mini kazık maliyet hesaplama",
      "mikro kazık hesaplama",
      "temel güçlendirme hesaplama",
      "mini kazık metre fiyatı 2026"
    ],
    directAnswer:
      "Mini kazık maliyeti; kazık çapı, boyu, adedi, donatı tipi ve enjeksiyon yöntemine göre belirlenir. Bu araç girdiğiniz değerlerden toplam delgi metresini, enjeksiyon hacmini, donatı metrajını, tahmini süreyi ve düşük–olası–yüksek bandında ön maliyeti hesaplar. Mevcut yapı altında çalışmada erişim ve imalat sırası maliyeti belirgin biçimde etkiler.",
    labels: {
      count: "Kazık adedi",
      depth: "Kazık boyu (m)",
      diameter: "Delgi çapı (cm)",
      countHelp: "Temel güçlendirme planına göre toplam mini kazık sayısı.",
      depthHelp: "Sağlam tabakaya soket boyu dahil ortalama kazık boyu.",
      diameterHelp: "Delgi çapı. Yaygın aralık 9–30 cm'dir."
    },
    defaults: { count: 90, depth: 14, diameter: 15 },
    methodology: [
      "Toplam delgi metresi = kazık adedi × kazık boyu",
      "Enjeksiyon hacmi, delgi çapı ve boydan türetilir; enjeksiyon tipine göre artırılır",
      "Donatı metrajı toplam boy üzerinden hesaplanır",
      "Süre, kompakt ekipmanın günlük delgi kapasitesinden bulunur",
      "Kapalı/alçak tavanlı çalışmada verimlilik düşüşü dikkate alınır",
      "Fiyatlar güncel katalog ve canlı döviz kuruyla güncellenir"
    ],
    costFactors: [
      "Delgi çapı ve donatı kesiti (çelik boru veya nervürlü çubuk)",
      "Enjeksiyon tipi: basınçlı ve tekrarlı enjeksiyon maliyeti artırır ama kapasiteyi yükseltir",
      "Çalışma alanı: bodrum veya alçak tavan verimliliği düşürür",
      "Muhafaza borusu ihtiyacı",
      "Mevcut yapı içinde çalışma: koruma, temizlik ve iş güvenliği maliyeti",
      "Başlık kirişi veya plaka detayı",
      "Yükleme testi adedi",
      "Mobilizasyon ve ekipman indirme/çıkarma"
    ],
    limitations: [
      "Kazık kapasitesi hesapla belirlenir ve yükleme testiyle doğrulanır",
      "Başlık kirişi ve üstyapı bağlantı detayı bu hesaba dahil değildir",
      "Mevcut yapıda deformasyon izleme maliyeti ayrıdır",
      "Kaya veya blok içeren zeminlerde delgi süresi belirgin biçimde artabilir"
    ],
    faq: [
      {
        question: "Mini kazık fore kazıktan ucuz mu?",
        answer:
          "Metre başına daha düşük görünse de aynı yükü taşımak için çok daha fazla eleman gerekir. Mini kazık ekonomik alternatif değil; erişimin kısıtlı olduğu sahalar için teknik alternatiftir."
      },
      {
        question: "Bina altında çalışma maliyeti nasıl etkiler?",
        answer:
          "Alçak tavan, dar manevra, koruma önlemleri ve malzeme taşıma verimliliği düşürür. Aynı metraj açık sahaya göre daha uzun sürede tamamlanır."
      },
      {
        question: "Enjeksiyon tipi maliyeti ne kadar değiştirir?",
        answer:
          "Basınçlı ve tekrarlı (tüp à manchette) enjeksiyon, yerçekimi enjeksiyonuna göre daha fazla malzeme ve işçilik gerektirir; buna karşılık taşıma kapasitesini artırır. Karar tasarımla verilir."
      }
    ],
    relatedServices: ["mini-kazik", "bina-alti-jet-grout", "zemin-guclendirme"],
    relatedArticles: ["mini-kazik-nedir", "mini-kazik-mi-fore-kazik-mi", "temel-alti-zemin-guclendirme"]
  },
  {
    slug: "palplans-maliyet-hesaplama",
    mode: "palplans",
    h1: "Palplanş (Çelik İksa) Hesaplama ve m2 Maliyeti 2026",
    seoTitle: "Palplanş Metraj ve m² Maliyet Hesaplama 2026 | YER6",
    metaDescription:
      "Ücretsiz palplanş hesaplama aracı: profil adedi, boyu ve genişliğine göre toplam perde m² alanı, çelik tonajı, vibro çakım süresi ve 2026 ön m² maliyeti.",
    keywords: [
      "palplanş hesaplama",
      "palplanş maliyet hesaplama",
      "palplanş m2 fiyatı 2026",
      "çelik palplanş iksa hesaplama",
      "palplanş çakım fiyatları",
      "larssen palplanş hesabı"
    ],
    directAnswer:
      "Palplanş maliyeti; perde yüksekliği, toplam çevre metrajı, profil kesiti (Larssen/Arcelor), kiralık veya satılık seçimi ile vibro çakım zorluğuna göre değişir. Bu araç girdiğiniz değerlerden toplam palplanş m² alanını, çelik tonajını, tahmini vibro çakım süresini ve düşük–olası–yüksek bandında ön maliyeti hesaplar.",
    labels: {
      count: "Profil adedi",
      depth: "Profil boyu (m)",
      diameter: "Profil genişliği (cm)",
      countHelp: "Perde hattı boyunca çakılacak çelik palplanş eleman sayısı.",
      depthHelp: "Serbest kazı yüksekliği + zemine çakım soket boyu.",
      diameterHelp: "Palplanş profil modüler genişliği (tipik 60-80 cm)."
    },
    defaults: { count: 100, depth: 12, diameter: 60 },
    methodology: [
      "Toplam perde alanı (m²) = profil adedi × profil genişliği × boy",
      "Çelik tonajı, alan ve profil m² ağırlığından (~90 kg/m²) türetilir",
      "Çakım süresi, vibro hammer vinç günlük m² kapasitesinden bulunur",
      "Fiyatlar güncel çelik kataloğu ve canlı döviz kuruyla güncellenir"
    ],
    costFactors: [
      "Profil tipi (Larssen 603/604 vb.) ve çelik sınıfı",
      "Geçici mi kalıcı mı — geçici kullanımda kiralama ve çöküm bedeli düşer",
      "Zemin sertliği — çakım zorluğuna göre hidrolik pres ihtiyacı",
      "Kenetleme su tutucu gres / mastik uygulaması",
      "Saha erişimi ve mobilizasyon"
    ],
    limitations: [
      "Profil boyu ve kesiti yanal zemin basıncı ve stabilite analiziyle belirlenir",
      "Kuşak kirişi ve boru payanda maliyeti bu hesaba dahil değildir",
      "Çevre yapılara titreşim sınırı varsa titreşimsiz pres yöntemi seçilmelidir"
    ],
    faq: [
      {
        question: "Palplanş m2 fiyatı ne kadar?",
        answer:
          "Fiyat; profil tipi, çakılacak derinlik, zemin sertliği, geçici (kiralık) veya kalıcı kullanım durumuna göre değişir. Bu araç girdiğiniz metraja göre düşük–olası–yüksek bandında ön maliyet üretir."
      },
      {
        question: "Palplanş çakımı titreşim yapar mı?",
        answer:
          "Vibro çakıcı vinçler belirli bir frekansta titreşim üretir. Çevre yapılara çok yakın sahalarda titreşimsiz hidrolik presleme yöntemi tercih edilir."
      }
    ],
    relatedServices: ["palplans", "iksa-sistemleri", "diafram-duvar"],
    relatedArticles: ["iksa-sistemi-nasil-secilir", "kazi-destek-sistemleri-nedir"]
  },
  {
    slug: "cfa-kazik-maliyet-hesaplama",
    mode: "cfa-kazik",
    seoTitle: "CFA Kazık Metraj ve Maliyet Hesaplama 2026 | YER6",
    metaDescription:
      "Ücretsiz CFA kazık hesaplama aracı: Ø40-Ø120 cm çap, zemin overbreak, S4/S5 beton, donatı, pompa, makine günü ve CFA vs fore kazık kıyaslamasını görün.",
    h1: "CFA Kazık Metraj, Beton ve Maliyet Hesaplama 2026",
    directAnswer:
      "CFA kazık (sürekli burgulu kazık) metraj ve ön maliyeti; çap (Ø40–Ø120 cm), boy (6–32 m), zemin sınıfına bağlı %10–%25 beton overbreak'i, teorik çaptan hesaplanan donatı tonajı, zorunlu beton pompası ve çapa/boya göre değişen işçilik üzerinden hesaplanır. Aşağıda projeniz için aynı anda CFA ve Fore Kazık süre/maliyet kıyaslamasını görebilirsiniz.",
    keywords: [
      "cfa kazık hesaplama",
      "cfa kazık maliyet hesaplama",
      "cfa kazık maliyeti 2026",
      "cfa kazık beton hesabı",
      "cfa kazık metraj",
      "cfa vs fore kazık maliyet"
    ],
    defaults: { count: 100, depth: 15, diameter: 65 },
    labels: {
      diameter: "Kazık çapı (cm)",
      diameterHelp: "Standart CFA aralığı: Ø40 – Ø120 cm (en verimli aralık Ø60 – Ø100 cm)",
      depth: "Kazık boyu (m)",
      depthHelp: "Standart 18–22 m, Kelly uzatmayla 32 m'ye kadar (>32 m için Fore Kazık önerilir)",
      count: "Kazık adedi",
      countHelp: "Projedeki toplam CFA kazık sayısı (kesişen iksada primer + sekonder toplamı)"
    },
    methodology: [
      "Toplam delgi metrajı = kazık boyu × adet; beton döküm boyuna TS EN 1536 gereği +0,45 m baş kırımı ve taşma payı eklenir",
      "Gerçek beton hacmi = π × (çap/2)² × (boy + 0,45) × adet × zemin overbreak katsayısı (%10–%28; FHWA GEC-8)",
      "Donatı tonajı overbreak ile çarpılmaz; teorik tasarım çapından, kısmi boy / tam boy / kesişen (secant %50) oranına göre hesaplanır",
      "Zorunlu beton pompası, m³ bazlı bedel ile asgari günlük pompa kirasının büyük olanı alınarak eklenir (işveren teminli seçilirse hariç tutulur)",
      "CFA işçilik ve günlük hızı çapa, boya (>18 m Kelly uzatma), zemin sertliğine ve >14 m kafes vibratörü ihtiyacına göre kademeli ölçeklenir; hazır beton ve demir üstüne +%35 kâr bindirilmez"
    ],
    costFactors: [
      "Kazık çapı (Ø40–Ø120 cm) ve boyu (>18 m Kelly uzatma, >24 m ağır makine sınıfı)",
      "Zemin sertliği ve yeraltı suyu seviyesi (yumuşak/gevşek zeminde %15–%25 beton overbreak artışı; sert kayada CFA uygulanmaz)",
      "Beton reçetesi: EFFC/DFI ve TS EN 1536 gereği C30/37 S4/S5 (180–220 mm slump), Dmax ≤ 16 mm ve priz geciktirici farkı",
      "Kesişen (Secant) CFA iksada primer kazıkların donatısız plastik betonla yapılması",
      "Toplam metraj ve mobilizasyon amortismanı (400 m altı işlerde mobilizasyon ve sabit pompa metreye yüksek yansır)"
    ],
    limitations: [
      "Fiyatlar KDV hariç (%20 KDV ayrı satırda gösterilir) ön bütçe bandıdır; kesin fiyat zemin etüdü ve statik projeyle belirlenir",
      "Kazık başı kırımı, pasa/hafriyat saha dışı döküm nakliyesi, PIT/statik yükleme testleri ve çalışma platformu (grobeton/stabilize) hariçtir",
      "Sert kaya (qu > 15–25 MPa), iri bloklu zemin, >32 m derinlik veya >24 m tam boy ağır deprem kafesinde CFA uygulanmaz — Rotary Fore Kazık zorunludur",
      "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı 15.140 poz serisi resmi Fore Kazık pozlarıdır; CFA için ayrıca özel birim fiyat analizi uygulanır"
    ],
    faq: [
      {
        question: "CFA kazık metre fiyatı 2026 yılında ne kadardır?",
        answer:
          "2026 yılında sadece CFA delgi ve uygulama işçiliği çapa, boya ve zemin sertliğine bağlı olarak yaklaşık 500–1.500 ₺/m (mobilizasyon hariç) bandında değişir. Beton, zorunlu pompa ve donatı dahil malzemeli bütçe ise Ø50–Ø65 cm temel kazıklarında ~2.000–4.200 ₺/m, Ø80–Ø100 cm deprem/iksa kazıklarında ~5.400–9.200 ₺/m + KDV aralığında şekillenebilir."
      },
      {
        question: "CFA kazık gerçekten fore kazıktan ucuz mu?",
        answer:
          "Uygun alüvyon, kil ve yüksek yeraltı sulu kum zeminlerde CFA işçiliği muhafaza borusu ve bentonit çamuru gerektirmediği için fore kazıktan ~%15–25 daha ekonomik ve 2–2,5 kat daha hızlıdır. Ancak büyük çaplarda bütçenin %75+ payı beton ve demir olduğu için toplam malzemeli fark %3–10 bandında kalabilir; asıl büyük tasarruf 15–25 iş günü süre kazancından ve bentonit bertarafının olmamasından gelir."
      },
      {
        question: "CFA kazıkta neden beton pompası zorunludur?",
        answer:
          "CFA kazıkta taze S4/S5 beton, içi boş helezon burgunun merkez şaftından pozitif basınçla (1–3 bar) kuyu tabanına basılır. Bu nedenle şantiyede çalışma boyunca sabit veya mobil beton pompası zorunludur; işveren pompayı kendi temin ederse hesaplayıcıda 'İşveren Teminli' seçeneğiyle pompa kalemi düşülebilir."
      },
      {
        question: "CFA kazık sert kayada veya çok derin projelerde yapılabilir mi?",
        answer:
          "Hayır. Sert kaya, iri bloklu zeminler, 32 metreden derin kazıklar ve 24 metreyi aşan yoğun tam boy deprem donatıları CFA sınırını aşar. Hesaplayıcı bu değerler girildiğinde otomatik kırmızı uyarı vererek Rotary Fore Kazık önerir."
      },
      {
        question: "Kesişen (Secant) CFA iksa duvarında plastik beton nasıl hesaplanır?",
        answer:
          "Kesişen CFA iksa duvarında her iki kazıktan biri donatısız, çimento-bentonit esaslı düşük dayanımlı plastik betonla (primer), diğeri tam donatılı C30/37 betonla (sekonder) imal edilir. Hesaplayıcı 'Kesişen CFA + Plastik Beton' seçildiğinde demiri yalnızca sekonder kazıklara (%50) uygular."
      }
    ],
    relatedServices: ["cfa-kazik", "fore-kazik", "iksa-sistemleri"],
    relatedArticles: [
      "cfa-kazik-maliyeti",
      "cfa-kazik-ve-fore-kazik-farki",
      "cfa-kazik-nedir",
      "kesisen-cfa-kazik-iksa-duvari"
    ]
  }
];

export function getCalculatorTool(slug: string): CalculatorTool | undefined {
  const targetSlug = slug === "pamplas-maliyet-hesaplama" ? "palplans-maliyet-hesaplama" : slug;
  return CALCULATOR_TOOLS.find((tool) => tool.slug === targetSlug);
}

/**
 * Hizmet sayfası → uygun hesaplama aracı eşlemesi.
 * Eşleşme yoksa hizmet sayfasında kart gösterilmez (zorlama yapılmaz).
 */
const SERVICE_TO_TOOL: Record<string, string> = {
  "jet-grout": "jet-grout-maliyet-hesaplama",
  "bina-alti-jet-grout": "jet-grout-maliyet-hesaplama",
  "fore-kazik": "fore-kazik-maliyet-hesaplama",
  "cfa-kazik": "cfa-kazik-maliyet-hesaplama",
  dsm: "dsm-maliyet-hesaplama",
  "deep-soil-mixing": "dsm-maliyet-hesaplama",
  ankraj: "ankraj-maliyet-hesaplama",
  "iksa-sistemleri": "ankraj-maliyet-hesaplama",
  palplans: "palplans-maliyet-hesaplama",
  pamplas: "palplans-maliyet-hesaplama",
  "zemin-iyilestirme": "jet-grout-maliyet-hesaplama",
  "zemin-guclendirme": "jet-grout-maliyet-hesaplama",
  "tas-kolon": "dsm-maliyet-hesaplama",
  "mini-kazik": "mini-kazik-maliyet-hesaplama",
  "diafram-duvar": "ankraj-maliyet-hesaplama",
  "zemin-civisi": "ankraj-maliyet-hesaplama",
  "puskurtme-beton": "ankraj-maliyet-hesaplama",
  "kazik-yukleme-testleri": "fore-kazik-maliyet-hesaplama",
  "zemin-etudu": "jet-grout-maliyet-hesaplama",
  "geoteknik-danismanlik": "jet-grout-maliyet-hesaplama"
};

export function getToolForService(serviceSlug: string): CalculatorTool | undefined {
  const toolSlug = SERVICE_TO_TOOL[serviceSlug];
  return toolSlug ? getCalculatorTool(toolSlug) : getCalculatorTool("jet-grout-maliyet-hesaplama");
}

/**
 * Bilgi Merkezi makalesi → uygun hesaplama aracı eşlemesi.
 * Ziyaretçinin makaleden ayrılmadan anlık metraj ve maliyet hesabı yapmasını sağlar.
 */
const ARTICLE_TO_TOOL: Record<string, string> = {
  "yer-alti-zemin-iyilestirme": "jet-grout-maliyet-hesaplama",
  "zemin-iyilestirme-yontemleri": "jet-grout-maliyet-hesaplama",
  "zemin-guclendirme-yontemleri": "jet-grout-maliyet-hesaplama",
  "jet-grout-maliyeti": "jet-grout-maliyet-hesaplama",
  "jet-grout-nedir": "jet-grout-maliyet-hesaplama",
  "jet-grout-makineleri": "jet-grout-maliyet-hesaplama",
  "jet-grout-uygulama-asamalari": "jet-grout-maliyet-hesaplama",
  "jet-grout-ve-fore-kazik-farki": "jet-grout-maliyet-hesaplama",
  "jet-grout-ve-dsm-farki": "dsm-maliyet-hesaplama",
  "fore-kazik-maliyeti": "fore-kazik-maliyet-hesaplama",
  "fore-kazik-nedir": "fore-kazik-maliyet-hesaplama",
  "turkiye-fore-kazik-rehberi-tbdy-2018-standartlari-ve-derin-temel-uygulamalari": "fore-kazik-maliyet-hesaplama",
  "dsm-nedir": "dsm-maliyet-hesaplama",
  "dsm-zemin-iyilestirme-firmalari-ve-birim-fiyatlari": "dsm-maliyet-hesaplama",
  "dsm-derin-karistirma-hesap-esaslari": "dsm-maliyet-hesaplama",
  "dsm-nasil-uygulanir": "dsm-maliyet-hesaplama",
  "dsm-uygulama-ve-kalite-kontrol": "dsm-maliyet-hesaplama",
  "dsm-malzeme-secinimi": "dsm-maliyet-hesaplama",
  "dsm-karistirma-enerjisi-ve-dayanim-iliskisi": "dsm-maliyet-hesaplama",
  "yesil-geoteknik-dsm-jet-grout-surdurulebilirlik": "dsm-maliyet-hesaplama",
  "ankraj-nedir": "ankraj-maliyet-hesaplama",
  "ankraj-uygulama-asamalari": "ankraj-maliyet-hesaplama",
  "iksa-sistemi-nasil-secilir": "ankraj-maliyet-hesaplama",
  "cfa-kazik-maliyeti": "cfa-kazik-maliyet-hesaplama",
  "cfa-kazik-ve-fore-kazik-farki": "cfa-kazik-maliyet-hesaplama",
  "cfa-kazik-nedir": "cfa-kazik-maliyet-hesaplama",
  "kesisen-cfa-kazik-iksa-duvari": "cfa-kazik-maliyet-hesaplama"
};

export function getToolForArticle(articleSlug: string): CalculatorTool {
  const direct = ARTICLE_TO_TOOL[articleSlug];
  if (direct) {
    const tool = getCalculatorTool(direct);
    if (tool) return tool;
  }

  const s = articleSlug.toLowerCase();
  if (s.includes("cfa")) {
    return getCalculatorTool("cfa-kazik-maliyet-hesaplama") || CALCULATOR_TOOLS[0];
  }
  if (s.includes("fore-kazik") || s.includes("derin-temel") || s.includes("kazik")) {
    return getCalculatorTool("fore-kazik-maliyet-hesaplama") || CALCULATOR_TOOLS[0];
  }
  if (s.includes("dsm") || s.includes("karistirma") || s.includes("deep-soil")) {
    return getCalculatorTool("dsm-maliyet-hesaplama") || CALCULATOR_TOOLS[0];
  }
  if (s.includes("ankraj") || s.includes("iksa") || s.includes("zemin-civisi") || s.includes("diafram") || s.includes("istinat")) {
    return getCalculatorTool("ankraj-maliyet-hesaplama") || CALCULATOR_TOOLS[0];
  }
  if (s.includes("palplans") || s.includes("celik")) {
    return getCalculatorTool("palplans-maliyet-hesaplama") || CALCULATOR_TOOLS[0];
  }
  return getCalculatorTool("jet-grout-maliyet-hesaplama") || CALCULATOR_TOOLS[0];
}

export function getCalculatorPaths() {
  return CALCULATOR_TOOLS.map((tool) => ({ slug: tool.slug }));
}
