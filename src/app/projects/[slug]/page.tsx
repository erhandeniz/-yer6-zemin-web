// SEMA NOTU: Bu sayfa statik export ile HTML olarak uretilir. next/script
// bileseni (<Script>) script etiketini tarayicida calistirmak icin tasarlanmistir
// ve uretilen HTML dosyasina YAZILMAZ. Googlebot HTML dosyasini okudugu icin
// <Script> ile yazilan schema.org kunyelerini hic gormez. Bu nedenle duz
// <script> kullanilir; layout.tsx ve knowledge/page.tsx zaten boyle calisiyor.
// <Script> bilesenine geri donulmemelidir.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/lib/content";
import { siteConfig } from "@/lib/siteConfig";
import { ProjectDetailContent } from "./ProjectDetailContent";

type Props = {
  params: Promise<{ slug: string }>;
};

type Project = (typeof projects)[number];

function getProjectImages(project: Project) {
  const imageAlt =
    "imageAlt" in project && typeof project.imageAlt === "string" ? project.imageAlt : project.title;
  const gallery =
    "gallery" in project ? (project.gallery as { src: string; alt: string }[]) : [];
  const uniqueImages = new Map<string, string>();

  [{ src: project.image, alt: imageAlt }, ...gallery].forEach(({ src, alt }) => {
    if (!uniqueImages.has(src)) uniqueImages.set(src, alt);
  });

  return Array.from(uniqueImages, ([src, alt]) => ({
    url: src.startsWith("http") ? src : `${siteConfig.siteUrl}${src}`,
    alt
  }));
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const canonical = `${siteConfig.siteUrl}/projects/${project.slug}/`;
  const title = "seoTitle" in project && typeof project.seoTitle === "string" ? project.seoTitle : `${project.title} Zemin Güçlendirme Projesi`;
  const description =
    "metaDescription" in project && typeof project.metaDescription === "string"
      ? project.metaDescription
      : `${project.summary} ${project.category} uygulaması, zemin güçlendirme ve kalite kontrol yaklaşımıyla sunulur.`;
  const images = getProjectImages(project);

  return {
    title,
    description,
    alternates: {
      canonical
    },
    openGraph: {
      siteName: "YER6 Geoteknik",
      title,
      description,
      url: canonical,
      type: "article",
      locale: "tr_TR",
      images
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.length > 0 ? [images[0].url] : undefined
    }
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const canonical = `${siteConfig.siteUrl}/projects/${project.slug}/`;
  const images = getProjectImages(project);
  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical
    },
    headline: `${project.title} - ${project.category} Zemin Güçlendirme Projesi`,
    description: project.summary,
    url: canonical,
    image: images.map(({ url, alt }, index) => ({
      "@type": "ImageObject",
      url,
      contentUrl: url,
      caption: alt,
      representativeOfPage: index === 0
    })),
    ...(/^\d{4}$/.test(project.year) ? { datePublished: `${project.year}-01-01T08:00:00+03:00` } : {}),
    dateModified: "2026-08-25T08:00:00+03:00",
    author: {
      "@type": "Organization",
      name: siteConfig.companyName,
      url: `${siteConfig.siteUrl}/`
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.companyName
    },
    about: {
      "@type": "Service",
      name: project.category,
      provider: { "@id": `${siteConfig.siteUrl}/#organization` }
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${siteConfig.siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Projeler", item: `${siteConfig.siteUrl}/projects/` },
      { "@type": "ListItem", position: 3, name: project.title, item: canonical }
    ]
  };

  // VideoObject şeması yalnızca sayfada GERÇEKTEN gömülü video varsa üretilir.
  const videoList: { videoId: string; title: string; caption?: string }[] =
    "videos" in project && Array.isArray(project.videos)
      ? project.videos
      : "video" in project && project.video
      ? [project.video as { videoId: string; title: string; caption?: string }]
      : [];

  const videoSchemas = videoList.map((v, idx) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${canonical}#video-${idx + 1}`,
    name: v.title,
    description: v.caption ?? project.summary,
    thumbnailUrl: [
      `https://i.ytimg.com/vi/${v.videoId}/maxresdefault.jpg`,
      `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`
    ],
    embedUrl: `https://www.youtube.com/embed/${v.videoId}`,
    contentUrl: `https://www.youtube.com/watch?v=${v.videoId}`,
    uploadDate: "2026-08-01T08:00:00+03:00",
    duration: "PT2M15S",
    inLanguage: "tr-TR",
    publisher: {
      "@type": "Organization",
      name: siteConfig.companyName,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.siteUrl}/icon.png`
      }
    },
    isPartOf: { "@id": canonical }
  }));

  return (
    <>
      <script
        id={`project-schema-${project.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      <script
        id={`project-breadcrumb-${project.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {videoSchemas.map((schema, idx) => (
        <script
          key={`project-video-${project.slug}-${idx}`}
          id={`project-video-${project.slug}-${idx}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ProjectDetailContent slug={slug} />
    </>
  );
}
