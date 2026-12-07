// SEMA NOTU: Bu sayfa statik export ile HTML olarak uretilir. next/script
// bileseni (<Script>) script etiketini tarayicida calistirmak icin tasarlanmistir
// ve uretilen HTML dosyasina YAZILMAZ. Googlebot HTML dosyasini okudugu icin
// <Script> ile yazilan schema.org kunyelerini hic gormez. Bu nedenle duz
// <script> kullanilir; layout.tsx ve knowledge/page.tsx zaten boyle calisiyor.
// <Script> bilesenine geri donulmemelidir.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug, getServicePaths } from "@/lib/content";
import { getServiceSchemaDescription, localSeoServiceAreas, generateFAQSchema, generateBreadcrumbSchema, generateHowToSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { ServiceDetailContent } from "./ServiceDetailContent";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getServicePaths();
}

type ServiceMediaConfig = {
  ogImage: string;
  width: number;
  height: number;
  alt: string;
  schemaImages: string[];
};

function getServiceMedia(slug: string, title: string): ServiceMediaConfig {
  const aydinCalisma = `${siteConfig.siteUrl}/images/projects/aydin-incirliova/aydin-meydan-otopark-jet-grout-calisma.jpg`;
  const aydinTest = `${siteConfig.siteUrl}/images/projects/aydin-incirliova/aydin-meydan-otopark-test-alma.jpg`;
  const aydinKolon = `${siteConfig.siteUrl}/images/projects/aydin-incirliova/aydin-meydan-otopark-aciga-cikarilan-kolon.jpg`;
  const bursaJet = `${siteConfig.siteUrl}/images/projects/bursa-yunuseli-nida-evleri/bursa-yunuseli-nida-evleri-jet-grout-hero.webp`;
  const bauer45 = `${siteConfig.siteUrl}/images/equipment/bauer-bg-45.jpg`;
  const bauer28 = `${siteConfig.siteUrl}/images/equipment/bauer-bg-28.jpg`;
  const xcmg220 = `${siteConfig.siteUrl}/images/equipment/xcmg-xr220d.jpg`;
  const ankaraIksa = `${siteConfig.siteUrl}/images/projects/ankara-rayli-sistem-iksa.jpg`;
  const casagrande = `${siteConfig.siteUrl}/images/equipment/casagrande-c6-xp-2.jpg`;
  const soilmecPump = `${siteConfig.siteUrl}/images/equipment/soilmec-5t-400j-pump.jpg`;
  const soilmecPlant = `${siteConfig.siteUrl}/images/equipment/soilmec-gm-25-mixing-plant.jpg`;

  if (slug === "fore-kazik" || slug === "cfa-kazik" || slug === "kazik-yukleme-testleri") {
    return {
      ogImage: bauer45,
      width: 1600,
      height: 1200,
      alt: `${title} — YER6 Geoteknik Bauer BG 45 fore kazık delgi makinesi şantiye uygulaması`,
      schemaImages: [bauer45, bauer28, xcmg220, ankaraIksa]
    };
  }

  if (slug === "dsm" || slug === "deep-soil-mixing") {
    return {
      ogImage: bursaJet,
      width: 1320,
      height: 742,
      alt: `${title} — YER6 Geoteknik Bursa şantiyesinde çimento silosu ve zemin iyileştirme santrali`,
      schemaImages: [bursaJet, aydinCalisma, soilmecPump, soilmecPlant]
    };
  }

  if (
    slug === "ankraj" ||
    slug === "iksa-sistemleri" ||
    slug === "diafram-duvar" ||
    slug === "palplans" ||
    slug === "zemin-civisi" ||
    slug === "puskurtme-beton"
  ) {
    return {
      ogImage: ankaraIksa,
      width: 1086,
      height: 1448,
      alt: `${title} — YER6 Geoteknik Ankara derin kazı ankrajlı iksa perdesi uygulaması`,
      schemaImages: [ankaraIksa, bauer45, casagrande, aydinCalisma]
    };
  }

  if (slug === "mini-kazik") {
    return {
      ogImage: casagrande,
      width: 843,
      height: 1500,
      alt: `${title} — YER6 Geoteknik Casagrande C6 XP-2 mini kazık ve ankraj makinesi`,
      schemaImages: [casagrande, aydinCalisma, ankaraIksa, bauer28]
    };
  }

  if (slug === "zemin-etudu" || slug === "geoteknik-danismanlik") {
    return {
      ogImage: aydinTest,
      width: 1600,
      height: 1200,
      alt: `${title} — YER6 Geoteknik Aydın İncirliova sahasında zemin iyileştirme ve saha kalite kontrolü`,
      schemaImages: [aydinTest, aydinCalisma, aydinKolon, bursaJet]
    };
  }

  return {
    ogImage: aydinCalisma,
    width: 1600,
    height: 1200,
    alt: `${title} — YER6 Geoteknik Aydın İncirliova şantiyesinde zemin iyileştirme uygulaması`,
    schemaImages: [aydinCalisma, aydinTest, aydinKolon, bursaJet]
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const canonical = service.slug === "deep-soil-mixing"
    ? `${siteConfig.siteUrl}/services/dsm/`
    : `${siteConfig.siteUrl}/services/${service.slug}/`;

  const serviceSeoTitles: Record<string, string> = {
    "jet-grout": "Jet Grout Zemin İyileştirme ve Uygulama Firması | YER6",
    dsm: "DSM Zemin İyileştirme: Deep Soil Mixing Firması | YER6",
    "fore-kazik": "Fore Kazık Zemin İyileştirme ve Uygulama Firması | YER6",
    "mini-kazik": "Mini Kazık Uygulaması ve Temel Güçlendirme | YER6",
    ankraj: "Öngermeli Ankraj ve Derin Kazı İksa Sistemi | YER6",
    "iksa-sistemleri": "İksa Sistemleri Firmaları ve Derin Kazı Çözümleri | YER6",
    "zemin-iyilestirme": "Zemin İyileştirme | Yöntemler, Firma, Fiyat 2026 | YER6",
    "zemin-guclendirme": "Zemin Güçlendirme Firmaları, Yöntemleri ve Uygulamaları | YER6",
    "geoteknik-danismanlik": "Geoteknik Danışmanlık ve Mühendislik Firmaları | YER6",
    "zemin-civisi": "Zemin Çivisi (Soil Nailing) Firmaları ve Şev Stabilitesi | YER6",
    "puskurtme-beton": "Püskürtme Beton (Shotcrete) Firmaları ve İksa | YER6",
    "kazik-yukleme-testleri": "Kazık Yükleme ve Bütünlük (PIT) Testi Firmaları | YER6",
    "zemin-etudu": "Zemin Etüdü ve Zemin Etüt Firmaları | Geoteknik Rapor | YER6",
    "tas-kolon": "Taş Kolon Firmaları | Zemin İyileştirme ve Vibro | YER6",
    "diafram-duvar": "Diyafram Duvar Firmaları ve Derin Kazı İksa | YER6",
    "bina-alti-jet-grout": "Bina Altı Jet Grout Firmaları ve Temel Güçlendirme | YER6",
    "cfa-kazik": "CFA Kazık Yapan Firmalar ve Uygulama | YER6",
    "deep-soil-mixing": "DSM Zemin İyileştirme: Deep Soil Mixing Firması | YER6",
    palplans: "Palplanş Firmaları ve Çelik İksa Perdesi Sistemleri | YER6"
  };
  const seoTitle = serviceSeoTitles[service.slug] ?? `${service.title} | YER6 Geoteknik`;
  const schemaDescription = getServiceSchemaDescription(
    service.slug,
    `${service.summary} ${service.title}, zemin güçlendirme ve zemin iyileştirme projelerinde saha verisi, kalite kontrol ve teknik raporlama ile uygulanır.`
  );
  const serviceMetaDescriptions: Partial<Record<string, string>> = {
    "jet-grout":
      "400-600 bar JG1/JG2 jet grout zemin iyileştirme, sıvılaşma önleme ve temel altı güçlendirme. TS EN 12716 uyumlu özmal filoyla Türkiye geneli teklif alın.",
    dsm:
      "Çift milli DSM (Deep Soil Mixing) derin zemin karıştırma: hafriyatsız, TS EN 14679 uyumlu ve UCS karot doğrulamalı fabrika, OSB ve depo zemin iyileştirme.",
    "fore-kazik":
      "Ø65-Ø150 cm fore kazık, derin temel ve iksa perdesi imalatı. Özmal Bauer/XCMG parkuru, TS EN 1536 tremi betonu ve PIT testiyle Türkiye geneli teklif alın.",
    "mini-kazik":
      "Ø150-Ø300 mm mini kazık (mikro kazık) imalatı: dar parseller, alçak tavanlı bina altı güçlendirme (underpinning), iksa ve GES temelleri için TS EN 14199.",
    ankraj:
      "Derin kazı iksa ve şev stabilitesi için TS EN 1537 öngermeli zemin/kaya ankrajı. Çok telli halat, TAM kök enjeksiyonu ve hidrolik germe kabul testleri.",
    "iksa-sistemleri":
      "İksa sistemleri firmaları arasında YER6; kent içi derin kazılarda fore kazık perde, diyafram duvar, ankraj ve enstrümantasyon entegrasyonu ile komşu yapı güvenliğini sağlar.",
    "zemin-iyilestirme":
      "Zemin iyileştirme yöntemleri, maliyet etkenleri ve uygulama süreci. Jet grout, DSM, taş kolon ve fore kazıkta özmal makine parkıyla Türkiye geneli taahhüt.",
    "zemin-guclendirme":
      "Zemin güçlendirme firmaları arasında YER6; jet grout, fore kazık, ankraj ve iksa yöntemleriyle deprem bölgelerinde taşıma kapasitesi, oturma kontrolü ve temel güvenliği sağlar.",
    "geoteknik-danismanlik":
      "Geoteknik danışmanlık ve zemin etüdü firmaları arasında YER6; saha araştırması, tasarım denetimi, metraj optimizasyonu ve risk yönetimiyle anahtar teslim mühendislik sunar.",
    "zemin-civisi":
      "Zemin çivisi (soil nailing) firmaları arasında YER6; şev stabilizasyonu, eğimli araziler ve derin kazılarda demir çivi ile püskürtme beton kombinasyonu uygular.",
    "puskurtme-beton":
      "Püskürtme beton (shotcrete) firmaları arasında YER6; tünel, iksa ve şev güçlendirmede yüksek basınçlı beton püskürtme ile hızlı ve dayanıklı yüzey koruması sağlar.",
    "kazik-yukleme-testleri":
      "Kazık yükleme testi ve bütünlük (PIT) testi firmaları arasında YER6; statik, dinamik yükleme ve CSL testleriyle fore kazık ve jet grout kalite doğrulaması yapar.",
    "zemin-etudu":
      "Ankara ve Türkiye geneli zemin etüt firmaları arasında YER6; sondaj, SPT/CPT arazi deneyleri, laboratuvar testleri ve TBDY 2018 onaylı zemin etüdü ve geoteknik rapor sunar.",
    "tas-kolon":
      "Taş kolon (stone column) firmaları arasında YER6; granüler zeminlerde vibro kompaksiyon ile taşıma kapasitesini artırır, sıvılaşma riskini minimize eder.",
    "diafram-duvar":
      "Diyafram duvar firmaları arasında YER6; derin kazılarda bentonit tremi beton ve lamellerle su geçirimsiz, yüksek rijitlikte iksa perdesi ve yapısal taşıyıcı eleman oluşturur.",
    "bina-alti-jet-grout":
      "Bina altı jet grout firmaları arasında YER6; elektrikli titreşimsiz makinelerle aktif yapıların temel altında zemin iyileştirme ve oturma önleme imalatı yapar.",
    "cfa-kazik":
      "Ø40-Ø120 cm CFA kazık (sürekli burgulu kazık) uygulaması: muhafaza borusuz, bentonitsiz, 20 cm dijital Data Logger kayıtlı özmal Bauer filoyla 81 ilde.",
    "deep-soil-mixing":
      "Deep soil mixing (DSM) firmaları arasında YER6; çift milli makinelerle atıksız derin zemin karıştırma ve yerinde zemin-çimento kolonu oluşturarak alüvyon sahalarda zemin iyileştirme yapar.",
    palplans:
      "Palplanş firmaları arasında YER6; Larssen çelik palplanş profilleri, vibro çakıcı ve hidrolik presleme ile su geçirimsiz çelik iksa perdesi ve derin kazı destek sistemleri imalatı yapar."
  };
  const description = serviceMetaDescriptions[service.slug] ?? schemaDescription;
  const media = getServiceMedia(service.slug, service.title);

  return {
    title: {
      absolute: seoTitle
    },
    description,
    alternates: {
      canonical,
      languages: { "tr-TR": canonical }
    },
    openGraph: {
      siteName: "YER6 Geoteknik",
      title: seoTitle,
      description,
      url: canonical,
      locale: "tr_TR",
      type: "website",
      images: [
        {
          url: media.ogImage,
          width: media.width,
          height: media.height,
          alt: media.alt
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description,
      images: [media.ogImage]
    }
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const canonical = service.slug === "deep-soil-mixing"
    ? `${siteConfig.siteUrl}/services/dsm/`
    : `${siteConfig.siteUrl}/services/${service.slug}/`;
  const description = getServiceSchemaDescription(
    service.slug,
    `${service.summary} ${service.title}, zemin güçlendirme ve zemin iyileştirme projelerinde saha verisi, kalite kontrol ve teknik raporlama ile uygulanır.`
  );
  const media = getServiceMedia(service.slug, service.title);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonical}#service`,
    name: service.title,
    description,
    image: media.schemaImages,
    url: canonical,
    serviceType: service.title,
    category: "Zemin Güçlendirme ve Geoteknik Mühendislik",
    provider: { "@id": `${siteConfig.siteUrl}/#organization` },
    ...(service.slug === "zemin-iyilestirme" || service.slug === "cfa-kazik"
      ? {
          mainEntityOfPage: { "@type": "WebPage", "@id": canonical }
        }
      : {}),
    knowsAbout: [
      ...(service.slug === "zemin-iyilestirme"
        ? [
            "https://tr.wikipedia.org/wiki/Zemin_iyile%C5%9Ftirme",
            "https://en.wikipedia.org/wiki/Ground_improvement",
            "Zemin İyileştirme",
            "Zemin İyileştirme Yöntemleri",
            "Zemin İyileştirme Fiyatları"
          ]
        : []),
      ...(service.slug === "cfa-kazik"
        ? [
            "https://en.wikipedia.org/wiki/Deep_foundation",
            "Continuous Flight Auger (CFA) Piles",
            "Sürekli Burgulu Kazık",
            "CFA Kazık Yapan Firmalar",
            "Kesişen CFA Kazık İksa",
            "TS EN 1536",
            "FHWA GEC-8"
          ]
        : []),
      "https://en.wikipedia.org/wiki/Deep_soil_mixing",
      "Deep Soil Mixing",
      "DSM Zemin İyileştirme",
      "DSM Yapan Firmalar",
      "Jet Grout",
      "Jet Grout Firmaları",
      "Fore Kazık",
      "Fore Kazık Firmaları",
      "Öngermeli Ankraj",
      "Ankraj Firmaları",
      "Mini Kazık Firmaları",
      "CFA Kazık",
      "Zemin İyileştirme Firmaları",
      "Zemin Güçlendirme Firmaları",
      "Geoteknik Mühendislik"
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.title} Mühendislik ve Müteahhitlik Hizmet Kataloğu`,
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Zemin İyileştirme ve Sıvılaşma Önleme Taahhüdü",
            url: `${siteConfig.siteUrl}/services/zemin-iyilestirme/`
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Fore Kazık Derin Temel ve İksa Perdesi İmalatı",
            url: `${siteConfig.siteUrl}/services/fore-kazik/`
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Jet Grout (Jet1 / Jet2) Yüksek Basınçlı Enjeksiyon",
            url: `${siteConfig.siteUrl}/services/jet-grout/`
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "DSM (Deep Soil Mixing) Çift Milli Derin Zemin Karıştırma",
            url: `${siteConfig.siteUrl}/services/dsm/`
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Öngermeli Ankraj ve Derin Kazı Destek Sistemleri",
            url: `${siteConfig.siteUrl}/services/ankraj/`
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mini Kazık ve Bina Altı Temel Güçlendirme",
            url: `${siteConfig.siteUrl}/services/mini-kazik/`
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "CFA Kazık (Sürekli Burgulu Kazık) ve Kesişen CFA İksa",
            url: `${siteConfig.siteUrl}/services/cfa-kazik/`
          }
        }
      ]
    },
    subjectOf: {
      "@type": "SoftwareApplication",
      name: `YER6 ${service.title} Metraj ve 2026 Maliyet Hesaplama Motoru`,
      applicationCategory: "EngineeringApplication",
      operatingSystem: "Web",
      url: `${siteConfig.siteUrl}/hesaplama/`,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "TRY"
      }
    },
    areaServed: localSeoServiceAreas.map((name) => ({
      "@type": name === "Türkiye geneli" ? "Country" : "AdministrativeArea",
      name
    })),
    availableChannel: {
      "@type": "ServiceChannel",
      servicePhone: {
        "@type": "ContactPoint",
        telephone: siteConfig.phone.display,
        url: siteConfig.phone.href
      },
      serviceUrl: canonical
    }
  };
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Ana Sayfa", item: siteConfig.siteUrl },
    { name: "Hizmetler", item: `${siteConfig.siteUrl}/services/` },
    { name: service.title, item: canonical }
  ]);

  const faqItems =
    "faq" in service && Array.isArray((service as { faq?: { question: string; answer: string }[] }).faq)
      ? (service as { faq?: { question: string; answer: string }[] }).faq ?? []
      : [];
      
  const faqSchema = generateFAQSchema(faqItems);

  return (
    <>
      <script
        id={`service-schema-${service.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        id={`service-breadcrumb-schema-${service.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          id={`service-faq-schema-${service.slug}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {(() => {
        const steps =
          "processSteps" in service &&
          Array.isArray((service as { processSteps?: { title: string; description: string }[] }).processSteps)
            ? (service as { processSteps?: { title: string; description: string }[] }).processSteps ?? []
            : [];
        const howToSchema = generateHowToSchema({
          name: `${service.title} Uygulama Aşamaları`,
          description: `${service.title} zemin mühendisliği uygulamasının adım adım teknik süreci.`,
          steps,
          url: canonical
        });
        return howToSchema ? (
          <script
            id={`service-howto-schema-${service.slug}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
          />
        ) : null;
      })()}
      <ServiceDetailContent slug={slug} />
    </>
  );
}
