import { getSiteSettings } from "@/lib/sanity/get-site-settings";
import urlFor from "@/lib/sanity/image";
import buildWhatsAppUrl from "@/lib/whatsapp";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import Container from "../ui/Container";
import Button from "../ui/Button";

async function HomeHero() {
  const locale = await getLocale();
  const settings = await getSiteSettings(locale);
  const t = await getTranslations("Home");
  const tWhatsApp = await getTranslations("WhatsApp");

  const bookingUrl = settings?.whatsappNumber
    ? buildWhatsAppUrl(settings.whatsappNumber, tWhatsApp("defaultMessage"))
    : null;
  const hero = settings?.heroImage;

  return (
    <section className="relative isolate flex min-h-[80svh] items-end overflow-hidden bg-ink text-paper">
      {hero && (
        <>
          <Image
            src={urlFor(hero).width(2000).height(1200).url()}
            alt={hero.alt}
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-ink/60" />
        </>
      )}

      <Container className="pb-16 pt-32 md:pb-24">
        <h1 className="max-w-3xl text-5xl font-semibold md:text-7xl">
          {t("heroTitle")}
        </h1>
        <p className="mt-6 max-w-xl text-lg md:text-xl">{t("heroText")}</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          {bookingUrl && <Button href={bookingUrl}>{t("bookCta")}</Button>}
          <Button href="/experiences" variant="outline">
            {t("seeExperiences")}
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default HomeHero;
