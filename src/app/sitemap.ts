import type { MetadataRoute } from "next";
import { projects, allServices } from "@/lib/content";
import { orderedCityPages, featuredCitySlugs } from "@/lib/cityContent";
import { siteConfig } from "@/lib/siteConfig";
import { publishedKnowledgeArticles } from "@/data/knowledge";
import { CALCULATOR_TOOLS } from "@/lib/calculators";

const baseUrl = siteConfig.siteUrl;
const contentReviewDate = new Date("2026-11-08T00:00:00+03:00");
const homeReviewDate = new Date("2026-11-26T00:00:00+03:00");
const serviceReviewDates: Partial<Record<string, Date>> = {
  "zemin-iyilestirme": new Date("2026-11-26T00:00:00+03:00"),
  "fore-kazik": new Date("2026-11-26T00:00:00+03:00"),
  "cfa-kazik": new Date("2026-11-27T00:00:00+03:00"),
  "jet-grout": new Date("2026-11-26T00:00:00+03:00"),
  dsm: new Date("2026-11-26T00:00:00+03:00"),
  ankraj: new Date("2026-11-26T00:00:00+03:00"),
  "mini-kazik": new Date("2026-11-26T00:00:00+03:00")
};
const calculatorReviewDates: Partial<Record<string, Date>> = {
  "cfa-kazik-maliyet-hesaplama": new Date("2026-11-27T00:00:00+03:00")
};
export const dynamic = "force-static";

// next.config.mjs -> trailingSlash: true olduğu için tüm sayfalar ".../slug/" olarak
// servis ediliyor. Sitemap URL'leri de sondaki "/" ile üretilmeli; aksi halde her URL
// 308 ile slash'lı sürüme yönlenir ve Search Console "Sayfa yönlendirme içeriyor" verir.
const withTrailingSlash = (path: string) => {
  const url = `${baseUrl}${path}`;
  return url.endsWith("/") ? url : `${url}/`;
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "about", "services", "projects", "equipment-fleet", "kalite-kontrol-saha-testleri", "technology", "knowledge", "knowledge/deprem", "hesaplama", "blog", "contact", "sehirler", "gizlilik", "kullanim-sartlari"];
  return [
    ...staticRoutes.map((route) => ({
      url: withTrailingSlash(`/${route}`),
      lastModified: route === "" ? homeReviewDate : contentReviewDate,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8
    })),
    ...allServices
      .filter((service) => service.slug !== "deep-soil-mixing")
      .map((service) => ({
        url: withTrailingSlash(`/services/${service.slug}`),
        lastModified: serviceReviewDates[service.slug] ?? contentReviewDate,
        changeFrequency: "weekly" as const,
        priority: 1.0
      })),
    ...projects.map((project) => ({
      url: withTrailingSlash(`/projects/${project.slug}`),
      lastModified: contentReviewDate,
      changeFrequency: "monthly" as const,
      priority: 0.85
    })),
    ...orderedCityPages.map((page) => ({
      url: withTrailingSlash(`/sehirler/${page.slug}`),
      lastModified: contentReviewDate,
      changeFrequency: "monthly" as const,
      // Öncelikli iller daima önde ve daha yüksek öncelikle listelenir.
      priority: featuredCitySlugs.includes(page.slug) ? 0.9 : 0.7
    })),
    ...CALCULATOR_TOOLS.map((tool) => ({
      url: withTrailingSlash(`/hesaplama/${tool.slug}`),
      lastModified: calculatorReviewDates[tool.slug] ?? contentReviewDate,
      changeFrequency: "weekly" as const,
      priority: 0.9
    })),
    ...publishedKnowledgeArticles
      .filter((article) => article.slug !== "yer-alti-zemin-iyilestirme")
      .map((article) => ({
        url: withTrailingSlash(`/knowledge/${article.slug}`),
        lastModified: new Date(`${article.updatedAt}T00:00:00+03:00`),
        changeFrequency: "weekly" as const,
        priority: 0.85
      }))
  ];
}

