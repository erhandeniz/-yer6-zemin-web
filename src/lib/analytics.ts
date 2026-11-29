export interface LeadEventParams {
  channel: "phone" | "whatsapp" | "email" | "whatsapp_form" | "whatsapp_quote_form";
  source: string;
  label?: string;
}

/**
 * GA4 `generate_lead` dönüşüm olayı gönderir.
 * gtag henüz yüklenmemişse veya engellenmişse sessizce geçer, kullanıcı akışını kesmez.
 */
export function trackLeadEvent({ channel, source, label }: LeadEventParams): void {
  try {
    if (typeof window === "undefined") return;
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    if (typeof w.gtag !== "function") return;
    const pagePath = window.location?.pathname || "";
    w.gtag("event", "generate_lead", {
      event_category: "lead_conversion",
      event_label: label ? `${source}_${channel}_${label}` : `${source}_${channel}`,
      lead_channel: channel,
      lead_source: source,
      lead_page: pagePath,
      currency: "TRY"
    });
  } catch {
    /* analitik hatası akışı kesmez */
  }
}
