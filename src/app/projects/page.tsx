import type { Metadata } from "next";
import { ProjectsContent } from "./ProjectsContent";
import { siteConfig } from "@/lib/siteConfig";

const pageUrl = `${siteConfig.siteUrl}/projects/`;
const shareImage = `${siteConfig.siteUrl}/images/projects/aydin-incirliova/aydin-meydan-otopark-jet-grout-calisma.jpg`;

export const metadata: Metadata = {
  title: "Zemin Güçlendirme Projeleri",
  description: "Jet grout, DSM zemin iyileştirme, fore kazık, iksa ve temel güçlendirme projelerinde YER6 saha uygulama örnekleri.",
  alternates: {
    canonical: pageUrl
  },
  openGraph: {
    siteName: "YER6 Geoteknik",
    title: "Zemin Güçlendirme Projeleri | YER6",
    description: "Jet grout, DSM zemin iyileştirme, fore kazık, iksa ve temel güçlendirme projelerinde YER6 saha uygulama örnekleri.",
    url: pageUrl,
    type: "website",
    locale: "tr_TR",
    images: [{ url: shareImage, width: 1600, height: 1200, alt: "YER6 Geoteknik tamamlanmış zemin güçlendirme projeleri" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Zemin Güçlendirme Projeleri | YER6",
    description: "Jet grout, DSM zemin iyileştirme, fore kazık, iksa ve temel güçlendirme projelerinde YER6 saha uygulama örnekleri.",
    images: [shareImage]
  }
};

export default function ProjectsPage() {
  return <ProjectsContent />;
}
