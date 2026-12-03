import { getSiteSettings } from "@/lib/sanity/get-site-settings";
import buildWhatsAppUrl from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

async function WhatsAppButton() {
  const locale = await getLocale();
  const settings = await getSiteSettings(locale);
  const t = await getTranslations("WhatsApp");

  if (!settings || !settings.whatsappNumber) return null;

  const url = buildWhatsAppUrl(settings.whatsappNumber, t("defaultMessage"));

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("chat")}
      className="fixed bottom-5 right-5 z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-5 font-semibold text-ink shadow-lg focus-ring"
    >
      <MessageCircle aria-hidden size={22} />
      WhatsApp
    </a>
  );
}

export default WhatsAppButton;
