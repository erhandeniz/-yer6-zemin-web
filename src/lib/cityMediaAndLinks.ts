import { siteConfig } from "@/lib/siteConfig";

export type RegionKey =
  | "ege"
  | "istanbul"
  | "marmara"
  | "ic_anadolu"
  | "karadeniz"
  | "akdeniz_dogu";

export type CityReferenceMedia = {
  region: RegionKey;
  regionLabel: string;
  projectSlug: string;
  projectTitle: string;
  projectMetric: string;
  imagePath: string;
  imageWidth: number;
  imageHeight: number;
  ogImageUrl: string;
  ogWidth: number;
  ogHeight: number;
  imageAlt: string;
  caption: string;
  secondaryProjectSlug?: string;
  secondaryProjectTitle?: string;
};

const REGION_PROVINCE_SLUGS: Record<RegionKey, string[]> = {
  istanbul: ["istanbul-zemin-guclendirme"],
  marmara: [
    "bursa-zemin-guclendirme",
    "kocaeli-zemin-guclendirme",
    "sakarya-zemin-guclendirme",
    "balikesir-zemin-guclendirme",
    "tekirdag-zemin-guclendirme",
    "yalova-zemin-guclendirme",
    "canakkale-zemin-guclendirme",
    "edirne-zemin-guclendirme",
    "kirklareli-zemin-guclendirme",
    "bilecik-zemin-guclendirme"
  ],
  ege: [
    "izmir-zemin-guclendirme",
    "aydin-zemin-guclendirme",
    "manisa-zemin-guclendirme",
    "denizli-zemin-guclendirme",
    "mugla-zemin-guclendirme",
    "afyonkarahisar-zemin-guclendirme",
    "kutahya-zemin-guclendirme",
    "usak-zemin-guclendirme"
  ],
  ic_anadolu: [
    "ankara-zemin-guclendirme",
    "konya-zemin-guclendirme",
    "kayseri-zemin-guclendirme",
    "eskisehir-zemin-guclendirme",
    "sivas-zemin-guclendirme",
    "aksaray-zemin-guclendirme",
    "yozgat-zemin-guclendirme",
    "nigde-zemin-guclendirme",
    "nevsehir-zemin-guclendirme",
    "kirikkale-zemin-guclendirme",
    "karaman-zemin-guclendirme",
    "kirsehir-zemin-guclendirme",
    "cankiri-zemin-guclendirme"
  ],
  karadeniz: [
    "duzce-zemin-guclendirme",
    "bolu-zemin-guclendirme",
    "zonguldak-zemin-guclendirme",
    "karabuk-zemin-guclendirme",
    "bartin-zemin-guclendirme",
    "kastamonu-zemin-guclendirme",
    "sinop-zemin-guclendirme",
    "corum-zemin-guclendirme",
    "amasya-zemin-guclendirme",
    "samsun-zemin-guclendirme",
    "tokat-zemin-guclendirme",
    "ordu-zemin-guclendirme",
    "giresun-zemin-guclendirme",
    "trabzon-zemin-guclendirme",
    "rize-zemin-guclendirme",
    "artvin-zemin-guclendirme",
    "gumushane-zemin-guclendirme",
    "bayburt-zemin-guclendirme"
  ],
  akdeniz_dogu: [
    "hatay-zemin-guclendirme",
    "adana-zemin-guclendirme",
    "mersin-zemin-guclendirme",
    "antalya-zemin-guclendirme",
    "gaziantep-zemin-guclendirme",
    "kahramanmaras-zemin-guclendirme",
    "malatya-zemin-guclendirme",
    "adiyaman-zemin-guclendirme",
    "osmaniye-zemin-guclendirme",
    "kilis-zemin-guclendirme",
    "isparta-zemin-guclendirme",
    "burdur-zemin-guclendirme",
    "sanliurfa-zemin-guclendirme",
    "diyarbakir-zemin-guclendirme",
    "mardin-zemin-guclendirme",
    "batman-zemin-guclendirme",
    "siirt-zemin-guclendirme",
    "sirnak-zemin-guclendirme",
    "elazig-zemin-guclendirme",
    "erzurum-zemin-guclendirme",
    "erzincan-zemin-guclendirme",
    "van-zemin-guclendirme",
    "agri-zemin-guclendirme",
    "bingol-zemin-guclendirme",
    "bitlis-zemin-guclendirme",
    "hakkari-zemin-guclendirme",
    "igdir-zemin-guclendirme",
    "kars-zemin-guclendirme",
    "mus-zemin-guclendirme",
    "tunceli-zemin-guclendirme",
    "ardahan-zemin-guclendirme"
  ]
};

const SLUG_TO_REGION = new Map<string, RegionKey>();
for (const [region, slugs] of Object.entries(REGION_PROVINCE_SLUGS) as [RegionKey, string[]][]) {
  for (const slug of slugs) {
    SLUG_TO_REGION.set(slug, region);
  }
}

export function resolveRegionKey(provinceSlug: string): RegionKey {
  return SLUG_TO_REGION.get(provinceSlug) ?? "ic_anadolu";
}

export function getCityReferenceMedia(provinceSlug: string, cityLabel: string): CityReferenceMedia {
  const region = resolveRegionKey(provinceSlug);

  if (region === "ege") {
    const img = "/images/projects/aydin-incirliova/aydin-meydan-otopark-jet-grout-calisma.jpg";
    return {
      region,
      regionLabel: "Ege Bölgesi Saha Referansı",
      projectSlug: "aydin-incirliova-meydan-otopark-jet-grout",
      projectTitle: "Aydın İncirliova Meydan ve Yeraltı Otoparkı Jet Grout Projesi",
      projectMetric: "Ø60 cm Kolon · 12 m Derinlik",
      imagePath: img,
      imageWidth: 1600,
      imageHeight: 1200,
      ogImageUrl: `${siteConfig.siteUrl}${img}`,
      ogWidth: 1600,
      ogHeight: 1200,
      imageAlt: `${cityLabel} zemin iyileştirme ve fore kazık — YER6 Aydın İncirliova gerçek şantiye fotoğrafı`,
      caption:
        "YER6 Ege Bölgesi saha uygulaması: Aydın İncirliova Meydan ve Yeraltı Otoparkı şantiyesinde 12 m derinlikte Ø60 cm jet grout zemin iyileştirme delgisi.",
      secondaryProjectSlug: "ege-liman-jet-grout-perdesi",
      secondaryProjectTitle: "Ege Liman Genişleme Jet Grout Perdesi"
    };
  }

  if (region === "istanbul") {
    const ogImg = "/images/equipment/bauer-bg-45.jpg";
    return {
      region,
      regionLabel: "İstanbul & Marmara Fore Kazık Filosu",
      projectSlug: "istanbul-rezidans-fore-kazik",
      projectTitle: "İstanbul Karma Kullanım Kulesi Fore Kazık ve Derin Temel",
      projectMetric: "Bauer BG 45 / BG 28 H Filosu · 1.240 m³/gün Pik",
      imagePath: ogImg,
      imageWidth: 1600,
      imageHeight: 1200,
      ogImageUrl: `${siteConfig.siteUrl}${ogImg}`,
      ogWidth: 1600,
      ogHeight: 1200,
      imageAlt: `${cityLabel} fore kazık firması — YER6 özmal Bauer BG 45 fore kazık delgi makinesi`,
      caption:
        "YER6 özmal Bauer BG 45 (461 kNm) ve BG 28 H rotary delgi filosu ile İstanbul ve Marmara bölgesinde kentsel dönüşüm, derin temel ve ankrajlı iksa uygulamaları.",
      secondaryProjectSlug: "bursa-yunuseli-nida-evleri-jet-grout-zemin-iyilestirme",
      secondaryProjectTitle: "Bursa Yunuseli Nida Evleri 6.200 m Jet Grout Projesi"
    };
  }

  if (region === "marmara") {
    const img = "/images/projects/bursa-yunuseli-nida-evleri/bursa-yunuseli-nida-evleri-jet-grout-hero.webp";
    return {
      region,
      regionLabel: "Marmara Bölgesi Saha Referansı",
      projectSlug: "bursa-yunuseli-nida-evleri-jet-grout-zemin-iyilestirme",
      projectTitle: "Bursa Yunuseli Nida Evleri Jet Grout Zemin İyileştirme Projesi",
      projectMetric: "6.200 m Jet Grout · Soilmec 5T-400J",
      imagePath: img,
      imageWidth: 1320,
      imageHeight: 742,
      ogImageUrl: `${siteConfig.siteUrl}${img}`,
      ogWidth: 1320,
      ogHeight: 742,
      imageAlt: `${cityLabel} zemin iyileştirme ve fore kazık — YER6 Bursa Yunuseli gerçek şantiye fotoğrafı`,
      caption:
        "YER6 Marmara saha uygulaması: Bursa Yunuseli Nida Evleri şantiyesinde Soilmec 5T-400J pompa, 60 ton çimento silosu ve jet grout makinesiyle 6.200 m zemin iyileştirme.",
      secondaryProjectSlug: "bozuyuk-sok-dondurma-tesisi-jet-grout",
      secondaryProjectTitle: "Bozüyük IQF Tesisi 2.500 m Jet Grout Projesi"
    };
  }

  if (region === "karadeniz") {
    const img = "/images/projects/bursa-yunuseli-nida-evleri/bursa-yunuseli-nida-evleri-jet-grout-hero.webp";
    return {
      region,
      regionLabel: "Karadeniz & Kuzey Koridoru Saha Referansı",
      projectSlug: "pekintas-duzce-fabrika-jet-grout",
      projectTitle: "Pekintaş Düzce Güneş Paneli Fabrikası Zemin Güçlendirme (3.500 m)",
      projectMetric: "17 m Kolon Boyu · 3.500 m Jet Grout",
      imagePath: img,
      imageWidth: 1320,
      imageHeight: 742,
      ogImageUrl: `${siteConfig.siteUrl}${img}`,
      ogWidth: 1320,
      ogHeight: 742,
      imageAlt: `${cityLabel} zemin güçlendirme ve fore kazık — YER6 özmal jet grout santrali ve pompa ünitesi`,
      caption:
        "YER6 özmal Soilmec 5T-400J yüksek basınçlı enjeksiyon santrali; Pekintaş Düzce (3.500 m) ve Bursa Yunuseli (6.200 m) sanayi/konut şantiyelerinde aktif görev yapan makine parkurumuz.",
      secondaryProjectSlug: "bursa-yunuseli-nida-evleri-jet-grout-zemin-iyilestirme",
      secondaryProjectTitle: "Bursa Yunuseli Nida Evleri 6.200 m Jet Grout"
    };
  }

  if (region === "akdeniz_dogu") {
    const img = "/images/equipment/bauer-bg-45.jpg";
    return {
      region,
      regionLabel: "Deprem Bölgesi & Güney/Doğu Fore Kazık Referansı",
      projectSlug: "hatay-merkez-emlak-konut-deprem-konutlari-fore-kazik",
      projectTitle: "Hatay Merkez Emlak Konut & Malatya Deprem Konutları Fore Kazık",
      projectMetric: "TBDY 2018 ZD/ZE · Kazıklı Radye Temel",
      imagePath: img,
      imageWidth: 1600,
      imageHeight: 1200,
      ogImageUrl: `${siteConfig.siteUrl}${img}`,
      ogWidth: 1600,
      ogHeight: 1200,
      imageAlt: `${cityLabel} fore kazık ve zemin güçlendirme — YER6 özmal Bauer BG 45 fore kazık delgi makinesi`,
      caption:
        "YER6 özmal Bauer BG 45 / BG 28 H ağır rotary filosu; Hatay Merkez Emlak Konut, Hatay Arsuz ve Malatya deprem konutları dahil yüksek sismik bölgelerde kazıklı radye ve iksa imalatı yürütür.",
      secondaryProjectSlug: "malatya-deprem-konutlari-fore-kazik",
      secondaryProjectTitle: "Malatya Deprem Konutları Fore Kazık Projesi"
    };
  }

  // İç Anadolu & Ankara Merkez
  const img = "/images/projects/ankara-rayli-sistem-iksa.jpg";
  return {
    region: "ic_anadolu",
    regionLabel: "Ankara Merkez & İç Anadolu Saha Referansı",
    projectSlug: "ankara-rayli-sistem-iksa",
    projectTitle: "Ankara Raylı Sistem Etabı Fore Kazık ve Ankrajlı İksa Perdesi",
    projectMetric: "1.920 Adet Öngermeli Ankraj · Derin İksa",
    imagePath: img,
    imageWidth: 1086,
    imageHeight: 1448,
    ogImageUrl: `${siteConfig.siteUrl}${img}`,
    ogWidth: 1086,
    ogHeight: 1448,
    imageAlt: `${cityLabel} fore kazık ve iksa sistemleri — YER6 Ankara derin kazı ankrajlı iksa perdesi`,
    caption:
      "YER6 İvedik OSB / Ankara merkezli saha operasyonu: çok sıralı öngermeli ankraj ve fore kazık derin kazı iksa perdesi uygulaması.",
    secondaryProjectSlug: "ankara-bala-karayollari-yol-genisletme-jet-grout",
    secondaryProjectTitle: "Ankara Balâ Karayolları 410 Bar Jet Grout Projesi"
  };
}

/**
 * Her il için kendi coğrafi bölgesinden deterministik olarak 6 komşu il döndürür.
 * Böylece yalnızca 4 büyük şehir değil, Türkiye'nin tüm 81 ili (Sivas, Hatay,
 * Kayseri, Aydın, Samsun, Malatya vb.) birbirine dengeli iç link ağıyla bağlanır.
 */
export function getRegionalNeighborSlugs(
  provinceSlug: string,
  excludeSlugs: Set<string>,
  limit = 6
): string[] {
  const region = resolveRegionKey(provinceSlug);
  const pool =
    region === "istanbul"
      ? REGION_PROVINCE_SLUGS.marmara
      : REGION_PROVINCE_SLUGS[region];

  const filtered = pool.filter((s) => s !== provinceSlug && !excludeSlugs.has(s));
  if (filtered.length <= limit) return filtered;

  // Deterministik kaydırmalı pencere (round-robin): her il kendi bölgesindeki
  // sonraki illere link verir, böylece listenin sonundaki iller de (Sivas, Van,
  // Kilis, Batman, Trabzon vb.) eşit sayıda iç link alır.
  const idx = Math.max(0, pool.indexOf(provinceSlug));
  const rotated = [...pool.slice(idx + 1), ...pool.slice(0, idx)].filter(
    (s) => s !== provinceSlug && !excludeSlugs.has(s)
  );
  return rotated.slice(0, limit);
}
