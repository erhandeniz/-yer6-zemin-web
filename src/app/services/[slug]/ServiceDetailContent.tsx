"use client";

import Link from "next/link";
import { Calculator, CheckCircle2, ChevronDown, ChevronUp, MessageCircle, Phone } from "lucide-react";
import { trackLeadEvent } from "@/lib/analytics";
import { getToolForService, getCalculatorTool } from "@/lib/calculators";
import { CalculatorTool } from "@/components/CalculatorTool";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { cityPages } from "@/lib/cityContent";
import { getServiceBySlug, projects } from "@/lib/content";
import { publishedKnowledgeArticles } from "@/data/knowledge";
import { useLanguage } from "@/components/LanguageProvider";
import { siteConfig } from "@/lib/siteConfig";
import { parseMarkdownLinks } from "@/components/LinkParser";
import { YouTubeVideoPlayer } from "@/components/YouTubeVideoPlayer";
import { ZeminIyilestirmeAuthoritySections } from "@/components/ZeminIyilestirmeAuthoritySections";
import { ContractorAuthoritySections } from "@/components/ContractorAuthoritySections";
import { GeotechAiEngineer } from "@/components/GeotechAiEngineer";

const serviceArticleMap: Record<string, string[]> = {
  "jet-grout": ["zemin-iyilestirme-yontemleri", "jet-grout-nedir", "jet-grout-hangi-zeminlerde-uygulanir", "jet-grout-kalite-kontrol"],
  dsm: ["zemin-iyilestirme-yontemleri", "dsm-nasil-uygulanir", "dsm-malzeme-secinimi", "jet-grout-ve-dsm-farki"],
  "fore-kazik": ["zemin-iyilestirme-yontemleri", "fore-kazik-nedir", "fore-kazik-uygulama-asamalari", "fore-kazik-avantajlari"],
  "mini-kazik": ["mini-kazik-nedir", "mini-kazik-tercih-nedenleri", "mini-kazik-mi-fore-kazik-mi", "saha-denetimi-numune-testleri"],
  ankraj: ["ankraj-nedir", "ongermeli-ankraj-firmalari-ve-uygulama-rehberi", "ankraj-uygulama-asamalari", "zemin-iyilestirme-risk-yonetimi"],
  "iksa-sistemleri": ["zemin-iyilestirme-risk-yonetimi", "saha-denetimi-numune-testleri", "zemin-kalite-kontrol-standartlari"],
  "zemin-iyilestirme": ["zemin-iyilestirme-yontemleri", "sivilasma-riskine-karsi-zemin-guclendirme", "zemin-iyilestirme-planlama", "zemin-iyilestirme-risk-yonetimi"],
  "zemin-guclendirme": ["temel-alti-zemin-guclendirme", "zemin-iyilestirme-yontemleri", "sivilasma-riskine-karsi-zemin-guclendirme", "zemin-kalite-kontrol-standartlari"],
  "geoteknik-danismanlik": ["zemin-iyilestirme-planlama", "zemin-kalite-kontrol-standartlari", "saha-denetimi-numune-testleri"],
  "zemin-civisi": ["kazi-destek-sistemleri-nedir", "zemin-iyilestirme-risk-yonetimi", "saha-denetimi-numune-testleri"],
  "puskurtme-beton": ["kazi-destek-sistemleri-nedir", "zemin-iyilestirme-risk-yonetimi", "saha-denetimi-numune-testleri"],
  "kazik-yukleme-testleri": ["fore-kazik-nedir", "saha-denetimi-numune-testleri", "zemin-kalite-kontrol-standartlari"],
  "zemin-etudu": ["zemin-iyilestirme-planlama", "sivilasma-riskine-karsi-zemin-guclendirme", "zemin-kalite-kontrol-standartlari"],
  "tas-kolon": ["zemin-iyilestirme-yontemleri", "sivilasma-riskine-karsi-zemin-guclendirme", "zemin-iyilestirme-planlama"],
  "diafram-duvar": ["kazi-destek-sistemleri-nedir", "zemin-iyilestirme-risk-yonetimi", "fore-kazik-nedir"],
  "bina-alti-jet-grout": ["temel-alti-zemin-guclendirme", "binalari-yikmadan-zemin-guclendirme", "jet-grout-nedir"],
  "cfa-kazik": ["cfa-kazik-nedir", "cfa-kazik-maliyeti", "cfa-kazik-ve-fore-kazik-farki", "kesisen-cfa-kazik-iksa-duvari"],
  "deep-soil-mixing": ["zemin-iyilestirme-yontemleri", "dsm-nasil-uygulanir", "dsm-malzeme-secinimi", "jet-grout-ve-dsm-farki"]
};

const serviceHubLinks: Partial<Record<string, { href: string; label: string }[]>> = {
  "zemin-iyilestirme": [
    { href: "/knowledge/zemin-iyilestirme-yontemleri/", label: "2026 Zemin İyileştirme Yöntemleri, Karar Ağacı ve Sıvılaşma Rehberi (Resmi Standart)" },
    { href: "/knowledge/deprem/", label: "Deprem, sıvılaşma ve zemin güvenliği bilgi merkezi" }
  ],
  "deep-soil-mixing": [
    { href: "/services/dsm/", label: "Ana DSM zemin iyileştirme hizmet sayfası" }
  ],
  "cfa-kazik": [
    { href: "/hesaplama/cfa-kazik-maliyet-hesaplama/", label: "Canlı 2026 CFA Kazık Metraj, Maliyet ve Fore Kazık Kıyaslama Aracı" },
    { href: "/knowledge/cfa-kazik-maliyeti/", label: "2026 CFA Kazık Metre Fiyatları ve İşçilik/Malzeme Analizi" },
    { href: "/services/fore-kazik/", label: "Sert kaya ve >32 m derinlikler için Fore Kazık Uygulaması" }
  ]
};

const serviceGuideMap: Partial<Record<string, { href: string; label: string }>> = {
  "fore-kazik": {
    href: "/knowledge/fore-kazik-nedir/",
    label: "Ayrıntılı Teknik Rehber: Fore kazık nedir, nasıl yapılır ve çap standartları nelerdir?"
  },
  "cfa-kazik": {
    href: "/knowledge/cfa-kazik-nedir/",
    label: "Ayrıntılı Teknik Rehber: CFA kazık nedir, nasıl yapılır, TS EN 1536 ve Data Logger kriterleri"
  },
  dsm: {
    href: "/knowledge/dsm-nedir/",
    label: "Ayrıntılı Teknik Rehber: DSM (Deep Soil Mixing) nedir ve derin zemin karıştırma nasıl uygulanır?"
  },
  "jet-grout": {
    href: "/knowledge/jet-grout-nedir/",
    label: "Ayrıntılı Teknik Rehber: Jet grout nedir, uygulama aşamaları ve birim fiyatları nelerdir?"
  },
  ankraj: {
    href: "/knowledge/ankraj-nedir/",
    label: "Ayrıntılı Teknik Rehber: Zemin ankrajı nedir, öngermeli iksa ve çekme testleri nasıl yapılır?"
  },
  "mini-kazik": {
    href: "/knowledge/mini-kazik-nedir/",
    label: "Ayrıntılı Teknik Rehber: Mini kazık nedir ve bina temel güçlendirmede ne zaman tercih edilir?"
  },
  "tas-kolon": {
    href: "/knowledge/tas-kolon-nedir/",
    label: "Ayrıntılı Teknik Rehber: Taş kolon nedir ve zemin iyileştirmede ne zaman uygulanır?"
  },
  "diafram-duvar": {
    href: "/knowledge/diafram-duvar-nedir/",
    label: "Ayrıntılı Teknik Rehber: Diyafram duvar nedir ve derin kazılarda sızdırmazlık nasıl sağlanır?"
  },
  "zemin-iyilestirme": {
    href: "/knowledge/zemin-iyilestirme-yontemleri/",
    label: "Ayrıntılı Karar Rehberi: Zemin iyileştirme yöntemleri nelerdir, nasıl seçilir ve 2026 maliyetleri nelerdir?"
  },
  "zemin-guclendirme": {
    href: "/knowledge/temel-alti-zemin-guclendirme/",
    label: "Ayrıntılı Teknik Rehber: Bina altı zemin güçlendirme ve temel güçlendirme yöntemleri nelerdir?"
  }
};

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] overflow-hidden">
      <button
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-white/90 hover:text-white transition"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="font-medium">{question}</span>
        {open ? <ChevronUp className="h-4 w-4 shrink-0 text-gold-200" /> : <ChevronDown className="h-4 w-4 shrink-0 text-gold-200" />}
      </button>
      <div className={open ? "px-6 pb-5 text-sm leading-7 text-white/65" : "hidden px-6 pb-5 text-sm leading-7 text-white/65"}>
        {parseMarkdownLinks(answer)}
      </div>
    </div>
  );
}

const serviceHeroH1s: Record<string, string> = {
  "jet-grout": "Jet Grout Zemin İyileştirme ve Yüksek Basınçlı Enjeksiyon",
  dsm: "DSM Zemin İyileştirme ve Derin Zemin Karıştırma (Deep Soil Mixing)",
  "fore-kazik": "Fore Kazık Zemin İyileştirme, Derin Temel ve İksa Sistemleri",
  "mini-kazik": "Mini Kazık Uygulaması ve Bina Altı Temel Güçlendirme",
  ankraj: "Öngermeli Zemin Ankrajı ve Derin Kazı İksa Uygulaması",
  "iksa-sistemleri": "Derin Kazı İksa Sistemleri ve Çözümleri",
  "zemin-iyilestirme": "Zemin İyileştirme Firmaları, Yöntemleri ve Uygulamaları",
  "zemin-guclendirme": "Zemin Güçlendirme ve Taşıma Kapasitesi Çözümleri",
  "geoteknik-danismanlik": "Geoteknik Danışmanlık ve Zemin Etüdü Hizmetleri",
  "zemin-civisi": "Zemin Çivisi (Soil Nailing) ve Şev Stabilitesi",
  "puskurtme-beton": "Püskürtme Beton (Shotcrete) İksa Uygulamaları",
  "kazik-yukleme-testleri": "Kazık Yükleme ve PIT Bütünlük Testleri",
  "zemin-etudu": "Zemin Etüdü, Sondaj ve Geoteknik Raporlama",
  "tas-kolon": "Taş Kolon (Stone Column) Zemin İyileştirme",
  "diafram-duvar": "Diyafram Duvar ve Derin Kazı İksa Perdesi",
  "bina-alti-jet-grout": "Bina Altı Jet Grout ile Temel Güçlendirme",
  "cfa-kazik": "CFA Kazık Yapan Firmalar ve Sürekli Burgu Uygulaması",
  "deep-soil-mixing": "Deep Soil Mixing (DSM) Zemin Karıştırma",
  palplans: "Palplanş ve Çelik İksa Perdesi Sistemleri"
};

const SIDEBAR_SERVICE_LABELS: Record<string, string> = {
  "zemin-iyilestirme": "Zemin İyileştirme ve Yöntemleri",
  "fore-kazik": "Fore Kazık Firmaları ve Derin Temel",
  "jet-grout": "Jet Grout Firmaları ve Enjeksiyon",
  dsm: "DSM Yapan Firmalar (Deep Soil Mixing)",
  ankraj: "Öngermeli Ankraj Firmaları ve İksa",
  "mini-kazik": "Mini Kazık Firmaları ve Güçlendirme",
  "iksa-sistemleri": "Derin Kazı İksa Sistemleri",
  "zemin-guclendirme": "Zemin Güçlendirme Uygulamaları",
  "tas-kolon": "Taş Kolon Zemin İyileştirme",
  "diafram-duvar": "Diyafram Duvar ve İksa Perdesi",
  "bina-alti-jet-grout": "Bina Altı Jet Grout Güçlendirme",
  "cfa-kazik": "CFA Kazık (Sürekli Burgulu Kazık)",
  palplans: "Çelik Palplanş İksa Perdesi",
  "zemin-civisi": "Zemin Çivisi ve Şev Stabilitesi",
  "puskurtme-beton": "Püskürtme Beton (Shotcrete)",
  "kazik-yukleme-testleri": "Kazık Yükleme ve PIT Testleri",
  "zemin-etudu": "Zemin Etüdü ve Geoteknik Rapor",
  "geoteknik-danismanlik": "Geoteknik Proje ve Danışmanlık"
};

const METHOD_TABS = [
  { slug: "jet-grout-maliyet-hesaplama", name: "Jet Grout", tag: "Enjeksiyon", icon: "⚡" },
  { slug: "fore-kazik-maliyet-hesaplama", name: "Fore Kazık", tag: "Derin Temel", icon: "🏗️" },
  { slug: "cfa-kazik-maliyet-hesaplama", name: "CFA Kazık", tag: "Sürekli Burgu", icon: "🌀" },
  { slug: "dsm-maliyet-hesaplama", name: "DSM", tag: "Karıştırma", icon: "⚙️" },
  { slug: "ankraj-maliyet-hesaplama", name: "Öngermeli Ankraj", tag: "İksa & Kazı", icon: "🔩" },
  { slug: "palplans-maliyet-hesaplama", name: "Palplanş", tag: "Çelik İksa", icon: "🧱" }
];

export function ServiceDetailContent({ slug }: { slug: string }) {
  const { t, locale } = useLanguage();
  const service = getServiceBySlug(slug);
  const initialTool = service ? getToolForService(service.slug) : undefined;
  const [activeToolSlug, setActiveToolSlug] = useState<string>(
    initialTool?.slug || "jet-grout-maliyet-hesaplama"
  );

  if (!service) return null;

  // Bu hizmete karşılık gelen hesaplama aracı (yoksa kart gösterilmez).
  const calculatorTool = initialTool ? (getCalculatorTool(activeToolSlug) || initialTool) : undefined;
  const deferToolsForSeo = service.slug === "zemin-iyilestirme" || service.slug === "fore-kazik";
  const relatedArticles = (serviceArticleMap[service.slug] ?? [])
    .map((articleSlug) => publishedKnowledgeArticles.find((article) => article.slug === articleSlug))
    .filter((article): article is (typeof publishedKnowledgeArticles)[number] => Boolean(article));
  const relatedHubLinks = serviceHubLinks[service.slug] ?? [];
  const serviceCities = cityPages.filter((page) => page.serviceSlugs.includes(service.slug)).slice(0, 6);
  const relatedProjects = projects.filter((project) => {
    if (!("relatedServiceSlugs" in project)) return false;
    return (project.relatedServiceSlugs as string[]).includes(service.slug);
  });

  const calculatorCard = calculatorTool ? (
    <div
      id="maliyet-hesaplayici"
      className="scroll-mt-28 rounded-[2rem] border border-gold-300/30 bg-gold-300/[0.04] p-6 sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
            İnteraktif Saha Aracı
          </span>
          <h2 className="mt-1 text-2xl font-bold text-white">
            {service.slug === "zemin-iyilestirme"
              ? "2026 Zemin İyileştirme Metraj ve Ön Maliyet Hesaplayıcı"
              : service.slug === "fore-kazik"
                ? "2026 Fore Kazık Metraj ve Ön Maliyet Hesaplayıcı"
                : "2026 Metraj ve Ön Maliyet Hesaplayıcı"}
          </h2>
          <p className="mt-1 text-sm text-white/70">
            Projenizde hangi yöntemi hesaplamak istiyorsanız butondan seçin; çap, boy ve adet verilerini girerek anlık maliyeti hesaplayın.
          </p>
        </div>
        <Link
          href={`/hesaplama/${calculatorTool.slug}/`}
          className="inline-flex items-center gap-2 rounded-xl border border-gold-300/40 bg-gold-300/10 px-4 py-2 text-xs font-semibold text-gold-200 transition hover:bg-gold-300/20"
        >
          Tam Ekran Sayfası →
        </Link>
      </div>

      {/* Narin Metot Seçim Butonları */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-medium text-white/50">Hesaplama Metodu:</span>
        {METHOD_TABS.map((tab) => {
          const isActive = calculatorTool.slug === tab.slug;
          return (
            <button
              key={tab.slug}
              type="button"
              onClick={() => setActiveToolSlug(tab.slug)}
              className={`group relative flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                isActive
                  ? "border border-gold-300 bg-gold-400/20 text-gold-100 shadow-[0_0_15px_rgba(226,181,76,0.3)] ring-1 ring-gold-300/40"
                  : "border border-white/10 bg-white/[0.03] text-white/70 hover:border-gold-300/30 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.name}</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] font-normal ${
                  isActive
                    ? "bg-gold-300/30 text-gold-200"
                    : "bg-white/5 text-white/40 group-hover:text-white/60"
                }`}
              >
                {tab.tag}
              </span>
            </button>
          );
        })}
      </div>

      <CalculatorTool
        key={calculatorTool.slug}
        tool={calculatorTool}
        headingTag={deferToolsForSeo ? "h3" : "h2"}
      />
      <div className="mt-8">
        <GeotechAiEngineer />
      </div>
    </div>
  ) : null;

  return (
    <main>
      {/* H1 + Hero */}
      <PageHero
        eyebrowKey="servicesEyebrow"
        titleKey={`${service.key}_title`}
        copyKey={`${service.key}_detail`}
        titleOverride={serviceHeroH1s[service.slug]}
      />

      {/* ── Canlı Hesaplama Aracı (Doğrudan Başta - Ön Metraj ve Maliyet) ── */}
      {calculatorCard && !deferToolsForSeo && (
        <section className="px-5 pt-8 pb-4">
          <div className="mx-auto max-w-7xl">{calculatorCard}</div>
        </section>
      )}

      <section className={`px-5 ${calculatorTool ? "pt-10 pb-24" : "py-24"}`}>
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">

            {/* ── Ana içerik sütunu ── */}
            <div className="space-y-10">

              {/* Giriş paragrafı */}
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                <h2 className="text-3xl font-semibold text-white">
                  {service.slug === "zemin-iyilestirme"
                    ? `${t(`${service.key}_title`)} Mühendislik Uygulaması ve Kapsamı`
                    : `${t(`${service.key}_title`)} Zemin İyileştirme ve Mühendislik Uygulaması`}
                </h2>
                <p className="mt-6 text-lg leading-8 text-white/70">{parseMarkdownLinks(t(`${service.key}_summary`))}</p>
                <p className="mt-4 text-base leading-7 text-white/65">
                  {parseMarkdownLinks(locale === "tr" && service.detail ? service.detail : t(`${service.key}_detail`))}
                </p>
                {service.slug === "zemin-iyilestirme" && (
                  <div className="mt-6 rounded-2xl border border-gold-300/20 bg-white/[0.03] p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                      YER6 Geoteknik Doğrudan Uygulayıcı Müteahhitlik Birimleri
                    </p>
                    <p className="mt-2 text-xs leading-6 text-white/70">
                      Türkiye genelinde <strong>zemin iyileştirme firmaları</strong> ve kurumsal <strong>zemin iyileştirme firması</strong> arayan projelerde kendi özmal Bauer, Soilmec, Casagrande ve XCMG makine parkuruyla aracısız taahhüt veren YER6 Geoteknik; projenizin zemin sınıfına (ZD, ZE, ZF) göre aşağıdaki 6 ana disiplini tek merkezden projelendirir ve sahada uygular:
                    </p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <figure className="overflow-hidden rounded-xl border border-white/10 bg-black/30">
                        <img
                          src="/images/projects/aydin-incirliova/aydin-meydan-otopark-jet-grout-calisma.jpg"
                          alt="Aydın İncirliova Meydan ve Otopark şantiyesinde YER6 jet grout zemin iyileştirme uygulaması"
                          width={1600}
                          height={1200}
                          loading="lazy"
                          decoding="async"
                          className="h-44 w-full object-cover"
                        />
                        <figcaption className="px-3.5 py-2 text-[11px] text-white/70">
                          Aydın İncirliova Meydan &amp; Otopark — Gerçek YER6 jet grout şantiyesi
                        </figcaption>
                      </figure>
                      <figure className="overflow-hidden rounded-xl border border-white/10 bg-black/30">
                        <img
                          src="/images/projects/bursa-yunuseli-nida-evleri/bursa-yunuseli-nida-evleri-jet-grout-hero.webp"
                          alt="Bursa Yunuseli Nida Evleri şantiyesinde YER6 Soilmec 5T-400J pompa ve çimento silosu"
                          width={1320}
                          height={742}
                          loading="lazy"
                          decoding="async"
                          className="h-44 w-full object-cover"
                        />
                        <figcaption className="px-3.5 py-2 text-[11px] text-white/70">
                          Bursa Yunuseli Nida Evleri — 6.200 m zemin iyileştirme santrali
                        </figcaption>
                      </figure>
                    </div>
                    <div className="mt-4 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 text-xs font-semibold">
                      <Link href="/services/fore-kazik/" className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-gold-200 hover:border-gold-300/40 hover:bg-white/10 transition">
                        &rarr; Fore Kazık Firmaları &amp; Derin Temel
                      </Link>
                      <Link href="/services/jet-grout/" className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-gold-200 hover:border-gold-300/40 hover:bg-white/10 transition">
                        &rarr; Jet Grout Firmaları &amp; Enjeksiyon
                      </Link>
                      <Link href="/services/dsm/" className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-gold-200 hover:border-gold-300/40 hover:bg-white/10 transition">
                        &rarr; DSM Yapan Firmalar (Deep Soil Mixing)
                      </Link>
                      <Link href="/services/ankraj/" className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-gold-200 hover:border-gold-300/40 hover:bg-white/10 transition">
                        &rarr; Öngermeli Ankraj Firmaları &amp; İksa
                      </Link>
                      <Link href="/services/mini-kazik/" className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-gold-200 hover:border-gold-300/40 hover:bg-white/10 transition">
                        &rarr; Mini Kazık Firmaları &amp; Underpinning
                      </Link>
                      <Link href="/services/tas-kolon/" className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-gold-200 hover:border-gold-300/40 hover:bg-white/10 transition">
                        &rarr; Taş Kolon &amp; Sıvılaşma Önleme
                      </Link>
                    </div>
                  </div>
                )}
                {service.slug === "fore-kazik" && (
                  <div className="mt-6 rounded-2xl border border-gold-300/20 bg-white/[0.03] p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                      Türkiye Geneli Doğrudan Uygulayıcı Fore Kazık Firması
                    </p>
                    <p className="mt-2 text-xs leading-6 text-white/75">
                      Türkiye&apos;nin 81 ilinde <strong>fore kazık firmaları</strong> ve güvenilir bir <strong>fore kazık firması</strong> arayan ana yüklenici, sanayi yatırımcısı ve müteahhitlere; aracısız kendi özmal Bauer BG 45, BG 28 H, BG 18 H ve XCMG XR220D filosuyla hizmet veren <strong>fore kazık yapan firmalar</strong> arasında doğrudan saha taahhüdü sunuyoruz.
                    </p>
                  </div>
                )}
                {serviceGuideMap[service.slug] && (
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                    <Link
                      href={serviceGuideMap[service.slug]!.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-gold-200 transition hover:text-gold-100"
                    >
                      <span>{serviceGuideMap[service.slug]!.label}</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                    {deferToolsForSeo && calculatorCard && (
                      <a
                        href="#maliyet-hesaplayici"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-gold-300/40 bg-gold-300/10 px-3.5 py-2 text-xs font-semibold text-gold-200 transition hover:bg-gold-300/20"
                      >
                        <Calculator className="h-3.5 w-3.5" />
                        <span>2026 Metraj &amp; Maliyet Hesaplayıcıya Atla ↓</span>
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Mobil / Tablet Hızlı Teklif & Arama Kutusu */}
              <div className="rounded-[2rem] border border-emerald-500/40 bg-emerald-500/[0.08] p-6 shadow-[0_0_20px_rgba(16,185,129,0.12)] lg:hidden">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-400 animate-ping" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-300">
                    15 Dakikada Resmi Teklif
                  </p>
                </div>
                <p className="mt-2.5 text-sm font-semibold text-white leading-snug">
                  Özmal Makine İskontosu &amp; Ücretsiz Zemin Etüdü İncelemesi
                </p>
                <p className="mt-1.5 text-xs leading-5 text-white/70">
                  Zemin etüt raporunuzu (PDF) veya proje metrajınızı WhatsApp&apos;tan paylaşın; doğrudan taahhüt birim fiyatımızı sunalım.
                </p>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={`${siteConfig.whatsapp.url}?text=${encodeURIComponent(`Merhaba YER6, ${service.title} hizmeti için teknik değerlendirme ve birim fiyat teklifi almak istiyorum.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackLeadEvent({ channel: "whatsapp", source: "service_inline_mobile", label: service.slug })}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white shadow-md transition hover:bg-emerald-500 text-center"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>WhatsApp ile Hızlı Teklif</span>
                  </a>
                  <a
                    href={siteConfig.phone.href}
                    onClick={() => trackLeadEvent({ channel: "phone", source: "service_inline_mobile", label: service.slug })}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold-300/50 bg-gold-300/15 px-4 py-3 text-xs font-bold text-gold-200 transition hover:bg-gold-300/25 text-center"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    <span>Hemen Ara: {siteConfig.phone.display}</span>
                  </a>
                </div>
              </div>

              {/* Fore Kazık sayfasında 2026 Fiyat Tablosu ve Seçim Rehberi üst vitrinde yer alır */}
              {service.slug === "fore-kazik" && <ContractorAuthoritySections slug={service.slug} />}

              {/* Uygulama Alanları */}
              {"applications" in service && service.applications && service.applications.length > 0 && (
                <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                  <h2 className="text-2xl font-semibold text-white">{t(`${service.key}_title`)} Uygulama Alanları</h2>
                  <p className="mt-3 text-sm text-white/55">
                    {t(`${service.key}_title`)} hangi projelerde ve zemin koşullarında uygulanır?
                  </p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {(service.applications as string[]).map((item, i) => (
                      <li key={i} className="flex items-start gap-3 rounded-2xl bg-white/5 px-4 py-3">
                        <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-gold-200" />
                        <span className="text-sm text-white/70">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Avantajlar */}
              {"advantages" in service && service.advantages && service.advantages.length > 0 && (
                <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                  <h2 className="text-2xl font-semibold text-white">{t(`${service.key}_title`)} Avantajları ve Saha Üstünlükleri</h2>
                  <p className="mt-3 text-sm text-white/55">
                    {t(`${service.key}_title`)} uygulamasının teknik ve operasyonel üstünlükleri
                  </p>
                  <ul className="mt-6 space-y-3">
                    {(service.advantages as string[]).map((item, i) => (
                      <li key={i} className="flex items-start gap-3 rounded-2xl bg-white/5 px-4 py-3">
                        <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-gold-200" />
                        <span className="text-sm text-white/70">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Uygulama Süreci */}
              {"processSteps" in service && service.processSteps && service.processSteps.length > 0 && (
                <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                  <h2 className="text-2xl font-semibold text-white">{t(`${service.key}_title`)} Saha Uygulama Süreci</h2>
                  <p className="mt-3 text-sm text-white/55">
                    Sahada izlenen adım adım {t(`${service.key}_title`)} uygulama süreci
                  </p>
                  <ol className="mt-6 space-y-4">
                    {(service.processSteps as { title: string; description: string }[]).map((step, i) => (
                      <li key={i} className="flex gap-4 rounded-2xl bg-white/5 px-5 py-4">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-300/20 text-xs font-bold text-gold-200">
                          {i + 1}
                        </span>
                        <div>
                          <h3 className="font-semibold text-white">{step.title}</h3>
                          <p className="mt-1 text-sm leading-6 text-white/65">{step.description}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Teknik Değerlendirme */}
              {"technicalNote" in service && service.technicalNote && (
                <div className="rounded-[2rem] border border-gold-300/20 bg-gold-300/[0.06] p-8">
                  <h2 className="text-2xl font-semibold text-white">{t(`${service.key}_title`)} Mühendislik ve Kalite Değerlendirmesi</h2>
                  <p className="mt-4 text-sm leading-7 text-white/70">
                    {parseMarkdownLinks(service.technicalNote as string)}
                  </p>
                </div>
              )}

              {/* Teknik Özellikler */}
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                <SectionHeader
                  eyebrow={t("serviceTechSpecs")}
                  title={t("serviceTechSpecs")}
                  copy={t("serviceTechSpecsCopy")}
                  align="left"
                />
                <ul className="mt-8 space-y-3 text-white/70">
                  {[1, 2, 3].map((n) => (
                    <li key={n} className="rounded-2xl bg-white/5 px-4 py-3 text-sm">
                      {t(`${service.key}_spec${n}`)}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Zemin İyileştirme sayfasında hesaplayıcı ve AI danışmanı teknik girişten hemen sonra yerleşir */}
              {calculatorCard && deferToolsForSeo && calculatorCard}

              {/* Fore Kazık & Ağır Geoteknik Makine Parkuru İndeksleme Kartı (Yandex & Google #1 Engine) */}
              {service.slug === "fore-kazik" && (
                <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                  <h2 className="text-2xl font-semibold text-white">Fore Kazık Delgi Makinesi Parkurumuz</h2>
                  <p className="mt-3 text-sm text-white/55">
                    Derin temel, iksa ve ağır geoteknik projeleriniz için YER6 bünyesindeki yüksek torklu rotary delgi makineleri
                  </p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                      <img
                        src="/images/equipment/bauer-bg-45.jpg"
                        alt="YER6 Geoteknik Bauer BG 45 BS 95 fore kazık delgi makinesi şantiyede"
                        width={1600}
                        height={1200}
                        loading="lazy"
                        decoding="async"
                        className="h-44 w-full object-cover"
                      />
                      <div className="p-5">
                        <h3 className="font-semibold text-white text-base">Bauer BG 45 BS 95</h3>
                        <p className="mt-1 text-xs text-gold-200">461 kNm Tork · 100 m Delgi Derinliği</p>
                        <p className="mt-2 text-xs leading-5 text-white/65">
                          Büyük çaplı kılıflı/kılıfsız fore kazık, baret kazık ve derin temeller için yüksek kapasiteli Alman mühendisliği.
                        </p>
                      </div>
                    </div>
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                      <img
                        src="/images/equipment/bauer-bg-28.jpg"
                        alt="YER6 Geoteknik Bauer BG 28 H PremiumLine fore kazık delgi makinesi"
                        width={3474}
                        height={1544}
                        loading="lazy"
                        decoding="async"
                        className="h-44 w-full object-cover"
                      />
                      <div className="p-5">
                        <h3 className="font-semibold text-white text-base">Bauer BG 28 H PremiumLine</h3>
                        <p className="mt-1 text-xs text-gold-200">277 kNm Tork · 65,7 m Delgi Derinliği</p>
                        <p className="mt-2 text-xs leading-5 text-white/65">
                          Orta ve ağır zemin koşullarında yüksek imalat hızı ve hassas dikey tolerans sağlayan rotary delgi makinesi.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 text-right">
                    <Link href="/equipment-fleet/" className="inline-flex items-center gap-2 text-xs font-semibold text-gold-200 hover:text-gold-100">
                      Tüm Makine Parkurunu İncele &rarr;
                    </Link>
                  </div>
                </div>
              )}

              {/* Jet Grout & Yüksek Basınçlı Enjeksiyon Makine Parkuru İndeksleme Kartı */}
              {service.slug === "jet-grout" && (
                <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                  <h2 className="text-2xl font-semibold text-white">Jet Grout Delgi ve Yüksek Basınç Ekipman Parkurumuz</h2>
                  <p className="mt-3 text-sm text-white/55">
                    TS EN 12716 ve TBDY 2018 standartlarında zemin iyileştirme ve sıvılaşma önleme kolonları teşkili için YER6 makine filosu
                  </p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                      <img
                        src="/images/projects/aydin-incirliova/aydin-meydan-otopark-jet-grout-calisma.jpg"
                        alt="Aydın İncirliova Meydan ve Yeraltı Otoparkı şantiyesinde YER6 jet grout delgi makinesi"
                        width={1600}
                        height={1200}
                        loading="lazy"
                        decoding="async"
                        className="h-44 w-full object-cover"
                      />
                      <div className="p-5">
                        <h3 className="font-semibold text-white text-base">Soilmec SM-14 Delgi Makinesi</h3>
                        <p className="mt-1 text-xs text-gold-200">14 Ton · Modüler Hidrolik Tij Sistemi</p>
                        <p className="mt-2 text-xs leading-5 text-white/65">
                          Dar şehir içi şantiyelerde, kentsel dönüşüm alanlarında ve sanayi sahalarında yüksek hızlı jet grout ve mikro kazık delgisi.
                        </p>
                      </div>
                    </div>
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                      <img
                        src="/images/equipment/soilmec-5t-400j-pump.jpg"
                        alt="Konteyner içi Soilmec 5T-400J yüksek basınçlı jet grout pompası"
                        width={1448}
                        height={1086}
                        loading="lazy"
                        decoding="async"
                        className="h-44 w-full object-cover"
                      />
                      <div className="p-5">
                        <h3 className="font-semibold text-white text-base">Soilmec 5T-400J / Metax Pompa</h3>
                        <p className="mt-1 text-xs text-gold-200">400-600 Bar Hidrolik Basınç · 450 L/dk Debi</p>
                        <p className="mt-2 text-xs leading-5 text-white/65">
                          Zemin matrisini parçalayarak homojen soilcrete kolonları oluşturan dijital basınç ve debi kontrollü yüksek basınç enjeksiyon santrali.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 text-right">
                    <Link href="/equipment-fleet/" className="inline-flex items-center gap-2 text-xs font-semibold text-gold-200 hover:text-gold-100">
                      Tüm Makine Parkurunu İncele &rarr;
                    </Link>
                  </div>
                </div>
              )}

              {/* Jet Grout, DSM, Ankraj ve Mini Kazık Yapan Firmalar Otorite Modülü (fore-kazik üstte yer alır) */}
              {service.slug !== "fore-kazik" && <ContractorAuthoritySections slug={service.slug} />}

              {/* ZEMİN İYİLEŞTİRME KÜRESEL GEOTEKNİK MEGA-HUB (Google #1 Dominance Section) */}
              {service.slug === "zemin-iyilestirme" && (
                <div className="space-y-10">
                  {/* 1. Geoteknik Zemin İyileştirme Karşılaştırma Matrisi */}
                  <div className="rounded-[2rem] border border-gold-300/30 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-xl">
                    <div className="flex items-center gap-3">
                      <span className="flex h-3 w-3 rounded-full bg-gold-300 animate-pulse" />
                      <h2 className="text-2xl font-bold tracking-tight text-white">
                        Uluslararası Zemin İyileştirme Yöntemleri Karşılaştırma Matrisi
                      </h2>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-white/65">
                      TBDY 2018, Eurocode 7, USACE ve ISSMGE şartnamelerine göre projelendirilen başlıca zemin iyileştirme ve iksa yöntemlerinin teknik parametreleri:
                    </p>

                    <div className="mt-6 overflow-x-auto rounded-xl border border-white/10 bg-black/40">
                      <table className="w-full text-left text-xs text-white/80">
                        <thead className="border-b border-white/10 bg-white/10 text-white font-semibold">
                          <tr>
                            <th className="p-3.5">İyileştirme Yöntemi</th>
                            <th className="p-3.5">Çalışma Prensibi</th>
                            <th className="p-3.5">Uygun Zemin Türü</th>
                            <th className="p-3.5">Ana Hedef</th>
                            <th className="p-3.5">İmalat Hızı</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-3.5 font-bold text-gold-200">
                              <Link href="/services/jet-grout/" className="hover:underline">Jet Grout (JG1/JG2)</Link>
                            </td>
                            <td className="p-3.5">400-600 Bar Yüksek Basınçlı Enjeksiyon</td>
                            <td className="p-3.5">Kil, Silt, İnce Kum (Tüm Zeminler)</td>
                            <td className="p-3.5">Taşıma Gücü + Su Kesme Perdesi</td>
                            <td className="p-3.5">250-400 m/gün</td>
                          </tr>
                          <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-3.5 font-bold text-gold-200">
                              <Link href="/services/dsm/" className="hover:underline">Deep Soil Mixing (DSM)</Link>
                            </td>
                            <td className="p-3.5">Mekanik Bıçaklı Çimento Karıştırma</td>
                            <td className="p-3.5">Yumuşak Kil, Gevşek Silt, Alüvyon</td>
                            <td className="p-3.5">Geniş Alan Oturma & Sıvılaşma Kontrolü</td>
                            <td className="p-3.5">350-500 m/gün</td>
                          </tr>
                          <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-3.5 font-bold text-gold-200">
                              <Link href="/services/tas-kolon/" className="hover:underline">Taş Kolon (Stone Column)</Link>
                            </td>
                            <td className="p-3.5">Titreşimli Kırmataş Dolgu (Vibro-Repl.)</td>
                            <td className="p-3.5">Gevşek Kum, Çakıl, Siltli Kum</td>
                            <td className="p-3.5">Sıvılaşma Önleme + Düşey Drenaj</td>
                            <td className="p-3.5">200-350 m/gün</td>
                          </tr>
                          <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-3.5 font-bold text-gold-200">
                              <Link href="/services/fore-kazik/" className="hover:underline">Fore Kazık (Derin Temel)</Link>
                            </td>
                            <td className="p-3.5">Rotary Delgi + Beton + Donatı Kafesi</td>
                            <td className="p-3.5">Her Türlü Zemin ve Kaya Katmanı</td>
                            <td className="p-3.5">Yüksek Ağır Yapı Yükü Transferi</td>
                            <td className="p-3.5">60-100 m/gün</td>
                          </tr>
                          <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-3.5 font-bold text-gold-200">
                              <Link href="/services/mini-kazik/" className="hover:underline">Mini Kazık (Underpinning)</Link>
                            </td>
                            <td className="p-3.5">Ø15-25 Delgi + Çelik Profil / Donatı</td>
                            <td className="p-3.5">Mevcut Bina Altı / Dar Sahalar</td>
                            <td className="p-3.5">Temel Güçlendirme & İksa</td>
                            <td className="p-3.5">100-180 m/gün</td>
                          </tr>
                          <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-3.5 font-bold text-gold-200">
                              <Link href="/services/palplans/" className="hover:underline">Palplanş (Çelik İksa)</Link>
                            </td>
                            <td className="p-3.5">Vibro Çakıcı Vinç ile Kenetli Profil</td>
                            <td className="p-3.5">Yeraltı Suyu Yüksek Alüvyon</td>
                            <td className="p-3.5">Su Geçirimsiz Batardo Perdesi</td>
                            <td className="p-3.5">200-300 m²/gün</td>
                          </tr>
                          <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-3.5 font-bold text-gold-200">
                              <span className="text-gold-200">Düşey Dren (PVD) + Ön Yükleme</span>
                            </td>
                            <td className="p-3.5">Plastik Şerit Dren + Sürşarj Dolgusu</td>
                            <td className="p-3.5">Suya Doygun Yumuşak Kil & Silt</td>
                            <td className="p-3.5">Hızlandırılmış Konsolidasyon Oturması</td>
                            <td className="p-3.5">800-1.500 m/gün</td>
                          </tr>
                          <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-3.5 font-bold text-gold-200">
                              <span className="text-gold-200">Dinamik Kompaksiyon</span>
                            </td>
                            <td className="p-3.5">15-30 Ton Ağırlığın 15-20 m'den Düşürülmesi</td>
                            <td className="p-3.5">Gevşek Dolgu, Çakıl, Moloz, Kum</td>
                            <td className="p-3.5">Derin Zemin Sıkıştırması & Boşluk Azaltma</td>
                            <td className="p-3.5">600-1.200 m²/gün</td>
                          </tr>
                          <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-3.5 font-bold text-gold-200">
                              <span className="text-gold-200">Kompansasyon Enjeksiyonu</span>
                            </td>
                            <td className="p-3.5">Manşonlu Boru (TAM) ile Mikro Çimento</td>
                            <td className="p-3.5">Çatlaklı Kaya, Kum, Temel Altı</td>
                            <td className="p-3.5">Oturma Düzeltme & Zemin Dolgusu</td>
                            <td className="p-3.5">150-250 m/gün</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* 2. Zemin Türüne ve Problemlere Göre Yöntem Seçim Rehberi */}
                  <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                    <h2 className="text-2xl font-bold tracking-tight text-white">
                      Hangi Zeminde Hangi İyileştirme Yöntemi Seçilmelidir?
                    </h2>
                    <p className="mt-3 text-sm text-white/60">
                      Geoteknik mühendisliğinde tek bir evrensel çözüm yoktur. Zemin sondaj raporundaki (SPT-N, CPT, atterberg limitleri) dane boyutu ve plastisiteye göre karar verilir:
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <h3 className="font-semibold text-gold-200 text-base">1. İnce Taneli Killi ve Siltli Zeminler</h3>
                        <p className="mt-2 text-xs leading-5 text-white/70">
                          Yüksek plastisite ve düşük geçirgenliğe sahip killi sahalarda <Link href="/services/dsm/" className="text-gold-200 hover:underline font-medium">DSM (Derin Karıştırma)</Link> ve <Link href="/services/jet-grout/" className="text-gold-200 hover:underline font-medium">Jet Grout</Link> birincil tercihtir. Çimento bağlayıcı mekanik olarak zeminle karıştırılarak serbest basınç dayanımı (UCS) 1.5 - 4.0 MPa seviyesine çıkarılır.
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <h3 className="font-semibold text-gold-200 text-base">2. Gevşek Kumlu Zeminler & Sıvılaşma</h3>
                        <p className="mt-2 text-xs leading-5 text-white/70">
                          Deprem esnasında aşırı boşluk suyu basıncı artışıyla sıvılaşan kumlu ve çakıllı sahalarda <Link href="/services/tas-kolon/" className="text-gold-200 hover:underline font-medium">Taş Kolon (Stone Column)</Link> uygulanır. Kırmataş dolgu hem zemini sıkıştırır hem de sönümleyici düşey dren görevi görür.
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <h3 className="font-semibold text-gold-200 text-base">3. Mevcut Bina Altı & Kentsel Dönüşüm</h3>
                        <p className="mt-2 text-xs leading-5 text-white/70">
                          Mevcut yapıların temellerinde oturma ve çatlak meydana geldiğinde, binayı yıkmadan titreşimsiz elektrikli ünitelerle <Link href="/services/bina-alti-jet-grout/" className="text-gold-200 hover:underline font-medium">Bina Altı Jet Grout</Link> veya mikro kazık (underpinning) enjeksiyonu yapılır.
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <h3 className="font-semibold text-gold-200 text-base">4. Yeraltı Suyu Yüksek Derin Kazı İksaları</h3>
                        <p className="mt-2 text-xs leading-5 text-white/70">
                          Deniz veya nehir kenarı kazılarında suyun şantiyeye dolmasını önlemek için kesişen Jet Grout (secant grout) perdesi veya <Link href="/services/palplans/" className="text-gold-200 hover:underline font-medium">Çelik Palplanş Batardo</Link> imalatı gerçekleştirilir.
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <h3 className="font-semibold text-gold-200 text-base">5. Yumuşak Killerde Konsolidasyon (PVD)</h3>
                        <p className="mt-2 text-xs leading-5 text-white/70">
                          Geniş dolgu ve altyapı projelerinde su doygun killi zeminlerin konsolidasyon oturmasını hızlandırmak için <span className="text-gold-200 font-medium">Prefabrike Düşey Drenler (Wick Drains)</span> ve sürşarj yüklemesi uygulanır.
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <h3 className="font-semibold text-gold-200 text-base">6. Sanayi Tesisleri & Lojistik Depolar</h3>
                        <p className="mt-2 text-xs leading-5 text-white/70">
                          Ağır döşeme ve raf yüklerinin taşınmasında diferansiyel oturmaları mühendislik sınırları içinde tutmak için DSM kolonları veya taş kolonlar üzerine geogrid donatılı yük transfer platformu (LTP) inşa edilir.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 3. TBDY 2018 ve Uluslararası Kalite Kontrol Şartnameleri */}
                  <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                    <h2 className="text-2xl font-bold tracking-tight text-white">
                      TBDY 2018 ve Uluslararası Kalite Kontrol Standartlarımız
                    </h2>
                    <p className="mt-3 text-sm text-white/60">
                      YER6 Geoteknik; TBDY 2018 Bölüm 16, Eurocode 7 (EN 1997), FHWA-NHI-06-019 ve ISSMGE şartnamelerine göre imalatı bilimsel verilerle garanti eder:
                    </p>

                    <div className="mt-6 space-y-3">
                      <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-4">
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-200 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-white text-sm">Karot Alımı ve Serbest Basınç (UCS) Testleri</h3>
                          <p className="mt-1 text-xs text-white/65">
                            İmal edilen kolonlardan 7, 14 ve 28 günlük periyotlarda tam boy karot numunesi alınarak akredite laboratuvarda basma dayanımı (MPa) belgelenir.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-4">
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-200 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-white text-sm">Saha Plaka Yükleme Deneyleri (Plate Load Test - ASTM D1194)</h3>
                          <p className="mt-1 text-xs text-white/65">
                            Kolon başlıkları üzerinde hidrolik krikolar ve deplasman komparatörleriyle gerçek yükleme testleri yapılarak oturma miktarı ve zemin yatak katsayısı (ks) sahada doğrulanır.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-4">
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-200 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-white text-sm">Data Logger ile Anlık Dijital Üretim ve Enerji Kaydı</h3>
                          <p className="mt-1 text-xs text-white/65">
                            Makine sensörlerimiz ile 600 Bar enjeksiyon basıncı, çimento debisi (L/dk), delgi derinliği ve Blade Rotation Number (BRN) karıştırma enerjisi eş zamanlı dijital olarak kaydedilir.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 4. YER6 Yapay Zeka Hesaplayıcı Buton Grubu */}
                  <div className="rounded-[2rem] border border-gold-300/30 bg-gold-300/[0.07] p-8">
                    <div className="flex items-start gap-4">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold-300/20 text-gold-200">
                        <Calculator className="size-6" />
                      </span>
                      <div>
                        <h2 className="text-2xl font-bold text-white">YER6 AI Zemin İyileştirme Hesaplama Merkezi</h2>
                        <p className="mt-2 text-sm leading-6 text-white/70">
                          Projenizin metrajını, çimento/donatı ihtiyacını ve makine süresini saha parametreleriyle anında hesaplayın:
                        </p>
                        <div className="mt-5 flex flex-wrap gap-3">
                          <Link
                            href="/hesaplama/jet-grout-maliyet-hesaplama/"
                            className="rounded-full bg-gold-300 px-4 py-2 text-xs font-bold text-obsidian transition hover:bg-gold-200"
                          >
                            Jet Grout Hesaplayıcı →
                          </Link>
                          <Link
                            href="/hesaplama/dsm-maliyet-hesaplama/"
                            className="rounded-full border border-gold-300/40 bg-white/5 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10"
                          >
                            DSM Hesaplayıcı →
                          </Link>
                          <Link
                            href="/hesaplama/fore-kazik-maliyet-hesaplama/"
                            className="rounded-full border border-gold-300/40 bg-white/5 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10"
                          >
                            Fore Kazık Hesaplayıcı →
                          </Link>
                          <Link
                            href="/hesaplama/palplans-maliyet-hesaplama/"
                            className="rounded-full border border-gold-300/40 bg-white/5 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10"
                          >
                            Palplanş Hesaplayıcı →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 5. Türkiye Geneli Şehir Ağı Bağlantıları */}
                  <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                    <h2 className="text-xl font-bold text-white">Türkiye Geneli Zemin İyileştirme Operasyon Ağımız</h2>
                    <p className="mt-2 text-xs text-white/60">
                      Ankara merkezli makine parkımız ve uzman mühendis kadromuzla 81 ilde zemin iyileştirme uygulamaları gerçekleştiriyoruz:
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 text-xs text-white/70">
                      <Link href="/sehirler/istanbul-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → İstanbul Zemin İyileştirme
                      </Link>
                      <Link href="/sehirler/izmir-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → İzmir Zemin İyileştirme
                      </Link>
                      <Link href="/sehirler/ankara-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → Ankara Zemin İyileştirme
                      </Link>
                      <Link href="/sehirler/bursa-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → Bursa Zemin İyileştirme
                      </Link>
                      <Link href="/sehirler/kocaeli-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → Kocaeli Zemin İyileştirme
                      </Link>
                      <Link href="/sehirler/adana-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → Adana Zemin İyileştirme
                      </Link>
                      <Link href="/sehirler/hatay-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → Hatay Zemin İyileştirme
                      </Link>
                      <Link href="/sehirler/gaziantep-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → Gaziantep Zemin İyileştirme
                      </Link>
                      <Link href="/sehirler/balikesir-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → Balıkesir Zemin İyileştirme
                      </Link>
                      <Link href="/sehirler/manisa-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → Manisa Zemin İyileştirme
                      </Link>
                      <Link href="/sehirler/afyonkarahisar-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → Afyonkarahisar Zemin İyileştirme
                      </Link>
                      <Link href="/sehirler/usak-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → Uşak Zemin İyileştirme
                      </Link>
                      <Link href="/sehirler/kahramanmaras-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → Kahramanmaraş Zemin İyileştirme
                      </Link>
                      <Link href="/sehirler/malatya-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → Malatya Zemin İyileştirme
                      </Link>
                      <Link href="/sehirler/duzce-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → Düzce Zemin İyileştirme
                      </Link>
                      <Link href="/sehirler/corum-zemin-guclendirme/" className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition">
                        → Çorum Zemin İyileştirme
                      </Link>
                    </div>
                  </div>

                  {/* 6. Kapsamlı Mühendislik, Tasarım, Bölgesel Zemin ve Şartname Modülleri */}
                  <ZeminIyilestirmeAuthoritySections />
                </div>
              )}

              {/* Saha Uygulama YouTube Video Oyuncusu & Video Schema */}
              <YouTubeVideoPlayer
                title={`YER6 ${t(`${service.key}_title`)} Saha Uygulama Çekimleri`}
                description={`YER6 Geoteknik mühendislik ekibinin sahada gerçekleştirdiği ${t(`${service.key}_title`)} operasyonu ve kalite kontrol test süreçleri.`}
                videos={
                  service.slug === "fore-kazik"
                    ? [
                        {
                          id: "-I5Nxlqsphs",
                          title: "Hatay Arsuz Muhafaza Borulu (Casing) Fore Kazık İmalatı",
                          location: "Hatay Arsuz Sahası",
                          description: "Hatay Arsuz'da muhafaza borulu kılıflı rotary delgi fore kazık imalatı ve donatı montaj operasyonu."
                        },
                        {
                          id: "iABCGEeN8F8",
                          title: "Hatay Merkez Emlak Konut Deprem Konutları Kazıklı Temel",
                          location: "Hatay Merkez Sahası",
                          description: "Hatay Merkez Emlak Konut deprem konutları projesinde rotary delgi fore kazık ve kazıklı radye temel uygulaması."
                        },
                        {
                          id: "lOfabQRZuxQ",
                          title: "Malatya Deprem Konutları Geoteknik Fore Kazık Operasyonu",
                          location: "Malatya Sahası",
                          description: "Malatya deprem konutları sahasında yüksek torklu rotary delgi makineleri ile fore kazık delgi ve donatı montajı."
                        }
                      ]
                    : service.slug === "jet-grout"
                    ? [
                        {
                          id: "HcMN8T1X4d8",
                          title: "YER6 Jet Grout Saha Uygulama ve Basınçlı Enjeksiyon Operasyonu",
                          location: "Saha İmalatı",
                          description: "YER6 Geoteknik mühendislik ekibinin sahada gerçekleştirdiği 400-600 bar yüksek basınçlı Jet Grout kolon imalatı."
                        }
                      ]
                    : service.slug === "dsm" || service.slug === "deep-soil-mixing"
                    ? [
                        {
                          id: "wbIv8gXSw-4",
                          title: "YER6 DSM (Deep Soil Mixing) Saha Uygulaması ve Derin Zemin Karıştırma",
                          location: "Saha İmalatı",
                          description: "YER6 Geoteknik ekibinin sahada çift milli DSM makineleriyle gerçekleştirdiği derin zemin karıştırma ve kolon operasyonu."
                        }
                      ]
                    : service.slug === "zemin-iyilestirme" || service.slug === "zemin-guclendirme"
                    ? [
                        {
                          id: "HcMN8T1X4d8",
                          title: "YER6 Jet Grout Basınçlı Enjeksiyon ile Zemin İyileştirme Operasyonu",
                          location: "Saha İmalatı",
                          description: "YER6 Geoteknik mühendislik ekibinin sahada gerçekleştirdiği 400-600 bar yüksek basınçlı Jet Grout zemin iyileştirme kolon imalatı."
                        },
                        {
                          id: "wbIv8gXSw-4",
                          title: "YER6 DSM (Deep Soil Mixing) Derin Zemin Karıştırma Operasyonu",
                          location: "Saha İmalatı",
                          description: "YER6 Geoteknik ekibinin sahada çift milli DSM makineleriyle gerçekleştirdiği derin zemin karıştırma ve yerinde iyileştirme kolonları."
                        }
                      ]
                    : undefined
                }
              />

              {/* Sık Sorulan Sorular */}
              {"faq" in service && service.faq && (service.faq as { question: string; answer: string }[]).length > 0 && (
                <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                  <h2 className="text-2xl font-semibold text-white">Sık Sorulan Sorular</h2>
                  <p className="mt-3 mb-6 text-sm text-white/55">
                    {t(`${service.key}_title`)} hakkında en çok merak edilenler
                  </p>
                  <div className="space-y-3">
                    {(service.faq as { question: string; answer: string }[]).map((item, i) => (
                      <FaqItem key={i} question={item.question} answer={item.answer} />
                    ))}
                  </div>
                </div>
              )}

              {/* Bu hizmete ait hesaplama aracı — mevcut kart diliyle */}
              {calculatorTool && (
                <div className="rounded-[2rem] border border-gold-300/25 bg-gold-300/[0.06] p-8">
                  <div className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-300/15 text-gold-200">
                      <Calculator className="size-5" />
                    </span>
                    <div>
                      <h2 className="text-2xl font-semibold text-white">Metraj ve ön maliyet hesaplayın</h2>
                      <p className="mt-3 text-sm leading-7 text-white/62">
                        {calculatorTool.h1} aracıyla çap, boy ve adet girerek yaklaşık metraj, malzeme
                        tüketimi, süre ve ön maliyet aralığını saniyeler içinde görün. Ücretsizdir;
                        sonucu PDF olarak indirebilirsiniz.
                      </p>
                      <Link
                        href={`/hesaplama/${calculatorTool.slug}/`}
                        className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold-300 px-5 py-2.5 text-sm font-semibold text-obsidian transition hover:bg-gold-200"
                      >
                        Hesaplama aracını aç
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* İlgili Teknik İçerikler */}
              {(relatedArticles.length > 0 || relatedHubLinks.length > 0) && (
                <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                  <h2 className="text-2xl font-semibold text-white">İlgili Teknik İçerikler</h2>
                  <div className="mt-6 grid gap-3 text-sm text-white/70">
                    {relatedHubLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-2xl bg-white/5 px-4 py-3 transition hover:bg-white/10 hover:text-white"
                      >
                        → {item.label}
                      </Link>
                    ))}
                    {relatedArticles.map((article) => (
                      <Link
                        key={article.slug}
                        href={`/knowledge/${article.slug}/`}
                        className="rounded-2xl bg-white/5 px-4 py-3 transition hover:bg-white/10 hover:text-white"
                      >
                        → {article.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* İlgili Projeler */}
              {relatedProjects.length > 0 && (
                <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                  <h2 className="text-2xl font-semibold text-white">İlgili Projeler</h2>
                  <div className="mt-6 grid gap-4">
                    {relatedProjects.map((project) => {
                      const imageAlt =
                        "imageAlt" in project && typeof project.imageAlt === "string"
                          ? (project.imageAlt as string)
                          : t(`${(project as { key: string }).key}_title`);

                      return (
                        <Link
                          key={project.slug}
                          href={`/projects/${project.slug}/`}
                          className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition hover:border-gold-300/40 hover:bg-white/[0.07]"
                        >
                          <div className="grid gap-0 md:grid-cols-[220px_minmax(0,1fr)]">
                            <div className="h-48 overflow-hidden md:h-full">
                              <img
                                src={project.image}
                                alt={imageAlt}
                                width={640}
                                height={480}
                                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                loading="lazy"
                                decoding="async"
                              />
                            </div>
                            <div className="p-5">
                              <p className="text-lg font-semibold text-white">{t(`${project.key}_title`)}</p>
                              <p className="mt-2 text-sm leading-6 text-white/62">{t(`${project.key}_summary`)}</p>
                              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-gold-200">
                                {project.location} · {project.metric}
                              </p>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ⚡ Canlı Hesaplayıcı Çağrısı (Dwell Time & Engagement Engine) */}
              {calculatorTool && (
                <div className="rounded-[2rem] border border-gold-300/30 bg-gradient-to-r from-obsidian via-gold-950/40 to-obsidian p-8 text-white shadow-xl">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-gold-300/30 bg-gold-300/10 px-3 py-1 text-xs font-semibold text-gold-200">
                        <Calculator className="h-3.5 w-3.5" /> Anlık Ön Değerlendirme & Metraj
                      </div>
                      <h3 className="mt-3 text-xl font-bold text-white">
                        {calculatorTool.h1}
                      </h3>
                      <p className="mt-2 text-sm text-white/70 max-w-xl">
                        Projenizin tahmini adet, delgi derinliği ve çap parametrelerini girerek canlı döviz kuru üzerinden tahmini metraj ve yaklaşık birim maliyet analizi alın.
                      </p>
                    </div>
                    <Link
                      href={`/hesaplama/${calculatorTool.slug}/`}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-gold-300 px-6 py-3.5 text-sm font-bold text-obsidian transition hover:bg-gold-200"
                    >
                      <Calculator className="h-4 w-4" /> Hesaplamaya Başla
                    </Link>
                  </div>
                </div>
              )}

              {/* İletişim CTA */}
              <div className="rounded-[2rem] border border-gold-300/30 bg-gold-300 p-8 text-obsidian">
                <h2 className="text-2xl font-semibold">
                  {t(`${service.key}_title`)} projesi için teklif alın
                </h2>
                <p className="mt-3 text-sm leading-7 font-medium">
                  Zemin koşullarınızı ve proje ihtiyaçlarınızı paylaşın; YER6 mühendisleri size özel teknik değerlendirme ve yaklaşık metraj hazırlasın.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/contact/"
                    className="inline-flex w-full justify-center rounded-2xl bg-obsidian px-6 py-3 text-sm font-semibold text-white transition hover:bg-graphite sm:w-auto"
                  >
                    Teklif İste
                  </Link>
                  <a
                    href={siteConfig.phone.href}
                    onClick={() => trackLeadEvent({ channel: "phone", source: "service_bottom_cta", label: service.slug })}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-obsidian/20 bg-obsidian/8 px-6 py-3 text-sm font-semibold transition hover:bg-obsidian/15 sm:w-auto"
                  >
                    <Phone className="h-4 w-4" /> {siteConfig.phone.display}
                  </a>
                  <a
                    href={`${siteConfig.whatsapp.url}?text=${encodeURIComponent(`Merhaba YER6, ${service.title} hizmeti için teklif almak istiyorum.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackLeadEvent({ channel: "whatsapp", source: "service_bottom_cta", label: service.slug })}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-obsidian/20 bg-obsidian/8 px-6 py-3 text-sm font-semibold transition hover:bg-obsidian/15 sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp ile Teklif Al
                  </a>
                </div>
              </div>
            </div>

            {/* ── Sidebar ── */}
            <aside className="space-y-6 self-start">
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 text-sm text-white/75 space-y-6">
                {/* Üst Hızlı Teklif & Arama Kutusu */}
                <div className="rounded-[2rem] border border-emerald-500/40 bg-emerald-500/[0.08] p-6 shadow-[0_0_20px_rgba(16,185,129,0.12)]">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-400 animate-ping" />
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-300">
                      15 Dakikada Resmi Teklif
                    </p>
                  </div>
                  <p className="mt-2.5 text-sm font-semibold text-white leading-snug">
                    Özmal Makine İskontosu &amp; Ücretsiz Zemin Etüdü İncelemesi
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-white/70">
                    Zemin etüt raporunuzu (PDF) veya projenizi WhatsApp&apos;tan gönderin; doğrudan taahhüt fiyatımızı sunalım.
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href={`${siteConfig.whatsapp.url}?text=${encodeURIComponent(`Merhaba YER6, ${service.title} hizmeti için teknik değerlendirme ve birim fiyat teklifi almak istiyorum.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackLeadEvent({ channel: "whatsapp", source: "service_sidebar_top", label: service.slug })}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-emerald-500 text-center"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>WhatsApp ile Hızlı Teklif</span>
                    </a>
                    <a
                      href={siteConfig.phone.href}
                      onClick={() => trackLeadEvent({ channel: "phone", source: "service_sidebar_top", label: service.slug })}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold-300/50 bg-gold-300/15 px-4 py-2 text-xs font-bold text-gold-200 transition hover:bg-gold-300/25 text-center"
                    >
                      <Phone className="h-4 w-4 shrink-0" />
                      <span>Hemen Ara: {siteConfig.phone.display}</span>
                    </a>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-gold-200">{t("serviceSidebarTitle")}</p>
                  <p className="text-white/70 leading-6">{t("serviceSidebarText")}</p>
                </div>
                <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
                  <h3 className="text-sm uppercase tracking-[0.32em] text-gold-200">{t("serviceSidebarValueTitle")}</h3>
                  <ul className="mt-4 space-y-3 text-white/70 text-sm">
                    <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-gold-300/60" />{t("serviceSidebarValue1")}</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-gold-300/60" />{t("serviceSidebarValue2")}</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-gold-300/60" />{t("serviceSidebarValue3")}</li>
                  </ul>
                </div>

                {/* Diğer hizmetler */}
                <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
                  <h3 className="text-sm uppercase tracking-[0.32em] text-gold-200">Diğer Hizmetler</h3>
                  <div className="mt-4 space-y-2 text-sm text-white/65">
                    {["zemin-iyilestirme", "fore-kazik", "jet-grout", "dsm", "ankraj", "mini-kazik", "iksa-sistemleri", "zemin-guclendirme", "tas-kolon", "diafram-duvar", "bina-alti-jet-grout", "cfa-kazik", "palplans", "zemin-civisi", "puskurtme-beton", "kazik-yukleme-testleri", "zemin-etudu", "geoteknik-danismanlik"]
                      .filter((s) => s !== service.slug)
                      .map((s) => (
                        <Link key={s} href={`/services/${s}/`} className="block py-1 hover:text-white transition">
                          → {SIDEBAR_SERVICE_LABELS[s] || s}
                        </Link>
                      ))}
                  </div>
                </div>

                {/* Şehir bazlı hizmetler */}
                {serviceCities.length > 0 && (
                  <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
                    <h3 className="text-sm uppercase tracking-[0.32em] text-gold-200">Şehir Bazlı Hizmetler</h3>
                    <div className="mt-4 space-y-2 text-sm text-white/65">
                      {serviceCities.map((page) => (
                        <Link key={page.slug} href={`/sehirler/${page.slug}/`} className="block py-1 hover:text-white transition">
                          {page.city} {service.title}
                        </Link>
                      ))}
                      <Link href="/sehirler/" className="block border-t border-white/10 pt-3 text-gold-200 transition hover:text-white">
                        → Tüm şehirleri gör
                      </Link>
                    </div>
                  </div>
                )}

                {/* WhatsApp CTA */}
                <a
                  href={`${siteConfig.whatsapp.url}?text=${encodeURIComponent(`Merhaba YER6, ${service.title} hizmeti için bilgi almak istiyorum.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLeadEvent({ channel: "whatsapp", source: "service_sidebar_bottom", label: service.slug })}
                  className="block rounded-2xl border border-gold-300/30 bg-gold-300/10 px-5 py-3.5 text-center text-[13px] font-medium tracking-wide text-gold-300 transition hover:bg-gold-300/20"
                >
                  WhatsApp ile Hızlı Teklif
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
