"use client";

import { useState } from "react";
import Link from "next/link";
import type { KnowledgeArticle } from "@/types/knowledge";
import { ArticleSection } from "@/components/ArticleSection";
import { parseMarkdownLinks } from "@/components/LinkParser";
import { ArticleFaq } from "@/components/ArticleFaq";
import { RelatedArticles } from "@/components/RelatedArticles";
import { TechnicalDisclaimer } from "@/components/TechnicalDisclaimer";
import { ShareLinks } from "@/components/ShareLinks";
import { cityPages } from "@/lib/cityContent";
import { siteConfig } from "@/lib/siteConfig";
import { publishedKnowledgeArticles } from "@/data/knowledge";
import { useLanguage } from "@/components/LanguageProvider";
import type { Locale } from "@/lib/i18n";
import { CalculatorTool } from "@/components/CalculatorTool";
import { getToolForArticle, getCalculatorTool } from "@/lib/calculators";
import { GeotechAiEngineer } from "@/components/GeotechAiEngineer";
import { EncyclopediaHub } from "@/components/EncyclopediaHub";
import { trackLeadEvent } from "@/lib/analytics";

const METHOD_TABS = [
  { slug: "jet-grout-maliyet-hesaplama", name: "Jet Grout", tag: "Enjeksiyon", icon: "⚡" },
  { slug: "fore-kazik-maliyet-hesaplama", name: "Fore Kazık", tag: "Derin Temel", icon: "🏗️" },
  { slug: "cfa-kazik-maliyet-hesaplama", name: "CFA Kazık", tag: "Sürekli Burgu", icon: "🌀" },
  { slug: "dsm-maliyet-hesaplama", name: "DSM", tag: "Karıştırma", icon: "⚙️" },
  { slug: "ankraj-maliyet-hesaplama", name: "Öngermeli Ankraj", tag: "İksa & Kazı", icon: "🔩" },
  { slug: "palplans-maliyet-hesaplama", name: "Palplanş", tag: "Çelik İksa", icon: "🧱" }
];

export function KnowledgeArticleContent({ article }: { article: KnowledgeArticle }) {
  const { locale, t } = useLanguage();
  const related = publishedKnowledgeArticles.filter((other) => article.relatedSlugs.includes(other.slug));
  const canonical = `${siteConfig.siteUrl}/knowledge/${article.slug}/`;
  const relatedCities = cityPages.filter((page) => page.articleSlugs.includes(article.slug)).slice(0, 5);
  const readingMinutes = article.readingTime.match(/\d+/)?.[0] ?? article.readingTime;
  const initialTool = getToolForArticle(article.slug);
  const [activeToolSlug, setActiveToolSlug] = useState<string>(
    initialTool?.slug || "jet-grout-maliyet-hesaplama"
  );
  const currentTool = getCalculatorTool(activeToolSlug) || initialTool;
  const isPillarOrder = article.slug === "zemin-iyilestirme-yontemleri";
  const isCostPillar = article.slug === "fore-kazik-maliyeti";
  const deferToolsInArticle = isPillarOrder || isCostPillar;

  const interactiveTools = (
    <>
      {/* Maliyet Hesaplama (Tüm Yöntemler İçin Canlı Metraj & Ön Maliyet Aracı) */}
      {currentTool && (
        <section
          id="maliyet-hesaplayici"
          className="scroll-mt-28 rounded-[2rem] border border-gold-300/30 bg-gold-300/[0.04] p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
                İnteraktif Saha Aracı
              </span>
              <h2 className="mt-1 text-2xl font-bold text-white">
                {isPillarOrder
                  ? "2026 Zemin İyileştirme Metraj ve Ön Maliyet Hesaplayıcı"
                  : isCostPillar
                    ? "2026 Fore Kazık Metraj ve Ön Maliyet Hesaplayıcı"
                    : "2026 Metraj ve Ön Maliyet Hesaplayıcı"}
              </h2>
              <p className="mt-1 text-sm text-white/70">
                Projenizde hangi yöntemi hesaplamak istiyorsanız butondan seçin; çap, boy ve adet verilerini girerek anlık maliyeti hesaplayın.
              </p>
            </div>
            <Link
              href={`/hesaplama/${currentTool.slug}/`}
              className="inline-flex items-center gap-2 rounded-xl border border-gold-300/40 bg-gold-300/10 px-4 py-2 text-xs font-semibold text-gold-200 transition hover:bg-gold-300/20"
            >
              Tam Ekran Sayfası →
            </Link>
          </div>

          {/* Narin Metot Seçim Butonları */}
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium text-white/50">Hesaplama Metodu:</span>
            {METHOD_TABS.map((tab) => {
              const isActive = activeToolSlug === tab.slug;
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

          {/* Seçilen Metoda Göre Canlı Hesaplayıcı */}
          <CalculatorTool
            key={currentTool.slug}
            tool={currentTool}
            headingTag={deferToolsInArticle ? "h3" : "h2"}
          />
        </section>
      )}

      {/* YER6 AI (Geoteknik Yapay Zekâ Baş Mühendisi Danışmanı) */}
      <GeotechAiEngineer />
    </>
  );

  const introBlock = (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-gold-300" />
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
            Geoteknik Mühendislik Çerçevesi
          </span>
        </div>
        {deferToolsInArticle && currentTool && (
          <a
            href="#maliyet-hesaplayici"
            className="inline-flex items-center gap-1.5 rounded-full border border-gold-300/35 bg-gold-300/10 px-3.5 py-1.5 text-xs font-semibold text-gold-200 transition hover:bg-gold-300/20"
          >
            {isCostPillar
              ? "2026 Canlı Fore Kazık Hesaplayıcıya Atla ↓"
              : "2026 Metraj & Maliyet Hesaplayıcıya Atla ↓"}
          </a>
        )}
      </div>
      {isPillarOrder && (
        <h2 className="mt-3 text-2xl font-semibold text-white">
          Zemin İyileştirme Nedir ve Hangi Yöntemler Uygulanır?
        </h2>
      )}
      {isCostPillar && (
        <h2 className="mt-3 text-2xl font-semibold text-white">
          2026 Fore Kazık Metre Fiyatları ve Maliyet Bileşenleri
        </h2>
      )}
      <div className="mt-4 text-base leading-8 text-white/80 sm:text-lg">
        {parseMarkdownLinks(article.introduction)}
      </div>
    </div>
  );

  const renderSection = (
    section: KnowledgeArticle["sections"][number],
    idx: number
  ) => {
    const showMobileCtaAfter =
      article.sections.length > 1 ? idx === 1 : idx === 0;
    return (
      <div key={section.id} className="space-y-14">
        <ArticleSection section={section} />
        {showMobileCtaAfter && (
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
              Zemin etüt raporunuzu (PDF) veya projenizi WhatsApp&apos;tan gönderin; aracı komisyonu olmadan doğrudan taahhüt fiyatımızı sunalım.
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              <a
                href={`https://wa.me/905323780691?text=${encodeURIComponent(
                  `Merhaba YER6 Geoteknik, "${article.title}" sayfanızı inceledim. Projemiz / zemin etüdümüz için özmal makine iskontolu resmi birim fiyat teklifi almak istiyorum.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackLeadEvent({
                    channel: "whatsapp",
                    source: "knowledge_inline_mobile",
                    label: article.slug
                  })
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white shadow-md transition hover:bg-emerald-500 text-center"
              >
                <span>📲 WhatsApp&apos;tan Teklif Al</span>
              </a>
              <a
                href="tel:+905323780691"
                onClick={() =>
                  trackLeadEvent({
                    channel: "phone",
                    source: "knowledge_inline_mobile",
                    label: article.slug
                  })
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold-300/50 bg-gold-300/15 px-4 py-3 text-xs font-bold text-gold-200 transition hover:bg-gold-300/25 text-center"
              >
                <span>📞 Hemen Ara: 0532 378 06 91</span>
              </a>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <main>
      <article className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          {/* Başlık ve Üst Bilgi Kartı (Sade, Hızlı ve Modern) */}
          <div className="mb-5 rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 sm:mb-8 sm:p-8">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold-200 sm:text-xs">{article.heroLabel}</p>
            <h1 className="mt-2 text-2xl font-semibold leading-snug text-white sm:mt-3 sm:text-5xl sm:leading-tight">{article.title}</h1>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 text-xs text-white/50 sm:mt-4 sm:pt-4 sm:text-sm">
              <div className="flex flex-wrap items-center gap-2.5">
                <span>{t("articleAuthor")}</span>
                <span>•</span>
                <span>{t("articleReadTime").replace("{minutes}", readingMinutes)}</span>
              </div>
              <Link
                href="/services/zemin-iyilestirme/"
                className="font-semibold text-gold-200 hover:text-gold-100 transition"
              >
                Zemin İyileştirme →
              </Link>
            </div>
            {article.sections && article.sections.length > 0 && (
              <details className="mt-3 rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-xs text-white/80 lg:hidden">
                <summary className="cursor-pointer font-semibold text-gold-200 select-none">
                  📑 {t("articleTOC")} ({article.sections.length} Bölüm — Hızlı Atlama)
                </summary>
                <ul className="mt-3 space-y-2 border-t border-white/10 pt-2.5">
                  {article.sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`} className="block py-0.5 text-white/75 hover:text-gold-200">
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </div>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="space-y-14">
              {isPillarOrder ? (
                <>
                  {introBlock}
                  {/* Gerçek YER6 Şantiye ve Makine Parkuru Fotoğraf Galerisi */}
                  <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
                          Gerçek Saha Uygulamaları
                        </p>
                        <h2 className="mt-1.5 text-2xl font-semibold text-white">
                          YER6 Geoteknik Şantiye ve Zemin İyileştirme Galerisi
                        </h2>
                      </div>
                      <Link
                        href="/projects/"
                        className="text-xs font-semibold text-gold-200 hover:text-gold-100"
                      >
                        Tüm Referans Projeler →
                      </Link>
                    </div>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <figure className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                        <img
                          src="/images/projects/aydin-incirliova/aydin-meydan-otopark-jet-grout-calisma.jpg"
                          alt="Aydın İncirliova Meydan ve Yeraltı Otoparkı şantiyesinde YER6 jet grout zemin iyileştirme uygulaması"
                          width={1600}
                          height={1200}
                          loading="lazy"
                          decoding="async"
                          className="h-52 w-full object-cover"
                        />
                        <figcaption className="px-4 py-3 text-xs leading-5 text-white/70">
                          <strong className="text-white">Aydın İncirliova Meydan &amp; Otopark:</strong> 12 m derinlikte Ø60 cm jet grout zemin iyileştirme delgisi.
                        </figcaption>
                      </figure>
                      <figure className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                        <img
                          src="/images/projects/aydin-incirliova/aydin-meydan-otopark-aciga-cikarilan-kolon.jpg"
                          alt="Aydın İncirliova şantiyesinde kazı ile açığa çıkarılan jet grout zemin iyileştirme deneme kolonu"
                          width={1024}
                          height={768}
                          loading="lazy"
                          decoding="async"
                          className="h-52 w-full object-cover"
                        />
                        <figcaption className="px-4 py-3 text-xs leading-5 text-white/70">
                          <strong className="text-white">Saha Kalite Doğrulaması:</strong> Kazılarak açığa çıkarılan jet grout kolon gövdesi ve çap kontrolü.
                        </figcaption>
                      </figure>
                      <figure className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                        <img
                          src="/images/projects/bursa-yunuseli-nida-evleri/bursa-yunuseli-nida-evleri-jet-grout-hero.webp"
                          alt="Bursa Yunuseli Nida Evleri şantiyesinde YER6 Soilmec 5T-400J pompa, çimento silosu ve jet grout makinesi"
                          width={1320}
                          height={742}
                          loading="lazy"
                          decoding="async"
                          className="h-52 w-full object-cover"
                        />
                        <figcaption className="px-4 py-3 text-xs leading-5 text-white/70">
                          <strong className="text-white">Bursa Yunuseli Nida Evleri:</strong> 6.200 m jet grout, Soilmec 5T-400J pompa ve 60 ton çimento silosu.
                        </figcaption>
                      </figure>
                      <figure className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                        <img
                          src="/images/equipment/bauer-bg-45.jpg"
                          alt="YER6 Geoteknik özmal Bauer BG 45 fore kazık delgi makinesi şantiyede çalışırken"
                          width={1600}
                          height={1200}
                          loading="lazy"
                          decoding="async"
                          className="h-52 w-full object-cover"
                        />
                        <figcaption className="px-4 py-3 text-xs leading-5 text-white/70">
                          <strong className="text-white">YER6 Özmal Filo — Bauer BG 45:</strong> 461 kNm tork ile ağır zeminlerde derin temel ve fore kazık.
                        </figcaption>
                      </figure>
                    </div>
                  </section>

                  {/* Zemin Sınıfına Göre 2026 Yöntem Seçim Tablosu */}
                  <section className="rounded-[2rem] border border-gold-300/25 bg-white/[0.04] p-6 sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
                      TBDY 2018 &amp; Eurocode 7 Karşılaştırma
                    </p>
                    <h2 className="mt-1.5 text-2xl font-semibold text-white">
                      Zemin Türüne Göre Zemin İyileştirme Yöntemleri Tablosu (2026)
                    </h2>
                    <div className="mt-5 overflow-x-auto rounded-xl border border-white/10 bg-black/35">
                      <table className="w-full text-left text-xs text-white/80 border-collapse">
                        <thead className="border-b border-white/15 bg-white/10 text-gold-200 font-semibold">
                          <tr>
                            <th className="p-3.5">Yöntem</th>
                            <th className="p-3.5">Uygun Zemin Sınıfı</th>
                            <th className="p-3.5">Temel Hedef</th>
                            <th className="p-3.5">Tipik Çap / Derinlik</th>
                            <th className="p-3.5">Saha Kabul Testi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                          <tr>
                            <td className="p-3.5 font-bold text-gold-200">
                              <Link href="/services/jet-grout/" className="hover:underline">Jet Grout (JG1 / JG2)</Link>
                            </td>
                            <td className="p-3.5">Kil, silt, gevşek kum, dolgu</td>
                            <td className="p-3.5">Taşıma gücü + sıvılaşma &amp; su perdesi</td>
                            <td className="p-3.5">Ø60–Ø120 cm · 6–25 m</td>
                            <td className="p-3.5">Karot UCS, çap açma, data logger</td>
                          </tr>
                          <tr>
                            <td className="p-3.5 font-bold text-gold-200">
                              <Link href="/services/dsm/" className="hover:underline">DSM (Derin Karıştırma)</Link>
                            </td>
                            <td className="p-3.5">Yumuşak kil, alüvyon, silt</td>
                            <td className="p-3.5">Geniş OSB/depo oturma kontrolü</td>
                            <td className="p-3.5">Ø60–Ø100 cm · 8–22 m</td>
                            <td className="p-3.5">Tam boy karot UCS, BRN kaydı</td>
                          </tr>
                          <tr>
                            <td className="p-3.5 font-bold text-gold-200">
                              <Link href="/services/tas-kolon/" className="hover:underline">Taş Kolon (Vibro)</Link>
                            </td>
                            <td className="p-3.5">Doygun gevşek kum, siltli kum</td>
                            <td className="p-3.5">Sıvılaşma önleme + hızlı drenaj</td>
                            <td className="p-3.5">Ø80–Ø100 cm · 6–18 m</td>
                            <td className="p-3.5">Plaka yükleme, CPT/SPT kontrolü</td>
                          </tr>
                          <tr>
                            <td className="p-3.5 font-bold text-gold-200">
                              <Link href="/services/fore-kazik/" className="hover:underline">Fore Kazık</Link>
                            </td>
                            <td className="p-3.5">Tüm zeminler &amp; kaya soketi</td>
                            <td className="p-3.5">Yüksek yapı yükü &amp; derin iksa</td>
                            <td className="p-3.5">Ø65–Ø150 cm · 12–65 m</td>
                            <td className="p-3.5">PIT, CSL, statik yükleme testi</td>
                          </tr>
                          <tr>
                            <td className="p-3.5 font-bold text-gold-200">
                              <Link href="/services/cfa-kazik/" className="hover:underline">CFA Kazık</Link>
                            </td>
                            <td className="p-3.5">Alüvyon, kum-kil, yüksek YASS</td>
                            <td className="p-3.5">Hızlı, titreşimsiz kazık &amp; iksa</td>
                            <td className="p-3.5">Ø40–Ø120 cm · 10–30 m</td>
                            <td className="p-3.5">20 cm dijital beton basınç kaydı + PIT</td>
                          </tr>
                          <tr>
                            <td className="p-3.5 font-bold text-gold-200">
                              <Link href="/services/mini-kazik/" className="hover:underline">Mini Kazık</Link>
                            </td>
                            <td className="p-3.5">Dar parsel, mevcut bina altı</td>
                            <td className="p-3.5">Underpinning &amp; temel güçlendirme</td>
                            <td className="p-3.5">Ø15–Ø30 cm · 8–20 m</td>
                            <td className="p-3.5">Enjeksiyon basıncı &amp; çekme testi</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>

                  {article.sections.slice(0, 2).map((section, idx) => renderSection(section, idx))}
                  <EncyclopediaHub sections={article.sections} />
                  {article.sections.slice(2, 11).map((section, i) => renderSection(section, i + 2))}
                  {interactiveTools}
                  {article.sections.slice(11).map((section, i) => renderSection(section, i + 11))}
                </>
              ) : isCostPillar ? (
                <>
                  {introBlock}

                  {/* 2026 Güncel Fore Kazık Metre Fiyatları Tablosu */}
                  <section className="rounded-[2rem] border border-gold-300/35 bg-gradient-to-br from-gold-500/[0.08] via-white/[0.04] to-transparent p-6 sm:p-8 shadow-xl">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
                          2026 Piyasa &amp; Özmal Makine Referansı
                        </p>
                        <h2 className="mt-1.5 text-2xl font-semibold text-white">
                          Çaplarına Göre 2026 Fore Kazık Metre Fiyatları Tablosu (Ø65 – Ø120 cm)
                        </h2>
                      </div>
                      <Link
                        href="/services/fore-kazik/"
                        className="text-xs font-semibold text-gold-200 hover:text-gold-100"
                      >
                        Fore Kazık Uygulama Hizmeti →
                      </Link>
                    </div>
                    <div className="mt-5 overflow-x-auto rounded-xl border border-white/10 bg-black/35">
                      <table className="w-full text-left text-xs text-white/80 border-collapse">
                        <thead className="border-b border-white/15 bg-white/10 text-gold-200 font-semibold">
                          <tr>
                            <th className="p-3.5">Kazık Çapı</th>
                            <th className="p-3.5">Sadece Delgi İşçiliği (2026)</th>
                            <th className="p-3.5">Malzemeli Anahtar Teslim (C30 + Demir)</th>
                            <th className="p-3.5">Tipik Kullanım Alanı</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                          <tr>
                            <td className="p-3.5 font-bold text-gold-200">Ø65 cm Fore Kazık</td>
                            <td className="p-3.5">500 – 850 ₺ / m</td>
                            <td className="p-3.5">3.200 – 4.200 ₺ / m</td>
                            <td className="p-3.5">Konut, kentsel dönüşüm, hafif iksa perdesi</td>
                          </tr>
                          <tr>
                            <td className="p-3.5 font-bold text-gold-200">Ø80 cm Fore Kazık</td>
                            <td className="p-3.5">700 – 1.250 ₺ / m</td>
                            <td className="p-3.5">4.500 – 5.500 ₺ / m</td>
                            <td className="p-3.5">Çok katlı bina temeli, ankrajlı derin iksa</td>
                          </tr>
                          <tr>
                            <td className="p-3.5 font-bold text-gold-200">Ø100 cm Fore Kazık</td>
                            <td className="p-3.5">1.000 – 2.400 ₺ / m</td>
                            <td className="p-3.5">6.800 – 8.500 ₺ / m</td>
                            <td className="p-3.5">Ağır sanayi, yüksek katlı kule, derin bodrum</td>
                          </tr>
                          <tr>
                            <td className="p-3.5 font-bold text-gold-200">Ø120 cm Fore Kazık</td>
                            <td className="p-3.5">1.800 – 3.500 ₺ / m</td>
                            <td className="p-3.5">9.500 – 13.500 ₺ / m</td>
                            <td className="p-3.5">Köprü, viyadük, RES, liman rıhtımı</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-white/60">
                      * Fiyatlar 2026 yılı ortalama saha bütçe aralığıdır. Zemin sertliği, kaya soketi, kılıf borusu (casing), toplam metraj ve mobilizasyon mesafesine göre kesin teklif hazırlanır.
                    </p>
                  </section>

                  {/* Gerçek YER6 Fore Kazık Makine & Şantiye Galerisi */}
                  <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
                          Özmal Makine Parkuru &amp; Gerçek Şantiye
                        </p>
                        <h2 className="mt-1.5 text-2xl font-semibold text-white">
                          YER6 Fore Kazık Delgi Makineleri ve İksa Sahaları
                        </h2>
                      </div>
                      <Link
                        href="/equipment-fleet/"
                        className="text-xs font-semibold text-gold-200 hover:text-gold-100"
                      >
                        Tüm Makine Parkuru →
                      </Link>
                    </div>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <figure className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                        <img
                          src="/images/equipment/bauer-bg-45.jpg"
                          alt="YER6 Geoteknik Bauer BG 45 BS 95 fore kazık delgi makinesi şantiyede çalışırken"
                          width={1600}
                          height={1200}
                          loading="lazy"
                          decoding="async"
                          className="h-52 w-full object-cover"
                        />
                        <figcaption className="px-4 py-3 text-xs leading-5 text-white/70">
                          <strong className="text-white">Bauer BG 45 BS 95:</strong> 461 kNm tork ile Ø100–Ø150 cm ağır fore kazık ve kaya soketi.
                        </figcaption>
                      </figure>
                      <figure className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                        <img
                          src="/images/equipment/bauer-bg-28.jpg"
                          alt="YER6 Geoteknik Bauer BG 28 H PremiumLine fore kazık makinesi"
                          width={3474}
                          height={1544}
                          loading="lazy"
                          decoding="async"
                          className="h-52 w-full object-cover"
                        />
                        <figcaption className="px-4 py-3 text-xs leading-5 text-white/70">
                          <strong className="text-white">Bauer BG 28 H PremiumLine:</strong> 277 kNm tork, kılıflı (casing) ve CFA kazık imalatı.
                        </figcaption>
                      </figure>
                      <figure className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                        <img
                          src="/images/equipment/xcmg-xr220d.jpg"
                          alt="XCMG XR220D rotary fore kazık makinesi şantiyede kuyu delgisi yaparken"
                          width={750}
                          height={562}
                          loading="lazy"
                          decoding="async"
                          className="h-52 w-full object-cover"
                        />
                        <figcaption className="px-4 py-3 text-xs leading-5 text-white/70">
                          <strong className="text-white">XCMG XR220D Rotary Rig:</strong> Yüksek vardiya metrajlı Ø65–Ø100 cm konut ve iksa kazıkları.
                        </figcaption>
                      </figure>
                      <figure className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                        <img
                          src="/images/projects/ankara-rayli-sistem-iksa.jpg"
                          alt="Ankara derin kazı sahasında tamamlanmış fore kazık ve 4 sıralı öngermeli ankraj iksa perdesi"
                          width={1086}
                          height={1448}
                          loading="lazy"
                          decoding="async"
                          className="h-52 w-full object-cover"
                        />
                        <figcaption className="px-4 py-3 text-xs leading-5 text-white/70">
                          <strong className="text-white">Ankara Derin Kazı İksa Perdesi:</strong> Fore kazık, kuşak kirişi ve çok sıralı ankraj sistemi.
                        </figcaption>
                      </figure>
                    </div>
                  </section>

                  {article.sections.slice(0, 2).map((section, idx) => renderSection(section, idx))}
                  {interactiveTools}
                  <EncyclopediaHub sections={article.sections} />
                  {article.sections.slice(2).map((section, i) => renderSection(section, i + 2))}
                </>
              ) : (
                <>
                  {interactiveTools}
                  {introBlock}
                  <EncyclopediaHub sections={article.sections} />
                  {article.sections.map((section, idx) => renderSection(section, idx))}
                </>
              )}

              <ArticleFaq faq={article.faq} />
              <TechnicalDisclaimer />
              <ShareLinks url={canonical} title={article.title} />
            </div>
            <aside className="space-y-6 rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-sm text-white/75">
              <div className="sticky top-24 space-y-4">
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
                    Zemin etüt raporunuzu (PDF) veya projenizi WhatsApp&apos;tan gönderin; aracı komisyonu olmadan doğrudan taahhüt fiyatımızı sunalım.
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href={`https://wa.me/905323780691?text=${encodeURIComponent(
                        `Merhaba YER6 Geoteknik, "${article.title}" sayfanızı inceledim. Projemiz / zemin etüdümüz için özmal makine iskontolu resmi birim fiyat teklifi almak istiyorum.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackLeadEvent({
                          channel: "whatsapp",
                          source: "knowledge_sidebar",
                          label: article.slug
                        })
                      }
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-emerald-500 text-center"
                    >
                      <span>📲 WhatsApp&apos;tan Teklif Al</span>
                    </a>
                    <a
                      href="tel:+905323780691"
                      onClick={() =>
                        trackLeadEvent({
                          channel: "phone",
                          source: "knowledge_sidebar",
                          label: article.slug
                        })
                      }
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold-300/50 bg-gold-300/15 px-4 py-2 text-xs font-bold text-gold-200 transition hover:bg-gold-300/25 text-center"
                    >
                      <span>📞 Hemen Ara: 0532 378 06 91</span>
                    </a>
                  </div>
                </div>
                {article.sections && article.sections.length > 0 && (
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-gold-200">{t("articleTOC")}</p>
                    <ul className="mt-4 space-y-3">
                      {article.sections.map((section) => (
                        <li key={section.id}>
                          <a href={`#${section.id}`} className="text-white/70 hover:text-white">
                            {section.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="rounded-[2rem] border border-gold-300/30 bg-gold-300/[0.06] p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-gold-200">Geoteknik Otorite Merkezleri</p>
                  <div className="mt-4 space-y-2.5">
                    <Link href="/services/zemin-iyilestirme/" className="block text-xs font-semibold text-gold-200 hover:text-gold-100 transition">
                      → Zemin İyileştirme Firmaları &amp; Uygulaması
                    </Link>
                    <Link href="/services/fore-kazik/" className="block text-xs text-white/75 hover:text-white transition">
                      → Fore Kazık Firmaları &amp; Derin Temel
                    </Link>
                    <Link href="/services/cfa-kazik/" className="block text-xs text-white/75 hover:text-white transition">
                      → CFA Kazık Firmaları &amp; Sürekli Burgu
                    </Link>
                    <Link href="/services/jet-grout/" className="block text-xs text-white/75 hover:text-white transition">
                      → Jet Grout Firmaları &amp; Enjeksiyon
                    </Link>
                    <Link href="/services/dsm/" className="block text-xs text-white/75 hover:text-white transition">
                      → DSM Yapan Firmalar (Deep Soil Mixing)
                    </Link>
                    <Link href="/services/ankraj/" className="block text-xs text-white/75 hover:text-white transition">
                      → Öngermeli Ankraj Firmaları &amp; İksa
                    </Link>
                    <Link href="/services/mini-kazik/" className="block text-xs text-white/75 hover:text-white transition">
                      → Mini Kazık Firmaları &amp; Güçlendirme
                    </Link>
                    {article.slug !== "zemin-iyilestirme-yontemleri" && (
                      <Link href="/knowledge/zemin-iyilestirme-yontemleri/" className="block pt-1 text-xs font-medium text-gold-200/80 hover:text-gold-100 transition">
                        → Zemin İyileştirme Yöntemleri
                      </Link>
                    )}
                  </div>
                </div>
                <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-gold-200">{t("articleRelated")}</p>
                  <div className="mt-4 space-y-3">
                    {related.map((item) => (
                      <Link key={item.slug} href={`/knowledge/${item.slug}/`} className="block text-white/70 hover:text-white">
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
                {relatedCities.length > 0 ? (
                  <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
                    <p className="text-xs uppercase tracking-[0.3em] text-gold-200">Şehir Uygulamaları &amp; Firmalar</p>
                    <div className="mt-4 space-y-3">
                      {relatedCities.map((page) => (
                        <Link key={page.slug} href={`/sehirler/${page.slug}/`} className="block text-white/70 hover:text-white transition">
                          &rarr; {page.city} zemin güçlendirme &amp; fore kazık
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </aside>
          </div>
        </div>
      </article>
      <RelatedArticles articles={related} />
    </main>
  );
}
