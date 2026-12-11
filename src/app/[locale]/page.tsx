import ExperienceCard from "@/components/sections/ExperienceCard";
import HomeHero from "@/components/sections/HomeHero";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { routing } from "@/i18n/routing";
import { client } from "@/lib/sanity/client";
import { getSiteSettings } from "@/lib/sanity/get-site-settings";
import {
  type ExperienceListItem,
  EXPERIENCES_QUERY,
} from "@/lib/sanity/queries";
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
  const t = await getTranslations({ locale, namespace: "Home" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("Home");
  const tWhatsApp = await getTranslations("WhatsApp");
  const settings = await getSiteSettings(locale);
  const experiences = await client.fetch<ExperienceListItem[]>(
    EXPERIENCES_QUERY,
    { locale },
  );
  const bookingUrl = settings?.whatsappNumber
    ? buildWhatsAppUrl(settings.whatsappNumber, tWhatsApp("defaultMessage"))
    : null;

  return (
    <>
      <HomeHero />
      <Section tone="paper">
        <h2 className="text-4xl font-semibold lg:text-5xl">
          {t("experiencesTitle")}
        </h2>
        {experiences.length > 0 && (
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {experiences.map((experience) => (
              <ExperienceCard
                key={experience._id}
                experience={experience}
                headingLevel="h3"
              />
            ))}
          </div>
        )}
        <Button
          variant="outline"
          className="w-full mt-10 sm:w-auto"
          href="/experiences"
        >
          {t("allExperiences")}
        </Button>
      </Section>
      <Section tone="sand">
        <h2 className="text-4xl font-semibold lg:text-5xl">{t("howTitle")}</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <li key={n}>
              <div className="flex items-center justify-center size-10 rounded-full bg-ink font-semibold text-paper">
                {n}
              </div>
              <h3 className="mt-4 text-2xl font-semibold">
                {t(`how${n}Title`)}
              </h3>
              <p className="mt-2 text-lg">{t(`how${n}Text`)}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="ink">
        <h2 className="text-4xl font-semibold lg:text-5xl">{t("ctaTitle")}</h2>
        <p className="mt-4 max-w-xl text-lg">{t("ctaText")}</p>
        {bookingUrl && (
          <Button href={bookingUrl} className="mt-8 w-full sm:w-auto">
            {t("bookCta")}
          </Button>
        )}
      </Section>
    </>
  );
}

export default HomePage;
