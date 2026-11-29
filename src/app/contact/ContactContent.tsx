"use client";

import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForms } from "@/components/ContactForms";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/lib/siteConfig";
import { useLanguage } from "@/components/LanguageProvider";
import { trackLeadEvent } from "@/lib/analytics";

export function ContactContent() {
  const { t } = useLanguage();
  const { phone, email, emailHref, address, whatsapp } = siteConfig;
  const waHref = `${whatsapp.url}?text=${encodeURIComponent(whatsapp.message)}`;

  const contactItems: {
    label: string;
    value: string;
    Icon: typeof Phone;
    href: string | null;
    channel?: "phone" | "email" | "whatsapp";
  }[] = [
    { label: t("contactPhone"), value: phone.display, Icon: Phone, href: phone.href, channel: "phone" },
    { label: t("contactEmail"), value: email, Icon: Mail, href: emailHref, channel: "email" },
    { label: t("contactAddress"), value: `${address.streetAddress}, ${address.postalLine}`, Icon: MapPin, href: null },
    { label: t("contactWhatsApp"), value: phone.display, Icon: MessageCircle, href: waHref, channel: "whatsapp" }
  ];

  return (
    <main>
      <PageHero
        eyebrowKey="contactEyebrow"
        titleKey="contactTitle"
        copyKey="contactCopy"
      />
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">
          {contactItems.map(({ label, value, Icon, href, channel }) => (
            <div key={label} className="gsap-reveal rounded-[2rem] border border-white/10 bg-white/[0.045] p-6">
              <Icon className="h-7 w-7 text-gold-200" />
              <div className="mt-5 text-xs uppercase tracking-[0.28em] text-white/42">{label}</div>
              {href ? (
                <a
                  href={href}
                  {...(href.startsWith("https://") ? { target: "_blank", rel: "noreferrer" } : {})}
                  onClick={() => {
                    if (channel) {
                      trackLeadEvent({ channel, source: "contact_card" });
                    }
                  }}
                  className="mt-3 block text-lg font-semibold text-white"
                >
                  {value}
                </a>
              ) : (
                <div className="mt-3 text-lg font-semibold text-white">{value}</div>
              )}
            </div>
          ))}
        </div>
      </section>
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl">
          <ContactForms />
        </div>
      </section>
      <section className="px-5 pb-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 rounded-[2rem] border border-white/10 bg-white/[0.045] p-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href={siteConfig.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 text-base font-semibold text-gold-200 transition hover:text-gold-100"
            >
              <span className="rounded-full bg-blue-600/20 px-3 py-1 text-xs text-blue-400 border border-blue-500/30">Facebook</span>
              facebook.com/Yer6ZeminGeoteknik
            </a>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 text-base font-semibold text-gold-200 transition hover:text-gold-100"
            >
              <span className="rounded-full bg-sky-600/20 px-3 py-1 text-xs text-sky-400 border border-sky-500/30">LinkedIn</span>
              YER6 LinkedIn Kurumsal
            </a>
          </div>
        </div>
      </section>
      <section className="px-5 pb-24">
        <div className="mx-auto overflow-hidden rounded-[2rem] border border-white/10 max-w-7xl">
          <iframe
            title="YER6 Google Maps"
            src="https://www.google.com/maps?q=Ivedikosb%20Mahallesi%2C%201440%20Caddesi%20No%3A1%2C%20Yenimahalle%2C%20Ankara&output=embed"
            className="h-[430px] w-full border-0 grayscale contrast-125 invert"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </main>
  );
}
