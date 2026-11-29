// SEMA NOTU: Bu sayfa statik export ile HTML olarak uretilir. next/script
// bileseni (<Script>) script etiketini tarayicida calistirmak icin tasarlanmistir
// ve uretilen HTML dosyasina YAZILMAZ. Googlebot HTML dosyasini okudugu icin
// <Script> ile yazilan schema.org kunyelerini hic gormez. Bu nedenle duz
// <script> kullanilir; layout.tsx ve knowledge/page.tsx zaten boyle calisiyor.
// <Script> bilesenine geri donulmemelidir.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { getCityPageBySlug, getCityPaths, featuredCityPages } from "@/lib/cityContent";
import { allServices } from "@/lib/content";
import { siteConfig } from "@/lib/siteConfig";
import { publishedKnowledgeArticles } from "@/data/knowledge";
import { parseMarkdownLinks } from "@/components/LinkParser";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getCityPaths();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cityPage = getCityPageBySlug(slug);
  if (!cityPage) {
    notFound();
  }

  const pageUrl = `${siteConfig.siteUrl}/sehirler/${cityPage.slug}/`;

  return {
    // Şehir/ilçe başlıkları kendi içinde zaten şehir adını, "zemin güçlendirme"
    // ifadesini ve yöntem kelimelerini taşıyor (medyan 57 karakter). Şablon
    // kuyruğu eklendiğinde 100+ karaktere çıkıyor ve Google başlığı ya kesiyor
    // ya da kendisi yeniden yazıyordu. absolute ile başlık olduğu gibi çıkar.
    // Marka, arama sonucunda WebSite şemasından site adı olarak zaten görünür.
    title: { absolute: cityPage.title },
    description: cityPage.description,
    alternates: {
      canonical: pageUrl,
      languages: { "tr-TR": pageUrl }
    },
    openGraph: {
      title: `${cityPage.title} | YER6`,
      description: cityPage.description,
      url: pageUrl,
      type: "website",
      locale: "tr_TR"
    },
    // Şehir sayfaları kök layout'un genel Twitter başlığını devralıyordu;
    // paylaşımda ve bazı tarayıcı önizlemelerinde şehir/hizmet kaybolmasın.
    twitter: {
      card: "summary_large_image",
      title: `${cityPage.title} | YER6`,
      description: cityPage.description
    }
  };
}

const CITY_SIDEBAR_SERVICE_LABELS: Record<string, string> = {
  "zemin-iyilestirme": "Zemin İyileştirme Firmaları & Yöntemleri",
  "zemin-guclendirme": "Zemin Güçlendirme Firmaları & Uygulamaları",
  "fore-kazik": "Fore Kazık Firmaları & Derin Temel",
  "jet-grout": "Jet Grout Firmaları & Jet Beton",
  dsm: "DSM Yapan Firmalar (Deep Soil Mixing)",
  ankraj: "Öngermeli Ankraj Firmaları & İksa",
  "mini-kazik": "Mini Kazık Firmaları & Temel Güçlendirme",
  "iksa-sistemleri": "İksa Sistemleri & Derin Kazı Firmaları",
  "tas-kolon": "Taş Kolon Firmaları & Vibroflota",
  "diafram-duvar": "Diyafram Duvar Firmaları & Su Perdesi",
  "zemin-civisi": "Zemin Çivisi (Soil Nailing) Firmaları",
  "puskurtme-beton": "Püskürtme Beton (Shotcrete) Firmaları",
  "cfa-kazik": "CFA Kazık Firmaları & Sürekli Burgu",
  palplans: "Palplanş Firmaları & Çelik İksa Perdesi",
  "bina-alti-jet-grout": "Bina Altı Jet Grout & Temel Güçlendirme",
  "kazik-yukleme-testleri": "Kazık Yükleme & PIT Bütünlük Testi",
  "zemin-etudu": "Zemin Etüdü & Geoteknik Rapor",
  "geoteknik-danismanlik": "Geoteknik Danışmanlık & Proje Tasarımı"
};

export default async function CityPage({ params }: Props) {
  const { slug } = await params;
  const cityPage = getCityPageBySlug(slug);
  if (!cityPage) {
    notFound();
  }

  const pageUrl = `${siteConfig.siteUrl}/sehirler/${cityPage.slug}/`;
  const coreContractorSlugs = ["zemin-iyilestirme", "fore-kazik", "cfa-kazik", "jet-grout", "dsm", "ankraj", "mini-kazik"];
  const allServiceSlugs = Array.from(new Set([...coreContractorSlugs, ...cityPage.serviceSlugs]));
  const linkedServices = allServiceSlugs
    .map((serviceSlug) => allServices.find((service) => service.slug === serviceSlug))
    .filter((service): service is (typeof allServices)[number] => Boolean(service));
  const sidebarServices = linkedServices.filter((service) => service.slug !== "zemin-iyilestirme");
  const linkedArticles = cityPage.articleSlugs
    .map((articleSlug) => publishedKnowledgeArticles.find((article) => article.slug === articleSlug))
    .filter((article): article is (typeof publishedKnowledgeArticles)[number] => Boolean(article));
  const nearbyCities = featuredCityPages.filter((page) => page.slug !== cityPage.slug).slice(0, 4);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${cityPage.city} zemin güçlendirme ve zemin iyileştirme`,
    description: cityPage.description,
    url: pageUrl,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.companyName,
      url: siteConfig.siteUrl,
      telephone: siteConfig.phone.display,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.streetAddress,
        addressLocality: siteConfig.address.locality,
        addressRegion: siteConfig.address.region,
        postalCode: siteConfig.address.postalCode,
        addressCountry: siteConfig.address.country
      }
    },
    areaServed: {
      "@type": "City",
      name: cityPage.city
    },
    serviceType: linkedServices.map((service) => service.title)
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: siteConfig.siteUrl
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Şehirler",
        item: `${siteConfig.siteUrl}/sehirler/`
      },
      {
        "@type": "ListItem",
        position: 3,
        name: cityPage.title,
        item: pageUrl
      }
    ]
  };

  const faqSchema =
    cityPage.faq && cityPage.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: cityPage.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer
            }
          }))
        }
      : null;

  return (
    <main>
      <script
        id={`city-service-schema-${cityPage.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        id={`city-breadcrumb-schema-${cityPage.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          id={`city-faq-schema-${cityPage.slug}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <section className="relative overflow-hidden px-5 pb-20 pt-40">
        <div className="absolute inset-0 technical-mesh opacity-80" />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-14 bg-gold-300 gold-line" />
              <span className="text-xs font-semibold uppercase tracking-[0.36em] text-gold-200">Şehir Bazlı Hizmet</span>
            </div>
            <h1 className="text-balance text-5xl font-semibold leading-tight text-white md:text-7xl">{cityPage.title}</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-white/64">{cityPage.heroLead}</p>
            {cityPage.intro && (
              <p className="mt-5 max-w-3xl text-base leading-8 text-white/56">{cityPage.intro}</p>
            )}
          </div>
        </div>
      </section>

      <section className="px-5 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-10">
            <article className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
              <MapPin className="h-8 w-8 text-gold-200" />
              <h2 className="mt-6 text-3xl font-semibold text-white">{cityPage.city} zemin koşulları nasıl değerlendirilir?</h2>
              <p className="mt-5 text-sm leading-7 text-white/70">{parseMarkdownLinks(cityPage.soilContext)}</p>
            </article>

            <article className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
              <CheckCircle2 className="h-8 w-8 text-gold-200" />
              <h2 className="mt-6 text-3xl font-semibold text-white">Uygulama yaklaşımı</h2>
              <p className="mt-5 text-sm leading-7 text-white/70">{parseMarkdownLinks(cityPage.recommendedApproach)}</p>
              <p className="mt-5 text-sm leading-7 text-white/70">{parseMarkdownLinks(cityPage.qualityFocus)}</p>
            </article>

            {cityPage.sections?.map((section) => (
              <article key={section.heading} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                <h2 className="text-3xl font-semibold text-white">{section.heading}</h2>
                {section.body.map((paragraph, index) => (
                  <p key={index} className="mt-5 text-sm leading-7 text-white/70">
                    {parseMarkdownLinks(paragraph)}
                  </p>
                ))}
              </article>
            ))}

            <article className="rounded-[2rem] border border-gold-300/25 bg-white/[0.04] p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-200">
                {cityPage.city} Doğrudan Uygulayıcı Geoteknik Müteahhitlik
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                {cityPage.city} Zemin İyileştirme, Fore Kazık, Jet Grout, DSM, Ankraj ve Mini Kazık Firmaları
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/75">
                YER6 Geoteknik; <strong>{cityPage.city}</strong> sanayi bölgeleri (OSB), kentsel dönüşüm parselleri, derin kazı iksa çukurları ve altyapı projelerinde komisyoncu taşeron zinciri olmadan kendi makine parkuruyla anahtar teslim zemin taahhüdü yürütür. TBDY 2018 Bölüm 16 sıvılaşma analizleri, TS EN 1536 fore kazık, TS EN 12716 jet grout, TS EN 14679 DSM, TS EN 1537 öngermeli ankraj ve TS EN 14199 mini kazık standartlarında doğrudan saha mühendisliği ve 2026 birim fiyat teklifi sunuyoruz:
              </p>
              <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                <Link
                  href="/services/zemin-iyilestirme/"
                  className="group rounded-2xl border border-white/10 bg-black/25 p-4 transition hover:border-gold-300/40 hover:bg-white/[0.05]"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">Sıvılaşma & Oturma</p>
                  <p className="mt-1 text-sm font-semibold text-white group-hover:text-gold-200">
                    Zemin İyileştirme Firmaları →
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                    {cityPage.city} ZE/ZF zeminlerde ISSMGE karar matrisi, hücre tipi ızgara ve kompozit temel ıslahı.
                  </p>
                </Link>
                <Link
                  href="/services/fore-kazik/"
                  className="group rounded-2xl border border-white/10 bg-black/25 p-4 transition hover:border-gold-300/40 hover:bg-white/[0.05]"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">TS EN 1536 • Ø65–Ø150 cm</p>
                  <p className="mt-1 text-sm font-semibold text-white group-hover:text-gold-200">
                    Fore Kazık Firmaları →
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                    {cityPage.city} derin temel ve iksa projelerinde kılıflı rotary delgi, tremi beton ve PIT/CSL testleri.
                  </p>
                </Link>
                <Link
                  href="/services/jet-grout/"
                  className="group rounded-2xl border border-white/10 bg-black/25 p-4 transition hover:border-gold-300/40 hover:bg-white/[0.05]"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">TS EN 12716 • 400–450 Bar</p>
                  <p className="mt-1 text-sm font-semibold text-white group-hover:text-gold-200">
                    Jet Grout Firmaları →
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                    {cityPage.city} alüvyon ve dolgu sahalarda Jet1/Jet2 yüksek basınçlı çimento enjeksiyonu ve UCS kontrolü.
                  </p>
                </Link>
                <Link
                  href="/services/dsm/"
                  className="group rounded-2xl border border-white/10 bg-black/25 p-4 transition hover:border-gold-300/40 hover:bg-white/[0.05]"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">TS EN 14679 • Çift Milli</p>
                  <p className="mt-1 text-sm font-semibold text-white group-hover:text-gold-200">
                    DSM Yapan Firmalar →
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                    {cityPage.city} yumuşak kil ve sıvılaşabilir sahalarda hafriyatsız derin zemin karıştırma (Deep Soil Mixing).
                  </p>
                </Link>
                <Link
                  href="/services/ankraj/"
                  className="group rounded-2xl border border-white/10 bg-black/25 p-4 transition hover:border-gold-300/40 hover:bg-white/[0.05]"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">TS EN 1537 • 3–6 Halatlı</p>
                  <p className="mt-1 text-sm font-semibold text-white group-hover:text-gold-200">
                    Öngermeli Ankraj Firmaları →
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                    {cityPage.city} derin kazı iksa perdelerinde kademeli enjeksiyon, hidrolik kriko germe ve kabul testleri.
                  </p>
                </Link>
                <Link
                  href="/services/mini-kazik/"
                  className="group rounded-2xl border border-white/10 bg-black/25 p-4 transition hover:border-gold-300/40 hover:bg-white/[0.05]"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">TS EN 14199 • Ø150–Ø300 mm</p>
                  <p className="mt-1 text-sm font-semibold text-white group-hover:text-gold-200">
                    Mini Kazık Firmaları →
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                    {cityPage.city} dar sokak, bitişik nizam iksa ve bina altı temel güçlendirme (underpinning) imalatı.
                  </p>
                </Link>
                <Link
                  href="/services/cfa-kazik/"
                  className="group rounded-2xl border border-white/10 bg-black/25 p-4 transition hover:border-gold-300/40 hover:bg-white/[0.05]"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">TS EN 1536 • Ø40–Ø120 cm</p>
                  <p className="mt-1 text-sm font-semibold text-white group-hover:text-gold-200">
                    CFA Kazık Firmaları →
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                    {cityPage.city} alüvyon ve yüksek YASS sahalarında muhafaza borusuz, bentonitsiz sürekli burgu (CFA) kazık ve kesişen iksa.
                  </p>
                </Link>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4 text-xs text-white/65">
                <span className="font-semibold text-gold-200">2026 Canlı Maliyet Hesaplayıcılar:</span>
                <Link href="/hesaplama/fore-kazik-maliyet-hesaplama/" className="underline decoration-gold-300/40 hover:text-gold-200">
                  Fore Kazık Hesaplama
                </Link>
                <span>•</span>
                <Link href="/hesaplama/cfa-kazik-maliyet-hesaplama/" className="underline decoration-gold-300/40 hover:text-gold-200">
                  CFA Kazık Hesaplama
                </Link>
                <span>•</span>
                <Link href="/hesaplama/jet-grout-maliyet-hesaplama/" className="underline decoration-gold-300/40 hover:text-gold-200">
                  Jet Grout Hesaplama
                </Link>
                <span>•</span>
                <Link href="/hesaplama/dsm-maliyet-hesaplama/" className="underline decoration-gold-300/40 hover:text-gold-200">
                  DSM Maliyet Hesaplama
                </Link>
                <span>•</span>
                <Link href="/hesaplama/ankraj-maliyet-hesaplama/" className="underline decoration-gold-300/40 hover:text-gold-200">
                  Ankraj & İksa Hesaplama
                </Link>
              </div>
            </article>

            {cityPage.faq && cityPage.faq.length > 0 && (
              <article className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                <h2 className="text-3xl font-semibold text-white">Sık Sorulan Sorular</h2>
                <div className="mt-6 space-y-6">
                  {cityPage.faq.map((item) => (
                    <div key={item.question}>
                      <h3 className="text-lg font-semibold text-white">{item.question}</h3>
                      <p className="mt-2 text-sm leading-7 text-white/70">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </article>
            )}
          </div>

          <aside className="space-y-6 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 text-sm text-white/75">
            <div>
              <h2 className="text-xs uppercase tracking-[0.3em] text-gold-200">İlgili Hizmetler & Otorite Merkezi</h2>
              <div className="mt-4 space-y-3">
                <Link href="/services/zemin-iyilestirme/" className="block font-semibold text-gold-200 hover:text-gold-100 transition">
                  → Zemin İyileştirme Firmaları & Yöntemleri
                </Link>
                {sidebarServices.map((service) => (
                  <Link key={service.slug} href={`/services/${service.slug}/`} className="block text-white/75 hover:text-white transition">
                    → {CITY_SIDEBAR_SERVICE_LABELS[service.slug] ?? service.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
              <h2 className="text-xs uppercase tracking-[0.3em] text-gold-200">Teknik Makaleler</h2>
              <div className="mt-4 space-y-3">
                {linkedArticles.map((article) => (
                  <Link key={article.slug} href={`/knowledge/${article.slug}/`} className="block text-white/70 hover:text-white">
                    {article.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
              <h2 className="text-xs uppercase tracking-[0.3em] text-gold-200">Diğer Şehirler</h2>
              <div className="mt-4 space-y-3">
                {nearbyCities.map((page) => (
                  <Link key={page.slug} href={`/sehirler/${page.slug}/`} className="block text-white/70 hover:text-white">
                    {page.city} zemin güçlendirme
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/contact/" className="inline-flex items-center gap-2 text-sm font-semibold text-gold-100">
              Teknik ön değerlendirme al <ArrowUpRight className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
