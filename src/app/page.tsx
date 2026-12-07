import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { HomeContent } from "./HomeContent";

const pageUrl = `${siteConfig.siteUrl}/`;
const homeTitle = "Zemin İyileştirme, Fore Kazık, Jet Grout ve DSM | YER6";
const homeDescription =
  "Zemin iyileştirme, zemin güçlendirme, jet grout, DSM ve fore kazıkta Türkiye geneli özmal makine parkı ve saha uygulaması. YER6 Geoteknik'ten teklif alın.";
const homeShareImage = `${siteConfig.siteUrl}/images/projects/aydin-incirliova/aydin-meydan-otopark-jet-grout-calisma.jpg`;

export const metadata: Metadata = {
  title: {
    absolute: homeTitle
  },
  description: homeDescription,
  alternates: {
    canonical: pageUrl,
    // Tek dilli (TR) site: tr-TR öz-referans + yalnızca ana sayfada x-default.
    languages: { "tr-TR": pageUrl, "x-default": pageUrl }
  },
  openGraph: {
    // ZORUNLU: Next.js, sayfa kendi openGraph bloğunu tanımladığında layout'taki
    // bloğu birleştirmez, tamamen değiştirir. siteName burada tekrar yazılmazsa
    // ana sayfada og:site_name HİÇ üretilmez ve Google site adını alan adından
    // (yer6zemin.com.tr) türetir. Bu satır silinmemelidir.
    siteName: "YER6 Geoteknik",
    title: homeTitle,
    description: homeDescription,
    url: pageUrl,
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: homeShareImage,
        width: 1600,
        height: 1200,
        alt: "YER6 Geoteknik Aydın İncirliova şantiyesinde jet grout zemin iyileştirme uygulaması"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: [homeShareImage]
  }
};

const homeWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${pageUrl}#webpage`,
  url: pageUrl,
  name: homeTitle,
  description: homeDescription,
  inLanguage: "tr-TR",
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: homeShareImage,
    width: 1600,
    height: 1200,
    caption: "YER6 Geoteknik Aydın İncirliova şantiyesinde jet grout zemin iyileştirme uygulaması"
  },
  isPartOf: { "@id": `${siteConfig.siteUrl}/#website` },
  publisher: { "@id": `${siteConfig.siteUrl}/#organization` },
  about: {
    "@type": "Thing",
    name: "Zemin İyileştirme",
    alternateName: ["Zemin İyileştirme Yöntemleri", "Zemin Güçlendirme", "Ground Improvement"],
    sameAs: [
      "https://tr.wikipedia.org/wiki/Zemin_iyile%C5%9Ftirme",
      "https://en.wikipedia.org/wiki/Ground_improvement"
    ]
  },
  significantLink: [
    `${siteConfig.siteUrl}/services/zemin-iyilestirme/`,
    `${siteConfig.siteUrl}/knowledge/zemin-iyilestirme-yontemleri/`,
    `${siteConfig.siteUrl}/services/fore-kazik/`,
    `${siteConfig.siteUrl}/services/jet-grout/`,
    `${siteConfig.siteUrl}/services/dsm/`
  ]
};

export default function HomePage() {
  return (
    <>
      <script
        id="home-webpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeWebPageSchema) }}
      />
      <HomeContent />
    </>
  );
}
