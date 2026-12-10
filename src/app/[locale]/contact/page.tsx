import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { routing } from "@/i18n/routing";
import formatPrice from "@/lib/format-price";
import { getSiteSettings } from "@/lib/sanity/get-site-settings";
import buildWhatsAppUrl from "@/lib/whatsapp";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Contact" });

  return {
    title: t("title"),
    description: t("metaDescription"),
  };
}

async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("Contact");
  const tWhatsApp = await getTranslations("WhatsApp");
  const settings = await getSiteSettings(locale);

  const bookingUrl = settings?.whatsappNumber
    ? buildWhatsAppUrl(settings.whatsappNumber, tWhatsApp("defaultMessage"))
    : null;

  const groupsUrl = settings?.whatsappNumber
    ? buildWhatsAppUrl(settings.whatsappNumber, t("groupsMessage"))
    : null;

  return (
    <>
      <Section tone="paper">
        <h1 className="text-5xl font-semibold lg:text-6xl">{t("title")}</h1>
        <p className="mt-4 max-w-2xl text-lg">{t("intro")}</p>
        {bookingUrl && (
          <>
            <Button href={bookingUrl} className="mt-8 w-full sm:w-auto">
              {t("whatsappCta")}
            </Button>
            <p className="mt-4 text-sm">{t("whatsappNote")}</p>
          </>
        )}
      </Section>

      <Section tone="sand">
        <h2 className="text-4xl font-semibold">{t("stepsTitle")}</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <li key={n} className="flex items-start gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink font-semibold text-paper">
                {n}
              </span>
              <p className="pt-2 text-lg">{t(`step${n}`)}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="paper">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold">{t("paymentTitle")}</h2>
            <p className="mt-4 text-lg">{t("paymentText")}</p>
            {settings?.cardFeeMAD != null && (
              <p className="mt-2 text-lg">
                {t("cardFee", {
                  fee: formatPrice(settings.cardFeeMAD, locale),
                })}
              </p>
            )}
          </div>

          <div>
            <h2 className="text-3xl font-semibold">{t("pickupTitle")}</h2>
            <p className="mt-4 text-lg">{t("pickupText")}</p>
          </div>

          {settings?.launchLocationName && (
            <div>
              <h2 className="text-3xl font-semibold">{t("launchTitle")}</h2>
              <p className="mt-4 text-lg">
                {t("launchText", { place: settings.launchLocationName })}
              </p>
              {settings?.mapUrl && (
                <a
                  href={settings.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring mt-4 inline-block font-semibold underline decoration-accent decoration-2 underline-offset-4"
                >
                  {t("mapLink")}
                </a>
              )}
            </div>
          )}

          <div>
            <h2 className="text-3xl font-semibold">{t("groupsTitle")}</h2>
            <p className="mt-4 text-lg">{t("groupsText")}</p>
            {groupsUrl && (
              <Button
                href={groupsUrl}
                variant="outline"
                className="mt-6 w-full sm:w-auto"
              >
                {t("groupsCta")}
              </Button>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}

export default ContactPage;
