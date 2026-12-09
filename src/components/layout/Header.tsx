import { getLocale, getTranslations } from "next-intl/server";
import Container from "../ui/Container";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import Button from "../ui/Button";
import MobileMenu from "./MobileMenu";
import { getSiteSettings } from "@/lib/sanity/get-site-settings";
import buildWhatsAppUrl from "@/lib/whatsapp";
import { getNavItems } from "./get-nav-items";

async function Header() {
  const t = await getTranslations("Nav");
  const locale = await getLocale();
  const settings = await getSiteSettings(locale);
  const tWhatsApp = await getTranslations("WhatsApp");
  const bookingUrl = settings?.whatsappNumber
    ? buildWhatsAppUrl(settings.whatsappNumber, tWhatsApp("defaultMessage"))
    : "/contact";
  const items = await getNavItems();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-md focus:bg-accent focus:px-4 focus:py-3 focus:font-semibold focus:text-ink"
      >
        {t("skipToContent")}
      </a>
      <header className="sticky top-0 z-40 border-b border-sand bg-paper">
        <Container className="flex h-16 items-center justify-between gap-6">
          <Link
            href="/"
            className="font-display text-2xl font-bold tracking-wide focus-ring"
          >
            MINARA SKY
          </Link>

          <nav aria-label={t("mainNavigation")} className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {items.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="font-medium decoration-accent decoration-2 underline-offset-4 hover:underline focus-ring"
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            <LanguageSwitcher />
            <Button href={bookingUrl}>{t("bookNow")}</Button>
          </div>

          <MobileMenu items={items} bookingUrl={bookingUrl} />
        </Container>
      </header>
    </>
  );
}

export default Header;
