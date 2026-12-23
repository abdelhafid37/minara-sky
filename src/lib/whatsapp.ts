import type { SiteSettings } from "./sanity/queries";

export default function buildWhatsAppUrl(
  number: string,
  message: string,
): string {
  const digits = number.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${text}`;
}

export function getWhatsAppUrl(
  settings: Pick<SiteSettings, "whatsappNumber"> | null,
  message: string,
) {
  return settings?.whatsappNumber
    ? buildWhatsAppUrl(settings.whatsappNumber, message)
    : null;
}
