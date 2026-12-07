// SEMA NOTU: Bu sayfa statik export ile HTML olarak uretilir. next/script
// bileseni (<Script>) script etiketini tarayicida calistirmak icin tasarlanmistir
// ve uretilen HTML dosyasina YAZILMAZ. Googlebot HTML dosyasini okudugu icin
// <Script> ile yazilan schema.org kunyelerini hic gormez. Bu nedenle duz
// <script> kullanilir; layout.tsx ve knowledge/page.tsx zaten boyle calisiyor.
// <Script> bilesenine geri donulmemelidir.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { KnowledgeArticle } from "@/types/knowledge";
import { publishedKnowledgeArticles, getKnowledgeArticleBySlug } from "@/data/knowledge";
import { siteConfig } from "@/lib/siteConfig";
import { generateArticleSchema, generateFAQSchema, generateBreadcrumbSchema } from "@/lib/seo";
import { KnowledgeArticleContent } from "./KnowledgeArticleContent";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return publishedKnowledgeArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getKnowledgeArticleBySlug(slug);
  if (!article) {
    notFound();
  }
  return buildMetadata(article);
}

type ArticleMediaConfig = {
  ogImage: string;
  width: number;
  height: number;
  alt: string;
  schemaImages: string[];
};

function getArticleMedia(article: KnowledgeArticle): ArticleMediaConfig {
  const s = article.slug;
  const aydinCalisma = `${siteConfig.siteUrl}/images/projects/aydin-incirliova/aydin-meydan-otopark-jet-grout-calisma.jpg`;
  const aydinTest = `${siteConfig.siteUrl}/images/projects/aydin-incirliova/aydin-meydan-otopark-test-alma.jpg`;
  const aydinKolon = `${siteConfig.siteUrl}/images/projects/aydin-incirliova/aydin-meydan-otopark-aciga-cikarilan-kolon.jpg`;
  const bursaJet = `${siteConfig.siteUrl}/images/projects/bursa-yunuseli-nida-evleri/bursa-yunuseli-nida-evleri-jet-grout-hero.webp`;
  const bauer45 = `${siteConfig.siteUrl}/images/equipment/bauer-bg-45.jpg`;
  const bauer28 = `${siteConfig.siteUrl}/images/equipment/bauer-bg-28.jpg`;
  const xcmg220 = `${siteConfig.siteUrl}/images/equipment/xcmg-xr220d.jpg`;
  const ankaraIksa = `${siteConfig.siteUrl}/images/projects/ankara-rayli-sistem-iksa.jpg`;
  const casagrande = `${siteConfig.siteUrl}/images/equipment/casagrande-c6-xp-2.jpg`;

  if (s === "zemin-iyilestirme-yontemleri") {
    return {
      ogImage: aydinCalisma,
      width: 1600,
      height: 1200,
      alt: "YER6 Geoteknik Aydın İncirliova şantiyesinde jet grout zemin iyileştirme uygulaması",
      schemaImages: [aydinCalisma, aydinKolon, bursaJet, bauer45]
    };
  }

  if (s === "fore-kazik-maliyeti") {
    return {
      ogImage: bauer45,
      width: 1600,
      height: 1200,
      alt: "YER6 Geoteknik Bauer BG 45 fore kazık delgi makinesi şantiye uygulaması",
      schemaImages: [bauer45, bauer28, xcmg220, ankaraIksa]
    };
  }

  if (s.includes("fore-kazik") || s.includes("cfa-kazik") || s.includes("kazik-yukleme")) {
    return {
      ogImage: bauer45,
      width: 1600,
      height: 1200,
      alt: `${article.title} — YER6 Geoteknik Bauer BG 45 fore kazık uygulaması`,
      schemaImages: [bauer45, bauer28]
    };
  }

  if (s.includes("dsm") || s.includes("deep-soil")) {
    return {
      ogImage: bursaJet,
      width: 1320,
      height: 742,
      alt: `${article.title} — YER6 Geoteknik Bursa şantiyesi zemin iyileştirme santrali`,
      schemaImages: [bursaJet, aydinCalisma]
    };
  }

  if (
    s.includes("ankraj") ||
    s.includes("iksa") ||
    s.includes("kazi-destek") ||
    s.includes("diafram") ||
    s.includes("diyafram") ||
    s.includes("palplans") ||
    s.includes("zemin-civisi") ||
    s.includes("puskurtme")
  ) {
    return {
      ogImage: ankaraIksa,
      width: 1086,
      height: 1448,
      alt: `${article.title} — YER6 Geoteknik Ankara derin kazı ankrajlı iksa perdesi`,
      schemaImages: [ankaraIksa, bauer45]
    };
  }

  if (s.includes("mini-kazik")) {
    return {
      ogImage: casagrande,
      width: 843,
      height: 1500,
      alt: `${article.title} — YER6 Geoteknik Casagrande C6 XP-2 mini kazık ve ankraj makinesi`,
      schemaImages: [casagrande, aydinCalisma]
    };
  }

  if (s.includes("jet-grout")) {
    return {
      ogImage: aydinCalisma,
      width: 1600,
      height: 1200,
      alt: `${article.title} — YER6 Geoteknik Aydın İncirliova jet grout şantiyesi`,
      schemaImages: [aydinCalisma, aydinTest, aydinKolon]
    };
  }

  return {
    ogImage: aydinCalisma,
    width: 1600,
    height: 1200,
    alt: `${article.title} — YER6 Geoteknik saha uygulaması`,
    schemaImages: [aydinCalisma, bursaJet]
  };
}

function buildMetadata(article: KnowledgeArticle): Metadata {
  const canonical =
    article.slug === "yer-alti-zemin-iyilestirme"
      ? `${siteConfig.siteUrl}/knowledge/zemin-iyilestirme-yontemleri/`
      : `${siteConfig.siteUrl}/knowledge/${article.slug}/`;
  const media = getArticleMedia(article);
  return {
    title: {
      absolute: article.seoTitle
    },
    description: article.description,
    keywords: article.keywords,
    alternates: {
      canonical,
      languages: { "tr-TR": canonical }
    },
    openGraph: {
      siteName: "YER6 Geoteknik",
      title: article.seoTitle,
      description: article.description,
      url: canonical,
      type: "article",
      locale: "tr_TR",
      publishedTime: `${article.publishedAt}T00:00:00+03:00`,
      modifiedTime: `${article.updatedAt}T00:00:00+03:00`,
      authors: [siteConfig.companyName],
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
      title: article.seoTitle,
      description: article.description,
      images: [media.ogImage]
    }
  };
}

export default async function KnowledgeArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getKnowledgeArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const canonical =
    article.slug === "yer-alti-zemin-iyilestirme"
      ? `${siteConfig.siteUrl}/knowledge/zemin-iyilestirme-yontemleri/`
      : `${siteConfig.siteUrl}/knowledge/${article.slug}/`;
  const media = getArticleMedia(article);
  const articleSchema = {
    ...generateArticleSchema({
      headline: article.title,
      description: article.description,
      image: media.schemaImages,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      articleSection: article.category,
      keywords: article.keywords,
      url: canonical
    }),
    ...(article.slug === "zemin-iyilestirme-yontemleri"
      ? {
          about: {
            "@type": "Thing",
            name: "Zemin İyileştirme",
            alternateName: ["Zemin İyileştirme Yöntemleri", "Ground Improvement"],
            sameAs: [
              "https://tr.wikipedia.org/wiki/Zemin_iyile%C5%9Ftirme",
              "https://en.wikipedia.org/wiki/Ground_improvement"
            ]
          },
          mentions: [
            { "@type": "Thing", name: "Jet Grout", url: `${siteConfig.siteUrl}/services/jet-grout/` },
            {
              "@type": "Thing",
              name: "Deep Soil Mixing (DSM)",
              sameAs: "https://en.wikipedia.org/wiki/Deep_soil_mixing",
              url: `${siteConfig.siteUrl}/services/dsm/`
            },
            { "@type": "Thing", name: "Taş Kolon", url: `${siteConfig.siteUrl}/services/tas-kolon/` },
            { "@type": "Thing", name: "Fore Kazık", url: `${siteConfig.siteUrl}/services/fore-kazik/` },
            {
              "@type": "Thing",
              name: "Zemin Sıvılaşması",
              sameAs: "https://tr.wikipedia.org/wiki/Zemin_s%C4%B1v%C4%B1la%C5%9Fmas%C4%B1"
            }
          ]
        }
      : {})
  };

  const faqSchema = generateFAQSchema(article.faq);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Ana Sayfa", item: siteConfig.siteUrl },
    { name: "Bilgi Merkezi", item: `${siteConfig.siteUrl}/knowledge/` },
    { name: article.title, item: canonical }
  ]);

  return (
    <>
      <script
        id={`article-schema-${article.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        id={`article-breadcrumb-schema-${article.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema ? (
        <script
          id={`article-faq-schema-${article.slug}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
      <KnowledgeArticleContent article={article} />
    </>
  );
}
