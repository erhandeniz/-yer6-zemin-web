import type { Metadata } from "next";
import { BlogContent } from "./BlogContent";
import { siteConfig } from "@/lib/siteConfig";

const pageUrl = `${siteConfig.siteUrl}/blog/`;

// /blog/ = GÜNCEL yazılar, saha içgörüleri ve şirket yayınları.
// (/knowledge/ = yapılandırılmış kalıcı teknik rehberler — niyetler ayrışıktır.)
const pageTitle = "Zemin Güçlendirme Blogu | YER6";
const pageDescription =
  "Jet grout, DSM, fore kazık, zemin iyileştirme, iksa ve kalite kontrol uygulamalarına yönelik güncel teknik yazılar ve saha rehberleri.";
const shareImage = `${siteConfig.siteUrl}/images/projects/aydin-incirliova/aydin-meydan-otopark-jet-grout-calisma.jpg`;

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
    languages: { "tr-TR": pageUrl }
  },
  openGraph: {
    siteName: "YER6 Geoteknik",
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    type: "website",
    locale: "tr_TR",
    images: [{ url: shareImage, width: 1600, height: 1200, alt: "YER6 Geoteknik saha blogu ve teknik makaleler" }]
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [shareImage]
  }
};

export default function BlogPage() {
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
        name: "Blog",
        item: pageUrl
      }
    ]
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#collectionpage`,
    name: pageTitle,
    description: pageDescription,
    url: pageUrl,
    inLanguage: "tr-TR",
    isPartOf: { "@id": `${siteConfig.siteUrl}/#website` },
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` }
  };

  return (
    <>
      <script
        id="blog-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...breadcrumbSchema, "@id": `${pageUrl}#breadcrumb` }) }}
      />
      <script
        id="blog-collection-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <BlogContent />
    </>
  );
}
