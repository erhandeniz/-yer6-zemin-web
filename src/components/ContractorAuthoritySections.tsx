import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { cityPages } from "@/lib/cityContent";

const PRIORITY_CITIES = [
  { slug: "istanbul-zemin-guclendirme", name: "İstanbul" },
  { slug: "ankara-zemin-guclendirme", name: "Ankara" },
  { slug: "izmir-zemin-guclendirme", name: "İzmir" },
  { slug: "bursa-zemin-guclendirme", name: "Bursa" },
  { slug: "kocaeli-zemin-guclendirme", name: "Kocaeli" },
  { slug: "adana-zemin-guclendirme", name: "Adana" },
  { slug: "gaziantep-zemin-guclendirme", name: "Gaziantep" },
  { slug: "hatay-zemin-guclendirme", name: "Hatay" },
  { slug: "kahramanmaras-zemin-guclendirme", name: "Kahramanmaraş" },
  { slug: "malatya-zemin-guclendirme", name: "Malatya" },
  { slug: "balikesir-zemin-guclendirme", name: "Balıkesir" },
  { slug: "manisa-zemin-guclendirme", name: "Manisa" },
  { slug: "denizli-zemin-guclendirme", name: "Denizli" },
  { slug: "aydin-zemin-guclendirme", name: "Aydın" },
  { slug: "mugla-zemin-guclendirme", name: "Muğla" },
  { slug: "afyonkarahisar-zemin-guclendirme", name: "Afyonkarahisar" },
  { slug: "usak-zemin-guclendirme", name: "Uşak" },
  { slug: "corum-zemin-guclendirme", name: "Çorum" },
  { slug: "sivas-zemin-guclendirme", name: "Sivas" },
  { slug: "sakarya-zemin-guclendirme", name: "Sakarya" },
  { slug: "tekirdag-zemin-guclendirme", name: "Tekirdağ" },
  { slug: "eskisehir-zemin-guclendirme", name: "Eskişehir" },
  { slug: "samsun-zemin-guclendirme", name: "Samsun" },
  { slug: "konya-zemin-guclendirme", name: "Konya" },
  { slug: "kayseri-zemin-guclendirme", name: "Kayseri" }
];

export function ContractorAuthoritySections({ slug }: { slug: string }) {
  if (slug === "fore-kazik") {
    return (
      <div className="space-y-10">
        {/* 0. Hızlı Özet: Fore Kazık Nedir, Nasıl Yapılır ve 2026 Metre Fiyatları Tablosu (Google Snippet & Fiyat Vitrini) */}
        <div className="rounded-[2rem] border border-gold-300/40 bg-gradient-to-br from-gold-500/[0.08] via-white/[0.04] to-transparent p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 rounded-full bg-gold-300 animate-pulse" />
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Fore Kazık Nedir? Nasıl Yapılır ve 2026 Metre Fiyatları
            </h2>
          </div>
          
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-gold-200 text-sm">Fore Kazık Nedir? (Hızlı Tanım)</h3>
              <p className="mt-2 text-xs leading-6 text-white/75">
                Fore kazık; zayıf ve oturma riski yüksek zeminlerde yapı yüklerini derindeki sağlam kaya veya taşıyıcı tabakalara aktarmak için rotary makinelerle açılan kuyuya donatı kafesi indirilip tremi borusuyla yerinde beton dökülerek oluşturulan betonarme derin temel ve iksa sistemidir.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-gold-200 text-sm">Fore Kazık Nasıl Yapılır? (3 Adım)</h3>
              <ol className="mt-2 text-xs leading-6 text-white/75 space-y-1 list-decimal list-inside">
                <li><strong>Rotary Delgi:</strong> Kılıf borusu (casing) veya bentonit desteğiyle kuyu açılır.</li>
                <li><strong>Donatı İndirme:</strong> Projesine uygun çelik donatı kafesi vinçle kuyuya indirilir.</li>
                <li><strong>Tremi Betonlama:</strong> Tabandan yukarıya doğru kesintisiz hazır beton dökülür.</li>
              </ol>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-gold-200 text-sm">Fore Kazık Depreme Dayanıklı mı?</h3>
              <p className="mt-2 text-xs leading-6 text-white/75">
                <strong>Evet.</strong> TBDY 2018 standartlarında ana kayaya soketlenen donatılı fore kazıklar; sismik sıvılaşmayı ve farklı oturmaları önleyerek binanın depremde devrilme, yan yatma ve toptan göçme riskini bertaraf eder.
              </p>
            </div>
          </div>

          {/* 2026 Güncel Fiyat Tablosu */}
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-xs text-white/80 border-collapse">
              <thead>
                <tr className="border-b border-white/15 text-gold-300 font-semibold bg-white/5">
                  <th className="p-3">Kazık Çapı</th>
                  <th className="p-3">Sadece Delgi İşçiliği (2026)</th>
                  <th className="p-3">Malzemeli Anahtar Teslim Bütçe (C30 + Demir)</th>
                  <th className="p-3">Kullanım Amacı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr>
                  <td className="p-3 font-bold text-gold-200">Ø65 cm Fore Kazık</td>
                  <td className="p-3">500 – 850 ₺ / m</td>
                  <td className="p-3">3.200 – 4.200 ₺ / m</td>
                  <td className="p-3">Konut, kentsel dönüşüm, hafif iksa perdesi</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-gold-200">Ø80 cm Fore Kazık</td>
                  <td className="p-3">700 – 1.250 ₺ / m</td>
                  <td className="p-3">4.500 – 5.500 ₺ / m</td>
                  <td className="p-3">Standart çok katlı bina temeli, ankrajlı derin iksa</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-gold-200">Ø100 cm Fore Kazık</td>
                  <td className="p-3">1.000 – 2.400 ₺ / m</td>
                  <td className="p-3">6.800 – 8.500 ₺ / m</td>
                  <td className="p-3">Ağır sanayi, yüksek katlı kule, derin bodrum kazısı</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-gold-200">Ø120 cm Fore Kazık</td>
                  <td className="p-3">1.800 – 3.500 ₺ / m</td>
                  <td className="p-3">9.500 – 13.500 ₺ / m</td>
                  <td className="p-3">Köprü, viyadük, rüzgar türbini (RES), liman rıhtımı</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-white/60">
              * 2026 yılı ortalama piyasa birim fiyatlarıdır. Zemin sertliği, kaya soketi ve toplam metraja göre revize edilir.
            </span>
            <Link
              href="/hesaplama/fore-kazik-maliyet-hesaplama/"
              className="inline-flex items-center gap-1.5 font-semibold text-gold-200 hover:text-gold-100 hover:underline"
            >
              Canlı Fore Kazık Maliyet Hesaplayıcısını Aç →
            </Link>
          </div>
        </div>

        {/* 1. Fore Kazık Firmaları Seçim Kriterleri */}
        <div className="rounded-[2rem] border border-gold-300/30 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 rounded-full bg-gold-300 animate-pulse" />
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Fore Kazık Firmaları ve Fore Kazık Yapan Firmalar Seçim Rehberi (TS EN 1536 &amp; TBDY 2018)
            </h2>
          </div>
          <p className="mt-3 text-sm leading-7 text-white/70">
            Türkiye genelinde <strong>fore kazık firmaları</strong>, kurumsal bir <strong>fore kazık firması</strong> veya <strong>fore kazık yapan firmalar</strong> araştırılırken, yalnızca birim metre fiyatına odaklanmak şantiyede kuyu göçmesi, soğuk derz, yetersiz kaya soketi ve makine arıza duruşları gibi ağır maliyet riskleri doğurur. YER6 Geoteknik; özmal <strong>Bauer BG 45 BS 95 (461 kNm tork)</strong>, <strong>Bauer BG 28 H PremiumLine (277 kNm tork)</strong>, <strong>Bauer BG 18 H</strong> ve <strong>XCMG XR220D</strong> rotary delgi filosuyla aracı taşeron komisyonu olmaksızın doğrudan ana yüklenici ve yatırımcılara anahtar teslim derin temel ve iksa taahhüdü sunar.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-gold-200 text-base">
                1. Özmal Rotary Makine Parkuru ve Yüksek Tork Kapasitesi
              </h3>
              <p className="mt-2 text-xs leading-6 text-white/70">
                Sert kaya soketlemesi (rock socketing) ve 30–65 metre derinlikteki kılıflı (casingli) imalatlarda düşük torklu makineler ilerleyemez. YER6 bünyesindeki 220–461 kNm tork kapasiteli ağır rotary rigler, bazalt, kalker ve grovak birimlerinde kesintisiz delgi hızı sağlar.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-gold-200 text-base">
                2. Muhafaza Borulu (Casing) ve Bentonit/Polimer Disiplini
              </h3>
              <p className="mt-2 text-xs leading-6 text-white/70">
                Yeraltı suyu yüksek alüvyon ve kıyı parsellerinde kuyu cidarının göçmesini önlemek için tam boy çift cidarlı çelik muhafaza borusu (casing) veya Marsh hunisi viskozitesi ile kum içeriği vardiyalık ölçülen bentonit/polimer sirkülasyonu uygulanır.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-gold-200 text-base">
                3. EFFC/DFI Standartlarında Tremie Betonlama
              </h3>
              <p className="mt-2 text-xs leading-6 text-white/70">
                Su veya bentonit altındaki kuyularda beton dökümü mutlaka sızdırmaz contalı tremie borularıyla dipten yukarıya doğru yapılır. Tremie ucu taze beton içinde sürekli en az 1.5–3.0 metre gömülü tutularak boyun verme (necking) ve segregasyon sıfırlanır.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-gold-200 text-base">
                4. PIT, CSL ve Statik/Dinamik Yükleme Testi Garantisi
              </h3>
              <p className="mt-2 text-xs leading-6 text-white/70">
                İmal edilen her kazık ASTM D5882 Düşük Gerinimli Bütünlük Testi (PIT) ve ultrasonik Crosshole Sonic Logging (CSL) borularıyla denetlenir; yapı denetim ve idare kabul dosyası ıslak imzalı olarak teslim edilir.
              </p>
            </div>
          </div>
        </div>

        {/* 2. Çaplarına Göre Fore Kazık Mühendislik Matrisi */}
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Çaplarına Göre Fore Kazık (Ø65 – Ø150 cm) Kapasite, Tork ve Saha Uygulama Matrisi
          </h2>
          <p className="mt-3 text-sm leading-6 text-white/65">
            TS EN 1536 ve TBDY 2018 Bölüm 16 kapsamında projelendirilen fore kazık çaplarının tipik mühendislik parametreleri, uygun delgi makineleri ve vardiya üretim hızları:
          </p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-white/10 bg-black/40">
            <table className="w-full text-left text-xs text-white/80">
              <thead className="border-b border-white/10 bg-white/10 text-white font-semibold">
                <tr>
                  <th className="p-3.5">Kazık Çapı</th>
                  <th className="p-3.5">Tipik Uygulama ve Yapı Türü</th>
                  <th className="p-3.5">Gerekli Rig Torku</th>
                  <th className="p-3.5">Delgi Tekniği</th>
                  <th className="p-3.5">Ortalama Hız</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">Ø65 cm Fore Kazık</td>
                  <td className="p-3.5">Kentsel dönüşüm iksa perdeleri (teğet/aralıklı), orta katlı temel altı</td>
                  <td className="p-3.5">160 – 220 kNm</td>
                  <td className="p-3.5">Kelly / CFA / Kılıflı Delgi</td>
                  <td className="p-3.5">90 – 140 m/gün</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">Ø80 cm Fore Kazık</td>
                  <td className="p-3.5">Yüksek katlı konut/ofis kazıklı radye temelleri ve derin kazı iksası</td>
                  <td className="p-3.5">180 – 277 kNm</td>
                  <td className="p-3.5">Muhafaza Borulu (Casing) / Bentonit</td>
                  <td className="p-3.5">70 – 110 m/gün</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">Ø100 cm Fore Kazık</td>
                  <td className="p-3.5">Ağır sanayi tesisleri, kesişen kazık (secant pile) su perdesi, rezidans kuleleri</td>
                  <td className="p-3.5">250 – 350 kNm</td>
                  <td className="p-3.5">Tam Boy Casing + Kaya Kovası (Core Barrel)</td>
                  <td className="p-3.5">50 – 85 m/gün</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">Ø120 – Ø150 cm Fore Kazık</td>
                  <td className="p-3.5">Köprü, viyadük kenar/orta ayakları, liman rıhtımları, enerji ve rüzgar türbinleri</td>
                  <td className="p-3.5">277 – 461 kNm</td>
                  <td className="p-3.5">Bauer BG 45 / BG 28 H Ağır Kelly + Casing</td>
                  <td className="p-3.5">35 – 65 m/gün</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-white/60">
            İhale keşif özeti ve çap bazlı 2026 malzeme/işçilik dağılımı için <Link href="/knowledge/fore-kazik-maliyeti/" className="text-gold-200 hover:underline font-medium">Fore Kazık Metre Fiyatı 2026 Analizi</Link> ve <Link href="/services/zemin-iyilestirme/" className="text-gold-200 hover:underline font-medium">Zemin İyileştirme Yöntemleri</Link> sayfalarımızı inceleyebilirsiniz.
          </p>
        </div>

        {/* 3. Türkiye Geneli Fore Kazık Operasyon Ağı */}
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <h2 className="text-xl font-bold text-white">
            Türkiye Geneli Fore Kazık Yapan Firmalar Ağı (81 İl Şantiye Mobilizasyonu)
          </h2>
          <p className="mt-2 text-xs text-white/60">
            Ankara merkezli ağır makine parkurumuz ve lowbed lojistik filomuzla sanayi bölgeleri, kentsel dönüşüm sahaları ve deprem kuşağındaki 81 ilde fore kazık imalatı gerçekleştiriyoruz:
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 text-xs text-white/70">
            {cityPages.map((city) => (
              <Link
                key={city.slug}
                href={`/sehirler/${city.slug}/`}
                className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition"
              >
                &rarr; {city.city} Fore Kazık
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (slug === "jet-grout") {
    return (
      <div className="space-y-10">
        {/* 1. Jet Grout Firmaları ve Yapan Firmalar Seçim Rehberi */}
        <div className="rounded-[2rem] border border-gold-300/30 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 rounded-full bg-gold-300 animate-pulse" />
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Jet Grout Firmaları ve Jet Grout Yapan Firmalar Seçim Rehberi (TS EN 12716)
            </h2>
          </div>
          <p className="mt-3 text-sm leading-7 text-white/70">
            Sektörde <strong>jet grout firmaları</strong>, <strong>jet grout yapan firmalar</strong> veya halk arasındaki adıyla <strong>jet beton firmaları</strong> araştırılırken en kritik mühendislik kriteri; yüksek basınç pompasının gerçek 400–600 bar çalışma basıncını koruyabilmesi ve her kolonda dijital Data-Logger (MWD) kaydı sunulmasıdır. YER6 Geoteknik; <strong>Soilmec SM-14</strong>, <strong>MDT 180 B</strong>, <strong>Casagrande C6 XP-2</strong> delgi makineleri, <strong>Soilmec 5T-400J / Metax MP7</strong> yüksek basınçlı tripleks enjeksiyon pompaları ve <strong>Soilmec GM-25</strong> tam otomatik kolloidal mikser santralleriyle Türkiye genelinde doğrudan imalatçı firma olarak hizmet verir.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-gold-200 text-base">
                1. Gerçek 400–600 Bar Kinetik Kesme Enerjisi
              </h3>
              <p className="mt-2 text-xs leading-6 text-white/70">
                Jet grout basit bir çimento basma işlemi değil, yüksek hızlı hidrodinamik zemin kesme ve yerinde karıştırma (soilcrete) operasyonudur. YER6 yüksek basınç pompaları killi ve sıkı kumlu katmanlarda tasarım çapını (Ø60–Ø120 cm) kesintisiz sağlar.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-gold-200 text-base">
                2. Pasa (Spoil) Kontrolü ile Sıfır Zemin Kabarması (Heave)
              </h3>
              <p className="mt-2 text-xs leading-6 text-white/70">
                FHWA-HRT-13-046 ve TS EN 12716 uyarınca kuyu ağzından çamur dönüşü (spoil return) anlık izlenir; tıkanma anında hidro-fraktür ve komşu bina kabarmasını önlemek için enjeksiyon otomatik kesilir.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-gold-200 text-base">
                3. Elektrikli Bina Altı Jet Grout Makine Parkuru
              </h3>
              <p className="mt-2 text-xs leading-6 text-white/70">
                Aktif kullanılan fabrikalar, veri merkezleri, hastaneler ve mevcut binaların bodrum katlarında sıfır egzoz emisyonu ve düşük gürültüyle çalışan elektrikli kompakt jet grout ünitelerimiz devreye girer.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-gold-200 text-base">
                4. Deneme Kolonu, Tam Boy Karot (UCS) ve Plaka Yükleme
              </h3>
              <p className="mt-2 text-xs leading-6 text-white/70">
                Seri üretime geçmeden önce sahada pilot deneme kolonları açılarak fiili çap kumpasla ölçülür; imalat sonunda PQ/HQ karot numuneleriyle 28 günlük UCS basınç mukavemeti akredite laboratuvarda belgelenir.
              </p>
            </div>
          </div>
        </div>

        {/* 2. TS EN 12716 Jet Grout Sistemleri (JG1, JG2, JG3) Matrisi */}
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <h2 className="text-2xl font-bold tracking-tight text-white">
            TS EN 12716 Jet Grout Sistemleri (Mono JG1, Double JG2, Triple JG3) Karşılaştırma Matrisi
          </h2>
          <p className="mt-3 text-sm leading-6 text-white/65">
            Zeminin ince dane oranına, SPT-N sıkılığına ve hedeflenen soilcrete kolon çapına göre YER6 tarafından uygulanan üç ana jet grouting teknolojisi:
          </p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-white/10 bg-black/40">
            <table className="w-full text-left text-xs text-white/80">
              <thead className="border-b border-white/10 bg-white/10 text-white font-semibold">
                <tr>
                  <th className="p-3.5">Jet Grout Sistemi</th>
                  <th className="p-3.5">Akışkan Fazları (Tij Tipi)</th>
                  <th className="p-3.5">Enjeksiyon Basıncı</th>
                  <th className="p-3.5">Kilde / Kumda Tipik Çap</th>
                  <th className="p-3.5">İdeal Kullanım Alanı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">JG1 — Tek Akışkanlı (Mono Sistem)</td>
                  <td className="p-3.5">Yalnızca Çimento Şerbeti (Tek Cidarlı Tij)</td>
                  <td className="p-3.5">400 – 550 Bar</td>
                  <td className="p-3.5">Ø50–65 cm (Kil) / Ø60–80 cm (Kum)</td>
                  <td className="p-3.5">Temel altı iyileştirme, bina altı underpinning, şev stabilitesi</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">JG2 — Çift Akışkanlı (Double Sistem)</td>
                  <td className="p-3.5">Çimento Şerbeti + Basınçlı Hava Zarflaması (Çift Cidarlı Tij)</td>
                  <td className="p-3.5">400 – 600 Bar (Şerbet) + 8–15 Bar (Hava)</td>
                  <td className="p-3.5">Ø70–100 cm (Kil) / Ø90–140 cm (Kum)</td>
                  <td className="p-3.5">Sıvılaşma önleme ızgaraları, kesişen sızdırmazlık perdeleri, sanayi sahaları</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">JG3 — Üç Akışkanlı (Triple Sistem)</td>
                  <td className="p-3.5">Yüksek Basınçlı Su + Hava + Alt Nozuldan Şerbet (Üç Cidarlı Tij)</td>
                  <td className="p-3.5">350–500 Bar (Su) + 50–100 Bar (Şerbet)</td>
                  <td className="p-3.5">Ø100–150 cm (Kil) / Ø140–220 cm (Kum)</td>
                  <td className="p-3.5">Derin kazı taban tıkaçları (bottom plug), baraj/liman geçirimsizlik perdeleri</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-white/60">
            Çimento sarfiyatı ve 2026 metre birim maliyet kırılımı için <Link href="/knowledge/jet-grout-maliyeti/" className="text-gold-200 hover:underline font-medium">Jet Grout Maliyeti 2026 Rehberi</Link> ve <Link href="/services/zemin-iyilestirme/" className="text-gold-200 hover:underline font-medium">Zemin İyileştirme Hizmet Merkezi</Link> sayfalarımızı inceleyebilirsiniz.
          </p>
        </div>

        {/* 3. Türkiye Geneli Jet Grout Şantiye Ağı */}
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <h2 className="text-xl font-bold text-white">
            Türkiye Geneli Jet Grout Yapan Firmalar Ağı (81 İl Saha Mobilizasyonu)
          </h2>
          <p className="mt-2 text-xs text-white/60">
            Yüksek basınçlı enjeksiyon pompalarımız, otomatik mikser santrallerimiz ve delgi riglerimizle 81 ilde anahtar teslim jet grout zemin iyileştirme yapıyoruz:
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 text-xs text-white/70">
            {cityPages.map((city) => (
              <Link
                key={city.slug}
                href={`/sehirler/${city.slug}/`}
                className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition"
              >
                &rarr; {city.city} Jet Grout
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (slug === "dsm") {
    return (
      <div className="space-y-10">
        {/* 1. DSM Makine Parkuru ve Otomasyon Kartı */}
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <h2 className="text-2xl font-semibold text-white">
            DSM (Deep Soil Mixing) Çift Milli Delgi Kuleleri ve Otomasyon Parkurumuz
          </h2>
          <p className="mt-3 text-sm text-white/55">
            TS EN 14679 standartlarında yüksek hızlı ve sıfır hafriyat atıklı derin zemin karıştırma için YER6 makine filosu
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-white text-base">Bauer BG 45 / BG 28 H &amp; Çift Milli (Twin-Shaft) DSM Kulesi</h3>
              <p className="mt-1 text-xs text-gold-200">Ø60 – Ø100 cm Kolon · 350–600 m/gün Üretim Hızı</p>
              <p className="mt-2 text-xs leading-5 text-white/65">
                Yumuşak killi, siltli ve alüvyon sahalarda zemini dışarı çıkarmadan yerinde mekanik kanatlarla (mixing blades) parçalayıp çimento şerbetiyle homojenleştiren yüksek torklu sistem.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-white text-base">Dijital BRN (Blade Rotation Number) &amp; Gravimetrik Mikser</h3>
              <p className="mt-1 text-xs text-gold-200">BRN ≥ 350 devir/m Otomasyonu · W/C Reoloji Kontrolü</p>
              <p className="mt-2 text-xs leading-5 text-white/65">
                Her metre derinlikte bıçak dönüş sayısını, penetrasyon/çekme hızını ve basılan net çimento dozajını (kg/m³) otomatik kaydeden MWD kalite bilgisayarı.
              </p>
            </div>
          </div>
          <div className="mt-5 text-right">
            <Link href="/equipment-fleet/" className="inline-flex items-center gap-2 text-xs font-semibold text-gold-200 hover:text-gold-100">
              Tüm Makine Parkurunu İncele &rarr;
            </Link>
          </div>
        </div>

        {/* 2. DSM Yapan Firmalar Seçim Rehberi ve Karşılaştırma Matrisi */}
        <div className="rounded-[2rem] border border-gold-300/30 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 rounded-full bg-gold-300 animate-pulse" />
            <h2 className="text-2xl font-bold tracking-tight text-white">
              DSM Yapan Firmalar Seçim Kriterleri ve DSM vs. Jet Grout / Fore Kazık Matrisi
            </h2>
          </div>
          <p className="mt-3 text-sm leading-7 text-white/70">
            Organize Sanayi Bölgeleri (OSB), lojistik depolar, fabrika tabanları ve sıvılaşma potansiyeli yüksek ovalarda <strong>DSM yapan firmalar</strong> (Deep Soil Mixing / Derin Zemin Karıştırma firmaları) arasında doğru yükleniciyi seçmek; toplam zemin iyileştirme bütçesinde <strong>%35 ila %50 tasarruf</strong> ve sıfır şantiye çamur atığı (spoil) avantajı sağlar. YER6 Geoteknik, TS EN 14679 ve FHWA-HRT-13-046 normlarına uygun laboratuvar ön karışım (trial mix) tasarımı ve çift milli DSM kuleleriyle anahtar teslim imalat gerçekleştirir.
          </p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-white/10 bg-black/40">
            <table className="w-full text-left text-xs text-white/80">
              <thead className="border-b border-white/10 bg-white/10 text-white font-semibold">
                <tr>
                  <th className="p-3.5">Mühendislik Kriteri</th>
                  <th className="p-3.5">DSM (Deep Soil Mixing)</th>
                  <th className="p-3.5">Jet Grout (JG1 / JG2)</th>
                  <th className="p-3.5">Fore Kazık (Derin Temel)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">İmalat Mekaniği ve Basınç</td>
                  <td className="p-3.5">Mekanik bıçaklı karıştırma (10–25 bar düşük basınç)</td>
                  <td className="p-3.5">Hidrodinamik erozyon (400–600 bar yüksek basınç)</td>
                  <td className="p-3.5">Rotary kazı + çelik donatı + C30/37 tremi betonu</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">Şantiye Atığı (Spoil / Hafriyat)</td>
                  <td className="p-3.5">Çok düşük (%5–10), temiz şantiye ve ESG uyumu</td>
                  <td className="p-3.5">Yüksek (%30–50 çimento-zemin çamuru tahliyesi)</td>
                  <td className="p-3.5">Tam kuyu hacmi kadar kazı pasası ve bentonit atığı</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">Çimento Sarfiyatı ve Ekonomi</td>
                  <td className="p-3.5">Optimum (180–320 kg/m³); %35–50 maliyet avantajı</td>
                  <td className="p-3.5">Yüksek (300–550 kg/m³); dar ve engelli sahalarda ideal</td>
                  <td className="p-3.5">En yüksek birim maliyet; çok ağır noktasal yüklerde zorunlu</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">Günlük Üretim Hızı (Makine/Vardiya)</td>
                  <td className="p-3.5">350 – 600 metre/gün</td>
                  <td className="p-3.5">250 – 400 metre/gün</td>
                  <td className="p-3.5">60 – 110 metre/gün</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">2026 Ortalama Metre Maliyeti</td>
                  <td className="p-3.5 text-emerald-400 font-semibold">750 – 1.550 TL/m (En ekonomik, sıfır hafriyat)</td>
                  <td className="p-3.5">1.200 – 2.400 TL/m (%30-50 çamur atık bedeli dahil)</td>
                  <td className="p-3.5">2.400 – 4.500 TL/m (C30/37 beton + demir donatı dahil)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-white/60">
            Detaylı metraj, BRN enerjisi ve 2026 birim fiyatları için <Link href="/knowledge/dsm-zemin-iyilestirme-firmalari-ve-birim-fiyatlari/" className="text-gold-200 hover:underline font-medium">DSM Zemin İyileştirme Firmaları ve Birim Fiyatları Rehberi</Link> ile <Link href="/services/zemin-iyilestirme/" className="text-gold-200 hover:underline font-medium">Zemin İyileştirme</Link> merkezimizi ziyaret edebilirsiniz.
          </p>
        </div>

        {/* 3. Türkiye Geneli 81 İl DSM ve Zemin İyileştirme Operasyon Ağı */}
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 rounded-full bg-emerald-400" />
            <h2 className="text-xl font-bold text-white">
              Türkiye Geneli 81 İl DSM Yapan Firmalar Ağı (OSB, Fabrika ve Deprem Bölgesi)
            </h2>
          </div>
          <p className="mt-2 text-xs text-white/60">
            Organize Sanayi Bölgeleri (OSB), lojistik antrepolar ve alüvyon ovalardaki fabrika tabanlarında 81 ilde çift milli DSM kulelerimizle derin zemin karıştırma uyguluyoruz:
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 text-xs text-white/70 max-h-96 overflow-y-auto pr-2">
            {cityPages.slice(0, 81).map((city) => (
              <Link
                key={city.slug}
                href={`/sehirler/${city.slug}/`}
                className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition"
              >
                &rarr; {city.city} DSM Zemin İyileştirme
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (slug === "ankraj") {
    return (
      <div className="space-y-10">
        {/* 1. Ankraj Delgi ve Hidrolik Germe Parkuru */}
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <h2 className="text-2xl font-semibold text-white">
            Öngermeli Ankraj Delgi Makinesi ve Hidrolik Germe Parkurumuz
          </h2>
          <p className="mt-3 text-sm text-white/55">
            TS EN 1537 ve FHWA-IF-99-015 standartlarında derin kazı iksa ve şev stabilitesi için YER6 ankraj ekipman filosu
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-white text-base">Casagrande C6 XP-2 &amp; Soilmec SM-401 Ankraj Rigleri</h3>
              <p className="mt-1 text-xs text-gold-200">+93° Mafsallı Mast · Dar Kademe ve Yüksek Açılı Delgi</p>
              <p className="mt-2 text-xs leading-5 text-white/65">
                Kent içi derin kazı kademelerinde ve dik karayolu şevlerinde muhafaza borulu (casing), DTH havalı veya rotary-percussion yöntemiyle yüksek hızlı ankraj delgisi.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-white text-base">Çok Telli (Multi-Strand) Hidrolik Germe Krikoları &amp; TAM Enjeksiyon</h3>
              <p className="mt-1 text-xs text-gold-200">3×0.6&quot; – 6×0.6&quot; Halat Germe · Manşonlu Boru (TAM) Basınçlı Kök</p>
              <p className="mt-2 text-xs leading-5 text-white/65">
                Kalibreli manometreli hidrolik krikolarla her ankrajda TS EN 1537 kabul testi (1.25×/1.50× P0), sünme (creep) okuması ve yük hücresi (load cell) entegrasyonu.
              </p>
            </div>
          </div>
          <div className="mt-5 text-right">
            <Link href="/equipment-fleet/" className="inline-flex items-center gap-2 text-xs font-semibold text-gold-200 hover:text-gold-100">
              Tüm Makine Parkurunu İncele &rarr;
            </Link>
          </div>
        </div>

        {/* 2. Ankraj Firmaları Seçim Kriterleri ve Halatlı Ankraj Kapasite Matrisi */}
        <div className="rounded-[2rem] border border-gold-300/30 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 rounded-full bg-gold-300 animate-pulse" />
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Ankraj Firmaları Seçim Rehberi ve Halatlı (Strand) Öngermeli Ankraj Kapasite Matrisi
            </h2>
          </div>
          <p className="mt-3 text-sm leading-7 text-white/70">
            Derin bina temel kazıları, metro şaftları ve heyelan önleme projelerinde <strong>ankraj firmaları</strong> ve <strong>öngermeli ankraj yapan firmalar</strong> değerlendirilirken; komşu binalarda çatlak veya yola doğru deplasman yaşanmaması için kök bölgesi enjeksiyon kalitesi ve krikolarla yapılan germe testleri hayati önem taşır. YER6 Geoteknik, EN 1997-1 (Eurocode 7) ve TS EN 1537 normlarına göre 1860 MPa düşük gevşemeli (low-relaxation) çelik toronlarla geçici ve çift korozyon korumalı (DCP) kalıcı zemin ankrajları imal eder.
          </p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-white/10 bg-black/40">
            <table className="w-full text-left text-xs text-white/80">
              <thead className="border-b border-white/10 bg-white/10 text-white font-semibold">
                <tr>
                  <th className="p-3.5">Ankraj Tendon Tipi (0.6&quot; / 15.24 mm)</th>
                  <th className="p-3.5">Toplam Çelik Kesiti (As)</th>
                  <th className="p-3.5">Karakteristik Kopma Yükü (fpk)</th>
                  <th className="p-3.5">Tipik Tasarım Yükü (Tw)</th>
                  <th className="p-3.5">Önerilen Delgi Çapı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">3 × 0.6&quot; Halatlı Öngermeli Ankraj</td>
                  <td className="p-3.5">420 mm²</td>
                  <td className="p-3.5">781 kN (~78 Ton)</td>
                  <td className="p-3.5">300 – 420 kN (30 – 42 Ton)</td>
                  <td className="p-3.5">Ø130 – Ø150 mm</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">4 × 0.6&quot; Halatlı Öngermeli Ankraj</td>
                  <td className="p-3.5">560 mm²</td>
                  <td className="p-3.5">1.042 kN (~104 Ton)</td>
                  <td className="p-3.5">400 – 550 kN (40 – 55 Ton)</td>
                  <td className="p-3.5">Ø150 – Ø165 mm</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">5 × 0.6&quot; Halatlı Öngermeli Ankraj</td>
                  <td className="p-3.5">700 mm²</td>
                  <td className="p-3.5">1.302 kN (~130 Ton)</td>
                  <td className="p-3.5">500 – 680 kN (50 – 68 Ton)</td>
                  <td className="p-3.5">Ø165 – Ø180 mm</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">6 × 0.6&quot; Ağır Hizmet Kaya/İksa Ankrajı</td>
                  <td className="p-3.5">840 mm²</td>
                  <td className="p-3.5">1.562 kN (~156 Ton)</td>
                  <td className="p-3.5">600 – 820 kN (60 – 82 Ton)</td>
                  <td className="p-3.5">Ø180 – Ø200 mm</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-white/60">
            Detaylı tasarım adımları için <Link href="/knowledge/ongermeli-ankraj-firmalari-ve-uygulama-rehberi/" className="text-gold-200 hover:underline font-medium">Öngermeli Ankraj Firmaları ve Uygulama Rehberi</Link>, <Link href="/services/iksa-sistemleri/" className="text-gold-200 hover:underline font-medium">Derin Kazı İksa Sistemleri</Link> ve <Link href="/services/zemin-iyilestirme/" className="text-gold-200 hover:underline font-medium">Zemin İyileştirme</Link> sayfalarımızı inceleyebilirsiniz.
          </p>
        </div>

        {/* 3. Türkiye Geneli Ankraj ve İksa Şantiye Ağı */}
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <h2 className="text-xl font-bold text-white">
            Türkiye Geneli Ankraj Yapan Firmalar Ağı (Derin Kazı İksa &amp; Şev Stabilitesi)
          </h2>
          <p className="mt-2 text-xs text-white/60">
            Kentsel dönüşüm derin kazıları, otoyol/viyadük yarmaları ve sanayi parsellerinde 81 ilde öngermeli ankraj ve iksa imalatı yapıyoruz:
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 text-xs text-white/70">
            {PRIORITY_CITIES.map((city) => (
              <Link
                key={city.slug}
                href={`/sehirler/${city.slug}/`}
                className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition"
              >
                &rarr; {city.name} Öngermeli Ankraj
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (slug === "mini-kazik") {
    return (
      <div className="space-y-10">
        {/* 1. Mini Kazık Kompakt Makine Parkuru */}
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <h2 className="text-2xl font-semibold text-white">
            Dar Alan ve Alçak Tavan (H &lt; 2.40 m) Mini Kazık Delgi Makinesi Parkurumuz
          </h2>
          <p className="mt-3 text-sm text-white/55">
            TS EN 14199 standartlarında mevcut bina altı temel güçlendirme (underpinning), dar sokak iksası ve GES sahaları için kompakt YER6 delgi filosu
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-white text-base">Soilmec SM-14 / SM-401 &amp; MDT 180 B Hidrolik Rigler</h3>
              <p className="mt-1 text-xs text-gold-200">Ø150 – Ø300 mm Delgi · 90–180 m/gün İmalat Kapasitesi</p>
              <p className="mt-2 text-xs leading-5 text-white/65">
                Büyük fore kazık makinelerinin giremediği bitişik nizam kentsel dönüşüm parsellerinde, dik yamaçlarda ve kaya zeminli GES sahalarında yüksek manevra kabiliyeti.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-white text-base">Alçak Tavanlı Bodrum Kat (Underpinning) Mini Delgi Üniteleri</h3>
              <p className="mt-1 text-xs text-gold-200">2.20 m Tavan Yüksekliği · Titreşimsiz Elektrikli/Hidrolik Sistem</p>
              <p className="mt-2 text-xs leading-5 text-white/65">
                Oturan veya çatlayan mevcut binaların bodrum katlarına kapı/rampa açıklığından girerek radye/mütemadi temel içinden karotlu ve basınç enjeksiyonlu mikrokazık teşkili.
              </p>
            </div>
          </div>
          <div className="mt-5 text-right">
            <Link href="/equipment-fleet/" className="inline-flex items-center gap-2 text-xs font-semibold text-gold-200 hover:text-gold-100">
              Tüm Makine Parkurunu İncele &rarr;
            </Link>
          </div>
        </div>

        {/* 2. Mini Kazık Firmaları Seçim Rehberi ve Çap/Kapasite Matrisi */}
        <div className="rounded-[2rem] border border-gold-300/30 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 rounded-full bg-gold-300 animate-pulse" />
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Mini Kazık Firmaları Seçim Rehberi ve Çaplarına Göre (Ø150 – Ø300 mm) Kapasite Matrisi
            </h2>
          </div>
          <p className="mt-3 text-sm leading-7 text-white/70">
            Kentsel dönüşüm dar parsellerinde, mevcut bina temel güçlendirmelerinde (underpinning) ve Güneş Enerjisi Santrali (GES) projelerinde <strong>mini kazık firmaları</strong> ve <strong>mini kazık yapan firmalar</strong> (mikro kazık firmaları) seçilirken; taşıma kapasitesini belirleyen asıl unsur kuyu çapından ziyade <strong>FHWA Tip A/B/C/D basınçlı çimento enjeksiyonu</strong> ile zemin-kazık çevre sürtünmesinin (qs) maksimize edilmesidir. YER6 Geoteknik, TS EN 14199 standartlarına göre donatılı, kalın etli çelik borulu veya kendinden delgili (SDA/IBO) mikrokazık sistemlerini anahtar teslim uygular.
          </p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-white/10 bg-black/40">
            <table className="w-full text-left text-xs text-white/80">
              <thead className="border-b border-white/10 bg-white/10 text-white font-semibold">
                <tr>
                  <th className="p-3.5">Mini Kazık Çapı</th>
                  <th className="p-3.5">Tipik Donatı / Çelik Profil Kesiti</th>
                  <th className="p-3.5">Enjeksiyon Yöntemi (FHWA)</th>
                  <th className="p-3.5">Tipik Eksenel Kapasite</th>
                  <th className="p-3.5">Ana Kullanım Alanı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">Ø150 – Ø180 mm Mini Kazık</td>
                  <td className="p-3.5">Tek merkez B500C (Ø32–Ø40) veya R38/R51 IBO tij</td>
                  <td className="p-3.5">Tip A / Tip B Basınçlı Şerbet (W/C = 0.45)</td>
                  <td className="p-3.5">150 – 350 kN (15 – 35 Ton)</td>
                  <td className="p-3.5">GES güneş paneli temelleri, şev stabilitesi, hafif yapı takviyesi</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">Ø200 – Ø220 mm Mini Kazık</td>
                  <td className="p-3.5">3–4Ø20 donatı kafesi veya Ø114×8 mm çelik boru</td>
                  <td className="p-3.5">Tip B / Tip C Kılıf İçi Basınçlı Enjeksiyon (0.5–1.0 MPa)</td>
                  <td className="p-3.5">300 – 550 kN (30 – 55 Ton)</td>
                  <td className="p-3.5">Bina altı temel güçlendirme (underpinning), dar sokak mini kazık perde</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">Ø250 – Ø300 mm Mini Kazık</td>
                  <td className="p-3.5">5–6Ø22 donatı kafesi + N80 API çelik boru (Ø139–Ø177 mm)</td>
                  <td className="p-3.5">Tip C / Tip D Manşonlu Çok Kademeli Enjeksiyon (2–5 MPa)</td>
                  <td className="p-3.5">500 – 950 kN (50 – 95 Ton)</td>
                  <td className="p-3.5">Derin kazı konsol/ankrajlı iksa perdeleri, tarihi eser ve fabrika temelleri</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-white/60">
            Mevcut yapı güçlendirme ve kentsel dönüşüm çözümlerimiz için <Link href="/knowledge/mini-kazik-nedir/" className="text-gold-200 hover:underline font-medium">Mini Kazık Nedir? TS EN 14199 Rehberi</Link>, <Link href="/knowledge/mini-kazik-mi-fore-kazik-mi/" className="text-gold-200 hover:underline font-medium">Mini Kazık mı Fore Kazık mı?</Link> ve <Link href="/services/zemin-iyilestirme/" className="text-gold-200 hover:underline font-medium">Zemin İyileştirme</Link> sayfalarımızı inceleyebilirsiniz.
          </p>
        </div>

        {/* 3. Türkiye Geneli Mini Kazık Operasyon Ağı */}
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <h2 className="text-xl font-bold text-white">
            Türkiye Geneli Mini Kazık Yapan Firmalar Ağı (Kentsel Dönüşüm, İksa ve GES)
          </h2>
          <p className="mt-2 text-xs text-white/60">
            Dar şehir içi parseller, bina altı temel takviyeleri ve kayalık GES arazilerinde 81 ilde mini kazık ve mikro kazık imalatı gerçekleştiriyoruz:
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 text-xs text-white/70">
            {PRIORITY_CITIES.map((city) => (
              <Link
                key={city.slug}
                href={`/sehirler/${city.slug}/`}
                className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition"
              >
                &rarr; {city.name} Mini Kazık
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (slug === "cfa-kazik") {
    return (
      <div className="space-y-10">
        {/* 1. Özmal CFA Kazık Makine Parkuru ve Dijital Data Logger */}
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <h2 className="text-2xl font-semibold text-white">
            Özmal CFA Kazık Makine Parkurumuz ve 20 cm Dijital Data Logger Kontrolü
          </h2>
          <p className="mt-3 text-sm text-white/60">
            TS EN 1536, FHWA GEC-8 ve TBDY 2018 standartlarında muhafaza borusuz ve bentonit çamursuz CFA (Continuous Flight Auger) kazık imalatı yapan YER6 makine filosu:
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-white text-base">Bauer BG 28 H PremiumLine (CFA &amp; Kelly)</h3>
              <p className="mt-1 text-xs text-gold-200">277 kNm Tork · Kelly Uzatmalı Derin CFA &amp; Büyük Çap</p>
              <p className="mt-2 text-xs leading-5 text-white/65">
                Bauer B-Tronic dijital izleme sistemi ile her 20 cm derinlik diliminde tork, burgu çekim hızı, pozitif beton basıncı (1–3 bar) ve aşırı betonlama (overbreak) profilini anlık kayıt altına alır.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-semibold text-white text-base">Bauer BG 18 H BT 50 PremiumLine (CFA &amp; FDP)</h3>
              <p className="mt-1 text-xs text-gold-200">181 kNm Tork · Kent İçi Kentsel Dönüşüm &amp; Yüksek Hız</p>
              <p className="mt-2 text-xs leading-5 text-white/65">
                Dar şehir içi parsellerde, yüksek yeraltı sulu alüvyonlarda ve OSB fabrika temellerinde titreşimsiz, hızlı ve bentonitsiz Ø40–Ø90 cm CFA kazık ile kesişen CFA iksa imalatı sunar.
              </p>
            </div>
          </div>
          <div className="mt-5 text-right">
            <Link href="/equipment-fleet/" className="inline-flex items-center gap-2 text-xs font-semibold text-gold-200 hover:text-gold-100">
              Tüm Makine Parkurunu İncele &rarr;
            </Link>
          </div>
        </div>

        {/* 2. CFA Kazık Yapan Firmalar Seçim Rehberi ve Çap/Kapasite Matrisi */}
        <div className="rounded-[2rem] border border-gold-300/30 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 rounded-full bg-gold-300 animate-pulse" />
            <h2 className="text-2xl font-bold tracking-tight text-white">
              CFA Kazık Yapan Firmalar Seçim Kriterleri ve Çaplarına Göre (Ø40 – Ø120 cm) Mühendislik Matrisi
            </h2>
          </div>
          <p className="mt-3 text-sm leading-7 text-white/70">
            <strong>CFA kazık yapan firmalar</strong> ve <strong>sürekli burgulu kazık yüklenicileri</strong> seçilirken en hayati teknik ayrım, kuyu delgi boyunca hiç açık gözle görülmediği için <strong>otomatik 20 cm dijital Data Logger kaydı</strong> (B-Tronic / Jean Lutz) ve <strong>EFFC/DFI uyumlu S4/S5 (Dmax ≤ 16 mm) beton reçetesi</strong> disiplinidir. Pozitif basınç kurulmadan yapılan çekim boğulmaya (necking), kritik ilerleme hızı altına düşen delgi ise gevşek kumda komşu yapılarda oturmaya (over-flighting) yol açar. YER6 Geoteknik, <strong>sert kaya ve iri bloklu zeminlerde dürüstçe Rotary Fore Kazık önererek</strong> yalnızca CFA için geoteknik olarak güvenli sahalarda uygulama yapar.
          </p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-white/10 bg-black/40">
            <table className="w-full text-left text-xs text-white/80">
              <thead className="border-b border-white/10 bg-white/10 text-white font-semibold">
                <tr>
                  <th className="p-3.5">CFA Kazık Çapı</th>
                  <th className="p-3.5">Verimli Derinlik &amp; Donatı Kafesi</th>
                  <th className="p-3.5">Tipik Günlük Hız</th>
                  <th className="p-3.5">Beton &amp; QA/QC Standardı</th>
                  <th className="p-3.5">Başlıca Kullanım Alanı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">Ø40 – Ø50 cm CFA</td>
                  <td className="p-3.5">8 – 18 m · Yerçekimi daldırma kafes (6–14 m)</td>
                  <td className="p-3.5">220 – 260 m/gün</td>
                  <td className="p-3.5">C30/37 S4/S5 (Dmax ≤ 16 mm) · %100 PIT</td>
                  <td className="p-3.5">Lojistik depo, hafif sanayi tabanı, rijit inklüzyon</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">Ø60 – Ø65 cm CFA</td>
                  <td className="p-3.5">10 – 22 m · Kısmi veya vibratörlü kafes (≤ 20 m)</td>
                  <td className="p-3.5">180 – 230 m/gün</td>
                  <td className="p-3.5">20 cm Data Logger · 75 mm tekerlekli paspayı</td>
                  <td className="p-3.5">Kentsel dönüşüm konutları, OSB fabrikaları, alüvyon temel</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">Ø80 cm CFA / Kesişen</td>
                  <td className="p-3.5">12 – 26 m · Kaynaklı çemberli kafes + vibratör</td>
                  <td className="p-3.5">140 – 185 m/gün</td>
                  <td className="p-3.5">C30/37 + Primer Plastik Beton (Secant İksa)</td>
                  <td className="p-3.5">Yüksek YASS derin bodrum iksası, AVM, hastane, rezidans</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3.5 font-bold text-gold-200">Ø90 – Ø120 cm CFA</td>
                  <td className="p-3.5">14 – 32 m · Kelly uzatmalı BG 28 H · PIT/TIP</td>
                  <td className="p-3.5">90 – 145 m/gün</td>
                  <td className="p-3.5">Yüksek pompa debisi · Priz geciktirici + VMA</td>
                  <td className="p-3.5">Ağır sanayi, viyadük yaklaşımı, büyük kule temelleri</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-white/65">
            Projeniz için anlık metraj, overbreak ve yan yana kıyaslama almak için{" "}
            <Link href="/hesaplama/cfa-kazik-maliyet-hesaplama/" className="text-gold-200 hover:underline font-semibold">
              2026 CFA Kazık Maliyet ve Fore Kazık Kıyaslama Hesaplayıcısı
            </Link>
            ,{" "}
            <Link href="/knowledge/cfa-kazik-maliyeti/" className="text-gold-200 hover:underline font-medium">
              CFA Kazık Fiyatları 2026
            </Link>
            ,{" "}
            <Link href="/knowledge/cfa-kazik-ve-fore-kazik-farki/" className="text-gold-200 hover:underline font-medium">
              CFA ve Fore Kazık Farkı
            </Link>{" "}
            ve{" "}
            <Link href="/knowledge/kesisen-cfa-kazik-iksa-duvari/" className="text-gold-200 hover:underline font-medium">
              Kesişen CFA İksa &amp; Plastik Beton
            </Link>{" "}
            rehberlerimizi inceleyebilirsiniz.
          </p>
        </div>

        {/* 3. Türkiye Geneli CFA Kazık Operasyon Ağı (25 Öncelikli İl + 81 İl Merkezi) */}
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-white">
              Türkiye Geneli 81 İl CFA Kazık ve Sürekli Burgu Operasyon Ağı
            </h2>
            <Link
              href="/sehirler/"
              className="text-xs font-semibold text-gold-200 hover:text-gold-100 underline decoration-gold-300/40 underline-offset-4"
            >
              81 İl ve 144 İlçenin Tamamını Gör &rarr;
            </Link>
          </div>
          <p className="mt-2 text-xs leading-6 text-white/60">
            İstanbul kentsel dönüşüm parselleri, İzmir Bayraklı/Bornova yüksek yeraltı sulu alüvyonları, Bursa/Kocaeli/Tekirdağ OSB fabrika sahaları, Ankara ve Anadolu genelinde 81 ilde kendi özmal Bauer makine parkurumuzla CFA kazık ve kesişen CFA iksa taahhüdü yürütüyoruz:
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 text-xs text-white/70">
            {PRIORITY_CITIES.map((city) => (
              <Link
                key={city.slug}
                href={`/sehirler/${city.slug}/`}
                className="rounded-xl bg-white/5 p-2.5 hover:bg-white/10 hover:text-gold-200 transition"
              >
                &rarr; {city.name} CFA Kazık
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
