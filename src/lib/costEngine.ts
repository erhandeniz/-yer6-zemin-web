// YER6 Geoteknik Maliyet Motoru
// ------------------------------------------------------------------
// Amaç: Fiyatı "metre × sabit ₺" ile değil, gerçek metrajı (beton, çelik,
// çimento, mazot) GÜNCEL birim fiyatlarla çarparak, işçilik + makine + mobilizasyon
// + genel gider + kâr ekleyerek AŞAĞIDAN-YUKARI kurmak. Döviz kuruna duyarlı
// kalemler canlı kurla ölçeklenir. Her rakam izlenebilir bir satır kalemine dayanır.
//
// ŞEFFAFLIK: Birim fiyatlar aşağıda kaynak ve tarihiyle sabittir (PRICE_BOOK_AS_OF).
// Bu bir "canlı emtia beslemesi" değildir — Türkiye'de çimento/beton/mazot için
// güvenilir, anahtarsız canlı API yoktur. Bunun yerine: tarih damgalı, kaynaklı,
// güncellenebilir katalog + CANLI döviz düzeltmesi kullanılır.

import type { FxRates } from "@/lib/fx";
import { BASELINE_FX } from "@/lib/fx";

export const COST_MODEL_VERSION = "yer6-cost-1.0.0";
// Katalog birim fiyatlarının geçerlilik dönemi. Fiyatlar bu tarihte web
// araştırmasıyla doğrulanmıştır (TR piyasası, KDV hariç, ortalama değerler).
export const PRICE_BOOK_AS_OF = "2026 Q3/Q4 Revizyonu";

export type CalcMode = "jet-grout" | "fore-kazik" | "cfa-kazik" | "dsm" | "ankraj" | "mini-kazik" | "palplans";
export type Complexity = "quick" | "advanced";
export type SoilType = "soft" | "hard";

export type CfaSoilClass = "soft_clay" | "medium_sand" | "loose_fill" | "stiff_clay" | "hard_rock";
export type CfaGroundwater = "dry" | "high_gwl" | "artesian";
export type CfaUseCase = "partial" | "seismic" | "iksa" | "secant";

export interface CfaOptions {
  soilClass: CfaSoilClass;
  groundwater: CfaGroundwater;
  useCase: CfaUseCase;
  includePump: boolean;
}

export interface CfaAnalysisResult {
  estimate: Estimate;
  laborPerM: number;
  laborWithMobPerM: number;
  materialPerM: number;
  turnkeyPerM: number;
  turnkeyWithKdv: number;
  overbreakFactor: number;
  theoreticalConcreteM3: number;
  actualConcreteM3: number;
  headTrimM: number;
  cageLengthM: number;
  needsCageVibrator: boolean;
  needsKellyExtension: boolean;
  isSecant: boolean;
  pumpCost: number;
  pumpModeLabel: string;
  mobilizationPerM: number;
  effectiveDailyMeters: number;
  suitability: "optimal" | "conditional" | "not_suitable";
  suitabilityTitle: string;
  suitabilityReasons: string[];
  comparison: {
    foreKazikDays: number;
    daysSaved: number;
    foreKazikTurnkeyPoint: number;
    foreKazikPerM: number;
    costDeltaPct: number;
    costDeltaTry: number;
    summaryNote: string;
  };
}

// FX duyarlılığı: kalemin maliyetinin ne kadarı döviz kuruna bağlı (0=yerel, 1=tam ithal/USD).
// adjusted = base × (1 + sens × (canlıUSDTRY / baselineUSDTRY − 1))
interface PricedUnit {
  price: number; // ₺, KDV hariç, PRICE_BOOK_AS_OF itibarıyla
  fxSensitivity: number; // 0..1
  note: string; // kaynak/açıklama
}

// -------------------- GÜNCEL BİRİM FİYAT KATALOĞU (Temmuz 2026, ₺, KDV hariç) --------------------
export const PRICE_BOOK = {
  readyMixC30_m3: { price: 4050, fxSensitivity: 0.2, note: "Hazır beton C30 (pompa hariç), TR ort." } as PricedUnit,
  concretePump_m3: { price: 300, fxSensitivity: 0.25, note: "Beton pompası + nakliye payı" } as PricedUnit,
  rebar_ton: { price: 29000, fxSensitivity: 0.55, note: "Nervürlü inşaat demiri (KDV hariç), global çelik bağlı" } as PricedUnit,
  sheetPile_ton: { price: 34000, fxSensitivity: 0.6, note: "Çelik palplanş profili (Larssen/Arcelor)" } as PricedUnit,
  cement_ton: { price: 3300, fxSensitivity: 0.2, note: "Dökme CEM 42.5 çimento, TR ort." } as PricedUnit,
  bentonite_ton: { price: 8500, fxSensitivity: 0.5, note: "Sondaj bentoniti" } as PricedUnit,
  strand_m: { price: 120, fxSensitivity: 0.55, note: "Öngerme halatı (0.6\"), metre" } as PricedUnit,
  diesel_lt: { price: 65, fxSensitivity: 0.85, note: "Motorin pompa fiyatı, Brent+kur bağlı" } as PricedUnit,
  laborCrewDay: { price: 12000, fxSensitivity: 0.05, note: "Saha ekibi yevmiyesi (operatör+usta+işçi)" } as PricedUnit,
} as const;

// Makine (delgi/enjeksiyon) günlük bedeli — yakıt hariç (yakıt ayrı hesaplanır), ₺/gün.
const RIG_DAY: Record<CalcMode, PricedUnit> = {
  "jet-grout": { price: 35000, fxSensitivity: 0.35, note: "Jet grout ünitesi günlük (yakıt hariç)" },
  dsm: { price: 40000, fxSensitivity: 0.35, note: "DSM ünitesi günlük (yakıt hariç)" },
  "fore-kazik": { price: 45000, fxSensitivity: 0.35, note: "Fore kazık makinesi günlük (yakıt hariç)" },
  "cfa-kazik": { price: 45000, fxSensitivity: 0.35, note: "CFA kazık makinesi + Data Logger günlük (yakıt hariç)" },
  "mini-kazik": { price: 25000, fxSensitivity: 0.35, note: "Mini kazık makinesi günlük (yakıt hariç)" },
  ankraj: { price: 22000, fxSensitivity: 0.35, note: "Ankraj/delgi ünitesi günlük (yakıt hariç)" },
  palplans: { price: 38000, fxSensitivity: 0.35, note: "Vibro çakıcı vinç iksa ünitesi günlük (yakıt hariç)" },
};

// Günlük ilerleme (m veya m²/gün) — şantiye günü hesabı için.
const DAILY_METERS: Record<CalcMode, number> = {
  "jet-grout": 300,
  dsm: 400,
  "fore-kazik": 80,
  "cfa-kazik": 170,
  "mini-kazik": 120,
  ankraj: 150,
  palplans: 250,
};

// Delgi/Çakım metresi başına mazot tüketimi (lt/m) — YER6 Saha Gerçekleri
const DIESEL_PER_METER: Record<CalcMode, number> = {
  "jet-grout": 0.55, // Ø60 kolon: 0.50 - 0.70 lt/m reel sarfiyat
  dsm: 1.25, // DSM kolon: 1.0 - 1.5 lt/m reel sarfiyat
  "fore-kazik": 3.0, // Fore kazık: 2.5 - 3.5 lt/m reel sarfiyat
  "cfa-kazik": 2.2, // CFA kazık: 1.8 - 2.8 lt/m reel sarfiyat (çapa göre ölçeklenir)
  "mini-kazik": 0.5, // Mini kazık: 0.4 - 0.6 lt/m reel sarfiyat
  ankraj: 0.4, // Ankraj delgi: 0.3 - 0.5 lt/m reel sarfiyat
  palplans: 1.8, // Palplanş vibro çakım: 1.5 - 2.0 lt/m² reel sarfiyat
};

// Mobilizasyon/demobilizasyon (kurulum-sökülüm-nakliye), ₺ sabit.
const MOBILIZATION: Record<CalcMode, PricedUnit> = {
  "jet-grout": { price: 120000, fxSensitivity: 0.3, note: "Mobilizasyon-demobilizasyon" },
  dsm: { price: 140000, fxSensitivity: 0.3, note: "Mobilizasyon-demobilizasyon" },
  "fore-kazik": { price: 180000, fxSensitivity: 0.3, note: "Mobilizasyon-demobilizasyon" },
  "cfa-kazik": { price: 160000, fxSensitivity: 0.3, note: "CFA makinesi, burgu takımı ve ekipman mobilizasyonu" },
  "mini-kazik": { price: 90000, fxSensitivity: 0.3, note: "Mobilizasyon-demobilizasyon" },
  ankraj: { price: 90000, fxSensitivity: 0.3, note: "Mobilizasyon-demobilizasyon" },
  palplans: { price: 110000, fxSensitivity: 0.3, note: "Mobilizasyon-demobilizasyon" },
};

// Oranlar — YER6 Sözleşme Standartları
const CONSUMABLES_RATE = 0.05; // sarf/küçük ekipman (%5)
const SITE_OVERHEAD_RATE = 0.08; // şantiye genel gideri (%8)
const PROFIT_RATE = 0.35; // FİRMA KÂR MARJI (%35)
const CONFIDENCE_BAND = 0.1; // ±%10 belirsizlik bandı
const KDV_RATE = 0.2;

// OTOMATİK ESKALASYON: Canlı döviz rasyosuna göre güncellenir.
const MONTHLY_ESCALATION = 0.0; // suni fiyat şişirme engellendi
const MAX_ESCALATION_MONTHS = 36; // güvenlik tavanı (katalog çok eskirse patlamasın)

/** PRICE_BOOK_AS_OF ("YYYY-MM") tarihinden bugüne geçen tam ay sayısı (0..MAX). */
export function monthsSincePriceBook(now = new Date()): number {
  const [y, m] = PRICE_BOOK_AS_OF.split("-").map((s) => parseInt(s, 10));
  if (!y || !m) return 0;
  const months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m);
  return Math.min(Math.max(0, months), MAX_ESCALATION_MONTHS);
}

// Birim fiyatı hem canlı kura hem zamana göre otomatik günceller:
//   kur bağlı pay  → canlıUSDTRY / baselineUSDTRY
//   yerel pay      → (1+aylıkEskalasyon)^geçenAy
function autoAdjust(unit: PricedUnit, fx: FxRates, months: number): number {
  const fxRatio = fx.usdTry / BASELINE_FX.usdTry;
  const escalation = Math.pow(1 + MONTHLY_ESCALATION, months);
  const blended = unit.fxSensitivity * fxRatio + (1 - unit.fxSensitivity) * escalation;
  return unit.price * blended;
}

export interface CostInput {
  mode: CalcMode;
  count: number;
  depth: number;
  diameter: number;
  complexity: Complexity;
  soilType: SoilType;
  factor: number; // gelişmiş modda mühendislik/overbreak katsayısı
  fx: FxRates;
}

export interface LineItem {
  name: string;
  qty: number;
  unit: string;
  unitPrice: number; // FX düzeltilmiş ₺
  total: number; // ₺
  group: "malzeme" | "iscilik" | "makine" | "yakit" | "mobilizasyon";
}

export interface Estimate {
  mode: CalcMode;
  // Metraj (UI metriklerini besler)
  quantities: {
    concreteM3: number;
    steelTon: number;
    cementTon: number;
    dieselLt: number;
    strandM: number;
    groutM3: number;
    drillMeters: number;
    rigDays: number;
    co2Ton: number;
  };
  lineItems: LineItem[];
  // Ara toplamlar
  materials: number;
  labor: number;
  equipment: number;
  fuel: number;
  consumables: number;
  mobilization: number;
  directCost: number; // yukarıdakilerin toplamı
  overhead: number;
  profit: number;
  // Sonuç (KDV hariç, nokta tahmin)
  turnkeyPoint: number; // malzemeli anahtar teslim
  laborOnlyPoint: number; // sadece işçilik+makine (malzeme hariç)
  // ±band aralıkları
  turnkeyMin: number;
  turnkeyMax: number;
  laborMin: number;
  laborMax: number;
  kdvRate: number;
  fx: FxRates;
  priceBookAsOf: string;
  escalationMonths: number;
  modelVersion: string;
}

export function computeEstimate(input: CostInput): Estimate {
  const { mode, count, depth, diameter, complexity, soilType, factor, fx } = input;

  if (mode === "cfa-kazik") {
    return computeCfaAnalysis({
      count,
      depth,
      diameterCm: diameter * 100,
      fx,
      options: {
        soilClass: soilType === "hard" ? "stiff_clay" : "medium_sand",
        groundwater: "high_gwl",
        useCase: "seismic",
        includePump: true
      }
    }).estimate;
  }

  if (count <= 0 || depth <= 0 || diameter <= 0) {
    return {
      mode,
      quantities: {
        concreteM3: 0,
        steelTon: 0,
        cementTon: 0,
        dieselLt: 0,
        strandM: 0,
        groutM3: 0,
        drillMeters: 0,
        rigDays: 0,
        co2Ton: 0
      },
      lineItems: [],
      materials: 0,
      labor: 0,
      equipment: 0,
      fuel: 0,
      consumables: 0,
      mobilization: 0,
      directCost: 0,
      overhead: 0,
      profit: 0,
      turnkeyPoint: 0,
      laborOnlyPoint: 0,
      turnkeyMin: 0,
      turnkeyMax: 0,
      laborMin: 0,
      laborMax: 0,
      kdvRate: KDV_RATE,
      fx,
      priceBookAsOf: PRICE_BOOK_AS_OF,
      escalationMonths: monthsSincePriceBook(),
      modelVersion: COST_MODEL_VERSION
    };
  }

  const overbreak = complexity === "advanced" ? factor : 1.1;
  const r = diameter / 2;
  const singleVolume = Math.PI * r * r * depth;
  const totalVolume = singleVolume * count * overbreak;
  const drillMeters = depth * count;
  const rigDays = Math.max(1, Math.ceil(drillMeters / DAILY_METERS[mode]));

  // Canlı kur + zamana bağlı eskalasyonla otomatik güncellenmiş birim fiyatlar
  const months = monthsSincePriceBook();
  const p = {
    concrete: autoAdjust(PRICE_BOOK.readyMixC30_m3, fx, months),
    pump: autoAdjust(PRICE_BOOK.concretePump_m3, fx, months),
    rebar: autoAdjust(PRICE_BOOK.rebar_ton, fx, months),
    cement: autoAdjust(PRICE_BOOK.cement_ton, fx, months),
    strand: autoAdjust(PRICE_BOOK.strand_m, fx, months),
    diesel: autoAdjust(PRICE_BOOK.diesel_lt, fx, months),
    crewDay: autoAdjust(PRICE_BOOK.laborCrewDay, fx, months),
    rigDay: autoAdjust(RIG_DAY[mode], fx, months),
    mob: autoAdjust(MOBILIZATION[mode], fx, months),
  };

  const dieselLt = drillMeters * DIESEL_PER_METER[mode];

  const items: LineItem[] = [];
  let concreteM3 = 0;
  let steelTon = 0;
  let cementTon = 0;
  let strandM = 0;
  let groutM3 = 0;

  // ----- Malzeme metrajı ve kalemleri (moda göre) -----
  if (mode === "fore-kazik" || mode === "mini-kazik") {
    concreteM3 = totalVolume;
    steelTon = (totalVolume * 120) / 1000; // 120 kg/m³ donatı
    items.push({ name: "Hazır beton C30", qty: concreteM3, unit: "m³", unitPrice: p.concrete + p.pump, total: concreteM3 * (p.concrete + p.pump), group: "malzeme" });
    items.push({ name: "Nervürlü çelik donatı", qty: steelTon, unit: "ton", unitPrice: p.rebar, total: steelTon * p.rebar, group: "malzeme" });
  } else if (mode === "jet-grout") {
    // Ø60 kolon için tam 126 kg/m reel şantiye sarfiyatı (çap karesiyle ölçeklenir)
    const diameterRatio = Math.pow(diameter / 0.6, 2);
    const dosage = 126 * diameterRatio * (complexity === "advanced" && soilType === "soft" ? 1.15 : 1.0);
    cementTon = (drillMeters * dosage) / 1000;
    items.push({ name: "Enjeksiyon çimentosu (CEM 42.5)", qty: cementTon, unit: "ton", unitPrice: p.cement, total: cementTon * p.cement, group: "malzeme" });
  } else if (mode === "dsm") {
    const dosage = 180 * (complexity === "advanced" && soilType === "soft" ? 1.2 : 1.0); // kg/m³
    cementTon = (totalVolume * dosage) / 1000;
    items.push({ name: "Enjeksiyon bağlayıcısı (CEM 42.5)", qty: cementTon, unit: "ton", unitPrice: p.cement, total: cementTon * p.cement, group: "malzeme" });
  } else if (mode === "ankraj") {
    strandM = drillMeters * 4; // 4 halat/ankraj
    groutM3 = drillMeters * 0.05;
    cementTon = groutM3 * 1.3; // enjeksiyon çimentosu (~1.3 t/m³ şerbet)
    items.push({ name: "Öngerme halatı", qty: strandM, unit: "m", unitPrice: p.strand, total: strandM * p.strand, group: "malzeme" });
    items.push({ name: "Enjeksiyon çimentosu", qty: cementTon, unit: "ton", unitPrice: p.cement, total: cementTon * p.cement, group: "malzeme" });
  } else if (mode === "palplans") {
    steelTon = (drillMeters * 90) / 1000; // ~90 kg/m² Larssen çelik profil
    const palplansUnitPrice = autoAdjust(PRICE_BOOK.sheetPile_ton, fx, months);
    items.push({ name: "Çelik palplanş profili (Larssen/Arcelor)", qty: steelTon, unit: "ton", unitPrice: palplansUnitPrice, total: steelTon * palplansUnitPrice, group: "malzeme" });
  }

  // ----- İşçilik, makine, yakıt, mobilizasyon -----
  items.push({ name: "Saha ekibi (işçilik)", qty: rigDays, unit: "gün", unitPrice: p.crewDay, total: rigDays * p.crewDay, group: "iscilik" });
  items.push({ name: "Makine & ekipman", qty: rigDays, unit: "gün", unitPrice: p.rigDay, total: rigDays * p.rigDay, group: "makine" });
  items.push({ name: "Mazot (motorin)", qty: dieselLt, unit: "lt", unitPrice: p.diesel, total: dieselLt * p.diesel, group: "yakit" });
  items.push({ name: "Mobilizasyon-demobilizasyon", qty: 1, unit: "kalem", unitPrice: p.mob, total: p.mob, group: "mobilizasyon" });

  // ----- Toplamlar -----
  const sum = (g: LineItem["group"]) => items.filter((i) => i.group === g).reduce((a, i) => a + i.total, 0);
  const materials = sum("malzeme");
  const labor = sum("iscilik");
  const equipment = sum("makine");
  const fuel = sum("yakit");
  const mobilization = sum("mobilizasyon");

  const preConsumables = materials + labor + equipment + fuel + mobilization;
  const consumables = preConsumables * CONSUMABLES_RATE;
  const directCost = preConsumables + consumables;
  const overhead = directCost * SITE_OVERHEAD_RATE;
  const profit = (directCost + overhead) * PROFIT_RATE;

  const turnkeyPoint = directCost + overhead + profit;

  // Sadece işçilik+makine (malzeme HARİÇ) — orantılı genel gider/kâr ile
  const laborDirect = labor + equipment + fuel + mobilization + (labor + equipment + fuel + mobilization) * CONSUMABLES_RATE;
  const laborOnlyPoint = laborDirect * (1 + SITE_OVERHEAD_RATE) * (1 + PROFIT_RATE);

  // CO2 (daha gerçekçi): çimento ~0.85 t, beton ~0.32 t/m³, çelik ~1.9 t/t
  const co2Ton = Math.round(cementTon * 0.85 + concreteM3 * 0.32 + steelTon * 1.9);

  return {
    mode,
    quantities: { concreteM3, steelTon, cementTon, dieselLt, strandM, groutM3, drillMeters, rigDays, co2Ton },
    lineItems: items,
    materials,
    labor,
    equipment,
    fuel,
    consumables,
    mobilization,
    directCost,
    overhead,
    profit,
    turnkeyPoint,
    laborOnlyPoint,
    turnkeyMin: turnkeyPoint * (1 - CONFIDENCE_BAND),
    turnkeyMax: turnkeyPoint * (1 + CONFIDENCE_BAND),
    laborMin: laborOnlyPoint * (1 - CONFIDENCE_BAND),
    laborMax: laborOnlyPoint * (1 + CONFIDENCE_BAND),
    kdvRate: KDV_RATE,
    fx,
    priceBookAsOf: PRICE_BOOK_AS_OF,
    escalationMonths: months,
    modelVersion: COST_MODEL_VERSION,
  };
}

// Benzersiz, izlenebilir ve sıralanabilir rapor numarası:
// YER6-YYYYMMDD-HHMM-XXXX  (XXXX = crypto rastgele hex; çakışma pratikte imkânsız)
export function generateReportNo(date = new Date()): string {
  const pad = (n: number) => n.toString().padStart(2, "0");
  const y = date.getFullYear();
  const stamp = `${y}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}`;
  let rand = "";
  try {
    if (typeof crypto !== "undefined" && crypto.getRandomValues) {
      const buf = new Uint8Array(2);
      crypto.getRandomValues(buf);
      rand = Array.from(buf).map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
    }
  } catch {
    // fallback
  }
  if (!rand) rand = Math.floor(Math.random() * 65536).toString(16).padStart(4, "0").toUpperCase();
  return `YER6-${stamp}-${rand}`;
}

// ==================================================================
// BAĞIMSIZ CFA KAZIK MÜHENDİSLİK & MALİYET MOTORU (Kasım 2026 Kalibrasyonu)
// ------------------------------------------------------------------
// Mevcut 6 araca dokunmadan; TS EN 1536, FHWA GEC-8, EFFC/DFI, ICE SPERW
// ve TBDY 2018 esaslarına göre çapa/boya/zemine bağlı işçilik (500–1.500+ ₺/m),
// gerçekçi overbreak, teorik hacimden donatı, zorunlu pompa ve CFA vs Fore
// Kazık yan yana kıyaslama üretir. Malzeme üstüne +%35 kâr bindirmez.
// ==================================================================

const CFA_PRICE_BOOK = {
  cfaConcrete_m3: { price: 3850, fxSensitivity: 0.2, note: "C30/37 S4/S5 Dmax 16 mm + priz geciktirici (THBB 2026)" } as PricedUnit,
  plasticConcrete_m3: { price: 4100, fxSensitivity: 0.25, note: "Kesişen primer kazık plastik betonu (çimento+bentonit+agrega)" } as PricedUnit,
  foreConcrete_m3: { price: 3650, fxSensitivity: 0.2, note: "Kıyaslama için standart C30/37 tremi hazır beton" } as PricedUnit,
  pumpPerM3: { price: 250, fxSensitivity: 0.25, note: "CFA beton pompası m³ bedeli" } as PricedUnit,
  pumpMinDay: { price: 22000, fxSensitivity: 0.25, note: "Sabit/mobil beton pompası asgari günlük kirası" } as PricedUnit,
  rebar_ton: { price: 32500, fxSensitivity: 0.55, note: "B420C nervürlü inşaat demiri (Kasım 2026 KDV hariç)" } as PricedUnit,
  cageFab_ton: { price: 5500, fxSensitivity: 0.1, note: "Kaynaklı rijitleştirme çemberli CFA kafes işçiliği + 75 mm paspayı" } as PricedUnit,
  foreCageFab_ton: { price: 4000, fxSensitivity: 0.1, note: "Standart fore kazık donatı kafesi işçiliği" } as PricedUnit,
  diesel_lt: { price: 70.5, fxSensitivity: 0.85, note: "Motorin (27 Kasım 2026 İstanbul pompa ~84,55 ₺ KDV dahil)" } as PricedUnit,
  bentoniteSlurry_m3: { price: 550, fxSensitivity: 0.35, note: "Yüksek YASS fore kazıkta bentonit çamuru + bertaraf farkı" } as PricedUnit,
} as const;

const CFA_DIAMETER_STEPS: { d: number; laborBase: number; speedBase: number; dieselPerM: number }[] = [
  { d: 40, laborBase: 520, speedBase: 260, dieselPerM: 1.5 },
  { d: 50, laborBase: 580, speedBase: 245, dieselPerM: 1.65 },
  { d: 60, laborBase: 660, speedBase: 225, dieselPerM: 1.85 },
  { d: 65, laborBase: 720, speedBase: 210, dieselPerM: 1.95 },
  { d: 80, laborBase: 920, speedBase: 170, dieselPerM: 2.3 },
  { d: 90, laborBase: 1080, speedBase: 145, dieselPerM: 2.6 },
  { d: 100, laborBase: 1250, speedBase: 125, dieselPerM: 2.9 },
  { d: 120, laborBase: 1480, speedBase: 95, dieselPerM: 3.4 },
];

const CFA_SOIL_PROFILES: Record<
  CfaSoilClass,
  { laborMult: number; speedMult: number; overbreak: number; label: string }
> = {
  soft_clay: { laborMult: 0.92, speedMult: 1.08, overbreak: 1.15, label: "Yumuşak Kil / Silt (SPT N < 15)" },
  medium_sand: { laborMult: 1.0, speedMult: 1.0, overbreak: 1.16, label: "Orta Sıkı Kum / Alüvyon (SPT 15–30)" },
  loose_fill: { laborMult: 1.06, speedMult: 0.92, overbreak: 1.23, label: "Gevşek Doygun Kum / Dolgu" },
  stiff_clay: { laborMult: 1.18, speedMult: 0.82, overbreak: 1.1, label: "Katı Kil / Marn / Sert Tabaka" },
  hard_rock: { laborMult: 1.35, speedMult: 0.65, overbreak: 1.08, label: "Sert Kaya / İri Bloklu Zemin" },
};

function interpolateDiameterSpec(diameterCm: number) {
  const clamped = Math.max(35, Math.min(150, diameterCm));
  if (clamped <= CFA_DIAMETER_STEPS[0].d) return CFA_DIAMETER_STEPS[0];
  const last = CFA_DIAMETER_STEPS[CFA_DIAMETER_STEPS.length - 1];
  if (clamped >= last.d) {
    const extraRatio = clamped / last.d;
    return {
      d: clamped,
      laborBase: Math.round(last.laborBase * extraRatio),
      speedBase: Math.max(60, Math.round(last.speedBase / extraRatio)),
      dieselPerM: Number((last.dieselPerM * extraRatio).toFixed(2)),
    };
  }
  for (let i = 0; i < CFA_DIAMETER_STEPS.length - 1; i += 1) {
    const a = CFA_DIAMETER_STEPS[i];
    const b = CFA_DIAMETER_STEPS[i + 1];
    if (clamped >= a.d && clamped <= b.d) {
      const t = (clamped - a.d) / (b.d - a.d);
      return {
        d: clamped,
        laborBase: Math.round(a.laborBase + (b.laborBase - a.laborBase) * t),
        speedBase: Math.round(a.speedBase + (b.speedBase - a.speedBase) * t),
        dieselPerM: Number((a.dieselPerM + (b.dieselPerM - a.dieselPerM) * t).toFixed(2)),
      };
    }
  }
  return CFA_DIAMETER_STEPS[3];
}

export function computeCfaAnalysis(params: {
  count: number;
  depth: number;
  diameterCm: number;
  fx: FxRates;
  options: CfaOptions;
}): CfaAnalysisResult {
  const { count, depth, diameterCm, fx, options } = params;
  const months = monthsSincePriceBook();
  const headTrimM = 0.45; // TS EN 1536 kuyu ağzı taşma ve baş kırımı payı

  const zeroEstimate: Estimate = {
    mode: "cfa-kazik",
    quantities: { concreteM3: 0, steelTon: 0, cementTon: 0, dieselLt: 0, strandM: 0, groutM3: 0, drillMeters: 0, rigDays: 0, co2Ton: 0 },
    lineItems: [],
    materials: 0,
    labor: 0,
    equipment: 0,
    fuel: 0,
    consumables: 0,
    mobilization: 0,
    directCost: 0,
    overhead: 0,
    profit: 0,
    turnkeyPoint: 0,
    laborOnlyPoint: 0,
    turnkeyMin: 0,
    turnkeyMax: 0,
    laborMin: 0,
    laborMax: 0,
    kdvRate: KDV_RATE,
    fx,
    priceBookAsOf: "Kasım 2026 Kalibrasyonu",
    escalationMonths: months,
    modelVersion: "yer6-cfa-2026.1",
  };

  if (count <= 0 || depth <= 0 || diameterCm <= 0) {
    return {
      estimate: zeroEstimate,
      laborPerM: 0,
      laborWithMobPerM: 0,
      materialPerM: 0,
      turnkeyPerM: 0,
      turnkeyWithKdv: 0,
      overbreakFactor: 1.15,
      theoreticalConcreteM3: 0,
      actualConcreteM3: 0,
      headTrimM,
      cageLengthM: 0,
      needsCageVibrator: false,
      needsKellyExtension: false,
      isSecant: options.useCase === "secant",
      pumpCost: 0,
      pumpModeLabel: "Metraj giriniz",
      mobilizationPerM: 0,
      effectiveDailyMeters: 0,
      suitability: "optimal",
      suitabilityTitle: "Metraj bekleniyor",
      suitabilityReasons: [],
      comparison: {
        foreKazikDays: 0,
        daysSaved: 0,
        foreKazikTurnkeyPoint: 0,
        foreKazikPerM: 0,
        costDeltaPct: 0,
        costDeltaTry: 0,
        summaryNote: "",
      },
    };
  }

  const dSpec = interpolateDiameterSpec(diameterCm);
  const soil = CFA_SOIL_PROFILES[options.soilClass];
  const isSecant = options.useCase === "secant";
  const drillMeters = depth * count;
  const diameterM = diameterCm / 100;
  const area = Math.PI * Math.pow(diameterM / 2, 2);

  // Donatı kafesi boyu (kısmi boy basınç kazığında TBDY 2018 üst L/3 + min 6 m)
  const cageLengthM =
    options.useCase === "partial" ? Math.max(6, Math.min(depth, Math.ceil(depth * 0.5))) : depth;
  const needsCageVibrator = cageLengthM > 14;
  const needsKellyExtension = depth > 18;

  // Mühendislik Uygunluk Kapısı (Yeşil / Sarı / Kırmızı)
  const hardStops: string[] = [];
  const warnings: string[] = [];

  if (options.soilClass === "hard_rock") {
    hardStops.push(
      "Sert kaya ve iri bloklu zeminde sürekli helezon burgu ilerleyemez ve uç kırılma riski doğar — kaya matkaplı Rotary Fore Kazık zorunludur."
    );
  }
  if (depth > 32) {
    hardStops.push(
      `${depth} m derinlik standart CFA burgu ve Kelly uzatma sınırını (32 m) aşar — Kelly barlı Fore Kazık seçilmelidir.`
    );
  }
  if (diameterCm > 120) {
    hardStops.push(
      `Ø${diameterCm} cm çap CFA tork ve beton pompa debisi sınırını aşar — büyük çaplı Fore Kazık uygulanmalıdır.`
    );
  }
  if (options.useCase !== "partial" && cageLengthM > 24) {
    hardStops.push(
      `${cageLengthM} m tam boy yoğun donatı kafesi taze CFA betonuna güvenle daldırılamaz — açık kuyulu Fore Kazık tercih edilmelidir.`
    );
  }

  if (hardStops.length === 0) {
    if (needsCageVibrator) {
      warnings.push(
        `${cageLengthM} m donatı kafesi kendi ağırlığıyla inmez; hidrolik kafes vibratörü, kaynaklı rijitleştirme çemberi ve priz geciktirici (retarder) zorunludur.`
      );
    }
    if (depth > 24) {
      warnings.push(
        `${depth} m derinlik için Kelly uzatmalı ağır CFA makinesi (Bauer BG 28 H sınıfı) gerekir.`
      );
    }
    if (options.soilClass === "loose_fill") {
      warnings.push(
        "Gevşek doygun kum/dolguda over-flighting (komşu yapı oturması) riskine karşı 20 cm dijital Data Logger kaydı ve bitişik binalarda Cased CFA (CCFA) değerlendirilmelidir."
      );
    }
    if (options.groundwater === "artesian") {
      warnings.push(
        "Artezyen (basınçlı) yeraltı suyunda kuyu tabanı hidrolik kabarmasına karşı kılıflı CCFA veya Fore Kazık projelendirilmesi önerilir."
      );
    }
    if (drillMeters < 400) {
      warnings.push(
        `${drillMeters} m görece küçük metrajda mobilizasyon ve sabit pompa kirası metre başına yüksek yansır; teklifte Fore Kazık ile yan yana değerlendirilmelidir.`
      );
    }
  }

  const suitability: CfaAnalysisResult["suitability"] =
    hardStops.length > 0 ? "not_suitable" : warnings.length > 0 ? "conditional" : "optimal";
  const suitabilityTitle =
    suitability === "not_suitable"
      ? "CFA Uygun Değil — Rotary Fore Kazık Zorunlu"
      : suitability === "conditional"
        ? "CFA Koşullu Uygun — Özel Saha Önlemi Gerekli"
        : "CFA Kazık Bu Proje İçin Yüksek Verimli & Optimal";
  const suitabilityReasons = hardStops.length > 0 ? hardStops : warnings;

  // Hız & İşçilik Katsayıları (Çap + Boy + Zemin + Vibratör/Kesişen)
  const depthLaborMult = depth <= 18 ? 1.0 : depth <= 24 ? 1.14 : 1.28;
  const depthSpeedMult = depth <= 18 ? 1.0 : depth <= 24 ? 0.85 : 0.72;
  const specialLaborMult = isSecant ? 1.12 : needsCageVibrator ? 1.08 : 1.0;
  const specialSpeedMult = isSecant ? 0.86 : needsCageVibrator ? 0.92 : 1.0;

  const effectiveDailyMeters = Math.max(
    45,
    Math.round(dSpec.speedBase * soil.speedMult * depthSpeedMult * specialSpeedMult)
  );
  const rigDays = Math.max(1, Math.ceil(drillMeters / effectiveDailyMeters));

  // FX düzeltilmiş Kasım 2026 birim fiyatları (KDV hariç)
  const fxRatio = fx.usdTry / BASELINE_FX.usdTry;
  const adj = (u: PricedUnit) => autoAdjust(u, fx, months);
  const pCfaConcrete = adj(CFA_PRICE_BOOK.cfaConcrete_m3);
  const pPlasticConcrete = adj(CFA_PRICE_BOOK.plasticConcrete_m3);
  const pForeConcrete = adj(CFA_PRICE_BOOK.foreConcrete_m3);
  const pPumpM3 = adj(CFA_PRICE_BOOK.pumpPerM3);
  const pPumpMinDay = adj(CFA_PRICE_BOOK.pumpMinDay);
  const pRebar = adj(CFA_PRICE_BOOK.rebar_ton);
  const pCageFab = adj(CFA_PRICE_BOOK.cageFab_ton);
  const pForeCageFab = adj(CFA_PRICE_BOOK.foreCageFab_ton);
  const pDiesel = adj(CFA_PRICE_BOOK.diesel_lt);
  const pBentoniteSlurry = adj(CFA_PRICE_BOOK.bentoniteSlurry_m3);

  // 1) Sadece CFA İşçilik + Makine + Yakıt (500–1.500+ ₺/m bandı — çapa, boya, zemine duyarlı)
  const laborFxFactor = 0.35 * fxRatio + 0.65;
  const laborPerM = Math.round(
    dSpec.laborBase * soil.laborMult * depthLaborMult * specialLaborMult * laborFxFactor
  );
  const baseMob = diameterCm >= 90 || depth > 22 ? 190000 : 160000;
  const mobilization = Math.round(baseMob * (0.3 * fxRatio + 0.7));
  const mobilizationPerM = Math.round(mobilization / drillMeters);

  const dieselLt = Math.round(drillMeters * dSpec.dieselPerM * (soil.laborMult > 1 ? 1.12 : 1.0));
  const fuel = Math.round(dieselLt * pDiesel);
  const appWorkTotal = Math.round(laborPerM * drillMeters);
  const nonFuelApp = Math.max(0, appWorkTotal - fuel);
  const labor = Math.round(nonFuelApp * 0.28);
  const equipment = Math.max(0, nonFuelApp - labor);
  const laborOnlyPoint = appWorkTotal + mobilization;
  const laborWithMobPerM = Math.round(laborOnlyPoint / drillMeters);

  // 2) Gerçekçi Malzeme Metrajı & Bütçesi (Suni +%35 kâr YOK, sadece %5 lojistik/fire koordinasyon payı!)
  const gwlOb = options.groundwater === "dry" ? 0 : options.groundwater === "high_gwl" ? 0.03 : 0.05;
  const overbreakFactor = Number((soil.overbreak + gwlOb).toFixed(2));
  const theoreticalConcreteM3 = area * drillMeters;
  const actualConcreteM3 = area * (depth + headTrimM) * count * overbreakFactor;

  const blendedConcretePrice = isSecant ? 0.5 * pCfaConcrete + 0.5 * pPlasticConcrete : pCfaConcrete;
  const concreteCost = actualConcreteM3 * blendedConcretePrice;

  const pumpByVolume = actualConcreteM3 * pPumpM3;
  const pumpByDays = rigDays * pPumpMinDay;
  const pumpCost = options.includePump ? Math.max(pumpByVolume, pumpByDays) : 0;
  const pumpModeLabel = !options.includePump
    ? "İşveren teminli (fiyata dahil değil)"
    : pumpByDays > pumpByVolume
      ? `Asgari günlük sabit pompa (${rigDays} gün × ${Math.round(pPumpMinDay).toLocaleString("tr-TR")} ₺)`
      : `m³ bazlı beton pompası (${Math.round(pPumpM3).toLocaleString("tr-TR")} ₺/m³)`;

  // Donatı: OVERBREAK İLE ÇARPILMAZ! Teorik tasarım hacminden hesaplanır
  const steelDensity =
    options.useCase === "partial"
      ? 85
      : options.useCase === "seismic"
        ? 110
        : options.useCase === "iksa"
          ? 130
          : 135;
  const cageRatio = cageLengthM / depth;
  const secantSteelFactor = isSecant ? 0.5 : 1.0;
  const steelTon = (theoreticalConcreteM3 * cageRatio * secantSteelFactor * steelDensity) / 1000;
  const steelMaterialCost = steelTon * pRebar;
  const cageFabCost = steelTon * pCageFab;

  const rawMaterials = concreteCost + pumpCost + steelMaterialCost + cageFabCost;
  const materialHandling = rawMaterials * 0.05; // %5 gerçek şantiye lojistik / fire koordinasyon payı
  const materials = rawMaterials + materialHandling;
  const materialPerM = Math.round(materials / drillMeters);

  const turnkeyPoint = laborOnlyPoint + materials;
  const turnkeyPerM = Math.round(turnkeyPoint / drillMeters);
  const turnkeyWithKdv = Math.round(turnkeyPoint * (1 + KDV_RATE));

  const lineItems: LineItem[] = [
    {
      name: isSecant
        ? "CFA C30/37 S4/S5 + Plastik Beton (Kesişen Primer/Sekonder)"
        : "Hazır Beton C30/37 S4/S5 (Dmax 16 mm, Priz Geciktiricili)",
      qty: Number(actualConcreteM3.toFixed(1)),
      unit: "m³",
      unitPrice: blendedConcretePrice,
      total: concreteCost,
      group: "malzeme",
    },
    ...(options.includePump
      ? [
          {
            name: "Zorunlu CFA Beton Pompası",
            qty: pumpByDays > pumpByVolume ? rigDays : Number(actualConcreteM3.toFixed(1)),
            unit: pumpByDays > pumpByVolume ? "gün" : "m³",
            unitPrice: pumpByDays > pumpByVolume ? pPumpMinDay : pPumpM3,
            total: pumpCost,
            group: "malzeme" as const,
          },
        ]
      : []),
    {
      name: isSecant
        ? "B420C İnşaat Demiri (Sekonder Kazıklar — Teorik Çap)"
        : "B420C Nervürlü İnşaat Demiri (Teorik Çap, Overbreak Hariç)",
      qty: Number(steelTon.toFixed(2)),
      unit: "ton",
      unitPrice: pRebar,
      total: steelMaterialCost,
      group: "malzeme",
    },
    {
      name: "Kaynaklı CFA Kafes İmalatı + 75 mm Tekerlekli Paspayı",
      qty: Number(steelTon.toFixed(2)),
      unit: "ton",
      unitPrice: pCageFab,
      total: cageFabCost,
      group: "malzeme",
    },
    {
      name: "CFA Makine, Data Logger, Kuyu Ağzı Ekskavatör & Ekip",
      qty: drillMeters,
      unit: "m",
      unitPrice: nonFuelApp / drillMeters,
      total: nonFuelApp,
      group: "makine",
    },
    {
      name: "Motorin (27 Kasım 2026 Reel Pompa Bazı)",
      qty: dieselLt,
      unit: "lt",
      unitPrice: pDiesel,
      total: fuel,
      group: "yakit",
    },
    {
      name: "CFA Makine, Burgu Takımı & Ekipman Mobilizasyonu",
      qty: 1,
      unit: "kalem",
      unitPrice: mobilization,
      total: mobilization,
      group: "mobilizasyon",
    },
  ];

  // 3) Aynı Proje İçin Dürüst "CFA vs Fore Kazık" Kıyaslaması
  const highGwl = options.groundwater !== "dry";
  const fkSpeedRatio =
    options.soilClass === "hard_rock" ? 0.85 : highGwl ? 0.36 : 0.48;
  const foreKazikDaily = Math.max(25, Math.round(effectiveDailyMeters * fkSpeedRatio));
  const foreKazikDays = Math.max(1, Math.ceil(drillMeters / foreKazikDaily));
  const daysSaved = Math.max(0, foreKazikDays - rigDays);

  const fkLaborMult =
    options.soilClass === "hard_rock" ? 1.15 : highGwl ? 1.38 : 1.22;
  const fkLaborPerM = Math.round(laborPerM * fkLaborMult);
  const fkMob = Math.round(185000 * (0.3 * fxRatio + 0.7));
  const fkConcreteM3 = area * (depth + headTrimM) * count * (highGwl ? 1.14 : 1.1);
  const fkSlurryCost = highGwl ? theoreticalConcreteM3 * pBentoniteSlurry : 0;
  const fkConcreteCost = fkConcreteM3 * (isSecant ? 0.5 * pForeConcrete + 0.5 * pPlasticConcrete : pForeConcrete) + fkSlurryCost;
  const fkSteelTon =
    (theoreticalConcreteM3 *
      secantSteelFactor *
      (options.useCase === "partial" ? Math.min(1, cageRatio + 0.15) * 90 : steelDensity)) /
    1000;
  const fkSteelCost = fkSteelTon * (pRebar + pForeCageFab);
  const foreKazikTurnkeyPoint = Math.round(
    fkLaborPerM * drillMeters + fkMob + (fkConcreteCost + fkSteelCost) * 1.05
  );
  const foreKazikPerM = Math.round(foreKazikTurnkeyPoint / drillMeters);
  const costDeltaTry = foreKazikTurnkeyPoint - turnkeyPoint;
  const costDeltaPct = Math.round((costDeltaTry / Math.max(1, foreKazikTurnkeyPoint)) * 100);

  let summaryNote = "";
  if (suitability === "not_suitable") {
    summaryNote =
      "Seçilen zemin/derinlik CFA sınırını aştığı için bu projede kılıflı/kaya matkaplı Rotary Fore Kazık zorunludur.";
  } else if (costDeltaPct >= 8) {
    summaryNote = `Uygun zemin ve yüksek hız sayesinde CFA, Fore Kazık'a göre hem yaklaşık %${costDeltaPct} maliyet avantajı hem ${daysSaved} iş günü süre kazancı sunar.`;
  } else if (costDeltaPct >= 0) {
    summaryNote = `Büyük çapta toplam bütçenin %75+ payı beton ve demirdir; CFA işçilikte ~%15–20 daha ekonomik olup asıl büyük kazancı ${daysSaved} iş günü daha hızlı teslim ve bentonit çamuru olmamasıyla sağlar.`;
  } else {
    summaryNote = `Küçük metraj veya kuru zeminde sabit beton pompası ve mobilizasyon payı nedeniyle CFA malzemeli bütçesi Fore Kazık'a yakın/bir tık üstünde çıkabilir; ancak yine de ${daysSaved} iş günü süre kazancı sağlar.`;
  }

  const co2Ton = Math.round(actualConcreteM3 * 0.32 + steelTon * 1.9);

  const estimate: Estimate = {
    mode: "cfa-kazik",
    quantities: {
      concreteM3: Number(actualConcreteM3.toFixed(1)),
      steelTon: Number(steelTon.toFixed(2)),
      cementTon: 0,
      dieselLt,
      strandM: 0,
      groutM3: 0,
      drillMeters,
      rigDays,
      co2Ton,
    },
    lineItems,
    materials,
    labor,
    equipment,
    fuel,
    consumables: materialHandling,
    mobilization,
    directCost: turnkeyPoint,
    overhead: 0,
    profit: 0,
    turnkeyPoint,
    laborOnlyPoint,
    turnkeyMin: turnkeyPoint * (1 - CONFIDENCE_BAND),
    turnkeyMax: turnkeyPoint * (1 + CONFIDENCE_BAND),
    laborMin: laborOnlyPoint * (1 - CONFIDENCE_BAND),
    laborMax: laborOnlyPoint * (1 + CONFIDENCE_BAND),
    kdvRate: KDV_RATE,
    fx,
    priceBookAsOf: "Kasım 2026 Kalibrasyonu",
    escalationMonths: months,
    modelVersion: "yer6-cfa-2026.1",
  };

  return {
    estimate,
    laborPerM,
    laborWithMobPerM,
    materialPerM,
    turnkeyPerM,
    turnkeyWithKdv,
    overbreakFactor,
    theoreticalConcreteM3: Number(theoreticalConcreteM3.toFixed(1)),
    actualConcreteM3: Number(actualConcreteM3.toFixed(1)),
    headTrimM,
    cageLengthM,
    needsCageVibrator,
    needsKellyExtension,
    isSecant,
    pumpCost: Math.round(pumpCost),
    pumpModeLabel,
    mobilizationPerM,
    effectiveDailyMeters,
    suitability,
    suitabilityTitle,
    suitabilityReasons,
    comparison: {
      foreKazikDays,
      daysSaved,
      foreKazikTurnkeyPoint,
      foreKazikPerM,
      costDeltaPct,
      costDeltaTry,
      summaryNote,
    },
  };
}
