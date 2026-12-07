"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Bot, Calculator, Download, Link2, Loader2, Phone, RotateCcw, Send, Sparkles } from "lucide-react";
import {
  computeCfaAnalysis,
  computeEstimate,
  type CfaAnalysisResult,
  type CfaGroundwater,
  type CfaSoilClass,
  type CfaUseCase,
  type Complexity,
  type Estimate,
  type SoilType
} from "@/lib/costEngine";
import { generateYer6Report } from "@/lib/pdfReport";
import { fetchLiveFx, BASELINE_FX, type FxRates } from "@/lib/fx";
import type { CalculatorTool as Tool } from "@/lib/calculators";

/**
 * Hesap Merkezi aracı — mevcut costEngine motorunu kullanır, yeni bir hesap
 * mantığı yazmaz. Ana sayfadaki yüzen hesap makinesi aynen korunur; bu, aynı
 * motorun indekslenebilir ve kapsamlı sayfa sürümüdür.
 *
 * Tasarım dili mevcut kart sistemiyle aynıdır (rounded-[2rem], border-white/10,
 * bg-white/[0.03], gold-300 vurgular).
 */

const tl = (value: number) =>
  new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(Math.round(value));

const num = (value: number, digits = 1) =>
  new Intl.NumberFormat("tr-TR", { maximumFractionDigits: digits }).format(value);

export function CalculatorTool({
  tool,
  headingTag = "h2"
}: {
  tool: Tool;
  headingTag?: "h2" | "h3";
}) {
  const HeadingTag = headingTag;
  const isCfa = tool.mode === "cfa-kazik";
  const [count, setCount] = useState(0);
  const [depth, setDepth] = useState(0);
  const [diameter, setDiameter] = useState(0);
  const [soilType, setSoilType] = useState<SoilType>("soft");
  const [complexity, setComplexity] = useState<Complexity>("quick");
  const [cfaSoilClass, setCfaSoilClass] = useState<CfaSoilClass>("medium_sand");
  const [cfaGroundwater, setCfaGroundwater] = useState<CfaGroundwater>("high_gwl");
  const [cfaUseCase, setCfaUseCase] = useState<CfaUseCase>("seismic");
  const [cfaIncludePump, setCfaIncludePump] = useState(true);
  const [fx, setFx] = useState<FxRates>(BASELINE_FX);
  const [fxLoading, setFxLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [callbackPhone, setCallbackPhone] = useState("");
  const [callbackCity, setCallbackCity] = useState("");
  const [callbackSent, setCallbackSent] = useState(false);

  const trackLead = (leadType: string) => {
    try {
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof w.gtag === "function") {
        w.gtag("event", "generate_lead", {
          event_category: "calculator_conversion",
          event_label: `${tool.mode}_${leadType}`,
          lead_type: leadType,
          calculator_mode: tool.mode,
          value: Math.round(estimate.turnkeyPoint || 0),
          currency: "TRY"
        });
      }
    } catch {
      /* analitik hatası akışı kesmez */
    }
  };

  // URL parametrelerinden başlangıç değerlerini al (paylaşılabilir sonuç).
  // Parametre yoksa alanlar boş (0) başlar; ziyaretçi kendi projesinin ölçülerini girer.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const readNum = (key: string) => {
      const raw = params.get(key);
      const parsed = raw ? Number(raw) : NaN;
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    };
    setCount(readNum("adet"));
    setDepth(readNum("boy"));
    setDiameter(readNum("cap"));
    if (params.get("zemin") === "hard") setSoilType("hard");
  }, []);

  // Canlı döviz kuru — başarısız olursa taban kur kullanılır (hesap yine çalışır).
  useEffect(() => {
    let active = true;
    fetchLiveFx()
      .then((rates) => {
        if (active) setFx(rates);
      })
      .catch(() => {
        /* taban kur kullanılır */
      })
      .finally(() => {
        if (active) setFxLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const cfaAnalysis: CfaAnalysisResult | null = useMemo(() => {
    if (!isCfa) return null;
    return computeCfaAnalysis({
      count,
      depth,
      diameterCm: diameter,
      fx,
      options: {
        soilClass: cfaSoilClass,
        groundwater: cfaGroundwater,
        useCase: cfaUseCase,
        includePump: cfaIncludePump
      }
    });
  }, [isCfa, count, depth, diameter, fx, cfaSoilClass, cfaGroundwater, cfaUseCase, cfaIncludePump]);

  const estimate: Estimate = useMemo(() => {
    if (cfaAnalysis) return cfaAnalysis.estimate;
    return computeEstimate({
      mode: tool.mode,
      count,
      depth,
      // Form çapı santimetre cinsindedir; costEngine tüm geometrik hesaplarda metre bekler.
      diameter: diameter / 100,
      complexity,
      soilType,
      factor: 1,
      fx
    });
  }, [cfaAnalysis, tool.mode, count, depth, diameter, complexity, soilType, fx]);

  const hasValidEstimate = count > 0 && depth > 0 && diameter > 0 && estimate.turnkeyPoint > 0;

  // Değerler yalnızca kullanıcı kendi ölçülerini girdiğinde URL'e yazılsın.
  // Böylece sayfa ilk açıldığında Googlebot ve ziyaretçiler her zaman temiz (parametresiz) canonical URL görür.
  useEffect(() => {
    const hasAnyInput = diameter > 0 || depth > 0 || count > 0 || soilType === "hard";
    if (!hasAnyInput) return;

    const params = new URLSearchParams();
    if (diameter > 0) params.set("cap", String(diameter));
    if (depth > 0) params.set("boy", String(depth));
    if (count > 0) params.set("adet", String(count));
    if (soilType === "hard") params.set("zemin", "hard");
    window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
  }, [diameter, depth, count, soilType]);

  const copyLink = async () => {
    try {
      const baseUrl = `${window.location.origin}${window.location.pathname}`;
      let shareUrl = baseUrl;
      if (hasValidEstimate) {
        const params = new URLSearchParams();
        params.set("cap", String(diameter));
        params.set("boy", String(depth));
        params.set("adet", String(count));
        if (soilType === "hard") params.set("zemin", "hard");
        shareUrl = `${baseUrl}?${params.toString()}`;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* pano erişimi yoksa sessiz geç */
    }
  };

  const downloadPdf = async () => {
    setPdfBusy(true);
    try {
      const q = estimate.quantities;
      // Yalnızca bu yöntemde anlamlı olan metraj satırlarını raporla.
      const quantityRows: [string, string][] = [
        ["Toplam imalat", `${num(q.drillMeters)} m`],
        ...(q.concreteM3 > 0 ? ([["Beton", `${num(q.concreteM3)} m³`]] as [string, string][]) : []),
        ...(q.steelTon > 0 ? ([["Donatı", `${num(q.steelTon, 2)} ton`]] as [string, string][]) : []),
        ...(q.cementTon > 0 ? ([["Çimento", `${num(q.cementTon, 2)} ton`]] as [string, string][]) : []),
        ...(q.groutM3 > 0 ? ([["Şerbet", `${num(q.groutM3)} m³`]] as [string, string][]) : []),
        ...(q.strandM > 0 ? ([["Halat", `${num(q.strandM)} m`]] as [string, string][]) : []),
        ["Mazot", `${num(q.dieselLt)} lt`],
        ["Tahmini makine günü", `${num(q.rigDays)} gün`],
        ["Tahmini karbon ayak izi", `${num(q.co2Ton, 1)} ton CO₂`]
      ];

      const ok = await generateYer6Report({
        toolTitle: `${tool.h1} — ön değerlendirme`,
        methodLabel: tool.mode.toUpperCase().replace("-", " "),
        inputs: isCfa && cfaAnalysis
          ? [
              [tool.labels.diameter, `Ø${diameter} cm`],
              [tool.labels.depth, `${depth} m`],
              [tool.labels.count, `${count} adet`],
              [
                "Zemin Sınıfı",
                cfaSoilClass === "soft_clay"
                  ? "Yumuşak Kil / Silt"
                  : cfaSoilClass === "medium_sand"
                    ? "Orta Sıkı Kum / Alüvyon"
                    : cfaSoilClass === "loose_fill"
                      ? "Gevşek Doygun Kum / Dolgu"
                      : cfaSoilClass === "stiff_clay"
                        ? "Katı Kil / Marn"
                        : "Sert Kaya / Bloklu (CFA Uygun Değil)"
              ],
              [
                "Yeraltı Suyu & Kullanım",
                `${cfaGroundwater === "dry" ? "Kuru" : cfaGroundwater === "high_gwl" ? "Yüksek YASS" : "Artezyen"} · ${
                  cfaUseCase === "partial"
                    ? "Basınç Temel (Kısmi Kafes)"
                    : cfaUseCase === "seismic"
                      ? "Deprem Temel (DTS 1-2)"
                      : cfaUseCase === "iksa"
                        ? "Bitişik CFA İksa"
                        : "Kesişen CFA + Plastik Beton"
                }`
              ],
              ["Beton Pompası", cfaIncludePump ? cfaAnalysis.pumpModeLabel : "İşveren teminli (hariç)"]
            ]
          : [
              [tool.labels.diameter, String(diameter)],
              [tool.labels.depth, String(depth)],
              [tool.labels.count, String(count)],
              ["Zemin Karakteri", soilType === "soft" ? "Yumuşak / orta" : "Sert / kayalı"],
              ["Hesap Detayı", complexity === "quick" ? "Hızlı" : "Detaylı"]
            ],
        quantities: quantityRows,
        estimate,
        fileKey: tool.mode
      });

      if (!ok) {
        alert(
          "Rapor fontları yüklenemediği için PDF oluşturulamadı (Türkçe karakterlerin doğru çıkması için font gereklidir). Lütfen internet bağlantınızı kontrol edip tekrar deneyin."
        );
      }
    } catch (error) {
      console.error("PDF olusturulurken hata olustu:", error);
      alert("PDF oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setPdfBusy(false);
    }
  };

  const reset = () => {
    setCount(0);
    setDepth(0);
    setDiameter(0);
    setSoilType("soft");
    setComplexity("quick");
    setCfaSoilClass("medium_sand");
    setCfaGroundwater("high_gwl");
    setCfaUseCase("seismic");
    setCfaIncludePump(true);
    if (typeof window !== "undefined" && window.location.search) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  const q = estimate.quantities;
  const metrics: { label: string; value: string }[] = [
    { label: "Toplam imalat", value: `${num(q.drillMeters)} m` },
    ...(q.concreteM3 > 0 ? [{ label: "Beton", value: `${num(q.concreteM3)} m³` }] : []),
    ...(q.steelTon > 0 ? [{ label: "Donatı", value: `${num(q.steelTon, 2)} ton` }] : []),
    ...(q.cementTon > 0 ? [{ label: "Çimento", value: `${num(q.cementTon, 2)} ton` }] : []),
    ...(q.groutM3 > 0 ? [{ label: "Şerbet", value: `${num(q.groutM3)} m³` }] : []),
    ...(q.strandM > 0 ? [{ label: "Halat", value: `${num(q.strandM)} m` }] : []),
    { label: "Mazot", value: `${num(q.dieselLt)} lt` },
    { label: "Tahmini süre", value: `${num(q.rigDays)} gün` }
  ];

  // 2026 Geoteknik & Şantiye Saha Göstergeleri (TBDY 2018 & Eurocode 7 Esaslı)
  const pileCapacityTon = useMemo(() => {
    if (depth <= 0 || diameter <= 0) return 0;
    const dM = diameter / 100;
    const shaftArea = Math.PI * dM * depth;
    const baseArea = Math.PI * Math.pow(dM / 2, 2);
    const fs = soilType === "hard" ? 95 : 55;
    const qb = soilType === "hard" ? 4200 : 2100;
    const qUltKn = shaftArea * fs + baseArea * qb;
    const qAllKn = qUltKn / 2.2;
    return Math.round(qAllKn / 9.81);
  }, [depth, diameter, soilType]);

  const concreteMixerTrips = useMemo(() => {
    if (q.concreteM3 <= 0) return 0;
    return Math.ceil(q.concreteM3 / 8);
  }, [q.concreteM3]);

  const cementSilobasCount = useMemo(() => {
    if (q.cementTon <= 0) return 0;
    return Math.max(1, Math.ceil(q.cementTon / 27));
  }, [q.cementTon]);

  const spoilTruckTrips = useMemo(() => {
    if (q.groutM3 <= 0) return 0;
    const spoilM3 = q.groutM3 * 0.38 * 1.25;
    return Math.max(1, Math.ceil(spoilM3 / 15));
  }, [q.groutM3]);

  const rebarCouplerSavingTon = useMemo(() => {
    if (tool.mode !== "fore-kazik" || depth < 12 || count <= 0) return 0;
    return Math.round(count * (depth / 12) * 0.045 * 10) / 10;
  }, [tool.mode, depth, count]);

  return (
    <div className="gsap-reveal rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-gold-300/15 text-gold-200">
          <Calculator className="size-5" />
        </span>
        <div>
          <HeadingTag className="text-xl sm:text-2xl font-semibold text-white">{tool.h1}</HeadingTag>
          <p className="text-xs text-white/45">
            {fxLoading ? (
              "Güncel kur alınıyor…"
            ) : (
              <span>
                Piyasa Kuru (Referans):{" "}
                <a
                  href="https://www.tcmb.gov.tr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-200 hover:underline"
                  title="TCMB ve serbest piyasa döviz kurları"
                >
                  1 USD = {num(fx.usdTry, 2)} ₺
                </a>
              </span>
            )}{" "}
            · Birim fiyat kataloğu: {estimate.priceBookAsOf}
          </p>
        </div>
      </div>

      {/* Girdiler */}
      <div className="mt-7 grid gap-5 sm:grid-cols-3">
        {(
          [
            { key: "diameter", label: tool.labels.diameter, help: tool.labels.diameterHelp, value: diameter, set: setDiameter, min: 5, max: 300, step: 5, hint: `Örn: ${tool.defaults.diameter}` },
            { key: "depth", label: tool.labels.depth, help: tool.labels.depthHelp, value: depth, set: setDepth, min: 1, max: 80, step: 1, hint: `Örn: ${tool.defaults.depth}` },
            { key: "count", label: tool.labels.count, help: tool.labels.countHelp, value: count, set: setCount, min: 1, max: 20000, step: 1, hint: `Örn: ${tool.defaults.count}` }
          ] as const
        ).map((field) => (
          <div key={field.key}>
            <label htmlFor={`calc-${field.key}`} className="block text-sm font-medium text-white/80">
              {field.label}
            </label>
            <input
              id={`calc-${field.key}`}
              type="number"
              inputMode="numeric"
              min={field.min}
              max={field.max}
              step={field.step}
              placeholder={field.hint}
              value={field.value === 0 ? "" : field.value}
              onChange={(event) => {
                const raw = event.target.value.trim();
                if (raw === "") {
                  field.set(0);
                  return;
                }
                const next = Number(raw);
                if (Number.isFinite(next) && next >= 0) {
                  field.set(next);
                }
              }}
              className="mt-2 w-full rounded-xl border border-white/12 bg-obsidian/60 px-4 py-3 text-lg font-semibold text-white outline-none transition focus:border-gold-300/60"
            />
            <p className="mt-2 text-xs leading-5 text-white/40">{field.help}</p>
          </div>
        ))}
      </div>

      {/* Zemin ve detay seviyesi (CFA için özel 4 mühendislik seçicisi; diğer 6 araçta mevcut 2'li seçim korunur) */}
      {isCfa ? (
        <div className="mt-6 space-y-5">
          {/* Hızlı CFA Çap Seçimi */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-gold-200">
              Hızlı Standart CFA Çap Seçimi (cm)
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {[40, 50, 60, 65, 80, 90, 100, 120].map((dVal) => (
                <button
                  key={dVal}
                  type="button"
                  onClick={() => setDiameter(dVal)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    diameter === dVal
                      ? "bg-gold-300 text-obsidian"
                      : "border border-white/12 bg-obsidian/60 text-white/75 hover:border-gold-300/40 hover:text-white"
                  }`}
                >
                  Ø{dVal} cm
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <span className="block text-sm font-medium text-white/80">Zemin Sınıfı (Overbreak &amp; Delgi Hızı)</span>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(
                  [
                    { value: "soft_clay", label: "Yumuşak Kil / Silt" },
                    { value: "medium_sand", label: "Orta Kum / Alüvyon" },
                    { value: "loose_fill", label: "Gevşek Kum / Dolgu" },
                    { value: "stiff_clay", label: "Katı Kil / Marn" },
                    { value: "hard_rock", label: "Sert Kaya / İri Blok" }
                  ] as const
                ).map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setCfaSoilClass(option.value)}
                    aria-pressed={cfaSoilClass === option.value}
                    className={`rounded-xl px-3 py-2.5 text-xs font-semibold transition text-left cursor-pointer ${
                      cfaSoilClass === option.value
                        ? option.value === "hard_rock"
                          ? "bg-rose-500 text-white"
                          : "bg-gold-300 text-obsidian"
                        : "border border-white/12 bg-obsidian/60 text-white/75 hover:text-white"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <span className="block text-sm font-medium text-white/80">Yapısal Kullanım &amp; Donatı Profili</span>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(
                    [
                      { value: "partial", label: "Basınç Temel (Kısmi Kafes)" },
                      { value: "seismic", label: "Deprem Temel (DTS 1-2)" },
                      { value: "iksa", label: "Bitişik CFA İksa" },
                      { value: "secant", label: "Kesişen CFA + Plastik Beton" }
                    ] as const
                  ).map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setCfaUseCase(option.value)}
                      aria-pressed={cfaUseCase === option.value}
                      className={`rounded-xl px-3 py-2.5 text-xs font-semibold transition text-left cursor-pointer ${
                        cfaUseCase === option.value
                          ? "bg-gold-300 text-obsidian"
                          : "border border-white/12 bg-obsidian/60 text-white/75 hover:text-white"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <span className="block text-xs font-medium text-white/75">Yeraltı Suyu (YASS)</span>
                  <div className="mt-1.5 flex gap-1.5">
                    {(
                      [
                        { value: "dry", label: "Kuru" },
                        { value: "high_gwl", label: "Yüksek YASS" },
                        { value: "artesian", label: "Artezyen" }
                      ] as const
                    ).map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setCfaGroundwater(option.value)}
                        aria-pressed={cfaGroundwater === option.value}
                        className={`flex-1 rounded-xl px-2 py-2 text-[11px] font-semibold transition cursor-pointer ${
                          cfaGroundwater === option.value
                            ? "bg-gold-300 text-obsidian"
                            : "border border-white/12 bg-obsidian/60 text-white/70 hover:text-white"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-white/75">Beton Pompası Kapsamı</span>
                  <div className="mt-1.5 flex gap-1.5">
                    {(
                      [
                        { value: true, label: "Pompa Dahil" },
                        { value: false, label: "İşveren Teminli" }
                      ] as const
                    ).map((option) => (
                      <button
                        key={String(option.value)}
                        type="button"
                        onClick={() => setCfaIncludePump(option.value)}
                        aria-pressed={cfaIncludePump === option.value}
                        className={`flex-1 rounded-xl px-2 py-2 text-[11px] font-semibold transition cursor-pointer ${
                          cfaIncludePump === option.value
                            ? "bg-gold-300 text-obsidian"
                            : "border border-white/12 bg-obsidian/60 text-white/70 hover:text-white"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trafik Işığı Otomatik Geoteknik Uygunluk Kapısı */}
          {cfaAnalysis && q.drillMeters > 0 && (
            <div
              className={`rounded-2xl border p-5 ${
                cfaAnalysis.suitability === "not_suitable"
                  ? "border-rose-500/50 bg-rose-500/10"
                  : cfaAnalysis.suitability === "conditional"
                    ? "border-amber-400/40 bg-amber-400/[0.08]"
                    : "border-emerald-500/40 bg-emerald-500/[0.08]"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p
                  className={`text-sm font-bold ${
                    cfaAnalysis.suitability === "not_suitable"
                      ? "text-rose-200"
                      : cfaAnalysis.suitability === "conditional"
                        ? "text-amber-200"
                        : "text-emerald-200"
                  }`}
                >
                  {cfaAnalysis.suitability === "not_suitable"
                    ? "⛔ "
                    : cfaAnalysis.suitability === "conditional"
                      ? "⚠️ "
                      : "✅ "}
                  {cfaAnalysis.suitabilityTitle}
                </p>
                <span className="text-[11px] text-white/65">
                  Günlük hız: ~{cfaAnalysis.effectiveDailyMeters} m/gün · Overbreak: %{Math.round((cfaAnalysis.overbreakFactor - 1) * 100)} · Kafes boyu: {cfaAnalysis.cageLengthM} m
                </span>
              </div>
              {cfaAnalysis.suitabilityReasons.length > 0 && (
                <ul className="mt-2.5 space-y-1.5 text-xs leading-6 text-white/80">
                  {cfaAnalysis.suitabilityReasons.map((reason) => (
                    <li key={reason}>• {reason}</li>
                  ))}
                </ul>
              )}
              {cfaAnalysis.suitability === "not_suitable" && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link
                    href="/hesaplama/fore-kazik-maliyet-hesaplama/"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gold-300 px-4 py-2 text-xs font-bold text-obsidian transition hover:bg-gold-200"
                  >
                    Fore Kazık Hesaplayıcısına Geç →
                  </Link>
                  <Link
                    href="/services/fore-kazik/"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    Fore Kazık Uygulaması →
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <span className="block text-sm font-medium text-white/80">Zemin karakteri</span>
            <div className="mt-2 flex gap-2">
              {(
                [
                  { value: "soft", label: "Yumuşak / orta" },
                  { value: "hard", label: "Sert / kayalı" }
                ] as const
              ).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setSoilType(option.value)}
                  aria-pressed={soilType === option.value}
                  className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    soilType === option.value
                      ? "bg-gold-300 text-obsidian"
                      : "border border-white/12 bg-obsidian/60 text-white/70 hover:text-white"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="block text-sm font-medium text-white/80">Hesap detayı</span>
            <div className="mt-2 flex gap-2">
              {(
                [
                  { value: "quick", label: "Hızlı" },
                  { value: "advanced", label: "Detaylı" }
                ] as const
              ).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setComplexity(option.value)}
                  aria-pressed={complexity === option.value}
                  className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    complexity === option.value
                      ? "bg-gold-300 text-obsidian"
                      : "border border-white/12 bg-obsidian/60 text-white/70 hover:text-white"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Metraj sonuçları */}
      <div className="mt-8">
        <h3 className="text-xs uppercase tracking-[0.3em] text-gold-200">Metraj sonucu</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-xl border border-white/10 bg-obsidian/50 p-4">
              <p className="text-xs text-white/45">{metric.label}</p>
              <p className="mt-1 text-xl font-semibold text-white">{metric.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 2026 Şantiye ve Geoteknik Saha Analizi */}
      {(pileCapacityTon > 0 || concreteMixerTrips > 0 || cementSilobasCount > 0 || spoilTruckTrips > 0 || rebarCouplerSavingTon > 0) && (
        <div className="mt-8 rounded-2xl border border-gold-300/25 bg-gold-300/[0.04] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 className="text-xs uppercase tracking-[0.25em] text-gold-200 font-semibold flex items-center gap-2">
              <span className="size-2 rounded-full bg-gold-300 animate-pulse" />
              2026 Şantiye &amp; Geoteknik Saha Analizi
            </h3>
            <span className="text-[11px] text-white/50">TBDY 2018 &amp; TS EN Esaslı Ön Değerlendirme</span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-sm">
            {(tool.mode === "fore-kazik" || (isCfa && cfaAnalysis?.suitability !== "not_suitable")) && pileCapacityTon > 0 && (
              <div className="rounded-xl border border-white/10 bg-obsidian/60 p-3.5">
                <p className="text-xs text-white/50">Tahmini Taşıma Gücü (Kazık Başı)</p>
                <p className="mt-1 text-base font-semibold text-gold-100">
                  ~{pileCapacityTon} Ton / Kazık
                </p>
                <p className="mt-1 text-[11px] text-white/45">
                  Toplam grup kapasitesi: ~{tl(pileCapacityTon * count)} Ton ({isCfa ? (cfaSoilClass === "stiff_clay" ? "Katı / ZC" : "Alüvyon / ZD") : soilType === "hard" ? "Sert / ZC" : "Orta / ZD"} zemin)
                </p>
              </div>
            )}

            {concreteMixerTrips > 0 && (
              <div className="rounded-xl border border-white/10 bg-obsidian/60 p-3.5">
                <p className="text-xs text-white/50">Hazır Beton Lojistiği</p>
                <p className="mt-1 text-base font-semibold text-white">
                  ~{concreteMixerTrips} Transmikser
                </p>
                <p className="mt-1 text-[11px] text-white/45">
                  {isCfa && cfaAnalysis
                    ? `8 m³ mikser · %${Math.round((cfaAnalysis.overbreakFactor - 1) * 100)} overbreak + 0,45 m baş kırımı dahil`
                    : "8 m³ mikser kapasitesi · %10–12 kuyu taşma / zayiat dahil"}
                </p>
              </div>
            )}

            {cementSilobasCount > 0 && (
              <div className="rounded-xl border border-white/10 bg-obsidian/60 p-3.5">
                <p className="text-xs text-white/50">Dökme Çimento İntikali</p>
                <p className="mt-1 text-base font-semibold text-white">
                  ~{cementSilobasCount} Silobas ({num(q.cementTon, 1)} Ton)
                </p>
                <p className="mt-1 text-[11px] text-white/45">
                  27 ton silobas kapasitesi · CEM I / CEM III uyumlu
                </p>
              </div>
            )}

            {spoilTruckTrips > 0 && (
              <div className="rounded-xl border border-white/10 bg-obsidian/60 p-3.5">
                <p className="text-xs text-white/50">Pasa / Atık Çamur (Spoil)</p>
                <p className="mt-1 text-base font-semibold text-white">
                  ~{spoilTruckTrips} Hafriyat Kamyonu
                </p>
                <p className="mt-1 text-[11px] text-white/45">
                  ~{num(q.groutM3 * 0.38 * 1.25, 0)} m³ kabarmış pasa bertaraf hacmi
                </p>
              </div>
            )}

            {rebarCouplerSavingTon > 0 && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] p-3.5 sm:col-span-2 lg:col-span-2">
                <p className="text-xs font-semibold text-emerald-300">💡 Mekanik Manşon (Coupler) Tasarrufu</p>
                <p className="mt-1 text-sm text-white/80">
                  12 m üzeri kazıklarda bindirme yerine mekanik manşon kullanımı bu projede yaklaşık{" "}
                  <span className="font-bold text-white">~{num(rebarCouplerSavingTon, 1)} Ton inşaat demiri</span> tasarrufu sağlayabilir.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Maliyet bandı */}
      <div className="mt-8">
        <h3 className="text-xs uppercase tracking-[0.3em] text-gold-200">Ön maliyet aralığı (KDV hariç)</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { label: "Düşük", value: estimate.turnkeyMin, accent: false },
            { label: "Olası", value: estimate.turnkeyPoint, accent: true },
            { label: "Yüksek", value: estimate.turnkeyMax, accent: false }
          ].map((band) => (
            <div
              key={band.label}
              className={`rounded-xl p-5 ${
                band.accent
                  ? "border border-gold-300/30 bg-gold-300/10"
                  : "border border-white/10 bg-obsidian/50"
              }`}
            >
              <p className="text-xs text-white/50">{band.label}</p>
              <p className={`mt-1 text-2xl font-semibold ${band.accent ? "text-gold-200" : "text-white"}`}>
                {tl(band.value)} ₺
              </p>
              {isCfa && q.drillMeters > 0 && (
                <p className="mt-1 text-xs text-white/55">
                  ~{tl(band.value / q.drillMeters)} ₺/m
                </p>
              )}
            </div>
          ))}
        </div>

        {isCfa && cfaAnalysis && q.drillMeters > 0 ? (
          <div className="mt-4 space-y-4">
            {/* Şeffaf 3'lü CFA Kırılımı + KDV Dahil Satırı */}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-obsidian/55 p-4">
                <p className="text-xs text-white/50">1. Sadece CFA İşçilik + Makine</p>
                <p className="mt-1 text-lg font-bold text-gold-200">
                  {tl(cfaAnalysis.laborPerM)} ₺/m <span className="text-xs font-normal text-white/55">(+mob: {tl(cfaAnalysis.laborWithMobPerM)} ₺/m)</span>
                </p>
                <p className="mt-1 text-[11px] text-white/50">
                  Toplam: {tl(estimate.laborOnlyPoint)} ₺ (Mobilizasyon payı: {tl(cfaAnalysis.mobilizationPerM)} ₺/m)
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-obsidian/55 p-4">
                <p className="text-xs text-white/50">2. Tahmini Malzeme (Beton+Pompa+Demir)</p>
                <p className="mt-1 text-lg font-bold text-white">
                  {tl(cfaAnalysis.materialPerM)} ₺/m
                </p>
                <p className="mt-1 text-[11px] text-white/50">
                  Toplam: {tl(estimate.materials)} ₺ · {cfaAnalysis.pumpModeLabel}
                </p>
              </div>
              <div className="rounded-xl border border-gold-300/25 bg-gold-300/[0.06] p-4">
                <p className="text-xs text-gold-200">3. +%20 KDV Dahil Toplam Bütçe</p>
                <p className="mt-1 text-lg font-bold text-white">
                  {tl(cfaAnalysis.turnkeyWithKdv)} ₺
                </p>
                <p className="mt-1 text-[11px] text-white/55">
                  ~{tl(cfaAnalysis.turnkeyWithKdv / q.drillMeters)} ₺/m (KDV dahil · Kasım 2026 rayici)
                </p>
              </div>
            </div>

            {/* Türkiye'de İlk: Canlı CFA vs Fore Kazık Kıyaslama Kartı */}
            <div className="rounded-2xl border border-gold-300/30 bg-white/[0.03] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-gold-200">
                  ⚖️ Aynı Projede CFA Kazık vs. Klasik Fore Kazık Kıyaslaması
                </h4>
                <span className="text-[11px] text-white/50">
                  {count} adet × {depth} m (Ø{diameter} cm) · {cfaGroundwater === "dry" ? "Kuru zemin" : "Yüksek YASS (bentonit/kılıf farkı dahil)"}
                </span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3 text-sm">
                <div className="rounded-xl border border-white/10 bg-obsidian/60 p-3.5">
                  <p className="text-xs text-white/50">Proje Süresi (Makine Günü)</p>
                  <p className="mt-1 text-base font-bold text-emerald-300">
                    CFA: {q.rigDays} gün <span className="text-xs font-normal text-white/55">vs Fore: {cfaAnalysis.comparison.foreKazikDays} gün</span>
                  </p>
                  <p className="mt-1 text-[11px] text-white/60">
                    {cfaAnalysis.comparison.daysSaved > 0
                      ? `~${cfaAnalysis.comparison.daysSaved} iş günü daha hızlı şantiye teslimi`
                      : "Benzer şantiye süresi"}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-obsidian/60 p-3.5">
                  <p className="text-xs text-white/50">Birim Maliyet Kıyaslaması (KDV Hariç)</p>
                  <p className="mt-1 text-base font-bold text-white">
                    CFA: {tl(cfaAnalysis.turnkeyPerM)} ₺/m <span className="text-xs font-normal text-white/55">vs Fore: {tl(cfaAnalysis.comparison.foreKazikPerM)} ₺/m</span>
                  </p>
                  <p className="mt-1 text-[11px] text-white/60">
                    {cfaAnalysis.comparison.costDeltaPct > 0
                      ? `Tahmini %${cfaAnalysis.comparison.costDeltaPct} (~${tl(cfaAnalysis.comparison.costDeltaTry)} ₺) maliyet avantajı`
                      : cfaAnalysis.comparison.costDeltaPct === 0
                        ? "Malzemeli toplamda başabaş; işçilikte CFA avantajlı"
                        : `Küçük metraj/pompa etkisiyle Fore Kazık ~%${Math.abs(cfaAnalysis.comparison.costDeltaPct)} daha yakın`}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-obsidian/60 p-3.5">
                  <p className="text-xs text-white/50">Şantiye &amp; Çevre Avantajı</p>
                  <p className="mt-1 text-base font-bold text-gold-200">
                    Sıfır Bentonit · Düşük Titreşim
                  </p>
                  <p className="mt-1 text-[11px] text-white/60">
                    Muhafaza borusu ve bentonit çamuru bertarafı gerekmez
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-6 text-white/70">
                {cfaAnalysis.comparison.summaryNote}
              </p>
            </div>
          </div>
        ) : (
          <p className="mt-3 text-sm text-white/55">
            {hasValidEstimate ? (
              <>
                Sadece işçilik + makine (malzeme hariç), olası senaryo:{" "}
                <span className="font-semibold text-white/80">{tl(estimate.laborOnlyPoint)} ₺</span>
              </>
            ) : (
              "Projenizin yaklaşık metraj ve ön maliyetini görmek için yukarıdan çap, boy ve adet ölçülerini girin."
            )}
          </p>
        )}
      </div>

      {/* YER6 Özmal Makine İskontosu & Zemin Optimizasyonu Teklif Kancası */}
      {estimate.turnkeyPoint > 0 && (
        <div className="mt-7 rounded-2xl border border-emerald-500/40 bg-emerald-500/[0.07] p-5 sm:p-6 shadow-[0_0_25px_rgba(16,185,129,0.12)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-400/20 pb-3.5">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-300">
                YER6 Özmal Makine İskontosu &amp; Proje Optimizasyonu
              </span>
            </div>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/20 px-3 py-0.5 text-[11px] font-semibold text-emerald-200">
              15 Dakikada Resmi Kaşeli Teklif
            </span>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1.25fr_1fr] lg:items-center">
            <div className="space-y-2.5">
              <p className="text-base sm:text-lg font-bold text-white leading-snug">
                Doğrudan Taahhüt İskontolu Hedef Bütçe:{" "}
                <span className="text-emerald-300">
                  ~{tl(Math.round(estimate.turnkeyMin * 0.85))} ₺ – {tl(Math.round(estimate.turnkeyPoint * 0.90))} ₺
                </span>
              </p>
              <p className="text-xs sm:text-sm leading-6 text-white/75">
                Yukarıdaki standart piyasa ortalaması üzerinden <strong>aracı taşeron komisyonu olmadan</strong> özmal makine parkurumuzla doğrudan birim fiyat iskontosu uyguluyoruz.
                {(tool.mode === "fore-kazik" || tool.mode === "jet-grout") && (
                  <span>
                    {" "}Ayrıca zemin etüt raporunuz (SPT-N ve yeraltı suyu) uygun ise <strong>Çift Milli DSM (Deep Soil Mixing)</strong> veya kazık boyu optimizasyonu ile bütçeyi{" "}
                    <strong className="text-gold-200">~{tl(Math.round(estimate.turnkeyPoint * 0.60))} ₺ mertebesine (%35–45 tasarruf)</strong> düşürebiliriz.
                  </span>
                )}
              </p>

              {/* Hızlı Numara Bırakma / Geri Arama Kancası */}
              <div className="pt-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-200 mb-2">
                  ⚡ Hızlı Geri Arama &amp; Resmi Teklif Talebi (Mühendisimiz 10 Dk İçinde Arasın):
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="tel"
                    inputMode="tel"
                    placeholder="Telefon numaranız (05xx...)"
                    value={callbackPhone}
                    onChange={(e) => setCallbackPhone(e.target.value)}
                    className="flex-1 rounded-xl border border-white/15 bg-obsidian/80 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-emerald-400"
                  />
                  <input
                    type="text"
                    placeholder="İl / İlçe veya Proje Notu"
                    value={callbackCity}
                    onChange={(e) => setCallbackCity(e.target.value)}
                    className="sm:w-44 rounded-xl border border-white/15 bg-obsidian/80 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-emerald-400"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      trackLead("quick_callback");
                      setCallbackSent(true);
                      const msg =
                        `Merhaba YER6 Geoteknik, ${tool.h1} aracında hesaplama yaptım. Beni arayıp iskontolu resmi teklif verir misiniz?\n` +
                        `• Telefonum: ${callbackPhone || "Belirtilmedi"}\n` +
                        `• Konum / Proje: ${callbackCity || "Belirtilmedi"}\n` +
                        `• Hesaplanan İmalat: ${tool.mode.toUpperCase()} — ${count} adet × ${depth} m (${num(q.drillMeters)} m, Ø${diameter} cm)\n` +
                        `• Piyasa Tahmini: ${tl(estimate.turnkeyPoint)} ₺ | Hedef İskontolu Bütçe: ~${tl(Math.round(estimate.turnkeyMin * 0.85))} ₺`;
                      window.open(`https://wa.me/905323780691?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
                    }}
                    className="rounded-xl bg-gold-300 px-4 py-2.5 text-xs sm:text-sm font-bold text-obsidian transition hover:bg-gold-200 cursor-pointer shrink-0"
                  >
                    {callbackSent ? "✓ Talebiniz İletiliyor" : "Sizi Arayalım & Fiyat Verelim"}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-obsidian/70 p-4">
              <p className="text-xs font-semibold text-white/85">
                📐 Zemin Etüdünüzü (PDF) veya Projenizi (DWG) Gönderin:
              </p>
              <a
                href={`https://wa.me/905323780691?text=${encodeURIComponent(
                  `Merhaba YER6 Geoteknik, sitedeki hesaplama aracınızda ön keşif çıkardım:\n` +
                  `• Yöntem: ${tool.mode.toUpperCase().replace("-", " ")}\n` +
                  `• Metraj: ${count} adet × ${depth} m = ${num(q.drillMeters)} m (Ø${diameter} cm)\n` +
                  `• Zemin: ${soilType === "soft" ? "Yumuşak / Orta (ZD)" : "Sert / Kayalı (ZC)"}\n` +
                  `• Standart Piyasa Tahmini: ${tl(estimate.turnkeyPoint)} ₺\n` +
                  `• YER6 Özmal Makine İskontolu Hedef: ~${tl(Math.round(estimate.turnkeyMin * 0.85))} - ${tl(Math.round(estimate.turnkeyPoint * 0.90))} ₺\n` +
                  `Projemiz / zemin etüdümüz için iskontolu resmi birim fiyat teklifinizi ve DSM/mühendislik optimizasyon görüşünüzü rica ederim.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackLead("whatsapp_priority_box")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/50 transition hover:bg-emerald-500 text-center"
              >
                <Send className="size-4 shrink-0" />
                <span>WhatsApp&apos;tan İskontolu Teklif Al</span>
              </a>
              <a
                href="tel:+905323780691"
                onClick={() => trackLead("phone_priority_box")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold-300/50 bg-gold-300/15 px-4 py-2.5 text-sm font-bold text-gold-200 transition hover:bg-gold-300/25 text-center"
              >
                <Phone className="size-4 shrink-0" />
                <span>Hemen Ara: 0532 378 06 91</span>
              </a>
              <p className="text-[11px] text-center text-white/50">
                Ücretsiz Zemin Etüdü İncelemesi · Türkiye Geneli 81 İl Şantiye Mobilizasyonu
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Uyarı — etütsüz karar verilmez */}
      <div className="mt-7 rounded-xl border border-amber-300/20 bg-amber-300/[0.06] p-5">
        <p className="text-sm font-semibold text-amber-200">
          {isCfa ? "Şeffaflık Notu: Fiyata Dahil Olmayan Kalemler ve Ön Değerlendirme" : "Bu bir ön değerlendirmedir"}
        </p>
        <p className="mt-2 text-sm leading-6 text-white/60">
          {isCfa
            ? "Yukarıdaki hesap Kasım 2026 Türkiye piyasa rayiçleri ile ön bütçe göstermek içindir. %20 KDV (ayrı satırda gösterilir), kazık başı kırımı, pasa/hafriyat saha dışı döküm nakliyesi, PIT/statik yükleme testleri, çalışma platformu (grobeton/stabilize dolgu) ile zemin etüdü ve statik proje bedeli hariçtir. Kesin teklif zemin etüt sondaj loglarına göre verilir."
            : "Sonuçlar yaklaşık metraj ve büyüklük mertebesi göstermek içindir. Kesin metraj, yöntem seçimi ve fiyat; zemin etüdü, projelendirme ve saha keşfi sonrasında belirlenir. Zemin etüdü olmadan uygulama kararı verilmemelidir."}
        </p>
      </div>

      {/* Eylemler */}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => {
            trackLead("ai_analysis_button");
            const methodLabel = tool.mode.toUpperCase().replace("-", " ");
            const prompt = hasValidEstimate
              ? `Seçtiğim metraj: ${methodLabel} (Çap: Ø${diameter} cm, Boy: ${depth} m, Adet: ${count} adet, Zemin: ${soilType === "soft" ? "Yumuşak/Orta (ZD)" : "Sert/Kayalı (ZC)"}). Bu imalat için zemin sınıfı, şantiye riskleri ve çimento/beton optimizasyonu hakkında teknik bilgi verir misiniz?`
              : `${methodLabel} uygulaması için zemin sınıfı, şantiye riskleri, birim fiyat etkenleri ve tasarım optimizasyonu hakkında teknik bilgi verir misiniz?`;
            window.dispatchEvent(new CustomEvent("yer6:ai-query", { detail: prompt }));
            const el = document.getElementById("geotech-ai-engineer");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-2 rounded-full border border-gold-300/60 bg-gold-400/20 px-5 py-2.5 text-sm font-semibold text-gold-100 shadow-[0_0_15px_rgba(226,181,76,0.25)] transition hover:bg-gold-400/30 cursor-pointer"
        >
          <Bot className="size-4 shrink-0 text-gold-300" />
          <span>Bu Metrajı YER6 AI ile Analiz Et</span>
        </button>
        <a
          href={`https://wa.me/905323780691?text=${encodeURIComponent(
            hasValidEstimate
              ? `Merhaba YER6 Geoteknik, ${tool.h1} üzerinden bir ön keşif hesapladım:\n` +
                `• İmalat Yöntemi: ${tool.mode.toUpperCase().replace("-", " ")}\n` +
                `• Metraj: ${count} adet × ${depth} m (${num(q.drillMeters)} m)\n` +
                `• Çap: Ø${diameter} cm\n` +
                `• Zemin: ${soilType === "soft" ? "Yumuşak / Orta (ZD)" : "Sert / Kayalı (ZC)"}\n` +
                `• Tahmini Bütçe Bandı: ${tl(estimate.turnkeyMin)} - ${tl(estimate.turnkeyMax)} ₺ (2026 Q3/Q4 Revizyonu)\n` +
                `Bu proje için zemin etüdümüzü paylaşmak ve resmi birim fiyat teklifi almak istiyorum.`
              : `Merhaba YER6 Geoteknik, ${tool.h1} sayfanızdan ulaşıyorum. Projemiz / zemin etüdümüz için resmi birim fiyat teklifi ve mühendislik değerlendirmesi almak istiyorum.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackLead("whatsapp_bottom_button")}
          className="inline-flex max-w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 sm:px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-950/30 transition hover:bg-emerald-500 text-center"
        >
          <Send className="size-4 shrink-0" />
          <span>WhatsApp ile Teklif Al</span>
        </a>
        <button
          type="button"
          onClick={() => {
            trackLead("pdf_download");
            downloadPdf();
          }}
          disabled={pdfBusy || !hasValidEstimate}
          title={!hasValidEstimate ? "PDF raporu oluşturmak için önce çap, boy ve adet girin" : undefined}
          className="inline-flex items-center gap-2 rounded-full bg-gold-300 px-5 py-2.5 text-sm font-semibold text-obsidian transition hover:bg-gold-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {pdfBusy ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
          Ön Fizibilite Raporu (PDF)
        </button>
        <button
          type="button"
          onClick={copyLink}
          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-5 py-2.5 text-sm text-white/75 transition hover:text-white"
        >
          <Link2 className="size-4" />
          {copied ? "Bağlantı kopyalandı" : "Sonucu paylaş"}
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-5 py-2.5 text-sm text-white/75 transition hover:text-white"
        >
          <RotateCcw className="size-4" />
          Sıfırla
        </button>
        <a
          href="tel:+905323780691"
          onClick={() => trackLead("phone_bottom_button")}
          className="inline-flex items-center gap-2 rounded-full border border-gold-300/40 bg-gold-300/10 px-5 py-2.5 text-sm font-semibold text-gold-200 transition hover:bg-gold-300/20"
        >
          <Phone className="size-4" />
          0532 378 06 91
        </a>
      </div>
    </div>
  );
}
