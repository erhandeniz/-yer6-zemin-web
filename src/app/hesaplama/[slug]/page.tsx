import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalculatorTool } from "@/components/CalculatorTool";
import { GeotechAiEngineer } from "@/components/GeotechAiEngineer";
import { CALCULATOR_TOOLS, getCalculatorTool, getCalculatorPaths } from "@/lib/calculators";
import { getServiceBySlug } from "@/lib/content";
import { publishedKnowledgeArticles } from "@/data/knowledge";
import { siteConfig } from "@/lib/siteConfig";

export function generateStaticParams() {
  return getCalculatorPaths();
}

function getCalculatorShareImage(slug: string): { url: string; width: number; height: number } {
  if (slug.includes("fore-kazik") || slug.includes("cfa-kazik")) {
    return { url: `${siteConfig.siteUrl}/images/equipment/bauer-bg-45.jpg`, width: 1600, height: 1200 };
  }
  if (slug.includes("dsm")) {
    return {
      url: `${siteConfig.siteUrl}/images/projects/bursa-yunuseli-nida-evleri/bursa-yunuseli-nida-evleri-jet-grout-hero.webp`,
      width: 1320,
      height: 742
    };
  }
  if (slug.includes("ankraj") || slug.includes("palplans")) {
    return { url: `${siteConfig.siteUrl}/images/projects/ankara-rayli-sistem-iksa.jpg`, width: 1086, height: 1448 };
  }
  if (slug.includes("mini-kazik")) {
    return { url: `${siteConfig.siteUrl}/images/equipment/casagrande-c6-xp-2.jpg`, width: 843, height: 1500 };
  }
  return {
    url: `${siteConfig.siteUrl}/images/projects/aydin-incirliova/aydin-meydan-otopark-jet-grout-calisma.jpg`,
    width: 1600,
    height: 1200
  };
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getCalculatorTool(slug);
  if (!tool) return {};
  const url = `${siteConfig.siteUrl}/hesaplama/${tool.slug}/`;
  const shareImg = getCalculatorShareImage(tool.slug);
  return {
    title: { absolute: tool.seoTitle },
    description: tool.metaDescription,
    keywords: tool.keywords,
    // Parametreli URL'ler (?cap=80&boy=18) ayrı sayfa sayılmasın:
    alternates: { canonical: url, languages: { "tr-TR": url } },
    openGraph: {
      siteName: "YER6 Geoteknik",
      title: tool.seoTitle,
      description: tool.metaDescription,
      url,
      type: "website",
      locale: "tr_TR",
      images: [{ url: shareImg.url, width: shareImg.width, height: shareImg.height, alt: `${tool.h1} — YER6 Geoteknik` }]
    },
    twitter: {
      card: "summary_large_image",
      title: tool.seoTitle,
      description: tool.metaDescription,
      images: [shareImg.url]
    }
  };
}

const LAST_UPDATED = "2026-09-25";

export default async function CalculatorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getCalculatorTool(slug);
  if (!tool) notFound();

  const url = `${siteConfig.siteUrl}/hesaplama/${tool.slug}/`;
  const services = tool.relatedServices
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<ReturnType<typeof getServiceBySlug>> => Boolean(s));
  const articles = tool.relatedArticles
    .map((a) => publishedKnowledgeArticles.find((article) => article.slug === a))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const otherTools = CALCULATOR_TOOLS.filter((t) => t.slug !== tool.slug);

  // WebApplication şeması — araç gerçekten sayfada çalışıyor ve ücretsiz.
  // Sahte puan/yorum EKLENMEZ.
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#app`,
    name: tool.h1,
    url,
    description: tool.metaDescription,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    browserRequirements: "JavaScript gerektirir",
    inLanguage: "tr-TR",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
    publisher: { "@id": `${siteConfig.siteUrl}/#organization` },
    dateModified: LAST_UPDATED
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${siteConfig.siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Hesaplama Araçları", item: `${siteConfig.siteUrl}/hesaplama/` },
      { "@type": "ListItem", position: 3, name: tool.h1, item: url }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: tool.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer }
    }))
  };

  return (
    <>
      <script
        id={`calc-app-${tool.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <script
        id={`calc-breadcrumb-${tool.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        id={`calc-faq-${tool.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main>
        {/* Başlık + doğrudan cevap — araç hemen altında, kaydırmadan erişilir */}
        <section className="relative overflow-hidden px-5 pb-10 pt-40">
          <div className="absolute inset-0 technical-mesh opacity-80" />
          <div className="relative mx-auto max-w-7xl">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-14 bg-gold-300 gold-line" />
              <Link
                href="/hesaplama/"
                className="text-xs font-semibold uppercase tracking-[0.36em] text-gold-200 hover:text-gold-100"
              >
                Hesaplama Araçları
              </Link>
            </div>
            <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
              {tool.h1}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/64">{tool.directAnswer}</p>
          </div>
        </section>

        {/* ARAÇ — sayfanın en üstünde, fold içinde */}
        <section className="px-5 pb-14">
          <div className="mx-auto max-w-7xl">
            <CalculatorTool tool={tool} />

            <div className="mt-8">
              <GeotechAiEngineer />
            </div>

            {/* Birincil Teknik Kılavuz & Saha Analiz Köprüsü (Topic Cluster) */}
            {articles.length > 0 && (
              <div className="mt-8 rounded-2xl border border-gold-300/30 bg-gold-400/[0.05] p-5 sm:p-6 transition hover:border-gold-300/50">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-400/20 text-gold-300 text-lg">
                      📖
                    </span>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                        Detaylı Geoteknik Şantiye Analizi
                      </span>
                      <h3 className="mt-0.5 text-base font-bold text-white sm:text-lg">
                        {articles[0].title}
                      </h3>
                      <p className="mt-1 text-xs text-white/60">
                        {tool.h1} hesaplamasının saha imalat aşamaları, birim analizleri, zemin parametreleri ve sözleşme detayları için kapsamlı teknik rehberimizi veya doğrudan{" "}
                        <Link
                          href="/services/zemin-iyilestirme/"
                          className="font-semibold text-gold-200 underline decoration-gold-300/40 underline-offset-4 hover:text-gold-100"
                        >
                          Zemin İyileştirme Yöntemleri ve Saha Uygulamaları
                        </Link>{" "}
                        merkezimizi inceleyin.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Link
                      href="/services/zemin-iyilestirme/"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white/85 transition hover:border-gold-300/40 hover:text-white"
                    >
                      <span>Zemin İyileştirme Merkezi</span>
                      <span>→</span>
                    </Link>
                    <Link
                      href={`/knowledge/${articles[0].slug}/`}
                      className="inline-flex items-center gap-2 rounded-xl border border-gold-300/40 bg-gold-300/20 px-5 py-2.5 text-xs font-semibold text-gold-200 transition hover:bg-gold-300/30"
                    >
                      <span>Maliyet Rehberini Oku</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Hesaplama mantığı */}
        <section className="px-5 pb-14">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
            <article className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
              <h2 className="text-2xl font-semibold text-white">Hesaplama nasıl yapılıyor?</h2>
              <ul className="mt-5 space-y-3">
                {tool.methodology.map((step) => (
                  <li key={step} className="flex gap-3 text-sm leading-7 text-white/62">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-300" />
                    {step}
                  </li>
                ))}
              </ul>
            </article>
            <article className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
              <h2 className="text-2xl font-semibold text-white">Maliyeti değiştiren faktörler</h2>
              <ul className="mt-5 space-y-3">
                {tool.costFactors.map((factor) => (
                  <li key={factor} className="flex gap-3 text-sm leading-7 text-white/62">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-300" />
                    {factor}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        {/* Aracın kapsamadıkları — dürüstlük bölümü */}
        <section className="px-5 pb-14">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
            <h2 className="text-2xl font-semibold text-white">Bu araç neyi hesaplamaz?</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-white/55">
              Aşağıdaki konular mühendislik hesabı ve saha verisi gerektirir; ön değerlendirme
              aracının kapsamı dışındadır.
            </p>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {tool.limitations.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-white/62">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-white/25" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SSS */}
        <section className="px-5 pb-14">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
            <h2 className="text-3xl font-semibold text-white">Sık Sorulan Sorular</h2>
            <div className="mt-6 space-y-6">
              {tool.faq.map((item) => (
                <div key={item.question}>
                  <h3 className="text-lg font-semibold text-white/88">{item.question}</h3>
                  <p className="mt-2 text-sm leading-7 text-white/62">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* İç link kümesi: hizmet → teknik bilgi → diğer araçlar → teklif */}
        <section className="px-5 pb-24">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
            <div className="grid gap-8 md:grid-cols-3">
              <div>
                <h2 className="text-xs uppercase tracking-[0.3em] text-gold-200">İlgili Hizmetler</h2>
                <div className="mt-4 flex flex-col gap-2">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}/`}
                      className="text-sm text-white/70 transition hover:text-white"
                    >
                      → {service.title}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="text-xs uppercase tracking-[0.3em] text-gold-200">Teknik Rehberler</h2>
                <div className="mt-4 flex flex-col gap-2">
                  {articles.map((article) => (
                    <Link
                      key={article.slug}
                      href={`/knowledge/${article.slug}/`}
                      className="text-sm text-white/70 transition hover:text-white"
                    >
                      → {article.title}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="text-xs uppercase tracking-[0.3em] text-gold-200">Diğer Araçlar</h2>
                <div className="mt-4 flex flex-col gap-2">
                  {otherTools.map((other) => (
                    <Link
                      key={other.slug}
                      href={`/hesaplama/${other.slug}/`}
                      className="text-sm text-white/70 transition hover:text-white"
                    >
                      → {other.h1}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-6">
              <Link
                href="/contact/"
                className="rounded-full bg-gold-300 px-5 py-2.5 text-sm font-semibold text-obsidian transition hover:bg-gold-200"
              >
                Projeniz için teklif alın
              </Link>
              <span className="text-xs text-white/40">
                Referans Kur: 1 USD = 48,91 ₺ (TCMB / Serbest Piyasa) · 2026 Q3/Q4 Revizyonu · Son Güncelleme: {LAST_UPDATED}
              </span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
