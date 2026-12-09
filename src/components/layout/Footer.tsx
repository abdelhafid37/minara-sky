import { getSiteSettings } from "@/lib/sanity/get-site-settings";
import { getLocale, getTranslations } from "next-intl/server";
import Container from "../ui/Container";
import { Link } from "@/i18n/navigation";
import buildWhatsAppUrl from "@/lib/whatsapp";
import { getNavItems } from "./get-nav-items";

async function Footer() {
  const locale = await getLocale();
  const settings = await getSiteSettings(locale);
  const t = await getTranslations("Footer");
  const tNav = await getTranslations("Nav");
  const tWhatsApp = await getTranslations("WhatsApp");
  const items = await getNavItems();

  const operator = settings?.operatorName ?? "Sky Experience";

  return (
    <footer className="bg-ink text-paper">
      <Container className="py-16 pb-28">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-bold">MINARA SKY</p>
            <p className="text-sand mt-3">{t("tagline")}</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold font-sans uppercase tracking-wide text-sand">
              {t("explore")}
            </h2>
            <ul className="mt-4 space-y-2">
              {items.map((item) => (
                <li key={item.key}>
                  <Link href={item.href} className="focus-ring hover:underline">
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold font-sans uppercase tracking-wide text-sand">
              {t("contact")}
            </h2>
            <ul className="mt-4 space-y-2">
              {settings?.whatsappNumber && (
                <li>
                  <a
                    href={buildWhatsAppUrl(
                      settings.whatsappNumber,
                      tWhatsApp("defaultMessage"),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring hover:underline"
                  >
                    {tWhatsApp("chat")}
                  </a>
                </li>
              )}
              {settings?.launchLocationName && (
                <li>
                  <p>{t("launch", { place: settings.launchLocationName })}</p>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-paper/20 pt-8 space-y-3 text-sm text-sand">
          <p>{t("operatorNote", { operator })}</p>
          {settings?.footerNote && <p>{settings.footerNote}</p>}
          <p>{t("rights", { year: new Date().getFullYear() })}</p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
