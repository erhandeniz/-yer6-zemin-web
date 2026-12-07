// SEMA NOTU: Bu sayfa statik export ile HTML olarak uretilir. next/script
// bileseni (<Script>) script etiketini tarayicida calistirmak icin tasarlanmistir
// ve uretilen HTML dosyasina YAZILMAZ. Googlebot HTML dosyasini okudugu icin
// <Script> ile yazilan schema.org kunyelerini hic gormez. Bu nedenle duz
// <script> kullanilir; layout.tsx ve knowledge/page.tsx zaten boyle calisiyor.
// <Script> bilesenine geri donulmemelidir.
import type { Metadata } from "next";
import { TechnologyContent } from "./TechnologyContent";
import { siteConfig } from "@/lib/siteConfig";

const pageUrl = `${siteConfig.siteUrl}/technology/`;
const shareImage = `${siteConfig.siteUrl}/images/equipment/soilmec-5t-400j-pump.jpg`;

export const metadata: Metadata = {
  title: "Zemin İyileştirme Teknolojileri",
  description: "Dijital saha takibiyle ölçülebilir geoteknik kalite. YER6'nın projelerde kullandığı zemin modeli, makine otomasyonu ve tasarım teknolojileri.",
  alternates: {
    canonical: pageUrl
  },
  openGraph: {
    siteName: "YER6 Geoteknik",
    title: "Zemin İyileştirme Teknolojileri | YER6",
    description: "Dijital saha takibiyle ölçülebilir geoteknik kalite. YER6'nın projelerde kullandığı zemin modeli, makine otomasyonu ve tasarım teknolojileri.",
    url: pageUrl,
    type: "website",
    locale: "tr_TR",
    images: [{ url: shareImage, width: 1448, height: 1086, alt: "YER6 Geoteknik dijital saha takibi ve Soilmec 5T-400J pompa teknolojisi" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Zemin İyileştirme Teknolojileri | YER6",
    description: "Dijital saha takibiyle ölçülebilir geoteknik kalite. YER6'nın projelerde kullandığı zemin modeli, makine otomasyonu ve tasarım teknolojileri.",
    images: [shareImage]
  }
};

export default function TechnologyPage() {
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
        name: "Teknoloji",
        item: pageUrl
      }
    ]
  };

  return (
    <>
      <script
        id="technology-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <TechnologyContent />
    </>
  );
}
