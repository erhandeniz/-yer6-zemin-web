// SEMA NOTU: Bu sayfa statik export ile HTML olarak uretilir. next/script
// bileseni (<Script>) script etiketini tarayicida calistirmak icin tasarlanmistir
// ve uretilen HTML dosyasina YAZILMAZ. Googlebot HTML dosyasini okudugu icin
// <Script> ile yazilan schema.org kunyelerini hic gormez. Bu nedenle duz
// <script> kullanilir; layout.tsx ve knowledge/page.tsx zaten boyle calisiyor.
// <Script> bilesenine geri donulmemelidir.
import type { Metadata } from "next";
import { ContactContent } from "./ContactContent";
import { siteConfig } from "@/lib/siteConfig";

const pageUrl = `${siteConfig.siteUrl}/contact/`;
const shareImage = `${siteConfig.siteUrl}/images/projects/aydin-incirliova/aydin-meydan-otopark-jet-grout-calisma.jpg`;

export const metadata: Metadata = {
  title: "Zemin Güçlendirme Teklif ve İletişim",
  description: "Projeniz için teknik ön değerlendirme ve hızlı keşif talebi oluşturun. Ankara merkezli geoteknik uzmanlarımızla zemin problemlerinize çözüm bulalım.",
  alternates: {
    canonical: pageUrl
  },
  openGraph: {
    siteName: "YER6 Geoteknik",
    title: "Zemin Güçlendirme Teklif ve İletişim | YER6",
    description: "Projeniz için teknik ön değerlendirme ve hızlı keşif talebi oluşturun. Ankara merkezli geoteknik uzmanlarımızla zemin problemlerinize çözüm bulalım.",
    url: pageUrl,
    type: "website",
    locale: "tr_TR",
    images: [{ url: shareImage, width: 1600, height: 1200, alt: "YER6 Geoteknik teklif ve iletişim" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Zemin Güçlendirme Teklif ve İletişim | YER6",
    description: "Projeniz için teknik ön değerlendirme ve hızlı keşif talebi oluşturun. Ankara merkezli geoteknik uzmanlarımızla zemin problemlerinize çözüm bulalım.",
    images: [shareImage]
  }
};

export default function ContactPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: `${siteConfig.siteUrl}/`
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "İletişim",
        item: pageUrl
      }
    ]
  };

  return (
    <>
      <script
        id="contact-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContactContent />
    </>
  );
}
