import type { KnowledgeArticle } from "@/types/knowledge";

export const seoArticles: KnowledgeArticle[] = [
  {
    slug: "jet-grout-kalite-kontrol-rehberi",
    title: "Jet Grout Kalite Kontrol Rehberi: Deneme Kolonu ve Dayanım",
    seoTitle: "Jet Grout Kalite Kontrol Rehberi | YER6",
    description: "Jet grout imalatında kalite kontrol adımları, deneme kolonu zorunluluğu ve uluslararası standartlara (FHWA) göre saha denetimleri.",
    excerpt: "Bir jet grout projesinin başarısı, tasarım değerlerinin sahada doğrulanmasına bağlıdır. FHWA ve USACE standartları, üretim öncesinde deneme kolonları (trial columns) yapılarak çap ve dayanım parametrelerinin kalibre edilmesini zorunlu kılar.",
    category: "Jet Grout",
    readingTime: "8 dk",
    publishedAt: "2026-07-15",
    updatedAt: "2026-07-15",
    heroLabel: "Mühendislik Rehberi",
    introduction: "Jet grout uygulamalarının kalitesi yalnızca çimento sarfiyatına değil, enjeksiyon basıncı, çekme hızı ve zemin türü gibi dinamik parametrelere bağlıdır. Kalite güvencesinin ilk adımı deneme kolonlarıdır.",
    sections: [
      {
        id: "deneme-kolonlari",
        title: "Deneme Kolonları (Trial Columns)",
        blocks: [
          {
            type: "paragraph",
            content: "FHWA-HRT-13-046 yönergelerine göre, her projede tam ölçekli üretim başlamadan önce saha koşullarında deneme kolonları inşa edilmelidir. Bu kolonlar, zemin matrisinin yüksek basınçla ne ölçüde parçalandığını ve çimento şerbetinin hangi çapta yayıldığını gösterir."
          },
          {
            type: "list",
            title: "Deneme Kolonu Parametreleri",
            items: [
              "Enjeksiyon basıncı (400 - 600 bar aralığında kalibrasyon)",
              "Tijin dönüş hızı (RPM) ve geri çekme hızı (cm/dk)",
              "Su/Çimento (W/C) oranı"
            ]
          }
        ]
      },
      {
        id: "dayanim-testleri",
        title: "Dayanım Testleri ve UCS",
        blocks: [
          {
            type: "paragraph",
            content: "Sertleşen jet grout kolonlarından (soilcrete) genellikle 7, 14 ve 28. günlerde elmas uçlu makinelerle karot alınır. Laboratuvarda yapılan Serbest Basınç Dayanımı (Unconfined Compressive Strength - UCS) testleri ile kolonun tasarım mukavemetine ulaşıp ulaşmadığı doğrulanır."
          }
        ]
      }
    ],
    faq: [],
    relatedSlugs: ["jet-grout-nedir", "jet-grout-uygulama-asamalari"],
    keywords: ["jet grout kalite kontrol", "deneme kolonu", "trial column", "UCS testi", "FHWA standartları", "jet grout çap kontrolü"],
    published: true
  },
  {
    slug: "jet-grout-is-guvenligi-ve-spoil-kontrolu",
    title: "Jet Grout İmalatında Dönüş (Spoil) Kontrolünün Önemi",
    seoTitle: "Jet Grout Yüzey Dönüş (Spoil) Kontrolü ve İş Güvenliği | YER6",
    description: "Jet grout uygulamasında yüzeye sürekli çamur (spoil) dönüşünün mühendislik anlamı ve zemin kabarması (heave) riskinin yönetimi.",
    excerpt: "Jet grout imalatı sırasında zemine basılan yüksek hacimli sıvı, yüzeye tahliye edilmelidir (spoil). Dönüşün kesilmesi, yeraltında istenmeyen yanal kırılmalara (hidro-fraktür) ve tehlikeli zemin kabarmalarına yol açar.",
    category: "Jet Grout",
    readingTime: "7 dk",
    publishedAt: "2026-07-15",
    updatedAt: "2026-07-15",
    heroLabel: "Saha Uygulama",
    introduction: "Jet grout bir 'yer değiştirme' veya 'yerine geçme' yöntemidir. Zemin parçalanıp çimento ile karıştıkça, fazla malzemenin yüzeye çıkması sistemin sağlıklı çalıştığının en net göstergesidir.",
    sections: [
      {
        id: "spoil-nedir",
        title: "Spoil (Dönüş) Nedir?",
        blocks: [
          {
            type: "paragraph",
            content: "Spoil; zemindeki delgi kuyusundan yüzeye taşan, çimento şerbeti, su ve zemin parçacıklarından oluşan çamur karışımıdır. Bu dönüş, yüksek basıncın kuyu içinde sıkışmadığını kanıtlar."
          }
        ]
      },
      {
        id: "heave-riski",
        title: "Yanal Kırılma ve Heave (Kabarma) Riski",
        blocks: [
          {
            type: "paragraph",
            content: "Kil oranı yüksek, yoğun zeminlerde kuyu ağzı tıkanabilir. Spoil dönüşü kesildiğinde enjeksiyon derhal durdurulmalıdır. Aksi halde biriken basınç yanal kırılmalara ve komşu yapıların temellerinde yukarı yönlü hareketlere (heave) neden olabilir. USACE EM 1110-2-3506 standardı bu konuda katı kurallar içerir."
          }
        ]
      }
    ],
    faq: [],
    relatedSlugs: ["jet-grout-nedir", "jet-grout-kalite-kontrol-rehberi"],
    keywords: ["jet grout spoil", "zemin kabarması", "heave", "hidro-fraktür", "iş güvenliği", "jet grout dönüş çamuru"],
    published: true
  },
  {
    slug: "fore-kazik-sureklilik-ve-yukleme-testleri",
    title: "Fore Kazık Bütünlük (PIT) ve Yükleme Testleri",
    seoTitle: "Fore Kazık Bütünlük ve Yükleme Testleri Arasındaki Farklar | YER6",
    description: "Fore kazıklarda uygulanan Low-Strain Süreklilik (PIT) testinin sınırları ve taşıma gücünü doğrulayan yükleme testleri.",
    excerpt: "Fore kazık kalitesini doğrulamak için uygulanan PIT (Süreklilik) testi kazığın yapısal bütünlüğünü ölçerken, taşıma kapasitesini göstermez. Kapasite doğrulaması için Statik veya Dinamik yükleme testleri şarttır.",
    category: "Fore Kazık",
    readingTime: "10 dk",
    publishedAt: "2026-07-15",
    updatedAt: "2026-07-15",
    heroLabel: "Kalite Güvencesi",
    introduction: "Yeraltında dökülen betonun homojenliği ve planlanan yükü taşıyıp taşımayacağı, kazık imalatının en büyük soru işaretidir. Doğru test yönteminin seçimi proje güvenliği için elzemdir.",
    sections: [
      {
        id: "pit-testi",
        title: "Süreklilik (PIT / Low-Strain) Testi",
        blocks: [
          {
            type: "paragraph",
            content: "Kazık başına hafif bir çekiçle vurularak sismik dalgaların ölçüldüğü PIT (Pile Integrity Test), boyun verme veya toprak karışması gibi süreksizlikleri tespit eder. Ancak NCHRP Synthesis 318'e göre, boy/çap (L/D) oranı 30'un üzerinde olan çok derin kazıklarda yansıma okumak güçleşir."
          }
        ]
      },
      {
        id: "yukleme-testi",
        title: "Taşıma Kapasitesi: Yükleme Testleri",
        blocks: [
          {
            type: "paragraph",
            content: "Kazığın zemine aktarabileceği gerçek yükü (friction ve end-bearing) ölçmek için Statik Yükleme veya Yüksek Gerinimli Dinamik Yükleme testleri (PDA) kullanılmalıdır. ICE SPERW 3. Baskı, kritik projelerde bu testlerin yapılmasını şart koşar."
          }
        ]
      }
    ],
    faq: [],
    relatedSlugs: ["fore-kazik-nedir", "kazik-yukleme-testleri"],
    keywords: ["fore kazık PIT testi", "süreklilik testi", "kazık yükleme testi", "kazık bütünlük testi", "PDA testi", "crosshole sonic logging"],
    published: true
  },
  {
    slug: "fore-kazik-tremie-beton-dokum-kriterleri",
    title: "Fore Kazık İmalatında Tremie Beton Döküm Standartları",
    seoTitle: "Fore Kazık Tremie Borusu Beton Döküm Standartları | YER6",
    description: "Yüksek yeraltı suyunda bentonitli fore kazık imalatında tremie beton dökümünün mühendislik kuralları ve DFI standartları.",
    excerpt: "Sulu zeminlerde fore kazık betonu asla serbest düşüşle dökülmez. Tremie borusu yöntemiyle dipten yukarı döküm yapılırken borunun en az 3 metre beton içinde kalması kritik bir standarttır.",
    category: "Fore Kazık",
    readingTime: "9 dk",
    publishedAt: "2026-07-15",
    updatedAt: "2026-07-15",
    heroLabel: "Teknik Uygulama",
    introduction: "Bentonit veya polimer çamuru altında beton dökmek, fore kazık üretiminin en hassas aşamasıdır. Tremie borusunun yanlış kullanımı, kazık içinde çamur boşluklarına ve ciddi taşıma gücü kayıplarına yol açar.",
    sections: [
      {
        id: "tremie-prensibi",
        title: "Tremie Yöntemi Nedir?",
        blocks: [
          {
            type: "paragraph",
            content: "Tremie borusu, kuyu tabanına kadar indirilen çelik bir boru hattıdır. Beton bu borudan dökülerek, kuyu içindeki suyu ve bentoniti yukarı doğru iter. Böylece beton, suyla karışmadan homojen bir şekilde yerleşir."
          }
        ]
      },
      {
        id: "gomulme-derinligi",
        title: "1.5 - 3.0 Metre Gömülme Kuralı (TS EN 1536 & DFI/EFFC Rehberi)",
        blocks: [
          {
            type: "paragraph",
            content: "TS EN 1536 ve DFI/EFFC 'Tremie Concrete for Deep Foundations' rehberine göre, beton dökümü boyunca tremie borusunun ucu sürekli olarak taze betonun içinde kalmalıdır (en az 1.5 metre, ideal saha uygulaması olarak 1.5 ila 3.0 metre aralığında gömülü). Borunun yanlışlıkla betondan çıkması, kuyu içindeki çamurun betonun içine akmasına (soğuk derz) neden olur ve o kazık ret (red) edilir."
          }
        ]
      }
    ],
    faq: [],
    relatedSlugs: ["fore-kazik-nedir", "fore-kazik-nerelerde-kullanilir"],
    keywords: ["fore kazık tremie", "tremie borusu", "bentonit", "beton dökümü", "DFI standartları", "fore kazık soğuk derz"],
    published: true
  },
  {
    slug: "dsm-karistirma-enerjisi-ve-dayanim-iliskisi",
    title: "DSM (Deep Soil Mixing) Karıştırma Enerjisi ve Dayanım",
    seoTitle: "DSM Karıştırma Enerjisi ve Zemin Dayanım İlişkisi | YER6",
    description: "Derin Zemin Karıştırma (DSM) yönteminde kolon mukavemetini belirleyen Blade Rotation Number (BRN) ve karışım enerjisi tasarımı.",
    excerpt: "DSM kolonlarının dayanımı sadece kullanılan çimento miktarıyla değil, zemine aktarılan mekanik karıştırma enerjisi (Blade Rotation Number) ile doğrudan ilişkilidir.",
    category: "DSM",
    readingTime: "9 dk",
    publishedAt: "2026-07-15",
    updatedAt: "2026-07-15",
    heroLabel: "Mühendislik Rehberi",
    introduction: "Derin zemin karıştırma yönteminde (DSM), kil ve silt gibi zeminlerin çimento ile homojen biçimde reaksiyona girmesi için belli bir mekanik işe ihtiyaç vardır. Zemin laboratuvar tasarımı, makine sahasında karıştırma enerjisine dönüştürülmelidir.",
    sections: [
      {
        id: "brn-kavrami",
        title: "Blade Rotation Number (BRN) Nedir?",
        blocks: [
          {
            type: "paragraph",
            content: "BRN, bir metrelik ilerleme sırasında DSM bıçaklarının zemini kaç tur kestiğini gösteren bir endekstir. FHWA-NHI-13-046 rehberine göre, BRN'nin artması (daha fazla dönüş, daha yavaş ilerleme) karışım homojenliğini ve dayanımı artırır."
          }
        ]
      },
      {
        id: "organik-zeminler",
        title: "Organik İçerikli Zeminlerde Bağlayıcı Seçimi",
        blocks: [
          {
            type: "paragraph",
            content: "Yüksek plastik kil veya turba (organik içerik > %5) gibi zeminlerde, çimentonun priz alması zorlaşır. Bu tür sahalarda sadece karıştırma enerjisi yetmez; çimentoya ek olarak Sönmemiş Kireç (Quicklime) katılarak hidratasyon ısısı artırılmalı ve boşluk suyu buharlaştırılmalıdır."
          }
        ]
      }
    ],
    faq: [],
    relatedSlugs: ["dsm-nedir", "zemin-iyilestirme-yontemleri"],
    keywords: ["DSM", "Deep Soil Mixing", "Blade Rotation Number", "BRN", "zemin-çimento karışımı", "organik zemin iyileştirme"],
    published: true
  },
  {
    slug: "sivilasma-tas-kolon-ve-dikey-dren-kombinasyonu",
    title: "Sıvılaşma Mitigasyonu: Taş Kolon ve Dikey Dren (Wick Drain)",
    seoTitle: "Sıvılaşmaya Karşı Taş Kolon ve Dikey Dren (Wick Drain) Çözümleri | YER6",
    description: "İnce taneli (siltli) kumlarda zemin sıvılaşmasını önlemek için taş kolonların dikey drenlerle desteklenmesinin teknik nedenleri.",
    excerpt: "Sıvılaşmaya karşı sıkça kullanılan taş kolonlar, 'ince tane' (silt/kil) oranının yüksek olduğu kumlarda boşluk suyu basıncını yeterince hızlı sönümleyemez. Bu durumda prefabrik dikey drenlerin (wick drains) entegrasyonu kritik bir mühendislik çözümüdür.",
    category: "Zemin İyileştirme",
    readingTime: "11 dk",
    publishedAt: "2026-07-15",
    updatedAt: "2026-07-15",
    heroLabel: "Deprem Mühendisliği",
    introduction: "Zemin sıvılaşması (liquefaction), deprem sarsıntısı sırasında suya doygun kumların taşıma gücünü tamamen yitirmesidir. Taş kolon (Vibro Replacement), hem zemini sıkıştırarak hem de drenaj sağlayarak sıvılaşmayı önler.",
    sections: [
      {
        id: "ince-tane-etkisi",
        title: "İnce Tane (Fines) Oranının Etkisi",
        blocks: [
          {
            type: "paragraph",
            content: "Eğer kumun içinde %15'ten fazla silt veya kil (fines) varsa, sismik dalgalar geldiğinde oluşan aşırı boşluk suyu basıncı, taş kolonlara doğru yeterince hızlı akamaz (zemin geçirimsizleşir). Bu durumda sıvılaşma gerçekleşebilir."
          }
        ]
      },
      {
        id: "dikey-drenler",
        title: "Wick Drain (Dikey Dren) Kombinasyonu",
        blocks: [
          {
            type: "paragraph",
            content: "Uluslararası araştırmalar (Missouri S&T, Rollins vd.), taş kolonların arasına PVD (Prefabrik Dikey Dren) yerleştirilmesinin drenaj yolunu dramatik şekilde kısalttığını kanıtlamıştır. Bu hibrit çözüm, siltli kumlarda sıvılaşma ve yanal yayılmayı önlemede en etkin ve maliyet-optimum yaklaşımlardan biridir."
          }
        ]
      }
    ],
    faq: [],
    relatedSlugs: ["tas-kolon-nedir", "sivilasma-riskine-karsi-zemin-guclendirme"],
    keywords: ["zemin sıvılaşması", "taş kolon", "vibro kompaksiyon", "wick drain", "dikey dren", "deprem zemin iyileştirme", "TBDY 2018"],
    published: true
  },
  {
    slug: "zemin-turune-gore-iyilestirme-yontemi-secimi",
    title: "Zemin Türüne Göre İyileştirme Yöntemi Seçim Matrisi",
    seoTitle: "Zemin Türüne Göre Geoteknik İyileştirme Yöntemi Seçimi | YER6",
    description: "Kil, silt, kum ve çakıl zeminlerde geoteknik problemlere (oturma, taşıma, sıvılaşma) karşı doğru zemin iyileştirme yönteminin seçilmesi.",
    excerpt: "Her zemin için tek bir mucizevi yöntem yoktur. İyileştirme yöntemi; zeminin granülometrisine (dane boyutu), yeraltı suyu seviyesine ve hedeflenen proje yüklerine göre seçilmelidir.",
    category: "Zemin İyileştirme",
    readingTime: "12 dk",
    publishedAt: "2026-07-15",
    updatedAt: "2026-07-15",
    heroLabel: "Karar Destek Rehberi",
    introduction: "Bir projenin bütçesini ve güvenliğini belirleyen en önemli faktör, zemin etüt raporundaki geoteknik verilere uygun bir temel güçlendirme tasarımının (Jet Grout, DSM, Taş Kolon vb.) yapılmasıdır.",
    sections: [
      {
        id: "granuler-zeminler",
        title: "Kum ve Çakıl Zeminler (Kohezyonsuz)",
        blocks: [
          {
            type: "list",
            title: "Uygulanabilir Yöntemler:",
            items: [
              "Vibro Kompaksiyon: Temiz kumlarda en ucuz ve hızlı yöntem.",
              "Taş Kolon: Siltli kumlarda sıvılaşma önlemi için.",
              "Kompaksiyon Enjeksiyonu: Düşük baş mesafeli yerlerde temel altı (underpinning) uygulaması için."
            ]
          }
        ]
      },
      {
        id: "kohezyonlu-zeminler",
        title: "Kil ve Silt Zeminler (Kohezyonlu)",
        blocks: [
          {
            type: "list",
            title: "Uygulanabilir Yöntemler:",
            items: [
              "DSM (Deep Soil Mixing): Geniş alanlarda (lojistik, liman) oturma kontrolü için en ekonomik çözüm.",
              "Jet Grout: Su geçirimsizlik perdesi gereken veya çok sert katmanları aşması gereken dar kentsel kazılarda idealdir.",
              "Wick Drain + Sürşarj: Uzun proje süresi olan otoyol dolgularında konsolidasyonu hızlandırmak için."
            ]
          }
        ]
      }
    ],
    faq: [],
    relatedSlugs: ["zemin-iyilestirme-yontemleri", "jet-grout-nedir", "dsm-nedir", "tas-kolon-nedir"],
    keywords: ["zemin iyileştirme seçimi", "kum zemin sıvılaşması", "killi zemin güçlendirme", "geoteknik tasarım matrisi"],
    published: true
  },
  {
    slug: "geoteknik-firma-secimi-ve-kriterleri",
    title: "Geoteknik Yüklenici (Firma) Seçiminde Kritik Kriterler",
    seoTitle: "Zemin İyileştirme ve Geoteknik Firma Seçimi | YER6",
    description: "Zemin iyileştirme ve fore kazık firmalarını seçerken makine parkı, deneme kolonu, kalite kontrol ve mühendislik yeterliliğinin değerlendirilmesi.",
    excerpt: "Zemin güçlendirme, standart bir 'beton döküm' işlemi değil; tamamen sahaya özgü dinamikleri olan bir mühendislik operasyonudur. Yanlış firma seçimi, milyarlarca liralık üst yapının risk altında kalmasına neden olur.",
    category: "Kalite Kontrol",
    readingTime: "8 dk",
    publishedAt: "2026-07-15",
    updatedAt: "2026-07-15",
    heroLabel: "Endüstri Standartları",
    introduction: "Türkiye pazarında zemin iyileştirme yapan çok sayıda firma bulunmaktadır. Ancak uluslararası standartlara (FHWA, Eurocode 7) göre faaliyet gösteren firmaları ayırt etmek için belirli parametrelere bakılmalıdır.",
    sections: [
      {
        id: "makine-ve-dijital",
        title: "1. Makine Parkı ve Dijital Takip Sistemi",
        blocks: [
          {
            type: "paragraph",
            content: "Geoteknik firmanın, proje terminlerine ve değişken zemin şartlarına doğrudan uyarlanabilir modern bir makine parkına sahip olması saha operasyonlarında hız ve teknik esneklik sağlar. Daha da önemlisi, DSM veya Jet Grout gibi imalatlarda enjeksiyon basıncı, devir hızı ve debi verilerini anlık kaydeden dijital sensör (data logger) sistemlerinin bulunması kalite güvence ve kalite kontrol (QA/QC) süreçleri için teknik bir zorunluluktur."
          }
        ]
      },
      {
        id: "muhendislik-ve-kalite",
        title: "2. Deneme Kolonu ve QA/QC Disiplini",
        blocks: [
          {
            type: "paragraph",
            content: "Firma, işe başlamadan önce 'Deneme Kolonu' (Trial Column) yapmayı teklif ediyor mu? İmalat sonrasında Karot Testi (UCS), PIT, veya Yükleme testlerini bağımsız laboratuvarlarla yürütüyor mu? Bu sorulara 'evet' cevabı alınmadan geoteknik risk devredilmemelidir."
          }
        ]
      }
    ],
    faq: [],
    relatedSlugs: ["zemin-iyilestirme-yontemleri", "zemin-etudu-nasil-yapilir"],
    keywords: ["zemin iyileştirme firmaları", "geoteknik firmaları", "fore kazık firmaları", "jet grout firmaları", "zemin güçlendirme firmaları"],
    published: true
  },
  {
    slug: "dsm-zemin-iyilestirme-firmalari-ve-birim-fiyatlari",
    title: "DSM Birim Fiyatları 2026 ve Yüklenici Seçim Kriterleri",
    seoTitle: "DSM Birim Fiyatları 2026 ve Firma Seçimi | YER6",
    description: "2026 DSM kolon metre birim fiyatları (Ø60-Ø100 cm), fore kazığa göre maliyet kıyaslaması ve çift milli BRN otomasyonlu yüklenici seçim kriterleri rehberi.",
    excerpt: "DSM yapan firmalar ve DSM zemin iyileştirme (Deep Soil Mixing) 2026 birim fiyatları; çift milli kuleler, sıfır hafriyat avantajı ve günlük 350-600 m üretim hızıyla fore kazığa göre %40-50 maliyet tasarrufu sunar.",
    category: "DSM",
    readingTime: "12 dk",
    publishedAt: "2026-07-25",
    updatedAt: "2026-11-26",
    heroLabel: "DSM Yapan Firmalar & 2026 Fiyatları",
    introduction: "Endüstriyel tesisler, organize sanayi bölgeleri (OSB), lojistik depolar, fabrika tabanları ve sıvılaşma riski taşıyan alüvyal sahalarda **DSM yapan firmalar** (Deep Soil Mixing / Derin Zemin Karıştırma firmaları) arasında doğru yükleniciyi seçmek; projenin hem taşıma gücü güvenliğini hem de yatırım bütçesini doğrudan belirler. YER6 Geoteknik, TS EN 14679 normlarına uygun çift milli (twin-shaft) yüksek torklu kuleleriyle sahada hafriyat çıkarmadan ve çamur atığı oluşturmadan zemin-çimento kolonları (soil-cement) üretir. Fore kazığa göre %40-50, jet grout'a göre %35 maliyet avantajı sağlayan DSM teknolojisi hakkında doğrudan teklif almak için [DSM Zemin İyileştirme Hizmetimizi](/services/dsm/) inceleyebilir, anlık metraj ve maliyet analizi için [DSM Maliyet Hesaplama](/hesaplama/dsm-maliyet-hesaplama/) aracımızı kullanabilirsiniz.",
    sections: [
      {
        id: "dsm-firmalari-secimi",
        title: "1. DSM Yapan Firmalar Seçiminde 4 Hayati Mühendislik Kriteri",
        blocks: [
          {
            type: "paragraph",
            content: "DSM projelerinde başarı; firmanın sahip olduğu delgi kulelerinin tork kapasitesine, çift milli (twin-shaft) bıçak tasarımına ve sahada her metre derinlikte harcanan karıştırma enerjisini (Blade Rotation Number - BRN) dijital olarak kayıt altına alabilmesine bağlıdır. YER6 Geoteknik, laboratuvar ön karışım (trial mix) tasarımıyla optimum çimento dozajını belirler ve SCADA kontrollü mikser santralleriyle hatasız şerbet karışımı sağlar."
          },
          {
            type: "list",
            items: [
              "Çift Milli (Twin-Shaft) Kule Donanımı: Tek milli sistemlere göre imalat süresini yarı yarıya indiren ve kolon kesişimini kusursuz sağlayan yüksek torklu makineler.",
              "Dijital BRN ve MWD Kayıt Bilgisayarı: Her metrede devir sayısını, penetrasyon/çekme hızını ve çimento debisini otomatik arşivleyen otomasyon sistemi.",
              "Bağımsız UCS Karot Testleri: İmalattan 28 gün sonra kolonlardan karot alınarak 1.5 - 4.0 MPa serbest basınç dayanımının akredite laboratuvarlarca doğrulanması.",
              "Türkiye Geneli Mobilizasyon Gücü: Marmara, Ege, İç Anadolu ve deprem bölgelerindeki OSB sanayi sahalarına 48 saatte şantiye kurulumu."
            ]
          }
        ]
      },
      {
        id: "dsm-birim-fiyat-2026",
        title: "2. 2026 DSM Birim Fiyatları ve Kolon Metre Maliyet Analizi",
        blocks: [
          {
            type: "paragraph",
            content: "2026 yılı geoteknik şantiye verilerine göre DSM metre birim fiyatları; kolon çapına (Ø60 cm, Ø80 cm, Ø100 cm), toplam metraja, zeminin doğal su muhtevasına ve hedeflenen UCS dayanımına göre belirlenen çimento dozajına (160 - 320 kg/m³) bağlı olarak şekillenir:"
          },
          {
            type: "list",
            items: [
              "Ø60 cm DSM Kolonu: 750 – 1.100 TL / metre (Hafif ve orta yükler, sıvılaşma önleme kafesi)",
              "Ø80 cm Standart DSM Kolonu: 1.050 – 1.550 TL / metre (OSB fabrika zeminleri, lojistik depolar)",
              "Ø100 cm Büyük Çaplı DSM Kolonu: 1.500 – 2.200 TL / metre (Ağır endüstriyel makine temelleri, silo ve tank tabanları)"
            ]
          },
          {
            type: "note",
            title: "Maliyet Tasarrufu Uyarısı",
            content: "DSM yönteminde kuyu ağzından çıkan çimento-zemin çamuru (deburbe / spoil) olmadığı için hafriyat tahliyesi, kamyon nakliyesi ve döküm sahası ücretleri sıfırlanır. Bu durum toplam şantiye bütçesinde ilave %15-20 dolaylı tasarruf sağlar."
          }
        ]
      },
      {
        id: "dsm-vs-fore-kazik",
        title: "3. Fabrika ve OSB Zeminlerinde Neden Fore Kazık Yerine DSM Tercih Edilmeli?",
        blocks: [
          {
            type: "paragraph",
            content: "Geniş oturum alanına sahip sanayi yapılarında (10.000 - 50.000 m² fabrika ve antrepo tabanları) fore kazık projelendirmek, aşırı yüksek hazır beton ve demir donatı maliyeti nedeniyle yatırımcıya ağır bir finansal yük getirir. Oysa ki bu yapılarda amaç noktasal ağır bina yükü taşımak değil, geniş taban plağının altındaki alüvyon zeminin taşıma gücünü homojenleştirmek ve farklı oturmaları engellemektir."
          },
          {
            type: "paragraph",
            content: "DSM yöntemi bu ihtiyacı tam olarak karşılar: Donatı demiri gerektirmez, hazır beton mikseri trafiğine ihtiyaç duymaz (yerinde dökme çimento silolarıyla çalışır) ve çift milli makinelerle günde 350-600 metre kolon üretir. Yatırımcı fore kazığa kıyasla toplam bütçede %40 ila %50 net tasarruf elde ederken, imalat süresi de 3-4 kat kısalır."
          }
        ]
      },
      {
        id: "dsm-endustriyel-osb",
        title: "4. Sanayi Parselleri ve Lojistik Depolarda DSM Kafes (Grid) Sistemi",
        blocks: [
          {
            type: "paragraph",
            content: "Ağır zemin yükü taşıyan lojistik antrepolar ve endüstriyel zemin betonlarında, noktasal kazıklar yerine kesişen veya kafes (grid) düzeninde imal edilen DSM kolonları zemin rijitliğini homojenleştirir. Bu sistem diferansiyel oturmaları sınırlandırırken, deprem anında alüvyal tabakanın sıvılaşma potansiyelini ortadan kaldırır."
          }
        ]
      },
      {
        id: "dsm-makine-parkuru",
        title: "5. YER6 Çift Milli (Twin-Shaft) DSM Parkuru ve Otomatik Kalite Kaydı (BRN)",
        blocks: [
          {
            type: "paragraph",
            content: "YER6 Geoteknik bünyesindeki Bauer BG 45 ve BG 28 H taşıyıcılı çift milli DSM kuleleri, yüksek torklu rotary kafaları ile sert killeri ve siltli katmanları dahi kolaylıkla mekanik olarak parçalar. Karıştırma esnasında her 1 metre derinlik için minimum 350 devir karıştırma enerjisi (BRN ≥ 350 devir/m) uygulanarak zemin-çimento harmanının homojenliği garanti altına alınır."
          }
        ]
      },
      {
        id: "dsm-ts-en-14679-standart",
        title: "6. TS EN 14679 Standartlarında Kalite Kontrol ve UCS Basınç Deneyleri",
        blocks: [
          {
            type: "paragraph",
            content: "TS EN 14679 ve güncel Avrupa normları (EN 14679) uyarınca derin zemin karıştırma; dry ve wet mixing yöntemleri, süpervizyon, enstrümantasyon, periyodik şerbet yoğunluk kontrolleri ve kalite denetimlerini kapsar. İmalattan 28 gün sonra kolonlardan karot numuneleri alınarak Tek Eksenli Serbest Basınç Dayanımı (UCS) testlerine tabi tutulur; hedeflenen 1.5 - 4.0 MPa dayanım eşiği bağımsız akredite laboratuvarlarca raporlanır."
          }
        ]
      }
    ],
    faq: [
      { question: "DSM zemin iyileştirme metraj ve teklifi nasıl hesaplanır?", answer: "Saha zemin etüt raporu (SPT/CPT verileri) incelenir, hedeflenen UCS dayanımına göre çimento dozajı belirlenir ve toplam kolon metrajı (m/tül veya m³) üzerinden 24 saat içinde resmi birim fiyat teklifi hazırlanır." },
      { question: "DSM yöntemi fabrika ve depo zeminlerinde neden fore kazıktan daha avantajlıdır?", answer: "DSM yerindeki zemini çimentoyla karıştırır. Donatı demiri gerektirmez, kuyu ağzından hafriyat ve çamur çıkarmaz, günlük 350-600 metre imalat hızıyla süreyi kısaltır ve toplam bütçede %40-50 net tasarruf sağlar." },
      { question: "2026 DSM kolon metre birim fiyatları ne kadardır?", answer: "Kolon çapına ve zemin sınıfına göre 2026 yılı DSM birim fiyatları Ø60 cm için 750-1.100 TL/m, Ø80 cm için 1.050-1.550 TL/m, Ø100 cm için 1.500-2.200 TL/m aralığındadır." },
      { question: "DSM hangi zemin türlerinde en yüksek verimi sağlar?", answer: "Yumuşak killer, siltli alüvyonlar, gevşek ince kumlar ve kontrolsüz dolgularda en yüksek performans ve taşıma gücü artışını sağlar." }
    ],
    relatedSlugs: ["dsm-nasil-uygulanir", "jet-grout-ve-dsm-farki", "dsm-nedir"],
    keywords: [
      "dsm yapan firmalar",
      "dsm firmaları",
      "dsm zemin iyileştirme firmaları",
      "deep soil mixing firmaları",
      "deep soil mixing zemin iyileştirme",
      "dsm birim fiyat",
      "deep soil mixing birim fiyat",
      "dsm metre fiyatı 2026",
      "dsm zemin güçlendirme",
      "dsm zemin iyileştirme"
    ],
    published: true
  },
  {
    slug: "ongermeli-ankraj-firmalari-ve-uygulama-rehberi",
    title: "Öngermeli Ankraj Uygulama Rehberi: Derin Kazı İksa ve Halatlı Ankraj",
    seoTitle: "Öngermeli Ankraj Rehberi: İksa Tasarımı, Halatlı Ankraj ve Kabul Testi | YER6",
    description: "Öngermeli ankraj firmaları seçimi, kalıcı ve geçici halatlı ankraj imalatı, ön germe kuvveti ve iksa perdesi enstrümantasyon rehberi.",
    excerpt: "Öngermeli ankraj, derin kazılarda oluşan yanal zemin basınçlarını germe halatları ve çimento enjeksiyonuyla derin sağlam zemin kütlesine aktaran aktif destek sistemidir.",
    category: "Ankraj & İksa",
    readingTime: "9 dk",
    publishedAt: "2026-07-25",
    updatedAt: "2026-07-25",
    heroLabel: "İksa ve Derin Kazı Rehberi",
    introduction: "Kent içi dar şantiyelerde, komşu parsel sınırlarında ve derin bina kazılarında güvenli çalışma ortamı oluşturmak için öngermeli ankraj ve kazıklı iksa sistemleri bir arada projelendirilir. TS EN 1537 ve EN ISO 22477-5 standartlarına uygun tasarım, iksa stabilitesinin temel güvencesidir.",
    sections: [
      {
        id: "ankraj-firmalari-kritik",
        title: "1. Öngermeli Ankraj Uygulamasında Firma Yeterliliği ve Saha Uzmanlığı",
        blocks: [
          {
            type: "paragraph",
            content: "Ankraj imalatında rotary veya darbeli delgi kalitesi, kuyu sapma kontrolü ve çimento grout enjeksiyonu kadar hayati olan diğer aşamalar; kalibre edilmiş hidrolik krikolarla ön germe (pre-stressing), kilitlenme yükü (lock-off load) ayarı ve EN ISO 22477-5 uyarınca kabul testleridir. YER6, her ankraj imalatında basınç-deplasman ve sünme (creep) grafiklerini anlık sensörlerle kayıt altına alır."
          }
        ]
      },
      {
        id: "ankraj-kapasite-ve-kök-boyu",
        title: "2. Halat Sayısı, Serbest Boy (Free Length) ve Kök Boyu (Bond Length) Mekaniği",
        blocks: [
          {
            type: "paragraph",
            content: "Derin kazılarda yanal zemin basıncına göre 3x0.6\", 4x0.6\" veya 5x0.6\" yüksek mukavemetli çelik halat (strand) demetleri kullanılır. Serbest boy (L_fr), potansiyel Rankine/Coulomb aktif kayma prizmasının en az 1.5 ila 2.0 metre ötesine uzatılmalıdır. Kök boyu (L_b) ise sağlam kaya veya sıkı tabakada genellikle 6 ila 10 metre arasında projelendirilerek basınçlı grout enjeksiyonu ile zemine kilitlenir."
          }
        ]
      },
      {
        id: "ankraj-ts-en-1537-test",
        title: "3. TS EN 1537 ve EN ISO 22477-5 Standartlarında Test Metodolojisi",
        blocks: [
          {
            type: "paragraph",
            content: "TS EN 1537 ve EN ISO 22477-5 standartları; Araştırma (Investigation), Uygunluk (Suitability) ve Kabul (Acceptance/Proof) testlerini zorunlu kılar. İmal edilen her üretim ankrajı, servis yükünün 1.25 ila 1.50 katına kadar kademeli gerilerek yük tutma periyotlarında sünme/yük kaybı (creep displacement rate) sınırları denetlenir. Kabul kriterlerini sağlayan ankrajlar kilit yüküne sabitlenir."
          }
        ]
      },
      {
        id: "ankraj-cift-korozyon-korumasi",
        title: "4. Kalıcı Ankrajlarda Çift Korozyon Koruması (DCP)",
        blocks: [
          {
            type: "paragraph",
            content: "Hizmet ömrü 2 yılı aşan kalıcı zemin ankrajlarında çift korozyon koruması (Double Corrosion Protection - DCP) uygulanır. Halat demetleri hem fabrika ortamında oluklu yüksek yoğunluklu polietilen (HDPE) kılıf içine harçla hapsedilir hem de saha enjeksiyonu ile zemin temasından tamamen yalıtılarak 50-100 yıllık tasarım ömrü güvenceye alınır."
          }
        ]
      }
    ],
    faq: [
      { question: "Geçici ve kalıcı ankraj arasındaki fark nedir?", answer: "Geçici ankrajlar inşaat süresince (12-24 ay) kazı yüzeyini tutar; kalıcı ankrajlar ise yapı ömrü boyunca (50-100 yıl) çift korozyon korumalı (DCP) HDPE kılıf ve özel enjeksiyon bariyerleri ile çalışır." },
      { question: "Ankrajlı iksa sistemi derin kazılarda neden zorunludur?", answer: "Kent içi bitişik nizam kazılarda komşu yapıların ve çevre yolların kazı çukuruna doğru yatay ötelenmesini önlemek için iksa perdesi arkasına öngermeli ankraj uygulanarak deformasyonlar milimetrik toleranslarda sınırlandırılır." },
      { question: "Öngermeli halatlı ankraj hangi zeminlerde uygulanır?", answer: "Kaya, çakıl, sıkı kum ve sert killi zeminlerde yüksek kök tutunma kapasitesi sağlar. Zayıf ve gevşek zeminlerde ise mansetli boru (tube à manchette) ile kademeli basınçlı enjeksiyon uygulanarak kök mukavemeti artırılır." }
    ],
    relatedSlugs: ["kazi-destek-sistemleri-nedir", "zemin-iyilestirme-risk-yonetimi"],
    keywords: ["öngermeli ankraj firmaları", "ankraj firmaları", "halatlı ankraj", "ankrajlı iksa", "öngermeli zemin ankrajı"],
    published: true
  },
  {
    slug: "eurocode-7-ve-tbdy-2018-zemin-guclendirme-standartlari",
    title: "Eurocode 7 ve TBDY 2018 Zemin Güçlendirme Standartları Rehberi",
    seoTitle: "Eurocode 7 ve TBDY 2018 Zemin Güçlendirme & İyileştirme Standartları | YER6",
    description: "Eurocode 7 (EN 1997) ve Türkiye Deprem Yönetmeliği (TBDY 2018) geoteknik tasarım esasları, taşıma gücü ve oturma hesabı kriterleri.",
    excerpt: "Eurocode 7 ve TBDY 2018 yönetmelikleri, zemin güçlendirme projelerinde sınır durumlar (ULS/SLS), kısmi güvenlik katsayıları ve sıvılaşma analizi esaslarını belirler.",
    category: "Zemin İyileştirme",
    readingTime: "11 dk",
    publishedAt: "2026-08-01",
    updatedAt: "2026-08-01",
    heroLabel: "Uluslararası Geoteknik Standartlar",
    introduction: "Modern zemin güçlendirme projelerinde yapısal güvenlik; Eurocode 7 (EN 1997-1) ve TBDY 2018 (Bölüm 16) geoteknik tasarım ilkelerinin sahada eksiksiz uygulanmasına bağlıdır.",
    sections: [
      {
        id: "eurocode7-tasarim",
        title: "1. Eurocode 7 (EN 1997) Geoteknik Tasarım Yaklaşımları",
        blocks: [
          {
            type: "paragraph",
            content: "Eurocode 7, geoteknik projelerde Tasarım Yaklaşımı 1 (DA1), DA2 ve DA3 olmak üzere 3 farklı kısmi güvenlik katsayısı kombinasyonu tanımlar. Türkiye uygulamasında TBDY 2018 Bölüm 16 ile uyumlu olarak taşıma gücü ve yenilme analizi taşıma gücü katsayıları (DA2/DA1-2) esas alınır."
          }
        ]
      },
      {
        id: "tbdy2018-sivilasma",
        title: "2. TBDY 2018 Bölüm 16 Sıvılaşma ve Zemin İyileştirme Esasları",
        blocks: [
          {
            type: "paragraph",
            content: "TBDY 2018 Bölüm 16, sıvılaşma değerlendirmesinde güvenlik koşulunu sağlamayan tabakalar için taşıma gücü kaybı, oturma ve yanal yayılma gibi sonuçların incelenmesini; gerekli görüldüğünde üstyapı ve/veya zemin iyileştirmesi uygulanmasını öngörür. Yönetmelik belirli bir yöntemi isim vererek zorunlu kılmaz; sıvılaşma değerlendirmesi düzeltilmiş SPT (N1,60) veya CPT verisi, plastisite indisi, dane dağılımı ve yeraltı suyu seviyesi birlikte ele alınarak yapılır. Yöntem seçimi (Jet Grout, DSM, taş kolon, kazıklı temel veya bunların kombinasyonu) zemin profiline, yapı yüklerine, hedeflenen performansa ve proje şartnamesine göre geoteknik mühendisliği hesaplarıyla belirlenir. YER6, her projede imalat öncesi ve sonrası CPT/SPT doğrulamasını gerçekleştirerek tasarım hedeflerini belgeler."
          }
        ]
      }
    ],
    faq: [
      { question: "TBDY 2018'e göre hangi zeminlerde zemin iyileştirme zorunludur?", answer: "Yeraltı su seviyesi yüksek, SPT N1,60 < 15 olan gevşek kum ve siltti zeminlerde sıvılaşma riski tespit edildiğinde zemin iyileştirme zorunludur." }
    ],
    relatedSlugs: ["zemin-iyilestirme-planlama", "zemin-kalite-kontrol-standartlari"],
    keywords: ["Eurocode 7 zemin", "TBDY 2018 zemin güçlendirme", "geoteknik tasarım standartları", "EN 1997 zemin iyileştirme"],
    published: true
  },
  {
    slug: "astm-d2166-jet-grout-karot-ucs-basinc-dayanimi-testi",
    title: "ASTM D2166 Standartına Göre Jet Grout Karot Basınç Dayanımı (UCS) Testi",
    seoTitle: "ASTM D2166 Jet Grout Karot Basınç Dayanımı (UCS) Testi ve Kabul Kriterleri | YER6",
    description: "ASTM D2166 ve ASTM D4219 standartlarına göre sertleşmiş jet grout (soilcrete) kolonlarından karot alımı, laboratuvar UCS basınç dayanımı deneyleri ve kabul limitleri.",
    excerpt: "Jet grout imalatının kalitesini belirleyen en kritik laboratuvar doğrulaması ASTM D2166 standardına göre yapılan Serbest Basınç Dayanımı (UCS) kırım testidir.",
    category: "Kalite Kontrol",
    readingTime: "10 dk",
    publishedAt: "2026-08-03",
    updatedAt: "2026-08-03",
    heroLabel: "Laboratuvar Kalite Kabul",
    introduction: "Sertleşen jet grout (soilcrete) kolonlarının tasarım mukavemetini (ör. 28 günlük UCS: 5.0 - 12.0 MPa) doğrulamanın uluslararası kabul görmüş tek yolu ASTM D2166 kırım deneyidir.",
    sections: [
      {
        id: "karot-alimi",
        title: "1. Elmas Uçlu Karot Alma Standartları (ASTM D2113)",
        blocks: [
          {
            type: "paragraph",
            content: "İmalattan 7 ila 28 gün sonra elmas uçlu tam dönerli karotiyer makineleri ile jet grout kolon aksından karot numunesi çıkarılır. Numune çapı minimum 70-100mm olmalı ve kırılmadan özel numune koruma sandıklarında ıslak muhafaza edilmelidir."
          }
        ]
      },
      {
        id: "ucs-kirim-deneyi",
        title: "2. ASTM D2166 UCS Basınç Dayanımı Kırım Prosedürü",
        blocks: [
          {
            type: "paragraph",
            content: "Laboratuvarda başlık giydirilen silindirik numuneler sabit eksenel gerinim hızında (%0.5 - %2.0/dakika) basınç presine tabi tutulur. Maksimum kırılma yükü kaydedilerek UCS mukavemeti (MPa) ve elastisite modülü (E50) hesaplanır."
          }
        ]
      }
    ],
    faq: [
      { question: "Jet grout UCS serbest basınç dayanımı kaç MPa olmalıdır?", answer: "Siltli killi zeminlerde 2.5 - 5.0 MPa, kumlu çakıllı zeminlerde 5.0 - 15.0 MPa aralığı uluslararası tasarım standardıdır." }
    ],
    relatedSlugs: ["jet-grout-kalite-kontrol-rehberi", "saha-denetimi-numune-testleri"],
    keywords: ["ASTM D2166", "UCS testi", "jet grout karot dayanımı", "soilcrete basınç testi", "ASTM D4219"],
    published: true
  },
  {
    slug: "ice-piling-specification-fore-kazik-kalite-kontrol-rehberi",
    title: "ICE Kılavuzuna Göre Fore Kazık ve İksa Sistemleri Kalite Kabul Rehberi",
    seoTitle: "ICE Kılavuzuna Göre Fore Kazık ve İksa Sistemleri Kalite Kabul Rehberi | YER6",
    description: "ICE (Institution of Civil Engineers) standart şartnamesine göre fore kazık delgisi, bentonit çamuru kalitesi, tremie betonlama ve yükleme testleri kabul kriterleri.",
    excerpt: "Uluslararası ICE (Institution of Civil Engineers) fore kazık şartnamesi, derin temel imalatlarında sıfır hata ve aksiyal yük kapasitesi garantisi için altın standarttır.",
    category: "Fore Kazık",
    readingTime: "12 dk",
    publishedAt: "2026-08-05",
    updatedAt: "2026-08-05",
    heroLabel: "Küresel İhale Kılavuzu",
    introduction: "Uluslararası prestijli altyapı ve kentsel dönüşüm projelerinde fore kazık imalatları ICE Specification for Piling and Embedded Retaining Walls kılavuzuna göre denetlenir.",
    sections: [
      {
        id: "delgi-duseylik",
        title: "1. Kazık Düşeyliği ve Çap Toleransları (ICE Kriterleri)",
        blocks: [
          {
            type: "paragraph",
            content: "ICE standartlarına göre fore kazık düşey eksenden sapma toleransı maksimum 1/75 (yaklaşık %1.33) olmalıdır. Kazık merkez konum sapması ise yüzeyde maksimum 75mm ile sınırlandırılmıştır."
          }
        ]
      },
      {
        id: "tremie-betonlama",
        title: "2. Tremie Borulu Sualtı Betonlaması ve Slump Kabulü",
        blocks: [
          {
            type: "paragraph",
            content: "Yeraltı suyu altındaki delgilerde beton ayrışmasını (segregasyon) engellemek için minimum 180-220mm slump değerine sahip yüksek işlenebilirlikli C30/37 hazır beton kullanılır. Tremie borusu sürekli taze beton içinde en az 1.5 metre (ideal saha uygulaması olarak 1.5 ila 3.0 metre aralığında) gömülü kalmalıdır."
          }
        ]
      }
    ],
    faq: [
      { question: "ICE kılavuzuna göre fore kazık yükleme testleri nasıl yapılır?", answer: "Maksimum tasarım yükünün 1.5 katı hidrolik krikolarla kademeli uygulanır; oturma ve geri yaylanma değerleri mikrometrelerle 24 saat izlenir." }
    ],
    relatedSlugs: ["fore-kazik-tremie-beton-dokum-kriterleri", "kazik-yukleme-testleri"],
    keywords: ["ICE piling specification", "fore kazık kalite kontrol", "ICE kazık şartnamesi", "tremie betonlama"],
    published: true
  },
  {
    slug: "dunya-geoteknik-makine-ozellikleri-rehberi-bauer-soilmec-casagrande",
    title: "Dünya Geoteknik Makine Özellikleri Rehberi: Bauer, Soilmec, Casagrande & Metax Parkı",
    seoTitle: "Dünya Geoteknik Makine Özellikleri Rehberi 2026 | YER6",
    description: "Dünyanın önde gelen geoteknik delgi ve enjeksiyon makinelerinin (Bauer BG, Soilmec SM, Casagrande C6, Metax MP7) tork, delgi derinliği, motor gücü ve saha performans kriterleri.",
    excerpt: "Geoteknik zemin güçlendirme projelerinin başarısı, zemin matrisine uygun makine parkuru seçimine bağlıdır. Bauer, Soilmec, Casagrande, XCMG ve Metax gibi küresel üreticilerin delgi makineleri, triplex motopompaları ve jet grout santrallerinin mühendislik spesifikasyonları incelemesi.",
    category: "Zemin İyileştirme",
    readingTime: "15 dk",
    publishedAt: "2026-08-13",
    updatedAt: "2026-08-13",
    heroLabel: "Küresel Makine Anketi & Şartname",
    introduction: "Derin temel ve iksa altyapısında projenin süresi, maliyeti ve kalitesi doğru makine ve santral filosu seçimi ile doğrudan ilişkilidir. Bu kapsamlı rehberde, küresel ölçekte kullanılan ağır geoteknik delgi makineleri, yüksek basınçlı enjeksiyon pompaları ve jet grout mikser santrallerinin teknik değerlerini detaylandırıyoruz.",
    sections: [
      {
        id: "fore-kazik-makineleri",
        title: "1. Ağır Fore Kazık Delgi Makineleri (Bauer & XCMG)",
        blocks: [
          {
            type: "paragraph",
            content: "Derin temel imalatlarında yüksek tork ve eksenel baskı kuvveti (crowd force) gerektiren sert kayalı veya yüksek su seviyeli zeminlerde ağır kuleli hidrolik delgi makineleri kullanılır."
          },
          {
            type: "list",
            title: "Öne Çıkan Ağır Fore Kazık Makineleri Spesifikasyonları",
            items: [
              "Bauer BG 45: 461 kNm Tork, CAT C18 563 kW Motor, Maksimum 125.5m Delgi Derinliği, 3000mm Çap Kapasitesi.",
              "Bauer BG 28 H: 277 kNm Tork, CAT C13 354 kW Motor, Maksimum 65.8m Delgi Derinliği, 2300mm Çap Kapasitesi.",
              "Bauer BG 18 H: 177 kNm Tork, CAT C7.1 205 kW Motor, Maksimum 53.4m Delgi Derinliği, 1800mm Çap Kapasitesi.",
              "XCMG XR220D: 220 kNm Tork, Cummins QSL9 242 kW Motor, Maksimum 67.5m Delgi Derinliği, 2000mm Çap Kapasitesi."
            ]
          }
        ]
      },
      {
        id: "jet-grout-dsm-ankraj-makineleri",
        title: "2. Jet Grout, DSM ve Ankraj Delgi Makineleri (Soilmec & Casagrande & MDT)",
        blocks: [
          {
            type: "paragraph",
            content: "Esnek kule yapıları, yüksek rotasyon hızı ve hassas açı ayarı sunan hidrolik ankraj ve jet grout delgi makineleri, dar şantiye alanlarında ve zemin çivisi/iksa imalatlarında tercih edilir."
          },
          {
            type: "list",
            title: "Jet Grout & Ankraj Delgi Makineleri Teknik Değerleri",
            items: [
              "Soilmec SM-401: 14 kNm Tork, Deutz TCD 4.1 115 kW Motor, Tek Pas Jet Grout Kapasitesi, Dar Alan Eklemli Kule.",
              "Soilmec SM-14: 12 kNm Tork, Cummins QSB 4.5 119 kW Motor, Jet Grout / Ankraj / Mini Kazık Kombinasyonu.",
              "Casagrande C6 XP-2: 15.2 kNm Tork, Deutz TCD 3.6 100 kW Motor, 360 Derece Dönüşlü Kule Mimarisi.",
              "MDT 180 B: 18 kNm Tork, Perkins 129 kW Motor, Ağır Hizmet Tipi Mini Kazık ve Ankraj Delgi Seti."
            ]
          }
        ]
      },
      {
        id: "yüksek-basinc-pompalar-ve-santraller",
        title: "3. Yüksek Basınçlı Jet Grout Pompaları ve Otomatik Santraller (Metax & Soilmec)",
        blocks: [
          {
            type: "paragraph",
            content: "Jet Grout imalatının kalitesi (çap ve mukavemet), çimento harcını 400-600 bar aralığında memeden çıkaran triplex motopompalar ve kesintisiz karışım hazırlayan tam otomatik mikser santralleri ile sağlanır."
          },
          {
            type: "list",
            title: "Pompa ve Santral Ekipman Parametreleri",
            items: [
              "Metax MP7 Triplex Pompa: 600 Bar Maks Basınç, 240 L/dk Debisi, 400 kW Motor Gücü, Seramik Piston Yapısı.",
              "Soilmec 5T-400J Triplex Pompa: 500 Bar Çalışma Basıncı, 350 L/dk Debisi, Ağır Saha İklim Dayanımı.",
              "GM-25 Otomatik Çimento Santrali: 25 m³/saat Harç Üretim Kapasitesi, Dijital Tartım ve PLC Kontrol.",
              "60 Tonluk Dikey Çimento Silosu: Pnömatik Dolum, Çift Emniyet Valfi ve Toz Filtreli Çevre Standartları."
            ]
          }
        ]
      }
    ],
    faq: [
      { question: "Jet grout imalatında pompa basıncı kaç bar olmalıdır?", answer: "Jet 1 yönteminde 400 - 500 bar, Jet 2 ve Jet 3 yöntemlerinde hava ve su desteği ile 500 - 600 bar çalışma basınçları uygulanır." },
      { question: "Fore kazık delgi makinesi seçiminde tork ve motor gücü ne kadar önemlidir?", answer: "Sert kayalık ve kil tabakalarında kesme kuvveti doğrudan kütle torku (kNm) ile ilgilidir. Ø1500mm üzerindeki delgilerde 200 kNm üzeri makineler zorunludur." }
    ],
    relatedSlugs: ["jet-grout-nedir", "fore-kazik-nedir", "dsm-nasil-uygulanir", "jet-grout-kalite-kontrol-rehberi"],
    keywords: [
      "dünya geoteknik makineleri",
      "bauer bg 45 özellikleri",
      "bauer bg 28 h tork",
      "soilmec sm 401 jet grout",
      "casagrande c6 xp-2",
      "metax mp7 triplex pompa",
      "fore kazık delgi makinesi",
      "jet grout pompa basıncı",
      "geoteknik makine parkı"
    ],
    published: true
  },
  {
    slug: "turkiye-fore-kazik-rehberi-caplar-fiyatlar-deprem-dayanimi-ve-radye-temel",
    title: "Türkiye Fore Kazık Rehberi 2026: Çaplar (Ø65-Ø120), Deprem Dayanımı, Metre Fiyatları ve Radye Temel Karşılaştırması",
    seoTitle: "Fore Kazık Kaç Şiddetinde Depreme Dayanır? Fore Kazık mı Radye Temel mi? | YER6",
    description: "Fore kazık kaç şiddetinde depreme dayanır? Fore kazık mı radye temel mi? Ø65, Ø80, Ø100, Ø120 cm çaplar, metre fiyatları ve 81 ilde fore kazık geoteknik analizleri.",
    excerpt: "Fore kazık (bored pile) derin temel sistemleri; TBDY 2018 ve Eurocode 7 standartlarına göre zayıf zeminlerde bina yüklerini sağlam ana kayaya aktarır. Fore kazık ile radye temel farkları, deprem ivme dayanımı, çap seçim matrisi ve Türkiye genelinde maliyet parametreleri.",
    category: "Fore Kazık",
    readingTime: "16 dk",
    publishedAt: "2026-08-16",
    updatedAt: "2026-10-21",
    heroLabel: "Kapsamlı Fore Kazık & Deprem Rehberi",
    introduction: "Deprem kuşağında yer alan Türkiye'de zemin güvenliği, üstyapı statiğinin en belirleyici unsurudur. Bu kapsamlı mühendislik rehberinde; fore kazıkların kaç şiddetinde depreme dayandığı, radye temel ile fore kazık arasındaki yapısal farklar, zemin sınıflarına (ZA-ZF) göre kazıklı radye temel zorunlulukları, çap seçimleri (Ø65, Ø80, Ø100, Ø120 cm) ve 81 il bazında fore kazık uygulama kriterleri detaylandırılmıştır. Projenize özel saha taahhüdü için [Fore Kazık Zemin İyileştirme ve Derin Temel Hizmetimiz](/services/fore-kazik/) ile [Zemin İyileştirme Uygulamalarımız](/services/zemin-iyilestirme/) sayfalarını inceleyebilir, metraj bazlı ön bütçe için [Fore Kazık Maliyet Hesaplama Aracımızı](/hesaplama/fore-kazik-maliyet-hesaplama/) kullanabilirsiniz.",
    sections: [
      {
        id: "fore-kazik-deprem-dayanimi",
        title: "1. Fore Kazık Kaç Şiddetinde Depreme Dayanır?",
        blocks: [
          {
            type: "paragraph",
            content: "Geoteknik ve deprem mühendisliğinde (TBDY 2018 Bölüm 16) yapı temelleri 'Richter büyüklüğü' yerine 'En Büyük Zemin İvmesi' (PGA - Peak Ground Acceleration) ve spektral ivme katsayıları (S_DS, S_D1) ile projelendirilir."
          },
          {
            type: "paragraph",
            content: "Doğru tasarlanmış, donatı kafesi tam boy yerleştirilmiş ve sağlam ana kayaya zemin etüdü, RQD (Kaya Kalite Göstergesi), tek eksenli basınç dayanımı (UCS), süreksizlik geometrisi ve yapı yüklerine göre hesaplanan derinlikte soketlenen (rock-socketed) bir fore kazık sistemi; her saha için genel bir garanti olarak değil, proje bazlı geoteknik tasarım hedefi kapsamında 0.60g - 0.80g düzeyindeki tasarım yer ivmelerinde oluşan deprem kesme kuvveti (Vr) ve eğilme momenti (Mr) istemlerini karşılayacak şekilde boyutlandırılır."
          },
          {
            type: "paragraph",
            content: "Deprem esnasında yüzeydeki alüvyon, gevşek kum veya dolgu tabakası tamamen sıvılaşsa (sıvılaşma güvenlik katsayısı FS < 1.0) dahi, kazıklar sıvılaşan tabakayı baypas ederek yükü derindeki rijit kayaya aktarır. Böylece yapının devrilmesi, zemin içine batması veya toptan göçmesi mühendislik güvenlik katsayıları dahilinde engellenir."
          }
        ]
      },
      {
        id: "fore-kazik-mi-radye-temel-mi",
        title: "2. Fore Kazık mı Radye Temel mi? (Zemin Sınıflarına Göre Seçim)",
        blocks: [
          {
            type: "paragraph",
            content: "Radye temel ve fore kazık birbirinin rakibi değil, zemin sınıfına göre birbirini tamamlayan yüzeysel ve derin temel sistemleridir:"
          },
          {
            type: "list",
            title: "Zemin Sınıfına Göre Temel Karar Matrisi",
            items: [
              "ZA ve ZB Sınıfı (Sağlam / Az Ayrışmış Kaya): Yapı yükleri ve oturma kriterleri elverdiği takdirde radye temel öncelikli ve ekonomik seçenektir; yüksek yapı yükleri, eğimli araziler, fay zonları veya derin bodrum iksası gerektiren durumlar geoteknik tahkikle belirlenir.",
              "ZC Sınıfı (Çok Sıkı Kum/Çakıl ve Katı Kil): Yapı kat adedine, yapı-zemin periyoduna ve beklenen oturma mertebelerine göre radye temel genellikle yeterli olabilmektedir.",
              "ZD ve ZE Sınıfı (Yumuşak Kil, Gevşek Alüvyon, Yüksek Yeraltı Suyu): Salt yüzeysel radye temel; yüksek farklı oturma, yetersiz zemin taşıma gücü veya sıvılaşma durumlarında yapı güvenliğini tek başına sağlayamayabilir. Kahramanmaraş ve Hatay depremlerinde gözlemlendiği üzere, zayıf alüvyal tabakalarda binaların toptan göçme, yan yatma veya batma riskine karşı derin temel (kazıklı radye) veya zemin güçlendirme (DSM, Jet Grout) yöntemleriyle yapı-zemin etkileşimi (SSI) güvenceye alınır.",
              "ZF Sınıfı (Özel Araştırma Gerektiren / Sıvılaşabilir / Bataklık Zeminler): TBDY 2018 uyarınca sahaya özel geoteknik analiz zorunludur; fore kazık veya jet grout / DSM ile zemin güçlendirmesi yapılmadan inşaat ruhsatı verilemez."
            ]
          }
        ]
      },
      {
        id: "fore-kazik-radye-temel-farklari",
        title: "3. Fore Kazık ve Radye Temel Arasındaki 5 Temel Fark",
        blocks: [
          {
            type: "list",
            title: "Mühendislik Karşılaştırması",
            items: [
              "Yük Aktarım Derinliği: Radye temel 1-2.5 metre derinlikte yüzey gerilmesi oluştururken, fore kazık 15-45+ metre derinlikteki ana kayaya yük aktarır.",
              "Taşıma Mekanizması: Radye temel taban temas basıncıyla taşır; fore kazık uç mukavemeti (Qb) ve çevre sürtünmesi (Qs) kombinasyonu ile taşır.",
              "Sıvılaşma Performansı: Radye temel sıvılaşan zeminde taşıma gücünü kaybederek batar; fore kazık sıvılaşan katmanı delip kayaya kilitlenir.",
              "Oturma Kontrolü: Radye temelde farklı oturma (differential settlement) riski varken, kazıklı temelde oturmalar milimetrik düzeyde sınırlandırılır.",
              "Maliyet & Ekipman: Radye temel standart kalıp-beton imalatıdır; fore kazık yüksek torklu rotary delgi rigi (Bauer vb.) ve mühendislik uzmanlığı gerektirir."
            ]
          }
        ]
      },
      {
        id: "fore-kazik-cap-matrisi",
        title: "4. Çaplarına Göre Fore Kazık Kullanım Alanları (Ø65, Ø80, Ø100, Ø120 cm)",
        blocks: [
          {
            type: "list",
            title: "Çap Boyutlandırma ve Kullanım Kriterleri",
            items: [
              "Ø65 cm Fore Kazık: Düşük ve orta eksenel yüke sahip yapılar, kentsel dönüşüm bina temelleri, sığ iksa perdeleri ve hafif endüstriyel tesisler için değerlendirilen delgi çapıdır.",
              "Ø80 cm Fore Kazık: Konut ve ticari binalarda, orta derinlikteki iksa kazıklarında ve kentsel dönüşüm sahalarında sıkça tercih edilen standart çaptır.",
              "Ø100 cm Fore Kazık: Yüksek katlı yapılar, ağır sanayi fabrika temelleri, derin ankrajlı iksa sistemlerinde yüksek eksenel ve yanal moment taleplerini karşılar.",
              "Ø120 cm ve Üzeri Baret / Fore Kazıklar: Viyadük, köprü ayakları, metro istasyonları, liman rıhtımları ve enerji santralleri gibi mega altyapı projelerinde ağır eksenel ve kesme kuvvetlerini taşır."
            ]
          }
        ]
      },
      {
        id: "81-ilde-fore-kazik-hizmeti",
        title: "5. Türkiye'nin 81 İlinde ve Başlıca İlçelerde Fore Kazık Mühendisliği",
        blocks: [
          {
            type: "paragraph",
            content: "YER6 Geoteknik, güçlü ağır makine parkuru (Bauer BG 45, Bauer BG 28 H, Bauer BG 18 H, XCMG XR220D) ve uzman kadrosuyla Türkiye genelinde 81 ilde anahtar teslim fore kazık ve iksa imalatı gerçekleştirmektedir:"
          },
          {
            type: "list",
            title: "Bölgesel Zemin Karakteri ve Uygulama Alanları",
            items: [
              "İstanbul (Kadıköy, Bakırköy, Esenyurt, Kartal, Pendik, Silivri): Yoğun kentsel dönüşüm, bitişik nizam derin iksa kazıkları ve sahil alüvyonlarında kazıklı temel.",
              "Ankara (Çankaya, Gölbaşı, İncek, Yenimahalle, Sincan): Yüksek kot farkı bulunan arazilerde derin ankrajlı iksa perdeleri ve Ankara kili üzerinde ağır konut/kamu temelleri.",
              "İzmir (Bayraklı, Bornova, Karşıyaka, Çiğli, Aliağa): Körfez alüvyonu, yüksek yeraltı suyu ve sıvılaşma riskine karşı kaya soketli fore kazık ve kazıklı radye çözümleri.",
              "Kocaeli & Bursa (Gebze, İzmit, Nilüfer, Gemlik): Ağır sanayi tesisleri, lojistik depolar ve kıyı liman yapılarında yüksek taşıma kapasiteli kazık sistemleri.",
              "Deprem Bölgesi (Hatay, Kahramanmaraş, Adıyaman, Malatya, Gaziantep): Sıvılaşabilir ZE/ZF zeminlerde TBDY 2018 standartlarına tam uyumlu yeni nesil sismik derin temel imalatları."
            ]
          }
        ]
      }
    ],
    faq: [
      { question: "Fore kazık kaç şiddetinde depreme dayanır?", answer: "Mühendislik hesaplarında deprem dayanımı Richter veya moment büyüklüğü (Mw) ile doğrudan eşitlenmez; sahaya özel zemin etüdü, tasarım yer ivmesi (PGA), yerel zemin sınıfı büyütme katsayıları ve TBDY 2018 spektral ivme parametreleri (S_DS, S_D1) ile proje bazında belirlenir. TBDY 2018 standartlarında ana kayaya soketlenen donatılı fore kazıklar; yüksek sismik bölgelerde tasarım hedefi olarak 0.60g - 0.80g düzeyindeki yer ivmelerinde oluşan kesme ve moment kuvvetlerini karşılayarak binanın devrilme ve oturma risklerini mühendislik sınırları içinde tutacak şekilde projelendirilir." },
      { question: "Fore kazık mı radye temel mi tercih edilmelidir?", answer: "Sağlam kaya ve sıkı zeminlerde (ZA, ZB) yapı yükleri izin verdiği sürece radye temel öncelikli ve ekonomiktir. Ancak yumuşak kil, dolgu ve sıvılaşma potansiyeli olan ZD, ZE, ZF zeminlerde farklı oturma ve taşıma yetersizliklerini önlemek için radye plağın altı fore kazıklarla derin taşıyıcı tabakalara bağlanarak 'Kazıklı Radye Temel' (Piled Raft) veya zemin güçlendirme çözümleri uygulanmalıdır." },
      { question: "Fore kazık metre fiyatı 2026 yılında nasıl hesaplanır?", answer: "Fore kazık birim fiyatı; kazık çapına (Ø65-Ø120 cm), toplam metraja, zeminin sertliğine (kaya soketi veya alüvyon delgisi), kılıf (casing) kullanımına, demir donatı tonajına ve beton sınıfına göre hesaplanır. YER6 canlı Fore Kazık Hesaplama Motoru üzerinden yaklaşık maliyet anında hesaplanabilir." },
      { question: "Fore kazık çapı (Ø65, Ø80, Ø100, Ø120 cm) neye göre seçilir?", answer: "Çap seçimi; üstyapı statik yükleri, kolon eksenel kuvvetleri, devrilme momentleri, yanal deprem kuvvetleri ve zemin taşıma gücüne göre geoteknik proje mühendisi tarafından optimize edilir. Tipik olarak orta yüklerde Ø65–Ø80 cm, yüksek katlı yapılarda Ø100 cm, köprü ve altyapı projelerinde Ø120 cm ve üzeri çaplar boyutlandırılır." }
    ],
    relatedSlugs: ["fore-kazik-nedir", "fore-kazik-maliyeti", "kazik-yukleme-testleri", "dunya-geoteknik-makine-ozellikleri-rehberi-bauer-soilmec-casagrande"],
    keywords: [
      "fore kazık kaç şiddetinde depreme dayanır",
      "fore kazık mı radye temel mi",
      "fore kazık ve radye temel arasındaki fark",
      "kazıklı radye temel nedir",
      "fore kazık çapları 65 80 100 120",
      "fore kazık metre fiyatı 2026",
      "fore kazık firmaları türkiye",
      "istanbul fore kazık firmaları",
      "ankara fore kazık firmaları",
      "izmir fore kazık firmaları"
    ],
    published: true
  },
  {
    slug: "mini-kazik-ile-bina-temel-guclendirme-rehberi",
    title: "Mini Kazık ile Bina Temel Güçlendirme Rehberi: Kentsel Dönüşüm, Çatlak Tamiri ve 2026 Fiyatları",
    seoTitle: "Mini Kazık ile Bina Temel Güçlendirme & Kentsel Dönüşüm 2026 | YER6",
    description: "Mini kazık ile bina temel güçlendirme nasıl yapılır? Kentsel dönüşüm dar alanlar, alçak tavanlı bodrum katlar (H < 2.40m), oturan bina kurtarma ve 2026 metre fiyatları.",
    excerpt: "Mini kazık (mikropile) sistemleri; TS EN 14199 standardına göre büyük delgi makinelerinin giremediği dar şehir içi parsellerde ve mevcut binaların bodrum katlarında titreşimsiz temel güçlendirmesi sağlar.",
    category: "Mini Kazık",
    readingTime: "12 dk",
    publishedAt: "2026-09-21",
    updatedAt: "2026-09-21",
    heroLabel: "Kentsel Dönüşüm & Güçlendirme Rehberi",
    introduction: "Türkiye'nin kentsel dönüşüm seferberliğinde ve deprem kuşağındaki şehirlerimizde karşılaşılan en büyük mühendislik zorluğu; dar sokaklar, bitişik nizam yapılar ve alçak tavanlı bodrum katlarında ağır fore kazık makinelerinin çalışamamasıdır. Bu rehberde, oturan ve çatlayan binaların mini kazıkla nasıl kurtarıldığını (underpinning), Ø150-Ø300 mm delgi çaplarını ve 2026 maliyet parametrelerini inceliyoruz.",
    sections: [
      {
        id: "oturan-bina-kurtarma-underpinning",
        title: "1. Oturan veya Çatlayan Binalarda Mini Kazık ile Kurtarma (Underpinning)",
        blocks: [
          {
            type: "paragraph",
            content: "Temel altındaki dolgu veya killi zeminlerin konsolidasyonu sonucu binada farklı oturma ve duvarlarda 45 derece diyagonal çatlaklar oluştuğunda en güvenli çözüm 'Underpinning' yani mini kazıklarla temel altı takviyesidir. Mevcut radye temel veya sömel kenarlarından açılan karot deliklerinden zemine Ø200-Ø250 mm çelik borulu mini kazıklar çakılır ve epoksi ankraj filizleriyle mevcut temele kilitlenir. Yapı yükü zayıf dolgudan alınarak sağlam derin tabakalara aktarılır."
          }
        ]
      },
      {
        id: "alçak-tavan-bodrum-mini-rig",
        title: "2. Alçak Tavanlı Bodrum Katlarda (H < 2.40 m) Kompakt Mini Delgi Operasyonu",
        blocks: [
          {
            type: "paragraph",
            content: "Klasik fore kazık makineleri en az 8-12 metre tavan yüksekliğine ihtiyaç duyar. YER6 makine parkurunda yer alan özel elektrikli ve modüler mini kazık kuleleri, 2.00 - 2.40 metre tavan yüksekliğine sahip kapalı bodrum katlarında, otoparklarda ve kazan dairelerinde binaya zerre titreşim vermeden ve dizel egzoz dumanı çıkarmadan hidrolik torkla imalat yapar."
          }
        ]
      },
      {
        id: "dar-parsel-bitisik-nizam",
        title: "3. Dar Sokaklarda ve Bitişik Nizam Parsellerde İksa Güvenliği",
        blocks: [
          {
            type: "paragraph",
            content: "Kentsel dönüşümde yan binaya sıfır mesafede yapılan derin bodrum kazılarında, komşu binanın temeline zarar vermemek için kesişen veya aralıklı mini kazık perdesi imal edilir. Mini kazıkların arkasına öngermeli ankrajlar uygulanarak komşu yapının temeli milimetrik deplasman toleransıyla askıya alınır."
          }
        ]
      },
      {
        id: "2026-mini-kazik-metre-fiyati",
        title: "4. 2026 Mini Kazık Metre Birim Fiyatı ve Maliyet Bileşenleri",
        blocks: [
          {
            type: "paragraph",
            content: "Mini kazık metre birim fiyatı; delgi çapına (Ø150, Ø200, Ø250, Ø300 mm), kuyu derinliğine, kullanılan çelik muhafaza borusu (casing) veya donatı demiri tonajına ve m³ başına çimento grout sarfiyatına göre belirlenir. YER6 canlı Mini Kazık Maliyet Hesaplama aracı üzerinden projenizin yaklaşık metraj maliyetini saniyeler içinde hesaplayabilirsiniz."
          }
        ]
      }
    ],
    faq: [
      { question: "Mini kazık mevcut oturan bir binayı düzeltir mi?", answer: "Mini kazıklar hidrolik krikolarla birlikte kullanıldığında (hidrolik kriko underpinning) binadaki oturmayı durdurur ve kademeli yükleme ile binayı güvenli terazi kotuna alabilir." },
      { question: "Mini kazık yapımı sırasında binada yaşayanların tahliye edilmesi gerekir mi?", answer: "Titreşimsiz rotary ve hidrolik delgi makineleri kullanıldığı için çoğu güçlendirme projesinde bina sakinlerinin tahliye edilmesine gerek kalmadan bodrum kattan imalat tamamlanabilir." },
      { question: "Mini kazık mı jet grout mu bina güçlendirmede tercih edilmelidir?", answer: "Alçak tavanlı bodrumlarda ve çamur tahliyesinin riskli olduğu killi sahalarda mini kazık daha temiz ve kontrollüdür. Su geçirimsizlik perdesi gereken veya kumlu sıvılaşabilir sahalarda ise jet grout öne çıkar." }
    ],
    relatedSlugs: ["mini-kazik-nedir", "mini-kazik-tercih-nedenleri", "mini-kazik-mi-fore-kazik-mi"],
    keywords: ["mini kazık ile bina güçlendirme", "mini kazık firmaları", "kentsel dönüşüm mini kazık", "oturan bina güçlendirme", "mini kazık metre fiyatı 2026", "underpinning"],
    published: true
  },
  {
    slug: "cfa-kazik-maliyeti",
    title: "CFA Kazık Metre Fiyatları 2026: İşçilik, Malzeme ve Maliyet Analizi",
    seoTitle: "CFA Kazık Fiyatları ve Metre Maliyeti 2026 | YER6",
    description: "2026 CFA kazık metre fiyatları: 500–1.500 ₺/m işçilik skalası, S4/S5 beton, zorunlu pompa, B420C demir, ÇŞB 15.140 ilişkisi ve canlı maliyet hesabı.",
    excerpt: "2026 CFA kazık (sürekli burgulu kazık) metre fiyatları; çap (Ø40–Ø120 cm), boy (>18 m Kelly uzatma), zemin sertliği, S4/S5 beton, zorunlu beton pompası ve donatı kapsamına göre şeffaf biçimde ayrıştırılır.",
    category: "Fore Kazık",
    readingTime: "11 dk",
    publishedAt: "2026-11-27",
    updatedAt: "2026-11-27",
    heroLabel: "2026 CFA Birim Maliyet Rehberi",
    introduction: "Türkiye genelinde kentsel dönüşüm, yüksek yeraltı sulu alüvyon parselleri ve OSB sanayi tesislerinde **CFA kazık maliyeti** araştırılırken en sık yapılan hata; sadece delgi işçiliği ile beton-pompa-demir dahil anahtar teslim tekliflerin birbirine karıştırılmasıdır. Gerçek sahada **CFA uygulama işçiliği**, muhafaza borusu ve bentonit beklemesi olmadığı için klasik fore kazık ve plastik kazık işçiliğinden bir tık daha ekonomiktir. Projeniz için çap, boy, zemin overbreak'i ve pompa dahil anlık bütçeyi hemen [CFA Kazık Maliyet Hesaplama Aracı](/hesaplama/cfa-kazik-maliyet-hesaplama/) üzerinden çıkarabilir, doğrudan saha uygulaması için [CFA Kazık Yapan Firmalar ve Uygulama](/services/cfa-kazik/) sayfamızı inceleyebilirsiniz.",
    sections: [
      {
        id: "2026-cfa-iscilik-delgi-fiyatlari",
        title: "1. 2026 Sadece CFA Delgi ve Uygulama İşçiliği (500 – 1.500 ₺/m Bandı)",
        blocks: [
          {
            type: "paragraph",
            content: "Türkiye geoteknik piyasasında çoğu projede hazır beton ve inşaat demirini işveren doğrudan tedarik eder; yüklenici ise makine, burgu takımı, 20 cm dijital Data Logger, kuyu ağzı temizliği, ekip ve motorin dahil 'sadece delgi ve uygulama' birim fiyatı sunar. 2026 yılı itibarıyla sadece CFA işçiliği çapa, kazık boyuna ve zemin sertliğine bağlı olarak yaklaşık 500 ₺/m ile 1.500 ₺/m (mobilizasyon ve KDV hariç) aralığında değişir."
          },
          {
            type: "list",
            title: "Çap ve Şantiye Koşuluna Göre 2026 CFA Sadece İşçilik Bantları (Mobilizasyon & KDV Hariç)",
            items: [
              "Ø40 – Ø50 cm CFA Kazık: Yumuşak/orta zeminde (≤18 m) yaklaşık 500 – 650 ₺/m; katı kil veya 18 m üstü boylarda 680 – 850 ₺/m.",
              "Ø60 – Ø65 cm CFA Kazık: Orta kum/alüvyon sahalarda (≤18 m) yaklaşık 600 – 780 ₺/m; katı zemin veya vibratörlü derin kafeste 850 – 1.050 ₺/m.",
              "Ø80 cm CFA Kazık: Standart derinliklerde yaklaşık 850 – 1.050 ₺/m; 22–26 m Kelly uzatmalı derin kazıklarda veya kesişen (secant) iksada 1.150 – 1.400 ₺/m.",
              "Ø90 – Ø120 cm Büyük Çap CFA Kazık: Ağır Bauer BG 28 H sınıfı tork ve yüksek yakıt sarfiyatı nedeniyle yaklaşık 1.100 – 1.500+ ₺/m (26 m üstü sert katmanlarda daha yukarı çıkabilir).",
              "Mobilizasyon Amortismanı: Makine, helezon burgu takımı ve yardımcı ekipman nakliyesi (~160.000–190.000 ₺) 400 m küçük işte metreye ~400 ₺/m binerken, 2.000 m OSB işinde sadece ~80 ₺/m yansır."
            ]
          }
        ]
      },
      {
        id: "2026-cfa-malzeme-kalemleri",
        title: "2. 2026 CFA Malzeme Maliyetleri: S4/S5 Beton, Zorunlu Pompa ve B420C Demir",
        blocks: [
          {
            type: "paragraph",
            content: "CFA kazıkta işçilik fore kazıktan daha ekonomik olsa da, malzeme tarafının EFFC/DFI, FHWA GEC-8 ve TS EN 1536 kurallarına uygun bütçelenmesi şarttır. Standart beton ve eksik pompa hesabı şantiyede tıkanmaya ve sürpriz ek maliyete yol açar."
          },
          {
            type: "list",
            title: "Kasım 2026 Türkiye Piyasa Rayiciyle Şeffaf CFA Malzeme Bileşenleri (KDV Hariç)",
            items: [
              "CFA Özel Hazır Betonu (C30/37, S4/S5 180–220 mm slump, Dmax ≤ 16 mm, priz geciktirici + VMA): Standart C30 fiyatının üzerine santral katkı farkı (+150–250 ₺/m³) eklenir; 2026 ortalaması ~3.550 – 4.100 ₺/m³ bandındadır.",
              "Gerçek Beton Hacmi (Overbreak + Baş Kırımı): Kuyu çeperine pozitif basınçla beton basıldığı için teorik hacme +0,45 m baş kırımı payı ve zemine göre %10–%25 (FHWA GEC-8 hedefi ≥%15) aşırı betonlama eklenir.",
              "Zorunlu Beton Pompası: CFA kazık pompasız yapılamaz. Büyük dökümlerde ~150–300 ₺/m³, küçük/orta günlük dökümlerde sabit/mobil pompa asgari günlük kirası (~15.000–35.000 ₺/gün) geçerli olur.",
              "B420C İnşaat Demiri ve Kaynaklı Kafes İşçiliği: Demir tonajı asla beton overbreak'i ile çarpılmaz, teorik çaptan hesaplanır. Kasım 2026'da B420C demir ~31.500–33.500 ₺/ton + KDV olup, kaynaklı rijitleştirme çemberi ve 75 mm tekerlekli paspaylı CFA kafes işçiliği ayrı satırda (~4.500–6.500 ₺/ton) değerlendirilir.",
              "Kesişen İksa Plastik Betonu: Kesişen CFA duvarlarda her 2 kazıktan biri donatısız, çimento-bentonit esaslı plastik betonla (~3.500–4.800 ₺/m³ + KDV) döküldüğü için toplam demir sarfiyatı yarıya iner."
            ]
          }
        ]
      },
      {
        id: "2026-malzemeli-anahtar-teslim-bant",
        title: "3. Malzemeli (Anahtar Teslim) 2026 CFA Kazık Metre Fiyatı Aralıkları",
        blocks: [
          {
            type: "paragraph",
            content: "Delgi işçiliği, mobilizasyon payı, S4/S5 beton (%15–18 overbreak + 0,45 m baş kırımı dahil), zorunlu beton pompası ve B420C donatı kafesi birlikte toplandığında 2026 yılı KDV hariç ön bütçe mertebeleri şu aralıktadır: Ø50–Ø60 cm kısmi kafesli temel kazıklarında ~2.000 – 2.850 ₺/m; Ø65 cm deprem temel kazıklarında ~3.800 – 4.400 ₺/m; Ø80 cm tam boy deprem/iksa kazıklarında ~5.400 – 6.200 ₺/m; Ø100 cm büyük çap kazıklarda ~8.500 – 9.600 ₺/m. Büyük çaplı kazıklarda toplam bütçenin %75–%80'i beton ve demirden oluşur; bu nedenle ana avantajı [CFA Kazık ve Fore Kazık Farkı](/knowledge/cfa-kazik-ve-fore-kazik-farki/) rehberinde açıklandığı gibi 2–2,5 kat yüksek hız ve bentonit tasarrufu belirler."
          },
          {
            type: "note",
            title: "Resmi ÇŞB 15.140 Poz Gerçeği (İhale ve Keşif Mühendisleri İçin)",
            content: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı 2026 birim fiyat fasikülündeki 15.140.xxxx poz serisi resmi Fore Kazık pozlarıdır (delgi ve beton dahil, demir hariç). Bakanlık kitabında ayrı bir resmi CFA poz numarası bulunmadığından kamu ve özel ihalelerde CFA imalatları özel birim fiyat analizi veya 15.140 poz kıyası üzerinden fiyatlandırılır."
          }
        ]
      },
      {
        id: "fiyata-dahil-olmayan-kalemler",
        title: "4. Teklif Karşılaştırırken Dikkat: Fiyata Dahil Olmayan 6 Kalem",
        blocks: [
          {
            type: "paragraph",
            content: "Firmalar arasında metre fiyatında görülen büyük farkların çoğu kapsam farkından doğar. Gerçek bir teklif kıyaslaması için aşağıdaki 6 kalemin dahil mi hariç mi olduğu mutlaka sözleşmede yazılı olmalıdır:"
          },
          {
            type: "list",
            items: [
              "%20 KDV (teklifler aksi belirtilmedikçe KDV hariç düzenlenir).",
              "Kazık başı kırım işçiliği (kesme kotu üzerindeki 40–50 cm kirlenmiş betonun kırılması).",
              "Pasa ve hafriyatın şantiye dışına resmi döküm sahasına nakliyesi (kuyu ağzı temizleyici ekskavatör sahada pasa toplar, kamyon nakliyesi ayrıdır).",
              "Tahribatsız bütünlük testleri (PIT — ASTM D5882), Termal Bütünlük Profili (TIP) ve Statik/Dinamik Yükleme Testleri.",
              "Ağır CFA makinesi (50–100 ton) için çalışma platformunun (stabilize dolgu / grobeton) hazırlanması.",
              "Zemin etüt raporu, geoteknik uygulama projesi ve beton pompasının işveren/yüklenici paylaşımı."
            ]
          },
          {
            type: "warning",
            title: "Sert Kaya ve Küçük Metraj Uyarısı",
            content: "Zemin etüdünde sert kaya (qu > 15–25 MPa) veya iri blok tabakası varsa ucuz CFA fiyatı vermek sahada burgu kırılmasına yol açar — bu sahalarda mutlaka [Fore Kazık Maliyeti 2026](/knowledge/fore-kazik-maliyeti/) kapsamında Rotary Fore Kazık bütçelenmelidir."
          }
        ]
      }
    ],
    faq: [
      { question: "2026 CFA kazık sadece işçilik (delgi) metre fiyatı kaç TL?", answer: "Sadece CFA delgi ve uygulama işçiliği; çapa (Ø40–Ø120 cm), boya ve zemin sertliğine bağlı olarak 2026 yılında yaklaşık 500 – 1.500 ₺/m (mobilizasyon ve KDV hariç) bandında değişmektedir." },
      { question: "CFA kazık malzemeli (anahtar teslim) metre fiyatı ne kadar?", answer: "S4/S5 beton, pompa, B420C demir, kafes işçiliği ve mobilizasyon dahil 2026 ön bütçe bandı; Ø60 cm temel kazığında ~2.700 ₺/m, Ø65 cm'de ~4.100 ₺/m, Ø80 cm deprem/iksa kazığında ~5.400–6.000 ₺/m + KDV mertebesindedir. Kesin bütçe zemin etüdü ve metrajla belirlenir." },
      { question: "CFA kazık için resmi ÇŞB poz numarası var mı?", answer: "ÇŞB 15.140.xxxx serisi resmi Fore Kazık pozlarıdır (demir hariç). Resmi birim fiyat kitabında ayrı CFA pozu yoktur; ihale ve özel taahhütlerde proje özel birim fiyat analizi uygulanır." },
      { question: "Küçük metrajlı bir projede CFA kazık avantajlı olur mu?", answer: "400 metrenin altındaki kuru zeminli küçük işlerde sabit beton pompası asgari günlük kirası ve mobilizasyon metre başına yüksek bindiği için maliyet Fore Kazık'a yakın çıkabilir; canlı hesaplayıcımız bunu dürüstçe yan yana gösterir." }
    ],
    relatedSlugs: ["cfa-kazik-ve-fore-kazik-farki", "cfa-kazik-nedir", "kesisen-cfa-kazik-iksa-duvari", "fore-kazik-maliyeti"],
    keywords: ["cfa kazık maliyeti", "cfa kazık fiyatları 2026", "cfa kazık metre fiyatı", "cfa kazık işçilik fiyatı", "cfa kazık poz no", "sürekli burgu kazık fiyatı"],
    published: true
  },
  {
    slug: "cfa-kazik-ve-fore-kazik-farki",
    title: "CFA Kazık ve Fore Kazık Farkı: Maliyet, Hız, Zemin ve Teknik Karşılaştırma",
    seoTitle: "CFA Kazık ve Fore Kazık Farkı: Hangisi? | YER6",
    description: "CFA kazık ile fore kazık farkı nedir? Hız, maliyet, yüksek yeraltı suyu, sert kaya ve 24 m donatı sınırıyla 16 kriterde mühendislik karşılaştırması.",
    excerpt: "CFA kazık mı fore kazık mı? İmalat sırası, günlük üretim hızı (150–300 m/gün vs 50–100 m/gün), yüksek yeraltı suyu, sert kaya/blok kırmızı çizgisi ve toplam proje bütçesi karşılaştırması.",
    category: "Fore Kazık",
    readingTime: "10 dk",
    publishedAt: "2026-11-27",
    updatedAt: "2026-11-27",
    heroLabel: "CFA vs Fore Kazık Karar Rehberi",
    introduction: "Bir derin temel veya iksa projesinde **CFA kazık mı, klasik fore kazık mı** sorusunun cevabı fiyat broşürleriyle değil, zemin etüt sondaj logları ve yapısal donatı projesiyle verilir. İki yöntem de TS EN 1536 kapsamında yerinde dökme betonarme kazık üretir; ancak imalat sırası, hızı, yeraltı suyu davranışı ve kaya/donatı sınırları kökten farklıdır. Aynı projenin her iki yöntemdeki tahmini süre ve maliyet farkını saniyeler içinde [CFA Kazık ve Fore Kazık Kıyaslama Hesaplayıcısı](/hesaplama/cfa-kazik-maliyet-hesaplama/) ile test edebilirsiniz.",
    sections: [
      {
        id: "imalat-sirasi-temel-fark",
        title: "1. Temel Fiziksel Fark: Beton ve Donatının Yerleştirme Sırası",
        blocks: [
          {
            type: "paragraph",
            content: "Klasik rotary fore kazıkta (Kelly bar) önce kuyu açılır (gerekirse çelik muhafaza borusu veya bentonit çamuru ile stabilize edilir), ardından açık kuyuya donatı kafesi vinçle indirilir ve en son tremi borusuyla alttan üste beton dökülür. CFA (Continuous Flight Auger) kazıkta ise bu sıra tam tersidir: içi boş sürekli helezon burgu muhafaza borusu veya bentonit olmadan hedef kota iner, burgu yukarı çekilirken merkez şafttan pozitif basınçla (1–3 bar) beton basılır ve donatı kafesi en son taze akışkan betonun içine daldırılır."
          }
        ]
      },
      {
        id: "hiz-ve-ekonomi-kiyaslamasi",
        title: "2. Hız, Yüksek Yeraltı Suyu ve Toplam Proje Ekonomisi",
        blocks: [
          {
            type: "list",
            title: "CFA Kazığın Klasik Fore Kazığa Üstün Geldiği 5 Saha Koşulu",
            items: [
              "2 – 2,5 Kat Daha Yüksek İmalat Hızı: Kılıf sürme/çekme ve bentonit hazırlama beklemesi olmadığı için uygun zeminde CFA günde 150–300 m, klasik fore kazık ise sulu/kılıflı zeminde 50–100 m ilerler.",
              "Yüksek Yeraltı Sulu Alüvyonlar (İzmir, Bursa, Sakarya, Adana, İstanbul Kıyı): Kuyu hiçbir an boş kalmadığı için göçme riski ortadan kalkar; tam boy kılıf ve bentonit çamuru bertaraf maliyeti sıfırlanır.",
              "Daha Düşük Uygulama İşçiliği: Birim metre CFA işçiliği (500–1.500 ₺/m bandı), yüksek günlük üretim sayesinde fore kazık ve plastik kazık işçiliğinden bir tık daha ekonomiktir.",
              "Kentsel Dönüşüm ve Dar Bitişik Nizam Parseller: Bentonit çamur havuzu ve kılıf çakıcı gürültüsü olmadan çok daha temiz ve düşük titreşimli çalışma sağlar.",
              "Şantiye Finansman Kazancı: 1.800 m bir projede 25 gün yerine 9–10 günde teslim edilerek 15+ iş günü şantiye genel gideri ve proje finansman süresi kazanılır."
            ]
          }
        ]
      },
      {
        id: "fore-kazik-zorunlu-sinirlar",
        title: "3. Kırmızı Çizgi: Hangi Durumda CFA Yapılmaz, Fore Kazık Zorunludur?",
        blocks: [
          {
            type: "paragraph",
            content: "Müşteriyi yanıltmayan dürüst geoteknik mühendisliğinin gereği olarak, CFA'nın fiziksel sınırlarını açıkça koymak gerekir. Aşağıdaki 4 koşuldan herhangi biri varsa [Fore Kazık](/services/fore-kazik/) uygulaması teknik olarak zorunludur:"
          },
          {
            type: "list",
            items: [
              "Sert Kaya ve İri Bloklu Zemin (qu > 15–25 MPa): Sürekli helezon burgu sert kayayı kesemez ve iri taş/blokta eksenden sapar; kaya karotiyeri ve kaya matkabı yalnızca Kelly barlı Fore Kazık'ta çalışır.",
              "32 Metreyi Aşan Derinlikler: Standart CFA 18–22 m, Kelly uzatmalı ağır CFA makineleri en fazla 26–32 m derine inerken; Fore Kazık 60–80+ m derinliklere ulaşır.",
              "120 cm Üstü Büyük Çaplar: Ø120–Ø250 cm köprü, viyadük ve ağır kule kazıklarında CFA tork ve pompa debisi yetersiz kalır.",
              "24 Metreyi Aşan Ağır Tam Boy Deprem/İksa Kafesleri: Taze betona daldırma kafes yerçekimiyle 12–15 m, hidrolik kafes vibratörüyle en fazla 18–24 m iner; 25–40 m yoğun tam boy kafeslerde açık kuyulu Fore Kazık şarttır."
            ]
          },
          {
            type: "warning",
            title: "Kalite Kontrol Farkı: CSL vs. Data Logger + PIT/TIP",
            content: "Fore kazıkta donatı kafesi önce açık kuyuya indiği için Çapraz Kuyu Sonik Testi (CSL — ASTM D6760) sorunsuz uygulanır. CFA'da kafes taze betona daldırıldığı için CSL boruları eğilebilir; bu nedenle CFA'da kalite doğrulaması 20 cm dijital Data Logger + %100 PIT (ASTM D5882) ve kritik projelerde Termal Bütünlük Profili (TIP — ASTM D7949) ile yapılır."
          }
        ]
      },
      {
        id: "ne-zaman-hangisi-ozet",
        title: "4. Proje Mühendisleri ve Müteahhitler İçin Hızlı Karar Özeti",
        blocks: [
          {
            type: "paragraph",
            content: "Zemin profiliniz kil, silt, kum veya yüksek yeraltı sulu alüvyon ise; kazık çapınız Ø40–Ø100 cm, boyunuz ≤26 m ve donatı kafesiniz ≤24 m sınırındaysa **CFA kazık** hız, temizlik ve işçilik maliyetiyle açık ara kazanır ([CFA Kazık Uygulaması](/services/cfa-kazik/)). Sert kaya soketlemesi, iri bloklu alüvyon, Ø120+ cm çap veya >30 m ağır deprem kafesi gerekiyorsa tartışmasız [Fore Kazık Nedir?](/knowledge/fore-kazik-nedir/) rehberindeki rotary sistem seçilmelidir."
          }
        ]
      }
    ],
    faq: [
      { question: "CFA kazık mı fore kazık mı daha sağlamdır?", answer: "Doğru projelendirilip TS EN 1536 ve dijital Data Logger kontrolüyle yapılan CFA kazık ile klasik fore kazık arasında yapısal dayanım farkı yoktur; fark zemine uygunluk, derinlik, kaya soketi ve donatı kafesi uzunluğundadır." },
      { question: "CFA kazık fore kazıktan ne kadar hızlıdır?", answer: "Muhafaza borusu ve bentonit beklemesi olmadığı için kil, silt ve alüvyon zeminlerde CFA kazık günde 150–300 m imalatla klasik fore kazıktan (50–100 m/gün) ortalama 2 ila 2,5 kat daha hızlıdır." },
      { question: "Yüksek yeraltı suyunda CFA mı fore kazık mı tercih edilmelidir?", answer: "Artezyen basıncı olmayan yüksek yeraltı sulu alüvyonlarda CFA kazık, kuyu hiç desteksiz kalmadığı ve bentonit çamuru gerektirmediği için hem daha hızlı hem daha ekonomiktir." },
      { question: "Kayalık zeminde CFA kazık yapılır mı?", answer: "Hayır. Sert kaya ve iri bloklu zeminlerde sürekli helezon burgu ilerleyemediği için kaya matkaplı klasik Rotary Fore Kazık kullanılmalıdır." }
    ],
    relatedSlugs: ["cfa-kazik-nedir", "cfa-kazik-maliyeti", "kesisen-cfa-kazik-iksa-duvari", "fore-kazik-nedir"],
    keywords: ["cfa kazık ile fore kazık farkı", "cfa kazık vs fore kazık", "cfa mı fore kazık mı", "sürekli burgu kazık fore kazık farkı", "cfa kazık avantajları"],
    published: true
  },
  {
    slug: "cfa-kazik-nedir",
    title: "CFA Kazık Nedir? TS EN 1536, 6 Aşamalı İmalat ve Data Logger Rehberi",
    seoTitle: "CFA Kazık Nedir? Nasıl Yapılır, Standartlar | YER6",
    description: "CFA (sürekli burgulu) kazık nedir, nasıl yapılır? TS EN 1536, FHWA GEC-8, 20 cm dijital Data Logger, EFFC/DFI S4/S5 beton, TBDY 2018 ve PIT/TIP testi.",
    excerpt: "CFA kazık (Continuous Flight Auger / Sürekli Burgulu Kazık) nedir, 6 aşamada nasıl yapılır? Dünya standartları (TS EN 1536, FHWA GEC-8, EFFC/DFI), 20 cm Data Logger, 6 hata modu ve TBDY 2018 esasları.",
    category: "Fore Kazık",
    readingTime: "12 dk",
    publishedAt: "2026-11-27",
    updatedAt: "2026-11-27",
    heroLabel: "TS EN 1536 & FHWA GEC-8 CFA Rehberi",
    introduction: "**CFA kazık** (İngilizce *Continuous Flight Auger*, Türkçe **Sürekli Burgulu Kazık**), muhafaza borusu (casing) veya bentonit çamuru kullanmadan, içi boş merkezi şaftlı tek parça helezon burgu ile delgi yapılıp burgu yukarı çekilirken alttan pozitif basınçla betonlanan ve ardından donatı kafesi taze betona daldırılan modern derin temel ve iksa sistemidir. Doğrudan uygulama ve Bauer BG 28 H / BG 18 H makine parkurumuz için [CFA Kazık Firmaları ve Uygulama](/services/cfa-kazik/) sayfamızı, anlık metraj için [CFA Kazık Maliyet Hesaplama](/hesaplama/cfa-kazik-maliyet-hesaplama/) aracımızı inceleyebilirsiniz.",
    sections: [
      {
        id: "cfa-6-asamali-imalat-dongusu",
        title: "1. CFA Kazık Nasıl Yapılır? 6 Aşamalı İmalat Fiziği (TS EN 1536)",
        blocks: [
          {
            type: "list",
            items: [
              "1. Aplikasyon, Düşeylik ve Uç Tapa: Makine kazık merkezine (tolerans ≤ ±75–100 mm, düşeylik ≤ %1) kurulur; merkezi içi boş şaftın alt ucuna toprak ve su girişini önleyen harcanabilir tapa kapatılır.",
              "2. Kritik Hızla Sürekli Burgu Delgisi: Burgu yaprakları üzerindeki toprak kuyu cidarını destekleyerek ilerler. Gevşek kumda yanal gevşeme (over-flighting) olmaması için ilerleme hızı burgu hatvesi ve devriyle senkronize tutulur.",
              "3. Taban Basıncı Kurulumu ve Tapa Açma: Proje kotuna inilince boşta döndürme yapılmaz; pompa hattı doldurulup deveboynunda pozitif beton basıncı (1–3 bar) doğrulandıktan sonra burgu 15–30 cm kaldırılarak tapa açılır.",
              "4. Pozitif Basınçlı Betonlama ve Senkronize Çekim: Burgu asla ters döndürülmeden pompa debisine kilitli hızla çekilir; kuyu tabanından yüzeye kadar minimum %10–%25 aşırı betonlama (overbreak) korunur.",
              "5. Hafriyat Sıyırma ve 10–15 Dakikada Donatı Daldırma: Burgu temizleyici ve kuyu ağzı ekskavatörü pasayı sıyırır; temiz beton 40–50 cm taşırıldıktan hemen sonra kaynaklı rijitleştirme çemberli ve 75 mm tekerlekli paspaylı kafes (14 m üstünde hidrolik vibratörle) indirilir.",
              "6. Komşu Kazık Sıralaması, Baş Kırımı ve Test: Taze betonlu kazığın 4D–6D yakınındaki komşu kazık 24 saat atlamalı (hit-and-miss) delinir; priz sonrası üst 45 cm kırılır ve %100 PIT testi uygulanır."
            ]
          }
        ]
      },
      {
        id: "effc-dfi-beton-ve-tbdy-2018-donati",
        title: "2. EFFC/DFI Beton Reçetesi, 5 Bar Filtrasyon Testi ve TBDY 2018 Donatı Kuralları",
        blocks: [
          {
            type: "paragraph",
            content: "CFA kazıkta sıradan yapı betonu kullanılmaz. Avrupa Derin Temel Yüklenicileri Federasyonu (EFFC/DFI) ve FHWA GEC-8 kurallarına göre beton hem 125–150 mm iç çaplı şafttan tıkanmadan pompalanmalı hem de donatı kafesi inene kadar suyunu kaybetmeden akıcılığını korumalıdır."
          },
          {
            type: "list",
            items: [
              "Beton Sınıfı ve Agrega Üst Sınırı: C30/37 veya C35/45, su/çimento oranı w/c = 0,40–0,50 ve maksimum agrega çapı Dmax ≤ 16 mm (20–32 mm iri agrega hortumda ve sık etriyede köprülenme yapar).",
              "Kıvam, İnce Malzeme ve Filtrasyon: S4/S5 kıvam (180–220 mm slump), en az 400–450 kg/m³ ince malzeme (<0,125 mm), priz geciktirici + VMA ve 5 bar EFFC/DFI filtrasyon testinde su kaybı ≤ 22 ml.",
              "Paspayı (FHWA GEC-8 & TS EN 1536): Standart zeminde boyuna donatı üzerinde en az 75 mm, agresif/deniz zemininde en az 100 mm beton örtüsü; her 2–3 metrede ağır tip tekerlekli paspayı zorunludur.",
              "TBDY 2018 Madde 16.10.2.3 Deprem Şartı: Kazık başlığı altında en az 3 m olmak üzere üst L/3 bölgede DTS 1–2 için ≥ %1,0, DTS 3–4 için ≥ %0,8 boyuna donatı ve en üst 2D boyunca max 100 mm spiral adım uygulanır."
            ]
          }
        ]
      },
      {
        id: "dijital-data-logger-ve-hata-modlari",
        title: "3. 20 cm Dijital Data Logger ve 5 Kritik CFA Hata Modundan Korunma",
        blocks: [
          {
            type: "paragraph",
            content: "CFA kazıkta kuyu hiçbir zaman açık gözle görülmediği için Bauer B-Tronic veya Jean Lutz (TARALOG/LT3) gibi otomatik kayıt bilgisayarı olmadan imalat yapmak körlemesine çalışmaktır. Dijital kayıt her 20 cm derinlikte tork, ilerleme/devir oranı, çekim hızı, beton basıncı ve gerçek beton hacmini grafiğe döker."
          },
          {
            type: "list",
            items: [
              "Over-Flighting (Aşırı Burgu Çekimi): İlerleme hızı çok düşerse gevşek kumda yandan toprak çeker ve komşu yapılarda oturma yapar → B-Tronic devir/ilerleme kilidi ile önlenir.",
              "Boğulma (Necking): Çekim hızı pompa debisini geçerse veya ters döndürme yapılırsa kesit daralır → 20 cm dilimde pozitif basınç ve ≥%105–110 hacim alarmı ile anında durdurulur; beton donmadan kusurun 1,0–1,5 m altına yeniden delgi (re-drilling) yapılır.",
              "Kafes İnmemesi (Cage Refusal): Kuru kum betonun suyunu hızlı emerse kafes yarıda kalır → 10–15 dk içinde daldırma, retarder/VMA katkısı, konik burun (bullet nose) ve >14 m için hidrolik kafes vibratörü gerekir.",
              "Uç Yumuşaması: Tabanda boşta uzun döndürme uç direncini düşürür → önce pozitif basınç kurulur, sonra tapa açılır.",
              "Süreklilik Testi Doğruluğu: Kısmi kafes bitiminde PIT dalgası sahte empedans verebilir; uzun donatılı kritik kazıklarda Termal Bütünlük Profili (TIP — ASTM D7949) dış paspayı kalınlığını dahi ölçer."
            ]
          }
        ]
      }
    ],
    faq: [
      { question: "CFA kazık açılımı nedir?", answer: "CFA, İngilizce 'Continuous Flight Auger' ifadesinin kısaltmasıdır; Türkçede 'Sürekli Burgulu Kazık' olarak adlandırılır." },
      { question: "CFA kazıkta neden Dmax 16 mm ve S4/S5 beton zorunludur?", answer: "Beton hem içi boş merkez şafttan pompalandığı hem de sonradan daldırılan donatı kafesinin etriye aralıklarından serbestçe geçmesi gerektiği için iri agrega (20–32 mm) tıkanma yapar; Dmax ≤ 16 mm ve 180–220 mm slump zorunludur." },
      { question: "CFA kazıkta Data Logger kaydında basınç sıfıra düşerse ne yapılır?", answer: "ICE SPERW ve TS EN 1536 gereği beton priz almadan derhal burgu kusurlu kotun en az 1,0–1,5 metre altına kadar tekrar indirilir ve o kottan yukarı pozitif basınçla yeniden betonlanır." },
      { question: "CFA kazık 2026 maliyeti nasıl hesaplanır?", answer: "Çap, boy, zemin overbreak'i, zorunlu pompa ve donatı tipine göre anlık bütçeyi [CFA Kazık Maliyet Hesaplama Aracı](/hesaplama/cfa-kazik-maliyet-hesaplama/) ve [2026 CFA Kazık Fiyatları](/knowledge/cfa-kazik-maliyeti/) sayfalarımızda görebilirsiniz." }
    ],
    relatedSlugs: ["cfa-kazik-maliyeti", "cfa-kazik-ve-fore-kazik-farki", "kesisen-cfa-kazik-iksa-duvari", "fore-kazik-nedir"],
    keywords: ["cfa kazık nedir", "sürekli burgulu kazık", "cfa kazık nasıl yapılır", "ts en 1536 cfa", "cfa data logger", "cfa beton reçetesi"],
    published: true
  },
  {
    slug: "kesisen-cfa-kazik-iksa-duvari",
    title: "Kesişen CFA Kazık (Secant Pile) İksa Duvarı ve Plastik Beton Uygulaması",
    seoTitle: "Kesişen CFA Kazık İksa ve Plastik Beton | YER6",
    description: "Kesişen (secant) CFA kazık iksa duvarı ve plastik beton uygulaması: yüksek yeraltı sulu derin kazılarda sızdırmaz primer/sekonder perde ve CCFA.",
    excerpt: "Yüksek yeraltı sulu kent içi derin bodrum kazılarında kesişen (secant) CFA kazık iksa duvarı, primer plastik beton karışımı (ICE SPERW), çift döner başlıklı CCFA düşeyliği ve maliyet avantajı.",
    category: "Ankraj & İksa",
    readingTime: "9 dk",
    publishedAt: "2026-11-27",
    updatedAt: "2026-11-27",
    heroLabel: "Secant CFA İksa & Plastik Beton",
    introduction: "Yüksek yeraltı su seviyesine sahip sahil şeritlerinde, alüvyon ovalarında ve 2–4 bodrumlu kent içi derin kazılarda klasik aralıklı fore kazık perdeleri su sızdırarak çevre binalarda oturmaya yol açabilir. **Kesişen CFA kazık iksa duvarı (Secant CFA Pile Wall)**; diyafram duvar mobilizasyon maliyetine girmeden, bir **donatısız plastik beton (primer)** ve bir **tam donatılı yapısal C30/37 (sekonder)** kazığın birbirini keserek kilitlenmesiyle tam sızdırmaz ve yüksek rijitlikte iksa perdesi oluşturur. Kesişen CFA iksanızın ön metrajını hemen [CFA Kazık Maliyet Hesaplayıcısı](/hesaplama/cfa-kazik-maliyet-hesaplama/) üzerinde 'Kesişen CFA + Plastik Beton' seçeneğiyle hesaplayabilirsiniz.",
    sections: [
      {
        id: "primer-sekonder-kesisim-mantigi",
        title: "1. Primer (Dişi / Plastik Beton) ve Sekonder (Erkek / Donatılı) Kazık Kilidi",
        blocks: [
          {
            type: "paragraph",
            content: "Kesişen CFA duvarı iki fazlı sırayla imal edilir: Önce aks aralığı kazık çapından 15–20 cm daha dar olacak şekilde 1–3–5 numaralı **primer (dişi) kazıklar** donatısız düşük dayanımlı veya plastik betonla dökülür. Primer beton kontrollü kesilebilir kıvamdayken (genellikle 24–72 saat içinde veya düşük mukavemetli plastik betonda daha esnek zaman penceresinde) 2–4–6 numaralı **sekonder (erkek) kazıklar**, iki yanındaki primer kazıkların kenarından 7,5–10 cm keserek delinir, C30/37 S4/S5 betonla doldurulur ve tam boy eğilme donatısı (veya H-profil) yerleştirilir."
          }
        ]
      },
      {
        id: "plastik-beton-recetesi-ice-sperw",
        title: "2. Plastik Beton Reçetesi ve Sızdırmazlık Mekaniği (ICE SPERW B11 / B21)",
        blocks: [
          {
            type: "paragraph",
            content: "Plastik beton (çimento-bentonit esaslı düşük elastisite modüllü beton), standart betondan farklı olarak yüksek mukavemet değil; sekonder kazık keserken burguyu kırmayacak kontrollü dayanım, yüksek deformasyon kabiliyeti ve çok düşük geçirimsizlik (k ≤ 10⁻⁸ cm/sn) hedefler."
          },
          {
            type: "list",
            title: "1 m³ Plastik Beton Tipik Bileşimi ve 2026 Piyasa Maliyeti",
            items: [
              "Çimento (CEM I / CEM II): 50 – 150 kg/m³ (28 günlük dayanım yumuşak perdede 1–5 MPa, sert primerde 5–15 MPa).",
              "Sodyum Bentonit: 30 – 50 kg/m³ (önceden suyla hidratlanarak geçirimsizlik ve süneklik sağlar).",
              "İnce ve Kaba Agrega: 1.500 – 1.750 kg/m³ · Su: 200 – 280 kg/m³.",
              "2026 Malzeme Bandı: Özel harmanlı plastik beton 2026 Türkiye piyasasında ~3.500 – 4.800 ₺/m³ + KDV bandındadır; primer kazıklarda donatı demiri olmadığı için toplam perde demir tonajı klasik bitişik fore kazığa göre yarı yarıya azalır."
            ]
          }
        ]
      },
      {
        id: "ccfa-duseylik-ve-ankraj-entegrasyonu",
        title: "3. Kesişen Duvarlarda Düşeylik (1:150 – 1:200), CCFA ve Ankraj Entegrasyonu",
        blocks: [
          {
            type: "paragraph",
            content: "Kesişen bir iksa duvarında en büyük risk, kazıklardan birinin derinde eksenden saparak (eğiklik > %1) iki kazık arasında su sızdıran 'pencere' (window) bırakmasıdır. Bu nedenle 14–16 m üzeri derin sızdırmaz kazılarda kılavuz kiriş (guide wall) zorunlu tutulur; hassas bitişik yapılarda ve artezyen riskli kumlarda çift döner başlıklı **Cased CFA (CCFA / CSP)** ile %0,5–%0,7 düşeylik garantisi sağlanır. Kazı kademeleri ilerledikçe kuşak kirişi ve TS EN 1537 öngermeli ankraj veya çelik boru payanda ile yanal deplasmanlar milimetrik kontrol altında tutulur."
          },
          {
            type: "note",
            title: "Hangi Şehirlerde Kesişen CFA İksa Öne Çıkar?",
            content: "İstanbul sahil ve dere yatağı parselleri (Bakırköy, Kadıköy, Kartal, Pendik, Tuzla, Zeytinburnu), İzmir Bayraklı/Bornova/Karşıyaka körfez alüvyonları, Bursa Nilüfer ovası, Antalya kıyı bandı ve Adana/Mersin yüksek yeraltı sulu bodrum kazılarında kesişen CFA iksa yüksek hız ve su kontrolü sağlar. Uygulama için [CFA Kazık Yapan Firmalar](/services/cfa-kazik/) ve [CFA Kazık Maliyeti 2026](/knowledge/cfa-kazik-maliyeti/) sayfalarımızı inceleyebilirsiniz."
          }
        ]
      }
    ],
    faq: [
      { question: "Kesişen CFA kazık iksa duvarı tamamen su geçirimsiz midir?", answer: "Kılavuz kiriş, 1:150–1:200 düşeylik kontrolü ve plastik betonlu primer-sekonder kilitlenme ile yüksek yeraltı sulu kazılarda etkin su yalıtımı sağlar; kazı tabanındaki taban kabarması ayrıca alttan kil tabakasına soket veya jet grout taban tapası ile kontrol edilir." },
      { question: "Kesişen CFA iksada tüm kazıklara demir donatı konur mu?", answer: "Hayır. Yalnızca her iki kazıktan biri olan sekonder (erkek) kazıklara tam boy yapısal donatı kafesi veya çelik H-profil konur; primer (dişi) kazıklar donatısız plastik beton veya düşük dayanımlı betondan yapılır." },
      { question: "Kesişen CFA iksa mı diyafram duvar mı daha ekonomiktir?", answer: "8–20 metre derinlikteki kent içi bodrum kazılarında kesişen CFA iksa; diyafram duvarın yüksek bentonit tesisi ve kepçe mobilizasyon maliyetine girmeden çok daha hızlı ve ekonomik çözüm sunar. 25–40 m çok derin metro/kule kazılarında ise diyafram duvar öne çıkar." }
    ],
    relatedSlugs: ["cfa-kazik-nedir", "cfa-kazik-maliyeti", "cfa-kazik-ve-fore-kazik-farki", "iksa-sistemi-nasil-secilir"],
    keywords: ["kesişen cfa kazık", "cfa iksa", "secant cfa kazık", "plastik beton kazık", "sızdırmaz iksa perdesi", "ccfa kazık"],
    published: true
  }
];

