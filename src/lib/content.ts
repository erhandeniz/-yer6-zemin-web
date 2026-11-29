import {
  Anchor,
  BadgeCheck,
  Building2,
  Compass,
  Drill,
  Factory,
  Gauge,
  Layers3,
  MapPinned,
  Mountain,
  Network,
  ShieldCheck,
  Sparkles,
  Waves
} from "lucide-react";

export const navItems = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/projects", key: "projects" },
  { href: "/equipment-fleet", key: "fleet" },
  { href: "/technology", key: "technology" },
  { href: "/knowledge", key: "knowledge" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" }
] as const;

export const metrics = [
  { value: 250, suffix: "+", labelKey: "metric1Label", detailKey: "metric1Detail" },
  { value: 1.8, suffix: "M m", labelKey: "metric2Label", detailKey: "metric2Detail" },
  { value: 42, suffix: "+", labelKey: "metric3Label", detailKey: "metric3Detail" },
  { value: 99, suffix: "%", labelKey: "metric4Label", detailKey: "metric4Detail" }
];

// Referans firmalar (metin-amblem rozet olarak gösterilir). Yalnızca YER6'nın
// gerçekten çalıştığı firmalar listelenir. Erhan tarafından beyan edilenler eklenir.
export const clientLogos = [
  "Rönesans",
  "İçtaş",
  "Pasifik İnşaat",
  "Pekintaş"
];

export const services = [
  {
    slug: "jet-grout",
    key: "svc_jet_grout",
    icon: Drill,
    title: "Jet Grout",
    summary: "YER6, TS EN 12716 ve TBDY 2018 standartlarında zayıf zeminlerin taşıma kapasitesini artırmak, sıvılaşmayı önlemek ve oturma kontrolü sağlamak için 400-600 bar yüksek basınçlı enjeksiyonla jet grout zemin iyileştirme uygulamaları gerçekleştirir.",
    detail: "Türkiye ve dünya çapında jet grout zemin iyileştirme yapan firmalar arasında ileri mühendislik standartlarıyla öne çıkan YER6; 400-600 bar kinetik hidrolik basınçla çimento şerbetini (grout) zemin matrisine püskürterek yerinde yüksek dayanımlı soilcrete kolonları teşkili gerçekleştirir. TBDY 2018 Bölüm 16 zemin sıvılaşma kriterleri, TS EN 12716 uygulama esasları ve Eurocode 7 normlarına göre projelendirilen imalatlarımız; endüstriyel tesisler, lojistik depolar, köprü yaklaşım dolguları ve kentsel dönüşüm alanlarında taşıma gücünü maksimize eder, sıvılaşma riskini sönümler ve sızdırmazlık perdeleri (secant cutoff wall) oluşturur.",
    specs: ["TS EN 12716 & TBDY 2018 Standartları", "Mono, Double ve Triple (JG1/JG2/JG3) Sistem", "400-600 Bar Gerçek Zamanlı Basınç Takibi"],
    applications: [
      "Deprem kuşağında zemin sıvılaşmasına karşı jet grout zemin iyileştirme ve oturma sönümleme",
      "Endüstriyel tesis, lojistik ambar ve ağır sanayi zeminlerinde taşıma gücü (bearing capacity) artırımı",
      "Mevcut yapılarda bina altı temel güçlendirmesi (underpinning) ve oturma önleme",
      "Aktif kullanılan Türk Telekom binaları, veri merkezleri ve santral tesisleri altında elektrikli makinelerle titreşimsiz uygulama",
      "Derin kazılarda yeraltı suyu kesici (cutoff) sızdırmazlık ve geçirimsizlik perdeleri",
      "Tünel ayna ve portal giriş stabilizasyonu, şaft kazıları ve şev takviyesi",
      "Kıyı yapılarında deniz suyu girişini engelleyen sızdırmazlık perdeleri"
    ],
    advantages: [
      "Düşük Titreşimli Yöntem: Kazık çakma veya darbeli delgi yöntemlerine göre titreşim etkisi düşüktür; komşu yapılar ve hassas cihazlar proje özelindeki izleme planıyla korunur.",
      "Elektrikli Jet Grout Makinesi Teknolojisi: Kapalı bodrum katlarında ve havalandırması kısıtlı tesislerde uygulama noktasında doğrudan dizel egzoz emisyonu oluşturmaz ve gürültü etkisini azaltır.",
      "Oturma (Settlement) ve Kabarma (Heave) Kontrolü: 400-600 bar yüksek basınç enjeksiyonunda spoil (çamur) çıkış kanalları sürekli açık tutularak zemin kabarması engellenir.",
      "Şaşırtmalı/Ardışık (Dama Düzeni) Döküm Sekansı: Yan yana kolonlar aynı anda yapılmaz; proje şartlarına göre kolon aralığı ve priz süresi belirlenerek oturma riski azaltılır.",
      "7/24 Gerçek Zamanlı İzleme (Monitoring): İnklinometre, oturma plakaları ve tiltmetre ile milimetrik bina hareketleri anlık izlenir, belirlenen eşikte imalat durdurulur.",
      "Zemin profiline göre Mono (sadece grout), Double (grout+hava) veya Triple (grout+su+hava) sistem seçimiyle optimize edilir.",
      "İmalat öncesi saha deneme kolonları (trial columns) yapılarak enjeksiyon basıncı, tij çekme hızı ve dönüş sayısı (rpm) zemin ortamında doğrulanır."
    ],
    processSteps: [
      { title: "Zemin Modeli ve Proje Değerlendirmesi", description: "Geoteknik zemin etüdü (SPT/CPT), temel/mimari projeler ve kuyu kotları YER6 mühendislerince incelenerek yapıya özel uygulama modeli tasarlanır." },
      { title: "Saha Deneme Kolonları (Zorunlu Kalibrasyon)", description: "Uluslararası standartlar (USACE, FHWA) gereği pilot kolonlar imal edilir. Hedef çap ve dayanım için basınç, çekme hızı ve su/çimento oranı sahada kalibre edilir." },
      { title: "Elektrikli Ekipman Kurulumu ve Sensör Takibi", description: "Uygulama noktasında doğrudan dizel egzozu oluşturmayan elektrikli jet grout makinesi mobilize edilir; proje risk sınıfına göre inklinometre, oturma plakaları ve optik izleme donanımları kurulur." },
      { title: "Şaşırtmalı/Ardışık Kolon İmalatı", description: "Dama düzeninde yan yana olan kolonlar aynı anda yapılmaz. En az 2 kolon aralığı bırakılır ve 24 saatlik priz süresinin ardından ara kolonlar tamamlanır." },
      { title: "Kesintisiz Spoil (Çamur Dönüşü) ve Basınç Kontrolü", description: "400-600 bar basınçla jetleme yapılırken kuyu ağzından spoil geri dönüşü anlık takip edilir. Çamur dönüşünün kesilmesi durumunda hidro-fraktür ve kabarmayı önlemek için enjeksiyon derhal kesilir." },
      { title: "Karot Alımı ve Kalite Doğrulama Raporu", description: "Sertleşen jet grout kolonlarından karot alınarak (UCS - serbest basınç dayanımı) test edilir ve mühendislik onay raporuyla teslim edilir." }
    ],
    technicalNote: "Bir jet grout uygulamasının başarısı yalnızca kullanılan çimento miktarına değil, uygulanan kinetik enerjiye (basınç ve çekme hızı) ve risk yönetimine bağlıdır. FHWA-HRT-13-046 yönergelerine göre, yüzeye sürekli çamur (spoil) dönüşünün kesilmesi jetlemenin durdurulmasını gerektirir; aksi takdirde yanal zemin kırılmaları (hidro-fraktür) ve tehlikeli zemin kabarmaları (heave) oluşur. YER6; bina altı projelerinde elektrikli makineler, düşük gürültülü çalışma, şaşırtmalı döküm disiplini ve proje özelindeki enstrümantasyon planıyla yapısal hareket riskini izlemeyi; gerekli görülen sahalarda deneme kolonu uygulamayı esas alır.",
    faq: [
      { question: "Jet grout hangi zemin türlerinde uygulanır?", answer: "Jet grout; kum, silt, kil ve karma yapılı zeminlerde uygulanabilir. Ancak çok katı kil veya yoğun çakıllı (boulder) zeminlerde, yüksek kinetik enerji (Triple sistem) ve özel nozul tasarımları gerektirir." },
      { question: "Bina altı jet grout uygulaması mevcut binaya veya cihazlara zarar verir mi?", answer: "Jet grout, darbeli veya çakma sistemlere göre düşük titreşimli bir hidro-enjeksiyon yöntemidir. Bununla birlikte her saha kendine özgüdür; şaşırtmalı döküm sekansı, basınç kontrolü ve inklinometre/oturma takibiyle oturma, kabarma ve çatlak riskleri izlenerek azaltılır." },
      { question: "Neden bina altı uygulamalarda elektrikli jet grout makinesi tercih edilir?", answer: "Bodrum katlarında, veri merkezlerinde ve havalandırması kısıtlı santral binalarında elektrikli makineler uygulama noktasında doğrudan dizel egzoz emisyonu oluşturmaz; havalandırma ve iş güvenliği planını destekler." },
      { question: "Bina altı uygulamalarda oturma (settlement) ve kabarma (heave) riski nasıl önlenir?", answer: "Killi zeminlerde yüksek enjeksiyon basıncının tetiklediği kabarma (heave) riskine karşı enjeksiyon debisi kademeli ayarlanır ve spoil (çamur) çıkışı izlenir. Oturmayı (settlement) engellemek için ise yan yana kolonlar aynı anda imal edilmez (şaşırtmalı döküm) ve taze kolona 24 saat priz beklenir." },
      { question: "Teknik teklif ve risk değerlendirmesi için hangi belgeler gereklidir?", answer: "Sağlıklı bir teklif hazırlanabilmesi için: 1) Akredite Zemin Etüt Raporu (Sondaj, SPT, CPT), 2) Mevcut Temel ve Mimari/Statik Projeler, 3) Bodrum kat tavan yükseklikleri ve mevcut kuyu/temel kotlarının paylaşılması gereklidir. YER6 Mühendisleri yapıya özel karar verir." },
      { question: "Kesintisiz çalışan hassas tesislerde uygulama nasıl yürütülür?", answer: "Kesintisiz çalışan tesislerde elektrikli makineler, gürültü kontrolü, düşük titreşimli delgi ve enstrümantasyon birlikte planlanır. İşletme sürekliliği hedefi; tesis yönetimiyle hazırlanacak çalışma izinleri, durdurma eşikleri ve acil durum planına bağlıdır." },
      { question: "Jet grout kolonlarının kalitesi nasıl test edilir?", answer: "Saha imalatından 7-28 gün sonra kolonlardan elmas uçlu karot alınır. Laboratuvarda UCS (Tek Eksenli Basınç) testi yapılarak tasarım mukavemetinin sağlanıp sağlanmadığı belgelenir." },
      { question: "Jet grout makinesi kiralama ve şantiye mobilizasyon maliyeti nasıl hesaplanır?", answer: "Jet grout makine kiralama maliyeti; hidrolik delgi rigi ve 400-600 bar yüksek basınç pompasının takım kirası, çift yönlü lowbed ağır nakliyesi, saatlik 45-75 lt mazot sarfiyatı ve aşınan yüksek basınç parçalarıyla hesaplanır. Projelerde arıza duruşu ve zayiat riskini sıfırlamak için YER6'dan anahtar teslim metre bazlı taahhüt almak çok daha ekonomiktir." },
      { question: "Jet grout makinesi satın almak veya kiralamak mı, anahtar teslim taahhüt mü daha avantajlıdır?", answer: "Makine kiralandığında arıza duruşları, kuyu göçmesi, çimento zayiatı ve testten geçmeyen kolon riski tamamen müteahhide aittir. YER6 anahtar teslim taahhüdünde ise arıza ve ekipman riski firmamıza aittir; müteahhit yalnızca akredite laboratuvar ve karot kabulünden geçen sağlam kolon metresi için ödeme yapar." }
    ]
  },
  {
    slug: "dsm",
    key: "svc_dsm",
    icon: Layers3,
    title: "DSM (Deep Soil Mixing)",
    summary: "YER6, TS EN 14679 ve TBDY 2018 standartlarında taşıma kapasitesini artırmak, sıvılaşmayı önlemek ve oturma kontrolü sağlamak için çift milli makinelerle DSM zemin iyileştirme (derin zemin karıştırma) uygulamaları gerçekleştirir.",
    detail: "DSM zemin iyileştirme (Deep Soil Mixing / Derin Zemin Karıştırma), TS EN 14679 ve FHWA standartlarına uygun olarak zayıf zeminlerin çimento bazlı bağlayıcılarla yerinde mekanik karıştırılması işlemidir. Çift milli (twin-shaft) yüksek torklu makinelerle sahada hafriyat çıkarmadan ve çamur atığı oluşturmadan yüksek mukavemetli zemin-çimento kolonları (soil-cement) üretilir. Lojistik depolar, fabrika zeminleri ve alüvyon sahalarda; fore kazığa göre %50, jet grout'a göre %35-40 maliyet avantajı sağlarken, günlük 400-600 metreye varan DSM zemin iyileştirme imalat hızıyla şantiye süresini kısaltır.",
    specs: ["Mekanik karıştırma enerjisi (BRN) kontrolü", "Laboratuvar karışım (UCS) tasarımı", "Kolon kalite ve homojenlik kaydı"],
    applications: [
      "Yumuşak killi zeminlerde lojistik depo ve endüstriyel tesis platformlarında DSM zemin iyileştirme",
      "Otoyol, demiryolu ve köprü yaklaşım dolgularında oturma kontrolü",
      "Sıvılaşmaya yatkın sahalarda grid (kafes) veya blok tipi zemin stabilizasyonu",
      "Liman ve kıyı yapılarının arkasında yanal toprak basıncını azaltma",
      "Derin kazılarda yeraltı suyu kesici perde (cutoff wall) imalatı"
    ],
    advantages: [
      "Yeşil Geoteknik (ESG): Zemin hafriyatını dışarı atmadan yerinde iyileştirir; sıfır atık ve geleneksel yöntemlere göre %40 daha düşük karbon ayak izi sağlar.",
      "Geniş alanlı platform iyileştirmelerinde jet grout veya fore kazığa göre daha hızlı, ekonomik ve seri imalat sunar.",
      "Yeraltı suyu problemini çözer, kapalı sistem karıştırmayla temiz bir şantiye ortamı sağlar.",
      "Organik killi veya turbalı zeminlerde çimento-kireç karışımlarıyla özel tasarım yapılabilir.",
      "Blade Rotation Number (BRN) takibiyle karıştırma enerjisi izlenir ve kolon homojenliği için ölçülebilir kalite kaydı oluşturulur."
    ],
    processSteps: [
      { title: "Saha Karakterizasyonu ve Karışım Tasarımı", description: "Zemin numuneleri üzerinde laboratuvarda farklı çimento dozajları denenerek projenin hedef mukavemet (UCS) değeri tasarlanır." },
      { title: "Pilot İmalat ve Ekipman Kalibrasyonu", description: "Sahada deneme kolonları imal edilerek en uygun dönüş hızı (rpm) ve ilerleme hızı belirlenir." },
      { title: "Mekanik Karıştırma (Delgi)", description: "Çift veya tek milli DSM bıçakları zemini parçalayarak hedef derinliğe inerken, alttan düşük basınçlı çimento şerbeti basılır." },
      { title: "Yukarı Çekme ve Homojenizasyon", description: "Hedef derinliğe ulaşıldıktan sonra ekipman ters yönde dönerek yukarı çekilir; zemin ile çimento homojen şekilde karışarak kolon formunu alır." },
      { title: "Kalite Kabul ve Karot Testleri", description: "Tamamlanan kolonlardan 28 gün sonra karot alınarak tek eksenli basınç (UCS) testi ile tasarım hedefinin yakalandığı raporlanır." }
    ],
    technicalNote: "DSM tasarımında kritik mühendislik parametrelerinden biri karıştırma enerjisidir (Mixing Energy). Kolon dayanımı; çimento miktarının yanı sıra bıçak dönüş sayısı (Blade Rotation Number), zemin türü ve bağlayıcı reçetesinden etkilenir. Bağlayıcı seçimi laboratuvar karışım çalışmaları ve deneme kolonlarıyla proje özelinde doğrulanmalıdır.",
    faq: [
      { question: "Deep soil mixing zemin iyileştirme yöntemi hangi zeminlerde ve projelerde tercih edilir?", answer: "Deep soil mixing zemin iyileştirme; suya doygun yumuşak alüvyal killer, siltli tabakalar, gevşek kumlar ve oturmaya yatkın dolgu zeminlerde tercih edilir. Özellikle lojistik ambarlar, endüstriyel fabrika zeminleri, liman sahaları, otoyol yaklaşım dolguları ve sıvılaşma riski taşıyan deprem bölgelerinde hafriyatsız ve son derece ekonomik bir zemin güçlendirme yöntemidir." },
      { question: "TBDY 2018 ve TS EN 14679 normlarına göre DSM zemin iyileştirme kalite kontrol testleri nelerdir?", answer: "TBDY 2018 Bölüm 16 ve TS EN 14679 standartlarına göre DSM projelerinde; bağlayıcı tasarımı önceden laboratuvar testleriyle doğrulanır. İmalat sırasında data logger ile karıştırma enerjisi (Blade Rotation Number - BRN) izlenir. 28 günlük kürlenme sonrası karot alınarak Tek Eksenli Basınç Mukavemeti (UCS: 1.5 - 4.5 MPa) deneyleriyle kolon kalitesi ve proje taşıma gücü akredite laboratuvarlarca onaylanır." },
      { question: "DSM ile Jet Grout arasındaki mühendislik farkı nedir?", answer: "Jet grout yüksek kinetik basınç (400-600 bar) ile zemini parçalar; DSM ise 10-20 bar gibi düşük basınçta, zemini mekanik kanatlarla (blade) karıştırır. DSM, geniş kil yataklarında (ör. körfez bölgeleri) daha homojen ve ekonomikken, jet grout dar alanlarda veya sert katmanları aşmada etkilidir." },
      { question: "DSM (Deep Soil Mixing) hangi derinliğe kadar uygulanabilir?", answer: "Kullanılan ekipmanın (tek milli veya çift milli) kapasitesine göre 25-30 metre derinliğe kadar etkili bir şekilde zemin-çimento kolonları oluşturulabilir." },
      { question: "DSM kolonlarının taşıma kapasitesi nasıl belirlenir?", answer: "Laboratuvarda Unconfined Compressive Strength (UCS) testleriyle belirlenir. Tipik DSM kolonları, zemin türüne ve çimento dozajına bağlı olarak 1.0 MPa ile 3.0 MPa arasında karakteristik basınç dayanımına ulaşır." },
      { question: "DSM zemin sıvılaşmasını nasıl engeller?", answer: "Sıvılaşma beklenen kumlu/siltli sahalarda DSM kolonları birbirine bitişik (kesişen) olarak grid (kafes) şeklinde imal edilir. Bu kafes, içeride kalan zemini hapsederek (confinement) makaslama gerilmesini alır ve yanal yayılmayı engeller." },
      { question: "DSM zemin iyileştirme metre fiyatı ve 2026 maliyetleri neye göre belirlenir?", answer: "DSM birim fiyatı; kolon çapı (Ø60-Ø100 cm), kolon derinliği, zeminin su muhtevası ve m³ başına bağlayıcı dozajına (150-300 kg çimento/m³) göre hesaplanır. Geniş endüstriyel zeminlerde hafriyat ve çamur tahliyesi gerektirmediği için Jet Grout'a kıyasla %30-40, Fore Kazık'a kıyasla %50'ye varan maliyet avantajı sağlar." },
      { question: "DSM kalite kontrolünde karot alma ve UCS test kriterleri nelerdir?", answer: "ASTM D2166 ve EN 14679 standartlarına göre imalattan 28 gün sonra prizini almış kolonlardan karot alınır. Laboratuvarda Serbest Basınç Dayanımı (UCS) kırım testleri uygulanarak 1.0 - 3.5 MPa tasarım dayanımı doğrulanır. İmalat esnasında ise data logger ile Blade Rotation Number (BRN) karıştırma enerjisi izlenir." },
      { question: "Lojistik depo ve fabrika zeminlerinde DSM neden fore kazıktan daha avantajlıdır?", answer: "Geniş taban alanına sahip endüstriyel tesislerde noktasal kazıklar yerine tüm zemin kütlesini üniform olarak güçlendiren DSM kafes sistemleri diferansiyel oturmayı sıfıra indirir. Günlük 400-600 metreye varan yüksek üretim hızıyla proje teslim süresini yarıya indirir." },
      { question: "DSM uygulaması yapan firmalar neye göre seçilmeli?", answer: "DSM operasyonunda kaliteyi belirleyen şey; makinenin karıştırma enerjisini dijital olarak takip etmesi (data logger) ve firmanın laboratuvar karışım tasarım yeteneğidir. YER6, çift milli yüksek kapasiteli DSM makine parkı ve kalite disipliniyle öne çıkar." }
    ]
  },
  {
    slug: "fore-kazik",
    key: "svc_fore_kazik",
    icon: Building2,
    title: "Fore Kazık",
    summary: "YER6, TS EN 1536 ve TBDY 2018 standartlarında ağır yapı yüklerinin derin taşıyıcı tabakalara aktarılması, fore kazık zemin iyileştirme ve derin kazı iksa desteği için projeye özel uygulamalar gerçekleştirir.",
    detail: "Fore kazık zemin iyileştirme ve derin temel (bored pile) sistemleri; büyük yapı temelleri, viyadükler, kentsel dönüşüm parselleri ve derin kazı destek sistemlerinde zemin profili ile yapısal yüklere göre tasarlanır. YER6 Geoteknik; Ø65 cm'den Ø150 cm'ye kadar geniş çap aralığında Bauer ve XCMG hidrolik rotary delgi makineleriyle kılıflı (casing) veya bentonit/polimer destekli delgi, tremi borusuyla betonlama ve PIT/CSL bütünlük testleri gerçekleştirerek Türkiye genelinde anahtar teslim fore kazık zemin iyileştirme ve kazıklı radye temel imalatı yapar.",
    specs: ["Rotary ve DTH delgi kapasitesi", "Sürekli dikeylik (vertikallik) kontrolü", "Crosshole Sonic Logging (CSL) bütünlük testi"],
    applications: [
      "Yüksek katlı binalarda ve zayıf (ZD/ZE/ZF) parsellerde fore kazık zemin iyileştirme ve kazıklı radye temel sistemleri",
      "Kavşak, viyadük ve köprü ayağı temellerinde yüksek eksenel yük transferi",
      "Derin kent içi kazılarda ankrajlı kazıklı perde (kesişen/teğet kazık), diyafram duvar ve palplanş sistemleriyle entegre imalatı",
      "Endüstriyel santral, baca ve ağır makine temelleri",
      "Liman, iskele ve sahil yapılarında suya dayanıklı temel teşkili"
    ],
    advantages: [
      "Uygun delgi ekipmanı ve proje tasarımıyla kil, kum, çakıl ve kaya birimlerinde eksenel ve yanal yükler için uygulanabilme.",
      "Non-displacement bir yöntem olduğu için çakma sistemlerine göre düşük titreşimle uygulanabilir; komşu yapı etkileri saha izleme planıyla kontrol edilir.",
      "Ekipman ve proje koşullarına bağlı geniş çap seçenekleriyle farklı yük senaryolarına uyarlanabilir.",
      "Çakma kazıkların aksine, istenilen kota kadar sert kaya soketlenmesine (rock socketing) izin verir.",
      "İmalat sırasında beton döküm hacmi ve kuyu dikeyliği izlenerek yüksek doğruluk elde edilir."
    ],
    processSteps: [
      { title: "Aplikasyon ve Kılavuz (Muhafaza) Borusu", description: "Kazık merkezleri hassas şekilde aplikasyon edildikten sonra, yüzeydeki yıkılmaları önlemek için kılavuz kılıf (casing) zemine sürülür." },
      { title: "Rotary Delgi (Bentonit/Polimer)", description: "Yüksek yeraltı suyu olan zeminlerde kuyu stabilitesini korumak için bentonit çamuru kullanılarak hedef derinliğe kadar rotary veya bucket ile kazı yapılır." },
      { title: "Donatı Kafesi İndirilmesi", description: "Pas payları takılmış donatı kafesi, kuyu cidarını zedelemeden dikkatlice kuyuya indirilir. Dikeylik (plumbness) lazer ile kontrol edilir." },
      { title: "Tremie Yöntemi ile Beton Dökümü", description: "Beton, suyun veya bentonitin altında kalmayacak şekilde dipten yukarı tremie borusuyla dökülür. EFFC/DFI kılavuzları ve TS EN 1536 uyarınca tremie borusu ucu döküm boyunca sürekli taze beton içinde en az 1.5 metre, ideal saha uygulaması olarak 1.5 ila 3.0 metre aralığında gömülü tutulur." },
      { title: "Bütünlük (Integrity) ve Taşıma Testleri", description: "Beton prizini aldıktan sonra Kazık Bütünlük Testi (PIT) veya Crosshole Sonic Logging (CSL) ile kazık cidarında boyun verme veya segregasyon olup olmadığı test edilir." }
    ],
    technicalNote: "Fore kazık imalatında kalite, delgi hızından çok beton döküm disiplinine bağlıdır. EFFC/DFI 'Tremie Concrete Guide' ve TS EN 1536 standartlarına göre; tremie borusunun beton dökümü süresince taze beton içinde en az 1.5 metre (ideal saha uygulaması olarak 1.5 ila 3.0 metre aralığında) gömülü tutulması en iyi mühendislik uygulaması kabul edilir. Bu kural, kuyu çamuru karışmasını ve soğuk derz oluşumunu önler. Ayrıca Düşük Gerinimli Bütünlük (PIT) testleri kazık gövde sürekliliğini doğrular; eksenel taşıma kapasitesi ise Statik veya Dinamik Yükleme Deneyleri ile teyit edilir.",
    faq: [
      { question: "Fore kazık kaç şiddetinde depreme dayanır?", answer: "Mühendislik hesaplarında deprem dayanımı Richter veya moment büyüklüğü (Mw) ile doğrudan eşitlenmez; her kazık sistemi için genel bir güvenlik garantisi yerine sahaya özel zemin etüdü, tasarım yer ivmesi (PGA), yerel zemin sınıfı büyütme katsayıları ve TBDY 2018 spektral ivme parametreleri (S_DS, S_D1) ile proje bazında boyutlandırılır. Sağlam ana kayaya geoteknik tasarımda hesaplanan derinlikte soketlenen ve donatılı projelendirilen bir fore kazık sistemi; yüksek sismik bölgelerde tasarım hedefi olarak 0.60g - 0.80g düzeyindeki yer ivmelerinde oluşan deprem kesme ve moment kuvvetlerini karşılayacak şekilde tasarlanır. Yüzeydeki alüvyon tabakası sıvılaşsa dahi yükü derindeki rijit tabakaya ilettiği için yapının devrilme ve oturma risklerini mühendislik sınırları içinde tutar." },
      { question: "Fore kazık mı radye temel mi? Hangi durumda hangisi seçilmelidir?", answer: "Radye temel ve fore kazık birbirinin rakibi değil; zemin sınıfı, yapı yükleri ve izin verilen oturma sınırlarına göre birbirini tamamlayan sistemlerdir. ZA, ZB ve sıkı ZC zeminlerde yapı yükleri elverdiği sürece radye temel öncelikli ve ekonomiktir. Yumuşak kil, dolgu, yüksek yeraltı suyu veya sıvılaşma potansiyeli taşıyan ZD, ZE ve ZF zeminlerde ise farklı oturma ve taşıma yetersizliklerine karşı derin temel (kazıklı radye) veya zemin iyileştirme (DSM, Jet Grout) sistemleri uygulanarak yapı-zemin etkileşimi güvenceye alınır." },
      { question: "Fore kazık ve radye temel arasındaki temel farklar nelerdir?", answer: "Radye temel yüzey taban temas gerilmesiyle yük aktarırken, fore kazık derin tabakalara uç mukavemeti ve çevre sürtünmesi kombinasyonuyla yük iletir. Sıvılaşabilir ve zayıf zeminlerde yüzeysel temeller toptan göçme veya farklı oturma riski taşırken, fore kazık derin taşıyıcı katmanlara kilitlenerek deprem anında yapısal stabiliteyi korur." },
      { question: "Çaplarına göre fore kazıklar (Ø65, Ø80, Ø100, Ø120 cm) nerelerde tercih edilir?", answer: "Çap seçimi; üstyapı statik yükleri, kolon eksenel kuvvetleri, yanal deprem momentleri ve zemin profiline göre geoteknik proje mühendisi tarafından optimize edilir. Tipik olarak orta yükler ve kentsel dönüşümde Ø65–Ø80 cm; yüksek yapılar ve derin iksalarda Ø100 cm; köprü ayakları, viyadük ve ağır altyapı işlerinde ise Ø120 cm ve üzeri çaplar boyutlandırılır." },
      { question: "Fore kazık metre fiyatı ve 2026 maliyetleri neye göre belirlenir?", answer: "Fore kazık metre birim fiyatı; kazık çapı (Ø65-Ø120 cm), toplam metraj, zeminin sertliği (kaya soketi veya alüvyon), yeraltı suyu seviyesi (muhafaza borusu/casing veya bentonit kullanımı), demir donatı tonajı ve beton sınıfına (C30/37 vb.) göre belirlenir. YER6 bünyesindeki canlı Fore Kazık Maliyet Hesaplayıcı ile anlık yaklaşık bütçe çıkarılabilir." },
      { question: "Fore kazık ile mini kazık ve zemin çivisi arasındaki mühendislik farkı nedir?", answer: "Fore kazık; genellikle 60-250 cm çaplarında, yüzlerce ton eksenel yük taşıyabilen ana taşıyıcı elemanlardır. Mini kazık ise 15-30 cm çaplı, çimento enjeksiyonu ile oluşturulan destek elemanlarıdır. Zemin çivisi (soil nail) ise daha çok şev stabilitesi ve ankrajlı iksa sistemlerinde (diyafram duvar vb. ile) yüzey dayanımını artırmak için yatay veya açılı düzlemde uygulanır." },
      { question: "Fore kazık hangi zemin türlerinde, ne kadar derine uygulanabilir?", answer: "Fore kazık; kil, kum, çakıl ve uygun kaya delgi ekipmanlarıyla kaya formasyonlarında uygulanabilir. Ulaşılabilir derinlik; ekipman kapasitesi, kazık çapı, zemin/kaya profili, yeraltı suyu ve saha lojistiğine göre proje özelinde belirlenir." },
      { question: "Fore kazık betonunun kalitesi (bütünlüğü) nasıl doğrulanır?", answer: "ICE SPERW spesifikasyonlarına uygun olarak; düşük gerinimli süreklilik testi (PIT) veya donatı kafesine bağlanan borular yardımıyla ultrasonik dalga yansımalarını ölçen Crosshole Sonic Logging (CSL) testi ile doğrulanır." },
      { question: "Yeraltı suyu yüksek olan sahalarda kuyu nasıl göçmez?", answer: "Sulu ve kendini tutamayan (kohezyonsuz) zeminlerde, hidrostatiği dengelemek için kuyu içine Bentonit çamuru veya sentetik Polimer basılır, ya da tamamen çelik muhafaza borusu (casing) sürülerek kazı yapılır." },
      { question: "Fore kazık firması ararken nelere dikkat edilmelidir?", answer: "Fore kazık operasyonunda kaliteyi belirleyen temel unsurlar; uygun tork kapasitesine sahip ekipman, bentonit/tremie süreçlerindeki teknik disiplin ve imalat sonrası PIT/CSL testleriyle işin belgelenebilmesidir. YER6, proje şartnamesine uygun üretim ve kalite kontrol kayıtlarını esas alır." }
    ]
  },
  {
    slug: "mini-kazik",
    key: "svc_mini_kazik",
    icon: Mountain,
    title: "Mini Kazık",
    summary: "YER6; kentsel dönüşüm, alçak tavanlı bodrum katlar (H < 2.40 m), dar sokaklar ve oturan binaların kurtarılmasında hidrolik mini riglerle titreşimsiz mini kazık ve temel güçlendirme çözümleri sunar.",
    detail: "Mini kazık firmaları arasında Türkiye geneli ve uluslararası tecrübesiyle öne çıkan YER6; TS EN 14199 (Özel Jeoteknik İşlerin Yapımı - Mikro Kazıklar) ve TBDY 2018 esaslarına uygun olarak Ø150-Ø300 mm çaplarında enjeksiyonlu mini kazık imalatı yapar. Ağır iş makinelerinin ve büyük fore kazık riglerinin giremediği bitişik nizam şehir içi parsellerde, bodrum katından temel takviyesi gerektiren oturan/çatlayan binalarda ve derin kazı iksa perdelerinde sürtünme ve uç kazığı olarak yapı yükünü güvenle sağlam zemin katmanlarına aktarır.",
    specs: ["TS EN 14199 & TBDY 2018 Standardı", "Ø150 - Ø300 mm Çap Aralığı", "Alçak Tavan (H < 2.40 m) Kompakt Mini Delgi"],
    applications: [
      "Kentsel dönüşüm alanlarında dar sokak ve bitişik nizam bina temellerinde mini kazık uygulaması",
      "Güneş Enerjisi Santralleri (GES) kayalık arazilerde ön delgili mini kazık panel ayak montajı ve çekme testleri",
      "Oturan, eğilen veya çatlak oluşan binalarda bodrum kattan temel altı takviyesi (underpinning)",
      "Mevcut radye temel ve tekil sömel altına epoksi filiz ekimiyle mini kazık yük transferi",
      "Derin kazılarda fore kazık veya mini kazık perde ile ankrajlı iksa sistemleri",
      "Tarihi eser, anıt ve kentsel sit alanı yapılarında titreşimsiz temel güçlendirmesi",
      "Heyelan ve dik şev stabilizasyonunda çekme ve basınç mini kazıkları"
    ],
    advantages: [
      "Kompakt ekipmanla dar, kapalı ve düşük tavanlı alanlarda uygulanır",
      "Mevcut yapıya minimum titreşim ve hasar riski",
      "Farklı açı ve eğimde delgi yapılabilir",
      "Yüksek dayanımlı çelik donatı ile etkin taşıma kapasitesi",
      "Enjeksiyonlu imalatla zemin-kazık ara yüzey kapasitesi artırılır",
      "Aktif trafiğin altında veya yakınında güvenle uygulanabilir"
    ],
    processSteps: [
      { title: "Geoteknik Değerlendirme ve Tasarım", description: "Zemin koşulları, yapı yükü ve güçlendirme hedefleri incelenerek mini kazık çapı, uzunluğu ve düzeni belirlenir." },
      { title: "Erişim ve Platform Hazırlığı", description: "Sınırlı alana uygun kompakt ekipman yerleştirilir; yapıya yakın çalışmada titreşim izleme sistemi kurulur." },
      { title: "Delgi", description: "Küçük çaplı (100–300 mm) delgi yapılır; zemin koşullarına göre muhafaza borusu veya kuru yöntem uygulanır." },
      { title: "Donatı ve Enjeksiyon", description: "Çelik boru veya çubuk donatı kuyuya yerleştirilir; çimento şerbeti enjekte edilerek zemin-donatı bağı güçlendirilir." },
      { title: "Yük Aktarım Sistemi ve Test", description: "Mevcut temel ile mini kazık arasındaki yük aktarım detayı tamamlanır; uygunluk yükleme testi yapılır." }
    ],
    technicalNote: "Mini kazık uygulamasında delgi açısı ve enjeksiyon yöntemi, güçlendirme amacına göre değişir. Underpinning çalışmalarında yapı yükünün güvenli bir şekilde mini kazıklara aktarılması için etaplı uygulama planlaması şarttır. Küçük saha alanlarında ekipman konfigürasyonu ve beton karışım lojistiği dikkatli planlanmalıdır.",
    faq: [
      { question: "Mini kazık ne zaman tercih edilir?", answer: "Mevcut yapı altında underpinning, dar alanlarda güçlendirme, tarihi yapı restorasyonu ve kompakt ekipman gereken her durumda mini kazık öncelikli seçenektir." },
      { question: "Mini kazık hangi çaplarda yapılabilir?", answer: "Genellikle 100 mm ile 300 mm çapında uygulanır. Özel projelerde 400 mm'ye kadar çıkılabilir. Çap, taşıma kapasitesi gereksinimine ve sahaya erişime göre seçilir." },
      { question: "Mini kazık mevcut bir yapının altında uygulanabilir mi?", answer: "Evet, bu mini kazığın en sık kullanıldığı durumdur. Yapı içinde ya da çevresinde kompakt ekipmanlarla, mevcut temele zarar vermeden uygulama yapılabilir." },
      { question: "Mini kazık ne kadar yük taşıyabilir?", answer: "Çap, uzunluk, zemin tipi ve enjeksiyon yöntemine bağlı olarak genellikle 30–500 kN arasında eksenel kapasite elde edilebilir. Tasarım hesapları projeye özgü yapılır." },
      { question: "Mini kazık yapan firma seçerken nelere dikkat edilmeli?", answer: "Dar alan/underpinning tecrübesi, enjeksiyonlu imalat kalitesi, ekipman uygunluğu, yükleme testi ve referans projeleri belirleyicidir. YER6, Ankara merkezli olarak Türkiye geneli ve yurt dışında mini kazık ve underpinning uygular." },
      { question: "Güneş Enerjisi Santrallerinde (GES) mini kazık ve zemin delgisi nasıl uygulanır?", answer: "Sert kayalık, kireçtaşı veya bloklu GES arazilerinde doğrudan profil çakımı yapılamadığında; kompakt rotary delgilerle ön delgi (pre-drilling) açılır veya enjeksiyonlu mini kazık soketleri oluşturulur. İmalat sonrası ASTM D3689 standardına uygun hidrolik çekme testleri (Pull-Out Test) ile rüzgar yükü güvenliği doğrulanır. Detaylı teknik bilgi için [GES Zemin Delgisi ve Kazık Ayak Rehberimizi](/knowledge/ges-zemin-delgisi-ve-kazik-ayak-uygulamalari/) inceleyebilirsiniz." },
      { question: "Mini kazık hizmetinizi hangi şehirlere sunuyorsunuz?", answer: "Türkiye genelinde ve yurt dışındaki projelerde, özellikle dar alan ve underpinning gereksinimlerine yönelik mini kazık hizmetleri sağlamaktayız." }
    ]
  },
  {
    slug: "ankraj",
    key: "svc_ankraj",
    icon: Anchor,
    title: "Ankraj",
    summary: "YER6; derin kazı iksa perdeleri, şev stabilizasyonu ve zemin destekleme projelerinde TS EN 1537 standartlarında yüksek tonajlı öngermeli halatlı zemin ankrajı imalatı gerçekleştirir.",
    detail: "Ankraj firmaları arasında ileri mühendislik ve test altyapısıyla lider konumda bulunan YER6; kimyasal dübel veya basit yapısal bağlantılardan tamamen farklı olarak, derin kazılarda oluşan devasa yanal zemin basınçlarını 3'lü, 4'lü ve 5'li 0.6 inç çelik halat demetleri (strand) ve çimento enjeksiyonuyla sağlam zemin kütlesine aktaran geoteknik öngermeli zemin ankrajı sistemleri uygular. TS EN 1537 (Özel Jeoteknik İşlerin Yapımı - Zemin Ankrajları) normlarına göre hidrolik krikolarla eksenel germe ve çekme kabul testleri (acceptance test) eksiksiz raporlanır.",
    specs: ["TS EN 1537 Normunda Kabul Testi", "0.6 inç Çok Telli Çelik Halat (Strand)", "Kalıcı ve Geçici Çift Korozyon Koruması"],
    applications: [
      "Derin bina kazılarında fore kazık perde ve diyafram duvar arkası öngermeli zemin ankrajı",
      "Kentsel dönüşüm dar şantiyelerinde komşu parsel deplasmanlarını sınırlandıran iksa ankrajları",
      "Karayolu, demiryolu ve viyadük yaklaşım şevlerinde heyelan önleme ankrajları",
      "Yüksek yeraltı su basıncına karşı yapı tabanında yüzme önleyici (uplift) çekme ankrajları",
      "Tünel portalları ve dikey şaft kazılarında kaya ve zemin stabilitesi ankrajı",
      "Çelik kuşak kirişi (waling beam) ve başlık kirişi bağlantılı entegre iksa sistemleri"
    ],
    advantages: [
      "İksa sistemine aktif ön yükleme ile deplasman kontrolü",
      "Farklı açı ve yönde delgi imkânı",
      "Korozyon korumalı tasarımla uzun ömürlü kalıcı ankraj",
      "Ön germeli sistemle yapı yüklenmesi öncesinde güvence",
      "Kabul ve uygunluk testleriyle her ankrajın performansı doğrulanır",
      "Geçici veya kalıcı ankraj seçenekleri proje hedefine göre uyarlanır"
    ],
    processSteps: [
      { title: "Tasarım ve Geoteknik Model", description: "Zemin profili, yapı yükleri ve güvenlik gereksinimleri doğrultusunda ankraj uzunluğu, açısı, kapasitesi ve düzeni belirlenir." },
      { title: "Delgi", description: "Belirlenen açı ve derinliğe göre rotary veya percussion yöntemiyle delgi yapılır; delgi suyu veya hava basıncı ile delik temizlenir." },
      { title: "Tendon Yerleşimi", description: "Strand veya çubuk tendon kılıfla birlikte kuyuya yerleştirilir; grout tüp ve drenaj detayları tamamlanır." },
      { title: "Enjeksiyon ve Kürleme", description: "Çimento grout enjekte edilir ve kürleme süresi beklenir. Kalıcı ankrajlarda koruma kılıfı bütünlüğü kontrol edilir." },
      { title: "Germe, Kilitleme ve Kabul Testi", description: "Her ankraj proje yüküne göre gerilir, kilitlenir. Kabul testi ile uygunluk doğrulanır; sonuçlar teslim dosyasına eklenir." }
    ],
    technicalNote: "Ankraj tasarımında geoteknik sınır, grout süresi ve ön yükleme değerleri dikkatli belirlenmeli; zemin kayması ve sürünme potansiyeli değerlendirilmelidir. Kalıcı ankrajlarda çift koruma kılıfı (double corrosion protection) standarttır. Kabul testi yükleri genellikle tasarım yükünün 1,25 katını karşılamalıdır.",
    faq: [
      { question: "Geçici ve kalıcı ankraj arasındaki fark nedir?", answer: "Geçici ankrajlar yalnızca inşaat sürecinde kullanılır ve genellikle 2 yıl içinde serbest bırakılır. Kalıcı ankrajlar yapının ömrü boyunca aktif kalır ve çift korozyon koruması gerektirir." },
      { question: "Ankraj kabul testi nedir?", answer: "Her ankrajın proje yüküne ulaşıp ulaşmadığını ve deformasyon davranışını doğrulayan standarttır. EN 1537 normları çerçevesinde uygunluk ve sondaj testleri uygulanır." },
      { question: "Ankraj hangi zeminlerde uygulanabilir?", answer: "Kaya, sıkı kum ve çakıl gibi zemin türlerinde yüksek kapasiteli ankraj elde edilir. Gevşek zemin ve yumuşak kilde ankraj uzunluğu ve sayısı artırılarak hedef kapasite sağlanabilir." },
      { question: "Ankrajlı iksa sistemi ne zaman seçilir?", answer: "Komşu yapılara yakın ve dar alanda kazı yapılması, yüksek yeraltı suyu, derin kazı (>6 m) ve çevre yapılara deformasyon limiti kısıtlaması olduğunda ankrajlı iksa sistemi tercih edilir." },
      { question: "Ankraj yapan firma seçerken nelere dikkat edilmeli?", answer: "Delgi ve enjeksiyon kalitesi, öngerme (germe) ekipmanı, kabul/çekme testi disiplini, korozyon koruması ve referans projeleri belirleyicidir. YER6, Ankara merkezli olarak Türkiye geneli ve yurt dışında ankraj uygular." },
      { question: "Ankraj ve iksa çalışmalarınız hangi illerde mevcut?", answer: "Türkiye'nin 81 ilinde şev stabilizasyonu ve ankrajlı iksa sistemleri uyguluyor; yurt dışında da güvenilir çözüm ortağı olarak görev alıyoruz." }
    ]
  },
  {
    slug: "iksa-sistemleri",
    key: "svc_iksa",
    icon: ShieldCheck,
    title: "İksa Sistemleri",
    summary: "Kent içi derin kazılarda diyafram duvar, kesişen/tanjant kazıklı perde, öngermeli zemin ankrajı ve çelik kuşak kirişi entegrasyonuyla sıfır deformasyon hedefli geoteknik iksa çözümleri.",
    detail: "Derin kazı iksa sistemleri; TS EN 1997-1 (Eurocode 7) ve TBDY 2018 Bölüm 16 esaslarına uygun olarak, kentsel yoğun yapılaşma altında komşu binaların, yolların ve altyapı hatlarının güvenliğini mutlak surette temin etmek üzere boyutlandırılır. Klasik Rankine ve Coulomb üçgen toprak basıncı kabullerinin yetersiz kaldığı çok kademeli ankrajlı kazılarda; Peck (1969) ve Tschebotarioff görünür toprak basıncı (apparent earth pressure) trapez ve dikdörtgen zarfları ile Plaxis 2D/3D sonlu elemanlar (FEM) zemin-yapı etkileşimi analizleri uygulanır. YER6; tanjant ve kesişen fore kazıklı perdeler, diyafram duvarlar, asker kazıklı (Berlin duvarı) sistemler ve hidrolik öngermeli ankrajları tek merkezden projelendirip sahada uygular.",
    specs: ["TS EN 1997-1 & TBDY 2018 Standartları", "Peck Görünür Toprak Basıncı & Plaxis 3D FEM Modelleme", "İnklinometre, Yük Hücresi & Otomatik Optik İzleme"],
    applications: [
      "Kent içi çok bodrumlu yüksek yapı, rezidans ve iş merkezi derin kazıları",
      "Metro istasyonları, yeraltı raylı sistem geçişleri ve şaft kazı iksaları",
      "Bitişik nizam tarihi eserler ve hassas komşu binalara sıfır mesafedeki kentsel dönüşüm kazıları",
      "Yüksek yeraltı su tablası altındaki su geçirimsiz batardo ve kesişen kazık (secant pile) perdeleri",
      "Liman, rıhtım, enerji santrali ve ağır sanayi derin temel çukurları",
      "Top-down (yukarıdan aşağıya) inşaat yöntemine entegre taşıyıcı iksa perdeleri"
    ],
    advantages: [
      "Hardening Soil with Small-Strain Stiffness (HSsmall) zemin bünye modeli ile milimetrik deplasman tahmini ve çevre yapılarda çatlak kontrolü",
      "Komşu bina temellerinde Boscardin & Cording açısal çarpılma sınırının (β < 1/500) altında kalacak şekilde ön yüklemeli ankraj optimizasyonu",
      "Kuyu içi çok kademeli inklinometre boruları ve yük hücreleri (load cell) ile 7/24 anlık yanal deformasyon takibi",
      "Zemin profiline göre ekonomik optimizasyon: Kuru zeminlerde asker kazık + püskürtme beton, sulu zeminlerde kesişen kazık veya diyafram duvar",
      "Kalıcı yapı perdesi olarak tasarlanarak bodrum kat dış betonarme duvar maliyetinde tasarruf sağlama",
      "Yeraltı suyu bulunan sahalarda kritik hidrolik eğim (i_cr) tahkikiyle taban kabarması (basal heave) ve hidrolik taban patlaması risklerinin kontrol altına alınması"
    ],
    processSteps: [
      { title: "Geoteknik Sayısal Modelleme (Plaxis 2D/3D)", description: "Zemin profili, komşu bina sürşarj yükleri ve yeraltı suyu verileriyle sonlu elemanlar modellemesi yapılarak kademe kademe kazı ve deplasman simülasyonu tamamlanır." },
      { title: "İksa Perdesi İmalatı (Fore Kazık / Diyafram)", description: "Proje şartnamesine göre kesişen/tanjant fore kazıklar veya diyafram duvar panelleri imal edilerek rijit dış çevreleme kabuğu oluşturulur." },
      { title: "Kademeli Kazı ve Başlık / Kuşak Kirişleri", description: "Kazı ilk ankraj kotuna kadar indirilir; kazıkların başına betonarme başlık kirişi veya aralara çift UPN/HEB çelik kuşak kirişleri monte edilir." },
      { title: "Öngermeli Ankraj Delgisi ve Yüksek Basınçlı Enjeksiyon", description: "10-15 derece eğimle delgi delinir, 3-5 toronlu yüksek dayanımlı çelik tendonlar yerleştirilir ve manşonlu borularla TAM basınçlı kök enjeksiyonu yapılır." },
      { title: "Hidrolik Ön Germe, Kilitleme ve Enstrümantasyon", description: "Prizini alan ankrajlar hidrolik krikoyla test yüküne kadar gerilir, kitleme yükünde kamalanır; inklinometre ve reflektör okumalarıyla güvenlik belgelenir." }
    ],
    technicalNote: "Derin kazılarda ankrajlı perdelerin arkasında oluşan zemin gerilmesi, klasik Rankine üçgen diyagramına uymaz. Kazı kademeli yapıldıkça ve ankrajlar gerildikçe gerilme yukarıya transfer olur; bu sebeple Peck (1969) trapez zemin basıncı zarfları kullanılmalıdır. Ayrıca komşu yapı hasarlarını önlemek için Boscardin ve Cording açısal çarpılma kriteri (β = δ/L < 1/500) sağlanmalıdır. Yeraltı su seviyesi altında kazı yapılıyorsa, kritik hidrolik eğim (i_cr = (γ_sat - γ_w) / γ_w ≈ 1.0) dikkate alınarak taban kabarması ve hidrolik taban kırılması tahkiki yapılmadan kazı tabanına inilmemelidir.",
    faq: [
      { question: "Derin kazılarda hangi iksa sistemi seçilmelidir?", answer: "Seçim; kazı derinliği, zemin cinsi, yeraltı su seviyesi ve komşu parsel hassasiyetine bağlıdır. Kuru ve orta sıkı zeminlerde asker kazıklı (berlin duvarı) iksa ekonomikken; yüksek yeraltı suyu ve yumuşak killi alüvyon sahalarda kesişen kazık (secant pile) veya diyafram duvar zorunludur." },
      { question: "İksa perdesi kalıcı bina bodrum perdesi olarak kullanılabilir mi?", answer: "Evet. Özellikle diyafram duvarlar ve kesişen fore kazık perdeleri, uygun su yalıtım contaları ve yapısal donatı tasarımıyla nihai binanın kalıcı bodrum dış duvarı olarak tasarlanabilir; böylece kalıp ve çift cidarlı beton maliyeti ortadan kalkar." },
      { question: "Komşu binalarda oturma ve çatlak oluşması nasıl engellenir?", answer: "Ankrajlara hidrolik krikolarla aktif ön yükleme (pre-stressing) uygulanarak zemin masifinin kazıya doğru gevşemesi engellenir. İnklinometrelerle yatay deplasman 10-15 mm sınırında tutulur ve Plaxis analizleriyle komşu temellerdeki açısal çarpılma (β < 1/500) garanti edilir." },
      { question: "İksa sistemlerinde izleme ve enstrümantasyon neden zorunludur?", answer: "Derin kazılarda zemin davranışı dinamiktir. İnklinometre ile derinlik boyunca yatay deplasman eğrisi, yük hücreleriyle (load cell) ankraj halat gerilimi ve optik reflektörlerle komşu binaların oturması anlık izlenerek kırmızı alarm eşiklerinde anında müdahale edilir." }
    ]
  },
  {
    slug: "zemin-iyilestirme",
    key: "svc_zemin_iy",
    icon: Sparkles,
    title: "Zemin İyileştirme",
    summary: "Oturma, sıvılaşma ve düşük taşıma gücü sorunlarına karşı uluslararası standartlarda projelendirilen zemin iyileştirme yöntemleri.",
    detail: "Zemin iyileştirme yöntemleri; yapı yüklerini güvenle taşıyamayan, sıvılaşma potansiyeli yüksek veya aşırı oturma riski taşıyan zeminlerin fiziksel veya kimyasal özelliklerinin değiştirilmesidir. YER6, FHWA, USACE ve ISSMGE standartlarını referans alarak; derin karıştırma (DSM), jet grout, taş kolon ve vibro kompaksiyon yöntemlerini tek bir merkezden, mühendislik disipliniyle projelendirir ve uygular. Zemin parametrelerine göre yöntem seçimi, TBDY 2018 sıvılaşma analizi ve detaylı mühendislik hesabı için [Zemin İyileştirme Yöntemleri ve Karar Ağacı](/knowledge/zemin-iyilestirme-yontemleri/) teknik rehberimizi inceleyebilirsiniz.",
    specs: ["Sıvılaşma riskine karşı taş kolon ve drenaj", "Oturma kontrolü için DSM ve Jet Grout", "Yüksek doğruluklu zemin kalite kontrolü"],
    applications: [
      "Taşıma gücü düşük siltli ve killi zeminlerde temel güçlendirme",
      "Aktif deprem faylarına yakın (TBDY 2018) bölgelerde sıvılaşma mitigasyonu (önlemi)",
      "Liman, otoyol, demiryolu ve endüstriyel platformlarda farklı oturma (diferansiyel) kontrolü",
      "Dolgu ve organik içerikli gevşek zeminlerde taşıma kapasitesi artırımı ve konsolidasyon",
      "Mevcut yapıların altında titreşimsiz temel güçlendirme (underpinning) ve oturma düzeltme",
      "Yeraltı suyunun yoğun olduğu alüvyal sahalarda su geçirimsizlik perdesi (cutoff wall)",
      "Ağır sanayi tesisleri, lojistik depolar ve silo temelleri altında geogrid donatılı zemin iyileştirmesi",
      "Yumuşak killerde prefabrike düşey drenler (PVD / wick drains) ve ön yükleme ile oturma hızlandırma",
      "Gevşek kum ve çakıl zeminlerde dinamik kompaksiyon ve vibro flotasyon ile derin sıkıştırma"
    ],
    advantages: [
      "Zemin türüne (kum, kil, silt, dolgu) en uygun yöntemin veya hibrit çözümlerin (ör. DSM + Geogrid veya Taş Kolon + Drenaj) tek projede entegre edilmesi",
      "Zemin etüt raporundaki geoteknik verilere (SPT-N, CPT, atterberg limitleri) dayalı spesifik performans tasarımı",
      "Geleneksel derin temellere (fore kazık vb.) kıyasla geniş alanlarda %30 ila %50 maliyet tasarrufu ve seri imalat hızı",
      "Dijital üretim takip sistemleriyle (data logger) iyileştirme etkinliğinin anlık saha doğrulamasının yapılması",
      "Sıvılaşma kaynaklı yanal yayılma (lateral spreading), zemin göçmesi ve taban kabarması risklerinin minimize edilmesi",
      "İmalat sonrasında TBDY 2018, Eurocode 7, FHWA ve ISSMGE normlarına uygun yükleme, karot (UCS) ve kalite doğrulama raporlarının sunulması",
      "Sıfır hafriyat atığı oluşturan yerinde zemin karıştırma (DSM) çözümleriyle yeşil geoteknik (ESG) uyumluluğu"
    ],
    processSteps: [
      { title: "Zemin Modeli ve Geoteknik Analiz", description: "Mevcut sondaj ve laboratuvar deneyleri (SPT, CPT, atterberg limitleri) incelenerek yeraltı su seviyesi, taşıma gücü ve sıvılaşma risk haritası oluşturulur." },
      { title: "Yöntem Seçimi ve Optimizasyon", description: "İnce taneli zeminler için DSM veya Jet Grout, granüler zeminler için Vibro Kompaksiyon veya Taş Kolon seçilerek mühendislik hesaplamaları yapılır." },
      { title: "Saha Pilot (Deneme) Uygulaması", description: "Tam ölçekli imalata geçmeden önce deneme kolonları yapılır; enjeksiyon basıncı, karışım oranı ve dönüş hızı (BRN) gibi parametreler saha gerçeğine kalibre edilir." },
      { title: "Dijital Takip ile İmalat", description: "Yer altındaki üretim parametreleri (basınç, debi, rotasyon) makine sensörleriyle eş zamanlı takip edilir, sürekli kayıt altına alınır." },
      { title: "Kalite Kabul ve Performans Testi", description: "Karot alımı (UCS testleri), plaka yükleme testleri ve sismik/akustik testler ile zemin iyileştirmesinin hedeflenen rijitliğe ulaştığı belgelenir." }
    ],
    technicalNote: "Zemin iyileştirme projelendirmesinde, yalnızca m/tül maliyeti değil; zemin plastisitesi, yer altı suyu hızı ve kullanılacak bağlayıcının homojenliği dikkate alınmalıdır. Örneğin ince taneli siltli kumlarda (fines-rich), uluslararası araştırmalar (Missouri S&T, BYU) taş kolonların tek başına yeterli olmadığını, dikey drenlerle (wick drain) desteklenerek boşluk suyu basıncının sönümlenmesi gerektiğini kanıtlamıştır. YER6, her zemin tipine özel optimum yöntemi tasarlar.",
    faq: [
      { question: "En iyi zemin iyileştirme yöntemi hangisidir?", answer: "Tek bir 'en iyi' yöntem yoktur. Yöntem; zeminin dane boyutu dağılımına (kil, silt, kum, çakıl), yer altı su seviyesine ve yapısal yüklere göre belirlenir. Kil oranı yüksek zeminlerde DSM veya Jet Grout verimliyken, kumlu zeminlerde Vibro Kompaksiyon veya Taş Kolon öne çıkar." },
      { question: "TBDY 2018 zemin sınıflarına (ZA, ZB, ZC, ZD, ZE, ZF) göre hangi zemin iyileştirme yöntemi zorunludur?", answer: "TBDY 2018 Bölüm 16 uyarınca ZD (orta sıkı/katı), ZE (gevşek kum, yumuşak kil) ve ZF (sıvılaşabilir, organik dolgu veya bataklık) zeminlerde temel tasarımı öncesinde geoteknik iyileştirme veya derin temel zorunludur. ZE ve ZF sınıflarında sıvılaşma riskine karşı taş kolon veya DSM ızgarası, yüksek taşıma gücü ve oturma sınırı için jet grout ve kazıklı radye temel projelendirilir." },
      { question: "Zemin iyileştirme sıvılaşmayı kesin olarak önler mi?", answer: "Doğru mühendislik hesaplamaları ve TBDY 2018 standartlarında uygulanan yöntemler (taş kolon, DSM grid sistemleri) deprem esnasında aşırı boşluk suyu basıncını sönümleyerek veya zemini rijitleştirerek sıvılaşmayı ve yanal yayılmayı büyük ölçüde önler." },
      { question: "Zemin sıvılaşması analizi (Seed & Idriss yöntemi) ve güvenlik katsayısı (FL) nasıl hesaplanır?", answer: "Sıvılaşma güvenlik katsayısı FL = CRR7.5 / CSR formülüyle hesaplanır. CSR (deprem kayma gerilmesi oranı) tasarım deprem ivmesine (PGA) ve derinliğe göre bulunur; CRR (zeminin çevrimsel direnç oranı) ise düzeltilmiş SPT-N1,60 veya CPT qc1N değerlerinden türetilir. FL < 1.1 olan tabakalarda zemin iyileştirmesi zorunludur." },
      { question: "Zemin iyileştirme firmaları arasında tercih yaparken neye dikkat etmeliyim?", answer: "Geoteknik firmanın tasarım yeterliliğine, deneme kolonu (pilot uygulama) yapıp yapmadığına, makine sensörleriyle veri takibi sunmasına ve imalat sonrası karot/yükleme testlerini raporlayabilme yetkinliğine dikkat edilmelidir. Uygulama bir 'beton dökümü' değil, mühendislik operasyonudur." },
      { question: "Zemin iyileştirme maliyeti ve birim fiyatları 2026 yılında nasıl hesaplanır?", answer: "Zemin iyileştirme maliyeti; seçilen yönteme (Jet Grout, DSM, Taş Kolon), zemin tabakasının derinliğine, çimento/kırmataş sarfiyat oranına ve sahanın toplam metrajına göre belirlenir. Geniş alanlarda DSM ve taş kolon fore kazığa göre %30–50 daha ekonomiktir. YER6 AI Zemin Hesaplayıcı araçlarımızla anında ön maliyet çıkarabilirsiniz." },
      { question: "Darbeli kırmataş kolon (Geopier tipi) ile geleneksel taş kolon ve Jet Grout arasındaki fark nedir?", answer: "Geleneksel taş kolon vibro-flotasyonla agreganın doldurulması esasına dayanırken; darbeli sistemler yüksek tokmaklama enerjisiyle kırmataşı yanal olarak zemine iter. İnce taneli ve plastisitesi yüksek killerde taş kolonların yanal tutuklaması yetersiz kalabileceğinden, bu zeminlerde çimento bağlayıcılı Jet Grout veya DSM kolonları tercih edilir." },
      { question: "Farklı oturma (diferansiyel oturma) nasıl önlenir?", answer: "Heterojen zemin tabakalarında yapının bir tarafının daha fazla batmasını engellemek için kolon yerleşimi zemin rijitlik profiline göre değişken aralıklarla tasarlanır veya üstüne geogrid donatılı yük dağıtma platformu serilir." },
      { question: "Jet grout ile DSM arasındaki tercih nasıl yapılır?", answer: "Jet grout yüksek basınçla (ör. 400-600 bar) çalışır, dar sahalarda ve su geçirimsizlik perdesi gereken kesişen kolonlarda (secant) idealdir. DSM ise mevcut zemini çimento şerbetiyle düşük basınçta mekanik olarak karıştırır; geniş alanlı platform iyileştirmelerinde (lojistik depo, liman) çok daha ekonomik ve homojen sonuç verir." },
      { question: "Mevcut yapıların (binaların) altına zemin iyileştirme yapılabilir mi?", answer: "Evet, mini kazık, mikro jet grout veya kompansasyon enjeksiyonu teknikleriyle yapının mevcut temellerine zarar vermeden titreşimsiz (underpinning) temel güçlendirme yapılabilir." },
      { question: "Prefabrike düşey drenler (PVD / wick drains) ve ön yükleme ne işe yarar?", answer: "Suya doygun yumuşak killi zeminlerde konsolidasyon oturmalarının yıllar yerine haftalar içinde gerçekleşmesini sağlar; zemin üzerine geçici sürşarj dolgusu yapılarak kalıcı yapım öncesi oturma tamamlatılır." },
      { question: "İyileştirilen zeminin kalitesi (dayanımı) nasıl test edilir?", answer: "Uluslararası şartnamelere (FHWA, USACE, Eurocode 7) göre; imalat sonrası karot numuneleri alınarak serbest basınç dayanım testleri (UCS), kalite kontrol testleri ve taşıma kapasitesi için plaka yükleme testleri uygulanır." },
      { question: "Zemin iyileştirme projelerinde deneme kolonu (trial column) ve enstrümantasyon neden zorunludur?", answer: "Her zemin sahasının dane dağılımı, su muhtevası ve yeraltı su akışı farklıdır. TS EN ve FHWA standartları uyarınca, asıl imalata başlamadan önce sahada deneme kolonları açılarak enjeksiyon basıncı, tij dönüş hızı ve bağlayıcı tüketimi kalibre edilir; imalat süresince inklinometre ve oturma plakalarıyla çevre yapı hareketleri izlenir." },
      { question: "Zemin iyileştirme mi yoksa fore kazıklı radye temel mi daha ekonomiktir?", answer: "Yapının ağırlığına ve zayıf zemin tabakasının derinliğine göre karar verilir. Çok katlı ağır kulelerde veya derin kazı iksalarında fore kazık zorunludur; ancak orta katlı konutlarda, geniş tabanlı sanayi tesislerinde, lojistik depolarda ve otoyol dolgularında DSM, Jet Grout, Rijit İnklüzyon (CMC) veya Taş Kolon ile yapılan zemin iyileştirmesi, kazıklı temele kıyasla %30 ila %55 arasında maliyet ve süre tasarrufu sağlar." },
      { question: "Yük Transfer Platformu (LTP) nedir ve kolonların üzerine neden serilir?", answer: "Yük Transfer Platformu (LTP); zemin iyileştirme kolonlarının başlıkları ile betonarme radye temel arasına serilen 30 ila 60 cm kalınlığındaki sıkıştırılmış kırmataş ve geogrid yastık tabakasıdır. Toprak kemerlenmesi (soil arching) mekanizmasıyla üst yapı yükünü kolonlara aktarır, radye temelde noktasal zımbalama gerilmelerini önler ve deprem anında sismik sönümleme ile yatay drenaj görevi görür." },
      { question: "Alan değiştirme oranı (Area Replacement Ratio - as) ne demektir?", answer: "Alan değiştirme oranı (as = Ac / A); bir zemin iyileştirme kolonunun kesit alanının (Ac), o kolona düşen etki hücresi alanına (A) oranıdır. Karesel ızgarada as = 0.785 · (D/s)², eşkenar üçgen (şaşırtmalı) ızgarada ise as = 0.907 · (D/s)² formülüyle hesaplanır. Tipik projelerde %10 ile %35 arasında seçilerek kompozit zeminin eşdeğer rijitliği ve oturma azalım faktörü doğrudan kontrol edilir." },
      { question: "Organik, turbalı veya sülfatlı zeminlerde çimento esaslı zemin iyileştirme yapılır mı?", answer: "Yüksek sülfat (SO4) içeren yeraltı sularında standart Portland çimentosu (CEM I) ettringit genleşmesi nedeniyle zamanla bozulabileceği için sülfata dayanıklı (SRC) veya yüksek fırın cüruflu (CEM III/B) bağlayıcılar kullanılır. Organik ve turbalı (peat) zeminlerde ise humik asitler prizi geciktirdiğinden laboratuvar ön karışım deneyleriyle özel bağlayıcı reçeteleri geliştirilir veya deplasmanlı rijit kolon/kazık sistemlerine geçilir." },
      { question: "Şantiyede zemin iyileştirme makinelerinin çalışması için nasıl bir platform hazırlanmalıdır?", answer: "30 ila 80 ton ağırlığındaki paletli Jet Grout, DSM ve Fore Kazık makinelerinin yumuşak zemine batmaması ve kule düşeyliğinin bozulmaması için BR 470 standardına uygun olarak kazı tabanına geotekstil keçe serilmeli ve üzerine 40–60 cm kalınlığında sıkıştırılmış tüvenan kırmataş çalışma platformu (working platform) teşkil edilmelidir." },
      { question: "Belediye ve yapı denetim kabulü için zemin iyileştirme sonunda hangi raporlar teslim edilir?", answer: "İmalat bitiminde YER6 Geoteknik tarafından resmi As-Built (İmalat Sonu) Geoteknik Kabul Dosyası teslim edilir. Bu dosyada; tüm kolonların RTK-GPS koordinatlı vaziyet planı, derinlik-basınç-debi Data-Logger kayıtları, çimento kantar/TSE belgeleri, taze şerbet yoğunluk tutanakları, 28 günlük karot (UCS) laboratuvar kırım raporları, PIT bütünlük testleri ve statik plaka yükleme deneyi grafiklerinin tamamı yer alır." }
    ]
  },
  {
    slug: "zemin-guclendirme",
    key: "svc_zemin_guc",
    icon: ShieldCheck,
    title: "Zemin Güçlendirme",
    summary: "Zayıf zeminlerde taşıma kapasitesi, oturma, sıvılaşma ve temel güvenliği sorunlarını saha verisine dayalı yöntemlerle yöneten bütünleşik geoteknik mühendislik hizmeti.",
    detail: "Zemin güçlendirme; yapı yükleri, zemin profili, yeraltı suyu ve deprem etkileri birlikte değerlendirilerek zeminin veya temel sisteminin performansını artırmayı amaçlar. Jet Grout, Deep Soil Mixing (DSM), taş kolon, zemin enjeksiyonu, mini kazık, fore kazık ve CFA kazık gibi yöntemler tek başına ya da hibrit çözüm olarak ele alınır. Yöntem ve üretim parametreleri; zemin etüdü, tasarım şartları, trial column veya deneme imalatı, kalite kontrol sonuçları ve yürürlükteki teknik standartlara göre belirlenir.",
    specs: ["Saha Verisine Dayalı Yöntem Seçimi", "TBDY 2018 ve Proje Şartnamesine Uygun Tasarım", "Data Logger, Deneme İmalatı ve Kalite Kontrol"],
    applications: [
      "Taşıma gücü düşük kil, silt, kum ve kontrolsüz dolgu zeminlerde temel güvenliğinin artırılması",
      "Deprem ve sıvılaşma riski bulunan alüvyon sahalarda zemin performansının iyileştirilmesi",
      "Sanayi tesisleri, depolar ve ağır makine temellerinde toplam ve farklı oturma kontrolü",
      "Mevcut yapılarda temel altı güçlendirme (underpinning) ve oturma riskinin yönetilmesi",
      "Derin kazı, iksa ve komşu yapı etkilerinde yanal deformasyonların sınırlandırılması",
      "Yeraltı suyu bulunan sahalarda su geçirimsizlik, taban stabilitesi ve kazı güvenliği"
    ],
    advantages: [
      "Tek Yönteme Bağlı Değildir: Zemin ve yapı performansına göre Jet Grout, DSM, kazık, enjeksiyon veya hibrit çözüm karşılaştırılır.",
      "Ölçülebilir Tasarım: Taşıma gücü, oturma, sıvılaşma ve deformasyon hedefleri proje kabul kriterleriyle tanımlanır.",
      "Saha Kalibrasyonu: Laboratuvar verileri, trial column ve deneme imalatlarıyla bağlayıcı dozajı ve üretim parametreleri doğrulanır.",
      "Dijital İzlenebilirlik: Uygun ekipmanda basınç, debi, tork, derinlik ve çekme hızı data logger ile kayıt altına alınır.",
      "Bağımsız Kalite Doğrulaması: UCS, karot, PIT, CSL, plaka veya static load test gibi deneyler yönteme göre planlanır.",
      "Yaşam Döngüsü Yaklaşımı: Uygulama hızı kadar çevre yapı etkisi, saha lojistiği, bakım ve toplam proje riski değerlendirilir."
    ],
    processSteps: [
      { title: "Zemin Modeli ve Risk Tanımı", description: "Sondaj, SPT, CPT/CPTu, laboratuvar verileri, yeraltı suyu ve yapı yükleri değerlendirilerek geoteknik model ile performans hedefleri belirlenir." },
      { title: "Yöntem Karşılaştırması", description: "Jet Grout, DSM, taş kolon, enjeksiyon, mini kazık, fore kazık ve CFA gibi uygulanabilir alternatifler teknik risk, metraj ve saha kısıtlarıyla karşılaştırılır." },
      { title: "Deneme İmalatı ve Tasarım Doğrulaması", description: "Gerekli projelerde trial column veya test kazığı uygulanır; çap, dayanım, süreklilik ve üretim parametreleri kabul kriterleriyle doğrulanır." },
      { title: "Kontrollü Saha Uygulaması", description: "Onaylı yöntem beyanı ve kalite planına göre üretim yapılır; kritik parametreler kayıt ve saha kontrolleriyle izlenir." },
      { title: "Kabul Testleri ve Teknik Rapor", description: "Yönteme uygun karot, UCS, PIT, CSL, plaka veya yükleme testleri değerlendirilerek as-built kayıtları ve kalite raporu hazırlanır." }
    ],
    technicalNote: "Zemin güçlendirmede üretim parametreleri ve uygulama yöntemleri; saha araştırmaları, tasarım şartları, deneme imalatları ve yürürlükteki teknik standartlara göre belirlenmelidir. Aynı yöntem farklı zemin profillerinde aynı çap, dayanım veya taşıma performansını garanti etmez. Tasarım kabulleri saha testleriyle doğrulanmalı; uygulama kayıtları ile kabul deneyleri birlikte değerlendirilmelidir.",
    faq: [
      { question: "Zemin güçlendirme ile zemin iyileştirme arasındaki fark nedir?", answer: "Uygulamada iki ifade sıkça birlikte kullanılır. Zemin iyileştirme çoğunlukla zeminin mühendislik özelliklerini değiştirir; zemin güçlendirme ise buna ek olarak kazık, ankraj veya underpinning gibi yapısal elemanlarla temel-zemin sisteminin performansını artırabilir." },
      { question: "En uygun zemin güçlendirme yöntemi nasıl seçilir?", answer: "Yöntem; zemin tabakaları, yeraltı suyu, yapı yükü, oturma ve sıvılaşma hedefleri, komşu yapılar, saha erişimi ve kalite doğrulama imkânları birlikte değerlendirilerek seçilir. Tek başına metrekare veya metre fiyatı yeterli seçim ölçütü değildir." },
      { question: "Mevcut binanın temeli güçlendirilebilir mi?", answer: "Evet. Saha ve temel geometrisine bağlı olarak mini kazık, mikro Jet Grout, zemin enjeksiyonu veya diğer underpinning çözümleri değerlendirilebilir. Uygulama sırası ve deplasman takibi mevcut yapı güvenliği için proje özelinde belirlenir." },
      { question: "Sıvılaşma riski hangi yöntemlerle azaltılır?", answer: "Dane dağılımı ve zemin geçirgenliğine göre DSM, Jet Grout, taş kolon, drenaj veya sıkıştırma yöntemleri tek başına ya da birlikte kullanılabilir. Performans dinamik zemin analizleri ve saha kabul testleriyle doğrulanmalıdır." },
      { question: "Zemin güçlendirme kalitesi nasıl kontrol edilir?", answer: "Seçilen yönteme göre data logger kayıtları, karot ve UCS, PIT, CSL, plaka yükleme, static load test, çap/süreklilik kontrolleri ve enstrümantasyon ölçümleri birlikte değerlendirilir." }
    ]
  },
  {
    slug: "geoteknik-danismanlik",
    key: "svc_geoteknik",
    icon: Compass,
    title: "Geoteknik Danışmanlık",
    summary: "Saha araştırması, tasarım denetimi, metraj optimizasyonu ve risk yönetimi.",
    detail: "Yatırım kararından uygulama teslimine kadar karar destekli geoteknik mühendislik.",
    specs: ["Zemin modeli", "Risk matrisi", "Uygulama metodolojisi"],
    applications: [
      "Yatırım öncesi zemin etüdü ve fizibilite desteği",
      "Geoteknik tasarım denetimi ve teknik onay",
      "İhale öncesi metraj tahmini ve maliyet optimizasyonu",
      "Zemin raporlarının değerlendirilmesi ve riske göre raporlama",
      "Uygulama sürecinde bağımsız teknik denetim",
      "Anlaşmazlık ve hasar durumu için uzman geoteknik raporu"
    ],
    advantages: [
      "Tasarım aşamasında risk erken tespit edilir, maliyet aşımı önlenir",
      "Bağımsız uzman görüşüyle yatırımcıya karar güvencesi",
      "Saha verisine dayalı metraj optimizasyonu proje maliyetini düşürür",
      "Uygulama metodolojisi dokümanları müteahhit ve denetçilere rehberlik eder",
      "Uluslararası standartlara uygunluk (EC7, TBDY, BS 8004) değerlendirilir",
      "Hasar ve hak ediş anlaşmazlıklarında teknik uzman desteği"
    ],
    processSteps: [
      { title: "Proje Tanımı ve Kapsam Belirleme", description: "Proje türü, risk düzeyi ve amaçlanan kullanım doğrultusunda danışmanlık kapsamı tanımlanır." },
      { title: "Zemin Araştırması ve Yorumlama", description: "Sondaj, arazi deneyleri (CPT, SPT, vane shear) ve laboratuvar testleri değerlendirilir; zemin modeli oluşturulur." },
      { title: "Risk Matrisi ve Tasarım Denetimi", description: "Geoteknik riskler sınıflandırılır; tasarım parametreleri ve yöntem seçimi bağımsız olarak denetlenir." },
      { title: "Metraj ve Maliyet Optimizasyonu", description: "Zemin koşullarına göre uygulama yöntemi ve metraj alternatifleri karşılaştırılır; en ekonomik çözüm önerilir." },
      { title: "Uygulama Desteği ve Sonuç Raporu", description: "Saha uygulaması sürecinde teknik destek sağlanır; sonuç raporu ve performans değerlendirmesi hazırlanır." }
    ],
    technicalNote: "Geoteknik danışmanlık, yalnızca zemin etüdü yorumu değil; tasarım, uygulama ve izleme süreçlerini kapsayan bütünleşik bir hizmettir. EC7 (Eurocode 7) ve TBDY 2018 gerekliliklerine uygun geoteknik kategori değerlendirmesi, risk yönetiminin temel adımıdır. Yatırım kararından önce alınan bağımsız geoteknik görüş, ilerleyen süreçte oluşabilecek maliyetlerin çok üzerinde değer yaratır.",
    faq: [
      { question: "Zemin etüdü olmadan proje yapılabilir mi?", answer: "Yasal olarak hayır; yapı ruhsatı için zemin etüdü zorunludur. Ancak yalnızca ruhsat için değil, gerçekçi bir zemin modeli oluşturmak için yeterli sayıda sondaj ve deney yapılması tasarım güvenilirliği açısından kritiktir." },
      { question: "Bağımsız geoteknik denetim ne zaman gereklidir?", answer: "Büyük ölçekli altyapı, yüksek yapı, jeolojik riski yüksek saha ve yatırımcının teknik güvence aradığı her projede bağımsız geoteknik denetim değer yaratır." },
      { question: "Zemin raporu yeterince iyi mi sorusuna nasıl cevap verilir?", answer: "Zemin raporunun yeterliliği; sondaj sayısı ve derinliği, deney türleri, zemin sınıflandırması ve tasarım parametrelerinin proje gereksinimlerini karşılayıp karşılamadığıyla değerlendirilir." },
      { question: "İhale öncesi geoteknik destek sağlayabilir misiniz?", answer: "Evet. YER6 ihale öncesi; zemin koşullarına göre yaklaşık metraj, yöntem önerisi ve risk değerlendirmesi sunarak teklif sürecini destekler." },
      { question: "Geoteknik danışmanlık firması seçerken nelere dikkat edilmeli?", answer: "Bağımsızlık, zemin etüdü yorumlama ve tasarım denetimi yetkinliği, EC7/TBDY 2018 bilgisi, saha tecrübesi ve referansları belirleyicidir. YER6, Ankara merkezli olarak Türkiye geneli ve yurt dışında geoteknik danışmanlık verir." },
      { question: "Geoteknik danışmanlık hizmetinizin kapsamı nedir?", answer: "Ankara merkezli ekibimiz, projelerin bulunduğu lokasyondan bağımsız olarak Türkiye geneline ve uluslararası firmalara tasarım denetimi ve geoteknik danışmanlık sunmaktadır." }
    ]
  },
  {
    slug: "zemin-civisi",
    key: "svc_zemin_civisi",
    icon: Mountain,
    title: "Zemin Çivisi",
    summary: "Kazı yüzeylerinin yüksek dayanımlı çelik donatılar, çimento enjeksiyonu ve lifli püskürtme betonla in-situ kompozit bloğa dönüştürülmesiyle oluşturulan zemin çivili şev stabilizasyon sistemi.",
    detail: "Zemin çivisi (soil nailing); FHWA-NHI-14-007 (GEC-007), EN 14490 ve TBDY 2018 Bölüm 16 normlarına uygun olarak, doğal zemin masifinin kademeli kazı ile yukarıdan aşağıya (top-down) pasif çelik donatılar ve çimento enjeksiyonuyla kompozit bir taşıyıcı bloğa dönüştürülmesidir. Zemin masifinin milimetrik deformasyonuyla kayma gerilmesini çelik donatı üzerinde çekme kuvvetine aktaran sistem; otoyol yarmaları, kentsel derin kazı şevleri ve heyelan önleme projelerinde Morgenstern-Price ve Spencer limit denge yöntemleriyle statik ve sismik güvenlik faktörlerini (FS ≥ 1.30-1.50) tam olarak sağlar.",
    specs: ["FHWA-GEC-007 & EN 14490 Standartları", "Çift Kılıflı (HDPE) Kalıcı Korozyon Koruması", "Morgenstern-Price & Bishop Limit Denge Analizi"],
    applications: [
      "Derin bina temel kazı şevlerinin ve kentsel dönüşüm kademeli iksalarının güvenliğe alınması",
      "Karayolu, demiryolu ve viyadük yaklaşım yarma şevlerinin heyelana karşı stabilizasyonu",
      "Mevcut taş ve betonarme istinat duvarlarının arkadan çivilenerek kapasite artırımı",
      "Tünel yaklaşım portalları ve dikey şaft kazı aynalarının stabilitesi",
      "Bitişik nizam yapıların bulunmadığı geniş parsel derin kazılarında ekonomik iksa perdesi",
      "Köprü kenar ayakları ve dolgu altı şev destekleme mühendisliği"
    ],
    advantages: [
      "Top-down (kademeli kazı) ile eş zamanlı imalat sayesinde hafriyat ve iksa süresini yarı yarıya kısaltma",
      "Kompozit zemin bloğu davranışı: Zeminin kendi kendini taşımasını sağlayarak geleneksel istinat duvarlarına kıyasla %40-60 maliyet avantajı",
      "Dar, engebeli ve paletli büyük iş makinelerinin yanaşamadığı dik şevlerde kompakt delgi rigleriyle imalat imkânı",
      "Plastik merkezleyiciler (centralizers) ile kuyu boyunca asgari 25-38 mm çimento örtü payı (grout cover) güvencesi",
      "Kalıcı yapılarda fabrikasyon oluklu HDPE kılıf ve galvanizleme ile 50-100 yıllık çift katmanlı korozyon koruması",
      "Saha hidrolik çekme deneyleri (Verification, Proof ve Creep testleri) ile tasarım sürtünme direncinin (q_u) yerinde doğrulanması"
    ],
    processSteps: [
      { title: "Geoteknik Limit Denge Tasarımı", description: "Zemin kohezyonu, sürtünme açısı ve deprem ivmesine göre çivi boyu (0.6-1.0 H), aks aralığı (1.2-1.8 m) ve Morgenstern-Price güvenlik katsayısı hesaplanır." },
      { title: "Kademeli Kazı (Basamak Yüksekliği: 1.2-1.8 m)", description: "Şev duraylılığını kaybetmemesi için kazı kademe yüksekliği kesinlikle çivi düşey aralığını aşmayacak şekilde etaplar halinde açılır." },
      { title: "Delgi ve Çivi Montajı", description: "10-15 derece aşağı eğimle rotary/darbeli delgi delinir; plastik merkezleyiciler takılmış nervürlü donatı kuyu eksenine sürülür." },
      { title: "Basınçlı Çimento Enjeksiyonu (Tremie)", description: "W/C = 0.40-0.45 oranlı mikro-genleşmeli çimento şerbeti, delgi tabanından temiz şerbet taşana kadar tremie hortumuyla dipten dışa basılır." },
      { title: "Lifli Püskürtme Beton, Plaka ve Barbakan Montajı", description: "Yüzeye lifli/hasırlı püskürtme beton atılır; çelik başlık plakası torklanır ve delikli geotekstil filtreli barbakan boruları yerleştirilir." }
    ],
    technicalNote: "Zemin çivisi pasif bir donatıdır; zemin deforme oldukça çivi üzerinde çekme gerilmesi (T) oluşur. FHWA-GEC-007 uyarınca üç kritik sınır durum tahkik edilir: Donatı akma kapasitesi (Tp = As·fy / γs), zemin-enjeksiyon sınır sürtünmesi (RL = qu·π·D·La / FS_po, burada qu zemin cinsine göre 40-250 kPa arasıdır) ve başlık plakasında püskürtme beton zımbalama kesmesi (VF = 0.33·√f'c·bo·d). Kalıcı yapılarda çift kılıflı HDPE korozyon koruması şarttır; su birikimini sıfırlamak için delikli barbakanlar yatayla %5-10 yukarı eğimli yerleştirilmelidir.",
    faq: [
      { question: "Zemin çivisi ile öngermeli ankraj arasındaki temel fark nedir?", answer: "Ankrajlar öngermeli (aktif) sistemlerdir; hidrolik krikoyla çekilip kilitlenerek zemine ön yük uygular. Zemin çivileri ise pasiftir; şev masifinin kayma deformasyonu yapmasıyla gerilme kazanır ve zemini yerinde donatılı blok haline getirir. Zemin çivisi uygun zeminlerde çok daha hızlı ve ekonomiktir." },
      { question: "Zemin çivisi hangi zemin profillerinde uygulanamaz?", answer: "Suya doygun gevşek siltli kumlar, yeraltı su tablası altındaki akıcı zeminler, organik bataklıklar ve kohezyonsuz gevşek dolgular zemin çivisine uygun değildir; bu zeminlerde kesişen kazık veya diyafram duvar perdesi gerekir." },
      { question: "Kalıcı zemin çivisi paslanmaya karşı nasıl korunur?", answer: "Kalıcı yapılarda (50-100 yıl ömür) çelik çubuk, fabrika ortamında oluklu HDPE kılıf içerisine yerleştirilip harçlanır (çift kılıf koruması) veya sıcak daldırma galvanizlenir. Dış enjeksiyonla birlikte çeliğe su ve klor iyonu girişi tamamen engellenir." },
      { question: "Zemin çivili şevlerde su drenajı neden hayati önem taşır?", answer: "Püskürtme beton su geçirimsiz bir kabuk oluşturur. Arkada biriken suyun hidrostatik basıncı efektif gerilmeyi düşürerek şevi toptan patlatabilir. Bu riski sıfırlamak için geotekstil filtreli delikli PVC barbakanlar ve şev başı trapez hendekleri zorunludur." }
    ]
  },
  {
    slug: "puskurtme-beton",
    key: "svc_puskurtme_beton",
    icon: Sparkles,
    title: "Püskürtme Beton",
    summary: "EFNARC ve ACI 506 normlarında, yaş sistem (wet-mix), alkali-free priz hızlandırıcı ve makro lif takviyesiyle uygulanan yüksek tokluklu shotcrete kaplama mühendisliği.",
    detail: "Püskürtme beton (shotcrete); EFNARC, ACI 506R-16 ve EN 14487-1/2 normlarına uygun olarak yüksek kinetik enerjiyle yüzeye püskürtülüp yerinde sıkışan özel bir beton teknolojisidir. Hazır beton santralinde W/C = 0.38-0.44 oranıyla hassas üretilen yaş karışım (wet-mix) betonu, nozulda sıvı alkali-free (alkali içermeyen) hızlandırıcı ve basınçlı havayla birleşerek 3 dakikada başlangıç, 12 dakikada son prize ulaşır. Hooked-end çelik lif ve polipropilen makro sentetik lif takviyesiyle donatı arkası gölge kusurlarını (shadowing) sıfırlar; EFNARC kare panel testlerinde 500-1000 Joule enerji yutma tokluğuna ulaşarak derin kazı iksalarında ve şevlerde çatlak kontrolü sağlar.",
    specs: ["EFNARC & ACI 506R-16 Standartları", "Yaş Karışım (Wet-Mix) & Düşük Rebound (%5-10)", "Alkali-Free Priz Hızlandırıcı & Makro Lif Tokluğu"],
    applications: [
      "Zemin çivili ve ankrajlı derin kazı iksa perdelerinde taşıyıcı yüzey kaplaması",
      "Karayolu, demiryolu ve baraj yaklaşım yarmalarında şev koruma ve stabilizasyon",
      "Metro tünelleri, maden galerileri ve yeraltı şaftlarında NATM birincil ve ikincil tahkimat",
      "Mevcut betonarme yapı, köprü ayağı ve viyadüklerde yapısal manto ve güçlendirme",
      "Su kanalları, havuzlar ve istinat duvarlarında sızdırmazlık ve aşınma koruması",
      "Kaya düşmesi riski taşıyan dik şev yüzeylerinde çelik grid takviyeli püskürtme kabuk"
    ],
    advantages: [
      "Yaş karışım (wet-mix) teknolojisiyle rebound (geri sıçrama) kayıplarını %5-10 aralığına düşürerek malzeme tasarrufu sağlama",
      "Sıvı alkali-free priz hızlandırıcılar sayesinde 28 günlük nihai beton mukavemetinde kayıp yaşamama (Referans betona göre %90-95 dayanım koruma)",
      "Makro sentetik veya çelik lif entegrasyonu ile çelik hasırın nozul arkasında yarattığı gölge boşluklarını (shadowing) ve korozyon ceplerini tamamen yok etme",
      "Kalıp gerektirmeyen esnek uygulama: Düzensiz şev, kaya kırığı ve kazı yüzeylerine mükemmel mekanik intibak",
      "EFNARC panel deneyinde 500-1000 Joule enerji yutma kapasitesiyle dinamik deprem hareketlerinde sünek davranış",
      "Nozulda basınçlı hava ve sıvı hızlandırıcı dozaj pompası senkronizasyonu ile operatör hatasından bağımsız homojen kalite"
    ],
    processSteps: [
      { title: "Şev Yüzeyi Tıraşlama ve Temizliği", description: "Kazı aynasındaki gevşek toprak ve ayrışmış taşlar temizlenir; geokompozit düşey şerit drenler yüzeye sabitlenir." },
      { title: "Yaş Karışım Tasarımı ve Lojistiği", description: "Transmikserde W/C = 0.38-0.44 oranlı, silis dumanı ve makro lif içeren C30/37 kıvamlı yaş karışım hazırlanır." },
      { title: "Nozul Kalibrasyonu ve Püskürtme (90 Derece Dik)", description: "Nozul yüzeye 1.0-1.5 metre mesafeden ve kesinlikle dik tutularak ilk katman (50-75 mm) sıkışma enerjisiyle püskürtülür." },
      { title: "Başlık Plakası ve İkinci Katman Kaplama", description: "Zemin çivisi başlık plakaları monte edilip torklandıktan sonra nihai tasarım kalınlığına ulaşacak ikinci katman atılır." },
      { title: "Barbakan Açımı ve Karot Basınç Testleri", description: "Püskürtme beton delinerek delikli geotekstil filtreli barbakanlar yerleştirilir; şantiyeden alınan panellerden karot kesilerek UCS dayanımı belgelenir." }
    ],
    technicalNote: "Püskürtme betonda kaliteyi belirleyen en önemli faktörler su/çimento oranı ve nozul operatörünün disiplinidir. Geleneksel kuru karışımda w/c operatörün vanayı açmasına bağlıyken, yaş karışımda (wet-mix) santralde mikron hassasiyetinde sabitlenir (w/c ≤ 0.42). Alkali-free hızlandırıcılar, ettringit kristalleri çöktürerek 3 dakikada başlangıç prizi sağlarken nihai dayanımı korur. Çelik hasır yerine makro sentetik lif kullanımı donatı arkası boşluk (shadowing) kusurunu önler. Şev arkasındaki suyun betonu patlatmasını önlemek için şev masifine en az 1.0 m giren, %5-10 pozitif eğimli geotekstil filtreli barbakanlar zorunludur.",
    faq: [
      { question: "Püskürtme betonda neden yaş karışım (wet-mix) tercih edilmelidir?", answer: "Kuru karışımda nozulda su ayarı operatörün göz kararına bağlıdır, tozuma yüksektir ve rebound kaybı %20-35'tir. Yaş karışımda ise su/çimento oranı santralde kontrol edilir, tozuma sıfıra yakındır ve rebound %5-10 seviyesine inerek çok daha yüksek dayanımlı ve ekonomik beton sağlar." },
      { question: "Priz hızlandırıcı katkılarda 'Alkali-Free' neden zorunludur?", answer: "Geleneksel alkali hızlandırıcılar (su camı, alüminat) betona erken priz verir ancak 28 günlük mukavemette %25-40 kalıcı kayba yol açar ve alkali-silika reaksiyonunu tetikler. Sıvı alkali-free katkılar ise nihai mukavemeti düşürmeden 3 dakikada priz aldırır ve çevreye zararsızdır." },
      { question: "Çelik hasır mı yoksa makro lif takviyesi mi daha avantajlıdır?", answer: "Püskürtme beton nozulundan çıkan harç çelik hasır çubuklarına çarptığında çubuğun arkasında boşluklar (shadowing) kalır ve korozyon başlar. Karışıma homojen katılan makro sentetik lifler gölge kusurunu sıfırlar, çatlak köprüleme tokluğunu 700-1000 Joule seviyesine çıkarır." },
      { question: "Barbakan (drenaj deliği) olmadan püskürtme beton yapılırsa ne olur?", answer: "Püskürtme beton kabuğu su geçirimsizdir. Arkasında biriken yağış ve yeraltı suyu hidrostatik basınç oluşturur; Terzaghi prensibine göre efektif gerilme sıfırlanır, şev kayma direncini kaybeder ve püskürtme beton kabuğu patlayarak toptan göçme gerçekleşir." }
    ]
  },
  {
    slug: "kazik-yukleme-testleri",
    key: "svc_kazik_test",
    icon: Gauge,
    title: "Kazık Yükleme ve PIT Testleri",
    summary: "Kazıkların taşıma kapasitesini ve bütünlüğünü sahada doğrulayan statik yükleme, dinamik yükleme ve düşük gerilme (PIT) testleri.",
    detail: "Uygulanan kazıkların tasarım varsayımlarını karşıladığını belgeleyen bağımsız saha test ve raporlama hizmeti.",
    specs: ["Statik ve dinamik yükleme testi", "Düşük gerilme bütünlük testi (PIT)", "Bağımsız raporlama ve değerlendirme"],
    applications: [
      "Fore kazık ve mini kazık taşıma kapasitesi doğrulaması",
      "Kazık bütünlüğü (süreklilik) kontrolü",
      "Deneme kazığı ile tasarım kalibrasyonu",
      "Kabul kriterlerine uygunluk denetimi",
      "Mevcut kazıklı temellerin performans değerlendirmesi",
      "Altyapı ve yüksek yapı projelerinde kalite güvencesi"
    ],
    advantages: [
      "Tasarım varsayımlarının sahada doğrulanması",
      "Kazık sürekliliği ve boyunun bağımsız kontrolü",
      "Statik ve dinamik yöntemlerle esnek test kapsamı",
      "Kabul kriterlerine uygunluğun belgelenmesi",
      "Risklerin imalat aşamasında erken tespiti",
      "Uluslararası standartlara uygun raporlama"
    ],
    processSteps: [
      { title: "Test Programı Tasarımı", description: "Proje kazık tipine, yüküne ve standartlara göre test yöntemi, sayısı ve kabul kriterleri belirlenir." },
      { title: "Saha Kurulumu", description: "Statik test için reaksiyon sistemi, dinamik/PIT test için sensör ve enstrümantasyon kurulur." },
      { title: "Yükleme / Ölçüm", description: "Kazığa kademeli yük uygulanır veya darbe verilerek deplasman, kuvvet ve dalga verileri kaydedilir." },
      { title: "Veri Analizi", description: "Yük-oturma eğrileri ve dalga sinyalleri analiz edilerek taşıma kapasitesi ve bütünlük değerlendirilir." },
      { title: "Raporlama", description: "Sonuçlar kabul kriterleriyle karşılaştırılarak bağımsız teknik raporla teslim edilir." }
    ],
    technicalNote: "Statik yükleme testi, taşıma kapasitesinin en doğrudan doğrulama yöntemidir ancak kurulumu maliyetli ve zaman alıcıdır. Dinamik yükleme testi daha hızlı ve ekonomiktir; çok sayıda kazığın kısa sürede test edilmesine imkân verir. Düşük gerilme bütünlük testi (PIT/sonic echo) ise kazık sürekliliği ve olası kesit kayıplarını hızlıca tarar. Test kapsamı, proje riskine göre bu yöntemlerin kombinasyonuyla planlanır.",
    faq: [
      { question: "Statik ve dinamik yükleme testi arasındaki fark nedir?", answer: "Statik test, kazığa fiziksel olarak kademeli yük uygulayıp oturmayı ölçer; en doğrudan yöntemdir. Dinamik test ise darbe sırasında oluşan dalga verilerinden kapasiteyi tahmin eder; daha hızlı ve ekonomiktir." },
      { question: "PIT testi ne işe yarar?", answer: "Düşük gerilme bütünlük testi (PIT), kazık boyunca süreklilik ve olası kesit kayıpları/çatlakları hasarsız biçimde tarar; kazık kalitesinin hızlı kontrolünü sağlar." },
      { question: "Her kazık test edilmeli mi?", answer: "Genellikle hayır; test sayısı projedeki toplam kazık adedine, riske ve şartname gerekliliklerine göre örnekleme mantığıyla belirlenir. Bütünlük testleri daha geniş kapsamda uygulanabilir." },
      { question: "Test raporu neden bağımsız olmalı?", answer: "Bağımsız test ve raporlama, tarafsız bir kalite güvencesi sağlar ve yatırımcı, tasarımcı ile idare arasında güvenilir bir referans oluşturur." }
    ]
  },
  {
    slug: "zemin-etudu",
    key: "svc_zemin_etudu",
    icon: Compass,
    title: "Zemin Etüdü",
    summary: "Sondaj, arazi ve laboratuvar deneyleriyle zeminin mühendislik parametrelerini belirleyen geoteknik araştırma hizmeti.",
    detail: "Yapı ruhsatı ve güvenli temel tasarımı için zorunlu; sağlıklı bir zemin modeli kurmanın ilk ve en kritik adımı.",
    specs: ["Sondaj ve arazi deneyleri (SPT, CPT)", "Laboratuvar indeks ve mukavemet deneyleri", "Geoteknik rapor ve tasarım parametreleri"],
    applications: [
      "Yapı ruhsatına esas zemin ve temel etüdü",
      "Sıvılaşma ve oturma analizi için veri toplama",
      "Temel tipi seçimine yönelik parametre belirleme",
      "Zemin iyileştirme yönteminin seçimine altlık",
      "Şev ve istinat yapıları için stabilite verisi",
      "Mevcut yapıların zemin kaynaklı sorunlarının teşhisi"
    ],
    advantages: [
      "Güvenli ve ekonomik temel tasarımının temeli",
      "Sıvılaşma, oturma ve taşıma gücü risklerinin önceden tespiti",
      "Doğru zemin iyileştirme yönteminin seçimine altlık",
      "Yönetmeliğe (TBDY 2018) uygun sınıflandırma",
      "İhale öncesi gerçekçi metraj ve maliyet öngörüsü",
      "Sürprizleri ve sonradan maliyet artışlarını azaltır"
    ],
    processSteps: [
      { title: "Ön Değerlendirme ve Planlama", description: "Proje tipi ve saha koşullarına göre sondaj sayısı, derinliği ve deney programı planlanır." },
      { title: "Arazi Çalışmaları", description: "Sondaj, SPT/CPT ve gerektiğinde jeofizik ölçümlerle zemin profili ve yeraltı suyu belirlenir." },
      { title: "Laboratuvar Deneyleri", description: "Alınan numuneler üzerinde indeks, mukavemet ve konsolidasyon deneyleri yapılır." },
      { title: "Analiz ve Modelleme", description: "Veriler değerlendirilerek zemin modeli, tasarım parametreleri ve risk değerlendirmesi oluşturulur." },
      { title: "Geoteknik Rapor", description: "Bulgular, temel önerileri ve tasarım parametreleri yönetmeliğe uygun raporla sunulur." }
    ],
    technicalNote: "Zemin etüdünün kalitesi; sondaj sayısı ve derinliği, deney çeşitliliği ve raporun tasarım parametrelerini ne kadar net verdiğiyle ölçülür. TBDY 2018 kapsamında yerel zemin sınıfı, sıvılaşma değerlendirmesi ve tasarım spektrumu için yeterli derinlik ve veri esastır. Yetersiz etüt, ilerleyen aşamalarda maliyeti çok daha yüksek sürprizlere yol açar.",
    faq: [
      { question: "Zemin etüdü yasal olarak zorunlu mu?", answer: "Evet. Yapı ruhsatı için zemin ve temel etüdü zorunludur. Bunun yanında güvenli tasarım için yeterli sondaj ve deney yapılması teknik olarak da kritiktir." },
      { question: "Kaç sondaj gerekir?", answer: "Sondaj sayısı ve derinliği; yapı büyüklüğü, yük durumu ve zemin değişkenliğine göre belirlenir. Yönetmelik asgari gereklilikleri sağlamak kadar zemin modelini güvenilir kurmak da önemlidir." },
      { question: "Zemin etüdü sıvılaşmayı gösterir mi?", answer: "Evet. Uygun derinlik ve deneylerle (SPT/CPT, yeraltı suyu) sıvılaşma potansiyeli değerlendirilir ve gerekli iyileştirme yöntemine altlık oluşturulur." },
      { question: "Etüt sonrası zemin iyileştirme gerekir mi?", answer: "Etüt sonucuna bağlıdır. Zayıf, gevşek veya sıvılaşmaya yatkın zeminlerde iyileştirme veya uygun temel sistemi önerilir; sağlam zeminlerde gerekmeyebilir." }
    ]
  },
  {
    slug: "tas-kolon",
    key: "svc_tas_kolon",
    icon: Network,
    title: "Taş Kolon",
    summary: "Yumuşak zemine sıkıştırılmış çakıl/kırmataş kolonları teşkil ederek taşıma gücünü artıran ve drenaj sağlayan iyileştirme yöntemi.",
    detail: "Yumuşak kil ve gevşek dolgu zeminlerde oturmayı azaltan, sıvılaşma direncini artıran ve hızlı konsolidasyon sağlayan çözüm.",
    specs: ["Vibro yerleştirme (ıslak/kuru sistem)", "Drenaj ve taşıma gücü artışı", "Sıvılaşma direncine katkı"],
    applications: [
      "Yumuşak kil ve gevşek zeminlerde geniş taban alanlı yapılar",
      "Depo, lojistik ve endüstriyel platform temelleri",
      "Dolgu altı zemin iyileştirmesi",
      "Sıvılaşmaya yatkın zeminlerde direnç artırımı",
      "Yol ve demiryolu dolgusu altında oturma kontrolü",
      "Tank ve silo temel zeminlerinin güçlendirilmesi"
    ],
    advantages: [
      "Oturma ve fark oturmayı belirgin biçimde azaltır",
      "Kolonlar drenaj görevi görerek konsolidasyonu hızlandırır",
      "Sıvılaşma direncini artırır",
      "Doğal agrega kullanımıyla çevre dostu çözüm",
      "Geniş alanlarda hızlı ve ekonomik uygulama",
      "Taşıma kapasitesini artırarak temel boyutlarını optimize eder"
    ],
    processSteps: [
      { title: "Zemin Modeli ve Tasarım", description: "Zemin parametrelerine göre kolon çapı, aralığı ve derinliği ile hedef iyileştirme oranı belirlenir." },
      { title: "Saha Aplikasyonu", description: "Kolon eksenleri aplikasyon edilir ve vibro ekipmanı konumlandırılır." },
      { title: "Delgi / Vibro Yerleştirme", description: "Vibratör zemine indirilir; ıslak veya kuru sistemle boşluk açılır." },
      { title: "Agrega Besleme ve Sıkıştırma", description: "Çakıl/kırmataş kademeli beslenerek sıkıştırılır ve yanal zemine kenetlenmiş kolon oluşturulur." },
      { title: "Kalite Kontrol", description: "Agrega sarfı, sıkıştırma enerjisi ve kolon geometrisi kayıt altına alınır; gerektiğinde yükleme deneyi yapılır." }
    ],
    technicalNote: "Taş kolon, özellikle yumuşak kil ve gevşek siltli-kumlu zeminlerde oturma kontrolü ve sıvılaşma azaltımı için etkilidir. Çok yumuşak, yanal destek sağlayamayan zeminlerde kolon şişmesi (bulging) riskine karşı geotekstil kılıflı (geosentetik ankastre) taş kolon çözümleri değerlendirilebilir. Kolon aralığı ve çapı, hedef iyileştirme oranına göre tasarlanır.",
    faq: [
      { question: "Taş kolon hangi zeminlerde uygundur?", answer: "Yumuşak kil, gevşek silt ve kumlu zeminlerde etkilidir. Çok yumuşak, yanal destek vermeyen zeminlerde geotekstil kılıflı taş kolon tercih edilebilir." },
      { question: "Taş kolon sıvılaşmayı önler mi?", answer: "Taş kolonlar hem drenaj sağlayarak boşluk suyu basıncını azaltır hem de zemin rijitliğini artırarak sıvılaşma direncine katkıda bulunur." },
      { question: "Taş kolon mu DSM mi tercih edilmeli?", answer: "Karar zemin tipine ve hedefe bağlıdır. Taş kolon drenaj ve doğal agrega avantajı sunar; DSM ise daha yüksek ve kontrollü mukavemet sağlar. Proje koşulları belirleyicidir." },
      { question: "Oturmayı ne kadar azaltır?", answer: "İyileştirme oranı; kolon çapı, aralığı ve zemin özelliklerine göre değişir ve projeye özel analizle belirlenir. Doğru tasarımla oturma önemli ölçüde sınırlandırılır." }
    ]
  },
  {
    slug: "diafram-duvar",
    key: "svc_diafram_duvar",
    icon: Building2,
    title: "Diafram Duvar",
    summary: "EN 1538 ve DIN 4126 normlarında, hidrolik freze (trench cutter) veya kepçe ile bentonit süspansiyonu altında 30-70 m derinliğe kadar inşa edilen yüksek rijitlikli ve su geçirimsiz monolitik betonarme diyafram duvar mühendisliği.",
    detail: "Diyafram duvar (slurry wall / diaphragm wall); EN 1538 ve DIN 4126 standartlarına uygun olarak, yüksek yeraltı suyu bulunan sahalarda ve derin kent içi metro/istasyon kazılarında hem en rijit iksa perdesi hem de nihai yapının kalıcı taşıyıcı bodrum perdesi olarak inşa edilen sürekli betonarme duvardır. Bauer BC 40 / Soilmec SC-130 hidrolik frezeler (trench cutter / hydrofraise) ile sert kaya birimlerinde (qu > 50-150 MPa) dahi ters sirkülasyonlu (reverse circulation) 500 m³/saat çamur tahliyesiyle derin paneller açılır. İki eksenli gerçek zamanlı eğimölçerler ve hidrolik yönlendirme kanatçıklarıyla düşeylik sapması %0.2'nin (her 50 metrede maksimum 10 cm) altında tutulur. CWS (Continuous Waterstop) contalı kilitler veya freze ile birincil panellerin 15-20 cm tıraşlanması (overcutting) sayesinde metro istasyonlarında ve derin otoparklarda sıfır su sızıntılı geçirimsizlik perdesi elde edilir.",
    specs: ["EN 1538 & DIN 4126 Standartları", "Hidrolik Freze (Trench Cutter) & Reverse Circulation", "Bi-Axial Düşeylik Kontrolü (≤ %0.2) & CWS Kilit"],
    applications: [
      "Çok katlı gökdelenler ve derin bodrumlu kent içi rezidans kazıları",
      "Metro istasyonları, yeraltı aktarma merkezleri ve demiryolu tünel portalları",
      "Yüksek yeraltı su tablası ve deniz kıyısı liman, tersane ve rıhtım batardoları",
      "Top-down inşaat metodolojisine entegre ana taşıyıcı düşey yapı perdesi",
      "Nükleer santral, baraj temelleri ve çevre kirleticilerini hapseden geçirimsiz cutoff perdeleri",
      "Hassas tarihi binalara ve aktif raylı sistem hatlarına komşu sıfır-deplasman kazıları"
    ],
    advantages: [
      "En Yüksek Yapısal Rijitlik: Fore kazıklı perdelere kıyasla kazı kaynaklı yanal zemin hareketlerini ve komşu bina oturmalarını minimuma indirme",
      "Mutlak Su Geçirimsizliği: CWS elastomerik su tutucu kilitler ve freze ile panel overcutting sayesinde su akiferlerini tamamen bloke etme",
      "Kalıcı Taşıyıcı Duvar Fonksiyonu: Nihai binanın kalıcı taşıyıcı bodrum dış perdesi olarak çalışarak kalıp ve çift cidarlı beton işçiliğini sıfırlama",
      "Hidrolik Freze (Hydrofraise) Üstünlüğü: Standart kepçelerin delemediği sert kaya tabakalarını 70 metre derinliğe kadar hassas kesebilme",
      "Gerçek Zamanlı İki Eksenli Düşeylik Düzeltmesi: Bi-axial inklinometreler ve kuyu içi yönlendirme kanatçıklarıyla düşeylik sapmasını ≤ %0.2 ile sınırlandırma",
      "Büyük Taşıma Kapasitesi: Ağır süper-strüktür kolon yüklerini doğrudan taşıyabilen barret (barrette pile) temel olarak kullanılabilme"
    ],
    processSteps: [
      { title: "Kılavuz Duvar (Guide Wall) İnşası", description: "Hafriyat hattı boyunca 1.0-1.5 m derinliğinde betonarme kılavuz duvarlar inşa edilerek panel ekseni ve yüzey zemin stabilitesi sabitlenir." },
      { title: "Bentonitli Hendek Kazısı (DIN 4126)", description: "Panel içi sürekli bentonit süspansiyonu ile doldurularak hidrostatik çamur basıncı dengesi (Δh ≥ 1.50 m) altında freze veya kepçe ile kazı yürütülür." },
      { title: "Çamur Arıtma (Desanding) ve Birleşim Kilitleri", description: "Kum ayrıştırıcı (desander) ünitelerle çamurdaki kum oranı <%3 seviyesine indirilir; CWS kilit panjurları veya stop-end boruları yerleştirilir." },
      { title: "Ağır Donatı Kafesi İndirilmesi (Tandem Lifting)", description: "25 ila 45 tonluk devasa donatı kafesleri bükülmeyi önlemek için çift vinçle (tandem) kaldırılarak lazer doğrultusunda hendek içine indirilir." },
      { title: "Çift Tremie ile Senkronize Betonlama", description: "İki adet tremie borusuyla beton eş zamanlı olarak tabandan yukarı basılır; yükselen bentonit çamuru emilerek geri kazanım havuzuna aktarılır." }
    ],
    technicalNote: "DIN 4126 ve EN 1538 normlarına göre hendek stabilitesi için bentonit çamuru seviyesi, yeraltı su tablasının en az 1.50 m üzerinde (Δh ≥ 1.50 m) tutulmalıdır. Çamur yoğunluğu 1.04-1.12 g/cm³, Marsh hunisi viskozitesi 32-50 saniye ve kum oranı <%3 olmalıdır; aksi halde donatı kafesi tabana inmez veya beton dökümünde kum cepleri oluşur. Geniş panellerde (≥ 5.0 m) beton yükselme hızının homojen olması ve soğuk derz oluşmaması için çift tremie borusu ile senkronize döküm zorunludur. Düşeylik kontrolü freze gövdesindeki bi-axial inklinometre sensörleriyle anlık takip edilmelidir.",
    faq: [
      { question: "Diyafram duvar ile kesişen fore kazık arasındaki mühendislik farkı nedir?", answer: "Kesişen kazıklarda kuyu birleşimlerinde dikey sapma sebebiyle derz açılma ve su sızma riski vardır. Diyafram duvarlar ise kesintisiz paneller halinde imal edilir, eğilme rijitliği fore kazığa göre katbekat yüksektir ve CWS contaları sayesinde yeraltı otoparklarında sıfır su sızıntısı sağlar." },
      { question: "Hidrolik freze (trench cutter) hangi zeminlerde zorunludur?", answer: "Standart mekanik kepçeler (grab) sert konglomera, andezit, bazalt veya 50 MPa'yı aşan sert kaya tabakalarında ilerleyemez. Hidrolik freze elmas uçlu kesici tamburlarıyla bu sert katmanları ufalayarak ters sirkülasyonla dışarı emer ve 40-70 metreye kadar iner." },
      { question: "Diyafram duvar kalıcı bina dış duvarı olarak kullanılabilir mi?", answer: "Evet, metro istasyonlarında ve çok katlı bodrumlu rezidanslarda standart çözümdür. İç tarafa ayrıca kalıp çakıp perde dökülmesine gerek kalmaz; su yalıtımlı panel derzleri ve brüt betonarme yapısıyla kalıcı istinat görevini üstlenir." },
      { question: "Bentonit çamuru hendek göçmesini nasıl engeller?", answer: "Bentonit çamuru zemin yüzeyine ince ve geçirimsiz bir filtre keki (mud cake) bırakır. Çamur seviyesi yeraltı suyundan yüksek tutulduğunda hidrostatik basınç zemini dışa doğru iter ve onlarca metre derinlikteki hendek kalıpsız olarak göçmeden açık kalır." }
    ]
  },
  {
    slug: "palplans",
    key: "svc_palplans",
    icon: ShieldCheck,
    title: "Palplanş (Çelik İksa)",
    summary: "Yüksek yeraltı suyu ve dar kazı sahalarında titreşimli/titreşimsiz çakım yöntemiyle uygulanan su geçirimsiz çelik iksa perdesi.",
    detail: "Palplanş çelik profilleri (Larssen/Arcelor) vibro çakıcı vinçler ve çene sistemleriyle birbirine kenetlenerek hızlı, yeniden kullanılabilir ve yüksek su geçirimsizliği sağlayan derin kazı perde iksası oluşturur.",
    specs: ["Larssen & Z Profil Çelik Palplanş", "Vibro Çakıcı Vinç ve Hidrolik Pres", "Su Geçirimsiz Kenetli Perde İksa"],
    applications: [
      "Liman, rıhtım, kanal ve su yapılarında su kesici çelik iksa",
      "Derin kazı ve dar kentsel şantiyelerde palplanş perde",
      "Yeraltı su seviyesi yüksek sahalarda kuru kazı alanı sağlama",
      "Köprü ayağı ve nehir içi yapı etrafında batardo (cofferdam) imalatı",
      "Boru hattı ve altyapı hendek kazılarında geçici palplanş destek",
      "Acil şev kayması ve heyelan önleme çelik perdeleri"
    ],
    advantages: [
      "Yüksek Su Geçirimsizliği: Kenetleme (interlock) detayı ve kenet dolgusu ile su girişi büyük ölçüde sınırlandırılır",
      "Hızlı İmalat ve Sökülebilirlik: Kazı bittikten sonra çekilip başka projede tekrar kullanılır",
      "Dar Sahalarda Minimum Hafriyat: Kazı genişliği gerektirmez",
      "Yüksek Çelik Eğilme Rijitliği: Yanal toprak basınçlarına karşı dayanıklı"
    ],
    processSteps: [
      { title: "Aplikasyon ve Kılavuz Kiriş", description: "Palplanş aksonografik hattı çizilir ve dikey çakım kılavuz kirişleri yerleştirilir." },
      { title: "Kenetleme ve Vibro Çakım", description: "Larssen çelik profiller birbirine kenetlenerek yüksek frekanslı vibro çakıcı ile hedeflenen kotuna kadar çakılır." },
      { title: "Kazı ve Göğüsleme/Ankraj", description: "Kazı kademeli yapılır; gerekirse çelik kuşak kirişi, ankraj veya boru payanda ile desteklenir." },
      { title: "Kazı Sonrası Söküm (Opsiyonel)", description: "Nihai yapı tamamlandıktan sonra vibro çektirici ile çekilerek başka projede değerlendirilir." }
    ],
    technicalNote: "Palplanş tasarımı EN 12063 ve Eurocode 3 Part 5 standartlarına göre yapılır. Çakım esnasında çevre yapılara titreşim hassasiyeti varsa hidrolik pres (press-in driver) yöntemi seçilmelidir.",
    faq: [
      { question: "Palplanş m2 fiyatı ne kadar?", answer: "Palplanş maliyeti; profil tipi (Larssen 603/604 vb.), çakılacak derinlik, zemin sertliği, geçici (kiralık) veya kalıcı (satın alma) kullanım durumuna göre belirlenir. YER6, projenize özel en ekonomik m2 fiyatını sunar." },
      { question: "Palplanş çakımı titreşim yapar mı?", answer: "Standart yüksek frekanslı vibro çakıcılar belirli bir titreşim üretir. Çevre yapılara yakın veya hassas sahalarda titreşimsiz hidrolik pres (press-in) çakım makineleri kullanılır." },
      { question: "Palplanş suyu tamamen keser mi?", answer: "Kenetli palplanş perdesi su girişini büyük ölçüde sınırlar; kenet (interlock) aralarına uygulanan su tutucu gres veya poliüretan mastik sızdırmazlığı belirgin biçimde artırır. Ancak kenetli sistemlerde sınırlı sızıntı her zaman olasıdır; bu nedenle derin kazılarda genellikle bir drenaj ve pompaj planı birlikte kurgulanır. Gereken geçirimsizlik düzeyi, zemin ve su koşullarına göre projede tanımlanır." }
    ]
  }
];

export const standaloneServices = [
  {
    slug: "bina-alti-jet-grout",
    key: "svc_bina_alti_jet_grout",
    icon: Building2,
    title: "Bina Altı Jet Grout & Temel İyileştirme",
    summary: "Elektrikli jet grout makineleri, uygulama noktasında doğrudan dizel egzozu oluşturmayan çalışma, düşük gürültü ve gerçek zamanlı izleme ile işletmedeki binalarda temel güçlendirmeyi destekler.",
    detail: "Bina altı jet grout (underpinning); aktif kullanılan binalar, santral yapıları, veri merkezleri ve tarihi yapılarda temel altı taşıma kapasitesini artırmak ve diferansiyel oturmaları azaltmak için değerlendirilen düşük titreşimli bir hidro-enjeksiyon yöntemidir. Elektrikli jet grout makineleri, ardışık/şaşırtmalı imalat sekansı, enstrümantasyon ve sahada kalibre edilen deneme kolonları; proje özelindeki oturma, kabarma ve yapısal hareket risklerinin yönetilmesini destekler.",
    specs: ["Elektrikli Jet Grout Rigs (Doğrudan Dizel Egzozu Yok & Düşük Titreşim)", "Proje Riskine Göre Gerçek Zamanlı İzleme", "Şaşırtmalı/Ardışık Kolon İmalat Protokolü"],
    applications: [
      "Aktif kullanılan Türk Telekom binaları, veri merkezleri ve santral tesisleri",
      "Bodrum tavan yüksekliği kısıtlı (2.5 - 3.5m) kapalı mekanlarda temel güçlendirme",
      "Tarihi eser, anıt ve hassas cihaz barındıran endüstriyel tesis altı ıslahı",
      "Diferansiyel oturma yaşayan veya kat ilavesi planlanan binalarda zemin takviyesi",
      "Yeraltı su seviyesinin yüksek olduğu bodrum katlarda sızdırmazlık ve underpinning çözümleri",
      "Sıvılaşma riski yüksek alüvyal zeminlerde bina altı zemin rijitleştirmesi"
    ],
    advantages: [
      "Düşük Titreşimli Yöntem: Darbeli ve çakma sistemlere göre titreşim etkisi düşüktür; bina strüktürü ve hassas elektronik cihazlar izleme planıyla korunur.",
      "Elektrikli Makine Teknolojisi: Uygulama noktasında doğrudan dizel egzoz emisyonu oluşturmaz; kapalı alan havalandırma ve gürültü planını destekler.",
      "Oturma (Settlement) ve Kabarma (Heave) Kontrolü: 400-600 bar yüksek basınç enjeksiyonunda spoil (geri dönüş çamuru) kanalları sürekli açık tutularak zemin yükselmesi engellenir.",
      "Ardışık (Dama Düzeni) İmalat Sekansı: Yan yana kolonlar aynı anda yapılmaz; proje şartlarına göre kolon aralığı ve priz süresi belirlenerek oturma riski azaltılır.",
      "Gerçek Zamanlı Monitoring (Sensör Takibi): İnklinometre, oturma plakaları ve tiltmetre ölçümleriyle milimetrik bina deplasmanı anlık izlenir, eşik değerinde otomatik durdurma yapılır.",
      "Deneme Kolonları (Trial Columns): İmalat öncesi basınç, rpm ve çekme hızı gibi parametreler sahada sınanarak tasarım kabulleri doğrulanır."
    ],
    processSteps: [
      { title: "Mühendislik Veri ve Saha Analizi", description: "Zemin etüt raporu (SPT/CPT), mevcut temel/bodrum kotları ve mimari-statik projeler YER6 mühendislerince incelenerek yapıya özel uygulama modeli tasarlanır." },
      { title: "Saha Deneme Kolonları (Trial Column)", description: "Proje sahasında önceden belirlenen noktada pilot kolon imal edilir. Jet enjeksiyon basıncı, tij dönüş hızı (rpm) ve çekme hızı zemin şartlarına göre sahada kalibre edilir." },
      { title: "Elektrikli Ekipman Kurulumu ve Sensör Mobilizasyonu", description: "Uygulama noktasında doğrudan dizel egzozu oluşturmayan elektrikli jet grout makinesi mobilize edilir; proje risk sınıfına göre inklinometre, oturma plakaları ve optik izleme donanımları kurulur." },
      { title: "Şaşırtmalı/Ardışık Jet Grout İmalatı", description: "Yan yana kolonlar aynı gün imal edilmez. Dama düzeninde en az 2 kolon boşluk bırakılarak delgi yapılır ve 24 saat priz süresinin ardından ara kolonlar tamamlanır." },
      { title: "Kesintisiz Spoil ve Basınç Kontrolü", description: "400-600 bar basınçla jetleme yapılırken kuyu ağzından spoil (çamur) geri dönüşü anlık takip edilir. Dönüşün kesilmesi durumunda hidro-fraktür ve kabarmayı önlemek için enjeksiyon derhal kesilir." },
      { title: "Karot Alımı ve Kalite Doğrulama Raporu", description: "Tamamlanan kolonlardan 7-28 gün sonra elmas uçlu karot alınarak serbest basınç dayanımı (UCS) laboratuvarda test edilir ve mühendislik onay raporuyla teslim edilir." }
    ],
    technicalNote: "Bina altı jet grout uygulamalarında (underpinning) temel mühendislik hedefi; delgi sırasında oluşabilecek lokal oturma ile yüksek enjeksiyon basıncının killi zeminlerde tetikleyebileceği hidro-fraktür ve taban kabarması risklerini birlikte yönetmektir. İlgili teknik kılavuzlara göre yüzeye malzeme (spoil) çıkışı durduğunda enjeksiyon durdurulmalı ve parametreler yeniden değerlendirilmelidir. Elektrikli makineler, enstrümantasyon takibi ve ardışık döküm disiplini risklerin izlenip azaltılmasını destekler.",
    faq: [
      { question: "Bina altı jet grout uygulaması mevcut binaya zarar verir mi?", answer: "Jet grout, darbeli veya çakma sistemlere göre düşük titreşimli bir yöntemdir; ancak risk hiçbir zaman sıfır değildir. Basınç, sıra, priz süresi ve durdurma eşikleri proje özelinde belirlenir; oturma, kabarma ve çatlak riskleri uygun enstrümantasyonla izlenir." },
      { question: "Neden elektrikli jet grout makinesi tercih edilir?", answer: "Kapalı bodrum katlarında ve havalandırması kısıtlı tesislerde elektrikli makineler uygulama noktasında doğrudan dizel egzoz emisyonu oluşturmaz. Ekipman seçimi yine de elektrik altyapısı, havalandırma, gürültü ve iş güvenliği planıyla birlikte yapılmalıdır." },
      { question: "Bina altı jet grout ile oturma (settlement) ve kabarma (heave) nasıl önlenir?", answer: "Killi zeminlerde yüksek basınç nedeniyle kabarmayı engellemek için enjeksiyon debisi kademeli ayarlanır ve spoil (çamur) yolu sürekli açık tutulur. Oturmayı engellemek için ise yan yana kolonlar aynı anda yapılmaz (dama düzeni) ve en az 24 saat priz beklenir." },
      { question: "Proje öncesinde mühendislerinize hangi belgeleri sunmalıyız?", answer: "Sağlıklı bir teknik teklif ve risk değerlendirmesi için: 1) Akredite zemin etüt raporu (sondaj, SPT/CPT verileri), 2) Mevcut temel ve mimari projeler, 3) Temel kotları ve bodrum tavan yüksekliklerinin paylaşılması yeterlidir." },
      { question: "Kesintisiz çalışan hassas tesislerde uygulama nasıl yürütülür?", answer: "Elektrikli makineler, gürültü kontrolü, düşük titreşimli delgi ve enstrümantasyon birlikte planlanır. İşletme sürekliliği hedefi; tesis yönetimiyle hazırlanacak çalışma izinleri, durdurma eşikleri ve acil durum planına bağlıdır." },
      { question: "Bina altı jet grout kolonlarının kalitesi nasıl doğrulanır?", answer: "İmalattan 7 ila 28 gün sonra bina altındaki jet grout kolonlarından Karot alınarak Tek Eksenli Basınç Dayanımı (UCS) testleri yapılır ve TBDY 2018 normlarına uygun olarak raporlanır." }
    ]
  },
  {
    slug: "cfa-kazik",
    key: "svc_cfa",
    icon: Drill,
    title: "CFA Kazık & Zemin Güçlendirme",
    summary: "Continuous Flight Auger (Sürekli Burgulu Kazık) teknolojisi ile muhafaza borusuz, yüksek hızlı ve düşük titreşimli derin temel çözümleri.",
    detail: "CFA Kazık (Continuous Flight Auger / Sürekli Burgulu Kazık), uygun zemin koşullarında muhafaza borusu veya bentonit çamuru kullanmaksızın içi boş helezon burgu ile delgi yapılan bir kazık yöntemidir. Delgi hedeflenen kota ulaştığında beton pompalanırken burgu kontrollü olarak yukarı çekilir ve ardından taze betona donatı kafesi yerleştirilir. Üretim hızı ve ekipman seçimi zemin profili, kazık geometrisi, beton lojistiği ve saha koşullarına göre belirlenir.",
    specs: ["EN 1536 ve Proje Şartnamesine Göre CFA İmalatı", "Anlık Dijital Veri Kaydı (Data Logger / Tork & Beton Basıncı)", "Muhafaza Borusuz, Saha Koşullarına Bağlı Üretim"],
    applications: [
      "Yüksek katlı konut, ticari rezidans ve AVM projelerinde CFA derin temel kazıkları",
      "Yumuşak kil, silt ve akıntılı gevşek kum sahalarında muhafaza borusuz kazık imalatı",
      "Deprem ve sıvılaşma riski yüksek alüvyon sahalarda bina yüklerinin derin sağlam kayaya aktarılması",
      "Gürültü ve vibrasyon kısıtlaması olan şehir içi şantiyelerde titreşimsiz delgi",
      "Sanayi tesisleri, fabrika temelleri ve ağır makine platformlarında oturma kontrolü",
      "Derin kazı iksa sistemlerinde ankrajlı CFA kazık perdeleri"
    ],
    advantages: [
      "Muhafaza Borusu (Casing) ve Bentonit Çamuru Gerektirmez: Saha temizliğini korur ve çamur arıtma maliyetlerini ortadan kaldırır.",
      "Yüksek İmalat Potansiyeli: Uygun zemin, kazık geometrisi ve beton lojistiğinde kesintisiz delgi-betonlama çevrimi üretim hızını artırabilir.",
      "Düşük Titreşim ve Gürültü: Çakma ve darbeli yöntemlere göre titreşim etkisi düşüktür; komşu yapılar ve altyapı hatları proje özelinde izlenir.",
      "Gerçek Zamanlı Dijital Takip (Automated Data Logger): Delgi torku, burgu çekme hızı, beton basıncı ve hacmi izlenerek boğulma (necking) riski azaltılır.",
      "Süreklilik ve Kalite Kontrolü: Beton pompalama işleminin delgi ucu kuyu tabanındayken başlaması, kuyu tabanında gevşek zemin birikimi riskini sınırlar.",
      "Uluslararası kabul testleri (PIT - Kazık Bütünlük Testi ve Statik Yükleme Testleri) ile üretimin kalitesi belgelenir."
    ],
    processSteps: [
      { title: "1. Sürekli Burgu ile Kontrollü Delgi (Tapa Korumalı)", description: "Uç tapasıyla kapatılmış içi boş helezon burgu (hollow-stem auger), Bauer BG serisi CFA makinesiyle kritik ilerleme hızı korunarak hedef taban kotuna kadar muhafaza borusuz sürülür." },
      { title: "2. Taban Basıncı Kurulumu ve Pozitif Basınçlı Betonlama", description: "Taban kotunda sabit/mobil beton pompasıyla EFFC/DFI uyumlu S4/S5 (Dmax ≤ 16 mm) beton şafttan basılır; deveboynunda 1–3 bar pozitif basınç doğrulandıktan sonra uç tapa açılır." },
      { title: "3. Senkronize Burgu Çekimi ve 20 cm Dijital Data Logger", description: "Burgu asla ters döndürülmeden pompa debisiyle senkronize çekilir; her 20 cm derinlik diliminde basınç ve aşırı betonlama (%10–25 overbreak) dijital kayıtla doğrulanır." },
      { title: "4. Ön İmalatlı Donatı Kafesinin Taze Betona Daldırılması", description: "Kuyu ağzı hafriyatı sıyrılıp temiz beton taşması sağlandıktan sonra 10–15 dakika içinde kaynaklı rijitleştirme çemberli ve 75 mm tekerlekli paspaylı kafes (14 m üstünde hidrolik vibratörle) indirilir." },
      { title: "5. Kazık Başı Kırımı, PIT Süreklilik ve Yükleme Testleri", description: "Beton prizini aldıktan sonra üst 40–50 cm kirlenmiş beton kesme kotuna kadar kırılır; %100 PIT (ASTM D5882) ve proje gereğine göre TIP veya Statik Yükleme Testi ile kabul tamamlanır." }
    ],
    technicalNote: "CFA kazık imalatında kuyu delgi boyunca hiç açık gözle görülmediği için en kritik geoteknik gereklilikler: 20 cm dilim bazında dijital Data Logger (basınç, hacim, tork, çekim hızı), EFFC/DFI uyumlu S4/S5 (Dmax ≤ 16 mm, filtrasyon kaybı ≤ 22 ml) beton reçetesi ve TS EN 1536 gereği en az 75 mm paspayıdır. Sert kaya (qu > 15–25 MPa), iri bloklu zemin veya 24 m üstü tam boy ağır deprem kafesi gereken sahalarda CFA yerine Rotary Fore Kazık seçilmelidir.",
    faq: [
      { question: "CFA kazık nedir ve sürekli burgulu kazık nasıl çalışır?", answer: "CFA (Continuous Flight Auger / Sürekli Burgulu Kazık), muhafaza borusu veya bentonit çamuru kullanmadan içi boş tek parça helezon burgu ile delgi yapılıp, burgu kontrollü pozitif beton basıncı altında çekilirken alttan üste betonlanan ve hemen ardından donatı kafesi taze betona daldırılan hızlı derin temel sistemidir." },
      { question: "CFA kazık yapan firmalar seçilirken nelere dikkat edilmelidir?", answer: "En kritik 4 kriter: (1) Her kazık için 20 cm dilimde basınç ve aşırı betonlama grafiği üreten otomatik dijital Data Logger (B-Tronic/Jean Lutz), (2) Özmal yüksek torklu CFA makine parkı (Bauer BG 18/28 H sınıfı), (3) S4/S5 Dmax ≤ 16 mm priz geciktiricili beton reçetesi ve (4) İmalat sonrası %100 PIT bütünlük testi raporlamasıdır." },
      { question: "CFA kazık ile klasik fore kazık arasındaki fark nedir?", answer: "Klasik fore kazıkta önce kuyu (kılıf veya bentonitle) açılır, sonra donatı indirilir, en son tremi borusuyla beton dökülür. CFA'da ise burgu çekilirken beton alttan basılır ve donatı taze betona sonradan daldırılır. Uygun zeminde CFA 2–2,5 kat daha hızlıdır, bentonit çamuru çıkarmaz; ancak sert kaya, iri blok ve >32 m derinliklerde Rotary Fore Kazık zorunludur." },
      { question: "CFA kazık 2026 işçilik ve metre maliyeti nasıl belirlenir?", answer: "2026 yılında sadece CFA delgi ve uygulama işçiliği çapa (Ø40–Ø120 cm), boya (>18 m Kelly uzatma) ve zemin sertliğine göre fore kazıktan bir tık daha ekonomik olup yaklaşık 500–1.500 ₺/m + mobilizasyon bandındadır. Beton, zorunlu pompa ve donatı dahil ön bütçeyi [CFA Kazık Maliyet Hesaplayıcısı](/hesaplama/cfa-kazik-maliyet-hesaplama/) üzerinden anlık hesaplayabilirsiniz." },
      { question: "CFA kazıkta beton pompası neden zorunludur?", answer: "CFA kazıkta akışkan S4/S5 beton, burgunun içi boş merkez şaftından pozitif basınçla (1–3 bar) kuyu tabanına pompalanır. Bu nedenle şantiyede çalışma boyunca sabit veya mobil beton pompası zorunludur; sözleşmede pompa işveren veya yüklenici kapsamında net tanımlanır." },
      { question: "CFA kazık sert kayada veya bloklu zeminde yapılabilir mi?", answer: "Hayır. Sert kaya (qu > 15–25 MPa), iri çakıl/blok (boulder) ve kontrolsüz kaba inşaat molozunda sürekli helezon burgu ilerleyemez ve uç hasarı oluşur. Bu zeminlerde dürüst mühendislik çözümü kaya matkaplı [Fore Kazık](/services/fore-kazik/) imalatıdır." },
      { question: "CFA kazıkta donatı kafesi kaç metreye kadar indirilebilir?", answer: "S4/S5 akışkan ve priz geciktiricili beton içinde donatı kafesi kendi ağırlığıyla (yerçekimiyle) genellikle 10–15 m'ye, hidrolik kafes vibratörü ve kaynaklı rijitleştirme çemberiyle 18–24 m'ye kadar indirilir. 24 m üzeri tam boy yoğun deprem kafeslerinde Fore Kazık tercih edilir." },
      { question: "Kesişen (Secant) CFA iksa duvarında plastik beton nedir?", answer: "Yüksek yeraltı sulu derin bodrum kazılarında su geçirimsiz iksa perdesi için her iki kazıktan biri donatısız, çimento-bentonit esaslı düşük dayanımlı plastik betonla (primer), diğeri ise primer kazığı keserek tam donatılı C30/37 betonla (sekonder) imal edilir. Ayrıntılar için [Kesişen CFA Kazık İksa Rehberi](/knowledge/kesisen-cfa-kazik-iksa-duvari/) sayfamızı inceleyebilirsiniz." },
      { question: "CFA kazıkta hangi kalite kontrol testleri yapılır?", answer: "İmalat sırasında her 20 cm'de dijital basınç/hacim Data Logger kaydı alınır; imalat sonrasında ise %100 PIT (ASTM D5882) bütünlük testi, kritik derin donatılı projelerde TIP (Termal Bütünlük Profili — ASTM D7949) ve proje şartnamesine göre Statik/Dinamik Yükleme Testi uygulanır." },
      { question: "Türkiye'nin hangi illerinde CFA kazık hizmeti veriyorsunuz?", answer: "YER6 Geoteknik, Ankara merkezli özmal makine parkuruyla İstanbul, İzmir, Bursa, Kocaeli, Sakarya, Tekirdağ, Adana, Mersin, Antalya, Konya ve Türkiye'nin 81 ilinde zemin etüdüne uygun projelerde anahtar teslim CFA kazık taahhüdü yürütür." }
    ]
  },
  {
    slug: "deep-soil-mixing",
    key: "svc_deep_soil",
    icon: Layers3,
    title: "Deep Soil Mixing (DSM Zemin İyileştirme)",
    summary: "Deep Soil Mixing (DSM), taşıma kapasitesini artırmak ve oturmaları kabul edilebilir proje limitlerine indirmek için değerlendirilen bir derin zemin karıştırma yöntemidir.",
    detail: "Deep Soil Mixing (DSM / Derin Zemin Karıştırma), mekanik karıştırma kanatları ile zayıf zemini çimento bazlı bağlayıcılarla yerinde harmanlayarak zemin-çimento kolonları üretir. Liman sahaları, lojistik depolar, yol yaklaşımları, sanayi parselleri ve alüvyal zeminlerde taşıma kapasitesi, oturma ve yanal yayılma hedefleri için proje özelinde değerlendirilebilir.",
    specs: ["BRN (Blade Rotation Number) Dijital Enerji Kontrolü", "Çift Milli (Twin Shaft) Yüksek Kapasiteli DSM Rig Makineleri", "FHWA ve Eurocode 7 Standartlarında Laboratuvar Mix Tasarımı"],
    applications: [
      "Lojistik depolar, AVM ve sanayi tesisleri altında derin zemin iyileştirmesi ve oturma kontrolü",
      "Körfez ve kıyı alüvyonlarında sıvılaşma ve yanal yayılmayı önleyici DSM grid (kafes) kolonları",
      "Otoyol, demiryolu dolguları ve köprü yaklaşım ramplarında diferansiyel oturma engelleme",
      "Derin kazı ve su yapılarında yeraltı suyu kesici perde (cutoff wall) imalatı",
      "Organik killi, siltli ve turba zeminlerde çimento-kireç karışımlı özel zemin ıslahı",
      "Hafriyat çıkarılması imkansız sahalarda atıksız ve temiz zemin güçlendirme"
    ],
    advantages: [
      "Hafriyatsız ve Çevreci: Zemini dışarı çıkarmadan yerinde karıştırır; hafriyat nakliyesi ve çamur arıtma maliyetlerini ortadan kaldırır.",
      "Yüksek İmalat Potansiyeli: Geniş platformlarda üretim hızı zemin türü, kolon geometrisi, ekipman ve bağlayıcı lojistiğine göre değerlendirilir.",
      "Yeraltı Suyu Kontrolü: Uygun tasarlanmış kesişen DSM kolonları düşük geçirgenlikli bariyer oluşturmak için kullanılabilir.",
      "Ölçülebilir Kolon Homojenliği: BRN, bağlayıcı dozajı ve karıştırma parametreleri dijital kayıtlarla izlenebilir; sonuçlar karot/UCS testleriyle doğrulanır.",
      "Derin Temel Alternatifi: Uygun zemin ve yük koşullarında kazıklı temel seçenekleriyle teknik ve ekonomik olarak karşılaştırılabilir."
    ],
    processSteps: [
      { title: "Zemin Karakterizasyonu ve Laboratuvar Mix Tasarımı", description: "Sahadan alınan zemin numuneleri üzerinde laboratuvarda farklı çimento dozajları denenerek hedef UCS dayanımı (1.0 - 3.0 MPa) belirlenir." },
      { title: "Saha Pilot İmalatı ve BRN Kalibrasyonu", description: "Deneme kolonları imal edilerek karıştırma bıçağının devir sayısı (RPM), inme ve çekme hızları sahada kalibre edilir." },
      { title: "Mekanik Karıştırma ve Düşük Basınçlı Enjeksiyon", description: "Çift milli yüksek torklu DSM helezonları zemini parçalayarak hedef kotuna inerken alttan 10-20 bar düşük basınçlı çimento şerbeti verilir." },
      { title: "Ters Yönlü Çekim ve Homojenizasyon", description: "Burgu hedef derinlikten yukarı çekilirken karıştırma sürdürülür; zemin ile bağlayıcının homojenliği üretim parametreleri ve saha testleriyle kontrol edilir." },
      { title: "Karot Alımı ve UCS Dayanım Doğrulaması", description: "İmalattan 28 gün sonra kolonlardan karot örneği alınarak laboratuvarda Tek Eksenli Basınç Testi (UCS) yapılır ve mühendislik onay raporu teslim edilir." }
    ],
    technicalNote: "Deep Soil Mixing (DSM) uygulamalarında kaliteyi etkileyen başlıca parametreler bıçak dönüş sayısı (BRN), bağlayıcı dozajı ve karıştırma enerjisidir. Hedef değerler zemin türü, ekipman geometrisi, laboratuvar karışım tasarımı ve deneme kolonlarıyla proje özelinde belirlenmelidir. Otomatik çimento debimetreleri ve tork sensörleri, metre başına bağlayıcı miktarı ile karıştırma parametrelerinin dijital olarak kayıt altına alınmasını destekler.",
    faq: [
      { question: "Deep Soil Mixing (DSM) nedir ve hangi projelerde tercih edilir?", answer: "DSM (Derin Zemin Karıştırma), yumuşak zeminlerin mekanik karıştırıcı kanatlarla çimento enjekte edilerek yerinde iyileştirilmesidir. Lojistik depolar, sanayi tesisleri, limanlar ve yol dolgularında oturma ve sıvılaşmayı engellemek için ilk tercih edilen ekonomik yöntemdir." },
      { question: "Deep Soil Mixing ile Jet Grouting arasındaki farklar nelerdir?", answer: "Jet Grout 400-600 bar yüksek hidro-basınçla zemini parçalar; DSM ise 10-20 bar gibi düşük basınçta mekanik kanatlarla karıştırır. DSM geniş alanlı killi sahalarda daha homojen, hızlı ve ekonomiktir." },
      { question: "DSM kolonları hangi derinlik ve çaplarda imal edilebilir?", answer: "Tek milli veya çift milli DSM makinelerimizin gücüne bağlı olarak 600 mm ile 1200 mm çaplarında ve 25-30 metre derinliğe kadar kesintisiz DSM kolonları imal edilebilmektedir." },
      { question: "Deep Soil Mixing (DSM) sıvılaşma etkilerini nasıl azaltır?", answer: "Uygun grid veya blok geometrisinde tasarlanan DSM elemanları, yanal deformasyonu sınırlandırıp zeminin rijitliğini artırarak sıvılaşma etkilerinin azaltılmasına katkı sağlayabilir. Performans, sahaya özel dinamik zemin analizleri ve kabul kriterleriyle doğrulanmalıdır." },
      { question: "DSM zemin iyileştirme metre fiyatı ve 2026 maliyetleri neye göre belirlenir?", answer: "DSM birim fiyatı; kolon çapı (Ø60-Ø100 cm), imalat derinliği, zeminin su muhtevası ve çimento sarfiyatına (150-300 kg/m³) göre hesaplanır. Büyük sanayi sahalarında hafriyat atığı oluşturmadığı için Jet Grout'a göre %30-40, Fore Kazık'a göre %50 daha ekonomiktir." },
      { question: "DSM kalite kontrolünde karot alma ve UCS test kriterleri nelerdir?", answer: "ASTM D2166 ve EN 14679 standartlarına göre imalattan 28 gün sonra kolon gövdesinden karot alınır. Laboratuvarda Serbest Basınç Dayanımı (UCS) kırım testleri yapılarak 1.0 - 3.5 MPa tasarım dayanımı belgelenir. İmalat sırasında data logger ile karıştırma enerjisi (BRN) kesintisiz kaydedilir." },
      { question: "Lojistik depo ve sanayi yapılarında DSM neden fore kazığa tercih edilir?", answer: "Geniş taban alanına sahip tesislerde zemin kütlesini grid (kafes) halinde monolitik bir blok olarak güçlendirir. Diferansiyel oturmaları minimize ederken, fore kazığa kıyasla günlük 400-600 metre imalat hızıyla şantiye takvimini ciddi oranda kısaltır." },
      { question: "Deep Soil Mixing firmaları seçerken nelere dikkat edilmelidir?", answer: "Firmanın projeye uygun makine kapasitesi, sahada BRN (Blade Rotation Number) ve bağlayıcı dozajı verilerini kaydedebilmesi, deneme kolonları uygulaması ve 28 günlük karot/UCS testlerini sunabilmesi önemlidir. Kabul kriterleri proje şartnamesi ve kalite planında açıkça tanımlanmalıdır." }
    ]
  }
];

export const allServices = [...services, ...standaloneServices];

export function getServiceBySlug(slug: string) {
  const targetSlug = slug === "pamplas" ? "palplans" : slug;
  return allServices.find((service) => service.slug === targetSlug);
}

export function getServicePaths() {
  return allServices.map((service) => ({ slug: service.slug }));
}

const projectCatalog = [
  {
    slug: "pekintas-duzce-fabrika-jet-grout",
    key: "proj_pekintas_duzce",
    category: "Jet Grout",
    location: "Düzce",
    year: "2025",
    area: "",
    metric: "3.500 m jet grout",
    title: "Pekintaş Düzce Güneş Paneli Fabrikası Zemin Güçlendirme",
    summary: "Düzce'de Pekintaş güneş paneli fabrikası ek kurulum binası için temel altı zemin güçlendirme; 17 m boyunda jet grout kolonlarıyla toplam 3.500 m imalat.",
    challenge: "Güneş paneli üretim hattı ve ekipman yükleri altında düşük ve düzgün oturma gerektiren temel zemininin güçlendirilmesi.",
    solution: "Temel altında 17 m boyunda jet grout kolonları teşkil edilerek toplam 3.500 m imalatla, oturmaya duyarlı üretim tesisi zemini güçlendirildi.",
    seoTitle: "Pekintaş Düzce Güneş Paneli Fabrikası Jet Grout Zemin Güçlendirme",
    metaDescription: "Düzce'de Pekintaş güneş paneli fabrikası ek kurulum binası için temel altı jet grout zemin güçlendirme: 17 m kolon boyu, toplam 3.500 m imalat.",
    tags: ["Jet Grout", "Güneş Paneli Fabrikası", "Temel Güçlendirme"],
    image: "/images/projects/pekintas-duzce-fabrika-jet-grout.jpg",
    imageAlt: "Pekintaş Düzce güneş paneli fabrikası sahasında jet grout santrali, silo ve derin kazı — temel altı zemin güçlendirme",
    soilProblem:
      "Düzce'deki proje, Pekintaş'ın güneş paneli üretim fabrikasının ek kurulum binasına aitti. Üretim hatları ve ağır ekipman yükleri temel zemininde düşük ve düzgün oturma gerektirdiğinden, temel altı zeminin güçlendirilmesi kritikti.",
    solutionMethod:
      "Temel altı zemin güçlendirme için jet grout yöntemi uygulandı. 17 m boyunda jet grout kolonları teşkil edilerek toplam 3.500 m imalat gerçekleştirildi; kolonlar, oturmaya duyarlı üretim ekipmanı yüklerini daha güvenli biçimde taşıyacak şekilde düzenlendi.",
    technicalInfo: [
      { label: "Uygulama Yöntemi", value: "Jet Grout" },
      { label: "Lokasyon", value: "Düzce" },
      { label: "İşveren / Yüklenici", value: "Pekintaş" },
      { label: "Tesis Tipi", value: "Güneş Paneli Fabrikası (ek kurulum binası)" },
      { label: "Kolon Boyu", value: "17 m" },
      { label: "Toplam İmalat", value: "3.500 m" },
      { label: "Uygulama", value: "Temel altı zemin güçlendirme (jet grout)" }
    ],
    usedEquipment: ["Jet Grout Delgi Makinesi", "Yüksek Basınç Enjeksiyon Pompası", "Jet Grout Santrali / Mikser"],
    result:
      "Temel altı zemin, jet grout kolonlarıyla güçlendirilerek güneş paneli üretim tesisinin taşıma ve oturma güvenliği desteklendi. Uygulama, saha koşullarına uygun biçimde tamamlandı.",
    relatedServiceSlugs: ["jet-grout", "zemin-iyilestirme"]
  },
  {
    slug: "hatay-merkez-emlak-konut-deprem-konutlari-fore-kazik",
    key: "proj_hatay_emlak_konut_fore",
    category: "Fore Kazık",
    location: "Antakya / Hatay",
    year: "2025",
    area: "Emlak Konut Kalıcı Konutlar Sahası",
    metric: "TBDY 2018 ZD/ZE Zemin · Kazıklı Radye",
    title: "Hatay Merkez Emlak Konut Deprem Konutları Fore Kazık İmalatı",
    summary: "Hatay Merkez Emlak Konut kalıcı deprem konutları projesinde, sıvılaşabilir yumuşak alüvyon katmanlarını aşarak yapı yüklerini sağlam ana kayaya aktaran rotary delgi fore kazık ve kazıklı radye temel uygulaması.",
    challenge: "Antakya havzasında deprem sonrası ZD/ZE zemin sınıflarında sıvılaşma, yanal yayılma ve aşırı oturma risklerinin yüksek olduğu zorlu zemin koşulları.",
    solution: "Rotary delgi ile derin kazık kuyuları açıldı, tam boy donatı kafesi kuyuya yerleştirilip tremie borusu ile kesintisiz su altı beton dökümü sağlandı; PIT bütünlük testleri ile imalat doğrulandı.",
    tags: ["Fore Kazık", "Emlak Konut", "Hatay Antakya", "Deprem Konutları", "Kazıklı Radye", "Sıvılaşma Önleme"],
    image: "/images/projects/hatay-emlak-konut-fore-kazik.jpg",
    imageAlt: "Hatay Merkez Emlak Konut deprem konutları sahasında fore kazık delgi imalatı — YER6",
    soilProblem: "Antakya merkez havzasındaki yumuşak alüvyon ve killi tabakalar, yüksek katlı kalıcı konut yüklerini güvenle taşımak ve olası sismik sıvılaşma etkilerini bertaraf etmek için derin temel zorunluluğu doğurmaktaydı.",
    solutionMethod: "YER6 Geoteknik filosu sahaya sevk edildi. Rotary delgi makineleriyle kuyular açıldı; yüksek mukavemetli donatı kafesleri vinçlerle kuyuya merkezlendi ve tremie borusuyla boşluksuz betonlama yapıldı.",
    technicalInfo: [
      { label: "Uygulama Yöntemi", value: "Büyük Çaplı Rotary Fore Kazık" },
      { label: "Lokasyon", value: "Antakya / Hatay" },
      { label: "İdare / Proje", value: "Emlak Konut Deprem Konutları" },
      { label: "Zemin Sınıfı", value: "TBDY 2018 ZD / ZE Sismik Zemin" },
      { label: "Kalite Doğrulama", value: "PIT (Pile Integrity Test) ve CSL Testleri" }
    ],
    usedEquipment: ["Yüksek Torklu Rotary Delgi Makinesi", "Paletli Servis Vinci", "Tremie Boru Seti", "Beton Santrali / Mikserler"],
    result: "Zayıf alüvyon tabakalar aşılarak konut temelleri ana taşıyıcı kayaya kilitlendi; deprem güvenliği en üst düzeye çıkarıldı.",
    seoTitle: "Hatay Emlak Konut Deprem Konutları Fore Kazık İmalatı",
    metaDescription: "Hatay Merkez Emlak Konut deprem konutları sahasında rotary delgi fore kazık ve kazıklı radye temel uygulaması — YER6 Geoteknik saha operasyonu.",
    video: {
      videoId: "lOfabQRZuxQ",
      title: "Hatay Merkez Emlak Konut Fore Kazık İmalatı",
      caption: "Hatay Emlak Konut kalıcı deprem konutları sahasında rotary delgi makinesi ile fore kazık delgisi ve derin temel imalatı.",
      orientation: "portrait" as const
    },
    gallery: [
      { src: "/images/projects/hatay-emlak-konut-fore-kazik.jpg", alt: "Hatay Emlak Konut sahasında fore kazık delgi ve donatı montajı" }
    ],
    relatedServiceSlugs: ["fore-kazik", "zemin-iyilestirme", "zemin-guclendirme"]
  },
  {
    slug: "marmara-lojistik-temel-guclendirme",
    key: "proj_marmara",
    category: "DSM",
    location: "Kocaeli",
    year: "2026",
    area: "118.000 m²",
    metric: "42.000 m DSM kolon",
    title: "Marmara Lojistik Merkezi DSM Zemin Güçlendirme",
    summary: "YER6 Geoteknik tarafından Kocaeli'de 42.000 metre tül DSM zemin kolonu ile bizzat imal edilen yüksek taşıma kapasiteli endüstriyel lojistik platformu.",
    challenge: "Yüksek raf yükleri, sınırlı termin programı ve değişken dolgu kalitesi.",
    solution: "DSM kolonları, saha karot testleri ve dijital üretim raporlaması ile performans kontrollü iyileştirme.",
    tags: ["DSM", "Endüstriyel", "Oturma Kontrolü"],
    image: "/images/projects/saha/saha-genel-cok-makineli-card.avif?v=20260806",
    imageAlt: "Çok makineli zemin güçlendirme sahası — YER6 saha arşivi",
    soilProblem: "Sahadaki yumuşak kil tabakaları, yüksek raf sistemi yükleri altında kabul edilemez oturma riski taşıyordu. Dolgu kalitesinin değişken olması ek belirsizlik yaratıyordu.",
    solutionMethod: "YER6 Geoteknik çift milli DSM makineleriyle tüm tesis alanında 42.000 metre tül zemin-çimento kolonu bizzat imal edildi. Laboratuvar karışım tasarımı sonrası saha üretimi başlatıldı; her kolona ait üretim verisi dijital olarak kayıt altına alındı. Karot testleri ile kolon mukavemeti doğrulandı.",
    technicalInfo: [
      { label: "Uygulama Yöntemi", value: "DSM (Derin Zemin Karıştırma)" },
      { label: "Kolon Çapı", value: "800 mm" },
      { label: "Kolon Derinliği", value: "12–18 m" },
      { label: "Alan", value: "118.000 m²" },
      { label: "Üretim", value: "42.000 m DSM kolon" },
      { label: "Hedef Mukavemet", value: "qu ≥ 800 kPa" }
    ],
    usedEquipment: ["DSM Çift Aks Ekipmanı", "Çimento Şerbeti Mikser Ünitesi", "Dijital Üretim Kayıt Sistemi", "Karot Numune Ekipmanı"],
    result: "Tüm DSM kolon ağı tamamlandıktan sonra yapılan yük testleri tasarım oturma limitlerinin çok altında kaldı. Proje programı dahilinde tamamlandı; tesis, yükleme ve işletim aşamasına sorunsuz geçti.",
    video: {
      videoId: "wbIv8gXSw-4",
      title: "Marmara Lojistik Merkezi DSM Saha İmalatı",
      caption: "YER6 Geoteknik çift milli DSM makineleri ile gerçekleştirilen derin zemin karıştırma saha operasyonu."
    },
    seoTitle: "Marmara Lojistik Merkezi DSM Zemin İyileştirme",
    metaDescription: "Yumuşak kil tabakalarında 42.000 m DSM kolon ile yapılan endüstriyel platform zemin iyileştirme projesi detayları.",
    relatedServiceSlugs: ["deep-soil-mixing", "dsm", "zemin-iyilestirme"]
  },
  {
    slug: "ege-liman-jet-grout-perdesi",
    key: "proj_ege",
    category: "Jet Grout",
    location: "İzmir",
    year: "2025",
    area: "740 m perde",
    metric: "8.600 adet kolon",
    title: "Ege Liman Genişleme",
    summary: "Kıyı yapısında su kontrolü ve taşıma kapasitesi için jet grout perdesi.",
    challenge: "Yüksek yer altı suyu, deniz etkisi ve dar çalışma koridoru.",
    solution: "Triple jet grout, enjeksiyon basınç kayıtları ve aşamalı kalite testleri.",
    tags: ["Jet Grout", "Liman", "Su Kontrolü"],
    image: "/images/projects/saha/su-kenari-kazik-imalati-card.avif?v=20260806",
    imageAlt: "Su kenarında kazık imalatı yapan delgi makinesi — YER6 saha arşivi",
    soilProblem: "Kıyı alanında yüksek yeraltı suyu seviyesi ve deniz etkisi, liman genişlemesi sırasında su kontrolü ve taşıma kapasitesi sorunlarına yol açıyordu. Dar çalışma koridoru standart ekipman kullanımını kısıtlıyordu.",
    solutionMethod: "Triple jet grout sistemiyle 740 m uzunluğunda geçirimsizlik ve taşıma perdesi oluşturuldu. Her enjeksiyon parametresi saha veri sistemiyle anlık kaydedildi. Aşamalı kalite testleriyle perde bütünlüğü doğrulandı.",
    technicalInfo: [
      { label: "Uygulama Yöntemi", value: "Triple Jet Grout" },
      { label: "Perde Uzunluğu", value: "740 m" },
      { label: "Kolon Adedi", value: "8.600 adet" },
      { label: "Kolon Çapı", value: "1.200–1.800 mm" },
      { label: "Ortalama Derinlik", value: "16 m" },
      { label: "Hedef Geçirimsizlik", value: "k ≤ 10⁻⁷ m/s" }
    ],
    usedEquipment: ["Triple Jet Grout Delgi Makinesi", "Yüksek Basınç Pompası", "Çimento Mikser Ünitesi", "Sondaj Takip Sistemi"],
    result: "Jet grout perdesi tamamlandıktan sonra yapılan sızdırmazlık testleri başarıyla sonuçlandı. Liman genişlemesi güvenli biçimde inşaata başladı; perde boyunca yeraltı suyu kontrolü sağlandı.",
    seoTitle: "Ege Liman Genişleme Jet Grout Perdesi Projesi",
    metaDescription: "İzmir Ege Limanı genişleme projesi kapsamında deniz etkisinden korunmak üzere uygulanan 740 m uzunluğunda triple jet grout sızdırmazlık perdesi.",
    relatedServiceSlugs: ["jet-grout", "zemin-iyilestirme"]
  },
  {
    slug: "ankara-rayli-sistem-iksa",
    key: "proj_ankara",
    category: "İksa",
    location: "Ankara",
    year: "2024",
    area: "26 m kazı derinliği",
    metric: "1.920 adet ankraj",
    title: "Ankara Raylı Sistem Etabı",
    summary: "Kent içinde hassas deplasman limitleriyle derin kazı ve iksa sistemi.",
    challenge: "Trafik, komşu yapılar ve servis hatları nedeniyle düşük toleranslı saha koşulları.",
    solution: "Ankrajlı kazıklı perde, izleme planları ve etaplı kazı senaryoları.",
    tags: ["Ankraj", "İksa", "Ulaşım"],
    image: "/images/projects/ankara-rayli-sistem-iksa.jpg",
    imageAlt: "Ankara kent içinde çok kademeli derin kazı ve iksa sistemi saha uygulaması — YER6 saha arşivi",
    soilProblem: "26 metre derinliğinde kent içi kazı; her iki yanında aktif trafik, tarihi yapılar ve kritik altyapı hatları bulunuyordu. İzin verilebilir yanal deplasman limiti yalnızca 15 mm idi.",
    solutionMethod: "Sekant fore kazık perde sistemi oluşturuldu; her kat kazıyla birlikte ön germeli ankrajlar yerleştirildi. İnklinometre ve referans noktaları ile deplasman anlık takip edildi; etaplı kazı senaryosu programla eş zamanlı güncellendi.",
    technicalInfo: [
      { label: "İksa Sistemi", value: "Ankrajlı Sekant Fore Kazık Perde" },
      { label: "Kazı Derinliği", value: "26 m" },
      { label: "Ankraj Adedi", value: "1.920 adet" },
      { label: "Kazık Çapı", value: "800 mm" },
      { label: "İzin Verilen Deplasman", value: "15 mm" },
      { label: "Ankraj Kat Sayısı", value: "5 kat" }
    ],
    usedEquipment: ["Rotary Delgi Makinesi (Fore Kazık)", "Ankraj Delgi ve Germe Ekipmanı", "İnklinometre Sistemi", "Dijital İzleme Platformu"],
    result: "Tüm kazı sürecinde inklinometre okumaları izin verilen limitin altında kaldı. Raylı sistem istasyonu için gereken bodrum kazısı, komşu yapılara herhangi bir hasar vermeksizin güvenle tamamlandı.",
    seoTitle: "Ankara Raylı Sistem Derin Kazı İksa Projesi",
    metaDescription: "Ankara kent içi raylı sistem projesinde 26 metre derinlikte uygulanan ankrajlı sekant fore kazık perde ve iksa sistemi detayları.",
    relatedServiceSlugs: ["iksa-sistemleri", "ankraj", "fore-kazik"]
  },
  {
    slug: "istanbul-rezidans-fore-kazik",
    key: "proj_istanbul",
    category: "Fore Kazık",
    location: "İstanbul",
    year: "2024",
    area: "58 kat",
    metric: "1.240 m³ beton günlük pik",
    title: "İstanbul Karma Kullanım Kulesi",
    summary: "Yüksek yapı temel sistemi için büyük çaplı fore kazık ve baret entegrasyonu.",
    challenge: "Sınırlı saha lojistiği ve yoğun beton-donatı koordinasyonu.",
    solution: "Rotary delgi, kalite formları ve beton döküm takip sistemi ile sürekli imalat.",
    tags: ["Fore Kazık", "Yüksek Yapı", "Temel"],
    image: "/images/projects/saha/konut-fore-kazik-02.webp",
    imageAlt: "İstanbul karma kullanım kulesi projesinde Bauer BG 28 rotary delgi makinesi ile büyük çaplı fore kazık derin temel imalatı — YER6",
    soilProblem: "58 katlı karma kullanım kulesi için yüzeysel temel sistemi yüzey altı zemin koşulları nedeniyle yetersizdi. Yüksek sıkışma ve moment yüklerinin taşınması için derin temel sistemi zorunluydu.",
    solutionMethod: "Büyük çaplı fore kazıklar ve baret temel sistemi birlikte tasarlandı. Tremie yöntemiyle beton döküm yapıldı; her kazık için beton sarf, dikeylik ve bütünlük kaydı tutuldu. Crosshole sonic logging ile kazık bütünlüğü doğrulandı.",
    technicalInfo: [
      { label: "Uygulama Yöntemi", value: "Fore Kazık + Baret" },
      { label: "Kazık Çapı", value: "1.000–1.500 mm" },
      { label: "Kazık Derinliği", value: "35–55 m" },
      { label: "Beton Kalitesi", value: "C35/45" },
      { label: "Günlük Pik Beton", value: "1.240 m³" },
      { label: "Kalite Testi", value: "CSL (Crosshole Sonic Logging)" }
    ],
    usedEquipment: ["Büyük Çaplı Rotary Delgi Makinesi (KR300)", "Tremie Boru Sistemi", "Donatı Kafesi Vinaç ve Yerleştirme Ekipmanı", "CSL Test Ekipmanı"],
    result: "Tüm fore kazıklar CSL testini başarıyla geçti. Baret temel sistemi yapı yükleme programına tam uyumla tamamlandı. Kule inşaatının temel aşaması planlanan sürede bitirildi.",
    seoTitle: "İstanbul Karma Kullanım Kulesi Fore Kazık Temeli",
    metaDescription: "İstanbul'da 58 katlı kule projesi için uygulanan büyük çaplı fore kazık ve baret derin temel sistemine ait teknik uygulamalar.",
    relatedServiceSlugs: ["fore-kazik", "zemin-guclendirme"]
  },
  {
    slug: "bursa-yunuseli-nida-evleri-jet-grout-zemin-iyilestirme",
    key: "proj_bursa_yunuseli",
    category: "Jet Grout",
    location: "Yunuseli, Bursa",
    year: "2026",
    area: "Temel altı zemin iyileştirme",
    metric: "6.200 m jet grout",
    title: "Bursa Yunuseli Nida Evleri Jet Grout Zemin İyileştirme Projesi",
    summary: "Bursa Yunuseli bölgesinde Nida Evleri projesi için temel altı jet grout zemin iyileştirme uygulaması.",
    challenge: "Zayıf zemin tabakalarının iyileştirilmesi, oturma risklerinin azaltılması ve temel altı taşıyıcı sistemin güçlendirilmesi ihtiyacı.",
    solution: "15 m kolon boyu ve 60 cm kolon çapı ile yüksek basınçlı çimento enjeksiyonuna dayalı jet grout kolon imalatı.",
    tags: ["Jet Grout", "Zemin İyileştirme", "Temel Altı Güçlendirme"],
    image: "/images/projects/bursa-yunuseli-nida-evleri/bursa-yunuseli-nida-evleri-jet-grout-hero.webp",
    imageAlt: "Bursa Yunuseli Nida Evleri jet grout zemin iyileştirme sahası ve enjeksiyon ekipmanı",
    seoTitle: "Bursa Yunuseli Jet Grout Zemin İyileştirme Projesi",
    metaDescription: "Bursa Yunuseli Nida Evleri projesinde 6.200 metre jet grout zemin iyileştirme uygulaması. 15 m kolon boyu ve 60 cm kolon çapı ile temel altı güçlendirme çalışması.",
    projectOverview: "Bursa Yunuseli bölgesinde yer alan Nida Evleri projesinde, temel altı zemin iyileştirme kapsamında jet grout uygulaması gerçekleştirilmiştir. Yaklaşık 6.200 metre imalat kapsamında 15 metre boyunda ve 60 cm çapında jet grout kolonları oluşturularak zemin taşıma kapasitesinin artırılması ve yapı temel güvenliğinin desteklenmesi hedeflenmiştir.",
    technicalSummary: "Yüksek basınçlı çimento enjeksiyonu ile zeminde kontrollü kolon oluşumu sağlanmış, uygulama saha koşullarına göre planlanmıştır. Jet grout yöntemiyle zayıf zemin tabakalarının iyileştirilmesi, oturma risklerinin azaltılması ve temel altı taşıyıcı sistemin güçlendirilmesi amaçlanmıştır.",
    soilProblem: "Temel altı zemin iyileştirme ihtiyacı kapsamında zayıf zemin tabakalarının iyileştirilmesi, oturma risklerinin azaltılması ve zemin taşıma kapasitesinin artırılması hedeflenmiştir.",
    solutionMethod: "Jet grout yöntemiyle yüksek basınçlı çimento enjeksiyonu uygulanmış; 15 metre boyunda ve 60 cm çapında kolonlar oluşturularak temel altı taşıyıcı sistem desteklenmiştir.",
    technicalInfo: [
      { label: "Uygulama Türü", value: "Jet Grout / Zemin İyileştirme" },
      { label: "Konum", value: "Yunuseli, Bursa" },
      { label: "Toplam İmalat", value: "6.200 m jet grout" },
      { label: "Kolon Boyu", value: "15 m" },
      { label: "Kolon Çapı", value: "60 cm" },
      { label: "Kapsam", value: "Temel altı zemin iyileştirme" }
    ],
    applicationScope: [
      "Temel altı zemin iyileştirme kapsamında jet grout uygulaması",
      "Yaklaşık 6.200 metre jet grout imalatı",
      "15 metre boyunda ve 60 cm çapında jet grout kolonları",
      "Zemin taşıma kapasitesinin artırılması",
      "Oturma risklerinin azaltılması",
      "Yapı temel güvenliğinin desteklenmesi"
    ],
    gallery: [
      {
        src: "/images/projects/bursa-yunuseli-nida-evleri/bursa-yunuseli-nida-evleri-jet-grout-temiz-dikey.webp",
        alt: "Bursa Yunuseli Nida Evleri jet grout zemin iyileştirme sahası ve enjeksiyon ekipmanı"
      }
    ],
    relatedServiceSlugs: ["jet-grout", "zemin-iyilestirme"]
  },

  {
    slug: "bozuyuk-sok-dondurma-tesisi-jet-grout",
    key: "proj_bozuyuk",
    category: "Jet Grout",
    location: "Bozüyük",
    year: "2025",
    area: "",
    metric: "2.500 m jet grout",
    title: "Bozüyük Gıda İşleme ve Şok Dondurma (IQF) Tesisi Zemin Güçlendirme",
    summary: "Bozüyük'te meyve işleme ve IQF şok dondurma tesisi için temel altı zemin güçlendirme; 12 m boyunda jet grout kolonlarıyla toplam 2.500 m imalat.",
    challenge: "Şok dondurma hatları, soğuk hava depoları ve ağır ekipman yükleri altında düşük ve düzgün oturma gerektiren temel zemininin güçlendirilmesi.",
    solution: "Temel altında 12 m boyunda jet grout kolonları teşkil edilerek toplam 2.500 m imalatla, oturmaya duyarlı tesis zemini güçlendirildi.",
    seoTitle: "Bozüyük IQF Tesisi Jet Grout ve Test Kazıkları",
    metaDescription: "Bozüyük IQF şok dondurma tesisinde 12 m jet grout kolonlarıyla 2.500 m zemin güçlendirme; kazıyla açılan test kazıkları ve saha kalite kontrolü.",
    tags: ["Jet Grout", "Test Kazıkları", "Saha Kalite Kontrolü", "Gıda / Şok Dondurma Tesisi", "Temel Güçlendirme"],
    image: "/images/projects/bozuyuk-sok-dondurma-tesisi-jet-grout.jpg",
    imageAlt: "Bozüyük gıda işleme ve şok dondurma (IQF) tesisi temel altı jet grout zemin güçlendirme sahası",
    soilProblem:
      "Bozüyük'teki tesis; meyvelerin temizlenip ayıklandığı, gramajlandığı ve IQF (bireysel hızlı şok dondurma) sistemiyle -35 °C ila -40 °C civarında tek tek dondurulup soğuk hava depolarında muhafaza edildiği bir gıda işleme tesisidir. Şok dondurma hatları, soğuk odalar ve depolama yükleri temel zemininde düşük ve düzgün oturma gerektirdiğinden, temel altı zeminin güçlendirilmesi kritikti.",
    solutionMethod:
      "Temel altı zemin güçlendirme için jet grout yöntemi uygulandı. 12 m boyunda jet grout kolonları teşkil edilerek toplam 2.500 m imalat gerçekleştirildi; kolonlar, oturmaya duyarlı üretim ve soğuk depolama yüklerini daha güvenli biçimde taşıyacak şekilde düzenlendi.",
    technicalInfo: [
      { label: "Uygulama Yöntemi", value: "Jet Grout" },
      { label: "Lokasyon", value: "Bozüyük" },
      { label: "İşveren / Yüklenici", value: "GYD Yapı İnşaat Taahhüt Ltd. Şti." },
      { label: "Tesis Tipi", value: "Gıda İşleme / IQF Şok Dondurma Tesisi" },
      { label: "Kolon Boyu", value: "12 m" },
      { label: "Toplam İmalat", value: "2.500 m" },
      { label: "Uygulama", value: "Temel altı zemin güçlendirme (jet grout)" },
      { label: "Saha Kontrolü", value: "Test kazıklarının kazı ile açığa çıkarılması" }
    ],
    usedEquipment: ["Jet Grout Delgi Makinesi", "Yüksek Basınç Enjeksiyon Pompası", "Jet Grout Santrali / Mikser"],
    result:
      "Temel altı zemin, jet grout kolonlarıyla güçlendirilerek gıda işleme ve şok dondurma tesisinin taşıma ve oturma güvenliği desteklendi. İmalat sonrası seçilen test kazıkları kazı ile açığa çıkarılarak görsel saha kontrolü yapıldı ve uygulama kayıt altına alındı.",
    gallery: [
      { src: "/images/projects/bozuyuk-sok-dondurma-tesisi-jet-grout.jpg", alt: "Bozüyük IQF şok dondurma tesisi jet grout zemin güçlendirme sahası" },
      { src: "/images/projects/bozuyuk-sok-dondurma-tesisi-jet-grout-2.jpg", alt: "Bozüyük IQF şok dondurma tesisi jet grout uygulama sahası" },
      {
        src: "/images/projects/bozuyuk-jet-grout-test-kazigi-kalite-kontrolu-1.jpg",
        alt: "Bozüyük Bilecik jet grout test kazığının kazı ile açığa çıkarıldığı saha kalite kontrol çalışması"
      },
      {
        src: "/images/projects/bozuyuk-jet-grout-test-kazigi-kalite-kontrolu-2.jpg",
        alt: "Bozüyük IQF tesisi zemin güçlendirme projesinde açığa çıkarılan jet grout test kazıkları"
      }
    ],
    relatedServiceSlugs: ["jet-grout", "zemin-iyilestirme"]
  },
  {
    slug: "aydin-incirliova-meydan-otopark-jet-grout",
    key: "proj_aydin_incirliova",
    category: "Jet Grout",
    location: "İncirliova / Aydın",
    year: "2026",
    area: "Meydan ve Yeraltı Otoparkı",
    metric: "Ø60 cm Kolon · 12 m Derinlik",
    title: "Aydın İncirliova Meydan ve Yeraltı Otoparkı Jet Grout Zemin Güçlendirme Projesi",
    summary: "Aydın İncirliova Meydan ve Yeraltı Otoparkı projesinde sert kumlu zorlu zemin tabakalarında 400-600 bar yüksek basınçlı enjeksiyonla Ø60 cm çap ve 12 m derinlikte Jet Grout kolonları ve su sızdırmazlık perdesi imalatı.",
    challenge: "Sert kumlu, aşındırıcı ve yüksek yeraltı suyu seviyesine sahip zemin yapısında, derin otopark kazısı için hem temel taşıma kapasitesinin sağlanması hem de kazı tabanına su girişini engelleyen rijit bir su geçirimsizlik perdesinin teşkil edilmesi gerekliliği.",
    solution: "Yüksek kinetik enerjili Jet Grout delgi rigi ve 400-600 bar yüksek basınçlı triplex pompalar kullanılarak sert kum katmanları homojen biçimde kesildi; Ø60 cm çapında 12 metre derinlikte kesişen Jet Grout kolonları (soilcrete) imal edildi. Sahada kumpasla kolon çapı ölçümleri, kuyu derinlik kontrolleri ve karot numune testleri (UCS) ile imalat kalitesi belgelendi.",
    tags: ["Jet Grout", "Aydın", "Otopark Projesi", "Ø60 Kolon", "12m Derinlik", "Sert Kumlu Zemin"],
    image: "/images/projects/aydin-incirliova/aydin-meydan-otopark-jet-grout-calisma.jpg",
    imageAlt: "Aydın İncirliova Meydan ve Otopark Projesi Jet Grout zemin güçlendirme şantiye fotoğrafı",
    soilProblem: "Aydın İncirliova havzasında yüzey altında yer alan sert kumlu, siltli ve değişken drenajlı zemin birimleri; derin yeraltı otopark kazısı esnasında su basması, kazı tabanı kabarması ve yapı temellerinde farklı oturma riskleri barındırmaktaydı. Sert kum katmanlarının yüksek sürtünme ve aşındırıcılığı delgi parametrelerinin hassas yönetimini zorunlu kıldı.",
    solutionMethod: "YER6 Geoteknik mühendislik ekibi tarafından 400-600 bar basınç altında su/çimento oranı optimize edilmiş çimento şerbeti enjekte edildi. Ø60 cm kolon çapı doğrulaması için sahada açığa çıkarma ve kumpas ölçümleri yapıldı; 12 metre boyundaki kolonlar dama düzeninde imal edilerek hidrolik kuyu stabilitesi ve taşıma gücü maksimum seviyeye çıkarıldı.",
    technicalInfo: [
      { label: "Uygulama Yöntemi", value: "Jet Grout (400-600 Bar Yüksek Basınç)" },
      { label: "İdare / Denetim", value: "Aydın Büyükşehir & İncirliova Belediyesi Kontrollüğü" },
      { label: "Lokasyon", value: "İncirliova / Aydın" },
      { label: "Proje Tipi", value: "Meydan ve Yeraltı Otoparkı" },
      { label: "Kolon Çapı", value: "Ø60 cm" },
      { label: "Kolon Boyu", value: "12 m" },
      { label: "Zemin Tipi", value: "Sert Kumlu / Zorlu Zemin" },
      { label: "Kalite Kontrol", value: "Belediye heyeti denetiminde sahada açığa çıkarma, 150+ cm kesintisiz tam boy karot numunesi alımı ve UCS basınç testleri" }
    ],
    usedEquipment: ["Jet Grout Delgi Makinesi", "400-600 Bar Yüksek Basınçlı Triplex Pompa", "Otomatik Çimento Mikser Santrali", "Dikey Çimento Silosu"],
    result: "Ø60 cm çapında ve 12 m derinliğindeki Jet Grout kolonları ile otopark temel altı zemin taşıma kapasitesi güvenceye alındı; su geçirimsizlik perdesi tamamlanarak derin kazı güvenliği sağlandı.",
    seoTitle: "Aydın İncirliova Meydan Otopark Jet Grout Projesi",
    metaDescription: "Aydın İncirliova Meydan ve Yeraltı Otoparkı projesinde sert kumlu zorlu zeminde Ø60 cm çap ve 12 m derinlikte Jet Grout kolon imalatı — YER6 saha uygulaması.",
    video: {
      videoId: "IpZDCW3upz0",
      title: "Aydın İncirliova Meydan Otopark Jet Grout Saha İmalat Videosu",
      caption: "Aydın İncirliova Meydan ve Yeraltı Otoparkı projesinde 400-600 bar yüksek basınçlı enjeksiyonla Ø60 cm çap ve 12 m derinlikte Jet Grout kolon imalatı saha operasyonu.",
      orientation: "portrait" as const
    },
    gallery: [
      { src: "/images/projects/aydin-incirliova/aydin-meydan-otopark-tam-boy-karot-numunesi.jpg", alt: "Aydın İncirliova projesinde Jet Grout kolonundan alınan 150 cm'yi aşan kesintisiz tam boy monolitik karot numunesi" },
      { src: "/images/projects/aydin-incirliova/aydin-belediyesi-kolon-testi-olcum.jpg", alt: "Aydın Belediyesi denetiminde Jet Grout test kolonu çap ölçümü ve kalite kontrolü" },
      { src: "/images/projects/aydin-incirliova/aydin-meydan-otopark-aciga-cikarilan-kolon.jpg", alt: "Aydın İncirliova sahasında kazı ile açığa çıkarılan monolitik Jet Grout kolonu gövdesi" },
      { src: "/images/projects/aydin-incirliova/aydin-meydan-otopark-jet-grout-calisma.jpg", alt: "Aydın İncirliova Meydan Otopark projesinde Jet Grout delgi ve enjeksiyon çalışması" },
      { src: "/images/projects/aydin-incirliova/aydin-meydan-otopark-calisma.jpg", alt: "Aydın İncirliova Meydan Otopark projesinde Jet Grout şantiye operasyonu ve delgi süreci" },
      { src: "/images/projects/aydin-incirliova/aydin-meydan-otopark-kolon-capi-olcme.jpg", alt: "Aydın İncirliova Jet Grout kolon çapı doğrulama ve saha ölçümü" },
      { src: "/images/projects/aydin-incirliova/aydin-meydan-otopark-kolon-kontrolu.jpg", alt: "Aydın İncirliova otopark sahasında Jet Grout kolon kalite kontrolü" },
      { src: "/images/projects/aydin-incirliova/aydin-meydan-otopark-test-alma.jpg", alt: "Aydın İncirliova zemin güçlendirme projesinde saha test alma ve numune kontrolü" }
    ],
    relatedServiceSlugs: ["jet-grout", "zemin-iyilestirme", "zemin-guclendirme"]
  },
  {
    slug: "ankara-bala-karayollari-yol-genisletme-jet-grout",
    key: "proj_bala_karayollari",
    category: "Jet Grout",
    location: "Balâ / Ankara",
    year: "2025",
    area: "Karayolu Genişletme Güzergahı",
    metric: "410 Bar Basınç · Ø60 cm Kolon",
    title: "Ankara Balâ Karayolları Yol Genişletme ve Zemin Sağlamlaştırma Projesi",
    summary: "Karayolları Genel Müdürlüğü (KGM) Ankara-Balâ devlet yolu genişletme projesinde 410 bar yüksek basınçlı enjeksiyonla Ø60 cm çapında Jet Grout kolonları, yol dolgusu sağlamlaştırma ve şev stabilitesi imalatı.",
    challenge: "Yoğun ağır tonajlı transit araç trafiği altındaki güzergahta, değişken dolgu ve zayıf yol taban zeminlerinde oturma, dalgalanma ve şev kayması risklerinin bertaraf edilmesi; Karayolları Teknik Şartnamesi (KTŞ) standartlarına tam uyum gerekliliği.",
    solution: "Yüksek kinetik enerjili Jet Grout makineleri ve triplex yüksek basınç pompaları ile 410 bar enjeksiyon basıncında Ø60 cm çapında Jet Grout kolonları (soilcrete) teşkil edildi. Yol tabanı homojen taşıyıcı bir platforma dönüştürülerek şev kaymaları engellendi; anlık basınç-debi logları ve karot numune testleri ile kalite belgelendi.",
    tags: ["Jet Grout", "Karayolları", "Ankara Balâ", "410 Bar Basınç", "Ø60 Kolon", "Yol Genişletme", "Şev Stabilitesi"],
    image: "/images/projects/bala-karayollari-delici-saha.jpg",
    imageAlt: "Ankara Balâ Karayolları yol genişletme projesinde Jet Grout delici makinesi",
    soilProblem: "Ankara-Balâ güzergahındaki yol genişletme hattında yer alan heterojen dolgular, killi ve oturmaya meyilli tabakalar; ağır dingil yükleri altında yol platformunda tekerlek izi oturması, deformasyon ve şev göçmesi tehlikesi yaratmaktaydı.",
    solutionMethod: "YER6 Geoteknik ekibi tarafından 410 bar kinetik enjeksiyon basıncı altında çimento şerbeti zemine enjekte edilerek Ø60 cm çapında kesişen Jet Grout kolonları oluşturuldu. Yol dolgusu altındaki zayıf tabaka rijit bir kompozit zemine dönüştürüldü ve karayolu altyapısı uzun ömürlü hale getirildi.",
    technicalInfo: [
      { label: "Uygulama Yöntemi", value: "Jet Grout (410 Bar Yüksek Basınç)" },
      { label: "İşveren / İdare", value: "Karayolları Genel Müdürlüğü (KGM) Güzergahı" },
      { label: "Lokasyon", value: "Balâ / Ankara" },
      { label: "Proje Tipi", value: "Karayolu Genişletme & Zemin Sağlamlaştırma" },
      { label: "Enjeksiyon Basıncı", value: "410 Bar" },
      { label: "Kolon Çapı", value: "Ø60 cm" },
      { label: "Kalite Kontrol", value: "Gerçek zamanlı basınç-debi takibi ve karot UCS testi" }
    ],
    usedEquipment: ["Jet Grout Delgi Makinesi", "410 Bar Yüksek Basınçlı Triplex Pompa", "Otomatik Mikser Santrali", "Dikey Çimento Silosu"],
    result: "410 bar basınçla imal edilen Ø60 cm Jet Grout kolonları sayesinde karayolu tabanı ve şevleri sarsılmaz bir mukavemete ulaştırıldı; ağır trafik yükleri altında sıfır oturma güvencesi sağlandı.",
    seoTitle: "Ankara Balâ Karayolları Yol Genişletme Jet Grout Projesi",
    metaDescription: "Ankara Balâ Karayolları yol genişletme projesinde 410 bar yüksek basınçla Ø60 cm Jet Grout kolon imalatı ve yol sağlamlaştırma — YER6 saha uygulaması.",
    videos: [
      {
        videoId: "-73OodSDeXk",
        title: "Ankara Balâ Karayolları Yol Genişletme Sahası",
        caption: "Karayolları Genel Müdürlüğü (KGM) Ankara-Balâ yol genişletme projesinde 410 bar yüksek basınçlı Jet Grout kolon ve yol dolgusu sağlamlaştırma operasyonu.",
        orientation: "portrait" as const
      },
      {
        videoId: "B-jZjgvcdZ0",
        title: "410 Bar Yüksek Basınçla Ø60 Kolon İmalatı",
        caption: "YER6 yüksek basınç pompaları ile 410 barda gerçekleştirilen Ø60 cm Jet Grout kolon imalatı, çimento enjeksiyonu ve gerçek zamanlı saha kontrolleri.",
        orientation: "portrait" as const
      }
    ],
    gallery: [
      { src: "/images/projects/bala-karayollari-delici-saha.jpg", alt: "Balâ Karayolları projesinde çalışan Jet Grout delici makinesi" },
      { src: "/images/projects/bala-karayollari-410-bar-enjeksiyon.jpg", alt: "410 Bar yüksek basınçlı çimento enjeksiyonu ve Jet Grout kolon imalatı" }
    ],
    relatedServiceSlugs: ["jet-grout", "zemin-iyilestirme", "zemin-guclendirme"]
  },
  {
    slug: "bina-alti-jet-grout-guclendirme",
    key: "proj_bina_alti_jet",
    category: "Jet Grout",
    location: "Türkiye",
    year: "2025",
    area: "",
    metric: "Sınırlı yükseklikte kompakt imalat",
    title: "Mevcut Bina Altında Jet Grout Temel Güçlendirmesi",
    summary: "Mevcut yapı çevresinde sınırlı çalışma alanında, kompakt paletli delgi ekipmanı ile temel altı jet grout güçlendirme uygulaması.",
    challenge: "Mevcut yapı yakınında dar manevra alanı ve sınırlı çalışma yüksekliği; standart boyutlu jet grout ekipmanının sahaya giremediği koşullar.",
    solution: "Düşük yükseklikte çalışabilen kompakt paletli delgi makinesi ile temel altına yüksek basınçlı çimento enjeksiyonu uygulanarak jet grout kolonları teşkil edildi.",
    tags: ["Jet Grout", "Bina Altı Güçlendirme", "Kompakt Ekipman"],
    image: "/images/projects/saha/bina-alti-jet-grout-kompakt-makine.webp",
    imageAlt: "Bina altı jet grout güçlendirme için kullanılan kompakt paletli delgi makinesi — YER6 saha arşivi",
    soilProblem: "Mevcut yapının temel zemini, ilave yükler ve oturma riskleri nedeniyle güçlendirme gerektiriyordu. Yapının kullanımda olması ve çevresindeki dar alan, büyük boyutlu ekipman kullanımını imkânsız kılıyordu.",
    solutionMethod: "Dar alanlara girebilen kompakt paletli jet grout delgi makinesi sahaya alındı. Temel altına ulaşan delgilerle yüksek basınçlı çimento enjeksiyonu yapılarak zemin, yerinde kolonlar halinde güçlendirildi. Uygulama, yapı kullanımını kesintiye uğratmadan kademeli olarak yürütüldü.",
    technicalInfo: [
      { label: "Uygulama Yöntemi", value: "Bina Altı Jet Grout" },
      { label: "Ekipman", value: "Kompakt paletli delgi makinesi" },
      { label: "Çalışma Koşulu", value: "Sınırlı yükseklik ve dar manevra alanı" },
      { label: "Uygulama", value: "Temel altı zemin güçlendirme" }
    ],
    usedEquipment: ["Kompakt Paletli Jet Grout Delgi Makinesi", "Yüksek Basınç Enjeksiyon Pompası", "Jet Grout Santrali / Mikser"],
    result: "Temel altı zemin, yapı kullanımı kesintiye uğratılmadan jet grout kolonlarıyla güçlendirildi. Kompakt ekipman sayesinde standart makinelerin giremeyeceği alanlarda imalat tamamlandı.",
    seoTitle: "Mevcut Bina Altında Jet Grout Temel Güçlendirmesi",
    metaDescription: "Mevcut yapı altında sınırlı yükseklikte kompakt ekipmanla jet grout zemin güçlendirme: dar alanda temel altı kolon imalatı ve saha uygulaması.",
    video: {
      videoId: "HcMN8T1X4d8",
      title: "Bina Kenarında Jet Grout Uygulaması — Saha Videosu",
      caption:
        "Mevcut yapının hemen yanında yürütülen jet grout imalatı: delgi, yüksek basınçlı çimento enjeksiyonu ve kolon teşkili. Bina kenarındaki uygulamalarda imalat sırası ve kolon aralığı, komşu yapıda hareket oluşmaması için proje kapsamında planlanır.",
      orientation: "portrait" as const
    },
    relatedServiceSlugs: ["bina-alti-jet-grout", "jet-grout"]
  },
  {
    slug: "malatya-deprem-konutlari-fore-kazik",
    key: "proj_malatya_fore",
    category: "Fore Kazık",
    location: "Battalgazi / Malatya",
    year: "2025",
    area: "Deprem Konutları Yerleşkesi",
    metric: "Rotary Delgi · Kazıklı Radye Temel",
    title: "Malatya Deprem Konutları Fore Kazık ve Derin Temel Projesi",
    summary: "Malatya deprem konutları yerleşkesinde yüksek torklu rotary delgi makineleri ile zayıf zemin tabakalarını aşarak binaları ana kayaya kilitleyen fore kazık ve kazıklı radye temel imalatı.",
    challenge: "Deprem bölgesinde heterojen, düşük taşıma kapasiteli ve sismik oturma riski yüksek zemin tabakalarında TBDY 2018 standartlarına tam uyumlu güvenli derin temel inşası.",
    solution: "Yüksek torklu hidrolik rotary delgi makineleri ile kuyu delgisi açıldı, tam boy donatı kafesleri vinç yardımıyla indirilerek tremie borusuyla kesintisiz su altı beton dökümü gerçekleştirildi.",
    tags: ["Fore Kazık", "Deprem Konutları", "Malatya", "Rotary Delgi", "Derin Temel", "TBDY 2018"],
    image: "/images/projects/malatya-deprem-konutlari-fore-kazik.jpg",
    imageAlt: "Malatya Deprem Konutları sahasında fore kazık delgi makinesi ve derin temel imalatı — YER6",
    soilProblem: "Deprem bölgesindeki zayıf ve oturmaya meyilli alüvyon zemin profilleri yüzeysel temeller için yetersiz kalmaktaydı. Yapı yüklerinin sağlam ana kayaya güvenle aktarılması için derin kazıklı temel sistemi zorunluydu.",
    solutionMethod: "Rotary delgi makineleri ile tasarım derinliğinde kuyular açıldı; merkezleme aparatlı tam boy donatı kafesleri kuyuya indirildi. Tremie borusuyla dip seviyeden yüzeye doğru sürekli betonlama yapılarak kazıklar monolitik olarak tamamlandı.",
    technicalInfo: [
      { label: "Uygulama Yöntemi", value: "Büyük Çaplı Rotary Fore Kazık" },
      { label: "Lokasyon", value: "Battalgazi / Malatya" },
      { label: "Proje Tipi", value: "Kalıcı Deprem Konutları Derin Temeli" },
      { label: "Yönetmelik Uyumu", value: "TBDY 2018 & TS EN 1536" },
      { label: "Kalite Kontrol", value: "PIT (Kazık Bütünlük) ve beton basınç testleri" }
    ],
    usedEquipment: ["Hidrolik Rotary Delgi Makinesi", "Paletli Servis Vinci", "Tremie Boru Sistemi", "Beton Pompası ve Mikser"],
    result: "Fore kazıklar ana kayaya kilitlenerek üst yapı yükleri için sıfır oturma güvencesi sağlandı; deprem dayanımı yüksek temel sistemi başarıyla teslim edildi.",
    seoTitle: "Malatya Deprem Konutları Fore Kazık Projesi",
    metaDescription: "Malatya Deprem Konutları projesinde yüksek torklu rotary delgi makineleri ile fore kazık ve kazıklı radye temel imalatı — YER6 saha uygulaması.",
    video: {
      videoId: "-I5Nxlqsphs",
      title: "Malatya Deprem Konutları Fore Kazık Saha İmalat Videosu",
      caption: "Malatya deprem konutları sahasında rotary delgi makinesi ile fore kazık delgisi, donatı kafesi indirme ve tremie betonlama operasyonu.",
      orientation: "portrait" as const
    },
    gallery: [
      { src: "/images/projects/malatya-deprem-konutlari-fore-kazik.jpg", alt: "Malatya fore kazık sahasında rotary delgi makinesi ve donatı hazırlığı" }
    ],
    relatedServiceSlugs: ["fore-kazik", "zemin-iyilestirme", "zemin-guclendirme"]
  },
  {
    slug: "hatay-arsuz-muhafaza-borulu-casing-fore-kazik",
    key: "proj_hatay_arsuz_casing",
    category: "Fore Kazık",
    location: "Arsuz / Hatay",
    year: "2025",
    area: "Sahil Şeridi & Kıyı Yapıları",
    metric: "Ø80/Ø100 cm Hidrolik Casing Delgi",
    title: "Hatay Arsuz Muhafaza Borulu (Casing) Fore Kazık İmalatı",
    summary: "Hatay Arsuz sahil bölgesinde yüksek yeraltı suyu ve gevşek alüvyon koşullarında, kuyu stabilitesini korumak amacıyla hidrolik çelik muhafaza borusu (casing) sürülerek gerçekleştirilen Ø80/Ø100 cm fore kazık imalatı.",
    challenge: "Yüksek yeraltı su tablası ve gevşek kum-silt tabakalarında kuyu çeperinin göçmesini engellemek ve kazık geometrisini ekseninde tutmak.",
    solution: "Hidrolik osilatörlü çelik muhafaza borusu (casing) zemine sürülerek delgi açıldı; su altında donatı indirilip tremie yöntemiyle dipten yukarı betonlandı. Muhafaza borusu beton seviyesiyle kontrollü biçimde geri çekilerek kuyu çeperi delgi ve döküm boyunca desteklendi.",
    tags: ["Fore Kazık", "Muhafaza Borusu", "Casing", "Hatay Arsuz", "Su Altı Delgi", "Derin Temel"],
    image: "/images/projects/hatay-arsuz-casing-fore-kazik.jpg",
    imageAlt: "Hatay Arsuz sahilinde muhafaza borulu (casing) fore kazık imalatı — YER6 Geoteknik",
    soilProblem: "Sahil bandındaki yüksek yeraltı suyu ve kendisini tutamayan gevşek alüvyon tabakalar standart delgide kuyu içi çökme riski oluşturmaktaydı.",
    solutionMethod: "Çelik muhafaza borusu (casing) hidrolik baskı ile kuyu boyunca zemine sürüldü. Muhafaza içinde delgi temizliği tamamlandıktan sonra donatı kafesi yerleştirildi ve beton dökülürken boru kontrollü olarak geri çekildi.",
    technicalInfo: [
      { label: "Uygulama Yöntemi", value: "Muhafaza Borulu (Casing) Fore Kazık" },
      { label: "Lokasyon", value: "Arsuz / Hatay" },
      { label: "Kazık Çapları", value: "Ø80 cm ve Ø100 cm" },
      { label: "Zemin Şartı", value: "Yüksek Yeraltı Suyu & Gevşek Alüvyon" },
      { label: "Kalite Kontrol", value: "Kuyu düşeylik kontrolü, PIT testi ve numune deneyleri" }
    ],
    usedEquipment: ["Rotary Delgi Makinesi", "Çelik Muhafaza Borusu (Casing) & Osilatör", "Paletli Servis Vinci", "Tremie Betonlama Ekipmanı"],
    result: "Yüksek yeraltı suyuna rağmen kuyu geometrisi ve beton kalitesi sıfır kayıpla tamamlandı; sağlam bir derin temel sistemi inşa edildi.",
    seoTitle: "Hatay Arsuz Muhafaza Borulu Casing Fore Kazık İmalatı",
    metaDescription: "Hatay Arsuz sahil sahasında yüksek yeraltı suyuna karşı çelik muhafaza borusu (casing) ile Ø80/Ø100 cm fore kazık delgi ve imalatı — YER6 saha uygulaması.",
    video: {
      videoId: "iABCGEeN8F8",
      title: "Hatay Arsuz Muhafaza Borulu Fore Kazık Videosu",
      caption: "Hatay Arsuz sahil sahasında çelik muhafaza borusu (casing) sürülerek gerçekleştirilen fore kazık delgi ve kuyu içi betonlama operasyonu.",
      orientation: "portrait" as const
    },
    gallery: [
      { src: "/images/projects/hatay-arsuz-casing-fore-kazik.jpg", alt: "Hatay Arsuz muhafaza borulu fore kazık şantiye imalatı" }
    ],
    relatedServiceSlugs: ["fore-kazik", "zemin-iyilestirme", "zemin-guclendirme"]
  },
  {
    slug: "korfez-bolgesi-fore-kazik-projesi",
    key: "proj_korfez_fore",
    category: "Fore Kazık",
    location: "Körfez Bölgesi (Yurt Dışı)",
    year: "2017",
    area: "",
    metric: "Çok makineli eş zamanlı imalat",
    title: "Körfez Bölgesi Kule Gelişim Projesi Derin Temel Kazıkları",
    summary: "Körfez bölgesinde büyük ölçekli bir gelişim projesinde, çok sayıda rotary delgi makinesinin eş zamanlı çalıştığı derin temel kazık imalatı.",
    challenge: "Geniş imalat alanında yüksek üretim temposu; sıcak iklim koşullarında çok makineli filo koordinasyonu ve sürekli beton-donatı lojistiği.",
    solution: "Bauer BG 40, IFG BG 36 ve SANY rotary delgi makinelerinden oluşan filo ile paletli servis vinci desteğinde eş zamanlı kazık imalatı planlandı ve yürütüldü.",
    tags: ["Fore Kazık", "Yurt Dışı", "Derin Temel"],
    image: "/images/projects/saha/korfez-fore-kazik-hero.webp",
    imageAlt: "Körfez bölgesinde gökdelen siluetli sahada Bauer BG 40 fore kazık delgi makinesi ve paletli vinç",
    soilProblem: "Bölgeye özgü zayıf ve gevşek üst tabakalar, planlanan yapı yükleri için yüzeysel temel kullanımına izin vermiyordu. Yüksek yapı yüklerinin taşıyıcı tabakalara güvenle aktarılması için büyük çaplı fore kazıklardan oluşan derin temel sistemi gerekiyordu.",
    solutionMethod: "Sahada Bauer BG 40, IFG BG 36 ve SANY rotary delgi makinelerinden oluşan filo eş zamanlı çalıştırıldı. Delgiler muhafaza (kelly) sistemiyle açıldı, donatı kafesleri paletli servis vinçleriyle yerleştirildi ve beton dökümü kesintisiz sürdürüldü. İmalat sırası, makine trafiği ve lojistik günlük planlarla koordine edildi.",
    technicalInfo: [
      { label: "Uygulama Yöntemi", value: "Büyük Çaplı Fore Kazık" },
      { label: "Konum", value: "Körfez Bölgesi (Yurt Dışı)" },
      { label: "Makine Filosu", value: "Bauer BG 40, IFG BG 36, SANY rotary delgi makineleri" },
      { label: "Destek Ekipmanı", value: "Paletli servis vinçleri" },
      { label: "Çalışma Düzeni", value: "Çok makineli eş zamanlı imalat" }
    ],
    usedEquipment: ["Bauer BG 40 Rotary Delgi Makinesi", "IFG BG 36 Rotary Delgi Makinesi", "SANY Rotary Delgi Makineleri", "Paletli Servis Vinçleri", "Donatı Kafesi Yerleştirme Ekipmanı"],
    result: "Çok makineli filo düzeniyle yüksek imalat temposu korundu; derin temel kazıkları proje programına uygun şekilde tamamlandı.",
    seoTitle: "Körfez Bölgesi Kule Gelişim Projesi Derin Temel Kazıkları",
    metaDescription: "Körfez bölgesinde Bauer BG 40, IFG BG 36 ve SANY delgi makineleriyle çok makineli eş zamanlı büyük çaplı fore kazık imalatı — YER6 yurt dışı saha uygulaması.",
    gallery: [
      { src: "/images/projects/saha/korfez-fore-kazik-01.webp", alt: "Körfez sahasında sıralı rotary delgi makineleri ve kırmızı paletli vinçler" },
      { src: "/images/projects/saha/korfez-fore-kazik-02.webp", alt: "Geniş imalat alanında eş zamanlı çalışan fore kazık makineleri" },
      { src: "/images/projects/saha/korfez-fore-kazik-03.webp", alt: "Dört rotary delgi makinesinin sıralandığı fore kazık imalat hattı" },
      { src: "/images/projects/saha/korfez-fore-kazik-04.webp", alt: "Şehir silueti önünde gece-gündüz çalışan fore kazık ekipmanları" },
      { src: "/images/projects/saha/korfez-fore-kazik-05.webp", alt: "Fore kazık sahasında makineler arasında yürüyen saha personeli" },
      { src: "/images/projects/saha/korfez-fore-kazik-06.webp", alt: "Gökdelen manzaralı sahada tek rotary delgi makinesi ile kazık imalatı" },
      { src: "/images/projects/saha/korfez-fore-kazik-07.webp", alt: "Servis vinci kancası altında fore kazık donatı hazırlığı" }
    ],
    relatedServiceSlugs: ["fore-kazik"]
  },
  {
    slug: "avrupa-kentsel-saha-kazik-imalati",
    key: "proj_avrupa_kazik",
    category: "Fore Kazık",
    location: "Çekya (Orta Avrupa)",
    year: "2020",
    area: "",
    metric: "Kent merkezinde dar alan imalatı",
    title: "Çekya Ofis Kampüsü Kazık ve İksa Uygulaması",
    summary: "Yoğun kent dokusunda, ofis yapılarına komşu bir sahada iksa perdesi önünde kazık imalatı.",
    challenge: "Çevre yapılara yakınlık, dar çalışma koridoru ve kent merkezi trafiği içinde ekipman lojistiği; düşük titreşimli imalat gerekliliği.",
    solution: "Kompakt sınıf delgi makinesi ile ahşap kaplamalı iksa perdesi önünde kontrollü kazık imalatı yürütüldü; çevre yapılar üzerindeki etkiler sınırlandırıldı.",
    tags: ["Fore Kazık", "İksa", "Kentsel Saha", "Yurt Dışı"],
    image: "/images/projects/saha/avrupa-kentsel-kazik-imalati.webp",
    imageAlt: "Avrupa kent merkezinde ofis binaları önünde iksa perdesi ve kazık delgi makinesi",
    soilProblem: "Kent merkezindeki derin kazı, komşu ofis yapılarının temellerine yakın konumdaydı. Kazı güvenliğinin sağlanması ve çevre yapılarda deformasyonun önlenmesi için kazı çevresinde destekli bir perde sistemi gerekiyordu.",
    solutionMethod: "Kazı çevresinde ahşap kaplamalı iksa perdesi teşkil edildi; perde önünde kompakt delgi makinesi ile kazık imalatı yapıldı. İmalat sırası, komşu yapı temellerine binen yükleri kademeli aktaracak şekilde planlandı.",
    technicalInfo: [
      { label: "Uygulama Yöntemi", value: "Kazık + İksa Perdesi" },
      { label: "Konum", value: "Çekya (Orta Avrupa)" },
      { label: "Saha Tipi", value: "Yoğun kent dokusu, komşu yapılara bitişik" },
      { label: "Çalışma Koşulu", value: "Dar koridor, düşük titreşim gerekliliği" }
    ],
    usedEquipment: ["Kompakt Delgi Makinesi", "İksa Perde Sistemi", "Deformasyon İzleme Ekipmanı"],
    result: "Kazı, komşu yapılara zarar vermeden güvenle desteklendi; kent merkezi koşullarında imalat programı korundu.",
    seoTitle: "Çekya Ofis Kampüsü Kazık ve İksa Uygulaması",
    metaDescription: "Çekya'da yoğun kent dokusunda iksa perdesi önünde kazık imalatı: dar alan, düşük titreşim ve komşu yapı güvenliği — YER6 yurt dışı uygulaması.",
    relatedServiceSlugs: ["fore-kazik", "iksa-sistemleri"]
  },
  {
    slug: "kopru-temeli-kazik-imalati",
    key: "proj_kopru_kazik",
    category: "Fore Kazık",
    location: "Güney Asya (Yurt Dışı)",
    year: "2018",
    area: "",
    metric: "Nehir yatağında muhafazalı delgi",
    title: "Güney Asya Nehir Köprüsü Temel Kazıkları",
    summary: "Mevcut köprü ayaklarına bitişik nehir yatağında, çelik muhafaza borulu kazık imalatı.",
    challenge: "Nehir yatağında yumuşak ve suya doygun zemin; mevcut köprü ayaklarına yakın çalışmada stabilite ve erişim kısıtları.",
    solution: "Rotary delgi makinesi ile çelik muhafaza boruları kullanılarak delgi stabilitesi sağlandı; kazıklar mevcut yapıya bitişik düzende imal edildi.",
    tags: ["Fore Kazık", "Köprü Temeli", "Yurt Dışı"],
    image: "/images/projects/saha/kopru-temeli-kazik-imalati.webp",
    imageAlt: "Nehir yatağında köprü ayağı yanında çelik muhafaza borusu ile kazık imalatı yapan rotary delgi makinesi",
    soilProblem: "Nehir yatağındaki gevşek, suya doygun alüvyon tabakalar delgi stabilitesini tehdit ediyordu. Köprü yüklerinin sağlam tabakalara aktarılması için derin kazık temel sistemi gerekiyordu.",
    solutionMethod: "Delgiler, göçmeyi önlemek amacıyla çelik muhafaza boruları sürülerek açıldı. Rotary delgi makinesi mevcut köprü ayaklarına bitişik konumlarda kademeli çalıştırıldı; kazık imalatı su seviyesi ve zemin koşulları izlenerek yürütüldü.",
    technicalInfo: [
      { label: "Uygulama Yöntemi", value: "Muhafaza Borulu Fore Kazık" },
      { label: "Saha Tipi", value: "Nehir yatağı, mevcut köprüye bitişik" },
      { label: "Delgi Stabilitesi", value: "Çelik muhafaza borusu" },
      { label: "Ekipman", value: "Rotary delgi makinesi" }
    ],
    usedEquipment: ["Rotary Delgi Makinesi", "Çelik Muhafaza Boruları", "Servis Ekipmanları"],
    result: "Zorlu nehir yatağı koşullarında delgi stabilitesi muhafaza borularıyla sağlandı; köprü temel kazıkları güvenle tamamlandı.",
    seoTitle: "Güney Asya Nehir Köprüsü Temel Kazıkları",
    metaDescription: "Nehir yatağında mevcut köprü ayaklarına bitişik, çelik muhafaza borulu fore kazık imalatı — YER6 Güney Asya köprü temeli uygulaması.",
    relatedServiceSlugs: ["fore-kazik"]
  },
  {
    slug: "yurt-disi-konut-fore-kazik",
    key: "proj_konut_fore",
    category: "Fore Kazık",
    location: "Güney Asya (Yurt Dışı)",
    year: "2016",
    area: "",
    metric: "Bauer BG 28 + SANY filosu",
    title: "Güney Asya Toplu Konut Projesi Fore Kazık İmalatı",
    summary: "Çok bloklu bir konut gelişim projesinde Bauer BG 28 ve SANY rotary delgi makineleriyle fore kazık imalatı.",
    challenge: "Yağışlı dönemde saha zemin koşullarının değişkenliği; çok bloklu yerleşimde makine kaydırma ve imalat sırası koordinasyonu.",
    solution: "Bauer BG 28 ve SANY rotary delgi makineleri blok bazlı imalat planına göre kaydırılarak kazık imalatı kesintisiz sürdürüldü.",
    tags: ["Fore Kazık", "Konut", "Yurt Dışı"],
    image: "/images/projects/saha/konut-fore-kazik-hero.webp",
    imageAlt: "Konut projesi sahasında Bauer BG 28 rotary delgi makinesi kelly bar ve delgi ekipmanı yakın görünüm",
    soilProblem: "Konut bloklarının oturduğu alanda üst tabakalar değişken sertlikte ve yer yer suya doygundu. Blok yüklerinin güvenle taşınması için kazıklı temel sistemi tasarlanmıştı.",
    solutionMethod: "Bauer BG 28 ve SANY rotary delgi makineleri sahada blok bazlı sırayla konumlandırıldı. Delgi, donatı kafesi yerleştirme ve beton döküm zinciri her blokta aynı düzenle tekrarlanarak imalat hızı standartlaştırıldı.",
    technicalInfo: [
      { label: "Uygulama Yöntemi", value: "Fore Kazık" },
      { label: "Konum", value: "Güney Asya (Yurt Dışı)" },
      { label: "Makine Filosu", value: "Bauer BG 28, SANY rotary delgi makineleri" },
      { label: "Saha Tipi", value: "Çok bloklu konut gelişim projesi" }
    ],
    usedEquipment: ["Bauer BG 28 Rotary Delgi Makinesi", "SANY Rotary Delgi Makinesi", "Donatı Kafesi ve Beton Döküm Ekipmanları"],
    result: "Blok bazlı imalat planıyla makine kaydırmaları ve kazık imalatı kesintisiz yürütüldü; temel imalatları üstyapı programını aksatmadan tamamlandı.",
    seoTitle: "Güney Asya Toplu Konut Projesi Fore Kazık İmalatı",
    metaDescription: "Güney Asya'da çok bloklu konut projesinde Bauer BG 28 ve SANY delgi makineleriyle fore kazık imalatı — YER6 yurt dışı saha uygulaması.",
    gallery: [
      { src: "/images/projects/saha/konut-fore-kazik-01.webp", alt: "Konut sahasında kazık imalatı yapan kırmızı SANY rotary delgi makinesi" },
      { src: "/images/projects/saha/konut-fore-kazik-02.webp", alt: "Bauer BG 28 rotary delgi makinesi konut projesi sahasında" }
    ],
    relatedServiceSlugs: ["fore-kazik"]
  }
];

// İşveren, sözleşme veya saha kaynağıyla doğrulanmamış örnek kayıtlar kamuya
// referans proje olarak sunulmaz. Doğrulanırlarsa bu listeye yeniden alınabilir.
const unpublishedProjectSlugs = new Set<string>([]);

export const projects = projectCatalog.filter((project) => !unpublishedProjectSlugs.has(project.slug));

export const equipment = [
  {
    key: "eq_bauer_bg_45",
    groupKey: "fleetGroupForePile",
    icon: "building",
    image: "/images/equipment/bauer-bg-45.jpg",
    imageAlt: "Bauer BG 45 fore kazık delgi makinesi şantiye fotoğrafı",
    relatedProjectSlugs: ["malatya-deprem-konutlari-fore-kazik", "korfez-bolgesi-fore-kazik-projesi"]
  },
  {
    key: "eq_bauer_bg_28_h",
    groupKey: "fleetGroupForePile",
    icon: "building",
    image: "/images/equipment/bauer-bg-28.jpg",
    imageAlt: "Bauer BG 28 H PremiumLine fore kazık delgi makinesi şantiye fotoğrafı",
    relatedProjectSlugs: ["hatay-merkez-emlak-konut-deprem-konutlari-fore-kazik", "yurt-disi-konut-fore-kazik"]
  },
  {
    key: "eq_bauer_bg_18_h",
    groupKey: "fleetGroupForePile",
    icon: "building",
    image: "/images/equipment/bauer-bg-18.jpg",
    imageAlt: "Bauer BG 18 H BT 50 PremiumLine fore kazık delgi makinesi şantiye fotoğrafı",
    relatedProjectSlugs: ["avrupa-kentsel-saha-kazik-imalati", "istanbul-rezidans-fore-kazik"]
  },
  {
    key: "eq_xcmg_xr220d",
    groupKey: "fleetGroupForePile",
    icon: "building",
    image: "/images/equipment/xcmg-xr220d.jpg",
    imageAlt: "XCMG XR220D fore kazık delgi makinesi fotoğrafı",
    relatedProjectSlugs: ["hatay-arsuz-muhafaza-borulu-casing-fore-kazik", "ankara-rayli-sistem-iksa"]
  },
  {
    key: "eq_soilmec_sm_401_drill",
    groupKey: "fleetGroupJetAnchor",
    icon: "drill",
    image: "/images/equipment/soilmec-sm-401.jpg",
    imageAlt: "Soilmec SM-401 kazık delgi makinesi şantiye fotoğrafı",
    relatedProjectSlugs: ["pekintas-duzce-fabrika-jet-grout", "bursa-yunuseli-nida-evleri-jet-grout-zemin-iyilestirme"]
  },
  {
    key: "eq_soilmec_sm_14_drill",
    groupKey: "fleetGroupJetAnchor",
    icon: "drill",
    image: "/images/equipment/soilmec-sm-14.jpg",
    imageAlt: "Soilmec SM-14 jet grout, ankraj ve mikro kazık delgi makinesi fotoğrafı",
    imageCredit: "Fotoğraf: Tommaso Saccarola",
    relatedProjectSlugs: ["aydin-incirliova-meydan-otopark-jet-grout", "bozuyuk-sok-dondurma-tesisi-jet-grout"]
  },
  {
    key: "eq_mdt_180_b_drill",
    groupKey: "fleetGroupJetAnchor",
    icon: "drill",
    image: "/images/equipment/mdt-180-b.jpg",
    imageAlt: "MDT 180 B paletli jet grout, ankraj ve mikro kazık delgi makinesi fotoğrafı",
    relatedProjectSlugs: ["ankara-bala-karayollari-yol-genisletme-jet-grout", "bozuyuk-sok-dondurma-tesisi-jet-grout"]
  },
  {
    key: "eq_casagrande_c6_xp_2",
    groupKey: "fleetGroupJetAnchor",
    icon: "anchor",
    image: "/images/equipment/casagrande-c6-xp-2.jpg",
    imageAlt: "Casagrande C6 XP-2 paletli ankraj, mikro kazık ve jet grout delgi makinesi şantiye fotoğrafı",
    relatedProjectSlugs: ["ankara-rayli-sistem-iksa", "ege-liman-jet-grout-perdesi"]
  },
  {
    key: "eq_soilmec_5t_400j_pump",
    groupKey: "fleetGroupPumpPlant",
    icon: "gauge",
    image: "/images/equipment/soilmec-5t-400j-pump.jpg",
    imageAlt: "Konteyner içerisinde kurulu Soilmec 5T 400J yüksek basınçlı jet grout pompası",
    relatedProjectSlugs: ["aydin-incirliova-meydan-otopark-jet-grout", "bozuyuk-sok-dondurma-tesisi-jet-grout"]
  },
  {
    key: "eq_metax_mp7_pump",
    groupKey: "fleetGroupPumpPlant",
    icon: "gauge",
    image: "/images/equipment/metax-mp7-pump.jpg?v=20260806",
    imageAlt: "Şantiyede tek konteyner içerisinde kurulu Metax MP7 yüksek basınçlı triplex jet grout pompası",
    relatedProjectSlugs: ["ankara-bala-karayollari-yol-genisletme-jet-grout", "pekintas-duzce-fabrika-jet-grout"]
  },
  {
    key: "eq_soilmec_santral",
    groupKey: "fleetGroupPumpPlant",
    icon: "layers",
    image: "/images/equipment/soilmec-gm-25-mixing-plant.jpg",
    imageAlt: "Konteyner içerisinde kurulu Soilmec GM-25 jet grout çimento şerbeti karıştırma santrali",
    relatedProjectSlugs: ["marmara-lojistik-temel-guclendirme", "bursa-yunuseli-nida-evleri-jet-grout-zemin-iyilestirme"]
  },
  {
    key: "eq_silo_60_ton",
    groupKey: "fleetGroupSilo",
    icon: "building",
    image: "/images/equipment/cement-silo-60-ton.jpg?v=20260806",
    imageAlt: "60 ton kapasiteli tek dikey çimento stok silosu",
    imageSourceUrl:
      "https://german.mobile-concretebatchplant.com/sale-45636110-8850mm-total-height-60-ton-concrete-cement-silo-high-performance.html",
    imageCredit: "Ürün fotoğrafı: TORUI 60T çimento silosu",
    relatedProjectSlugs: ["marmara-lojistik-temel-guclendirme", "ankara-bala-karayollari-yol-genisletme-jet-grout"]
  }
];

export const equipmentGroupKeys = [
  "fleetGroupForePile",
  "fleetGroupJetAnchor",
  "fleetGroupPumpPlant",
  "fleetGroupSilo"
] as const;

export const workflow = [
  { key: "wf1", icon: MapPinned },
  { key: "wf2", icon: Gauge },
  { key: "wf3", icon: Network },
  { key: "wf4", icon: BadgeCheck }
];

export const certificateKeys = [
  "cert_methodology",
  "cert_calibration",
  "cert_qa"
];

export const team = [
  { key: "team_design", icon: Waves },
  { key: "team_ops", icon: Factory },
  { key: "team_qa", icon: BadgeCheck }
];

export const blogArticles = [
  {
    slug: "jet-grout-nedir",
    key: "blog_jet_grout",
    read: "9 dk",
    title: "Jet Grout Nedir? Kullanım Alanları ve Çalışma Prensibi",
    excerpt: "Kolon geometrisi, enjeksiyon parametreleri ve kalite kontrol adımlarıyla jet grout teknik rehberi.",
    category: "Jet Grout"
  },
  {
    slug: "fore-kazik-nedir",
    key: "blog_fore_kazik",
    read: "8 dk",
    title: "Fore Kazık Nedir? Tasarım ve Uygulama Esasları",
    excerpt: "Rotary delgi, bentonit ve beton döküm süreçleriyle fore kazık imalatının adım adım açıklaması.",
    category: "Fore Kazık"
  },
  {
    slug: "zemin-iyilestirme-yontemleri",
    key: "blog_zemin_iy",
    read: "14 dk",
    title: "Zemin İyileştirme Nedir? Yöntemler, Seçim ve Uygulama",
    excerpt: "Zemin iyileştirmenin tanımı, gerekli olduğu durumlar; jet grout, DSM, taş kolon, enjeksiyon ve kalite kontrol adımları.",
    category: "Zemin İyileştirme"
  },
  {
    slug: "jet-grout-uygulama-asamalari",
    key: "blog_jet_grout_asama",
    read: "10 dk",
    title: "Jet Grout Uygulama Aşamaları: Delgiden Kalite Kontrole",
    excerpt: "Saha hazırlığı, ekipman kurulumu, delgi, enjeksiyon ve karot testlerine kadar jet grout uygulama akışı.",
    category: "Jet Grout"
  },
  {
    slug: "fore-kazik-nerelerde-kullanilir",
    key: "blog_fore_kazik_alan",
    read: "8 dk",
    title: "Fore Kazık Nerelerde Kullanılır? Uygulama Alanları",
    excerpt: "Yüksek yapılardan köprülere, limanlardan derin kazı perdelerine fore kazığın tercih edildiği proje türleri.",
    category: "Fore Kazık"
  },
  {
    slug: "temel-alti-zemin-guclendirme",
    key: "blog_temel_alti",
    read: "10 dk",
    title: "Temel Altı Zemin Güçlendirme: Yöntemler ve Uygulama",
    excerpt: "Mevcut yapı altında jet grout, mini kazık ve kompansasyon enjeksiyonu ile underpinning uygulaması.",
    category: "Zemin İyileştirme"
  },
  {
    slug: "sivilasma-riskine-karsi-zemin-guclendirme",
    key: "blog_sivilasma",
    read: "11 dk",
    title: "Sıvılaşma Riskine Karşı Zemin Güçlendirme",
    excerpt: "Deprem bölgelerinde sıvılaşmaya yatkın zeminleri jet grout, DSM ve drenaj yöntemleriyle güçlendirme.",
    category: "Zemin İyileştirme"
  },
  {
    slug: "dsm-nedir",
    key: "blog_dsm_nedir",
    read: "9 dk",
    title: "DSM Nedir? Deep Soil Mixing Zemin İyileştirme",
    excerpt: "Derin zemin karıştırma yöntemi DSM'nin çalışma prensibi, sistem türleri ve tasarım kriterleri.",
    category: "DSM"
  },
  {
    slug: "mini-kazik-tercih-nedenleri",
    key: "blog_mini_kazik",
    read: "8 dk",
    title: "Mini Kazık Hangi Durumlarda Tercih Edilir?",
    excerpt: "Sınırlı alanlarda, mevcut yapı altında ve titreşim kısıtlı sahalarda mini kazığın uygulama koşulları.",
    category: "Mini Kazık"
  },
  {
    slug: "kazi-destek-sistemleri-nedir",
    key: "blog_kazi_destek",
    read: "10 dk",
    title: "Kazı Destek Sistemleri Nedir? İksa Türleri ve Seçim",
    excerpt: "Fore kazık perde, diyafram duvar, ankrajlı iksa ve çelik profil perdeler: derin kazı sistem seçim rehberi.",
    category: "İksa"
  }
];
